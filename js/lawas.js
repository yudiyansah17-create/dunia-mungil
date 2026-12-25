(function() {
  var w = window, A = Array.prototype, E = w.Element && Element.prototype;
  function pasang(o, n, f) {
    if (o && !o[n]) {
      try {
        Object.defineProperty(o, n, { value: f, configurable: true, writable: true });
      } catch (e) {
        o[n] = f;
      }
    }
  }
  if (!w.globalThis) w.globalThis = w;
  pasang(A, "flat", function(d) {
    d = d === void 0 ? 1 : d;
    return A.reduce.call(this, function(a, b) {
      return a.concat(Array.isArray(b) && d > 0 ? b.flat(d - 1) : [b]);
    }, []);
  });
  pasang(A, "flatMap", function(f, t) {
    return A.map.call(this, f, t).flat();
  });
  [A, String.prototype, w.Uint8Array && Uint8Array.prototype].forEach(function(p) {
    pasang(p, "at", function(i) {
      i = Math.trunc(i) || 0;
      return this[i < 0 ? this.length + i : i];
    });
  });
  pasang(Object, "fromEntries", function(l) {
    var o = {};
    Array.from(l).forEach(function(q) {
      o[q[0]] = q[1];
    });
    return o;
  });
  pasang(w, "queueMicrotask", function(f) {
    Promise.resolve().then(f);
  });
  if (w.Promise) pasang(Promise.prototype, "finally", function(f) {
    return this.then(function(v) {
      return Promise.resolve(f()).then(function() {
        return v;
      });
    }, function(e) {
      return Promise.resolve(f()).then(function() {
        throw e;
      });
    });
  });
  if (w.HTMLImageElement) pasang(HTMLImageElement.prototype, "decode", function() {
    var i = this;
    return new Promise(function(y, t) {
      if (i.complete && i.naturalWidth) return y();
      i.addEventListener("load", function() {
        y();
      });
      i.addEventListener("error", t);
    });
  });
  pasang(E, "animate", function() {
    var a = { onfinish: null, cancel: function() {
    } };
    setTimeout(function() {
      if (a.onfinish) a.onfinish();
    }, 700);
    return a;
  });
  pasang(E, "setPointerCapture", function() {
  });
  pasang(E, "releasePointerCapture", function() {
  });
  ["localStorage", "sessionStorage"].forEach(function(n) {
    try {
      w[n].setItem("coba", "1");
      w[n].removeItem("coba");
    } catch (e) {
      var isi = {};
      try {
        Object.defineProperty(w, n, { configurable: true, value: { getItem: function(k) {
          return Object.prototype.hasOwnProperty.call(isi, k) ? isi[k] : null;
        }, setItem: function(k, v) {
          isi[k] = String(v);
        }, removeItem: function(k) {
          delete isi[k];
        } } });
        w["TANPA_" + n] = true;
      } catch (x) {
      }
    }
  });
  w.GALAT = "";
  w.addEventListener("error", function(e) {
    if (!w.GALAT && e.message) w.GALAT = e.message + " (" + String(e.filename || "").split("/").pop().split("?")[0] + ":" + (e.lineno || 0) + ")";
  });
})();
