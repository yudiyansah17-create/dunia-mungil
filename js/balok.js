// Mesin gambar balok 3D (WebGL2, tanpa pustaka luar). Model disusun dari kotak bersudut tumpul,
// lalu dipotret menjadi gambar yang dipakai game. Koordinat: x kanan, y bawah, z ke arah pemain.
// Proyeksi miring: bidang z=0 tepat sama dengan koordinat 2D game, bagian belakang bergeser ke kanan-atas.
const Balok = (() => {
  const A = .16, B = .28;            // geseran tiap satuan kedalaman
  const N = 14, PETA = 512;          // jumlah arah cahaya, ukuran peta bayangan
  let v, kaca, batas, geser = [0, 0, 0], skala = 1;
  const lin = c => { if (c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3]; return [1, 3, 5].map(i => (parseInt(c.slice(i, i + 2), 16) / 255) ** 2.2); };
  function mulai() { v = []; kaca = []; geser = [0, 0, 0]; skala = 1; batas = [1e9, 1e9, -1e9, -1e9, 1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; }

  /* kotak: x,y = pojok kiri-atas; w,h,d = lebar, tinggi, tebal; c = warna; z = tengah tebal.
     o.r sudut tumpul, o.rz/rx/ry putaran derajat (pusat = tengah kotak, atau o.p = [x,y]), o.a tembus pandang, o.e menyala */
  function k(x, y, w, h, d, c, z = 0, o = {}) {
    const r = Math.min(o.r ?? 4, w / 2.2, h / 2.2, d / 2.2), W = w / 2, H = h / 2, D = d / 2, w3 = lin(c), a = o.a ?? 1, e = o.e || 0;
    const rad = q => (q || 0) * Math.PI / 180, cz = Math.cos(rad(o.rz)), sz = Math.sin(rad(o.rz)), cx = Math.cos(rad(o.rx)), sx = Math.sin(rad(o.rx)), cy = Math.cos(rad(o.ry)), sy = Math.sin(rad(o.ry));
    const mx = x + W, my = y + H, px = o.p ? o.p[0] : mx, py = o.p ? o.p[1] : my;
    const putar = ([a1, b1, c1]) => { const y1 = b1 * cx - c1 * sx, z1 = b1 * sx + c1 * cx, x2 = a1 * cy + z1 * sy, z2 = -a1 * sy + z1 * cy; return [x2 * cz - y1 * sz, x2 * sz + y1 * cz, z2]; };
    // 8 pojok x 3 titik (satu untuk tiap muka), muka-tepi-pojok disambung halus
    const t = [], n = [];
    for (let i = 0; i < 8; i++) {
      const s = [i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1];
      for (let m = 0; m < 3; m++) {
        const p = [s[0] * (W - (m === 0 ? 0 : r)), s[1] * (H - (m === 1 ? 0 : r)), s[2] * (D - (m === 2 ? 0 : r))], q = [0, 0, 0]; q[m] = s[m];
        const g = putar([p[0] + mx - px, p[1] + my - py, p[2]]);
        const T = [(g[0] + px) * skala + geser[0], (g[1] + py) * skala + geser[1], (g[2] + z) * skala + geser[2]];
        t.push(T); n.push(putar(q));
        const X = T[0] - A * T[2], Y = T[1] + B * T[2];
        batas[0] = Math.min(batas[0], X); batas[1] = Math.min(batas[1], Y); batas[2] = Math.max(batas[2], X); batas[3] = Math.max(batas[3], Y);
        for (let j = 0; j < 3; j++) { batas[4 + j] = Math.min(batas[4 + j], T[j]); batas[7 + j] = Math.max(batas[7 + j], T[j]); }
      }
    }
    const ke = a < 1 ? kaca : v, V = i => ke.push(...t[i], ...n[i], ...w3, a, e), tri = (p, q, s) => { V(p); V(q); V(s); }, quad = (p, q, s, u) => { tri(p, q, s); tri(q, u, s); };
    for (let m = 0; m < 3; m++) {
      const b1 = 1 << ((m + 1) % 3), b2 = 1 << ((m + 2) % 3), bm = 1 << m;
      for (const s of [0, bm]) quad(s * 3 + m, (s | b1) * 3 + m, (s | b2) * 3 + m, (s | b1 | b2) * 3 + m); // muka
      const m1 = (m + 1) % 3, m2 = (m + 2) % 3; // tepi sejajar sumbu m
      for (const s of [0, b1, b2, b1 | b2]) quad(s * 3 + m1, (s | bm) * 3 + m1, s * 3 + m2, (s | bm) * 3 + m2);
    }
    for (let i = 0; i < 8; i++) tri(i * 3, i * 3 + 1, i * 3 + 2);
  }
  // gambar kotak-kotak dari teks: tiap huruf satu warna, spasi = kosong. x,y = tengah
  const POLA = {
    hati: [' ## ## ', '#######', '#######', ' ##### ', '  ###  ', '   #   '],
    bintang: ['   #   ', '  ###  ', '#######', '#######', ' ##### ', ' ##### ', ' ## ## '],
    bunga: [' # ', '#o#', ' # '],
  };
  function pola(baris, x, y, s, warna, z = 0, d = s, o = {}) {
    const b = POLA[baris] || baris, w = typeof warna === 'string' ? { '#': warna, o: '#ffd257' } : warna, X = x - b[0].length * s / 2, Y = y - b.length * s / 2;
    b.forEach((g, j) => { for (let i = 0; i < g.length;) { const h = g[i]; let n = 1; while (g[i + n] === h) n++; if (w[h]) k(X + i * s, Y + j * s, n * s, s + .4, d, w[h], z, { r: s * .12, ...o }); i += n; } });
  }
  const F35 = 'A25755B65656C34443D65556E74647F74644G34553H55755I72227J11152K55655L44447M57755N65555O75557P65644Q25563R65655S34216T72222U55557V55552W55775X55255Y55222Z71247771222';
  const F55 = { M: ['#   #', '## ##', '# # #', '#   #', '#   #'], N: ['#   #', '##  #', '# # #', '#  ##', '#   #'], W: ['#   #', '#   #', '# # #', '## ##', '#   #'] };
  function huruf(h, x, y, s, c, z = 0, d = 2) { if (F55[h]) return pola(F55[h], x, y, s * .8, c, z, d); let j = -1; for (let q = 0; q < F35.length; q += 6) if (F35[q] === h) j = q; if (j < 0) return; pola([...F35.slice(j + 1, j + 6)].map(q => [4, 2, 1].map(b => (+q & b ? '#' : ' ')).join('')), x, y, s, c, z, d); }
  // wajah lucu: x,y = tengah kedua mata
  function muka(x, y, z, s = 1, o = {}) {
    const g = o.g || '#3b2a45';
    [-1, 1].forEach(q => { k(x + q * 11 * s - 3.5 * s, y - 5 * s, 7 * s, 10 * s, 2, g, z, { r: 1 }); k(x + q * 11 * s - 2.4 * s, y - 4 * s, 3 * s, 3.4 * s, 1, '#ffffff', z + 1.4, { r: .4, e: 1 }); k(x + q * 19 * s - 4 * s, y + 5 * s, 8 * s, 4.5 * s, 1, o.p || '#ff9fb5', z + .3, { r: .4 }); });
    k(x - 5 * s, y + 4 * s, 3 * s, 3 * s, 2, g, z, { r: .6 }); k(x + 2 * s, y + 4 * s, 3 * s, 3 * s, 2, g, z, { r: .6 }); k(x - 4 * s, y + 6 * s, 8 * s, 3 * s, 2, g, z, { r: .6 });
  }
  const di = (x, y, z, s, f) => { const g = geser, q = skala; geser = [g[0] + x * q, g[1] + y * q, g[2] + z * q]; skala = q * s; f(); geser = g; skala = q; };
  // tanah = bidang tak terlihat yang menangkap bayangan
  function tanah(y, x1, x2, z1, z2, pinggir = 26) {
    const q = skala, p = (x, z, a) => kaca.push(x * q + geser[0], y * q + geser[1], z * q + geser[2], 0, -1, 0, 0, 0, 0, a, 9), t = [x1 - pinggir, x1, x2, x2 + pinggir], u = [z1 - pinggir, z1, z2, z2 + pinggir], al = (i, j) => (i % 3 && j % 3 ? .999 : 0);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) [[0, 0], [1, 0], [0, 1], [1, 0], [1, 1], [0, 1]].forEach(e => p(t[i + e[0]], u[j + e[1]], al(i + e[0], j + e[1])));
    [[t[0], u[0]], [t[3], u[3]], [t[0], u[3]], [t[3], u[0]]].forEach(([x, z]) => { const X = (x - A * z) * q + geser[0] - A * geser[2], Y = (y + B * z) * q + geser[1] + B * geser[2]; batas[0] = Math.min(batas[0], X); batas[1] = Math.min(batas[1], Y); batas[2] = Math.max(batas[2], X); batas[3] = Math.max(batas[3], Y); });
  }

  /* ---------- Pemotret ---------- */
  let gl, pr, ps, buf, peta, fbo, U = {}, Us = {}, kv, hilang = 0;
  const arah = []; // [x,y,z,bobot] menuju cahaya
  const norma = q => { const l = Math.hypot(...q); return q.map(x => x / l); };
  for (let i = 0; i < 6; i++) { const a = i * 2.4, r = .13 * Math.sqrt(i + .5); arah.push([...norma([-.52 + r * Math.cos(a), -.78, .62 + r * Math.sin(a)]), .13]); }
  for (let i = 0; i < N - 6; i++) { const a = i * 2.39996, u = (i + .5) / (N - 6), r = Math.sqrt(u); arah.push([...norma([r * Math.cos(a) * 1.05, -.45 - Math.sqrt(1 - u) * .55, .42 + r * Math.sin(a) * .9]), .082]); }
  function siap() {
    if (gl) return !gl.isContextLost(); if (hilang) return false;
    const c = document.createElement('canvas'); c.width = c.height = 1024; gl = c.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
    if (!gl) { hilang = 1; return false; }
    c.addEventListener('webglcontextlost', e => e.preventDefault()); c.addEventListener('webglcontextrestored', () => { gl = null; });
    const sh = (t, s) => { const q = gl.createShader(t); gl.shaderSource(q, s); gl.compileShader(q); if (!gl.getShaderParameter(q, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(q)); return q; };
    const prog = (a, b) => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, '#version 300 es\nprecision highp float;\n' + a)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, '#version 300 es\nprecision highp float;precision highp sampler2DArrayShadow;\n' + b)); ['p', 'n', 'c', 'e'].forEach((x, i) => gl.bindAttribLocation(p, i, x)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); return p; };
    ps = prog('in vec3 p;uniform mat4 m;void main(){gl_Position=m*vec4(p,1.);}', 'void main(){}');
    pr = prog(`in vec3 p;in vec3 n;in vec4 c;in float e;uniform vec4 k;uniform vec2 zz;out vec3 P,Q;out vec4 C;out float E;
      void main(){P=p;Q=n;C=c;E=e;vec2 s=vec2(p.x-${A}*p.z,p.y+${B}*p.z);gl_Position=vec4((s.x-k.x)/k.z*2.-1.,1.-(s.y-k.y)/k.w*2.,-(p.z-zz.x)/zz.y,1.);}`,
    `in vec3 P,Q;in vec4 C;in float E;uniform sampler2DArrayShadow t;uniform mat4 M[${N}];uniform vec4 L[${N}];uniform float bias;out vec4 o;
      void main(){vec3 n=normalize(Q);float s=0.,pn=0.,oc=0.,tot=0.;
      for(int i=0;i<${N};i++){float d=max(dot(n,L[i].xyz),0.);vec4 q=M[i]*vec4(P+n*bias,1.);vec3 u=q.xyz*.5+.5;
        float w=texture(t,vec4(u.xy,float(i),u.z-.0025));s+=w*d*L[i].w;oc+=(1.-w)*L[i].w;tot+=L[i].w;}
      if(E>8.5){float a=oc/tot;o=vec4(vec3(.16,.08,.25),1.)*a*.62*C.a;return;}
      vec3 cahaya=vec3(.33,.285,.35)+s*vec3(1.,.97,.93)*1.02;
      vec3 w=C.rgb*mix(cahaya,vec3(1.),clamp(E,0.,1.));w=pow(min(w,vec3(1.)),vec3(1./2.2));o=vec4(w*C.a,C.a);}`);
    U = Object.fromEntries(['k', 'zz', 't', 'M', 'L', 'bias'].map(x => [x, gl.getUniformLocation(pr, x)])); Us.m = gl.getUniformLocation(ps, 'm');
    buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    [[3, 0], [3, 12], [4, 24], [1, 40]].forEach(([n, o], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 44, o); });
    peta = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D_ARRAY, peta); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 1, gl.DEPTH_COMPONENT24, PETA, PETA, N);
    for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D_ARRAY, a, b);
    fbo = gl.createFramebuffer(); kv = c; return true;
  }
  // bangun = fungsi yang menyusun kotak; hasil {u: alamat gambar, x, y, w, h} dalam satuan game
  function potret(bangun, res = 2, tetap, jenis = window.JENIS_POTRET || 'image/png') {
    if (!siap()) return null;
    mulai(); bangun(); if (!v.length && !kaca.length) return { u: '', x: 0, y: 0, w: 1, h: 1 };
    const b = tetap ? [...tetap, ...batas.slice(4)] : batas.slice(); const kt = [Math.floor(b[0] - 2), Math.floor(b[1] - 2)], w = Math.ceil(b[2] + 2) - kt[0], h = Math.ceil(b[3] + 2) - kt[1];
    res = Math.min(res, 4000 / w, 4000 / h); const pw = Math.round(w * res), ph = Math.round(h * res);
    if (kv.width < pw || kv.height < ph) { kv.width = Math.max(kv.width, pw); kv.height = Math.max(kv.height, ph); }
    const nv = v.length / 11; gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v.concat(kaca)), gl.DYNAMIC_DRAW);
    const T = [0, 1, 2].map(i => (b[4 + i] + b[7 + i]) / 2), R = Math.hypot(b[7] - b[4], b[8] - b[5], b[9] - b[6]) / 2 + 4, M = [];
    gl.useProgram(ps); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, PETA, PETA); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthMask(true);
    gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 2);
    arah.forEach((l, i) => {
      const s = norma([l[2], 0, -l[0]]), q = [l[1] * s[2] - l[2] * s[1], l[2] * s[0] - l[0] * s[2], l[0] * s[1] - l[1] * s[0]], t = a => -(a[0] * T[0] + a[1] * T[1] + a[2] * T[2]) / R;
      const m = [s[0] / R, q[0] / R, -l[0] / R, 0, s[1] / R, q[1] / R, -l[1] / R, 0, s[2] / R, q[2] / R, -l[2] / R, 0, t(s), t(q), -t(l), 1]; M.push(...m);
      gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, peta, 0, i); gl.clear(gl.DEPTH_BUFFER_BIT); gl.uniformMatrix4fv(Us.m, false, m); gl.drawArrays(gl.TRIANGLES, 0, nv);
    });
    gl.disable(gl.POLYGON_OFFSET_FILL); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, kv.height - ph, pw, ph); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(pr); gl.uniform4f(U.k, kt[0], kt[1], w, h); gl.uniform2f(U.zz, T[2], R * 1.5 + 200); gl.uniformMatrix4fv(U.M, false, M); gl.uniform4fv(U.L, arah.flat()); gl.uniform1f(U.bias, R * .0045); gl.uniform1i(U.t, 0);
    gl.drawArrays(gl.TRIANGLES, 0, nv);
    if (kaca.length) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.drawArrays(gl.TRIANGLES, nv, kaca.length / 11); gl.depthMask(true); }
    const c = document.createElement('canvas'); c.width = pw; c.height = ph; c.getContext('2d').drawImage(kv, 0, 0, pw, ph, 0, 0, pw, ph);
    return { u: c.toDataURL(jenis, .9), x: kt[0], y: kt[1], w, h };
  }
  // segitiga mentah untuk tampilan 3D (tiga.js); bidang penangkap bayangan dibuang
  function bentuk(bangun) { mulai(); bangun(); const q = []; for (let i = 0; i < kaca.length; i += 33) if (kaca[i + 10] < 8.5) for (let j = 0; j < 33; j++) q.push(kaca[i + j]); return { v, kaca: q }; }
  return { bentuk, A, B, k, pola, huruf, muka, di, tanah, potret, siap, get batas() { return batas; } };
})();
