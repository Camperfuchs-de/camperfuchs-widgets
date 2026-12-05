/**
* @vue/shared v3.4.12
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Fr(e, t) {
  const u = new Set(e.split(","));
  return t ? (r) => u.has(r.toLowerCase()) : (r) => u.has(r);
}
const Q = {}, It = [], Se = () => {
}, R0 = () => !1, Ou = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Tr = (e) => e.startsWith("onUpdate:"), ce = Object.assign, Rr = (e, t) => {
  const u = e.indexOf(t);
  u > -1 && e.splice(u, 1);
}, I0 = Object.prototype.hasOwnProperty, $ = (e, t) => I0.call(e, t), q = Array.isArray, Mt = (e) => Pu(e) === "[object Map]", co = (e) => Pu(e) === "[object Set]", U = (e) => typeof e == "function", ne = (e) => typeof e == "string", qt = (e) => typeof e == "symbol", ee = (e) => e !== null && typeof e == "object", so = (e) => (ee(e) || U(e)) && U(e.then) && U(e.catch), ao = Object.prototype.toString, Pu = (e) => ao.call(e), M0 = (e) => Pu(e).slice(8, -1), lo = (e) => Pu(e) === "[object Object]", Ir = (e) => ne(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, yu = /* @__PURE__ */ Fr(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Lu = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (u) => t[u] || (t[u] = e(u));
}, z0 = /-(\w)/g, ye = Lu((e) => e.replace(z0, (t, u) => u ? u.toUpperCase() : "")), O0 = /\B([A-Z])/g, Ie = Lu(
  (e) => e.replace(O0, "-$1").toLowerCase()
), Nu = Lu((e) => e.charAt(0).toUpperCase() + e.slice(1)), Yu = Lu((e) => e ? `on${Nu(e)}` : ""), ht = (e, t) => !Object.is(e, t), Ju = (e, t) => {
  for (let u = 0; u < e.length; u++)
    e[u](t);
}, Eu = (e, t, u) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    value: u
  });
}, P0 = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, an = (e) => {
  const t = ne(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let ln;
const fo = () => ln || (ln = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Mr(e) {
  if (q(e)) {
    const t = {};
    for (let u = 0; u < e.length; u++) {
      const r = e[u], n = ne(r) ? q0(r) : Mr(r);
      if (n)
        for (const o in n)
          t[o] = n[o];
    }
    return t;
  } else if (ne(e) || ee(e))
    return e;
}
const L0 = /;(?![^(]*\))/g, N0 = /:([^]+)/, B0 = /\/\*[^]*?\*\//g;
function q0(e) {
  const t = {};
  return e.replace(B0, "").split(L0).forEach((u) => {
    if (u) {
      const r = u.split(N0);
      r.length > 1 && (t[r[0].trim()] = r[1].trim());
    }
  }), t;
}
function at(e) {
  let t = "";
  if (ne(e))
    t = e;
  else if (q(e))
    for (let u = 0; u < e.length; u++) {
      const r = at(e[u]);
      r && (t += r + " ");
    }
  else if (ee(e))
    for (const u in e)
      e[u] && (t += u + " ");
  return t.trim();
}
const H0 = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", j0 = /* @__PURE__ */ Fr(H0);
function ho(e) {
  return !!e || e === "";
}
const z = (e) => ne(e) ? e : e == null ? "" : q(e) || ee(e) && (e.toString === ao || !U(e.toString)) ? JSON.stringify(e, po, 2) : String(e), po = (e, t) => t && t.__v_isRef ? po(e, t.value) : Mt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (u, [r, n], o) => (u[Xu(r, o) + " =>"] = n, u),
    {}
  )
} : co(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((u) => Xu(u))
} : qt(t) ? Xu(t) : ee(t) && !q(t) && !lo(t) ? String(t) : t, Xu = (e, t = "") => {
  var u;
  return qt(e) ? `Symbol(${(u = e.description) != null ? u : t})` : e;
};
/**
* @vue/reactivity v3.4.12
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Te;
class U0 {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this.effects = [], this.cleanups = [], this.parent = Te, !t && Te && (this.index = (Te.scopes || (Te.scopes = [])).push(
      this
    ) - 1);
  }
  get active() {
    return this._active;
  }
  run(t) {
    if (this._active) {
      const u = Te;
      try {
        return Te = this, t();
      } finally {
        Te = u;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    Te = this;
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    Te = this.parent;
  }
  stop(t) {
    if (this._active) {
      let u, r;
      for (u = 0, r = this.effects.length; u < r; u++)
        this.effects[u].stop();
      for (u = 0, r = this.cleanups.length; u < r; u++)
        this.cleanups[u]();
      if (this.scopes)
        for (u = 0, r = this.scopes.length; u < r; u++)
          this.scopes[u].stop(!0);
      if (!this.detached && this.parent && !t) {
        const n = this.parent.scopes.pop();
        n && n !== this && (this.parent.scopes[this.index] = n, n.index = this.index);
      }
      this.parent = void 0, this._active = !1;
    }
  }
}
function V0(e, t = Te) {
  t && t.active && t.effects.push(e);
}
function $0() {
  return Te;
}
let vt;
class zr {
  constructor(t, u, r, n) {
    this.fn = t, this.trigger = u, this.scheduler = r, this.active = !0, this.deps = [], this._dirtyLevel = 3, this._trackId = 0, this._runnings = 0, this._queryings = 0, this._depsLength = 0, V0(this, n);
  }
  get dirty() {
    if (this._dirtyLevel === 1) {
      this._dirtyLevel = 0, this._queryings++, Et();
      for (const t of this.deps)
        if (t.computed && (Z0(t.computed), this._dirtyLevel >= 2))
          break;
      At(), this._queryings--;
    }
    return this._dirtyLevel >= 2;
  }
  set dirty(t) {
    this._dirtyLevel = t ? 3 : 0;
  }
  run() {
    if (this._dirtyLevel = 0, !this.active)
      return this.fn();
    let t = ft, u = vt;
    try {
      return ft = !0, vt = this, this._runnings++, fn(this), this.fn();
    } finally {
      dn(this), this._runnings--, vt = u, ft = t;
    }
  }
  stop() {
    var t;
    this.active && (fn(this), dn(this), (t = this.onStop) == null || t.call(this), this.active = !1);
  }
}
function Z0(e) {
  return e.value;
}
function fn(e) {
  e._trackId++, e._depsLength = 0;
}
function dn(e) {
  if (e.deps && e.deps.length > e._depsLength) {
    for (let t = e._depsLength; t < e.deps.length; t++)
      bo(e.deps[t], e);
    e.deps.length = e._depsLength;
  }
}
function bo(e, t) {
  const u = e.get(t);
  u !== void 0 && t._trackId !== u && (e.delete(t), e.size === 0 && e.cleanup());
}
let ft = !0, hr = 0;
const mo = [];
function Et() {
  mo.push(ft), ft = !1;
}
function At() {
  const e = mo.pop();
  ft = e === void 0 ? !0 : e;
}
function Or() {
  hr++;
}
function Pr() {
  for (hr--; !hr && pr.length; )
    pr.shift()();
}
function _o(e, t, u) {
  if (t.get(e) !== e._trackId) {
    t.set(e, e._trackId);
    const r = e.deps[e._depsLength];
    r !== t ? (r && bo(r, e), e.deps[e._depsLength++] = t) : e._depsLength++;
  }
}
const pr = [];
function xo(e, t, u) {
  Or();
  for (const r of e.keys())
    if (!(!r.allowRecurse && r._runnings) && r._dirtyLevel < t && (!r._runnings || t !== 2)) {
      const n = r._dirtyLevel;
      r._dirtyLevel = t, n === 0 && (!r._queryings || t !== 2) && (r.trigger(), r.scheduler && pr.push(r.scheduler));
    }
  Pr();
}
const go = (e, t) => {
  const u = /* @__PURE__ */ new Map();
  return u.cleanup = e, u.computed = t, u;
}, br = /* @__PURE__ */ new WeakMap(), Ct = Symbol(""), mr = Symbol("");
function _e(e, t, u) {
  if (ft && vt) {
    let r = br.get(e);
    r || br.set(e, r = /* @__PURE__ */ new Map());
    let n = r.get(u);
    n || r.set(u, n = go(() => r.delete(u))), _o(
      vt,
      n
    );
  }
}
function Qe(e, t, u, r, n, o) {
  const i = br.get(e);
  if (!i)
    return;
  let c = [];
  if (t === "clear")
    c = [...i.values()];
  else if (u === "length" && q(e)) {
    const s = Number(r);
    i.forEach((a, l) => {
      (l === "length" || !qt(l) && l >= s) && c.push(a);
    });
  } else
    switch (u !== void 0 && c.push(i.get(u)), t) {
      case "add":
        q(e) ? Ir(u) && c.push(i.get("length")) : (c.push(i.get(Ct)), Mt(e) && c.push(i.get(mr)));
        break;
      case "delete":
        q(e) || (c.push(i.get(Ct)), Mt(e) && c.push(i.get(mr)));
        break;
      case "set":
        Mt(e) && c.push(i.get(Ct));
        break;
    }
  Or();
  for (const s of c)
    s && xo(
      s,
      3
    );
  Pr();
}
const W0 = /* @__PURE__ */ Fr("__proto__,__v_isRef,__isVue"), ko = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(qt)
), hn = /* @__PURE__ */ G0();
function G0() {
  const e = {};
  return ["includes", "indexOf", "lastIndexOf"].forEach((t) => {
    e[t] = function(...u) {
      const r = W(this);
      for (let o = 0, i = this.length; o < i; o++)
        _e(r, "get", o + "");
      const n = r[t](...u);
      return n === -1 || n === !1 ? r[t](...u.map(W)) : n;
    };
  }), ["push", "pop", "shift", "unshift", "splice"].forEach((t) => {
    e[t] = function(...u) {
      Et(), Or();
      const r = W(this)[t].apply(this, u);
      return Pr(), At(), r;
    };
  }), e;
}
function K0(e) {
  const t = W(this);
  return _e(t, "has", e), t.hasOwnProperty(e);
}
class wo {
  constructor(t = !1, u = !1) {
    this._isReadonly = t, this._shallow = u;
  }
  get(t, u, r) {
    const n = this._isReadonly, o = this._shallow;
    if (u === "__v_isReactive")
      return !n;
    if (u === "__v_isReadonly")
      return n;
    if (u === "__v_isShallow")
      return o;
    if (u === "__v_raw")
      return r === (n ? o ? si : Eo : o ? Co : vo).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the reciever is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(r) ? t : void 0;
    const i = q(t);
    if (!n) {
      if (i && $(hn, u))
        return Reflect.get(hn, u, r);
      if (u === "hasOwnProperty")
        return K0;
    }
    const c = Reflect.get(t, u, r);
    return (qt(u) ? ko.has(u) : W0(u)) || (n || _e(t, "get", u), o) ? c : xe(c) ? i && Ir(u) ? c : c.value : ee(c) ? n ? Ao(c) : Br(c) : c;
  }
}
class yo extends wo {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, u, r, n) {
    let o = t[u];
    if (!this._shallow) {
      const s = Lt(o);
      if (!Au(r) && !Lt(r) && (o = W(o), r = W(r)), !q(t) && xe(o) && !xe(r))
        return s ? !1 : (o.value = r, !0);
    }
    const i = q(t) && Ir(u) ? Number(u) < t.length : $(t, u), c = Reflect.set(t, u, r, n);
    return t === W(n) && (i ? ht(r, o) && Qe(t, "set", u, r) : Qe(t, "add", u, r)), c;
  }
  deleteProperty(t, u) {
    const r = $(t, u);
    t[u];
    const n = Reflect.deleteProperty(t, u);
    return n && r && Qe(t, "delete", u, void 0), n;
  }
  has(t, u) {
    const r = Reflect.has(t, u);
    return (!qt(u) || !ko.has(u)) && _e(t, "has", u), r;
  }
  ownKeys(t) {
    return _e(
      t,
      "iterate",
      q(t) ? "length" : Ct
    ), Reflect.ownKeys(t);
  }
}
class Y0 extends wo {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, u) {
    return !0;
  }
  deleteProperty(t, u) {
    return !0;
  }
}
const J0 = /* @__PURE__ */ new yo(), X0 = /* @__PURE__ */ new Y0(), Q0 = /* @__PURE__ */ new yo(
  !0
), Lr = (e) => e, Bu = (e) => Reflect.getPrototypeOf(e);
function pu(e, t, u = !1, r = !1) {
  e = e.__v_raw;
  const n = W(e), o = W(t);
  u || (ht(t, o) && _e(n, "get", t), _e(n, "get", o));
  const { has: i } = Bu(n), c = r ? Lr : u ? Hr : Xt;
  if (i.call(n, t))
    return c(e.get(t));
  if (i.call(n, o))
    return c(e.get(o));
  e !== n && e.get(t);
}
function bu(e, t = !1) {
  const u = this.__v_raw, r = W(u), n = W(e);
  return t || (ht(e, n) && _e(r, "has", e), _e(r, "has", n)), e === n ? u.has(e) : u.has(e) || u.has(n);
}
function mu(e, t = !1) {
  return e = e.__v_raw, !t && _e(W(e), "iterate", Ct), Reflect.get(e, "size", e);
}
function pn(e) {
  e = W(e);
  const t = W(this);
  return Bu(t).has.call(t, e) || (t.add(e), Qe(t, "add", e, e)), this;
}
function bn(e, t) {
  t = W(t);
  const u = W(this), { has: r, get: n } = Bu(u);
  let o = r.call(u, e);
  o || (e = W(e), o = r.call(u, e));
  const i = n.call(u, e);
  return u.set(e, t), o ? ht(t, i) && Qe(u, "set", e, t) : Qe(u, "add", e, t), this;
}
function mn(e) {
  const t = W(this), { has: u, get: r } = Bu(t);
  let n = u.call(t, e);
  n || (e = W(e), n = u.call(t, e)), r && r.call(t, e);
  const o = t.delete(e);
  return n && Qe(t, "delete", e, void 0), o;
}
function _n() {
  const e = W(this), t = e.size !== 0, u = e.clear();
  return t && Qe(e, "clear", void 0, void 0), u;
}
function _u(e, t) {
  return function(r, n) {
    const o = this, i = o.__v_raw, c = W(i), s = t ? Lr : e ? Hr : Xt;
    return !e && _e(c, "iterate", Ct), i.forEach((a, l) => r.call(n, s(a), s(l), o));
  };
}
function xu(e, t, u) {
  return function(...r) {
    const n = this.__v_raw, o = W(n), i = Mt(o), c = e === "entries" || e === Symbol.iterator && i, s = e === "keys" && i, a = n[e](...r), l = u ? Lr : t ? Hr : Xt;
    return !t && _e(
      o,
      "iterate",
      s ? mr : Ct
    ), {
      // iterator protocol
      next() {
        const { value: d, done: m } = a.next();
        return m ? { value: d, done: m } : {
          value: c ? [l(d[0]), l(d[1])] : l(d),
          done: m
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function rt(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function ei() {
  const e = {
    get(o) {
      return pu(this, o);
    },
    get size() {
      return mu(this);
    },
    has: bu,
    add: pn,
    set: bn,
    delete: mn,
    clear: _n,
    forEach: _u(!1, !1)
  }, t = {
    get(o) {
      return pu(this, o, !1, !0);
    },
    get size() {
      return mu(this);
    },
    has: bu,
    add: pn,
    set: bn,
    delete: mn,
    clear: _n,
    forEach: _u(!1, !0)
  }, u = {
    get(o) {
      return pu(this, o, !0);
    },
    get size() {
      return mu(this, !0);
    },
    has(o) {
      return bu.call(this, o, !0);
    },
    add: rt("add"),
    set: rt("set"),
    delete: rt("delete"),
    clear: rt("clear"),
    forEach: _u(!0, !1)
  }, r = {
    get(o) {
      return pu(this, o, !0, !0);
    },
    get size() {
      return mu(this, !0);
    },
    has(o) {
      return bu.call(this, o, !0);
    },
    add: rt("add"),
    set: rt("set"),
    delete: rt("delete"),
    clear: rt("clear"),
    forEach: _u(!0, !0)
  };
  return ["keys", "values", "entries", Symbol.iterator].forEach((o) => {
    e[o] = xu(
      o,
      !1,
      !1
    ), u[o] = xu(
      o,
      !0,
      !1
    ), t[o] = xu(
      o,
      !1,
      !0
    ), r[o] = xu(
      o,
      !0,
      !0
    );
  }), [
    e,
    u,
    t,
    r
  ];
}
const [
  ti,
  ui,
  ri,
  ni
] = /* @__PURE__ */ ei();
function Nr(e, t) {
  const u = t ? e ? ni : ri : e ? ui : ti;
  return (r, n, o) => n === "__v_isReactive" ? !e : n === "__v_isReadonly" ? e : n === "__v_raw" ? r : Reflect.get(
    $(u, n) && n in r ? u : r,
    n,
    o
  );
}
const oi = {
  get: /* @__PURE__ */ Nr(!1, !1)
}, ii = {
  get: /* @__PURE__ */ Nr(!1, !0)
}, ci = {
  get: /* @__PURE__ */ Nr(!0, !1)
}, vo = /* @__PURE__ */ new WeakMap(), Co = /* @__PURE__ */ new WeakMap(), Eo = /* @__PURE__ */ new WeakMap(), si = /* @__PURE__ */ new WeakMap();
function ai(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
function li(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : ai(M0(e));
}
function Br(e) {
  return Lt(e) ? e : qr(
    e,
    !1,
    J0,
    oi,
    vo
  );
}
function fi(e) {
  return qr(
    e,
    !1,
    Q0,
    ii,
    Co
  );
}
function Ao(e) {
  return qr(
    e,
    !0,
    X0,
    ci,
    Eo
  );
}
function qr(e, t, u, r, n) {
  if (!ee(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const o = n.get(e);
  if (o)
    return o;
  const i = li(e);
  if (i === 0)
    return e;
  const c = new Proxy(
    e,
    i === 2 ? r : u
  );
  return n.set(e, c), c;
}
function zt(e) {
  return Lt(e) ? zt(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Lt(e) {
  return !!(e && e.__v_isReadonly);
}
function Au(e) {
  return !!(e && e.__v_isShallow);
}
function Do(e) {
  return zt(e) || Lt(e);
}
function W(e) {
  const t = e && e.__v_raw;
  return t ? W(t) : e;
}
function So(e) {
  return Eu(e, "__v_skip", !0), e;
}
const Xt = (e) => ee(e) ? Br(e) : e, Hr = (e) => ee(e) ? Ao(e) : e;
class Fo {
  constructor(t, u, r, n) {
    this._setter = u, this.dep = void 0, this.__v_isRef = !0, this.__v_isReadonly = !1, this.effect = new zr(
      () => t(this._value),
      () => _r(this, 1)
    ), this.effect.computed = this, this.effect.active = this._cacheable = !n, this.__v_isReadonly = r;
  }
  get value() {
    const t = W(this);
    return To(t), (!t._cacheable || t.effect.dirty) && ht(t._value, t._value = t.effect.run()) && _r(t, 2), t._value;
  }
  set value(t) {
    this._setter(t);
  }
  // #region polyfill _dirty for backward compatibility third party code for Vue <= 3.3.x
  get _dirty() {
    return this.effect.dirty;
  }
  set _dirty(t) {
    this.effect.dirty = t;
  }
  // #endregion
}
function di(e, t, u = !1) {
  let r, n;
  const o = U(e);
  return o ? (r = e, n = Se) : (r = e.get, n = e.set), new Fo(r, n, o || !n, u);
}
function To(e) {
  ft && vt && (e = W(e), _o(
    vt,
    e.dep || (e.dep = go(
      () => e.dep = void 0,
      e instanceof Fo ? e : void 0
    ))
  ));
}
function _r(e, t = 3, u) {
  e = W(e);
  const r = e.dep;
  r && xo(
    r,
    t
  );
}
function xe(e) {
  return !!(e && e.__v_isRef === !0);
}
function Xe(e) {
  return hi(e, !1);
}
function hi(e, t) {
  return xe(e) ? e : new pi(e, t);
}
class pi {
  constructor(t, u) {
    this.__v_isShallow = u, this.dep = void 0, this.__v_isRef = !0, this._rawValue = u ? t : W(t), this._value = u ? t : Xt(t);
  }
  get value() {
    return To(this), this._value;
  }
  set value(t) {
    const u = this.__v_isShallow || Au(t) || Lt(t);
    t = u ? t : W(t), ht(t, this._rawValue) && (this._rawValue = t, this._value = u ? t : Xt(t), _r(this, 3));
  }
}
function bi(e) {
  return xe(e) ? e.value : e;
}
const mi = {
  get: (e, t, u) => bi(Reflect.get(e, t, u)),
  set: (e, t, u, r) => {
    const n = e[t];
    return xe(n) && !xe(u) ? (n.value = u, !0) : Reflect.set(e, t, u, r);
  }
};
function Ro(e) {
  return zt(e) ? e : new Proxy(e, mi);
}
/**
* @vue/runtime-core v3.4.12
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function dt(e, t, u, r) {
  let n;
  try {
    n = r ? e(...r) : e();
  } catch (o) {
    qu(o, t, u);
  }
  return n;
}
function ze(e, t, u, r) {
  if (U(e)) {
    const o = dt(e, t, u, r);
    return o && so(o) && o.catch((i) => {
      qu(i, t, u);
    }), o;
  }
  const n = [];
  for (let o = 0; o < e.length; o++)
    n.push(ze(e[o], t, u, r));
  return n;
}
function qu(e, t, u, r = !0) {
  const n = t ? t.vnode : null;
  if (t) {
    let o = t.parent;
    const i = t.proxy, c = `https://vuejs.org/errors/#runtime-${u}`;
    for (; o; ) {
      const a = o.ec;
      if (a) {
        for (let l = 0; l < a.length; l++)
          if (a[l](e, i, c) === !1)
            return;
      }
      o = o.parent;
    }
    const s = t.appContext.config.errorHandler;
    if (s) {
      dt(
        s,
        null,
        10,
        [e, i, c]
      );
      return;
    }
  }
  _i(e, u, n, r);
}
function _i(e, t, u, r = !0) {
  console.error(e);
}
let Qt = !1, xr = !1;
const le = [];
let je = 0;
const Ot = [];
let nt = null, yt = 0;
const Io = /* @__PURE__ */ Promise.resolve();
let jr = null;
function Mo(e) {
  const t = jr || Io;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function xi(e) {
  let t = je + 1, u = le.length;
  for (; t < u; ) {
    const r = t + u >>> 1, n = le[r], o = eu(n);
    o < e || o === e && n.pre ? t = r + 1 : u = r;
  }
  return t;
}
function Ur(e) {
  (!le.length || !le.includes(
    e,
    Qt && e.allowRecurse ? je + 1 : je
  )) && (e.id == null ? le.push(e) : le.splice(xi(e.id), 0, e), zo());
}
function zo() {
  !Qt && !xr && (xr = !0, jr = Io.then(Po));
}
function gi(e) {
  const t = le.indexOf(e);
  t > je && le.splice(t, 1);
}
function ki(e) {
  q(e) ? Ot.push(...e) : (!nt || !nt.includes(
    e,
    e.allowRecurse ? yt + 1 : yt
  )) && Ot.push(e), zo();
}
function xn(e, t, u = Qt ? je + 1 : 0) {
  for (; u < le.length; u++) {
    const r = le[u];
    if (r && r.pre) {
      if (e && r.id !== e.uid)
        continue;
      le.splice(u, 1), u--, r();
    }
  }
}
function Oo(e) {
  if (Ot.length) {
    const t = [...new Set(Ot)].sort(
      (u, r) => eu(u) - eu(r)
    );
    if (Ot.length = 0, nt) {
      nt.push(...t);
      return;
    }
    for (nt = t, yt = 0; yt < nt.length; yt++)
      nt[yt]();
    nt = null, yt = 0;
  }
}
const eu = (e) => e.id == null ? 1 / 0 : e.id, wi = (e, t) => {
  const u = eu(e) - eu(t);
  if (u === 0) {
    if (e.pre && !t.pre)
      return -1;
    if (t.pre && !e.pre)
      return 1;
  }
  return u;
};
function Po(e) {
  xr = !1, Qt = !0, le.sort(wi);
  try {
    for (je = 0; je < le.length; je++) {
      const t = le[je];
      t && t.active !== !1 && dt(t, null, 14);
    }
  } finally {
    je = 0, le.length = 0, Oo(), Qt = !1, jr = null, (le.length || Ot.length) && Po();
  }
}
function yi(e, t, ...u) {
  if (e.isUnmounted)
    return;
  const r = e.vnode.props || Q;
  let n = u;
  const o = t.startsWith("update:"), i = o && t.slice(7);
  if (i && i in r) {
    const l = `${i === "modelValue" ? "model" : i}Modifiers`, { number: d, trim: m } = r[l] || Q;
    m && (n = u.map((_) => ne(_) ? _.trim() : _)), d && (n = u.map(P0));
  }
  let c, s = r[c = Yu(t)] || // also try camelCase event handler (#2249)
  r[c = Yu(ye(t))];
  !s && o && (s = r[c = Yu(Ie(t))]), s && ze(
    s,
    e,
    6,
    n
  );
  const a = r[c + "Once"];
  if (a) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[c])
      return;
    e.emitted[c] = !0, ze(
      a,
      e,
      6,
      n
    );
  }
}
function Lo(e, t, u = !1) {
  const r = t.emitsCache, n = r.get(e);
  if (n !== void 0)
    return n;
  const o = e.emits;
  let i = {}, c = !1;
  if (!U(e)) {
    const s = (a) => {
      const l = Lo(a, t, !0);
      l && (c = !0, ce(i, l));
    };
    !u && t.mixins.length && t.mixins.forEach(s), e.extends && s(e.extends), e.mixins && e.mixins.forEach(s);
  }
  return !o && !c ? (ee(e) && r.set(e, null), null) : (q(o) ? o.forEach((s) => i[s] = null) : ce(i, o), ee(e) && r.set(e, i), i);
}
function Hu(e, t) {
  return !e || !Ou(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), $(e, t[0].toLowerCase() + t.slice(1)) || $(e, Ie(t)) || $(e, t));
}
let he = null, No = null;
function Du(e) {
  const t = he;
  return he = e, No = e && e.type.__scopeId || null, t;
}
function et(e, t = he, u) {
  if (!t || e._n)
    return e;
  const r = (...n) => {
    r._d && Tn(-1);
    const o = Du(t);
    let i;
    try {
      i = e(...n);
    } finally {
      Du(o), r._d && Tn(1);
    }
    return i;
  };
  return r._n = !0, r._c = !0, r._d = !0, r;
}
function Qu(e) {
  const {
    type: t,
    vnode: u,
    proxy: r,
    withProxy: n,
    props: o,
    propsOptions: [i],
    slots: c,
    attrs: s,
    emit: a,
    render: l,
    renderCache: d,
    data: m,
    setupState: _,
    ctx: b,
    inheritAttrs: S
  } = e;
  let O, N;
  const j = Du(e);
  try {
    if (u.shapeFlag & 4) {
      const R = n || r, A = R;
      O = He(
        l.call(
          A,
          R,
          d,
          o,
          _,
          m,
          b
        )
      ), N = s;
    } else {
      const R = t;
      O = He(
        R.length > 1 ? R(
          o,
          { attrs: s, slots: c, emit: a }
        ) : R(
          o,
          null
          /* we know it doesn't need it */
        )
      ), N = t.props ? s : vi(s);
    }
  } catch (R) {
    Jt.length = 0, qu(R, e, 1), O = Oe(pt);
  }
  let C = O;
  if (N && S !== !1) {
    const R = Object.keys(N), { shapeFlag: A } = C;
    R.length && A & 7 && (i && R.some(Tr) && (N = Ci(
      N,
      i
    )), C = Nt(C, N));
  }
  return u.dirs && (C = Nt(C), C.dirs = C.dirs ? C.dirs.concat(u.dirs) : u.dirs), u.transition && (C.transition = u.transition), O = C, Du(j), O;
}
const vi = (e) => {
  let t;
  for (const u in e)
    (u === "class" || u === "style" || Ou(u)) && ((t || (t = {}))[u] = e[u]);
  return t;
}, Ci = (e, t) => {
  const u = {};
  for (const r in e)
    (!Tr(r) || !(r.slice(9) in t)) && (u[r] = e[r]);
  return u;
};
function Ei(e, t, u) {
  const { props: r, children: n, component: o } = e, { props: i, children: c, patchFlag: s } = t, a = o.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (u && s >= 0) {
    if (s & 1024)
      return !0;
    if (s & 16)
      return r ? gn(r, i, a) : !!i;
    if (s & 8) {
      const l = t.dynamicProps;
      for (let d = 0; d < l.length; d++) {
        const m = l[d];
        if (i[m] !== r[m] && !Hu(a, m))
          return !0;
      }
    }
  } else
    return (n || c) && (!c || !c.$stable) ? !0 : r === i ? !1 : r ? i ? gn(r, i, a) : !0 : !!i;
  return !1;
}
function gn(e, t, u) {
  const r = Object.keys(t);
  if (r.length !== Object.keys(e).length)
    return !0;
  for (let n = 0; n < r.length; n++) {
    const o = r[n];
    if (t[o] !== e[o] && !Hu(u, o))
      return !0;
  }
  return !1;
}
function Ai({ vnode: e, parent: t }, u) {
  for (; t; ) {
    const r = t.subTree;
    if (r.suspense && r.suspense.activeBranch === e && (r.el = e.el), r === e)
      (e = t.vnode).el = u, t = t.parent;
    else
      break;
  }
}
const Bo = "components";
function Re(e, t) {
  return Si(Bo, e, !0, t) || e;
}
const Di = Symbol.for("v-ndc");
function Si(e, t, u = !0, r = !1) {
  const n = he || fe;
  if (n) {
    const o = n.type;
    if (e === Bo) {
      const c = yc(
        o,
        !1
      );
      if (c && (c === t || c === ye(t) || c === Nu(ye(t))))
        return o;
    }
    const i = (
      // local registration
      // check instance[type] first which is resolved for options API
      kn(n[e] || o[e], t) || // global registration
      kn(n.appContext[e], t)
    );
    return !i && r ? o : i;
  }
}
function kn(e, t) {
  return e && (e[t] || e[ye(t)] || e[Nu(ye(t))]);
}
const Fi = (e) => e.__isSuspense;
function Ti(e, t) {
  t && t.pendingBranch ? q(e) ? t.effects.push(...e) : t.effects.push(e) : ki(e);
}
const Ri = Symbol.for("v-scx"), Ii = () => vu(Ri), gu = {};
function er(e, t, u) {
  return qo(e, t, u);
}
function qo(e, t, {
  immediate: u,
  deep: r,
  flush: n,
  once: o,
  onTrack: i,
  onTrigger: c
} = Q) {
  if (t && o) {
    const I = t;
    t = (...K) => {
      I(...K), A();
    };
  }
  const s = fe, a = (I) => r === !0 ? I : (
    // for deep: false, only traverse root-level properties
    Rt(I, r === !1 ? 1 : void 0)
  );
  let l, d = !1, m = !1;
  if (xe(e) ? (l = () => e.value, d = Au(e)) : zt(e) ? (l = () => a(e), d = !0) : q(e) ? (m = !0, d = e.some((I) => zt(I) || Au(I)), l = () => e.map((I) => {
    if (xe(I))
      return I.value;
    if (zt(I))
      return a(I);
    if (U(I))
      return dt(I, s, 2);
  })) : U(e) ? t ? l = () => dt(e, s, 2) : l = () => (_ && _(), ze(
    e,
    s,
    3,
    [b]
  )) : l = Se, t && r) {
    const I = l;
    l = () => Rt(I());
  }
  let _, b = (I) => {
    _ = C.onStop = () => {
      dt(I, s, 4), _ = C.onStop = void 0;
    };
  }, S;
  if ($u)
    if (b = Se, t ? u && ze(t, s, 3, [
      l(),
      m ? [] : void 0,
      b
    ]) : l(), n === "sync") {
      const I = Ii();
      S = I.__watcherHandles || (I.__watcherHandles = []);
    } else
      return Se;
  let O = m ? new Array(e.length).fill(gu) : gu;
  const N = () => {
    if (!(!C.active || !C.dirty))
      if (t) {
        const I = C.run();
        (r || d || (m ? I.some((K, ue) => ht(K, O[ue])) : ht(I, O))) && (_ && _(), ze(t, s, 3, [
          I,
          // pass undefined as the old value when it's changed for the first time
          O === gu ? void 0 : m && O[0] === gu ? [] : O,
          b
        ]), O = I);
      } else
        C.run();
  };
  N.allowRecurse = !!t;
  let j;
  n === "sync" ? j = N : n === "post" ? j = () => be(N, s && s.suspense) : (N.pre = !0, s && (N.id = s.uid), j = () => Ur(N));
  const C = new zr(l, Se, j), R = $0(), A = () => {
    C.stop(), R && Rr(R.effects, C);
  };
  return t ? u ? N() : O = C.run() : n === "post" ? be(
    C.run.bind(C),
    s && s.suspense
  ) : C.run(), S && S.push(A), A;
}
function Mi(e, t, u) {
  const r = this.proxy, n = ne(e) ? e.includes(".") ? Ho(r, e) : () => r[e] : e.bind(r, r);
  let o;
  U(t) ? o = t : (o = t.handler, u = t);
  const i = cu(this), c = qo(n, o.bind(r), u);
  return i(), c;
}
function Ho(e, t) {
  const u = t.split(".");
  return () => {
    let r = e;
    for (let n = 0; n < u.length && r; n++)
      r = r[u[n]];
    return r;
  };
}
function Rt(e, t, u = 0, r) {
  if (!ee(e) || e.__v_skip)
    return e;
  if (t && t > 0) {
    if (u >= t)
      return e;
    u++;
  }
  if (r = r || /* @__PURE__ */ new Set(), r.has(e))
    return e;
  if (r.add(e), xe(e))
    Rt(e.value, t, u, r);
  else if (q(e))
    for (let n = 0; n < e.length; n++)
      Rt(e[n], t, u, r);
  else if (co(e) || Mt(e))
    e.forEach((n) => {
      Rt(n, t, u, r);
    });
  else if (lo(e))
    for (const n in e)
      Rt(e[n], t, u, r);
  return e;
}
function gt(e, t, u, r) {
  const n = e.dirs, o = t && t.dirs;
  for (let i = 0; i < n.length; i++) {
    const c = n[i];
    o && (c.oldValue = o[i].value);
    let s = c.dir[r];
    s && (Et(), ze(s, u, 8, [
      e.el,
      c,
      e,
      t
    ]), At());
  }
}
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function zi(e, t) {
  return U(e) ? (
    // #8326: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    ce({ name: e.name }, t, { setup: e })
  ) : e;
}
const Kt = (e) => !!e.type.__asyncLoader, jo = (e) => e.type.__isKeepAlive;
function Oi(e, t) {
  Uo(e, "a", t);
}
function Pi(e, t) {
  Uo(e, "da", t);
}
function Uo(e, t, u = fe) {
  const r = e.__wdc || (e.__wdc = () => {
    let n = u;
    for (; n; ) {
      if (n.isDeactivated)
        return;
      n = n.parent;
    }
    return e();
  });
  if (ju(t, r, u), u) {
    let n = u.parent;
    for (; n && n.parent; )
      jo(n.parent.vnode) && Li(r, t, u, n), n = n.parent;
  }
}
function Li(e, t, u, r) {
  const n = ju(
    t,
    e,
    r,
    !0
    /* prepend */
  );
  $o(() => {
    Rr(r[t], n);
  }, u);
}
function ju(e, t, u = fe, r = !1) {
  if (u) {
    const n = u[e] || (u[e] = []), o = t.__weh || (t.__weh = (...i) => {
      if (u.isUnmounted)
        return;
      Et();
      const c = cu(u), s = ze(t, u, e, i);
      return c(), At(), s;
    });
    return r ? n.unshift(o) : n.push(o), o;
  }
}
const tt = (e) => (t, u = fe) => (
  // post-create lifecycle registrations are noops during SSR (except for serverPrefetch)
  (!$u || e === "sp") && ju(e, (...r) => t(...r), u)
), Ni = tt("bm"), Vo = tt("m"), Bi = tt("bu"), qi = tt("u"), Hi = tt("bum"), $o = tt("um"), ji = tt("sp"), Ui = tt(
  "rtg"
), Vi = tt(
  "rtc"
);
function $i(e, t = fe) {
  ju("ec", e, t);
}
function Su(e, t, u, r) {
  let n;
  const o = u && u[r];
  if (q(e) || ne(e)) {
    n = new Array(e.length);
    for (let i = 0, c = e.length; i < c; i++)
      n[i] = t(e[i], i, void 0, o && o[i]);
  } else if (typeof e == "number") {
    n = new Array(e);
    for (let i = 0; i < e; i++)
      n[i] = t(i + 1, i, void 0, o && o[i]);
  } else if (ee(e))
    if (e[Symbol.iterator])
      n = Array.from(
        e,
        (i, c) => t(i, c, void 0, o && o[c])
      );
    else {
      const i = Object.keys(e);
      n = new Array(i.length);
      for (let c = 0, s = i.length; c < s; c++) {
        const a = i[c];
        n[c] = t(e[a], a, c, o && o[c]);
      }
    }
  else
    n = [];
  return u && (u[r] = n), n;
}
function wn(e, t, u = {}, r, n) {
  if (he.isCE || he.parent && Kt(he.parent) && he.parent.isCE)
    return t !== "default" && (u.name = t), Oe("slot", u, r && r());
  let o = e[t];
  o && o._c && (o._d = !1), T();
  const i = o && Zo(o(u)), c = me(
    ae,
    {
      key: u.key || // slot content array of a dynamic conditional slot may have a branch
      // key attached in the `createSlots` helper, respect that
      i && i.key || `_${t}`
    },
    i || (r ? r() : []),
    i && e._ === 1 ? 64 : -2
  );
  return !n && c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), o && o._c && (o._d = !0), c;
}
function Zo(e) {
  return e.some((t) => r0(t) ? !(t.type === pt || t.type === ae && !Zo(t.children)) : !0) ? e : null;
}
const gr = (e) => e ? o0(e) ? Wr(e) || e.proxy : gr(e.parent) : null, Yt = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ ce(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => gr(e.parent),
    $root: (e) => gr(e.root),
    $emit: (e) => e.emit,
    $options: (e) => Vr(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      e.effect.dirty = !0, Ur(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Mo.bind(e.proxy)),
    $watch: (e) => Mi.bind(e)
  })
), tr = (e, t) => e !== Q && !e.__isScriptSetup && $(e, t), Zi = {
  get({ _: e }, t) {
    const { ctx: u, setupState: r, data: n, props: o, accessCache: i, type: c, appContext: s } = e;
    let a;
    if (t[0] !== "$") {
      const _ = i[t];
      if (_ !== void 0)
        switch (_) {
          case 1:
            return r[t];
          case 2:
            return n[t];
          case 4:
            return u[t];
          case 3:
            return o[t];
        }
      else {
        if (tr(r, t))
          return i[t] = 1, r[t];
        if (n !== Q && $(n, t))
          return i[t] = 2, n[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (a = e.propsOptions[0]) && $(a, t)
        )
          return i[t] = 3, o[t];
        if (u !== Q && $(u, t))
          return i[t] = 4, u[t];
        kr && (i[t] = 0);
      }
    }
    const l = Yt[t];
    let d, m;
    if (l)
      return t === "$attrs" && _e(e, "get", t), l(e);
    if (
      // css module (injected by vue-loader)
      (d = c.__cssModules) && (d = d[t])
    )
      return d;
    if (u !== Q && $(u, t))
      return i[t] = 4, u[t];
    if (
      // global properties
      m = s.config.globalProperties, $(m, t)
    )
      return m[t];
  },
  set({ _: e }, t, u) {
    const { data: r, setupState: n, ctx: o } = e;
    return tr(n, t) ? (n[t] = u, !0) : r !== Q && $(r, t) ? (r[t] = u, !0) : $(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = u, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: u, ctx: r, appContext: n, propsOptions: o }
  }, i) {
    let c;
    return !!u[i] || e !== Q && $(e, i) || tr(t, i) || (c = o[0]) && $(c, i) || $(r, i) || $(Yt, i) || $(n.config.globalProperties, i);
  },
  defineProperty(e, t, u) {
    return u.get != null ? e._.accessCache[t] = 0 : $(u, "value") && this.set(e, t, u.value, null), Reflect.defineProperty(e, t, u);
  }
};
function yn(e) {
  return q(e) ? e.reduce(
    (t, u) => (t[u] = null, t),
    {}
  ) : e;
}
let kr = !0;
function Wi(e) {
  const t = Vr(e), u = e.proxy, r = e.ctx;
  kr = !1, t.beforeCreate && vn(t.beforeCreate, e, "bc");
  const {
    // state
    data: n,
    computed: o,
    methods: i,
    watch: c,
    provide: s,
    inject: a,
    // lifecycle
    created: l,
    beforeMount: d,
    mounted: m,
    beforeUpdate: _,
    updated: b,
    activated: S,
    deactivated: O,
    beforeDestroy: N,
    beforeUnmount: j,
    destroyed: C,
    unmounted: R,
    render: A,
    renderTracked: I,
    renderTriggered: K,
    errorCaptured: ue,
    serverPrefetch: Ce,
    // public API
    expose: Ee,
    inheritAttrs: Le,
    // assets
    components: We,
    directives: Ge,
    filters: Ke
  } = t;
  if (a && Gi(a, r, null), i)
    for (const J in i) {
      const G = i[J];
      U(G) && (r[J] = G.bind(u));
    }
  if (n) {
    const J = n.call(u, u);
    ee(J) && (e.data = Br(J));
  }
  if (kr = !0, o)
    for (const J in o) {
      const G = o[J], Ne = U(G) ? G.bind(u, u) : U(G.get) ? G.get.bind(u, u) : Se, _t = !U(G) && U(G.set) ? G.set.bind(u) : Se, Be = Gr({
        get: Ne,
        set: _t
      });
      Object.defineProperty(r, J, {
        enumerable: !0,
        configurable: !0,
        get: () => Be.value,
        set: (ke) => Be.value = ke
      });
    }
  if (c)
    for (const J in c)
      Wo(c[J], r, u, J);
  if (s) {
    const J = U(s) ? s.call(u) : s;
    Reflect.ownKeys(J).forEach((G) => {
      ec(G, J[G]);
    });
  }
  l && vn(l, e, "c");
  function re(J, G) {
    q(G) ? G.forEach((Ne) => J(Ne.bind(u))) : G && J(G.bind(u));
  }
  if (re(Ni, d), re(Vo, m), re(Bi, _), re(qi, b), re(Oi, S), re(Pi, O), re($i, ue), re(Vi, I), re(Ui, K), re(Hi, j), re($o, R), re(ji, Ce), q(Ee))
    if (Ee.length) {
      const J = e.exposed || (e.exposed = {});
      Ee.forEach((G) => {
        Object.defineProperty(J, G, {
          get: () => u[G],
          set: (Ne) => u[G] = Ne
        });
      });
    } else
      e.exposed || (e.exposed = {});
  A && e.render === Se && (e.render = A), Le != null && (e.inheritAttrs = Le), We && (e.components = We), Ge && (e.directives = Ge);
}
function Gi(e, t, u = Se) {
  q(e) && (e = wr(e));
  for (const r in e) {
    const n = e[r];
    let o;
    ee(n) ? "default" in n ? o = vu(
      n.from || r,
      n.default,
      !0
    ) : o = vu(n.from || r) : o = vu(n), xe(o) ? Object.defineProperty(t, r, {
      enumerable: !0,
      configurable: !0,
      get: () => o.value,
      set: (i) => o.value = i
    }) : t[r] = o;
  }
}
function vn(e, t, u) {
  ze(
    q(e) ? e.map((r) => r.bind(t.proxy)) : e.bind(t.proxy),
    t,
    u
  );
}
function Wo(e, t, u, r) {
  const n = r.includes(".") ? Ho(u, r) : () => u[r];
  if (ne(e)) {
    const o = t[e];
    U(o) && er(n, o);
  } else if (U(e))
    er(n, e.bind(u));
  else if (ee(e))
    if (q(e))
      e.forEach((o) => Wo(o, t, u, r));
    else {
      const o = U(e.handler) ? e.handler.bind(u) : t[e.handler];
      U(o) && er(n, o, e);
    }
}
function Vr(e) {
  const t = e.type, { mixins: u, extends: r } = t, {
    mixins: n,
    optionsCache: o,
    config: { optionMergeStrategies: i }
  } = e.appContext, c = o.get(t);
  let s;
  return c ? s = c : !n.length && !u && !r ? s = t : (s = {}, n.length && n.forEach(
    (a) => Fu(s, a, i, !0)
  ), Fu(s, t, i)), ee(t) && o.set(t, s), s;
}
function Fu(e, t, u, r = !1) {
  const { mixins: n, extends: o } = t;
  o && Fu(e, o, u, !0), n && n.forEach(
    (i) => Fu(e, i, u, !0)
  );
  for (const i in t)
    if (!(r && i === "expose")) {
      const c = Ki[i] || u && u[i];
      e[i] = c ? c(e[i], t[i]) : t[i];
    }
  return e;
}
const Ki = {
  data: Cn,
  props: En,
  emits: En,
  // objects
  methods: Gt,
  computed: Gt,
  // lifecycle
  beforeCreate: de,
  created: de,
  beforeMount: de,
  mounted: de,
  beforeUpdate: de,
  updated: de,
  beforeDestroy: de,
  beforeUnmount: de,
  destroyed: de,
  unmounted: de,
  activated: de,
  deactivated: de,
  errorCaptured: de,
  serverPrefetch: de,
  // assets
  components: Gt,
  directives: Gt,
  // watch
  watch: Ji,
  // provide / inject
  provide: Cn,
  inject: Yi
};
function Cn(e, t) {
  return t ? e ? function() {
    return ce(
      U(e) ? e.call(this, this) : e,
      U(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Yi(e, t) {
  return Gt(wr(e), wr(t));
}
function wr(e) {
  if (q(e)) {
    const t = {};
    for (let u = 0; u < e.length; u++)
      t[e[u]] = e[u];
    return t;
  }
  return e;
}
function de(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Gt(e, t) {
  return e ? ce(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function En(e, t) {
  return e ? q(e) && q(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : ce(
    /* @__PURE__ */ Object.create(null),
    yn(e),
    yn(t ?? {})
  ) : t;
}
function Ji(e, t) {
  if (!e)
    return t;
  if (!t)
    return e;
  const u = ce(/* @__PURE__ */ Object.create(null), e);
  for (const r in t)
    u[r] = de(e[r], t[r]);
  return u;
}
function Go() {
  return {
    app: null,
    config: {
      isNativeTag: R0,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let Xi = 0;
function Qi(e, t) {
  return function(r, n = null) {
    U(r) || (r = ce({}, r)), n != null && !ee(n) && (n = null);
    const o = Go(), i = /* @__PURE__ */ new WeakSet();
    let c = !1;
    const s = o.app = {
      _uid: Xi++,
      _component: r,
      _props: n,
      _container: null,
      _context: o,
      _instance: null,
      version: Cc,
      get config() {
        return o.config;
      },
      set config(a) {
      },
      use(a, ...l) {
        return i.has(a) || (a && U(a.install) ? (i.add(a), a.install(s, ...l)) : U(a) && (i.add(a), a(s, ...l))), s;
      },
      mixin(a) {
        return o.mixins.includes(a) || o.mixins.push(a), s;
      },
      component(a, l) {
        return l ? (o.components[a] = l, s) : o.components[a];
      },
      directive(a, l) {
        return l ? (o.directives[a] = l, s) : o.directives[a];
      },
      mount(a, l, d) {
        if (!c) {
          const m = Oe(r, n);
          return m.appContext = o, d === !0 ? d = "svg" : d === !1 && (d = void 0), l && t ? t(m, a) : e(m, a, d), c = !0, s._container = a, a.__vue_app__ = s, Wr(m.component) || m.component.proxy;
        }
      },
      unmount() {
        c && (e(null, s._container), delete s._container.__vue_app__);
      },
      provide(a, l) {
        return o.provides[a] = l, s;
      },
      runWithContext(a) {
        Tu = s;
        try {
          return a();
        } finally {
          Tu = null;
        }
      }
    };
    return s;
  };
}
let Tu = null;
function ec(e, t) {
  if (fe) {
    let u = fe.provides;
    const r = fe.parent && fe.parent.provides;
    r === u && (u = fe.provides = Object.create(r)), u[e] = t;
  }
}
function vu(e, t, u = !1) {
  const r = fe || he;
  if (r || Tu) {
    const n = r ? r.parent == null ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : Tu._context.provides;
    if (n && e in n)
      return n[e];
    if (arguments.length > 1)
      return u && U(t) ? t.call(r && r.proxy) : t;
  }
}
function tc(e, t, u, r = !1) {
  const n = {}, o = {};
  Eu(o, Vu, 1), e.propsDefaults = /* @__PURE__ */ Object.create(null), Ko(e, t, n, o);
  for (const i in e.propsOptions[0])
    i in n || (n[i] = void 0);
  u ? e.props = r ? n : fi(n) : e.type.props ? e.props = n : e.props = o, e.attrs = o;
}
function uc(e, t, u, r) {
  const {
    props: n,
    attrs: o,
    vnode: { patchFlag: i }
  } = e, c = W(n), [s] = e.propsOptions;
  let a = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (r || i > 0) && !(i & 16)
  ) {
    if (i & 8) {
      const l = e.vnode.dynamicProps;
      for (let d = 0; d < l.length; d++) {
        let m = l[d];
        if (Hu(e.emitsOptions, m))
          continue;
        const _ = t[m];
        if (s)
          if ($(o, m))
            _ !== o[m] && (o[m] = _, a = !0);
          else {
            const b = ye(m);
            n[b] = yr(
              s,
              c,
              b,
              _,
              e,
              !1
            );
          }
        else
          _ !== o[m] && (o[m] = _, a = !0);
      }
    }
  } else {
    Ko(e, t, n, o) && (a = !0);
    let l;
    for (const d in c)
      (!t || // for camelCase
      !$(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((l = Ie(d)) === d || !$(t, l))) && (s ? u && // for camelCase
      (u[d] !== void 0 || // for kebab-case
      u[l] !== void 0) && (n[d] = yr(
        s,
        c,
        d,
        void 0,
        e,
        !0
      )) : delete n[d]);
    if (o !== c)
      for (const d in o)
        (!t || !$(t, d)) && (delete o[d], a = !0);
  }
  a && Qe(e, "set", "$attrs");
}
function Ko(e, t, u, r) {
  const [n, o] = e.propsOptions;
  let i = !1, c;
  if (t)
    for (let s in t) {
      if (yu(s))
        continue;
      const a = t[s];
      let l;
      n && $(n, l = ye(s)) ? !o || !o.includes(l) ? u[l] = a : (c || (c = {}))[l] = a : Hu(e.emitsOptions, s) || (!(s in r) || a !== r[s]) && (r[s] = a, i = !0);
    }
  if (o) {
    const s = W(u), a = c || Q;
    for (let l = 0; l < o.length; l++) {
      const d = o[l];
      u[d] = yr(
        n,
        s,
        d,
        a[d],
        e,
        !$(a, d)
      );
    }
  }
  return i;
}
function yr(e, t, u, r, n, o) {
  const i = e[u];
  if (i != null) {
    const c = $(i, "default");
    if (c && r === void 0) {
      const s = i.default;
      if (i.type !== Function && !i.skipFactory && U(s)) {
        const { propsDefaults: a } = n;
        if (u in a)
          r = a[u];
        else {
          const l = cu(n);
          r = a[u] = s.call(
            null,
            t
          ), l();
        }
      } else
        r = s;
    }
    i[
      0
      /* shouldCast */
    ] && (o && !c ? r = !1 : i[
      1
      /* shouldCastTrue */
    ] && (r === "" || r === Ie(u)) && (r = !0));
  }
  return r;
}
function Yo(e, t, u = !1) {
  const r = t.propsCache, n = r.get(e);
  if (n)
    return n;
  const o = e.props, i = {}, c = [];
  let s = !1;
  if (!U(e)) {
    const l = (d) => {
      s = !0;
      const [m, _] = Yo(d, t, !0);
      ce(i, m), _ && c.push(..._);
    };
    !u && t.mixins.length && t.mixins.forEach(l), e.extends && l(e.extends), e.mixins && e.mixins.forEach(l);
  }
  if (!o && !s)
    return ee(e) && r.set(e, It), It;
  if (q(o))
    for (let l = 0; l < o.length; l++) {
      const d = ye(o[l]);
      An(d) && (i[d] = Q);
    }
  else if (o)
    for (const l in o) {
      const d = ye(l);
      if (An(d)) {
        const m = o[l], _ = i[d] = q(m) || U(m) ? { type: m } : ce({}, m);
        if (_) {
          const b = Fn(Boolean, _.type), S = Fn(String, _.type);
          _[
            0
            /* shouldCast */
          ] = b > -1, _[
            1
            /* shouldCastTrue */
          ] = S < 0 || b < S, (b > -1 || $(_, "default")) && c.push(d);
        }
      }
    }
  const a = [i, c];
  return ee(e) && r.set(e, a), a;
}
function An(e) {
  return e[0] !== "$";
}
function Dn(e) {
  const t = e && e.toString().match(/^\s*(function|class) (\w+)/);
  return t ? t[2] : e === null ? "null" : "";
}
function Sn(e, t) {
  return Dn(e) === Dn(t);
}
function Fn(e, t) {
  return q(t) ? t.findIndex((u) => Sn(u, e)) : U(t) && Sn(t, e) ? 0 : -1;
}
const Jo = (e) => e[0] === "_" || e === "$stable", $r = (e) => q(e) ? e.map(He) : [He(e)], rc = (e, t, u) => {
  if (t._n)
    return t;
  const r = et((...n) => $r(t(...n)), u);
  return r._c = !1, r;
}, Xo = (e, t, u) => {
  const r = e._ctx;
  for (const n in e) {
    if (Jo(n))
      continue;
    const o = e[n];
    if (U(o))
      t[n] = rc(n, o, r);
    else if (o != null) {
      const i = $r(o);
      t[n] = () => i;
    }
  }
}, Qo = (e, t) => {
  const u = $r(t);
  e.slots.default = () => u;
}, nc = (e, t) => {
  if (e.vnode.shapeFlag & 32) {
    const u = t._;
    u ? (e.slots = W(t), Eu(t, "_", u)) : Xo(
      t,
      e.slots = {}
    );
  } else
    e.slots = {}, t && Qo(e, t);
  Eu(e.slots, Vu, 1);
}, oc = (e, t, u) => {
  const { vnode: r, slots: n } = e;
  let o = !0, i = Q;
  if (r.shapeFlag & 32) {
    const c = t._;
    c ? u && c === 1 ? o = !1 : (ce(n, t), !u && c === 1 && delete n._) : (o = !t.$stable, Xo(t, n)), i = t;
  } else
    t && (Qo(e, t), i = { default: 1 });
  if (o)
    for (const c in n)
      !Jo(c) && i[c] == null && delete n[c];
};
function vr(e, t, u, r, n = !1) {
  if (q(e)) {
    e.forEach(
      (m, _) => vr(
        m,
        t && (q(t) ? t[_] : t),
        u,
        r,
        n
      )
    );
    return;
  }
  if (Kt(r) && !n)
    return;
  const o = r.shapeFlag & 4 ? Wr(r.component) || r.component.proxy : r.el, i = n ? null : o, { i: c, r: s } = e, a = t && t.r, l = c.refs === Q ? c.refs = {} : c.refs, d = c.setupState;
  if (a != null && a !== s && (ne(a) ? (l[a] = null, $(d, a) && (d[a] = null)) : xe(a) && (a.value = null)), U(s))
    dt(s, c, 12, [i, l]);
  else {
    const m = ne(s), _ = xe(s);
    if (m || _) {
      const b = () => {
        if (e.f) {
          const S = m ? $(d, s) ? d[s] : l[s] : s.value;
          n ? q(S) && Rr(S, o) : q(S) ? S.includes(o) || S.push(o) : m ? (l[s] = [o], $(d, s) && (d[s] = l[s])) : (s.value = [o], e.k && (l[e.k] = s.value));
        } else
          m ? (l[s] = i, $(d, s) && (d[s] = i)) : _ && (s.value = i, e.k && (l[e.k] = i));
      };
      i ? (b.id = -1, be(b, u)) : b();
    }
  }
}
const be = Ti;
function ic(e) {
  return cc(e);
}
function cc(e, t) {
  const u = fo();
  u.__VUE__ = !0;
  const {
    insert: r,
    remove: n,
    patchProp: o,
    createElement: i,
    createText: c,
    createComment: s,
    setText: a,
    setElementText: l,
    parentNode: d,
    nextSibling: m,
    setScopeId: _ = Se,
    insertStaticContent: b
  } = e, S = (f, h, x, g = null, k = null, v = null, D = void 0, y = null, E = !!h.dynamicChildren) => {
    if (f === h)
      return;
    f && !Wt(f, h) && (g = xt(f), ke(f, k, v, !0), f = null), h.patchFlag === -2 && (E = !1, h.dynamicChildren = null);
    const { type: w, ref: F, shapeFlag: P } = h;
    switch (w) {
      case Uu:
        O(f, h, x, g);
        break;
      case pt:
        N(f, h, x, g);
        break;
      case rr:
        f == null && j(h, x, g, D);
        break;
      case ae:
        We(
          f,
          h,
          x,
          g,
          k,
          v,
          D,
          y,
          E
        );
        break;
      default:
        P & 1 ? A(
          f,
          h,
          x,
          g,
          k,
          v,
          D,
          y,
          E
        ) : P & 6 ? Ge(
          f,
          h,
          x,
          g,
          k,
          v,
          D,
          y,
          E
        ) : (P & 64 || P & 128) && w.process(
          f,
          h,
          x,
          g,
          k,
          v,
          D,
          y,
          E,
          Ye
        );
    }
    F != null && k && vr(F, f && f.ref, v, h || f, !h);
  }, O = (f, h, x, g) => {
    if (f == null)
      r(
        h.el = c(h.children),
        x,
        g
      );
    else {
      const k = h.el = f.el;
      h.children !== f.children && a(k, h.children);
    }
  }, N = (f, h, x, g) => {
    f == null ? r(
      h.el = s(h.children || ""),
      x,
      g
    ) : h.el = f.el;
  }, j = (f, h, x, g) => {
    [f.el, f.anchor] = b(
      f.children,
      h,
      x,
      g,
      f.el,
      f.anchor
    );
  }, C = ({ el: f, anchor: h }, x, g) => {
    let k;
    for (; f && f !== h; )
      k = m(f), r(f, x, g), f = k;
    r(h, x, g);
  }, R = ({ el: f, anchor: h }) => {
    let x;
    for (; f && f !== h; )
      x = m(f), n(f), f = x;
    n(h);
  }, A = (f, h, x, g, k, v, D, y, E) => {
    h.type === "svg" ? D = "svg" : h.type === "math" && (D = "mathml"), f == null ? I(
      h,
      x,
      g,
      k,
      v,
      D,
      y,
      E
    ) : Ce(
      f,
      h,
      k,
      v,
      D,
      y,
      E
    );
  }, I = (f, h, x, g, k, v, D, y) => {
    let E, w;
    const { props: F, shapeFlag: P, transition: M, dirs: B } = f;
    if (E = f.el = i(
      f.type,
      v,
      F && F.is,
      F
    ), P & 8 ? l(E, f.children) : P & 16 && ue(
      f.children,
      E,
      null,
      g,
      k,
      ur(f, v),
      D,
      y
    ), B && gt(f, null, g, "created"), K(E, f, f.scopeId, D, g), F) {
      for (const Z in F)
        Z !== "value" && !yu(Z) && o(
          E,
          Z,
          null,
          F[Z],
          v,
          f.children,
          g,
          k,
          De
        );
      "value" in F && o(E, "value", null, F.value, v), (w = F.onVnodeBeforeMount) && qe(w, g, f);
    }
    B && gt(f, null, g, "beforeMount");
    const V = sc(k, M);
    V && M.beforeEnter(E), r(E, h, x), ((w = F && F.onVnodeMounted) || V || B) && be(() => {
      w && qe(w, g, f), V && M.enter(E), B && gt(f, null, g, "mounted");
    }, k);
  }, K = (f, h, x, g, k) => {
    if (x && _(f, x), g)
      for (let v = 0; v < g.length; v++)
        _(f, g[v]);
    if (k) {
      let v = k.subTree;
      if (h === v) {
        const D = k.vnode;
        K(
          f,
          D,
          D.scopeId,
          D.slotScopeIds,
          k.parent
        );
      }
    }
  }, ue = (f, h, x, g, k, v, D, y, E = 0) => {
    for (let w = E; w < f.length; w++) {
      const F = f[w] = y ? ot(f[w]) : He(f[w]);
      S(
        null,
        F,
        h,
        x,
        g,
        k,
        v,
        D,
        y
      );
    }
  }, Ce = (f, h, x, g, k, v, D) => {
    const y = h.el = f.el;
    let { patchFlag: E, dynamicChildren: w, dirs: F } = h;
    E |= f.patchFlag & 16;
    const P = f.props || Q, M = h.props || Q;
    let B;
    if (x && kt(x, !1), (B = M.onVnodeBeforeUpdate) && qe(B, x, h, f), F && gt(h, f, x, "beforeUpdate"), x && kt(x, !0), w ? Ee(
      f.dynamicChildren,
      w,
      y,
      x,
      g,
      ur(h, k),
      v
    ) : D || G(
      f,
      h,
      y,
      null,
      x,
      g,
      ur(h, k),
      v,
      !1
    ), E > 0) {
      if (E & 16)
        Le(
          y,
          h,
          P,
          M,
          x,
          g,
          k
        );
      else if (E & 2 && P.class !== M.class && o(y, "class", null, M.class, k), E & 4 && o(y, "style", P.style, M.style, k), E & 8) {
        const V = h.dynamicProps;
        for (let Z = 0; Z < V.length; Z++) {
          const Y = V[Z], te = P[Y], pe = M[Y];
          (pe !== te || Y === "value") && o(
            y,
            Y,
            te,
            pe,
            k,
            f.children,
            x,
            g,
            De
          );
        }
      }
      E & 1 && f.children !== h.children && l(y, h.children);
    } else
      !D && w == null && Le(
        y,
        h,
        P,
        M,
        x,
        g,
        k
      );
    ((B = M.onVnodeUpdated) || F) && be(() => {
      B && qe(B, x, h, f), F && gt(h, f, x, "updated");
    }, g);
  }, Ee = (f, h, x, g, k, v, D) => {
    for (let y = 0; y < h.length; y++) {
      const E = f[y], w = h[y], F = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        E.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (E.type === ae || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Wt(E, w) || // - In the case of a component, it could contain anything.
        E.shapeFlag & 70) ? d(E.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          x
        )
      );
      S(
        E,
        w,
        F,
        null,
        g,
        k,
        v,
        D,
        !0
      );
    }
  }, Le = (f, h, x, g, k, v, D) => {
    if (x !== g) {
      if (x !== Q)
        for (const y in x)
          !yu(y) && !(y in g) && o(
            f,
            y,
            x[y],
            null,
            D,
            h.children,
            k,
            v,
            De
          );
      for (const y in g) {
        if (yu(y))
          continue;
        const E = g[y], w = x[y];
        E !== w && y !== "value" && o(
          f,
          y,
          w,
          E,
          D,
          h.children,
          k,
          v,
          De
        );
      }
      "value" in g && o(f, "value", x.value, g.value, D);
    }
  }, We = (f, h, x, g, k, v, D, y, E) => {
    const w = h.el = f ? f.el : c(""), F = h.anchor = f ? f.anchor : c("");
    let { patchFlag: P, dynamicChildren: M, slotScopeIds: B } = h;
    B && (y = y ? y.concat(B) : B), f == null ? (r(w, x, g), r(F, x, g), ue(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      h.children || [],
      x,
      F,
      k,
      v,
      D,
      y,
      E
    )) : P > 0 && P & 64 && M && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    f.dynamicChildren ? (Ee(
      f.dynamicChildren,
      M,
      x,
      k,
      v,
      D,
      y
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (h.key != null || k && h === k.subTree) && e0(
      f,
      h,
      !0
      /* shallow */
    )) : G(
      f,
      h,
      x,
      F,
      k,
      v,
      D,
      y,
      E
    );
  }, Ge = (f, h, x, g, k, v, D, y, E) => {
    h.slotScopeIds = y, f == null ? h.shapeFlag & 512 ? k.ctx.activate(
      h,
      x,
      g,
      D,
      E
    ) : Ke(
      h,
      x,
      g,
      k,
      v,
      D,
      E
    ) : Ae(f, h, E);
  }, Ke = (f, h, x, g, k, v, D) => {
    const y = f.component = _c(
      f,
      g,
      k
    );
    if (jo(f) && (y.ctx.renderer = Ye), xc(y), y.asyncDep) {
      if (k && k.registerDep(y, re), !f.el) {
        const E = y.subTree = Oe(pt);
        N(null, E, h, x);
      }
    } else
      re(
        y,
        f,
        h,
        x,
        k,
        v,
        D
      );
  }, Ae = (f, h, x) => {
    const g = h.component = f.component;
    if (Ei(f, h, x))
      if (g.asyncDep && !g.asyncResolved) {
        J(g, h, x);
        return;
      } else
        g.next = h, gi(g.update), g.effect.dirty = !0, g.update();
    else
      h.el = f.el, g.vnode = h;
  }, re = (f, h, x, g, k, v, D) => {
    const y = () => {
      if (f.isMounted) {
        let { next: F, bu: P, u: M, parent: B, vnode: V } = f;
        {
          const Je = t0(f);
          if (Je) {
            F && (F.el = V.el, J(f, F, D)), Je.asyncDep.then(() => {
              f.isUnmounted || y();
            });
            return;
          }
        }
        let Z = F, Y;
        kt(f, !1), F ? (F.el = V.el, J(f, F, D)) : F = V, P && Ju(P), (Y = F.props && F.props.onVnodeBeforeUpdate) && qe(Y, B, F, V), kt(f, !0);
        const te = Qu(f), pe = f.subTree;
        f.subTree = te, S(
          pe,
          te,
          // parent may have changed if it's in a teleport
          d(pe.el),
          // anchor may have changed if it's in a fragment
          xt(pe),
          f,
          k,
          v
        ), F.el = te.el, Z === null && Ai(f, te.el), M && be(M, k), (Y = F.props && F.props.onVnodeUpdated) && be(
          () => qe(Y, B, F, V),
          k
        );
      } else {
        let F;
        const { el: P, props: M } = h, { bm: B, m: V, parent: Z } = f, Y = Kt(h);
        if (kt(f, !1), B && Ju(B), !Y && (F = M && M.onVnodeBeforeMount) && qe(F, Z, h), kt(f, !0), P && Ft) {
          const te = () => {
            f.subTree = Qu(f), Ft(
              P,
              f.subTree,
              f,
              k,
              null
            );
          };
          Y ? h.type.__asyncLoader().then(
            // note: we are moving the render call into an async callback,
            // which means it won't track dependencies - but it's ok because
            // a server-rendered async wrapper is already in resolved state
            // and it will never need to change.
            () => !f.isUnmounted && te()
          ) : te();
        } else {
          const te = f.subTree = Qu(f);
          S(
            null,
            te,
            x,
            g,
            f,
            k,
            v
          ), h.el = te.el;
        }
        if (V && be(V, k), !Y && (F = M && M.onVnodeMounted)) {
          const te = h;
          be(
            () => qe(F, Z, te),
            k
          );
        }
        (h.shapeFlag & 256 || Z && Kt(Z.vnode) && Z.vnode.shapeFlag & 256) && f.a && be(f.a, k), f.isMounted = !0, h = x = g = null;
      }
    }, E = f.effect = new zr(
      y,
      Se,
      () => Ur(w),
      f.scope
      // track it in component's effect scope
    ), w = f.update = () => {
      E.dirty && E.run();
    };
    w.id = f.uid, kt(f, !0), w();
  }, J = (f, h, x) => {
    h.component = f;
    const g = f.vnode.props;
    f.vnode = h, f.next = null, uc(f, h.props, g, x), oc(f, h.children, x), Et(), xn(f), At();
  }, G = (f, h, x, g, k, v, D, y, E = !1) => {
    const w = f && f.children, F = f ? f.shapeFlag : 0, P = h.children, { patchFlag: M, shapeFlag: B } = h;
    if (M > 0) {
      if (M & 128) {
        _t(
          w,
          P,
          x,
          g,
          k,
          v,
          D,
          y,
          E
        );
        return;
      } else if (M & 256) {
        Ne(
          w,
          P,
          x,
          g,
          k,
          v,
          D,
          y,
          E
        );
        return;
      }
    }
    B & 8 ? (F & 16 && De(w, k, v), P !== w && l(x, P)) : F & 16 ? B & 16 ? _t(
      w,
      P,
      x,
      g,
      k,
      v,
      D,
      y,
      E
    ) : De(w, k, v, !0) : (F & 8 && l(x, ""), B & 16 && ue(
      P,
      x,
      g,
      k,
      v,
      D,
      y,
      E
    ));
  }, Ne = (f, h, x, g, k, v, D, y, E) => {
    f = f || It, h = h || It;
    const w = f.length, F = h.length, P = Math.min(w, F);
    let M;
    for (M = 0; M < P; M++) {
      const B = h[M] = E ? ot(h[M]) : He(h[M]);
      S(
        f[M],
        B,
        x,
        null,
        k,
        v,
        D,
        y,
        E
      );
    }
    w > F ? De(
      f,
      k,
      v,
      !0,
      !1,
      P
    ) : ue(
      h,
      x,
      g,
      k,
      v,
      D,
      y,
      E,
      P
    );
  }, _t = (f, h, x, g, k, v, D, y, E) => {
    let w = 0;
    const F = h.length;
    let P = f.length - 1, M = F - 1;
    for (; w <= P && w <= M; ) {
      const B = f[w], V = h[w] = E ? ot(h[w]) : He(h[w]);
      if (Wt(B, V))
        S(
          B,
          V,
          x,
          null,
          k,
          v,
          D,
          y,
          E
        );
      else
        break;
      w++;
    }
    for (; w <= P && w <= M; ) {
      const B = f[P], V = h[M] = E ? ot(h[M]) : He(h[M]);
      if (Wt(B, V))
        S(
          B,
          V,
          x,
          null,
          k,
          v,
          D,
          y,
          E
        );
      else
        break;
      P--, M--;
    }
    if (w > P) {
      if (w <= M) {
        const B = M + 1, V = B < F ? h[B].el : g;
        for (; w <= M; )
          S(
            null,
            h[w] = E ? ot(h[w]) : He(h[w]),
            x,
            V,
            k,
            v,
            D,
            y,
            E
          ), w++;
      }
    } else if (w > M)
      for (; w <= P; )
        ke(f[w], k, v, !0), w++;
    else {
      const B = w, V = w, Z = /* @__PURE__ */ new Map();
      for (w = V; w <= M; w++) {
        const se = h[w] = E ? ot(h[w]) : He(h[w]);
        se.key != null && Z.set(se.key, w);
      }
      let Y, te = 0;
      const pe = M - V + 1;
      let Je = !1, Vt = 0;
      const ut = new Array(pe);
      for (w = 0; w < pe; w++)
        ut[w] = 0;
      for (w = B; w <= P; w++) {
        const se = f[w];
        if (te >= pe) {
          ke(se, k, v, !0);
          continue;
        }
        let we;
        if (se.key != null)
          we = Z.get(se.key);
        else
          for (Y = V; Y <= M; Y++)
            if (ut[Y - V] === 0 && Wt(se, h[Y])) {
              we = Y;
              break;
            }
        we === void 0 ? ke(se, k, v, !0) : (ut[we - V] = w + 1, we >= Vt ? Vt = we : Je = !0, S(
          se,
          h[we],
          x,
          null,
          k,
          v,
          D,
          y,
          E
        ), te++);
      }
      const $t = Je ? ac(ut) : It;
      for (Y = $t.length - 1, w = pe - 1; w >= 0; w--) {
        const se = V + w, we = h[se], Zt = se + 1 < F ? h[se + 1].el : g;
        ut[w] === 0 ? S(
          null,
          we,
          x,
          Zt,
          k,
          v,
          D,
          y,
          E
        ) : Je && (Y < 0 || w !== $t[Y] ? Be(we, x, Zt, 2) : Y--);
      }
    }
  }, Be = (f, h, x, g, k = null) => {
    const { el: v, type: D, transition: y, children: E, shapeFlag: w } = f;
    if (w & 6) {
      Be(f.component.subTree, h, x, g);
      return;
    }
    if (w & 128) {
      f.suspense.move(h, x, g);
      return;
    }
    if (w & 64) {
      D.move(f, h, x, Ye);
      return;
    }
    if (D === ae) {
      r(v, h, x);
      for (let P = 0; P < E.length; P++)
        Be(E[P], h, x, g);
      r(f.anchor, h, x);
      return;
    }
    if (D === rr) {
      C(f, h, x);
      return;
    }
    if (g !== 2 && w & 1 && y)
      if (g === 0)
        y.beforeEnter(v), r(v, h, x), be(() => y.enter(v), k);
      else {
        const { leave: P, delayLeave: M, afterLeave: B } = y, V = () => r(v, h, x), Z = () => {
          P(v, () => {
            V(), B && B();
          });
        };
        M ? M(v, V, Z) : Z();
      }
    else
      r(v, h, x);
  }, ke = (f, h, x, g = !1, k = !1) => {
    const {
      type: v,
      props: D,
      ref: y,
      children: E,
      dynamicChildren: w,
      shapeFlag: F,
      patchFlag: P,
      dirs: M
    } = f;
    if (y != null && vr(y, null, x, f, !0), F & 256) {
      h.ctx.deactivate(f);
      return;
    }
    const B = F & 1 && M, V = !Kt(f);
    let Z;
    if (V && (Z = D && D.onVnodeBeforeUnmount) && qe(Z, h, f), F & 6)
      hu(f.component, x, g);
    else {
      if (F & 128) {
        f.suspense.unmount(x, g);
        return;
      }
      B && gt(f, null, h, "beforeUnmount"), F & 64 ? f.type.remove(
        f,
        h,
        x,
        k,
        Ye,
        g
      ) : w && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (v !== ae || P > 0 && P & 64) ? De(
        w,
        h,
        x,
        !1,
        !0
      ) : (v === ae && P & 384 || !k && F & 16) && De(E, h, x), g && jt(f);
    }
    (V && (Z = D && D.onVnodeUnmounted) || B) && be(() => {
      Z && qe(Z, h, f), B && gt(f, null, h, "unmounted");
    }, x);
  }, jt = (f) => {
    const { type: h, el: x, anchor: g, transition: k } = f;
    if (h === ae) {
      du(x, g);
      return;
    }
    if (h === rr) {
      R(f);
      return;
    }
    const v = () => {
      n(x), k && !k.persisted && k.afterLeave && k.afterLeave();
    };
    if (f.shapeFlag & 1 && k && !k.persisted) {
      const { leave: D, delayLeave: y } = k, E = () => D(x, v);
      y ? y(f.el, v, E) : E();
    } else
      v();
  }, du = (f, h) => {
    let x;
    for (; f !== h; )
      x = m(f), n(f), f = x;
    n(h);
  }, hu = (f, h, x) => {
    const { bum: g, scope: k, update: v, subTree: D, um: y } = f;
    g && Ju(g), k.stop(), v && (v.active = !1, ke(D, f, h, x)), y && be(y, h), be(() => {
      f.isUnmounted = !0;
    }, h), h && h.pendingBranch && !h.isUnmounted && f.asyncDep && !f.asyncResolved && f.suspenseId === h.pendingId && (h.deps--, h.deps === 0 && h.resolve());
  }, De = (f, h, x, g = !1, k = !1, v = 0) => {
    for (let D = v; D < f.length; D++)
      ke(f[D], h, x, g, k);
  }, xt = (f) => f.shapeFlag & 6 ? xt(f.component.subTree) : f.shapeFlag & 128 ? f.suspense.next() : m(f.anchor || f.el);
  let Dt = !1;
  const Ut = (f, h, x) => {
    f == null ? h._vnode && ke(h._vnode, null, null, !0) : S(
      h._vnode || null,
      f,
      h,
      null,
      null,
      null,
      x
    ), Dt || (Dt = !0, xn(), Oo(), Dt = !1), h._vnode = f;
  }, Ye = {
    p: S,
    um: ke,
    m: Be,
    r: jt,
    mt: Ke,
    mc: ue,
    pc: G,
    pbc: Ee,
    n: xt,
    o: e
  };
  let St, Ft;
  return t && ([St, Ft] = t(
    Ye
  )), {
    render: Ut,
    hydrate: St,
    createApp: Qi(Ut, St)
  };
}
function ur({ type: e, props: t }, u) {
  return u === "svg" && e === "foreignObject" || u === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : u;
}
function kt({ effect: e, update: t }, u) {
  e.allowRecurse = t.allowRecurse = u;
}
function sc(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function e0(e, t, u = !1) {
  const r = e.children, n = t.children;
  if (q(r) && q(n))
    for (let o = 0; o < r.length; o++) {
      const i = r[o];
      let c = n[o];
      c.shapeFlag & 1 && !c.dynamicChildren && ((c.patchFlag <= 0 || c.patchFlag === 32) && (c = n[o] = ot(n[o]), c.el = i.el), u || e0(i, c)), c.type === Uu && (c.el = i.el);
    }
}
function ac(e) {
  const t = e.slice(), u = [0];
  let r, n, o, i, c;
  const s = e.length;
  for (r = 0; r < s; r++) {
    const a = e[r];
    if (a !== 0) {
      if (n = u[u.length - 1], e[n] < a) {
        t[r] = n, u.push(r);
        continue;
      }
      for (o = 0, i = u.length - 1; o < i; )
        c = o + i >> 1, e[u[c]] < a ? o = c + 1 : i = c;
      a < e[u[o]] && (o > 0 && (t[r] = u[o - 1]), u[o] = r);
    }
  }
  for (o = u.length, i = u[o - 1]; o-- > 0; )
    u[o] = i, i = t[i];
  return u;
}
function t0(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : t0(t);
}
const lc = (e) => e.__isTeleport, ae = Symbol.for("v-fgt"), Uu = Symbol.for("v-txt"), pt = Symbol.for("v-cmt"), rr = Symbol.for("v-stc"), Jt = [];
let Me = null;
function T(e = !1) {
  Jt.push(Me = e ? null : []);
}
function fc() {
  Jt.pop(), Me = Jt[Jt.length - 1] || null;
}
let tu = 1;
function Tn(e) {
  tu += e;
}
function u0(e) {
  return e.dynamicChildren = tu > 0 ? Me || It : null, fc(), tu > 0 && Me && Me.push(e), e;
}
function L(e, t, u, r, n, o) {
  return u0(
    p(
      e,
      t,
      u,
      r,
      n,
      o,
      !0
    )
  );
}
function me(e, t, u, r, n) {
  return u0(
    Oe(
      e,
      t,
      u,
      r,
      n,
      !0
    )
  );
}
function r0(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Wt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Vu = "__vInternal", n0 = ({ key: e }) => e ?? null, Cu = ({
  ref: e,
  ref_key: t,
  ref_for: u
}) => (typeof e == "number" && (e = "" + e), e != null ? ne(e) || xe(e) || U(e) ? { i: he, r: e, k: t, f: !!u } : e : null);
function p(e, t = null, u = null, r = 0, n = null, o = e === ae ? 0 : 1, i = !1, c = !1) {
  const s = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && n0(t),
    ref: t && Cu(t),
    scopeId: No,
    slotScopeIds: null,
    children: u,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: o,
    patchFlag: r,
    dynamicProps: n,
    dynamicChildren: null,
    appContext: null,
    ctx: he
  };
  return c ? (Zr(s, u), o & 128 && e.normalize(s)) : u && (s.shapeFlag |= ne(u) ? 8 : 16), tu > 0 && // avoid a block node from tracking itself
  !i && // has current parent block
  Me && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (s.patchFlag > 0 || o & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  s.patchFlag !== 32 && Me.push(s), s;
}
const Oe = dc;
function dc(e, t = null, u = null, r = 0, n = null, o = !1) {
  if ((!e || e === Di) && (e = pt), r0(e)) {
    const c = Nt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return u && Zr(c, u), tu > 0 && !o && Me && (c.shapeFlag & 6 ? Me[Me.indexOf(e)] = c : Me.push(c)), c.patchFlag |= -2, c;
  }
  if (vc(e) && (e = e.__vccOpts), t) {
    t = hc(t);
    let { class: c, style: s } = t;
    c && !ne(c) && (t.class = at(c)), ee(s) && (Do(s) && !q(s) && (s = ce({}, s)), t.style = Mr(s));
  }
  const i = ne(e) ? 1 : Fi(e) ? 128 : lc(e) ? 64 : ee(e) ? 4 : U(e) ? 2 : 0;
  return p(
    e,
    t,
    u,
    r,
    n,
    i,
    o,
    !0
  );
}
function hc(e) {
  return e ? Do(e) || Vu in e ? ce({}, e) : e : null;
}
function Nt(e, t, u = !1) {
  const { props: r, ref: n, patchFlag: o, children: i } = e, c = t ? pc(r || {}, t) : r;
  return {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: c,
    key: c && n0(c),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      u && n ? q(n) ? n.concat(Cu(t)) : [n, Cu(t)] : Cu(t)
    ) : n,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: i,
    target: e.target,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== ae ? o === -1 ? 16 : o | 16 : o,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: e.transition,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && Nt(e.ssContent),
    ssFallback: e.ssFallback && Nt(e.ssFallback),
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
}
function wt(e = " ", t = 0) {
  return Oe(Uu, null, e, t);
}
function H(e = "", t = !1) {
  return t ? (T(), me(pt, null, e)) : Oe(pt, null, e);
}
function He(e) {
  return e == null || typeof e == "boolean" ? Oe(pt) : q(e) ? Oe(
    ae,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : typeof e == "object" ? ot(e) : Oe(Uu, null, String(e));
}
function ot(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Nt(e);
}
function Zr(e, t) {
  let u = 0;
  const { shapeFlag: r } = e;
  if (t == null)
    t = null;
  else if (q(t))
    u = 16;
  else if (typeof t == "object")
    if (r & 65) {
      const n = t.default;
      n && (n._c && (n._d = !1), Zr(e, n()), n._c && (n._d = !0));
      return;
    } else {
      u = 32;
      const n = t._;
      !n && !(Vu in t) ? t._ctx = he : n === 3 && he && (he.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else
    U(t) ? (t = { default: t, _ctx: he }, u = 32) : (t = String(t), r & 64 ? (u = 16, t = [wt(t)]) : u = 8);
  e.children = t, e.shapeFlag |= u;
}
function pc(...e) {
  const t = {};
  for (let u = 0; u < e.length; u++) {
    const r = e[u];
    for (const n in r)
      if (n === "class")
        t.class !== r.class && (t.class = at([t.class, r.class]));
      else if (n === "style")
        t.style = Mr([t.style, r.style]);
      else if (Ou(n)) {
        const o = t[n], i = r[n];
        i && o !== i && !(q(o) && o.includes(i)) && (t[n] = o ? [].concat(o, i) : i);
      } else
        n !== "" && (t[n] = r[n]);
  }
  return t;
}
function qe(e, t, u, r = null) {
  ze(e, t, 7, [
    u,
    r
  ]);
}
const bc = Go();
let mc = 0;
function _c(e, t, u) {
  const r = e.type, n = (t ? t.appContext : e.appContext) || bc, o = {
    uid: mc++,
    vnode: e,
    type: r,
    parent: t,
    appContext: n,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    scope: new U0(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(n.provides),
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Yo(r, n),
    emitsOptions: Lo(r, n),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Q,
    // inheritAttrs
    inheritAttrs: r.inheritAttrs,
    // state
    ctx: Q,
    data: Q,
    props: Q,
    attrs: Q,
    slots: Q,
    refs: Q,
    setupState: Q,
    setupContext: null,
    attrsProxy: null,
    slotsProxy: null,
    // suspense related
    suspense: u,
    suspenseId: u ? u.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = yi.bind(null, o), e.ce && e.ce(o), o;
}
let fe = null, Ru, Cr;
{
  const e = fo(), t = (u, r) => {
    let n;
    return (n = e[u]) || (n = e[u] = []), n.push(r), (o) => {
      n.length > 1 ? n.forEach((i) => i(o)) : n[0](o);
    };
  };
  Ru = t(
    "__VUE_INSTANCE_SETTERS__",
    (u) => fe = u
  ), Cr = t(
    "__VUE_SSR_SETTERS__",
    (u) => $u = u
  );
}
const cu = (e) => {
  const t = fe;
  return Ru(e), e.scope.on(), () => {
    e.scope.off(), Ru(t);
  };
}, Rn = () => {
  fe && fe.scope.off(), Ru(null);
};
function o0(e) {
  return e.vnode.shapeFlag & 4;
}
let $u = !1;
function xc(e, t = !1) {
  t && Cr(t);
  const { props: u, children: r } = e.vnode, n = o0(e);
  tc(e, u, n, t), nc(e, r);
  const o = n ? gc(e, t) : void 0;
  return t && Cr(!1), o;
}
function gc(e, t) {
  const u = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = So(new Proxy(e.ctx, Zi));
  const { setup: r } = u;
  if (r) {
    const n = e.setupContext = r.length > 1 ? wc(e) : null, o = cu(e);
    Et();
    const i = dt(
      r,
      e,
      0,
      [
        e.props,
        n
      ]
    );
    if (At(), o(), so(i)) {
      if (i.then(Rn, Rn), t)
        return i.then((c) => {
          In(e, c, t);
        }).catch((c) => {
          qu(c, e, 0);
        });
      e.asyncDep = i;
    } else
      In(e, i, t);
  } else
    i0(e, t);
}
function In(e, t, u) {
  U(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ee(t) && (e.setupState = Ro(t)), i0(e, u);
}
let Mn;
function i0(e, t, u) {
  const r = e.type;
  if (!e.render) {
    if (!t && Mn && !r.render) {
      const n = r.template || Vr(e).template;
      if (n) {
        const { isCustomElement: o, compilerOptions: i } = e.appContext.config, { delimiters: c, compilerOptions: s } = r, a = ce(
          ce(
            {
              isCustomElement: o,
              delimiters: c
            },
            i
          ),
          s
        );
        r.render = Mn(n, a);
      }
    }
    e.render = r.render || Se;
  }
  {
    const n = cu(e);
    Et();
    try {
      Wi(e);
    } finally {
      At(), n();
    }
  }
}
function kc(e) {
  return e.attrsProxy || (e.attrsProxy = new Proxy(
    e.attrs,
    {
      get(t, u) {
        return _e(e, "get", "$attrs"), t[u];
      }
    }
  ));
}
function wc(e) {
  const t = (u) => {
    e.exposed = u || {};
  };
  return {
    get attrs() {
      return kc(e);
    },
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Wr(e) {
  if (e.exposed)
    return e.exposeProxy || (e.exposeProxy = new Proxy(Ro(So(e.exposed)), {
      get(t, u) {
        if (u in t)
          return t[u];
        if (u in Yt)
          return Yt[u](e);
      },
      has(t, u) {
        return u in t || u in Yt;
      }
    }));
}
function yc(e, t = !0) {
  return U(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function vc(e) {
  return U(e) && "__vccOpts" in e;
}
const Gr = (e, t) => di(e, t, $u), Cc = "3.4.12";
/**
* @vue/runtime-dom v3.4.12
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
const Ec = "http://www.w3.org/2000/svg", Ac = "http://www.w3.org/1998/Math/MathML", it = typeof document < "u" ? document : null, zn = it && /* @__PURE__ */ it.createElement("template"), Dc = {
  insert: (e, t, u) => {
    t.insertBefore(e, u || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, u, r) => {
    const n = t === "svg" ? it.createElementNS(Ec, e) : t === "mathml" ? it.createElementNS(Ac, e) : it.createElement(e, u ? { is: u } : void 0);
    return e === "select" && r && r.multiple != null && n.setAttribute("multiple", r.multiple), n;
  },
  createText: (e) => it.createTextNode(e),
  createComment: (e) => it.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => it.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, u, r, n, o) {
    const i = u ? u.previousSibling : t.lastChild;
    if (n && (n === o || n.nextSibling))
      for (; t.insertBefore(n.cloneNode(!0), u), !(n === o || !(n = n.nextSibling)); )
        ;
    else {
      zn.innerHTML = r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e;
      const c = zn.content;
      if (r === "svg" || r === "mathml") {
        const s = c.firstChild;
        for (; s.firstChild; )
          c.appendChild(s.firstChild);
        c.removeChild(s);
      }
      t.insertBefore(c, u);
    }
    return [
      // first
      i ? i.nextSibling : t.firstChild,
      // last
      u ? u.previousSibling : t.lastChild
    ];
  }
}, Sc = Symbol("_vtc");
function Fc(e, t, u) {
  const r = e[Sc];
  r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : u ? e.setAttribute("class", t) : e.className = t;
}
const Tc = Symbol("_vod"), Rc = Symbol("");
function Ic(e, t, u) {
  const r = e.style, n = r.display, o = ne(u);
  if (u && !o) {
    if (t && !ne(t))
      for (const i in t)
        u[i] == null && Er(r, i, "");
    for (const i in u)
      Er(r, i, u[i]);
  } else if (o) {
    if (t !== u) {
      const i = r[Rc];
      i && (u += ";" + i), r.cssText = u;
    }
  } else
    t && e.removeAttribute("style");
  Tc in e && (r.display = n);
}
const On = /\s*!important$/;
function Er(e, t, u) {
  if (q(u))
    u.forEach((r) => Er(e, t, r));
  else if (u == null && (u = ""), t.startsWith("--"))
    e.setProperty(t, u);
  else {
    const r = Mc(e, t);
    On.test(u) ? e.setProperty(
      Ie(r),
      u.replace(On, ""),
      "important"
    ) : e[r] = u;
  }
}
const Pn = ["Webkit", "Moz", "ms"], nr = {};
function Mc(e, t) {
  const u = nr[t];
  if (u)
    return u;
  let r = ye(t);
  if (r !== "filter" && r in e)
    return nr[t] = r;
  r = Nu(r);
  for (let n = 0; n < Pn.length; n++) {
    const o = Pn[n] + r;
    if (o in e)
      return nr[t] = o;
  }
  return t;
}
const Ln = "http://www.w3.org/1999/xlink";
function zc(e, t, u, r, n) {
  if (r && t.startsWith("xlink:"))
    u == null ? e.removeAttributeNS(Ln, t.slice(6, t.length)) : e.setAttributeNS(Ln, t, u);
  else {
    const o = j0(t);
    u == null || o && !ho(u) ? e.removeAttribute(t) : e.setAttribute(t, o ? "" : u);
  }
}
function Oc(e, t, u, r, n, o, i) {
  if (t === "innerHTML" || t === "textContent") {
    r && i(r, n, o), e[t] = u ?? "";
    return;
  }
  const c = e.tagName;
  if (t === "value" && c !== "PROGRESS" && // custom elements may use _value internally
  !c.includes("-")) {
    e._value = u;
    const a = c === "OPTION" ? e.getAttribute("value") : e.value, l = u ?? "";
    a !== l && (e.value = l), u == null && e.removeAttribute(t);
    return;
  }
  let s = !1;
  if (u === "" || u == null) {
    const a = typeof e[t];
    a === "boolean" ? u = ho(u) : u == null && a === "string" ? (u = "", s = !0) : a === "number" && (u = 0, s = !0);
  }
  try {
    e[t] = u;
  } catch {
  }
  s && e.removeAttribute(t);
}
function Pc(e, t, u, r) {
  e.addEventListener(t, u, r);
}
function Lc(e, t, u, r) {
  e.removeEventListener(t, u, r);
}
const Nn = Symbol("_vei");
function Nc(e, t, u, r, n = null) {
  const o = e[Nn] || (e[Nn] = {}), i = o[t];
  if (r && i)
    i.value = r;
  else {
    const [c, s] = Bc(t);
    if (r) {
      const a = o[t] = jc(r, n);
      Pc(e, c, a, s);
    } else
      i && (Lc(e, c, i, s), o[t] = void 0);
  }
}
const Bn = /(?:Once|Passive|Capture)$/;
function Bc(e) {
  let t;
  if (Bn.test(e)) {
    t = {};
    let r;
    for (; r = e.match(Bn); )
      e = e.slice(0, e.length - r[0].length), t[r[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Ie(e.slice(2)), t];
}
let or = 0;
const qc = /* @__PURE__ */ Promise.resolve(), Hc = () => or || (qc.then(() => or = 0), or = Date.now());
function jc(e, t) {
  const u = (r) => {
    if (!r._vts)
      r._vts = Date.now();
    else if (r._vts <= u.attached)
      return;
    ze(
      Uc(r, u.value),
      t,
      5,
      [r]
    );
  };
  return u.value = e, u.attached = Hc(), u;
}
function Uc(e, t) {
  if (q(t)) {
    const u = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      u.call(e), e._stopped = !0;
    }, t.map((r) => (n) => !n._stopped && r && r(n));
  } else
    return t;
}
const qn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Vc = (e, t, u, r, n, o, i, c, s) => {
  const a = n === "svg";
  t === "class" ? Fc(e, r, a) : t === "style" ? Ic(e, u, r) : Ou(t) ? Tr(t) || Nc(e, t, u, r, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : $c(e, t, r, a)) ? Oc(
    e,
    t,
    r,
    o,
    i,
    c,
    s
  ) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), zc(e, t, r, a));
};
function $c(e, t, u, r) {
  if (r)
    return !!(t === "innerHTML" || t === "textContent" || t in e && qn(t) && U(u));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const n = e.tagName;
    if (n === "IMG" || n === "VIDEO" || n === "CANVAS" || n === "SOURCE")
      return !1;
  }
  return qn(t) && ne(u) ? !1 : t in e;
}
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function Zc(e, t) {
  const u = /* @__PURE__ */ zi(e);
  class r extends Kr {
    constructor(o) {
      super(u, o, t);
    }
  }
  return r.def = u, r;
}
const Wc = typeof HTMLElement < "u" ? HTMLElement : class {
};
class Kr extends Wc {
  constructor(t, u = {}, r) {
    super(), this._def = t, this._props = u, this._instance = null, this._connected = !1, this._resolved = !1, this._numberProps = null, this._ob = null, this.shadowRoot && r ? r(this._createVNode(), this.shadowRoot) : (this.attachShadow({ mode: "open" }), this._def.__asyncLoader || this._resolveProps(this._def));
  }
  connectedCallback() {
    this._connected = !0, this._instance || (this._resolved ? this._update() : this._resolveDef());
  }
  disconnectedCallback() {
    this._connected = !1, this._ob && (this._ob.disconnect(), this._ob = null), Mo(() => {
      this._connected || (jn(null, this.shadowRoot), this._instance = null);
    });
  }
  /**
   * resolve inner component definition (handle possible async component)
   */
  _resolveDef() {
    this._resolved = !0;
    for (let r = 0; r < this.attributes.length; r++)
      this._setAttr(this.attributes[r].name);
    this._ob = new MutationObserver((r) => {
      for (const n of r)
        this._setAttr(n.attributeName);
    }), this._ob.observe(this, { attributes: !0 });
    const t = (r, n = !1) => {
      const { props: o, styles: i } = r;
      let c;
      if (o && !q(o))
        for (const s in o) {
          const a = o[s];
          (a === Number || a && a.type === Number) && (s in this._props && (this._props[s] = an(this._props[s])), (c || (c = /* @__PURE__ */ Object.create(null)))[ye(s)] = !0);
        }
      this._numberProps = c, n && this._resolveProps(r), this._applyStyles(i), this._update();
    }, u = this._def.__asyncLoader;
    u ? u().then((r) => t(r, !0)) : t(this._def);
  }
  _resolveProps(t) {
    const { props: u } = t, r = q(u) ? u : Object.keys(u || {});
    for (const n of Object.keys(this))
      n[0] !== "_" && r.includes(n) && this._setProp(n, this[n], !0, !1);
    for (const n of r.map(ye))
      Object.defineProperty(this, n, {
        get() {
          return this._getProp(n);
        },
        set(o) {
          this._setProp(n, o);
        }
      });
  }
  _setAttr(t) {
    let u = this.getAttribute(t);
    const r = ye(t);
    this._numberProps && this._numberProps[r] && (u = an(u)), this._setProp(r, u, !1);
  }
  /**
   * @internal
   */
  _getProp(t) {
    return this._props[t];
  }
  /**
   * @internal
   */
  _setProp(t, u, r = !0, n = !0) {
    u !== this._props[t] && (this._props[t] = u, n && this._instance && this._update(), r && (u === !0 ? this.setAttribute(Ie(t), "") : typeof u == "string" || typeof u == "number" ? this.setAttribute(Ie(t), u + "") : u || this.removeAttribute(Ie(t))));
  }
  _update() {
    jn(this._createVNode(), this.shadowRoot);
  }
  _createVNode() {
    const t = Oe(this._def, ce({}, this._props));
    return this._instance || (t.ce = (u) => {
      this._instance = u, u.isCE = !0;
      const r = (o, i) => {
        this.dispatchEvent(
          new CustomEvent(o, {
            detail: i
          })
        );
      };
      u.emit = (o, ...i) => {
        r(o, i), Ie(o) !== o && r(Ie(o), i);
      };
      let n = this;
      for (; n = n && (n.parentNode || n.host); )
        if (n instanceof Kr) {
          u.parent = n._instance, u.provides = n._instance.provides;
          break;
        }
    }), t;
  }
  _applyStyles(t) {
    t && t.forEach((u) => {
      const r = document.createElement("style");
      r.textContent = u, this.shadowRoot.appendChild(r);
    });
  }
}
const Gc = /* @__PURE__ */ ce({ patchProp: Vc }, Dc);
let Hn;
function Kc() {
  return Hn || (Hn = ic(Gc));
}
const jn = (...e) => {
  Kc().render(...e);
}, Un = {};
function Yc(e) {
  let t = Un[e];
  if (t)
    return t;
  t = Un[e] = [];
  for (let u = 0; u < 128; u++) {
    const r = String.fromCharCode(u);
    t.push(r);
  }
  for (let u = 0; u < e.length; u++) {
    const r = e.charCodeAt(u);
    t[r] = "%" + ("0" + r.toString(16).toUpperCase()).slice(-2);
  }
  return t;
}
function Bt(e, t) {
  typeof t != "string" && (t = Bt.defaultChars);
  const u = Yc(t);
  return e.replace(/(%[a-f0-9]{2})+/gi, function(r) {
    let n = "";
    for (let o = 0, i = r.length; o < i; o += 3) {
      const c = parseInt(r.slice(o + 1, o + 3), 16);
      if (c < 128) {
        n += u[c];
        continue;
      }
      if ((c & 224) === 192 && o + 3 < i) {
        const s = parseInt(r.slice(o + 4, o + 6), 16);
        if ((s & 192) === 128) {
          const a = c << 6 & 1984 | s & 63;
          a < 128 ? n += "��" : n += String.fromCharCode(a), o += 3;
          continue;
        }
      }
      if ((c & 240) === 224 && o + 6 < i) {
        const s = parseInt(r.slice(o + 4, o + 6), 16), a = parseInt(r.slice(o + 7, o + 9), 16);
        if ((s & 192) === 128 && (a & 192) === 128) {
          const l = c << 12 & 61440 | s << 6 & 4032 | a & 63;
          l < 2048 || l >= 55296 && l <= 57343 ? n += "���" : n += String.fromCharCode(l), o += 6;
          continue;
        }
      }
      if ((c & 248) === 240 && o + 9 < i) {
        const s = parseInt(r.slice(o + 4, o + 6), 16), a = parseInt(r.slice(o + 7, o + 9), 16), l = parseInt(r.slice(o + 10, o + 12), 16);
        if ((s & 192) === 128 && (a & 192) === 128 && (l & 192) === 128) {
          let d = c << 18 & 1835008 | s << 12 & 258048 | a << 6 & 4032 | l & 63;
          d < 65536 || d > 1114111 ? n += "����" : (d -= 65536, n += String.fromCharCode(55296 + (d >> 10), 56320 + (d & 1023))), o += 9;
          continue;
        }
      }
      n += "�";
    }
    return n;
  });
}
Bt.defaultChars = ";/?:@&=+$,#";
Bt.componentChars = "";
const Vn = {};
function Jc(e) {
  let t = Vn[e];
  if (t)
    return t;
  t = Vn[e] = [];
  for (let u = 0; u < 128; u++) {
    const r = String.fromCharCode(u);
    /^[0-9a-z]$/i.test(r) ? t.push(r) : t.push("%" + ("0" + u.toString(16).toUpperCase()).slice(-2));
  }
  for (let u = 0; u < e.length; u++)
    t[e.charCodeAt(u)] = e[u];
  return t;
}
function su(e, t, u) {
  typeof t != "string" && (u = t, t = su.defaultChars), typeof u > "u" && (u = !0);
  const r = Jc(t);
  let n = "";
  for (let o = 0, i = e.length; o < i; o++) {
    const c = e.charCodeAt(o);
    if (u && c === 37 && o + 2 < i && /^[0-9a-f]{2}$/i.test(e.slice(o + 1, o + 3))) {
      n += e.slice(o, o + 3), o += 2;
      continue;
    }
    if (c < 128) {
      n += r[c];
      continue;
    }
    if (c >= 55296 && c <= 57343) {
      if (c >= 55296 && c <= 56319 && o + 1 < i) {
        const s = e.charCodeAt(o + 1);
        if (s >= 56320 && s <= 57343) {
          n += encodeURIComponent(e[o] + e[o + 1]), o++;
          continue;
        }
      }
      n += "%EF%BF%BD";
      continue;
    }
    n += encodeURIComponent(e[o]);
  }
  return n;
}
su.defaultChars = ";/?:@&=+$,-_.!~*'()#";
su.componentChars = "-_.!~*'()";
function Yr(e) {
  let t = "";
  return t += e.protocol || "", t += e.slashes ? "//" : "", t += e.auth ? e.auth + "@" : "", e.hostname && e.hostname.indexOf(":") !== -1 ? t += "[" + e.hostname + "]" : t += e.hostname || "", t += e.port ? ":" + e.port : "", t += e.pathname || "", t += e.search || "", t += e.hash || "", t;
}
function Iu() {
  this.protocol = null, this.slashes = null, this.auth = null, this.port = null, this.hostname = null, this.hash = null, this.search = null, this.pathname = null;
}
const Xc = /^([a-z0-9.+-]+:)/i, Qc = /:[0-9]*$/, es = /^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/, ts = ["<", ">", '"', "`", " ", "\r", `
`, "	"], us = ["{", "}", "|", "\\", "^", "`"].concat(ts), rs = ["'"].concat(us), $n = ["%", "/", "?", ";", "#"].concat(rs), Zn = ["/", "?", "#"], ns = 255, Wn = /^[+a-z0-9A-Z_-]{0,63}$/, os = /^([+a-z0-9A-Z_-]{0,63})(.*)$/, Gn = {
  javascript: !0,
  "javascript:": !0
}, Kn = {
  http: !0,
  https: !0,
  ftp: !0,
  gopher: !0,
  file: !0,
  "http:": !0,
  "https:": !0,
  "ftp:": !0,
  "gopher:": !0,
  "file:": !0
};
function Jr(e, t) {
  if (e && e instanceof Iu)
    return e;
  const u = new Iu();
  return u.parse(e, t), u;
}
Iu.prototype.parse = function(e, t) {
  let u, r, n, o = e;
  if (o = o.trim(), !t && e.split("#").length === 1) {
    const a = es.exec(o);
    if (a)
      return this.pathname = a[1], a[2] && (this.search = a[2]), this;
  }
  let i = Xc.exec(o);
  if (i && (i = i[0], u = i.toLowerCase(), this.protocol = i, o = o.substr(i.length)), (t || i || o.match(/^\/\/[^@\/]+@[^@\/]+/)) && (n = o.substr(0, 2) === "//", n && !(i && Gn[i]) && (o = o.substr(2), this.slashes = !0)), !Gn[i] && (n || i && !Kn[i])) {
    let a = -1;
    for (let b = 0; b < Zn.length; b++)
      r = o.indexOf(Zn[b]), r !== -1 && (a === -1 || r < a) && (a = r);
    let l, d;
    a === -1 ? d = o.lastIndexOf("@") : d = o.lastIndexOf("@", a), d !== -1 && (l = o.slice(0, d), o = o.slice(d + 1), this.auth = l), a = -1;
    for (let b = 0; b < $n.length; b++)
      r = o.indexOf($n[b]), r !== -1 && (a === -1 || r < a) && (a = r);
    a === -1 && (a = o.length), o[a - 1] === ":" && a--;
    const m = o.slice(0, a);
    o = o.slice(a), this.parseHost(m), this.hostname = this.hostname || "";
    const _ = this.hostname[0] === "[" && this.hostname[this.hostname.length - 1] === "]";
    if (!_) {
      const b = this.hostname.split(/\./);
      for (let S = 0, O = b.length; S < O; S++) {
        const N = b[S];
        if (N && !N.match(Wn)) {
          let j = "";
          for (let C = 0, R = N.length; C < R; C++)
            N.charCodeAt(C) > 127 ? j += "x" : j += N[C];
          if (!j.match(Wn)) {
            const C = b.slice(0, S), R = b.slice(S + 1), A = N.match(os);
            A && (C.push(A[1]), R.unshift(A[2])), R.length && (o = R.join(".") + o), this.hostname = C.join(".");
            break;
          }
        }
      }
    }
    this.hostname.length > ns && (this.hostname = ""), _ && (this.hostname = this.hostname.substr(1, this.hostname.length - 2));
  }
  const c = o.indexOf("#");
  c !== -1 && (this.hash = o.substr(c), o = o.slice(0, c));
  const s = o.indexOf("?");
  return s !== -1 && (this.search = o.substr(s), o = o.slice(0, s)), o && (this.pathname = o), Kn[u] && this.hostname && !this.pathname && (this.pathname = ""), this;
};
Iu.prototype.parseHost = function(e) {
  let t = Qc.exec(e);
  t && (t = t[0], t !== ":" && (this.port = t.substr(1)), e = e.substr(0, e.length - t.length)), e && (this.hostname = e);
};
const is = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  decode: Bt,
  encode: su,
  format: Yr,
  parse: Jr
}, Symbol.toStringTag, { value: "Module" })), c0 = /[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, s0 = /[\0-\x1F\x7F-\x9F]/, cs = /[\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F]/, Xr = /[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061D-\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1B7D\u1B7E\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u2E52-\u2E5D\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDEAD\uDF55-\uDF59\uDF86-\uDF89]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9]|\uD805[\uDC4B-\uDC4F\uDC5A\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDEB9\uDF3C-\uDF3E]|\uD806[\uDC3B\uDD44-\uDD46\uDDE2\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2\uDF00-\uDF09]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8\uDF43-\uDF4F\uDFFF]|\uD809[\uDC70-\uDC74]|\uD80B[\uDFF1\uDFF2]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDE97-\uDE9A\uDFE2]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD83A[\uDD5E\uDD5F]/, a0 = /[ \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/, ss = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Any: c0,
  Cc: s0,
  Cf: cs,
  P: Xr,
  Z: a0
}, Symbol.toStringTag, { value: "Module" })), as = new Uint16Array(
  // prettier-ignore
  'ᵁ<Õıʊҝջאٵ۞ޢߖࠏ੊ઑඡ๭༉༦჊ረዡᐕᒝᓃᓟᔥ\0\0\0\0\0\0ᕫᛍᦍᰒᷝ὾⁠↰⊍⏀⏻⑂⠤⤒ⴈ⹈⿎〖㊺㘹㞬㣾㨨㩱㫠㬮ࠀEMabcfglmnoprstu\\bfms¦³¹ÈÏlig耻Æ䃆P耻&䀦cute耻Á䃁reve;䄂Āiyx}rc耻Â䃂;䐐r;쀀𝔄rave耻À䃀pha;䎑acr;䄀d;橓Āgp¡on;䄄f;쀀𝔸plyFunction;恡ing耻Å䃅Ācs¾Ãr;쀀𝒜ign;扔ilde耻Ã䃃ml耻Ä䃄ЀaceforsuåûþėĜĢħĪĀcrêòkslash;或Ŷöø;櫧ed;挆y;䐑ƀcrtąċĔause;戵noullis;愬a;䎒r;쀀𝔅pf;쀀𝔹eve;䋘còēmpeq;扎܀HOacdefhilorsuōőŖƀƞƢƵƷƺǜȕɳɸɾcy;䐧PY耻©䂩ƀcpyŝŢźute;䄆Ā;iŧŨ拒talDifferentialD;慅leys;愭ȀaeioƉƎƔƘron;䄌dil耻Ç䃇rc;䄈nint;戰ot;䄊ĀdnƧƭilla;䂸terDot;䂷òſi;䎧rcleȀDMPTǇǋǑǖot;抙inus;抖lus;投imes;抗oĀcsǢǸkwiseContourIntegral;戲eCurlyĀDQȃȏoubleQuote;思uote;怙ȀlnpuȞȨɇɕonĀ;eȥȦ户;橴ƀgitȯȶȺruent;扡nt;戯ourIntegral;戮ĀfrɌɎ;愂oduct;成nterClockwiseContourIntegral;戳oss;樯cr;쀀𝒞pĀ;Cʄʅ拓ap;才րDJSZacefiosʠʬʰʴʸˋ˗ˡ˦̳ҍĀ;oŹʥtrahd;椑cy;䐂cy;䐅cy;䐏ƀgrsʿ˄ˇger;怡r;憡hv;櫤Āayː˕ron;䄎;䐔lĀ;t˝˞戇a;䎔r;쀀𝔇Āaf˫̧Ācm˰̢riticalȀADGT̖̜̀̆cute;䂴oŴ̋̍;䋙bleAcute;䋝rave;䁠ilde;䋜ond;拄ferentialD;慆Ѱ̽\0\0\0͔͂\0Ѕf;쀀𝔻ƀ;DE͈͉͍䂨ot;惜qual;扐blèCDLRUVͣͲ΂ϏϢϸontourIntegraìȹoɴ͹\0\0ͻ»͉nArrow;懓Āeo·ΤftƀARTΐΖΡrrow;懐ightArrow;懔eåˊngĀLRΫτeftĀARγιrrow;柸ightArrow;柺ightArrow;柹ightĀATϘϞrrow;懒ee;抨pɁϩ\0\0ϯrrow;懑ownArrow;懕erticalBar;戥ǹABLRTaВЪаўѿͼrrowƀ;BUНОТ憓ar;椓pArrow;懵reve;䌑eft˒к\0ц\0ѐightVector;楐eeVector;楞ectorĀ;Bљњ憽ar;楖ightǔѧ\0ѱeeVector;楟ectorĀ;BѺѻ懁ar;楗eeĀ;A҆҇护rrow;憧ĀctҒҗr;쀀𝒟rok;䄐ࠀNTacdfglmopqstuxҽӀӄӋӞӢӧӮӵԡԯԶՒ՝ՠեG;䅊H耻Ð䃐cute耻É䃉ƀaiyӒӗӜron;䄚rc耻Ê䃊;䐭ot;䄖r;쀀𝔈rave耻È䃈ement;戈ĀapӺӾcr;䄒tyɓԆ\0\0ԒmallSquare;旻erySmallSquare;斫ĀgpԦԪon;䄘f;쀀𝔼silon;䎕uĀaiԼՉlĀ;TՂՃ橵ilde;扂librium;懌Āci՗՚r;愰m;橳a;䎗ml耻Ë䃋Āipժկsts;戃onentialE;慇ʀcfiosօֈ֍ֲ׌y;䐤r;쀀𝔉lledɓ֗\0\0֣mallSquare;旼erySmallSquare;斪Ͱֺ\0ֿ\0\0ׄf;쀀𝔽All;戀riertrf;愱cò׋؀JTabcdfgorstר׬ׯ׺؀ؒؖ؛؝أ٬ٲcy;䐃耻>䀾mmaĀ;d׷׸䎓;䏜reve;䄞ƀeiy؇،ؐdil;䄢rc;䄜;䐓ot;䄠r;쀀𝔊;拙pf;쀀𝔾eater̀EFGLSTصلَٖٛ٦qualĀ;Lؾؿ扥ess;招ullEqual;执reater;檢ess;扷lantEqual;橾ilde;扳cr;쀀𝒢;扫ЀAacfiosuڅڋږڛڞڪھۊRDcy;䐪Āctڐڔek;䋇;䁞irc;䄤r;愌lbertSpace;愋ǰگ\0ڲf;愍izontalLine;攀Āctۃۅòکrok;䄦mpńېۘownHumðįqual;扏܀EJOacdfgmnostuۺ۾܃܇܎ܚܞܡܨ݄ݸދޏޕcy;䐕lig;䄲cy;䐁cute耻Í䃍Āiyܓܘrc耻Î䃎;䐘ot;䄰r;愑rave耻Ì䃌ƀ;apܠܯܿĀcgܴܷr;䄪inaryI;慈lieóϝǴ݉\0ݢĀ;eݍݎ戬Āgrݓݘral;戫section;拂isibleĀCTݬݲomma;恣imes;恢ƀgptݿރވon;䄮f;쀀𝕀a;䎙cr;愐ilde;䄨ǫޚ\0ޞcy;䐆l耻Ï䃏ʀcfosuެ޷޼߂ߐĀiyޱ޵rc;䄴;䐙r;쀀𝔍pf;쀀𝕁ǣ߇\0ߌr;쀀𝒥rcy;䐈kcy;䐄΀HJacfosߤߨ߽߬߱ࠂࠈcy;䐥cy;䐌ppa;䎚Āey߶߻dil;䄶;䐚r;쀀𝔎pf;쀀𝕂cr;쀀𝒦րJTaceflmostࠥࠩࠬࡐࡣ঳সে্਷ੇcy;䐉耻<䀼ʀcmnpr࠷࠼ࡁࡄࡍute;䄹bda;䎛g;柪lacetrf;愒r;憞ƀaeyࡗ࡜ࡡron;䄽dil;䄻;䐛Āfsࡨ॰tԀACDFRTUVarࡾࢩࢱࣦ࣠ࣼयज़ΐ४Ānrࢃ࢏gleBracket;柨rowƀ;BR࢙࢚࢞憐ar;懤ightArrow;懆eiling;挈oǵࢷ\0ࣃbleBracket;柦nǔࣈ\0࣒eeVector;楡ectorĀ;Bࣛࣜ懃ar;楙loor;挊ightĀAV࣯ࣵrrow;憔ector;楎Āerँगeƀ;AVउऊऐ抣rrow;憤ector;楚iangleƀ;BEतथऩ抲ar;槏qual;抴pƀDTVषूौownVector;楑eeVector;楠ectorĀ;Bॖॗ憿ar;楘ectorĀ;B॥०憼ar;楒ightáΜs̀EFGLSTॾঋকঝঢভqualGreater;拚ullEqual;扦reater;扶ess;檡lantEqual;橽ilde;扲r;쀀𝔏Ā;eঽা拘ftarrow;懚idot;䄿ƀnpw৔ਖਛgȀLRlr৞৷ਂਐeftĀAR০৬rrow;柵ightArrow;柷ightArrow;柶eftĀarγਊightáοightáϊf;쀀𝕃erĀLRਢਬeftArrow;憙ightArrow;憘ƀchtਾੀੂòࡌ;憰rok;䅁;扪Ѐacefiosuਗ਼੝੠੷੼અઋ઎p;椅y;䐜Ādl੥੯iumSpace;恟lintrf;愳r;쀀𝔐nusPlus;戓pf;쀀𝕄cò੶;䎜ҀJacefostuણધભીଔଙඑ඗ඞcy;䐊cute;䅃ƀaey઴હાron;䅇dil;䅅;䐝ƀgswે૰଎ativeƀMTV૓૟૨ediumSpace;怋hiĀcn૦૘ë૙eryThiî૙tedĀGL૸ଆreaterGreateòٳessLesóੈLine;䀊r;쀀𝔑ȀBnptଢନଷ଺reak;恠BreakingSpace;䂠f;愕ڀ;CDEGHLNPRSTV୕ୖ୪୼஡௫ఄ౞಄ದ೘ൡඅ櫬Āou୛୤ngruent;扢pCap;扭oubleVerticalBar;戦ƀlqxஃஊ஛ement;戉ualĀ;Tஒஓ扠ilde;쀀≂̸ists;戄reater΀;EFGLSTஶஷ஽௉௓௘௥扯qual;扱ullEqual;쀀≧̸reater;쀀≫̸ess;批lantEqual;쀀⩾̸ilde;扵umpń௲௽ownHump;쀀≎̸qual;쀀≏̸eĀfsఊధtTriangleƀ;BEచఛడ拪ar;쀀⧏̸qual;括s̀;EGLSTవశ఼ౄోౘ扮qual;扰reater;扸ess;쀀≪̸lantEqual;쀀⩽̸ilde;扴estedĀGL౨౹reaterGreater;쀀⪢̸essLess;쀀⪡̸recedesƀ;ESಒಓಛ技qual;쀀⪯̸lantEqual;拠ĀeiಫಹverseElement;戌ghtTriangleƀ;BEೋೌ೒拫ar;쀀⧐̸qual;拭ĀquೝഌuareSuĀbp೨೹setĀ;E೰ೳ쀀⊏̸qual;拢ersetĀ;Eഃആ쀀⊐̸qual;拣ƀbcpഓതൎsetĀ;Eഛഞ쀀⊂⃒qual;抈ceedsȀ;ESTലള഻െ抁qual;쀀⪰̸lantEqual;拡ilde;쀀≿̸ersetĀ;E൘൛쀀⊃⃒qual;抉ildeȀ;EFT൮൯൵ൿ扁qual;扄ullEqual;扇ilde;扉erticalBar;戤cr;쀀𝒩ilde耻Ñ䃑;䎝܀Eacdfgmoprstuvලෂ෉෕ෛ෠෧෼ขภยา฿ไlig;䅒cute耻Ó䃓Āiy෎ීrc耻Ô䃔;䐞blac;䅐r;쀀𝔒rave耻Ò䃒ƀaei෮ෲ෶cr;䅌ga;䎩cron;䎟pf;쀀𝕆enCurlyĀDQฎบoubleQuote;怜uote;怘;橔Āclวฬr;쀀𝒪ash耻Ø䃘iŬื฼de耻Õ䃕es;樷ml耻Ö䃖erĀBP๋๠Āar๐๓r;怾acĀek๚๜;揞et;掴arenthesis;揜Ҁacfhilors๿ງຊຏຒດຝະ໼rtialD;戂y;䐟r;쀀𝔓i;䎦;䎠usMinus;䂱Āipຢອncareplanåڝf;愙Ȁ;eio຺ູ໠໤檻cedesȀ;EST່້໏໚扺qual;檯lantEqual;扼ilde;找me;怳Ādp໩໮uct;戏ortionĀ;aȥ໹l;戝Āci༁༆r;쀀𝒫;䎨ȀUfos༑༖༛༟OT耻"䀢r;쀀𝔔pf;愚cr;쀀𝒬؀BEacefhiorsu༾གྷཇའཱིྦྷྪྭ႖ႩႴႾarr;椐G耻®䂮ƀcnrཎནབute;䅔g;柫rĀ;tཛྷཝ憠l;椖ƀaeyཧཬཱron;䅘dil;䅖;䐠Ā;vླྀཹ愜erseĀEUྂྙĀlq྇ྎement;戋uilibrium;懋pEquilibrium;楯r»ཹo;䎡ghtЀACDFTUVa࿁࿫࿳ဢဨၛႇϘĀnr࿆࿒gleBracket;柩rowƀ;BL࿜࿝࿡憒ar;懥eftArrow;懄eiling;按oǵ࿹\0စbleBracket;柧nǔည\0နeeVector;楝ectorĀ;Bဝသ懂ar;楕loor;挋Āerိ၃eƀ;AVဵံြ抢rrow;憦ector;楛iangleƀ;BEၐၑၕ抳ar;槐qual;抵pƀDTVၣၮၸownVector;楏eeVector;楜ectorĀ;Bႂႃ憾ar;楔ectorĀ;B႑႒懀ar;楓Āpuႛ႞f;愝ndImplies;楰ightarrow;懛ĀchႹႼr;愛;憱leDelayed;槴ڀHOacfhimoqstuფჱჷჽᄙᄞᅑᅖᅡᅧᆵᆻᆿĀCcჩხHcy;䐩y;䐨FTcy;䐬cute;䅚ʀ;aeiyᄈᄉᄎᄓᄗ檼ron;䅠dil;䅞rc;䅜;䐡r;쀀𝔖ortȀDLRUᄪᄴᄾᅉownArrow»ОeftArrow»࢚ightArrow»࿝pArrow;憑gma;䎣allCircle;战pf;쀀𝕊ɲᅭ\0\0ᅰt;戚areȀ;ISUᅻᅼᆉᆯ斡ntersection;抓uĀbpᆏᆞsetĀ;Eᆗᆘ抏qual;抑ersetĀ;Eᆨᆩ抐qual;抒nion;抔cr;쀀𝒮ar;拆ȀbcmpᇈᇛሉላĀ;sᇍᇎ拐etĀ;Eᇍᇕqual;抆ĀchᇠህeedsȀ;ESTᇭᇮᇴᇿ扻qual;檰lantEqual;扽ilde;承Tháྌ;我ƀ;esሒሓሣ拑rsetĀ;Eሜም抃qual;抇et»ሓրHRSacfhiorsሾቄ቉ቕ቞ቱቶኟዂወዑORN耻Þ䃞ADE;愢ĀHc቎ቒcy;䐋y;䐦Ābuቚቜ;䀉;䎤ƀaeyብቪቯron;䅤dil;䅢;䐢r;쀀𝔗Āeiቻ኉ǲኀ\0ኇefore;戴a;䎘Ācn኎ኘkSpace;쀀  Space;怉ldeȀ;EFTካኬኲኼ戼qual;扃ullEqual;扅ilde;扈pf;쀀𝕋ipleDot;惛Āctዖዛr;쀀𝒯rok;䅦ૡዷጎጚጦ\0ጬጱ\0\0\0\0\0ጸጽ፷ᎅ\0᏿ᐄᐊᐐĀcrዻጁute耻Ú䃚rĀ;oጇገ憟cir;楉rǣጓ\0጖y;䐎ve;䅬Āiyጞጣrc耻Û䃛;䐣blac;䅰r;쀀𝔘rave耻Ù䃙acr;䅪Ādiፁ፩erĀBPፈ፝Āarፍፐr;䁟acĀekፗፙ;揟et;掵arenthesis;揝onĀ;P፰፱拃lus;抎Āgp፻፿on;䅲f;쀀𝕌ЀADETadps᎕ᎮᎸᏄϨᏒᏗᏳrrowƀ;BDᅐᎠᎤar;椒ownArrow;懅ownArrow;憕quilibrium;楮eeĀ;AᏋᏌ报rrow;憥ownáϳerĀLRᏞᏨeftArrow;憖ightArrow;憗iĀ;lᏹᏺ䏒on;䎥ing;䅮cr;쀀𝒰ilde;䅨ml耻Ü䃜ҀDbcdefosvᐧᐬᐰᐳᐾᒅᒊᒐᒖash;披ar;櫫y;䐒ashĀ;lᐻᐼ抩;櫦Āerᑃᑅ;拁ƀbtyᑌᑐᑺar;怖Ā;iᑏᑕcalȀBLSTᑡᑥᑪᑴar;戣ine;䁼eparator;杘ilde;所ThinSpace;怊r;쀀𝔙pf;쀀𝕍cr;쀀𝒱dash;抪ʀcefosᒧᒬᒱᒶᒼirc;䅴dge;拀r;쀀𝔚pf;쀀𝕎cr;쀀𝒲Ȁfiosᓋᓐᓒᓘr;쀀𝔛;䎞pf;쀀𝕏cr;쀀𝒳ҀAIUacfosuᓱᓵᓹᓽᔄᔏᔔᔚᔠcy;䐯cy;䐇cy;䐮cute耻Ý䃝Āiyᔉᔍrc;䅶;䐫r;쀀𝔜pf;쀀𝕐cr;쀀𝒴ml;䅸ЀHacdefosᔵᔹᔿᕋᕏᕝᕠᕤcy;䐖cute;䅹Āayᕄᕉron;䅽;䐗ot;䅻ǲᕔ\0ᕛoWidtè૙a;䎖r;愨pf;愤cr;쀀𝒵௡ᖃᖊᖐ\0ᖰᖶᖿ\0\0\0\0ᗆᗛᗫᙟ᙭\0ᚕ᚛ᚲᚹ\0ᚾcute耻á䃡reve;䄃̀;Ediuyᖜᖝᖡᖣᖨᖭ戾;쀀∾̳;房rc耻â䃢te肻´̆;䐰lig耻æ䃦Ā;r²ᖺ;쀀𝔞rave耻à䃠ĀepᗊᗖĀfpᗏᗔsym;愵èᗓha;䎱ĀapᗟcĀclᗤᗧr;䄁g;樿ɤᗰ\0\0ᘊʀ;adsvᗺᗻᗿᘁᘇ戧nd;橕;橜lope;橘;橚΀;elmrszᘘᘙᘛᘞᘿᙏᙙ戠;榤e»ᘙsdĀ;aᘥᘦ戡ѡᘰᘲᘴᘶᘸᘺᘼᘾ;榨;榩;榪;榫;榬;榭;榮;榯tĀ;vᙅᙆ戟bĀ;dᙌᙍ抾;榝Āptᙔᙗh;戢»¹arr;捼Āgpᙣᙧon;䄅f;쀀𝕒΀;Eaeiop዁ᙻᙽᚂᚄᚇᚊ;橰cir;橯;扊d;手s;䀧roxĀ;e዁ᚒñᚃing耻å䃥ƀctyᚡᚦᚨr;쀀𝒶;䀪mpĀ;e዁ᚯñʈilde耻ã䃣ml耻ä䃤Āciᛂᛈoninôɲnt;樑ࠀNabcdefiklnoprsu᛭ᛱᜰ᜼ᝃᝈ᝸᝽០៦ᠹᡐᜍ᤽᥈ᥰot;櫭Ācrᛶ᜞kȀcepsᜀᜅᜍᜓong;扌psilon;䏶rime;怵imĀ;e᜚᜛戽q;拍Ŷᜢᜦee;抽edĀ;gᜬᜭ挅e»ᜭrkĀ;t፜᜷brk;掶Āoyᜁᝁ;䐱quo;怞ʀcmprtᝓ᝛ᝡᝤᝨausĀ;eĊĉptyv;榰séᜌnoõēƀahwᝯ᝱ᝳ;䎲;愶een;扬r;쀀𝔟g΀costuvwឍឝឳេ៕៛៞ƀaiuបពរðݠrc;旯p»፱ƀdptឤឨឭot;樀lus;樁imes;樂ɱឹ\0\0ើcup;樆ar;昅riangleĀdu៍្own;施p;斳plus;樄eåᑄåᒭarow;植ƀako៭ᠦᠵĀcn៲ᠣkƀlst៺֫᠂ozenge;槫riangleȀ;dlr᠒᠓᠘᠝斴own;斾eft;旂ight;斸k;搣Ʊᠫ\0ᠳƲᠯ\0ᠱ;斒;斑4;斓ck;斈ĀeoᠾᡍĀ;qᡃᡆ쀀=⃥uiv;쀀≡⃥t;挐Ȁptwxᡙᡞᡧᡬf;쀀𝕓Ā;tᏋᡣom»Ꮜtie;拈؀DHUVbdhmptuvᢅᢖᢪᢻᣗᣛᣬ᣿ᤅᤊᤐᤡȀLRlrᢎᢐᢒᢔ;敗;敔;敖;敓ʀ;DUduᢡᢢᢤᢦᢨ敐;敦;敩;敤;敧ȀLRlrᢳᢵᢷᢹ;敝;敚;敜;教΀;HLRhlrᣊᣋᣍᣏᣑᣓᣕ救;敬;散;敠;敫;敢;敟ox;槉ȀLRlrᣤᣦᣨᣪ;敕;敒;攐;攌ʀ;DUduڽ᣷᣹᣻᣽;敥;敨;攬;攴inus;抟lus;択imes;抠ȀLRlrᤙᤛᤝ᤟;敛;敘;攘;攔΀;HLRhlrᤰᤱᤳᤵᤷ᤻᤹攂;敪;敡;敞;攼;攤;攜Āevģ᥂bar耻¦䂦Ȁceioᥑᥖᥚᥠr;쀀𝒷mi;恏mĀ;e᜚᜜lƀ;bhᥨᥩᥫ䁜;槅sub;柈Ŭᥴ᥾lĀ;e᥹᥺怢t»᥺pƀ;Eeįᦅᦇ;檮Ā;qۜۛೡᦧ\0᧨ᨑᨕᨲ\0ᨷᩐ\0\0᪴\0\0᫁\0\0ᬡᬮ᭍᭒\0᯽\0ᰌƀcpr᦭ᦲ᧝ute;䄇̀;abcdsᦿᧀᧄ᧊᧕᧙戩nd;橄rcup;橉Āau᧏᧒p;橋p;橇ot;橀;쀀∩︀Āeo᧢᧥t;恁îړȀaeiu᧰᧻ᨁᨅǰ᧵\0᧸s;橍on;䄍dil耻ç䃧rc;䄉psĀ;sᨌᨍ橌m;橐ot;䄋ƀdmnᨛᨠᨦil肻¸ƭptyv;榲t脀¢;eᨭᨮ䂢räƲr;쀀𝔠ƀceiᨽᩀᩍy;䑇ckĀ;mᩇᩈ朓ark»ᩈ;䏇r΀;Ecefms᩟᩠ᩢᩫ᪤᪪᪮旋;槃ƀ;elᩩᩪᩭ䋆q;扗eɡᩴ\0\0᪈rrowĀlr᩼᪁eft;憺ight;憻ʀRSacd᪒᪔᪖᪚᪟»ཇ;擈st;抛irc;抚ash;抝nint;樐id;櫯cir;槂ubsĀ;u᪻᪼晣it»᪼ˬ᫇᫔᫺\0ᬊonĀ;eᫍᫎ䀺Ā;qÇÆɭ᫙\0\0᫢aĀ;t᫞᫟䀬;䁀ƀ;fl᫨᫩᫫戁îᅠeĀmx᫱᫶ent»᫩eóɍǧ᫾\0ᬇĀ;dኻᬂot;橭nôɆƀfryᬐᬔᬗ;쀀𝕔oäɔ脀©;sŕᬝr;愗Āaoᬥᬩrr;憵ss;朗Ācuᬲᬷr;쀀𝒸Ābpᬼ᭄Ā;eᭁᭂ櫏;櫑Ā;eᭉᭊ櫐;櫒dot;拯΀delprvw᭠᭬᭷ᮂᮬᯔ᯹arrĀlr᭨᭪;椸;椵ɰ᭲\0\0᭵r;拞c;拟arrĀ;p᭿ᮀ憶;椽̀;bcdosᮏᮐᮖᮡᮥᮨ截rcap;橈Āauᮛᮞp;橆p;橊ot;抍r;橅;쀀∪︀Ȁalrv᮵ᮿᯞᯣrrĀ;mᮼᮽ憷;椼yƀevwᯇᯔᯘqɰᯎ\0\0ᯒreã᭳uã᭵ee;拎edge;拏en耻¤䂤earrowĀlrᯮ᯳eft»ᮀight»ᮽeäᯝĀciᰁᰇoninôǷnt;戱lcty;挭ঀAHabcdefhijlorstuwz᰸᰻᰿ᱝᱩᱵᲊᲞᲬᲷ᳻᳿ᴍᵻᶑᶫᶻ᷆᷍rò΁ar;楥Ȁglrs᱈ᱍ᱒᱔ger;怠eth;愸òᄳhĀ;vᱚᱛ怐»ऊūᱡᱧarow;椏aã̕Āayᱮᱳron;䄏;䐴ƀ;ao̲ᱼᲄĀgrʿᲁr;懊tseq;橷ƀglmᲑᲔᲘ耻°䂰ta;䎴ptyv;榱ĀirᲣᲨsht;楿;쀀𝔡arĀlrᲳᲵ»ࣜ»သʀaegsv᳂͸᳖᳜᳠mƀ;oș᳊᳔ndĀ;ș᳑uit;晦amma;䏝in;拲ƀ;io᳧᳨᳸䃷de脀÷;o᳧ᳰntimes;拇nø᳷cy;䑒cɯᴆ\0\0ᴊrn;挞op;挍ʀlptuwᴘᴝᴢᵉᵕlar;䀤f;쀀𝕕ʀ;emps̋ᴭᴷᴽᵂqĀ;d͒ᴳot;扑inus;戸lus;戔quare;抡blebarwedgåúnƀadhᄮᵝᵧownarrowóᲃarpoonĀlrᵲᵶefôᲴighôᲶŢᵿᶅkaro÷གɯᶊ\0\0ᶎrn;挟op;挌ƀcotᶘᶣᶦĀryᶝᶡ;쀀𝒹;䑕l;槶rok;䄑Ādrᶰᶴot;拱iĀ;fᶺ᠖斿Āah᷀᷃ròЩaòྦangle;榦Āci᷒ᷕy;䑟grarr;柿ऀDacdefglmnopqrstuxḁḉḙḸոḼṉṡṾấắẽỡἪἷὄ὎὚ĀDoḆᴴoôᲉĀcsḎḔute耻é䃩ter;橮ȀaioyḢḧḱḶron;䄛rĀ;cḭḮ扖耻ê䃪lon;払;䑍ot;䄗ĀDrṁṅot;扒;쀀𝔢ƀ;rsṐṑṗ檚ave耻è䃨Ā;dṜṝ檖ot;檘Ȁ;ilsṪṫṲṴ檙nters;揧;愓Ā;dṹṺ檕ot;檗ƀapsẅẉẗcr;䄓tyƀ;svẒẓẕ戅et»ẓpĀ1;ẝẤĳạả;怄;怅怃ĀgsẪẬ;䅋p;怂ĀgpẴẸon;䄙f;쀀𝕖ƀalsỄỎỒrĀ;sỊị拕l;槣us;橱iƀ;lvỚớở䎵on»ớ;䏵ȀcsuvỪỳἋἣĀioữḱrc»Ḯɩỹ\0\0ỻíՈantĀglἂἆtr»ṝess»Ṻƀaeiἒ἖Ἒls;䀽st;扟vĀ;DȵἠD;橸parsl;槥ĀDaἯἳot;打rr;楱ƀcdiἾὁỸr;愯oô͒ĀahὉὋ;䎷耻ð䃰Āmrὓὗl耻ë䃫o;悬ƀcipὡὤὧl;䀡sôծĀeoὬὴctatioîՙnentialåչৡᾒ\0ᾞ\0ᾡᾧ\0\0ῆῌ\0ΐ\0ῦῪ \0 ⁚llingdotseñṄy;䑄male;晀ƀilrᾭᾳ῁lig;耀ﬃɩᾹ\0\0᾽g;耀ﬀig;耀ﬄ;쀀𝔣lig;耀ﬁlig;쀀fjƀaltῙ῜ῡt;晭ig;耀ﬂns;斱of;䆒ǰ΅\0ῳf;쀀𝕗ĀakֿῷĀ;vῼ´拔;櫙artint;樍Āao‌⁕Ācs‑⁒α‚‰‸⁅⁈\0⁐β•‥‧‪‬\0‮耻½䂽;慓耻¼䂼;慕;慙;慛Ƴ‴\0‶;慔;慖ʴ‾⁁\0\0⁃耻¾䂾;慗;慜5;慘ƶ⁌\0⁎;慚;慝8;慞l;恄wn;挢cr;쀀𝒻ࢀEabcdefgijlnorstv₂₉₟₥₰₴⃰⃵⃺⃿℃ℒℸ̗ℾ⅒↞Ā;lٍ₇;檌ƀcmpₐₕ₝ute;䇵maĀ;dₜ᳚䎳;檆reve;䄟Āiy₪₮rc;䄝;䐳ot;䄡Ȁ;lqsؾق₽⃉ƀ;qsؾٌ⃄lanô٥Ȁ;cdl٥⃒⃥⃕c;檩otĀ;o⃜⃝檀Ā;l⃢⃣檂;檄Ā;e⃪⃭쀀⋛︀s;檔r;쀀𝔤Ā;gٳ؛mel;愷cy;䑓Ȁ;Eajٚℌℎℐ;檒;檥;檤ȀEaesℛℝ℩ℴ;扩pĀ;p℣ℤ檊rox»ℤĀ;q℮ℯ檈Ā;q℮ℛim;拧pf;쀀𝕘Āci⅃ⅆr;愊mƀ;el٫ⅎ⅐;檎;檐茀>;cdlqr׮ⅠⅪⅮⅳⅹĀciⅥⅧ;檧r;橺ot;拗Par;榕uest;橼ʀadelsↄⅪ←ٖ↛ǰ↉\0↎proø₞r;楸qĀlqؿ↖lesó₈ií٫Āen↣↭rtneqq;쀀≩︀Å↪ԀAabcefkosy⇄⇇⇱⇵⇺∘∝∯≨≽ròΠȀilmr⇐⇔⇗⇛rsðᒄf»․ilôکĀdr⇠⇤cy;䑊ƀ;cwࣴ⇫⇯ir;楈;憭ar;意irc;䄥ƀalr∁∎∓rtsĀ;u∉∊晥it»∊lip;怦con;抹r;쀀𝔥sĀew∣∩arow;椥arow;椦ʀamopr∺∾≃≞≣rr;懿tht;戻kĀlr≉≓eftarrow;憩ightarrow;憪f;쀀𝕙bar;怕ƀclt≯≴≸r;쀀𝒽asè⇴rok;䄧Ābp⊂⊇ull;恃hen»ᱛૡ⊣\0⊪\0⊸⋅⋎\0⋕⋳\0\0⋸⌢⍧⍢⍿\0⎆⎪⎴cute耻í䃭ƀ;iyݱ⊰⊵rc耻î䃮;䐸Ācx⊼⊿y;䐵cl耻¡䂡ĀfrΟ⋉;쀀𝔦rave耻ì䃬Ȁ;inoܾ⋝⋩⋮Āin⋢⋦nt;樌t;戭fin;槜ta;愩lig;䄳ƀaop⋾⌚⌝ƀcgt⌅⌈⌗r;䄫ƀelpܟ⌏⌓inåގarôܠh;䄱f;抷ed;䆵ʀ;cfotӴ⌬⌱⌽⍁are;愅inĀ;t⌸⌹戞ie;槝doô⌙ʀ;celpݗ⍌⍐⍛⍡al;抺Āgr⍕⍙eróᕣã⍍arhk;樗rod;樼Ȁcgpt⍯⍲⍶⍻y;䑑on;䄯f;쀀𝕚a;䎹uest耻¿䂿Āci⎊⎏r;쀀𝒾nʀ;EdsvӴ⎛⎝⎡ӳ;拹ot;拵Ā;v⎦⎧拴;拳Ā;iݷ⎮lde;䄩ǫ⎸\0⎼cy;䑖l耻ï䃯̀cfmosu⏌⏗⏜⏡⏧⏵Āiy⏑⏕rc;䄵;䐹r;쀀𝔧ath;䈷pf;쀀𝕛ǣ⏬\0⏱r;쀀𝒿rcy;䑘kcy;䑔Ѐacfghjos␋␖␢␧␭␱␵␻ppaĀ;v␓␔䎺;䏰Āey␛␠dil;䄷;䐺r;쀀𝔨reen;䄸cy;䑅cy;䑜pf;쀀𝕜cr;쀀𝓀஀ABEHabcdefghjlmnoprstuv⑰⒁⒆⒍⒑┎┽╚▀♎♞♥♹♽⚚⚲⛘❝❨➋⟀⠁⠒ƀart⑷⑺⑼rò৆òΕail;椛arr;椎Ā;gঔ⒋;檋ar;楢ॣ⒥\0⒪\0⒱\0\0\0\0\0⒵Ⓔ\0ⓆⓈⓍ\0⓹ute;䄺mptyv;榴raîࡌbda;䎻gƀ;dlࢎⓁⓃ;榑åࢎ;檅uo耻«䂫rЀ;bfhlpst࢙ⓞⓦⓩ⓫⓮⓱⓵Ā;f࢝ⓣs;椟s;椝ë≒p;憫l;椹im;楳l;憢ƀ;ae⓿─┄檫il;椙Ā;s┉┊檭;쀀⪭︀ƀabr┕┙┝rr;椌rk;杲Āak┢┬cĀek┨┪;䁻;䁛Āes┱┳;榋lĀdu┹┻;榏;榍Ȁaeuy╆╋╖╘ron;䄾Ādi═╔il;䄼ìࢰâ┩;䐻Ȁcqrs╣╦╭╽a;椶uoĀ;rนᝆĀdu╲╷har;楧shar;楋h;憲ʀ;fgqs▋▌উ◳◿扤tʀahlrt▘▤▷◂◨rrowĀ;t࢙□aé⓶arpoonĀdu▯▴own»њp»०eftarrows;懇ightƀahs◍◖◞rrowĀ;sࣴࢧarpoonó྘quigarro÷⇰hreetimes;拋ƀ;qs▋ও◺lanôবʀ;cdgsব☊☍☝☨c;檨otĀ;o☔☕橿Ā;r☚☛檁;檃Ā;e☢☥쀀⋚︀s;檓ʀadegs☳☹☽♉♋pproøⓆot;拖qĀgq♃♅ôউgtò⒌ôছiíলƀilr♕࣡♚sht;楼;쀀𝔩Ā;Eজ♣;檑š♩♶rĀdu▲♮Ā;l॥♳;楪lk;斄cy;䑙ʀ;achtੈ⚈⚋⚑⚖rò◁orneòᴈard;楫ri;旺Āio⚟⚤dot;䅀ustĀ;a⚬⚭掰che»⚭ȀEaes⚻⚽⛉⛔;扨pĀ;p⛃⛄檉rox»⛄Ā;q⛎⛏檇Ā;q⛎⚻im;拦Ѐabnoptwz⛩⛴⛷✚✯❁❇❐Ānr⛮⛱g;柬r;懽rëࣁgƀlmr⛿✍✔eftĀar০✇ightá৲apsto;柼ightá৽parrowĀlr✥✩efô⓭ight;憬ƀafl✶✹✽r;榅;쀀𝕝us;樭imes;樴š❋❏st;戗áፎƀ;ef❗❘᠀旊nge»❘arĀ;l❤❥䀨t;榓ʀachmt❳❶❼➅➇ròࢨorneòᶌarĀ;d྘➃;業;怎ri;抿̀achiqt➘➝ੀ➢➮➻quo;怹r;쀀𝓁mƀ;egল➪➬;檍;檏Ābu┪➳oĀ;rฟ➹;怚rok;䅂萀<;cdhilqrࠫ⟒☹⟜⟠⟥⟪⟰Āci⟗⟙;檦r;橹reå◲mes;拉arr;楶uest;橻ĀPi⟵⟹ar;榖ƀ;ef⠀भ᠛旃rĀdu⠇⠍shar;楊har;楦Āen⠗⠡rtneqq;쀀≨︀Å⠞܀Dacdefhilnopsu⡀⡅⢂⢎⢓⢠⢥⢨⣚⣢⣤ઃ⣳⤂Dot;戺Ȁclpr⡎⡒⡣⡽r耻¯䂯Āet⡗⡙;時Ā;e⡞⡟朠se»⡟Ā;sျ⡨toȀ;dluျ⡳⡷⡻owîҌefôएðᏑker;斮Āoy⢇⢌mma;権;䐼ash;怔asuredangle»ᘦr;쀀𝔪o;愧ƀcdn⢯⢴⣉ro耻µ䂵Ȁ;acdᑤ⢽⣀⣄sôᚧir;櫰ot肻·Ƶusƀ;bd⣒ᤃ⣓戒Ā;uᴼ⣘;横ţ⣞⣡p;櫛ò−ðઁĀdp⣩⣮els;抧f;쀀𝕞Āct⣸⣽r;쀀𝓂pos»ᖝƀ;lm⤉⤊⤍䎼timap;抸ఀGLRVabcdefghijlmoprstuvw⥂⥓⥾⦉⦘⧚⧩⨕⨚⩘⩝⪃⪕⪤⪨⬄⬇⭄⭿⮮ⰴⱧⱼ⳩Āgt⥇⥋;쀀⋙̸Ā;v⥐௏쀀≫⃒ƀelt⥚⥲⥶ftĀar⥡⥧rrow;懍ightarrow;懎;쀀⋘̸Ā;v⥻ే쀀≪⃒ightarrow;懏ĀDd⦎⦓ash;抯ash;抮ʀbcnpt⦣⦧⦬⦱⧌la»˞ute;䅄g;쀀∠⃒ʀ;Eiop඄⦼⧀⧅⧈;쀀⩰̸d;쀀≋̸s;䅉roø඄urĀ;a⧓⧔普lĀ;s⧓ସǳ⧟\0⧣p肻 ଷmpĀ;e௹ఀʀaeouy⧴⧾⨃⨐⨓ǰ⧹\0⧻;橃on;䅈dil;䅆ngĀ;dൾ⨊ot;쀀⩭̸p;橂;䐽ash;怓΀;Aadqsxஒ⨩⨭⨻⩁⩅⩐rr;懗rĀhr⨳⨶k;椤Ā;oᏲᏰot;쀀≐̸uiöୣĀei⩊⩎ar;椨í஘istĀ;s஠டr;쀀𝔫ȀEest௅⩦⩹⩼ƀ;qs஼⩭௡ƀ;qs஼௅⩴lanô௢ií௪Ā;rஶ⪁»ஷƀAap⪊⪍⪑rò⥱rr;憮ar;櫲ƀ;svྍ⪜ྌĀ;d⪡⪢拼;拺cy;䑚΀AEadest⪷⪺⪾⫂⫅⫶⫹rò⥦;쀀≦̸rr;憚r;急Ȁ;fqs఻⫎⫣⫯tĀar⫔⫙rro÷⫁ightarro÷⪐ƀ;qs఻⪺⫪lanôౕĀ;sౕ⫴»శiíౝĀ;rవ⫾iĀ;eచథiäඐĀpt⬌⬑f;쀀𝕟膀¬;in⬙⬚⬶䂬nȀ;Edvஉ⬤⬨⬮;쀀⋹̸ot;쀀⋵̸ǡஉ⬳⬵;拷;拶iĀ;vಸ⬼ǡಸ⭁⭃;拾;拽ƀaor⭋⭣⭩rȀ;ast୻⭕⭚⭟lleì୻l;쀀⫽⃥;쀀∂̸lint;樔ƀ;ceಒ⭰⭳uåಥĀ;cಘ⭸Ā;eಒ⭽ñಘȀAait⮈⮋⮝⮧rò⦈rrƀ;cw⮔⮕⮙憛;쀀⤳̸;쀀↝̸ghtarrow»⮕riĀ;eೋೖ΀chimpqu⮽⯍⯙⬄୸⯤⯯Ȁ;cerല⯆ഷ⯉uå൅;쀀𝓃ortɭ⬅\0\0⯖ará⭖mĀ;e൮⯟Ā;q൴൳suĀbp⯫⯭å೸åഋƀbcp⯶ⰑⰙȀ;Ees⯿ⰀഢⰄ抄;쀀⫅̸etĀ;eഛⰋqĀ;qണⰀcĀ;eലⰗñസȀ;EesⰢⰣൟⰧ抅;쀀⫆̸etĀ;e൘ⰮqĀ;qൠⰣȀgilrⰽⰿⱅⱇìௗlde耻ñ䃱çృiangleĀlrⱒⱜeftĀ;eచⱚñదightĀ;eೋⱥñ೗Ā;mⱬⱭ䎽ƀ;esⱴⱵⱹ䀣ro;愖p;怇ҀDHadgilrsⲏⲔⲙⲞⲣⲰⲶⳓⳣash;抭arr;椄p;쀀≍⃒ash;抬ĀetⲨⲬ;쀀≥⃒;쀀>⃒nfin;槞ƀAetⲽⳁⳅrr;椂;쀀≤⃒Ā;rⳊⳍ쀀<⃒ie;쀀⊴⃒ĀAtⳘⳜrr;椃rie;쀀⊵⃒im;쀀∼⃒ƀAan⳰⳴ⴂrr;懖rĀhr⳺⳽k;椣Ā;oᏧᏥear;椧ቓ᪕\0\0\0\0\0\0\0\0\0\0\0\0\0ⴭ\0ⴸⵈⵠⵥ⵲ⶄᬇ\0\0ⶍⶫ\0ⷈⷎ\0ⷜ⸙⸫⸾⹃Ācsⴱ᪗ute耻ó䃳ĀiyⴼⵅrĀ;c᪞ⵂ耻ô䃴;䐾ʀabios᪠ⵒⵗǈⵚlac;䅑v;樸old;榼lig;䅓Ācr⵩⵭ir;榿;쀀𝔬ͯ⵹\0\0⵼\0ⶂn;䋛ave耻ò䃲;槁Ābmⶈ෴ar;榵Ȁacitⶕ⶘ⶥⶨrò᪀Āir⶝ⶠr;榾oss;榻nå๒;槀ƀaeiⶱⶵⶹcr;䅍ga;䏉ƀcdnⷀⷅǍron;䎿;榶pf;쀀𝕠ƀaelⷔ⷗ǒr;榷rp;榹΀;adiosvⷪⷫⷮ⸈⸍⸐⸖戨rò᪆Ȁ;efmⷷⷸ⸂⸅橝rĀ;oⷾⷿ愴f»ⷿ耻ª䂪耻º䂺gof;抶r;橖lope;橗;橛ƀclo⸟⸡⸧ò⸁ash耻ø䃸l;折iŬⸯ⸴de耻õ䃵esĀ;aǛ⸺s;樶ml耻ö䃶bar;挽ૡ⹞\0⹽\0⺀⺝\0⺢⺹\0\0⻋ຜ\0⼓\0\0⼫⾼\0⿈rȀ;astЃ⹧⹲຅脀¶;l⹭⹮䂶leìЃɩ⹸\0\0⹻m;櫳;櫽y;䐿rʀcimpt⺋⺏⺓ᡥ⺗nt;䀥od;䀮il;怰enk;怱r;쀀𝔭ƀimo⺨⺰⺴Ā;v⺭⺮䏆;䏕maô੶ne;明ƀ;tv⺿⻀⻈䏀chfork»´;䏖Āau⻏⻟nĀck⻕⻝kĀ;h⇴⻛;愎ö⇴sҀ;abcdemst⻳⻴ᤈ⻹⻽⼄⼆⼊⼎䀫cir;樣ir;樢Āouᵀ⼂;樥;橲n肻±ຝim;樦wo;樧ƀipu⼙⼠⼥ntint;樕f;쀀𝕡nd耻£䂣Ԁ;Eaceinosu່⼿⽁⽄⽇⾁⾉⾒⽾⾶;檳p;檷uå໙Ā;c໎⽌̀;acens່⽙⽟⽦⽨⽾pproø⽃urlyeñ໙ñ໎ƀaes⽯⽶⽺pprox;檹qq;檵im;拨iíໟmeĀ;s⾈ຮ怲ƀEas⽸⾐⽺ð⽵ƀdfp໬⾙⾯ƀals⾠⾥⾪lar;挮ine;挒urf;挓Ā;t໻⾴ï໻rel;抰Āci⿀⿅r;쀀𝓅;䏈ncsp;怈̀fiopsu⿚⋢⿟⿥⿫⿱r;쀀𝔮pf;쀀𝕢rime;恗cr;쀀𝓆ƀaeo⿸〉〓tĀei⿾々rnionóڰnt;樖stĀ;e【】䀿ñἙô༔઀ABHabcdefhilmnoprstux぀けさすムㄎㄫㅇㅢㅲㆎ㈆㈕㈤㈩㉘㉮㉲㊐㊰㊷ƀartぇおがròႳòϝail;検aròᱥar;楤΀cdenqrtとふへみわゔヌĀeuねぱ;쀀∽̱te;䅕iãᅮmptyv;榳gȀ;del࿑らるろ;榒;榥å࿑uo耻»䂻rր;abcfhlpstw࿜ガクシスゼゾダッデナp;極Ā;f࿠ゴs;椠;椳s;椞ë≝ð✮l;楅im;楴l;憣;憝Āaiパフil;椚oĀ;nホボ戶aló༞ƀabrョリヮrò៥rk;杳ĀakンヽcĀekヹ・;䁽;䁝Āes㄂㄄;榌lĀduㄊㄌ;榎;榐Ȁaeuyㄗㄜㄧㄩron;䅙Ādiㄡㄥil;䅗ì࿲âヺ;䑀Ȁclqsㄴㄷㄽㅄa;椷dhar;楩uoĀ;rȎȍh;憳ƀacgㅎㅟངlȀ;ipsླྀㅘㅛႜnåႻarôྩt;断ƀilrㅩဣㅮsht;楽;쀀𝔯ĀaoㅷㆆrĀduㅽㅿ»ѻĀ;l႑ㆄ;楬Ā;vㆋㆌ䏁;䏱ƀgns㆕ㇹㇼht̀ahlrstㆤㆰ㇂㇘㇤㇮rrowĀ;t࿜ㆭaéトarpoonĀduㆻㆿowîㅾp»႒eftĀah㇊㇐rrowó࿪arpoonóՑightarrows;應quigarro÷ニhreetimes;拌g;䋚ingdotseñἲƀahm㈍㈐㈓rò࿪aòՑ;怏oustĀ;a㈞㈟掱che»㈟mid;櫮Ȁabpt㈲㈽㉀㉒Ānr㈷㈺g;柭r;懾rëဃƀafl㉇㉊㉎r;榆;쀀𝕣us;樮imes;樵Āap㉝㉧rĀ;g㉣㉤䀩t;榔olint;樒arò㇣Ȁachq㉻㊀Ⴜ㊅quo;怺r;쀀𝓇Ābu・㊊oĀ;rȔȓƀhir㊗㊛㊠reåㇸmes;拊iȀ;efl㊪ၙᠡ㊫方tri;槎luhar;楨;愞ൡ㋕㋛㋟㌬㌸㍱\0㍺㎤\0\0㏬㏰\0㐨㑈㑚㒭㒱㓊㓱\0㘖\0\0㘳cute;䅛quï➺Ԁ;Eaceinpsyᇭ㋳㋵㋿㌂㌋㌏㌟㌦㌩;檴ǰ㋺\0㋼;檸on;䅡uåᇾĀ;dᇳ㌇il;䅟rc;䅝ƀEas㌖㌘㌛;檶p;檺im;择olint;樓iíሄ;䑁otƀ;be㌴ᵇ㌵担;橦΀Aacmstx㍆㍊㍗㍛㍞㍣㍭rr;懘rĀhr㍐㍒ë∨Ā;oਸ਼਴t耻§䂧i;䀻war;椩mĀin㍩ðnuóñt;朶rĀ;o㍶⁕쀀𝔰Ȁacoy㎂㎆㎑㎠rp;景Āhy㎋㎏cy;䑉;䑈rtɭ㎙\0\0㎜iäᑤaraì⹯耻­䂭Āgm㎨㎴maƀ;fv㎱㎲㎲䏃;䏂Ѐ;deglnprካ㏅㏉㏎㏖㏞㏡㏦ot;橪Ā;q኱ኰĀ;E㏓㏔檞;檠Ā;E㏛㏜檝;檟e;扆lus;樤arr;楲aròᄽȀaeit㏸㐈㐏㐗Āls㏽㐄lsetmé㍪hp;樳parsl;槤Ādlᑣ㐔e;挣Ā;e㐜㐝檪Ā;s㐢㐣檬;쀀⪬︀ƀflp㐮㐳㑂tcy;䑌Ā;b㐸㐹䀯Ā;a㐾㐿槄r;挿f;쀀𝕤aĀdr㑍ЂesĀ;u㑔㑕晠it»㑕ƀcsu㑠㑹㒟Āau㑥㑯pĀ;sᆈ㑫;쀀⊓︀pĀ;sᆴ㑵;쀀⊔︀uĀbp㑿㒏ƀ;esᆗᆜ㒆etĀ;eᆗ㒍ñᆝƀ;esᆨᆭ㒖etĀ;eᆨ㒝ñᆮƀ;afᅻ㒦ְrť㒫ֱ»ᅼaròᅈȀcemt㒹㒾㓂㓅r;쀀𝓈tmîñiì㐕aræᆾĀar㓎㓕rĀ;f㓔ឿ昆Āan㓚㓭ightĀep㓣㓪psiloîỠhé⺯s»⡒ʀbcmnp㓻㕞ሉ㖋㖎Ҁ;Edemnprs㔎㔏㔑㔕㔞㔣㔬㔱㔶抂;櫅ot;檽Ā;dᇚ㔚ot;櫃ult;櫁ĀEe㔨㔪;櫋;把lus;檿arr;楹ƀeiu㔽㕒㕕tƀ;en㔎㕅㕋qĀ;qᇚ㔏eqĀ;q㔫㔨m;櫇Ābp㕚㕜;櫕;櫓c̀;acensᇭ㕬㕲㕹㕻㌦pproø㋺urlyeñᇾñᇳƀaes㖂㖈㌛pproø㌚qñ㌗g;晪ڀ123;Edehlmnps㖩㖬㖯ሜ㖲㖴㗀㗉㗕㗚㗟㗨㗭耻¹䂹耻²䂲耻³䂳;櫆Āos㖹㖼t;檾ub;櫘Ā;dሢ㗅ot;櫄sĀou㗏㗒l;柉b;櫗arr;楻ult;櫂ĀEe㗤㗦;櫌;抋lus;櫀ƀeiu㗴㘉㘌tƀ;enሜ㗼㘂qĀ;qሢ㖲eqĀ;q㗧㗤m;櫈Ābp㘑㘓;櫔;櫖ƀAan㘜㘠㘭rr;懙rĀhr㘦㘨ë∮Ā;oਫ਩war;椪lig耻ß䃟௡㙑㙝㙠ዎ㙳㙹\0㙾㛂\0\0\0\0\0㛛㜃\0㜉㝬\0\0\0㞇ɲ㙖\0\0㙛get;挖;䏄rë๟ƀaey㙦㙫㙰ron;䅥dil;䅣;䑂lrec;挕r;쀀𝔱Ȁeiko㚆㚝㚵㚼ǲ㚋\0㚑eĀ4fኄኁaƀ;sv㚘㚙㚛䎸ym;䏑Ācn㚢㚲kĀas㚨㚮pproø዁im»ኬsðኞĀas㚺㚮ð዁rn耻þ䃾Ǭ̟㛆⋧es膀×;bd㛏㛐㛘䃗Ā;aᤏ㛕r;樱;樰ƀeps㛡㛣㜀á⩍Ȁ;bcf҆㛬㛰㛴ot;挶ir;櫱Ā;o㛹㛼쀀𝕥rk;櫚á㍢rime;怴ƀaip㜏㜒㝤dåቈ΀adempst㜡㝍㝀㝑㝗㝜㝟ngleʀ;dlqr㜰㜱㜶㝀㝂斵own»ᶻeftĀ;e⠀㜾ñम;扜ightĀ;e㊪㝋ñၚot;旬inus;樺lus;樹b;槍ime;樻ezium;揢ƀcht㝲㝽㞁Āry㝷㝻;쀀𝓉;䑆cy;䑛rok;䅧Āio㞋㞎xô᝷headĀlr㞗㞠eftarro÷ࡏightarrow»ཝऀAHabcdfghlmoprstuw㟐㟓㟗㟤㟰㟼㠎㠜㠣㠴㡑㡝㡫㢩㣌㣒㣪㣶ròϭar;楣Ācr㟜㟢ute耻ú䃺òᅐrǣ㟪\0㟭y;䑞ve;䅭Āiy㟵㟺rc耻û䃻;䑃ƀabh㠃㠆㠋ròᎭlac;䅱aòᏃĀir㠓㠘sht;楾;쀀𝔲rave耻ù䃹š㠧㠱rĀlr㠬㠮»ॗ»ႃlk;斀Āct㠹㡍ɯ㠿\0\0㡊rnĀ;e㡅㡆挜r»㡆op;挏ri;旸Āal㡖㡚cr;䅫肻¨͉Āgp㡢㡦on;䅳f;쀀𝕦̀adhlsuᅋ㡸㡽፲㢑㢠ownáᎳarpoonĀlr㢈㢌efô㠭ighô㠯iƀ;hl㢙㢚㢜䏅»ᏺon»㢚parrows;懈ƀcit㢰㣄㣈ɯ㢶\0\0㣁rnĀ;e㢼㢽挝r»㢽op;挎ng;䅯ri;旹cr;쀀𝓊ƀdir㣙㣝㣢ot;拰lde;䅩iĀ;f㜰㣨»᠓Āam㣯㣲rò㢨l耻ü䃼angle;榧ހABDacdeflnoprsz㤜㤟㤩㤭㦵㦸㦽㧟㧤㧨㧳㧹㧽㨁㨠ròϷarĀ;v㤦㤧櫨;櫩asèϡĀnr㤲㤷grt;榜΀eknprst㓣㥆㥋㥒㥝㥤㦖appá␕othinçẖƀhir㓫⻈㥙opô⾵Ā;hᎷ㥢ïㆍĀiu㥩㥭gmá㎳Ābp㥲㦄setneqĀ;q㥽㦀쀀⊊︀;쀀⫋︀setneqĀ;q㦏㦒쀀⊋︀;쀀⫌︀Āhr㦛㦟etá㚜iangleĀlr㦪㦯eft»थight»ၑy;䐲ash»ံƀelr㧄㧒㧗ƀ;beⷪ㧋㧏ar;抻q;扚lip;拮Ābt㧜ᑨaòᑩr;쀀𝔳tré㦮suĀbp㧯㧱»ജ»൙pf;쀀𝕧roð໻tré㦴Ācu㨆㨋r;쀀𝓋Ābp㨐㨘nĀEe㦀㨖»㥾nĀEe㦒㨞»㦐igzag;榚΀cefoprs㨶㨻㩖㩛㩔㩡㩪irc;䅵Ādi㩀㩑Ābg㩅㩉ar;機eĀ;qᗺ㩏;扙erp;愘r;쀀𝔴pf;쀀𝕨Ā;eᑹ㩦atèᑹcr;쀀𝓌ૣណ㪇\0㪋\0㪐㪛\0\0㪝㪨㪫㪯\0\0㫃㫎\0㫘ៜ៟tré៑r;쀀𝔵ĀAa㪔㪗ròσrò৶;䎾ĀAa㪡㪤ròθrò৫að✓is;拻ƀdptឤ㪵㪾Āfl㪺ឩ;쀀𝕩imåឲĀAa㫇㫊ròώròਁĀcq㫒ីr;쀀𝓍Āpt៖㫜ré។Ѐacefiosu㫰㫽㬈㬌㬑㬕㬛㬡cĀuy㫶㫻te耻ý䃽;䑏Āiy㬂㬆rc;䅷;䑋n耻¥䂥r;쀀𝔶cy;䑗pf;쀀𝕪cr;쀀𝓎Ācm㬦㬩y;䑎l耻ÿ䃿Ԁacdefhiosw㭂㭈㭔㭘㭤㭩㭭㭴㭺㮀cute;䅺Āay㭍㭒ron;䅾;䐷ot;䅼Āet㭝㭡træᕟa;䎶r;쀀𝔷cy;䐶grarr;懝pf;쀀𝕫cr;쀀𝓏Ājn㮅㮇;怍j;怌'.split("").map((e) => e.charCodeAt(0))
), ls = new Uint16Array(
  // prettier-ignore
  "Ȁaglq	\x1Bɭ\0\0p;䀦os;䀧t;䀾t;䀼uot;䀢".split("").map((e) => e.charCodeAt(0))
);
var ir;
const fs = /* @__PURE__ */ new Map([
  [0, 65533],
  // C1 Unicode control character reference replacements
  [128, 8364],
  [130, 8218],
  [131, 402],
  [132, 8222],
  [133, 8230],
  [134, 8224],
  [135, 8225],
  [136, 710],
  [137, 8240],
  [138, 352],
  [139, 8249],
  [140, 338],
  [142, 381],
  [145, 8216],
  [146, 8217],
  [147, 8220],
  [148, 8221],
  [149, 8226],
  [150, 8211],
  [151, 8212],
  [152, 732],
  [153, 8482],
  [154, 353],
  [155, 8250],
  [156, 339],
  [158, 382],
  [159, 376]
]), ds = (
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition, node/no-unsupported-features/es-builtins
  (ir = String.fromCodePoint) !== null && ir !== void 0 ? ir : function(e) {
    let t = "";
    return e > 65535 && (e -= 65536, t += String.fromCharCode(e >>> 10 & 1023 | 55296), e = 56320 | e & 1023), t += String.fromCharCode(e), t;
  }
);
function hs(e) {
  var t;
  return e >= 55296 && e <= 57343 || e > 1114111 ? 65533 : (t = fs.get(e)) !== null && t !== void 0 ? t : e;
}
var ie;
(function(e) {
  e[e.NUM = 35] = "NUM", e[e.SEMI = 59] = "SEMI", e[e.EQUALS = 61] = "EQUALS", e[e.ZERO = 48] = "ZERO", e[e.NINE = 57] = "NINE", e[e.LOWER_A = 97] = "LOWER_A", e[e.LOWER_F = 102] = "LOWER_F", e[e.LOWER_X = 120] = "LOWER_X", e[e.LOWER_Z = 122] = "LOWER_Z", e[e.UPPER_A = 65] = "UPPER_A", e[e.UPPER_F = 70] = "UPPER_F", e[e.UPPER_Z = 90] = "UPPER_Z";
})(ie || (ie = {}));
const ps = 32;
var lt;
(function(e) {
  e[e.VALUE_LENGTH = 49152] = "VALUE_LENGTH", e[e.BRANCH_LENGTH = 16256] = "BRANCH_LENGTH", e[e.JUMP_TABLE = 127] = "JUMP_TABLE";
})(lt || (lt = {}));
function Ar(e) {
  return e >= ie.ZERO && e <= ie.NINE;
}
function bs(e) {
  return e >= ie.UPPER_A && e <= ie.UPPER_F || e >= ie.LOWER_A && e <= ie.LOWER_F;
}
function ms(e) {
  return e >= ie.UPPER_A && e <= ie.UPPER_Z || e >= ie.LOWER_A && e <= ie.LOWER_Z || Ar(e);
}
function _s(e) {
  return e === ie.EQUALS || ms(e);
}
var oe;
(function(e) {
  e[e.EntityStart = 0] = "EntityStart", e[e.NumericStart = 1] = "NumericStart", e[e.NumericDecimal = 2] = "NumericDecimal", e[e.NumericHex = 3] = "NumericHex", e[e.NamedEntity = 4] = "NamedEntity";
})(oe || (oe = {}));
var st;
(function(e) {
  e[e.Legacy = 0] = "Legacy", e[e.Strict = 1] = "Strict", e[e.Attribute = 2] = "Attribute";
})(st || (st = {}));
class xs {
  constructor(t, u, r) {
    this.decodeTree = t, this.emitCodePoint = u, this.errors = r, this.state = oe.EntityStart, this.consumed = 1, this.result = 0, this.treeIndex = 0, this.excess = 1, this.decodeMode = st.Strict;
  }
  /** Resets the instance to make it reusable. */
  startEntity(t) {
    this.decodeMode = t, this.state = oe.EntityStart, this.result = 0, this.treeIndex = 0, this.excess = 1, this.consumed = 1;
  }
  /**
   * Write an entity to the decoder. This can be called multiple times with partial entities.
   * If the entity is incomplete, the decoder will return -1.
   *
   * Mirrors the implementation of `getDecoder`, but with the ability to stop decoding if the
   * entity is incomplete, and resume when the next string is written.
   *
   * @param string The string containing the entity (or a continuation of the entity).
   * @param offset The offset at which the entity begins. Should be 0 if this is not the first call.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  write(t, u) {
    switch (this.state) {
      case oe.EntityStart:
        return t.charCodeAt(u) === ie.NUM ? (this.state = oe.NumericStart, this.consumed += 1, this.stateNumericStart(t, u + 1)) : (this.state = oe.NamedEntity, this.stateNamedEntity(t, u));
      case oe.NumericStart:
        return this.stateNumericStart(t, u);
      case oe.NumericDecimal:
        return this.stateNumericDecimal(t, u);
      case oe.NumericHex:
        return this.stateNumericHex(t, u);
      case oe.NamedEntity:
        return this.stateNamedEntity(t, u);
    }
  }
  /**
   * Switches between the numeric decimal and hexadecimal states.
   *
   * Equivalent to the `Numeric character reference state` in the HTML spec.
   *
   * @param str The string containing the entity (or a continuation of the entity).
   * @param offset The current offset.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  stateNumericStart(t, u) {
    return u >= t.length ? -1 : (t.charCodeAt(u) | ps) === ie.LOWER_X ? (this.state = oe.NumericHex, this.consumed += 1, this.stateNumericHex(t, u + 1)) : (this.state = oe.NumericDecimal, this.stateNumericDecimal(t, u));
  }
  addToNumericResult(t, u, r, n) {
    if (u !== r) {
      const o = r - u;
      this.result = this.result * Math.pow(n, o) + parseInt(t.substr(u, o), n), this.consumed += o;
    }
  }
  /**
   * Parses a hexadecimal numeric entity.
   *
   * Equivalent to the `Hexademical character reference state` in the HTML spec.
   *
   * @param str The string containing the entity (or a continuation of the entity).
   * @param offset The current offset.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  stateNumericHex(t, u) {
    const r = u;
    for (; u < t.length; ) {
      const n = t.charCodeAt(u);
      if (Ar(n) || bs(n))
        u += 1;
      else
        return this.addToNumericResult(t, r, u, 16), this.emitNumericEntity(n, 3);
    }
    return this.addToNumericResult(t, r, u, 16), -1;
  }
  /**
   * Parses a decimal numeric entity.
   *
   * Equivalent to the `Decimal character reference state` in the HTML spec.
   *
   * @param str The string containing the entity (or a continuation of the entity).
   * @param offset The current offset.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  stateNumericDecimal(t, u) {
    const r = u;
    for (; u < t.length; ) {
      const n = t.charCodeAt(u);
      if (Ar(n))
        u += 1;
      else
        return this.addToNumericResult(t, r, u, 10), this.emitNumericEntity(n, 2);
    }
    return this.addToNumericResult(t, r, u, 10), -1;
  }
  /**
   * Validate and emit a numeric entity.
   *
   * Implements the logic from the `Hexademical character reference start
   * state` and `Numeric character reference end state` in the HTML spec.
   *
   * @param lastCp The last code point of the entity. Used to see if the
   *               entity was terminated with a semicolon.
   * @param expectedLength The minimum number of characters that should be
   *                       consumed. Used to validate that at least one digit
   *                       was consumed.
   * @returns The number of characters that were consumed.
   */
  emitNumericEntity(t, u) {
    var r;
    if (this.consumed <= u)
      return (r = this.errors) === null || r === void 0 || r.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
    if (t === ie.SEMI)
      this.consumed += 1;
    else if (this.decodeMode === st.Strict)
      return 0;
    return this.emitCodePoint(hs(this.result), this.consumed), this.errors && (t !== ie.SEMI && this.errors.missingSemicolonAfterCharacterReference(), this.errors.validateNumericCharacterReference(this.result)), this.consumed;
  }
  /**
   * Parses a named entity.
   *
   * Equivalent to the `Named character reference state` in the HTML spec.
   *
   * @param str The string containing the entity (or a continuation of the entity).
   * @param offset The current offset.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  stateNamedEntity(t, u) {
    const { decodeTree: r } = this;
    let n = r[this.treeIndex], o = (n & lt.VALUE_LENGTH) >> 14;
    for (; u < t.length; u++, this.excess++) {
      const i = t.charCodeAt(u);
      if (this.treeIndex = gs(r, n, this.treeIndex + Math.max(1, o), i), this.treeIndex < 0)
        return this.result === 0 || // If we are parsing an attribute
        this.decodeMode === st.Attribute && // We shouldn't have consumed any characters after the entity,
        (o === 0 || // And there should be no invalid characters.
        _s(i)) ? 0 : this.emitNotTerminatedNamedEntity();
      if (n = r[this.treeIndex], o = (n & lt.VALUE_LENGTH) >> 14, o !== 0) {
        if (i === ie.SEMI)
          return this.emitNamedEntityData(this.treeIndex, o, this.consumed + this.excess);
        this.decodeMode !== st.Strict && (this.result = this.treeIndex, this.consumed += this.excess, this.excess = 0);
      }
    }
    return -1;
  }
  /**
   * Emit a named entity that was not terminated with a semicolon.
   *
   * @returns The number of characters consumed.
   */
  emitNotTerminatedNamedEntity() {
    var t;
    const { result: u, decodeTree: r } = this, n = (r[u] & lt.VALUE_LENGTH) >> 14;
    return this.emitNamedEntityData(u, n, this.consumed), (t = this.errors) === null || t === void 0 || t.missingSemicolonAfterCharacterReference(), this.consumed;
  }
  /**
   * Emit a named entity.
   *
   * @param result The index of the entity in the decode tree.
   * @param valueLength The number of bytes in the entity.
   * @param consumed The number of characters consumed.
   *
   * @returns The number of characters consumed.
   */
  emitNamedEntityData(t, u, r) {
    const { decodeTree: n } = this;
    return this.emitCodePoint(u === 1 ? n[t] & ~lt.VALUE_LENGTH : n[t + 1], r), u === 3 && this.emitCodePoint(n[t + 2], r), r;
  }
  /**
   * Signal to the parser that the end of the input was reached.
   *
   * Remaining data will be emitted and relevant errors will be produced.
   *
   * @returns The number of characters consumed.
   */
  end() {
    var t;
    switch (this.state) {
      case oe.NamedEntity:
        return this.result !== 0 && (this.decodeMode !== st.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
      case oe.NumericDecimal:
        return this.emitNumericEntity(0, 2);
      case oe.NumericHex:
        return this.emitNumericEntity(0, 3);
      case oe.NumericStart:
        return (t = this.errors) === null || t === void 0 || t.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
      case oe.EntityStart:
        return 0;
    }
  }
}
function l0(e) {
  let t = "";
  const u = new xs(e, (r) => t += ds(r));
  return function(n, o) {
    let i = 0, c = 0;
    for (; (c = n.indexOf("&", c)) >= 0; ) {
      t += n.slice(i, c), u.startEntity(o);
      const a = u.write(
        n,
        // Skip the "&"
        c + 1
      );
      if (a < 0) {
        i = c + u.end();
        break;
      }
      i = c + a, c = a === 0 ? i + 1 : i;
    }
    const s = t + n.slice(i);
    return t = "", s;
  };
}
function gs(e, t, u, r) {
  const n = (t & lt.BRANCH_LENGTH) >> 7, o = t & lt.JUMP_TABLE;
  if (n === 0)
    return o !== 0 && r === o ? u : -1;
  if (o) {
    const s = r - o;
    return s < 0 || s >= n ? -1 : e[u + s] - 1;
  }
  let i = u, c = i + n - 1;
  for (; i <= c; ) {
    const s = i + c >>> 1, a = e[s];
    if (a < r)
      i = s + 1;
    else if (a > r)
      c = s - 1;
    else
      return e[s + n];
  }
  return -1;
}
const ks = l0(as);
l0(ls);
function f0(e, t = st.Legacy) {
  return ks(e, t);
}
function ws(e) {
  return Object.prototype.toString.call(e);
}
function Qr(e) {
  return ws(e) === "[object String]";
}
const ys = Object.prototype.hasOwnProperty;
function vs(e, t) {
  return ys.call(e, t);
}
function Zu(e) {
  return Array.prototype.slice.call(arguments, 1).forEach(function(u) {
    if (u) {
      if (typeof u != "object")
        throw new TypeError(u + "must be object");
      Object.keys(u).forEach(function(r) {
        e[r] = u[r];
      });
    }
  }), e;
}
function d0(e, t, u) {
  return [].concat(e.slice(0, t), u, e.slice(t + 1));
}
function en(e) {
  return !(e >= 55296 && e <= 57343 || e >= 64976 && e <= 65007 || (e & 65535) === 65535 || (e & 65535) === 65534 || e >= 0 && e <= 8 || e === 11 || e >= 14 && e <= 31 || e >= 127 && e <= 159 || e > 1114111);
}
function Mu(e) {
  if (e > 65535) {
    e -= 65536;
    const t = 55296 + (e >> 10), u = 56320 + (e & 1023);
    return String.fromCharCode(t, u);
  }
  return String.fromCharCode(e);
}
const h0 = /\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g, Cs = /&([a-z#][a-z0-9]{1,31});/gi, Es = new RegExp(h0.source + "|" + Cs.source, "gi"), As = /^#((?:x[a-f0-9]{1,8}|[0-9]{1,8}))$/i;
function Ds(e, t) {
  if (t.charCodeAt(0) === 35 && As.test(t)) {
    const r = t[1].toLowerCase() === "x" ? parseInt(t.slice(2), 16) : parseInt(t.slice(1), 10);
    return en(r) ? Mu(r) : e;
  }
  const u = f0(e);
  return u !== e ? u : e;
}
function Ss(e) {
  return e.indexOf("\\") < 0 ? e : e.replace(h0, "$1");
}
function uu(e) {
  return e.indexOf("\\") < 0 && e.indexOf("&") < 0 ? e : e.replace(Es, function(t, u, r) {
    return u || Ds(t, r);
  });
}
const Fs = /[&<>"]/, Ts = /[&<>"]/g, Rs = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;"
};
function Is(e) {
  return Rs[e];
}
function bt(e) {
  return Fs.test(e) ? e.replace(Ts, Is) : e;
}
const Ms = /[.?*+^$[\]\\(){}|-]/g;
function zs(e) {
  return e.replace(Ms, "\\$&");
}
function X(e) {
  switch (e) {
    case 9:
    case 32:
      return !0;
  }
  return !1;
}
function ru(e) {
  if (e >= 8192 && e <= 8202)
    return !0;
  switch (e) {
    case 9:
    case 10:
    case 11:
    case 12:
    case 13:
    case 32:
    case 160:
    case 5760:
    case 8239:
    case 8287:
    case 12288:
      return !0;
  }
  return !1;
}
function nu(e) {
  return Xr.test(e);
}
function ou(e) {
  switch (e) {
    case 33:
    case 34:
    case 35:
    case 36:
    case 37:
    case 38:
    case 39:
    case 40:
    case 41:
    case 42:
    case 43:
    case 44:
    case 45:
    case 46:
    case 47:
    case 58:
    case 59:
    case 60:
    case 61:
    case 62:
    case 63:
    case 64:
    case 91:
    case 92:
    case 93:
    case 94:
    case 95:
    case 96:
    case 123:
    case 124:
    case 125:
    case 126:
      return !0;
    default:
      return !1;
  }
}
function Wu(e) {
  return e = e.trim().replace(/\s+/g, " "), "ẞ".toLowerCase() === "Ṿ" && (e = e.replace(/ẞ/g, "ß")), e.toLowerCase().toUpperCase();
}
const Os = { mdurl: is, ucmicro: ss }, Ps = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arrayReplaceAt: d0,
  assign: Zu,
  escapeHtml: bt,
  escapeRE: zs,
  fromCodePoint: Mu,
  has: vs,
  isMdAsciiPunct: ou,
  isPunctChar: nu,
  isSpace: X,
  isString: Qr,
  isValidEntityCode: en,
  isWhiteSpace: ru,
  lib: Os,
  normalizeReference: Wu,
  unescapeAll: uu,
  unescapeMd: Ss
}, Symbol.toStringTag, { value: "Module" }));
function Ls(e, t, u) {
  let r, n, o, i;
  const c = e.posMax, s = e.pos;
  for (e.pos = t + 1, r = 1; e.pos < c; ) {
    if (o = e.src.charCodeAt(e.pos), o === 93 && (r--, r === 0)) {
      n = !0;
      break;
    }
    if (i = e.pos, e.md.inline.skipToken(e), o === 91) {
      if (i === e.pos - 1)
        r++;
      else if (u)
        return e.pos = s, -1;
    }
  }
  let a = -1;
  return n && (a = e.pos), e.pos = s, a;
}
function Ns(e, t, u) {
  let r, n = t;
  const o = {
    ok: !1,
    pos: 0,
    lines: 0,
    str: ""
  };
  if (e.charCodeAt(n) === 60) {
    for (n++; n < u; ) {
      if (r = e.charCodeAt(n), r === 10 || r === 60)
        return o;
      if (r === 62)
        return o.pos = n + 1, o.str = uu(e.slice(t + 1, n)), o.ok = !0, o;
      if (r === 92 && n + 1 < u) {
        n += 2;
        continue;
      }
      n++;
    }
    return o;
  }
  let i = 0;
  for (; n < u && (r = e.charCodeAt(n), !(r === 32 || r < 32 || r === 127)); ) {
    if (r === 92 && n + 1 < u) {
      if (e.charCodeAt(n + 1) === 32)
        break;
      n += 2;
      continue;
    }
    if (r === 40 && (i++, i > 32))
      return o;
    if (r === 41) {
      if (i === 0)
        break;
      i--;
    }
    n++;
  }
  return t === n || i !== 0 || (o.str = uu(e.slice(t, n)), o.pos = n, o.ok = !0), o;
}
function Bs(e, t, u) {
  let r, n, o = 0, i = t;
  const c = {
    ok: !1,
    pos: 0,
    lines: 0,
    str: ""
  };
  if (i >= u || (n = e.charCodeAt(i), n !== 34 && n !== 39 && n !== 40))
    return c;
  for (i++, n === 40 && (n = 41); i < u; ) {
    if (r = e.charCodeAt(i), r === n)
      return c.pos = i + 1, c.lines = o, c.str = uu(e.slice(t + 1, i)), c.ok = !0, c;
    if (r === 40 && n === 41)
      return c;
    r === 10 ? o++ : r === 92 && i + 1 < u && (i++, e.charCodeAt(i) === 10 && o++), i++;
  }
  return c;
}
const qs = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  parseLinkDestination: Ns,
  parseLinkLabel: Ls,
  parseLinkTitle: Bs
}, Symbol.toStringTag, { value: "Module" })), $e = {};
$e.code_inline = function(e, t, u, r, n) {
  const o = e[t];
  return "<code" + n.renderAttrs(o) + ">" + bt(o.content) + "</code>";
};
$e.code_block = function(e, t, u, r, n) {
  const o = e[t];
  return "<pre" + n.renderAttrs(o) + "><code>" + bt(e[t].content) + `</code></pre>
`;
};
$e.fence = function(e, t, u, r, n) {
  const o = e[t], i = o.info ? uu(o.info).trim() : "";
  let c = "", s = "";
  if (i) {
    const l = i.split(/(\s+)/g);
    c = l[0], s = l.slice(2).join("");
  }
  let a;
  if (u.highlight ? a = u.highlight(o.content, c, s) || bt(o.content) : a = bt(o.content), a.indexOf("<pre") === 0)
    return a + `
`;
  if (i) {
    const l = o.attrIndex("class"), d = o.attrs ? o.attrs.slice() : [];
    l < 0 ? d.push(["class", u.langPrefix + c]) : (d[l] = d[l].slice(), d[l][1] += " " + u.langPrefix + c);
    const m = {
      attrs: d
    };
    return `<pre><code${n.renderAttrs(m)}>${a}</code></pre>
`;
  }
  return `<pre><code${n.renderAttrs(o)}>${a}</code></pre>
`;
};
$e.image = function(e, t, u, r, n) {
  const o = e[t];
  return o.attrs[o.attrIndex("alt")][1] = n.renderInlineAsText(o.children, u, r), n.renderToken(e, t, u);
};
$e.hardbreak = function(e, t, u) {
  return u.xhtmlOut ? `<br />
` : `<br>
`;
};
$e.softbreak = function(e, t, u) {
  return u.breaks ? u.xhtmlOut ? `<br />
` : `<br>
` : `
`;
};
$e.text = function(e, t) {
  return bt(e[t].content);
};
$e.html_block = function(e, t) {
  return e[t].content;
};
$e.html_inline = function(e, t) {
  return e[t].content;
};
function Ht() {
  this.rules = Zu({}, $e);
}
Ht.prototype.renderAttrs = function(t) {
  let u, r, n;
  if (!t.attrs)
    return "";
  for (n = "", u = 0, r = t.attrs.length; u < r; u++)
    n += " " + bt(t.attrs[u][0]) + '="' + bt(t.attrs[u][1]) + '"';
  return n;
};
Ht.prototype.renderToken = function(t, u, r) {
  const n = t[u];
  let o = "";
  if (n.hidden)
    return "";
  n.block && n.nesting !== -1 && u && t[u - 1].hidden && (o += `
`), o += (n.nesting === -1 ? "</" : "<") + n.tag, o += this.renderAttrs(n), n.nesting === 0 && r.xhtmlOut && (o += " /");
  let i = !1;
  if (n.block && (i = !0, n.nesting === 1 && u + 1 < t.length)) {
    const c = t[u + 1];
    (c.type === "inline" || c.hidden || c.nesting === -1 && c.tag === n.tag) && (i = !1);
  }
  return o += i ? `>
` : ">", o;
};
Ht.prototype.renderInline = function(e, t, u) {
  let r = "";
  const n = this.rules;
  for (let o = 0, i = e.length; o < i; o++) {
    const c = e[o].type;
    typeof n[c] < "u" ? r += n[c](e, o, t, u, this) : r += this.renderToken(e, o, t);
  }
  return r;
};
Ht.prototype.renderInlineAsText = function(e, t, u) {
  let r = "";
  for (let n = 0, o = e.length; n < o; n++)
    switch (e[n].type) {
      case "text":
        r += e[n].content;
        break;
      case "image":
        r += this.renderInlineAsText(e[n].children, t, u);
        break;
      case "html_inline":
      case "html_block":
        r += e[n].content;
        break;
      case "softbreak":
      case "hardbreak":
        r += `
`;
        break;
    }
  return r;
};
Ht.prototype.render = function(e, t, u) {
  let r = "";
  const n = this.rules;
  for (let o = 0, i = e.length; o < i; o++) {
    const c = e[o].type;
    c === "inline" ? r += this.renderInline(e[o].children, t, u) : typeof n[c] < "u" ? r += n[c](e, o, t, u, this) : r += this.renderToken(e, o, t, u);
  }
  return r;
};
function ge() {
  this.__rules__ = [], this.__cache__ = null;
}
ge.prototype.__find__ = function(e) {
  for (let t = 0; t < this.__rules__.length; t++)
    if (this.__rules__[t].name === e)
      return t;
  return -1;
};
ge.prototype.__compile__ = function() {
  const e = this, t = [""];
  e.__rules__.forEach(function(u) {
    u.enabled && u.alt.forEach(function(r) {
      t.indexOf(r) < 0 && t.push(r);
    });
  }), e.__cache__ = {}, t.forEach(function(u) {
    e.__cache__[u] = [], e.__rules__.forEach(function(r) {
      r.enabled && (u && r.alt.indexOf(u) < 0 || e.__cache__[u].push(r.fn));
    });
  });
};
ge.prototype.at = function(e, t, u) {
  const r = this.__find__(e), n = u || {};
  if (r === -1)
    throw new Error("Parser rule not found: " + e);
  this.__rules__[r].fn = t, this.__rules__[r].alt = n.alt || [], this.__cache__ = null;
};
ge.prototype.before = function(e, t, u, r) {
  const n = this.__find__(e), o = r || {};
  if (n === -1)
    throw new Error("Parser rule not found: " + e);
  this.__rules__.splice(n, 0, {
    name: t,
    enabled: !0,
    fn: u,
    alt: o.alt || []
  }), this.__cache__ = null;
};
ge.prototype.after = function(e, t, u, r) {
  const n = this.__find__(e), o = r || {};
  if (n === -1)
    throw new Error("Parser rule not found: " + e);
  this.__rules__.splice(n + 1, 0, {
    name: t,
    enabled: !0,
    fn: u,
    alt: o.alt || []
  }), this.__cache__ = null;
};
ge.prototype.push = function(e, t, u) {
  const r = u || {};
  this.__rules__.push({
    name: e,
    enabled: !0,
    fn: t,
    alt: r.alt || []
  }), this.__cache__ = null;
};
ge.prototype.enable = function(e, t) {
  Array.isArray(e) || (e = [e]);
  const u = [];
  return e.forEach(function(r) {
    const n = this.__find__(r);
    if (n < 0) {
      if (t)
        return;
      throw new Error("Rules manager: invalid rule name " + r);
    }
    this.__rules__[n].enabled = !0, u.push(r);
  }, this), this.__cache__ = null, u;
};
ge.prototype.enableOnly = function(e, t) {
  Array.isArray(e) || (e = [e]), this.__rules__.forEach(function(u) {
    u.enabled = !1;
  }), this.enable(e, t);
};
ge.prototype.disable = function(e, t) {
  Array.isArray(e) || (e = [e]);
  const u = [];
  return e.forEach(function(r) {
    const n = this.__find__(r);
    if (n < 0) {
      if (t)
        return;
      throw new Error("Rules manager: invalid rule name " + r);
    }
    this.__rules__[n].enabled = !1, u.push(r);
  }, this), this.__cache__ = null, u;
};
ge.prototype.getRules = function(e) {
  return this.__cache__ === null && this.__compile__(), this.__cache__[e] || [];
};
function Pe(e, t, u) {
  this.type = e, this.tag = t, this.attrs = null, this.map = null, this.nesting = u, this.level = 0, this.children = null, this.content = "", this.markup = "", this.info = "", this.meta = null, this.block = !1, this.hidden = !1;
}
Pe.prototype.attrIndex = function(t) {
  if (!this.attrs)
    return -1;
  const u = this.attrs;
  for (let r = 0, n = u.length; r < n; r++)
    if (u[r][0] === t)
      return r;
  return -1;
};
Pe.prototype.attrPush = function(t) {
  this.attrs ? this.attrs.push(t) : this.attrs = [t];
};
Pe.prototype.attrSet = function(t, u) {
  const r = this.attrIndex(t), n = [t, u];
  r < 0 ? this.attrPush(n) : this.attrs[r] = n;
};
Pe.prototype.attrGet = function(t) {
  const u = this.attrIndex(t);
  let r = null;
  return u >= 0 && (r = this.attrs[u][1]), r;
};
Pe.prototype.attrJoin = function(t, u) {
  const r = this.attrIndex(t);
  r < 0 ? this.attrPush([t, u]) : this.attrs[r][1] = this.attrs[r][1] + " " + u;
};
function p0(e, t, u) {
  this.src = e, this.env = u, this.tokens = [], this.inlineMode = !1, this.md = t;
}
p0.prototype.Token = Pe;
const Hs = /\r\n?|\n/g, js = /\0/g;
function Us(e) {
  let t;
  t = e.src.replace(Hs, `
`), t = t.replace(js, "�"), e.src = t;
}
function Vs(e) {
  let t;
  e.inlineMode ? (t = new e.Token("inline", "", 0), t.content = e.src, t.map = [0, 1], t.children = [], e.tokens.push(t)) : e.md.block.parse(e.src, e.md, e.env, e.tokens);
}
function $s(e) {
  const t = e.tokens;
  for (let u = 0, r = t.length; u < r; u++) {
    const n = t[u];
    n.type === "inline" && e.md.inline.parse(n.content, e.md, e.env, n.children);
  }
}
function Zs(e) {
  return /^<a[>\s]/i.test(e);
}
function Ws(e) {
  return /^<\/a\s*>/i.test(e);
}
function Gs(e) {
  const t = e.tokens;
  if (e.md.options.linkify)
    for (let u = 0, r = t.length; u < r; u++) {
      if (t[u].type !== "inline" || !e.md.linkify.pretest(t[u].content))
        continue;
      let n = t[u].children, o = 0;
      for (let i = n.length - 1; i >= 0; i--) {
        const c = n[i];
        if (c.type === "link_close") {
          for (i--; n[i].level !== c.level && n[i].type !== "link_open"; )
            i--;
          continue;
        }
        if (c.type === "html_inline" && (Zs(c.content) && o > 0 && o--, Ws(c.content) && o++), !(o > 0) && c.type === "text" && e.md.linkify.test(c.content)) {
          const s = c.content;
          let a = e.md.linkify.match(s);
          const l = [];
          let d = c.level, m = 0;
          a.length > 0 && a[0].index === 0 && i > 0 && n[i - 1].type === "text_special" && (a = a.slice(1));
          for (let _ = 0; _ < a.length; _++) {
            const b = a[_].url, S = e.md.normalizeLink(b);
            if (!e.md.validateLink(S))
              continue;
            let O = a[_].text;
            a[_].schema ? a[_].schema === "mailto:" && !/^mailto:/i.test(O) ? O = e.md.normalizeLinkText("mailto:" + O).replace(/^mailto:/, "") : O = e.md.normalizeLinkText(O) : O = e.md.normalizeLinkText("http://" + O).replace(/^http:\/\//, "");
            const N = a[_].index;
            if (N > m) {
              const A = new e.Token("text", "", 0);
              A.content = s.slice(m, N), A.level = d, l.push(A);
            }
            const j = new e.Token("link_open", "a", 1);
            j.attrs = [["href", S]], j.level = d++, j.markup = "linkify", j.info = "auto", l.push(j);
            const C = new e.Token("text", "", 0);
            C.content = O, C.level = d, l.push(C);
            const R = new e.Token("link_close", "a", -1);
            R.level = --d, R.markup = "linkify", R.info = "auto", l.push(R), m = a[_].lastIndex;
          }
          if (m < s.length) {
            const _ = new e.Token("text", "", 0);
            _.content = s.slice(m), _.level = d, l.push(_);
          }
          t[u].children = n = d0(n, i, l);
        }
      }
    }
}
const b0 = /\+-|\.\.|\?\?\?\?|!!!!|,,|--/, Ks = /\((c|tm|r)\)/i, Ys = /\((c|tm|r)\)/ig, Js = {
  c: "©",
  r: "®",
  tm: "™"
};
function Xs(e, t) {
  return Js[t.toLowerCase()];
}
function Qs(e) {
  let t = 0;
  for (let u = e.length - 1; u >= 0; u--) {
    const r = e[u];
    r.type === "text" && !t && (r.content = r.content.replace(Ys, Xs)), r.type === "link_open" && r.info === "auto" && t--, r.type === "link_close" && r.info === "auto" && t++;
  }
}
function ea(e) {
  let t = 0;
  for (let u = e.length - 1; u >= 0; u--) {
    const r = e[u];
    r.type === "text" && !t && b0.test(r.content) && (r.content = r.content.replace(/\+-/g, "±").replace(/\.{2,}/g, "…").replace(/([?!])…/g, "$1..").replace(/([?!]){4,}/g, "$1$1$1").replace(/,{2,}/g, ",").replace(/(^|[^-])---(?=[^-]|$)/mg, "$1—").replace(/(^|\s)--(?=\s|$)/mg, "$1–").replace(/(^|[^-\s])--(?=[^-\s]|$)/mg, "$1–")), r.type === "link_open" && r.info === "auto" && t--, r.type === "link_close" && r.info === "auto" && t++;
  }
}
function ta(e) {
  let t;
  if (e.md.options.typographer)
    for (t = e.tokens.length - 1; t >= 0; t--)
      e.tokens[t].type === "inline" && (Ks.test(e.tokens[t].content) && Qs(e.tokens[t].children), b0.test(e.tokens[t].content) && ea(e.tokens[t].children));
}
const ua = /['"]/, Yn = /['"]/g, Jn = "’";
function ku(e, t, u) {
  return e.slice(0, t) + u + e.slice(t + 1);
}
function ra(e, t) {
  let u;
  const r = [];
  for (let n = 0; n < e.length; n++) {
    const o = e[n], i = e[n].level;
    for (u = r.length - 1; u >= 0 && !(r[u].level <= i); u--)
      ;
    if (r.length = u + 1, o.type !== "text")
      continue;
    let c = o.content, s = 0, a = c.length;
    e:
      for (; s < a; ) {
        Yn.lastIndex = s;
        const l = Yn.exec(c);
        if (!l)
          break;
        let d = !0, m = !0;
        s = l.index + 1;
        const _ = l[0] === "'";
        let b = 32;
        if (l.index - 1 >= 0)
          b = c.charCodeAt(l.index - 1);
        else
          for (u = n - 1; u >= 0 && !(e[u].type === "softbreak" || e[u].type === "hardbreak"); u--)
            if (e[u].content) {
              b = e[u].content.charCodeAt(e[u].content.length - 1);
              break;
            }
        let S = 32;
        if (s < a)
          S = c.charCodeAt(s);
        else
          for (u = n + 1; u < e.length && !(e[u].type === "softbreak" || e[u].type === "hardbreak"); u++)
            if (e[u].content) {
              S = e[u].content.charCodeAt(0);
              break;
            }
        const O = ou(b) || nu(String.fromCharCode(b)), N = ou(S) || nu(String.fromCharCode(S)), j = ru(b), C = ru(S);
        if (C ? d = !1 : N && (j || O || (d = !1)), j ? m = !1 : O && (C || N || (m = !1)), S === 34 && l[0] === '"' && b >= 48 && b <= 57 && (m = d = !1), d && m && (d = O, m = N), !d && !m) {
          _ && (o.content = ku(o.content, l.index, Jn));
          continue;
        }
        if (m)
          for (u = r.length - 1; u >= 0; u--) {
            let R = r[u];
            if (r[u].level < i)
              break;
            if (R.single === _ && r[u].level === i) {
              R = r[u];
              let A, I;
              _ ? (A = t.md.options.quotes[2], I = t.md.options.quotes[3]) : (A = t.md.options.quotes[0], I = t.md.options.quotes[1]), o.content = ku(o.content, l.index, I), e[R.token].content = ku(
                e[R.token].content,
                R.pos,
                A
              ), s += I.length - 1, R.token === n && (s += A.length - 1), c = o.content, a = c.length, r.length = u;
              continue e;
            }
          }
        d ? r.push({
          token: n,
          pos: l.index,
          single: _,
          level: i
        }) : m && _ && (o.content = ku(o.content, l.index, Jn));
      }
  }
}
function na(e) {
  if (e.md.options.typographer)
    for (let t = e.tokens.length - 1; t >= 0; t--)
      e.tokens[t].type !== "inline" || !ua.test(e.tokens[t].content) || ra(e.tokens[t].children, e);
}
function oa(e) {
  let t, u;
  const r = e.tokens, n = r.length;
  for (let o = 0; o < n; o++) {
    if (r[o].type !== "inline")
      continue;
    const i = r[o].children, c = i.length;
    for (t = 0; t < c; t++)
      i[t].type === "text_special" && (i[t].type = "text");
    for (t = u = 0; t < c; t++)
      i[t].type === "text" && t + 1 < c && i[t + 1].type === "text" ? i[t + 1].content = i[t].content + i[t + 1].content : (t !== u && (i[u] = i[t]), u++);
    t !== u && (i.length = u);
  }
}
const cr = [
  ["normalize", Us],
  ["block", Vs],
  ["inline", $s],
  ["linkify", Gs],
  ["replacements", ta],
  ["smartquotes", na],
  // `text_join` finds `text_special` tokens (for escape sequences)
  // and joins them with the rest of the text
  ["text_join", oa]
];
function tn() {
  this.ruler = new ge();
  for (let e = 0; e < cr.length; e++)
    this.ruler.push(cr[e][0], cr[e][1]);
}
tn.prototype.process = function(e) {
  const t = this.ruler.getRules("");
  for (let u = 0, r = t.length; u < r; u++)
    t[u](e);
};
tn.prototype.State = p0;
function Ze(e, t, u, r) {
  this.src = e, this.md = t, this.env = u, this.tokens = r, this.bMarks = [], this.eMarks = [], this.tShift = [], this.sCount = [], this.bsCount = [], this.blkIndent = 0, this.line = 0, this.lineMax = 0, this.tight = !1, this.ddIndent = -1, this.listIndent = -1, this.parentType = "root", this.level = 0;
  const n = this.src;
  for (let o = 0, i = 0, c = 0, s = 0, a = n.length, l = !1; i < a; i++) {
    const d = n.charCodeAt(i);
    if (!l)
      if (X(d)) {
        c++, d === 9 ? s += 4 - s % 4 : s++;
        continue;
      } else
        l = !0;
    (d === 10 || i === a - 1) && (d !== 10 && i++, this.bMarks.push(o), this.eMarks.push(i), this.tShift.push(c), this.sCount.push(s), this.bsCount.push(0), l = !1, c = 0, s = 0, o = i + 1);
  }
  this.bMarks.push(n.length), this.eMarks.push(n.length), this.tShift.push(0), this.sCount.push(0), this.bsCount.push(0), this.lineMax = this.bMarks.length - 1;
}
Ze.prototype.push = function(e, t, u) {
  const r = new Pe(e, t, u);
  return r.block = !0, u < 0 && this.level--, r.level = this.level, u > 0 && this.level++, this.tokens.push(r), r;
};
Ze.prototype.isEmpty = function(t) {
  return this.bMarks[t] + this.tShift[t] >= this.eMarks[t];
};
Ze.prototype.skipEmptyLines = function(t) {
  for (let u = this.lineMax; t < u && !(this.bMarks[t] + this.tShift[t] < this.eMarks[t]); t++)
    ;
  return t;
};
Ze.prototype.skipSpaces = function(t) {
  for (let u = this.src.length; t < u; t++) {
    const r = this.src.charCodeAt(t);
    if (!X(r))
      break;
  }
  return t;
};
Ze.prototype.skipSpacesBack = function(t, u) {
  if (t <= u)
    return t;
  for (; t > u; )
    if (!X(this.src.charCodeAt(--t)))
      return t + 1;
  return t;
};
Ze.prototype.skipChars = function(t, u) {
  for (let r = this.src.length; t < r && this.src.charCodeAt(t) === u; t++)
    ;
  return t;
};
Ze.prototype.skipCharsBack = function(t, u, r) {
  if (t <= r)
    return t;
  for (; t > r; )
    if (u !== this.src.charCodeAt(--t))
      return t + 1;
  return t;
};
Ze.prototype.getLines = function(t, u, r, n) {
  if (t >= u)
    return "";
  const o = new Array(u - t);
  for (let i = 0, c = t; c < u; c++, i++) {
    let s = 0;
    const a = this.bMarks[c];
    let l = a, d;
    for (c + 1 < u || n ? d = this.eMarks[c] + 1 : d = this.eMarks[c]; l < d && s < r; ) {
      const m = this.src.charCodeAt(l);
      if (X(m))
        m === 9 ? s += 4 - (s + this.bsCount[c]) % 4 : s++;
      else if (l - a < this.tShift[c])
        s++;
      else
        break;
      l++;
    }
    s > r ? o[i] = new Array(s - r + 1).join(" ") + this.src.slice(l, d) : o[i] = this.src.slice(l, d);
  }
  return o.join("");
};
Ze.prototype.Token = Pe;
function sr(e, t) {
  const u = e.bMarks[t] + e.tShift[t], r = e.eMarks[t];
  return e.src.slice(u, r);
}
function Xn(e) {
  const t = [], u = e.length;
  let r = 0, n = e.charCodeAt(r), o = !1, i = 0, c = "";
  for (; r < u; )
    n === 124 && (o ? (c += e.substring(i, r - 1), i = r) : (t.push(c + e.substring(i, r)), c = "", i = r + 1)), o = n === 92, r++, n = e.charCodeAt(r);
  return t.push(c + e.substring(i)), t;
}
function ia(e, t, u, r) {
  if (t + 2 > u)
    return !1;
  let n = t + 1;
  if (e.sCount[n] < e.blkIndent || e.sCount[n] - e.blkIndent >= 4)
    return !1;
  let o = e.bMarks[n] + e.tShift[n];
  if (o >= e.eMarks[n])
    return !1;
  const i = e.src.charCodeAt(o++);
  if (i !== 124 && i !== 45 && i !== 58 || o >= e.eMarks[n])
    return !1;
  const c = e.src.charCodeAt(o++);
  if (c !== 124 && c !== 45 && c !== 58 && !X(c) || i === 45 && X(c))
    return !1;
  for (; o < e.eMarks[n]; ) {
    const C = e.src.charCodeAt(o);
    if (C !== 124 && C !== 45 && C !== 58 && !X(C))
      return !1;
    o++;
  }
  let s = sr(e, t + 1), a = s.split("|");
  const l = [];
  for (let C = 0; C < a.length; C++) {
    const R = a[C].trim();
    if (!R) {
      if (C === 0 || C === a.length - 1)
        continue;
      return !1;
    }
    if (!/^:?-+:?$/.test(R))
      return !1;
    R.charCodeAt(R.length - 1) === 58 ? l.push(R.charCodeAt(0) === 58 ? "center" : "right") : R.charCodeAt(0) === 58 ? l.push("left") : l.push("");
  }
  if (s = sr(e, t).trim(), s.indexOf("|") === -1 || e.sCount[t] - e.blkIndent >= 4)
    return !1;
  a = Xn(s), a.length && a[0] === "" && a.shift(), a.length && a[a.length - 1] === "" && a.pop();
  const d = a.length;
  if (d === 0 || d !== l.length)
    return !1;
  if (r)
    return !0;
  const m = e.parentType;
  e.parentType = "table";
  const _ = e.md.block.ruler.getRules("blockquote"), b = e.push("table_open", "table", 1), S = [t, 0];
  b.map = S;
  const O = e.push("thead_open", "thead", 1);
  O.map = [t, t + 1];
  const N = e.push("tr_open", "tr", 1);
  N.map = [t, t + 1];
  for (let C = 0; C < a.length; C++) {
    const R = e.push("th_open", "th", 1);
    l[C] && (R.attrs = [["style", "text-align:" + l[C]]]);
    const A = e.push("inline", "", 0);
    A.content = a[C].trim(), A.children = [], e.push("th_close", "th", -1);
  }
  e.push("tr_close", "tr", -1), e.push("thead_close", "thead", -1);
  let j;
  for (n = t + 2; n < u && !(e.sCount[n] < e.blkIndent); n++) {
    let C = !1;
    for (let A = 0, I = _.length; A < I; A++)
      if (_[A](e, n, u, !0)) {
        C = !0;
        break;
      }
    if (C || (s = sr(e, n).trim(), !s) || e.sCount[n] - e.blkIndent >= 4)
      break;
    if (a = Xn(s), a.length && a[0] === "" && a.shift(), a.length && a[a.length - 1] === "" && a.pop(), n === t + 2) {
      const A = e.push("tbody_open", "tbody", 1);
      A.map = j = [t + 2, 0];
    }
    const R = e.push("tr_open", "tr", 1);
    R.map = [n, n + 1];
    for (let A = 0; A < d; A++) {
      const I = e.push("td_open", "td", 1);
      l[A] && (I.attrs = [["style", "text-align:" + l[A]]]);
      const K = e.push("inline", "", 0);
      K.content = a[A] ? a[A].trim() : "", K.children = [], e.push("td_close", "td", -1);
    }
    e.push("tr_close", "tr", -1);
  }
  return j && (e.push("tbody_close", "tbody", -1), j[1] = n), e.push("table_close", "table", -1), S[1] = n, e.parentType = m, e.line = n, !0;
}
function ca(e, t, u) {
  if (e.sCount[t] - e.blkIndent < 4)
    return !1;
  let r = t + 1, n = r;
  for (; r < u; ) {
    if (e.isEmpty(r)) {
      r++;
      continue;
    }
    if (e.sCount[r] - e.blkIndent >= 4) {
      r++, n = r;
      continue;
    }
    break;
  }
  e.line = n;
  const o = e.push("code_block", "code", 0);
  return o.content = e.getLines(t, n, 4 + e.blkIndent, !1) + `
`, o.map = [t, e.line], !0;
}
function sa(e, t, u, r) {
  let n = e.bMarks[t] + e.tShift[t], o = e.eMarks[t];
  if (e.sCount[t] - e.blkIndent >= 4 || n + 3 > o)
    return !1;
  const i = e.src.charCodeAt(n);
  if (i !== 126 && i !== 96)
    return !1;
  let c = n;
  n = e.skipChars(n, i);
  let s = n - c;
  if (s < 3)
    return !1;
  const a = e.src.slice(c, n), l = e.src.slice(n, o);
  if (i === 96 && l.indexOf(String.fromCharCode(i)) >= 0)
    return !1;
  if (r)
    return !0;
  let d = t, m = !1;
  for (; d++, !(d >= u || (n = c = e.bMarks[d] + e.tShift[d], o = e.eMarks[d], n < o && e.sCount[d] < e.blkIndent)); )
    if (e.src.charCodeAt(n) === i && !(e.sCount[d] - e.blkIndent >= 4) && (n = e.skipChars(n, i), !(n - c < s) && (n = e.skipSpaces(n), !(n < o)))) {
      m = !0;
      break;
    }
  s = e.sCount[t], e.line = d + (m ? 1 : 0);
  const _ = e.push("fence", "code", 0);
  return _.info = l, _.content = e.getLines(t + 1, d, s, !0), _.markup = a, _.map = [t, e.line], !0;
}
function aa(e, t, u, r) {
  let n = e.bMarks[t] + e.tShift[t], o = e.eMarks[t];
  const i = e.lineMax;
  if (e.sCount[t] - e.blkIndent >= 4 || e.src.charCodeAt(n) !== 62)
    return !1;
  if (r)
    return !0;
  const c = [], s = [], a = [], l = [], d = e.md.block.ruler.getRules("blockquote"), m = e.parentType;
  e.parentType = "blockquote";
  let _ = !1, b;
  for (b = t; b < u; b++) {
    const C = e.sCount[b] < e.blkIndent;
    if (n = e.bMarks[b] + e.tShift[b], o = e.eMarks[b], n >= o)
      break;
    if (e.src.charCodeAt(n++) === 62 && !C) {
      let A = e.sCount[b] + 1, I, K;
      e.src.charCodeAt(n) === 32 ? (n++, A++, K = !1, I = !0) : e.src.charCodeAt(n) === 9 ? (I = !0, (e.bsCount[b] + A) % 4 === 3 ? (n++, A++, K = !1) : K = !0) : I = !1;
      let ue = A;
      for (c.push(e.bMarks[b]), e.bMarks[b] = n; n < o; ) {
        const Ce = e.src.charCodeAt(n);
        if (X(Ce))
          Ce === 9 ? ue += 4 - (ue + e.bsCount[b] + (K ? 1 : 0)) % 4 : ue++;
        else
          break;
        n++;
      }
      _ = n >= o, s.push(e.bsCount[b]), e.bsCount[b] = e.sCount[b] + 1 + (I ? 1 : 0), a.push(e.sCount[b]), e.sCount[b] = ue - A, l.push(e.tShift[b]), e.tShift[b] = n - e.bMarks[b];
      continue;
    }
    if (_)
      break;
    let R = !1;
    for (let A = 0, I = d.length; A < I; A++)
      if (d[A](e, b, u, !0)) {
        R = !0;
        break;
      }
    if (R) {
      e.lineMax = b, e.blkIndent !== 0 && (c.push(e.bMarks[b]), s.push(e.bsCount[b]), l.push(e.tShift[b]), a.push(e.sCount[b]), e.sCount[b] -= e.blkIndent);
      break;
    }
    c.push(e.bMarks[b]), s.push(e.bsCount[b]), l.push(e.tShift[b]), a.push(e.sCount[b]), e.sCount[b] = -1;
  }
  const S = e.blkIndent;
  e.blkIndent = 0;
  const O = e.push("blockquote_open", "blockquote", 1);
  O.markup = ">";
  const N = [t, 0];
  O.map = N, e.md.block.tokenize(e, t, b);
  const j = e.push("blockquote_close", "blockquote", -1);
  j.markup = ">", e.lineMax = i, e.parentType = m, N[1] = e.line;
  for (let C = 0; C < l.length; C++)
    e.bMarks[C + t] = c[C], e.tShift[C + t] = l[C], e.sCount[C + t] = a[C], e.bsCount[C + t] = s[C];
  return e.blkIndent = S, !0;
}
function la(e, t, u, r) {
  const n = e.eMarks[t];
  if (e.sCount[t] - e.blkIndent >= 4)
    return !1;
  let o = e.bMarks[t] + e.tShift[t];
  const i = e.src.charCodeAt(o++);
  if (i !== 42 && i !== 45 && i !== 95)
    return !1;
  let c = 1;
  for (; o < n; ) {
    const a = e.src.charCodeAt(o++);
    if (a !== i && !X(a))
      return !1;
    a === i && c++;
  }
  if (c < 3)
    return !1;
  if (r)
    return !0;
  e.line = t + 1;
  const s = e.push("hr", "hr", 0);
  return s.map = [t, e.line], s.markup = Array(c + 1).join(String.fromCharCode(i)), !0;
}
function Qn(e, t) {
  const u = e.eMarks[t];
  let r = e.bMarks[t] + e.tShift[t];
  const n = e.src.charCodeAt(r++);
  if (n !== 42 && n !== 45 && n !== 43)
    return -1;
  if (r < u) {
    const o = e.src.charCodeAt(r);
    if (!X(o))
      return -1;
  }
  return r;
}
function eo(e, t) {
  const u = e.bMarks[t] + e.tShift[t], r = e.eMarks[t];
  let n = u;
  if (n + 1 >= r)
    return -1;
  let o = e.src.charCodeAt(n++);
  if (o < 48 || o > 57)
    return -1;
  for (; ; ) {
    if (n >= r)
      return -1;
    if (o = e.src.charCodeAt(n++), o >= 48 && o <= 57) {
      if (n - u >= 10)
        return -1;
      continue;
    }
    if (o === 41 || o === 46)
      break;
    return -1;
  }
  return n < r && (o = e.src.charCodeAt(n), !X(o)) ? -1 : n;
}
function fa(e, t) {
  const u = e.level + 2;
  for (let r = t + 2, n = e.tokens.length - 2; r < n; r++)
    e.tokens[r].level === u && e.tokens[r].type === "paragraph_open" && (e.tokens[r + 2].hidden = !0, e.tokens[r].hidden = !0, r += 2);
}
function da(e, t, u, r) {
  let n, o, i, c, s = t, a = !0;
  if (e.sCount[s] - e.blkIndent >= 4 || e.listIndent >= 0 && e.sCount[s] - e.listIndent >= 4 && e.sCount[s] < e.blkIndent)
    return !1;
  let l = !1;
  r && e.parentType === "paragraph" && e.sCount[s] >= e.blkIndent && (l = !0);
  let d, m, _;
  if ((_ = eo(e, s)) >= 0) {
    if (d = !0, i = e.bMarks[s] + e.tShift[s], m = Number(e.src.slice(i, _ - 1)), l && m !== 1)
      return !1;
  } else if ((_ = Qn(e, s)) >= 0)
    d = !1;
  else
    return !1;
  if (l && e.skipSpaces(_) >= e.eMarks[s])
    return !1;
  if (r)
    return !0;
  const b = e.src.charCodeAt(_ - 1), S = e.tokens.length;
  d ? (c = e.push("ordered_list_open", "ol", 1), m !== 1 && (c.attrs = [["start", m]])) : c = e.push("bullet_list_open", "ul", 1);
  const O = [s, 0];
  c.map = O, c.markup = String.fromCharCode(b);
  let N = !1;
  const j = e.md.block.ruler.getRules("list"), C = e.parentType;
  for (e.parentType = "list"; s < u; ) {
    o = _, n = e.eMarks[s];
    const R = e.sCount[s] + _ - (e.bMarks[s] + e.tShift[s]);
    let A = R;
    for (; o < n; ) {
      const Ae = e.src.charCodeAt(o);
      if (Ae === 9)
        A += 4 - (A + e.bsCount[s]) % 4;
      else if (Ae === 32)
        A++;
      else
        break;
      o++;
    }
    const I = o;
    let K;
    I >= n ? K = 1 : K = A - R, K > 4 && (K = 1);
    const ue = R + K;
    c = e.push("list_item_open", "li", 1), c.markup = String.fromCharCode(b);
    const Ce = [s, 0];
    c.map = Ce, d && (c.info = e.src.slice(i, _ - 1));
    const Ee = e.tight, Le = e.tShift[s], We = e.sCount[s], Ge = e.listIndent;
    if (e.listIndent = e.blkIndent, e.blkIndent = ue, e.tight = !0, e.tShift[s] = I - e.bMarks[s], e.sCount[s] = A, I >= n && e.isEmpty(s + 1) ? e.line = Math.min(e.line + 2, u) : e.md.block.tokenize(e, s, u, !0), (!e.tight || N) && (a = !1), N = e.line - s > 1 && e.isEmpty(e.line - 1), e.blkIndent = e.listIndent, e.listIndent = Ge, e.tShift[s] = Le, e.sCount[s] = We, e.tight = Ee, c = e.push("list_item_close", "li", -1), c.markup = String.fromCharCode(b), s = e.line, Ce[1] = s, s >= u || e.sCount[s] < e.blkIndent || e.sCount[s] - e.blkIndent >= 4)
      break;
    let Ke = !1;
    for (let Ae = 0, re = j.length; Ae < re; Ae++)
      if (j[Ae](e, s, u, !0)) {
        Ke = !0;
        break;
      }
    if (Ke)
      break;
    if (d) {
      if (_ = eo(e, s), _ < 0)
        break;
      i = e.bMarks[s] + e.tShift[s];
    } else if (_ = Qn(e, s), _ < 0)
      break;
    if (b !== e.src.charCodeAt(_ - 1))
      break;
  }
  return d ? c = e.push("ordered_list_close", "ol", -1) : c = e.push("bullet_list_close", "ul", -1), c.markup = String.fromCharCode(b), O[1] = s, e.line = s, e.parentType = C, a && fa(e, S), !0;
}
function ha(e, t, u, r) {
  let n = 0, o = e.bMarks[t] + e.tShift[t], i = e.eMarks[t], c = t + 1;
  if (e.sCount[t] - e.blkIndent >= 4 || e.src.charCodeAt(o) !== 91)
    return !1;
  for (; ++o < i; )
    if (e.src.charCodeAt(o) === 93 && e.src.charCodeAt(o - 1) !== 92) {
      if (o + 1 === i || e.src.charCodeAt(o + 1) !== 58)
        return !1;
      break;
    }
  const s = e.lineMax, a = e.md.block.ruler.getRules("reference"), l = e.parentType;
  for (e.parentType = "reference"; c < s && !e.isEmpty(c); c++) {
    if (e.sCount[c] - e.blkIndent > 3 || e.sCount[c] < 0)
      continue;
    let A = !1;
    for (let I = 0, K = a.length; I < K; I++)
      if (a[I](e, c, s, !0)) {
        A = !0;
        break;
      }
    if (A)
      break;
  }
  const d = e.getLines(t, c, e.blkIndent, !1).trim();
  i = d.length;
  let m = -1;
  for (o = 1; o < i; o++) {
    const A = d.charCodeAt(o);
    if (A === 91)
      return !1;
    if (A === 93) {
      m = o;
      break;
    } else
      A === 10 ? n++ : A === 92 && (o++, o < i && d.charCodeAt(o) === 10 && n++);
  }
  if (m < 0 || d.charCodeAt(m + 1) !== 58)
    return !1;
  for (o = m + 2; o < i; o++) {
    const A = d.charCodeAt(o);
    if (A === 10)
      n++;
    else if (!X(A))
      break;
  }
  const _ = e.md.helpers.parseLinkDestination(d, o, i);
  if (!_.ok)
    return !1;
  const b = e.md.normalizeLink(_.str);
  if (!e.md.validateLink(b))
    return !1;
  o = _.pos, n += _.lines;
  const S = o, O = n, N = o;
  for (; o < i; o++) {
    const A = d.charCodeAt(o);
    if (A === 10)
      n++;
    else if (!X(A))
      break;
  }
  const j = e.md.helpers.parseLinkTitle(d, o, i);
  let C;
  for (o < i && N !== o && j.ok ? (C = j.str, o = j.pos, n += j.lines) : (C = "", o = S, n = O); o < i; ) {
    const A = d.charCodeAt(o);
    if (!X(A))
      break;
    o++;
  }
  if (o < i && d.charCodeAt(o) !== 10 && C)
    for (C = "", o = S, n = O; o < i; ) {
      const A = d.charCodeAt(o);
      if (!X(A))
        break;
      o++;
    }
  if (o < i && d.charCodeAt(o) !== 10)
    return !1;
  const R = Wu(d.slice(1, m));
  return R ? (r || (typeof e.env.references > "u" && (e.env.references = {}), typeof e.env.references[R] > "u" && (e.env.references[R] = { title: C, href: b }), e.parentType = l, e.line = t + n + 1), !0) : !1;
}
const pa = [
  "address",
  "article",
  "aside",
  "base",
  "basefont",
  "blockquote",
  "body",
  "caption",
  "center",
  "col",
  "colgroup",
  "dd",
  "details",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "fieldset",
  "figcaption",
  "figure",
  "footer",
  "form",
  "frame",
  "frameset",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hr",
  "html",
  "iframe",
  "legend",
  "li",
  "link",
  "main",
  "menu",
  "menuitem",
  "nav",
  "noframes",
  "ol",
  "optgroup",
  "option",
  "p",
  "param",
  "section",
  "source",
  "summary",
  "table",
  "tbody",
  "td",
  "tfoot",
  "th",
  "thead",
  "title",
  "tr",
  "track",
  "ul"
], ba = "[a-zA-Z_:][a-zA-Z0-9:._-]*", ma = "[^\"'=<>`\\x00-\\x20]+", _a = "'[^']*'", xa = '"[^"]*"', ga = "(?:" + ma + "|" + _a + "|" + xa + ")", ka = "(?:\\s+" + ba + "(?:\\s*=\\s*" + ga + ")?)", m0 = "<[A-Za-z][A-Za-z0-9\\-]*" + ka + "*\\s*\\/?>", _0 = "<\\/[A-Za-z][A-Za-z0-9\\-]*\\s*>", wa = "<!---->|<!--(?:-?[^>-])(?:-?[^-])*-->", ya = "<[?][\\s\\S]*?[?]>", va = "<![A-Z]+\\s+[^>]*>", Ca = "<!\\[CDATA\\[[\\s\\S]*?\\]\\]>", Ea = new RegExp("^(?:" + m0 + "|" + _0 + "|" + wa + "|" + ya + "|" + va + "|" + Ca + ")"), Aa = new RegExp("^(?:" + m0 + "|" + _0 + ")"), Tt = [
  [/^<(script|pre|style|textarea)(?=(\s|>|$))/i, /<\/(script|pre|style|textarea)>/i, !0],
  [/^<!--/, /-->/, !0],
  [/^<\?/, /\?>/, !0],
  [/^<![A-Z]/, />/, !0],
  [/^<!\[CDATA\[/, /\]\]>/, !0],
  [new RegExp("^</?(" + pa.join("|") + ")(?=(\\s|/?>|$))", "i"), /^$/, !0],
  [new RegExp(Aa.source + "\\s*$"), /^$/, !1]
];
function Da(e, t, u, r) {
  let n = e.bMarks[t] + e.tShift[t], o = e.eMarks[t];
  if (e.sCount[t] - e.blkIndent >= 4 || !e.md.options.html || e.src.charCodeAt(n) !== 60)
    return !1;
  let i = e.src.slice(n, o), c = 0;
  for (; c < Tt.length && !Tt[c][0].test(i); c++)
    ;
  if (c === Tt.length)
    return !1;
  if (r)
    return Tt[c][2];
  let s = t + 1;
  if (!Tt[c][1].test(i)) {
    for (; s < u && !(e.sCount[s] < e.blkIndent); s++)
      if (n = e.bMarks[s] + e.tShift[s], o = e.eMarks[s], i = e.src.slice(n, o), Tt[c][1].test(i)) {
        i.length !== 0 && s++;
        break;
      }
  }
  e.line = s;
  const a = e.push("html_block", "", 0);
  return a.map = [t, s], a.content = e.getLines(t, s, e.blkIndent, !0), !0;
}
function Sa(e, t, u, r) {
  let n = e.bMarks[t] + e.tShift[t], o = e.eMarks[t];
  if (e.sCount[t] - e.blkIndent >= 4)
    return !1;
  let i = e.src.charCodeAt(n);
  if (i !== 35 || n >= o)
    return !1;
  let c = 1;
  for (i = e.src.charCodeAt(++n); i === 35 && n < o && c <= 6; )
    c++, i = e.src.charCodeAt(++n);
  if (c > 6 || n < o && !X(i))
    return !1;
  if (r)
    return !0;
  o = e.skipSpacesBack(o, n);
  const s = e.skipCharsBack(o, 35, n);
  s > n && X(e.src.charCodeAt(s - 1)) && (o = s), e.line = t + 1;
  const a = e.push("heading_open", "h" + String(c), 1);
  a.markup = "########".slice(0, c), a.map = [t, e.line];
  const l = e.push("inline", "", 0);
  l.content = e.src.slice(n, o).trim(), l.map = [t, e.line], l.children = [];
  const d = e.push("heading_close", "h" + String(c), -1);
  return d.markup = "########".slice(0, c), !0;
}
function Fa(e, t, u) {
  const r = e.md.block.ruler.getRules("paragraph");
  if (e.sCount[t] - e.blkIndent >= 4)
    return !1;
  const n = e.parentType;
  e.parentType = "paragraph";
  let o = 0, i, c = t + 1;
  for (; c < u && !e.isEmpty(c); c++) {
    if (e.sCount[c] - e.blkIndent > 3)
      continue;
    if (e.sCount[c] >= e.blkIndent) {
      let _ = e.bMarks[c] + e.tShift[c];
      const b = e.eMarks[c];
      if (_ < b && (i = e.src.charCodeAt(_), (i === 45 || i === 61) && (_ = e.skipChars(_, i), _ = e.skipSpaces(_), _ >= b))) {
        o = i === 61 ? 1 : 2;
        break;
      }
    }
    if (e.sCount[c] < 0)
      continue;
    let m = !1;
    for (let _ = 0, b = r.length; _ < b; _++)
      if (r[_](e, c, u, !0)) {
        m = !0;
        break;
      }
    if (m)
      break;
  }
  if (!o)
    return !1;
  const s = e.getLines(t, c, e.blkIndent, !1).trim();
  e.line = c + 1;
  const a = e.push("heading_open", "h" + String(o), 1);
  a.markup = String.fromCharCode(i), a.map = [t, e.line];
  const l = e.push("inline", "", 0);
  l.content = s, l.map = [t, e.line - 1], l.children = [];
  const d = e.push("heading_close", "h" + String(o), -1);
  return d.markup = String.fromCharCode(i), e.parentType = n, !0;
}
function Ta(e, t, u) {
  const r = e.md.block.ruler.getRules("paragraph"), n = e.parentType;
  let o = t + 1;
  for (e.parentType = "paragraph"; o < u && !e.isEmpty(o); o++) {
    if (e.sCount[o] - e.blkIndent > 3 || e.sCount[o] < 0)
      continue;
    let a = !1;
    for (let l = 0, d = r.length; l < d; l++)
      if (r[l](e, o, u, !0)) {
        a = !0;
        break;
      }
    if (a)
      break;
  }
  const i = e.getLines(t, o, e.blkIndent, !1).trim();
  e.line = o;
  const c = e.push("paragraph_open", "p", 1);
  c.map = [t, e.line];
  const s = e.push("inline", "", 0);
  return s.content = i, s.map = [t, e.line], s.children = [], e.push("paragraph_close", "p", -1), e.parentType = n, !0;
}
const wu = [
  // First 2 params - rule name & source. Secondary array - list of rules,
  // which can be terminated by this one.
  ["table", ia, ["paragraph", "reference"]],
  ["code", ca],
  ["fence", sa, ["paragraph", "reference", "blockquote", "list"]],
  ["blockquote", aa, ["paragraph", "reference", "blockquote", "list"]],
  ["hr", la, ["paragraph", "reference", "blockquote", "list"]],
  ["list", da, ["paragraph", "reference", "blockquote"]],
  ["reference", ha],
  ["html_block", Da, ["paragraph", "reference", "blockquote"]],
  ["heading", Sa, ["paragraph", "reference", "blockquote"]],
  ["lheading", Fa],
  ["paragraph", Ta]
];
function Gu() {
  this.ruler = new ge();
  for (let e = 0; e < wu.length; e++)
    this.ruler.push(wu[e][0], wu[e][1], { alt: (wu[e][2] || []).slice() });
}
Gu.prototype.tokenize = function(e, t, u) {
  const r = this.ruler.getRules(""), n = r.length, o = e.md.options.maxNesting;
  let i = t, c = !1;
  for (; i < u && (e.line = i = e.skipEmptyLines(i), !(i >= u || e.sCount[i] < e.blkIndent)); ) {
    if (e.level >= o) {
      e.line = u;
      break;
    }
    const s = e.line;
    let a = !1;
    for (let l = 0; l < n; l++)
      if (a = r[l](e, i, u, !1), a) {
        if (s >= e.line)
          throw new Error("block rule didn't increment state.line");
        break;
      }
    if (!a)
      throw new Error("none of the block rules matched");
    e.tight = !c, e.isEmpty(e.line - 1) && (c = !0), i = e.line, i < u && e.isEmpty(i) && (c = !0, i++, e.line = i);
  }
};
Gu.prototype.parse = function(e, t, u, r) {
  if (!e)
    return;
  const n = new this.State(e, t, u, r);
  this.tokenize(n, n.line, n.lineMax);
};
Gu.prototype.State = Ze;
function au(e, t, u, r) {
  this.src = e, this.env = u, this.md = t, this.tokens = r, this.tokens_meta = Array(r.length), this.pos = 0, this.posMax = this.src.length, this.level = 0, this.pending = "", this.pendingLevel = 0, this.cache = {}, this.delimiters = [], this._prev_delimiters = [], this.backticks = {}, this.backticksScanned = !1, this.linkLevel = 0;
}
au.prototype.pushPending = function() {
  const e = new Pe("text", "", 0);
  return e.content = this.pending, e.level = this.pendingLevel, this.tokens.push(e), this.pending = "", e;
};
au.prototype.push = function(e, t, u) {
  this.pending && this.pushPending();
  const r = new Pe(e, t, u);
  let n = null;
  return u < 0 && (this.level--, this.delimiters = this._prev_delimiters.pop()), r.level = this.level, u > 0 && (this.level++, this._prev_delimiters.push(this.delimiters), this.delimiters = [], n = { delimiters: this.delimiters }), this.pendingLevel = this.level, this.tokens.push(r), this.tokens_meta.push(n), r;
};
au.prototype.scanDelims = function(e, t) {
  let u, r, n = !0, o = !0;
  const i = this.posMax, c = this.src.charCodeAt(e), s = e > 0 ? this.src.charCodeAt(e - 1) : 32;
  let a = e;
  for (; a < i && this.src.charCodeAt(a) === c; )
    a++;
  const l = a - e, d = a < i ? this.src.charCodeAt(a) : 32, m = ou(s) || nu(String.fromCharCode(s)), _ = ou(d) || nu(String.fromCharCode(d)), b = ru(s), S = ru(d);
  return S ? n = !1 : _ && (b || m || (n = !1)), b ? o = !1 : m && (S || _ || (o = !1)), t ? (u = n, r = o) : (u = n && (!o || m), r = o && (!n || _)), { can_open: u, can_close: r, length: l };
};
au.prototype.Token = Pe;
function Ra(e) {
  switch (e) {
    case 10:
    case 33:
    case 35:
    case 36:
    case 37:
    case 38:
    case 42:
    case 43:
    case 45:
    case 58:
    case 60:
    case 61:
    case 62:
    case 64:
    case 91:
    case 92:
    case 93:
    case 94:
    case 95:
    case 96:
    case 123:
    case 125:
    case 126:
      return !0;
    default:
      return !1;
  }
}
function Ia(e, t) {
  let u = e.pos;
  for (; u < e.posMax && !Ra(e.src.charCodeAt(u)); )
    u++;
  return u === e.pos ? !1 : (t || (e.pending += e.src.slice(e.pos, u)), e.pos = u, !0);
}
const Ma = /(?:^|[^a-z0-9.+-])([a-z][a-z0-9.+-]*)$/i;
function za(e, t) {
  if (!e.md.options.linkify || e.linkLevel > 0)
    return !1;
  const u = e.pos, r = e.posMax;
  if (u + 3 > r || e.src.charCodeAt(u) !== 58 || e.src.charCodeAt(u + 1) !== 47 || e.src.charCodeAt(u + 2) !== 47)
    return !1;
  const n = e.pending.match(Ma);
  if (!n)
    return !1;
  const o = n[1], i = e.md.linkify.matchAtStart(e.src.slice(u - o.length));
  if (!i)
    return !1;
  let c = i.url;
  if (c.length <= o.length)
    return !1;
  c = c.replace(/\*+$/, "");
  const s = e.md.normalizeLink(c);
  if (!e.md.validateLink(s))
    return !1;
  if (!t) {
    e.pending = e.pending.slice(0, -o.length);
    const a = e.push("link_open", "a", 1);
    a.attrs = [["href", s]], a.markup = "linkify", a.info = "auto";
    const l = e.push("text", "", 0);
    l.content = e.md.normalizeLinkText(c);
    const d = e.push("link_close", "a", -1);
    d.markup = "linkify", d.info = "auto";
  }
  return e.pos += c.length - o.length, !0;
}
function Oa(e, t) {
  let u = e.pos;
  if (e.src.charCodeAt(u) !== 10)
    return !1;
  const r = e.pending.length - 1, n = e.posMax;
  if (!t)
    if (r >= 0 && e.pending.charCodeAt(r) === 32)
      if (r >= 1 && e.pending.charCodeAt(r - 1) === 32) {
        let o = r - 1;
        for (; o >= 1 && e.pending.charCodeAt(o - 1) === 32; )
          o--;
        e.pending = e.pending.slice(0, o), e.push("hardbreak", "br", 0);
      } else
        e.pending = e.pending.slice(0, -1), e.push("softbreak", "br", 0);
    else
      e.push("softbreak", "br", 0);
  for (u++; u < n && X(e.src.charCodeAt(u)); )
    u++;
  return e.pos = u, !0;
}
const un = [];
for (let e = 0; e < 256; e++)
  un.push(0);
"\\!\"#$%&'()*+,./:;<=>?@[]^_`{|}~-".split("").forEach(function(e) {
  un[e.charCodeAt(0)] = 1;
});
function Pa(e, t) {
  let u = e.pos;
  const r = e.posMax;
  if (e.src.charCodeAt(u) !== 92 || (u++, u >= r))
    return !1;
  let n = e.src.charCodeAt(u);
  if (n === 10) {
    for (t || e.push("hardbreak", "br", 0), u++; u < r && (n = e.src.charCodeAt(u), !!X(n)); )
      u++;
    return e.pos = u, !0;
  }
  let o = e.src[u];
  if (n >= 55296 && n <= 56319 && u + 1 < r) {
    const c = e.src.charCodeAt(u + 1);
    c >= 56320 && c <= 57343 && (o += e.src[u + 1], u++);
  }
  const i = "\\" + o;
  if (!t) {
    const c = e.push("text_special", "", 0);
    n < 256 && un[n] !== 0 ? c.content = o : c.content = i, c.markup = i, c.info = "escape";
  }
  return e.pos = u + 1, !0;
}
function La(e, t) {
  let u = e.pos;
  if (e.src.charCodeAt(u) !== 96)
    return !1;
  const n = u;
  u++;
  const o = e.posMax;
  for (; u < o && e.src.charCodeAt(u) === 96; )
    u++;
  const i = e.src.slice(n, u), c = i.length;
  if (e.backticksScanned && (e.backticks[c] || 0) <= n)
    return t || (e.pending += i), e.pos += c, !0;
  let s = u, a;
  for (; (a = e.src.indexOf("`", s)) !== -1; ) {
    for (s = a + 1; s < o && e.src.charCodeAt(s) === 96; )
      s++;
    const l = s - a;
    if (l === c) {
      if (!t) {
        const d = e.push("code_inline", "code", 0);
        d.markup = i, d.content = e.src.slice(u, a).replace(/\n/g, " ").replace(/^ (.+) $/, "$1");
      }
      return e.pos = s, !0;
    }
    e.backticks[l] = a;
  }
  return e.backticksScanned = !0, t || (e.pending += i), e.pos += c, !0;
}
function Na(e, t) {
  const u = e.pos, r = e.src.charCodeAt(u);
  if (t || r !== 126)
    return !1;
  const n = e.scanDelims(e.pos, !0);
  let o = n.length;
  const i = String.fromCharCode(r);
  if (o < 2)
    return !1;
  let c;
  o % 2 && (c = e.push("text", "", 0), c.content = i, o--);
  for (let s = 0; s < o; s += 2)
    c = e.push("text", "", 0), c.content = i + i, e.delimiters.push({
      marker: r,
      length: 0,
      // disable "rule of 3" length checks meant for emphasis
      token: e.tokens.length - 1,
      end: -1,
      open: n.can_open,
      close: n.can_close
    });
  return e.pos += n.length, !0;
}
function to(e, t) {
  let u;
  const r = [], n = t.length;
  for (let o = 0; o < n; o++) {
    const i = t[o];
    if (i.marker !== 126 || i.end === -1)
      continue;
    const c = t[i.end];
    u = e.tokens[i.token], u.type = "s_open", u.tag = "s", u.nesting = 1, u.markup = "~~", u.content = "", u = e.tokens[c.token], u.type = "s_close", u.tag = "s", u.nesting = -1, u.markup = "~~", u.content = "", e.tokens[c.token - 1].type === "text" && e.tokens[c.token - 1].content === "~" && r.push(c.token - 1);
  }
  for (; r.length; ) {
    const o = r.pop();
    let i = o + 1;
    for (; i < e.tokens.length && e.tokens[i].type === "s_close"; )
      i++;
    i--, o !== i && (u = e.tokens[i], e.tokens[i] = e.tokens[o], e.tokens[o] = u);
  }
}
function Ba(e) {
  const t = e.tokens_meta, u = e.tokens_meta.length;
  to(e, e.delimiters);
  for (let r = 0; r < u; r++)
    t[r] && t[r].delimiters && to(e, t[r].delimiters);
}
const x0 = {
  tokenize: Na,
  postProcess: Ba
};
function qa(e, t) {
  const u = e.pos, r = e.src.charCodeAt(u);
  if (t || r !== 95 && r !== 42)
    return !1;
  const n = e.scanDelims(e.pos, r === 42);
  for (let o = 0; o < n.length; o++) {
    const i = e.push("text", "", 0);
    i.content = String.fromCharCode(r), e.delimiters.push({
      // Char code of the starting marker (number).
      //
      marker: r,
      // Total length of these series of delimiters.
      //
      length: n.length,
      // A position of the token this delimiter corresponds to.
      //
      token: e.tokens.length - 1,
      // If this delimiter is matched as a valid opener, `end` will be
      // equal to its position, otherwise it's `-1`.
      //
      end: -1,
      // Boolean flags that determine if this delimiter could open or close
      // an emphasis.
      //
      open: n.can_open,
      close: n.can_close
    });
  }
  return e.pos += n.length, !0;
}
function uo(e, t) {
  const u = t.length;
  for (let r = u - 1; r >= 0; r--) {
    const n = t[r];
    if (n.marker !== 95 && n.marker !== 42 || n.end === -1)
      continue;
    const o = t[n.end], i = r > 0 && t[r - 1].end === n.end + 1 && // check that first two markers match and adjacent
    t[r - 1].marker === n.marker && t[r - 1].token === n.token - 1 && // check that last two markers are adjacent (we can safely assume they match)
    t[n.end + 1].token === o.token + 1, c = String.fromCharCode(n.marker), s = e.tokens[n.token];
    s.type = i ? "strong_open" : "em_open", s.tag = i ? "strong" : "em", s.nesting = 1, s.markup = i ? c + c : c, s.content = "";
    const a = e.tokens[o.token];
    a.type = i ? "strong_close" : "em_close", a.tag = i ? "strong" : "em", a.nesting = -1, a.markup = i ? c + c : c, a.content = "", i && (e.tokens[t[r - 1].token].content = "", e.tokens[t[n.end + 1].token].content = "", r--);
  }
}
function Ha(e) {
  const t = e.tokens_meta, u = e.tokens_meta.length;
  uo(e, e.delimiters);
  for (let r = 0; r < u; r++)
    t[r] && t[r].delimiters && uo(e, t[r].delimiters);
}
const g0 = {
  tokenize: qa,
  postProcess: Ha
};
function ja(e, t) {
  let u, r, n, o, i = "", c = "", s = e.pos, a = !0;
  if (e.src.charCodeAt(e.pos) !== 91)
    return !1;
  const l = e.pos, d = e.posMax, m = e.pos + 1, _ = e.md.helpers.parseLinkLabel(e, e.pos, !0);
  if (_ < 0)
    return !1;
  let b = _ + 1;
  if (b < d && e.src.charCodeAt(b) === 40) {
    for (a = !1, b++; b < d && (u = e.src.charCodeAt(b), !(!X(u) && u !== 10)); b++)
      ;
    if (b >= d)
      return !1;
    if (s = b, n = e.md.helpers.parseLinkDestination(e.src, b, e.posMax), n.ok) {
      for (i = e.md.normalizeLink(n.str), e.md.validateLink(i) ? b = n.pos : i = "", s = b; b < d && (u = e.src.charCodeAt(b), !(!X(u) && u !== 10)); b++)
        ;
      if (n = e.md.helpers.parseLinkTitle(e.src, b, e.posMax), b < d && s !== b && n.ok)
        for (c = n.str, b = n.pos; b < d && (u = e.src.charCodeAt(b), !(!X(u) && u !== 10)); b++)
          ;
    }
    (b >= d || e.src.charCodeAt(b) !== 41) && (a = !0), b++;
  }
  if (a) {
    if (typeof e.env.references > "u")
      return !1;
    if (b < d && e.src.charCodeAt(b) === 91 ? (s = b + 1, b = e.md.helpers.parseLinkLabel(e, b), b >= 0 ? r = e.src.slice(s, b++) : b = _ + 1) : b = _ + 1, r || (r = e.src.slice(m, _)), o = e.env.references[Wu(r)], !o)
      return e.pos = l, !1;
    i = o.href, c = o.title;
  }
  if (!t) {
    e.pos = m, e.posMax = _;
    const S = e.push("link_open", "a", 1), O = [["href", i]];
    S.attrs = O, c && O.push(["title", c]), e.linkLevel++, e.md.inline.tokenize(e), e.linkLevel--, e.push("link_close", "a", -1);
  }
  return e.pos = b, e.posMax = d, !0;
}
function Ua(e, t) {
  let u, r, n, o, i, c, s, a, l = "";
  const d = e.pos, m = e.posMax;
  if (e.src.charCodeAt(e.pos) !== 33 || e.src.charCodeAt(e.pos + 1) !== 91)
    return !1;
  const _ = e.pos + 2, b = e.md.helpers.parseLinkLabel(e, e.pos + 1, !1);
  if (b < 0)
    return !1;
  if (o = b + 1, o < m && e.src.charCodeAt(o) === 40) {
    for (o++; o < m && (u = e.src.charCodeAt(o), !(!X(u) && u !== 10)); o++)
      ;
    if (o >= m)
      return !1;
    for (a = o, c = e.md.helpers.parseLinkDestination(e.src, o, e.posMax), c.ok && (l = e.md.normalizeLink(c.str), e.md.validateLink(l) ? o = c.pos : l = ""), a = o; o < m && (u = e.src.charCodeAt(o), !(!X(u) && u !== 10)); o++)
      ;
    if (c = e.md.helpers.parseLinkTitle(e.src, o, e.posMax), o < m && a !== o && c.ok)
      for (s = c.str, o = c.pos; o < m && (u = e.src.charCodeAt(o), !(!X(u) && u !== 10)); o++)
        ;
    else
      s = "";
    if (o >= m || e.src.charCodeAt(o) !== 41)
      return e.pos = d, !1;
    o++;
  } else {
    if (typeof e.env.references > "u")
      return !1;
    if (o < m && e.src.charCodeAt(o) === 91 ? (a = o + 1, o = e.md.helpers.parseLinkLabel(e, o), o >= 0 ? n = e.src.slice(a, o++) : o = b + 1) : o = b + 1, n || (n = e.src.slice(_, b)), i = e.env.references[Wu(n)], !i)
      return e.pos = d, !1;
    l = i.href, s = i.title;
  }
  if (!t) {
    r = e.src.slice(_, b);
    const S = [];
    e.md.inline.parse(
      r,
      e.md,
      e.env,
      S
    );
    const O = e.push("image", "img", 0), N = [["src", l], ["alt", ""]];
    O.attrs = N, O.children = S, O.content = r, s && N.push(["title", s]);
  }
  return e.pos = o, e.posMax = m, !0;
}
const Va = /^([a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)$/, $a = /^([a-zA-Z][a-zA-Z0-9+.-]{1,31}):([^<>\x00-\x20]*)$/;
function Za(e, t) {
  let u = e.pos;
  if (e.src.charCodeAt(u) !== 60)
    return !1;
  const r = e.pos, n = e.posMax;
  for (; ; ) {
    if (++u >= n)
      return !1;
    const i = e.src.charCodeAt(u);
    if (i === 60)
      return !1;
    if (i === 62)
      break;
  }
  const o = e.src.slice(r + 1, u);
  if ($a.test(o)) {
    const i = e.md.normalizeLink(o);
    if (!e.md.validateLink(i))
      return !1;
    if (!t) {
      const c = e.push("link_open", "a", 1);
      c.attrs = [["href", i]], c.markup = "autolink", c.info = "auto";
      const s = e.push("text", "", 0);
      s.content = e.md.normalizeLinkText(o);
      const a = e.push("link_close", "a", -1);
      a.markup = "autolink", a.info = "auto";
    }
    return e.pos += o.length + 2, !0;
  }
  if (Va.test(o)) {
    const i = e.md.normalizeLink("mailto:" + o);
    if (!e.md.validateLink(i))
      return !1;
    if (!t) {
      const c = e.push("link_open", "a", 1);
      c.attrs = [["href", i]], c.markup = "autolink", c.info = "auto";
      const s = e.push("text", "", 0);
      s.content = e.md.normalizeLinkText(o);
      const a = e.push("link_close", "a", -1);
      a.markup = "autolink", a.info = "auto";
    }
    return e.pos += o.length + 2, !0;
  }
  return !1;
}
function Wa(e) {
  return /^<a[>\s]/i.test(e);
}
function Ga(e) {
  return /^<\/a\s*>/i.test(e);
}
function Ka(e) {
  const t = e | 32;
  return t >= 97 && t <= 122;
}
function Ya(e, t) {
  if (!e.md.options.html)
    return !1;
  const u = e.posMax, r = e.pos;
  if (e.src.charCodeAt(r) !== 60 || r + 2 >= u)
    return !1;
  const n = e.src.charCodeAt(r + 1);
  if (n !== 33 && n !== 63 && n !== 47 && !Ka(n))
    return !1;
  const o = e.src.slice(r).match(Ea);
  if (!o)
    return !1;
  if (!t) {
    const i = e.push("html_inline", "", 0);
    i.content = o[0], Wa(i.content) && e.linkLevel++, Ga(i.content) && e.linkLevel--;
  }
  return e.pos += o[0].length, !0;
}
const Ja = /^&#((?:x[a-f0-9]{1,6}|[0-9]{1,7}));/i, Xa = /^&([a-z][a-z0-9]{1,31});/i;
function Qa(e, t) {
  const u = e.pos, r = e.posMax;
  if (e.src.charCodeAt(u) !== 38 || u + 1 >= r)
    return !1;
  if (e.src.charCodeAt(u + 1) === 35) {
    const o = e.src.slice(u).match(Ja);
    if (o) {
      if (!t) {
        const i = o[1][0].toLowerCase() === "x" ? parseInt(o[1].slice(1), 16) : parseInt(o[1], 10), c = e.push("text_special", "", 0);
        c.content = en(i) ? Mu(i) : Mu(65533), c.markup = o[0], c.info = "entity";
      }
      return e.pos += o[0].length, !0;
    }
  } else {
    const o = e.src.slice(u).match(Xa);
    if (o) {
      const i = f0(o[0]);
      if (i !== o[0]) {
        if (!t) {
          const c = e.push("text_special", "", 0);
          c.content = i, c.markup = o[0], c.info = "entity";
        }
        return e.pos += o[0].length, !0;
      }
    }
  }
  return !1;
}
function ro(e) {
  const t = {}, u = e.length;
  if (!u)
    return;
  let r = 0, n = -2;
  const o = [];
  for (let i = 0; i < u; i++) {
    const c = e[i];
    if (o.push(0), (e[r].marker !== c.marker || n !== c.token - 1) && (r = i), n = c.token, c.length = c.length || 0, !c.close)
      continue;
    t.hasOwnProperty(c.marker) || (t[c.marker] = [-1, -1, -1, -1, -1, -1]);
    const s = t[c.marker][(c.open ? 3 : 0) + c.length % 3];
    let a = r - o[r] - 1, l = a;
    for (; a > s; a -= o[a] + 1) {
      const d = e[a];
      if (d.marker === c.marker && d.open && d.end < 0) {
        let m = !1;
        if ((d.close || c.open) && (d.length + c.length) % 3 === 0 && (d.length % 3 !== 0 || c.length % 3 !== 0) && (m = !0), !m) {
          const _ = a > 0 && !e[a - 1].open ? o[a - 1] + 1 : 0;
          o[i] = i - a + _, o[a] = _, c.open = !1, d.end = i, d.close = !1, l = -1, n = -2;
          break;
        }
      }
    }
    l !== -1 && (t[c.marker][(c.open ? 3 : 0) + (c.length || 0) % 3] = l);
  }
}
function el(e) {
  const t = e.tokens_meta, u = e.tokens_meta.length;
  ro(e.delimiters);
  for (let r = 0; r < u; r++)
    t[r] && t[r].delimiters && ro(t[r].delimiters);
}
function tl(e) {
  let t, u, r = 0;
  const n = e.tokens, o = e.tokens.length;
  for (t = u = 0; t < o; t++)
    n[t].nesting < 0 && r--, n[t].level = r, n[t].nesting > 0 && r++, n[t].type === "text" && t + 1 < o && n[t + 1].type === "text" ? n[t + 1].content = n[t].content + n[t + 1].content : (t !== u && (n[u] = n[t]), u++);
  t !== u && (n.length = u);
}
const ar = [
  ["text", Ia],
  ["linkify", za],
  ["newline", Oa],
  ["escape", Pa],
  ["backticks", La],
  ["strikethrough", x0.tokenize],
  ["emphasis", g0.tokenize],
  ["link", ja],
  ["image", Ua],
  ["autolink", Za],
  ["html_inline", Ya],
  ["entity", Qa]
], lr = [
  ["balance_pairs", el],
  ["strikethrough", x0.postProcess],
  ["emphasis", g0.postProcess],
  // rules for pairs separate '**' into its own text tokens, which may be left unused,
  // rule below merges unused segments back with the rest of the text
  ["fragments_join", tl]
];
function lu() {
  this.ruler = new ge();
  for (let e = 0; e < ar.length; e++)
    this.ruler.push(ar[e][0], ar[e][1]);
  this.ruler2 = new ge();
  for (let e = 0; e < lr.length; e++)
    this.ruler2.push(lr[e][0], lr[e][1]);
}
lu.prototype.skipToken = function(e) {
  const t = e.pos, u = this.ruler.getRules(""), r = u.length, n = e.md.options.maxNesting, o = e.cache;
  if (typeof o[t] < "u") {
    e.pos = o[t];
    return;
  }
  let i = !1;
  if (e.level < n) {
    for (let c = 0; c < r; c++)
      if (e.level++, i = u[c](e, !0), e.level--, i) {
        if (t >= e.pos)
          throw new Error("inline rule didn't increment state.pos");
        break;
      }
  } else
    e.pos = e.posMax;
  i || e.pos++, o[t] = e.pos;
};
lu.prototype.tokenize = function(e) {
  const t = this.ruler.getRules(""), u = t.length, r = e.posMax, n = e.md.options.maxNesting;
  for (; e.pos < r; ) {
    const o = e.pos;
    let i = !1;
    if (e.level < n) {
      for (let c = 0; c < u; c++)
        if (i = t[c](e, !1), i) {
          if (o >= e.pos)
            throw new Error("inline rule didn't increment state.pos");
          break;
        }
    }
    if (i) {
      if (e.pos >= r)
        break;
      continue;
    }
    e.pending += e.src[e.pos++];
  }
  e.pending && e.pushPending();
};
lu.prototype.parse = function(e, t, u, r) {
  const n = new this.State(e, t, u, r);
  this.tokenize(n);
  const o = this.ruler2.getRules(""), i = o.length;
  for (let c = 0; c < i; c++)
    o[c](n);
};
lu.prototype.State = au;
function ul(e) {
  const t = {};
  e = e || {}, t.src_Any = c0.source, t.src_Cc = s0.source, t.src_Z = a0.source, t.src_P = Xr.source, t.src_ZPCc = [t.src_Z, t.src_P, t.src_Cc].join("|"), t.src_ZCc = [t.src_Z, t.src_Cc].join("|");
  const u = "[><｜]";
  return t.src_pseudo_letter = "(?:(?!" + u + "|" + t.src_ZPCc + ")" + t.src_Any + ")", t.src_ip4 = "(?:(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)", t.src_auth = "(?:(?:(?!" + t.src_ZCc + "|[@/\\[\\]()]).)+@)?", t.src_port = "(?::(?:6(?:[0-4]\\d{3}|5(?:[0-4]\\d{2}|5(?:[0-2]\\d|3[0-5])))|[1-5]?\\d{1,4}))?", t.src_host_terminator = "(?=$|" + u + "|" + t.src_ZPCc + ")(?!" + (e["---"] ? "-(?!--)|" : "-|") + "_|:\\d|\\.-|\\.(?!$|" + t.src_ZPCc + "))", t.src_path = "(?:[/?#](?:(?!" + t.src_ZCc + "|" + u + `|[()[\\]{}.,"'?!\\-;]).|\\[(?:(?!` + t.src_ZCc + "|\\]).)*\\]|\\((?:(?!" + t.src_ZCc + "|[)]).)*\\)|\\{(?:(?!" + t.src_ZCc + '|[}]).)*\\}|\\"(?:(?!' + t.src_ZCc + `|["]).)+\\"|\\'(?:(?!` + t.src_ZCc + "|[']).)+\\'|\\'(?=" + t.src_pseudo_letter + "|[-])|\\.{2,}[a-zA-Z0-9%/&]|\\.(?!" + t.src_ZCc + "|[.]|$)|" + (e["---"] ? "\\-(?!--(?:[^-]|$))(?:-*)|" : "\\-+|") + // allow `,,,` in paths
  ",(?!" + t.src_ZCc + "|$)|;(?!" + t.src_ZCc + "|$)|\\!+(?!" + t.src_ZCc + "|[!]|$)|\\?(?!" + t.src_ZCc + "|[?]|$))+|\\/)?", t.src_email_name = '[\\-;:&=\\+\\$,\\.a-zA-Z0-9_][\\-;:&=\\+\\$,\\"\\.a-zA-Z0-9_]*', t.src_xn = "xn--[a-z0-9\\-]{1,59}", t.src_domain_root = // Allow letters & digits (http://test1)
  "(?:" + t.src_xn + "|" + t.src_pseudo_letter + "{1,63})", t.src_domain = "(?:" + t.src_xn + "|(?:" + t.src_pseudo_letter + ")|(?:" + t.src_pseudo_letter + "(?:-|" + t.src_pseudo_letter + "){0,61}" + t.src_pseudo_letter + "))", t.src_host = "(?:(?:(?:(?:" + t.src_domain + ")\\.)*" + t.src_domain + "))", t.tpl_host_fuzzy = "(?:" + t.src_ip4 + "|(?:(?:(?:" + t.src_domain + ")\\.)+(?:%TLDS%)))", t.tpl_host_no_ip_fuzzy = "(?:(?:(?:" + t.src_domain + ")\\.)+(?:%TLDS%))", t.src_host_strict = t.src_host + t.src_host_terminator, t.tpl_host_fuzzy_strict = t.tpl_host_fuzzy + t.src_host_terminator, t.src_host_port_strict = t.src_host + t.src_port + t.src_host_terminator, t.tpl_host_port_fuzzy_strict = t.tpl_host_fuzzy + t.src_port + t.src_host_terminator, t.tpl_host_port_no_ip_fuzzy_strict = t.tpl_host_no_ip_fuzzy + t.src_port + t.src_host_terminator, t.tpl_host_fuzzy_test = "localhost|www\\.|\\.\\d{1,3}\\.|(?:\\.(?:%TLDS%)(?:" + t.src_ZPCc + "|>|$))", t.tpl_email_fuzzy = "(^|" + u + '|"|\\(|' + t.src_ZCc + ")(" + t.src_email_name + "@" + t.tpl_host_fuzzy_strict + ")", t.tpl_link_fuzzy = // Fuzzy link can't be prepended with .:/\- and non punctuation.
  // but can start with > (markdown blockquote)
  "(^|(?![.:/\\-_@])(?:[$+<=>^`|｜]|" + t.src_ZPCc + "))((?![$+<=>^`|｜])" + t.tpl_host_port_fuzzy_strict + t.src_path + ")", t.tpl_link_no_ip_fuzzy = // Fuzzy link can't be prepended with .:/\- and non punctuation.
  // but can start with > (markdown blockquote)
  "(^|(?![.:/\\-_@])(?:[$+<=>^`|｜]|" + t.src_ZPCc + "))((?![$+<=>^`|｜])" + t.tpl_host_port_no_ip_fuzzy_strict + t.src_path + ")", t;
}
function Dr(e) {
  return Array.prototype.slice.call(arguments, 1).forEach(function(u) {
    u && Object.keys(u).forEach(function(r) {
      e[r] = u[r];
    });
  }), e;
}
function Ku(e) {
  return Object.prototype.toString.call(e);
}
function rl(e) {
  return Ku(e) === "[object String]";
}
function nl(e) {
  return Ku(e) === "[object Object]";
}
function ol(e) {
  return Ku(e) === "[object RegExp]";
}
function no(e) {
  return Ku(e) === "[object Function]";
}
function il(e) {
  return e.replace(/[.?*+^$[\]\\(){}|-]/g, "\\$&");
}
const k0 = {
  fuzzyLink: !0,
  fuzzyEmail: !0,
  fuzzyIP: !1
};
function cl(e) {
  return Object.keys(e || {}).reduce(function(t, u) {
    return t || k0.hasOwnProperty(u);
  }, !1);
}
const sl = {
  "http:": {
    validate: function(e, t, u) {
      const r = e.slice(t);
      return u.re.http || (u.re.http = new RegExp(
        "^\\/\\/" + u.re.src_auth + u.re.src_host_port_strict + u.re.src_path,
        "i"
      )), u.re.http.test(r) ? r.match(u.re.http)[0].length : 0;
    }
  },
  "https:": "http:",
  "ftp:": "http:",
  "//": {
    validate: function(e, t, u) {
      const r = e.slice(t);
      return u.re.no_http || (u.re.no_http = new RegExp(
        "^" + u.re.src_auth + // Don't allow single-level domains, because of false positives like '//test'
        // with code comments
        "(?:localhost|(?:(?:" + u.re.src_domain + ")\\.)+" + u.re.src_domain_root + ")" + u.re.src_port + u.re.src_host_terminator + u.re.src_path,
        "i"
      )), u.re.no_http.test(r) ? t >= 3 && e[t - 3] === ":" || t >= 3 && e[t - 3] === "/" ? 0 : r.match(u.re.no_http)[0].length : 0;
    }
  },
  "mailto:": {
    validate: function(e, t, u) {
      const r = e.slice(t);
      return u.re.mailto || (u.re.mailto = new RegExp(
        "^" + u.re.src_email_name + "@" + u.re.src_host_strict,
        "i"
      )), u.re.mailto.test(r) ? r.match(u.re.mailto)[0].length : 0;
    }
  }
}, al = "a[cdefgilmnoqrstuwxz]|b[abdefghijmnorstvwyz]|c[acdfghiklmnoruvwxyz]|d[ejkmoz]|e[cegrstu]|f[ijkmor]|g[abdefghilmnpqrstuwy]|h[kmnrtu]|i[delmnoqrst]|j[emop]|k[eghimnprwyz]|l[abcikrstuvy]|m[acdeghklmnopqrstuvwxyz]|n[acefgilopruz]|om|p[aefghklmnrstwy]|qa|r[eosuw]|s[abcdeghijklmnortuvxyz]|t[cdfghjklmnortvwz]|u[agksyz]|v[aceginu]|w[fs]|y[et]|z[amw]", ll = "biz|com|edu|gov|net|org|pro|web|xxx|aero|asia|coop|info|museum|name|shop|рф".split("|");
function fl(e) {
  e.__index__ = -1, e.__text_cache__ = "";
}
function dl(e) {
  return function(t, u) {
    const r = t.slice(u);
    return e.test(r) ? r.match(e)[0].length : 0;
  };
}
function oo() {
  return function(e, t) {
    t.normalize(e);
  };
}
function zu(e) {
  const t = e.re = ul(e.__opts__), u = e.__tlds__.slice();
  e.onCompile(), e.__tlds_replaced__ || u.push(al), u.push(t.src_xn), t.src_tlds = u.join("|");
  function r(c) {
    return c.replace("%TLDS%", t.src_tlds);
  }
  t.email_fuzzy = RegExp(r(t.tpl_email_fuzzy), "i"), t.link_fuzzy = RegExp(r(t.tpl_link_fuzzy), "i"), t.link_no_ip_fuzzy = RegExp(r(t.tpl_link_no_ip_fuzzy), "i"), t.host_fuzzy_test = RegExp(r(t.tpl_host_fuzzy_test), "i");
  const n = [];
  e.__compiled__ = {};
  function o(c, s) {
    throw new Error('(LinkifyIt) Invalid schema "' + c + '": ' + s);
  }
  Object.keys(e.__schemas__).forEach(function(c) {
    const s = e.__schemas__[c];
    if (s === null)
      return;
    const a = { validate: null, link: null };
    if (e.__compiled__[c] = a, nl(s)) {
      ol(s.validate) ? a.validate = dl(s.validate) : no(s.validate) ? a.validate = s.validate : o(c, s), no(s.normalize) ? a.normalize = s.normalize : s.normalize ? o(c, s) : a.normalize = oo();
      return;
    }
    if (rl(s)) {
      n.push(c);
      return;
    }
    o(c, s);
  }), n.forEach(function(c) {
    e.__compiled__[e.__schemas__[c]] && (e.__compiled__[c].validate = e.__compiled__[e.__schemas__[c]].validate, e.__compiled__[c].normalize = e.__compiled__[e.__schemas__[c]].normalize);
  }), e.__compiled__[""] = { validate: null, normalize: oo() };
  const i = Object.keys(e.__compiled__).filter(function(c) {
    return c.length > 0 && e.__compiled__[c];
  }).map(il).join("|");
  e.re.schema_test = RegExp("(^|(?!_)(?:[><｜]|" + t.src_ZPCc + "))(" + i + ")", "i"), e.re.schema_search = RegExp("(^|(?!_)(?:[><｜]|" + t.src_ZPCc + "))(" + i + ")", "ig"), e.re.schema_at_start = RegExp("^" + e.re.schema_search.source, "i"), e.re.pretest = RegExp(
    "(" + e.re.schema_test.source + ")|(" + e.re.host_fuzzy_test.source + ")|@",
    "i"
  ), fl(e);
}
function hl(e, t) {
  const u = e.__index__, r = e.__last_index__, n = e.__text_cache__.slice(u, r);
  this.schema = e.__schema__.toLowerCase(), this.index = u + t, this.lastIndex = r + t, this.raw = n, this.text = n, this.url = n;
}
function Sr(e, t) {
  const u = new hl(e, t);
  return e.__compiled__[u.schema].normalize(u, e), u;
}
function ve(e, t) {
  if (!(this instanceof ve))
    return new ve(e, t);
  t || cl(e) && (t = e, e = {}), this.__opts__ = Dr({}, k0, t), this.__index__ = -1, this.__last_index__ = -1, this.__schema__ = "", this.__text_cache__ = "", this.__schemas__ = Dr({}, sl, e), this.__compiled__ = {}, this.__tlds__ = ll, this.__tlds_replaced__ = !1, this.re = {}, zu(this);
}
ve.prototype.add = function(t, u) {
  return this.__schemas__[t] = u, zu(this), this;
};
ve.prototype.set = function(t) {
  return this.__opts__ = Dr(this.__opts__, t), this;
};
ve.prototype.test = function(t) {
  if (this.__text_cache__ = t, this.__index__ = -1, !t.length)
    return !1;
  let u, r, n, o, i, c, s, a, l;
  if (this.re.schema_test.test(t)) {
    for (s = this.re.schema_search, s.lastIndex = 0; (u = s.exec(t)) !== null; )
      if (o = this.testSchemaAt(t, u[2], s.lastIndex), o) {
        this.__schema__ = u[2], this.__index__ = u.index + u[1].length, this.__last_index__ = u.index + u[0].length + o;
        break;
      }
  }
  return this.__opts__.fuzzyLink && this.__compiled__["http:"] && (a = t.search(this.re.host_fuzzy_test), a >= 0 && (this.__index__ < 0 || a < this.__index__) && (r = t.match(this.__opts__.fuzzyIP ? this.re.link_fuzzy : this.re.link_no_ip_fuzzy)) !== null && (i = r.index + r[1].length, (this.__index__ < 0 || i < this.__index__) && (this.__schema__ = "", this.__index__ = i, this.__last_index__ = r.index + r[0].length))), this.__opts__.fuzzyEmail && this.__compiled__["mailto:"] && (l = t.indexOf("@"), l >= 0 && (n = t.match(this.re.email_fuzzy)) !== null && (i = n.index + n[1].length, c = n.index + n[0].length, (this.__index__ < 0 || i < this.__index__ || i === this.__index__ && c > this.__last_index__) && (this.__schema__ = "mailto:", this.__index__ = i, this.__last_index__ = c))), this.__index__ >= 0;
};
ve.prototype.pretest = function(t) {
  return this.re.pretest.test(t);
};
ve.prototype.testSchemaAt = function(t, u, r) {
  return this.__compiled__[u.toLowerCase()] ? this.__compiled__[u.toLowerCase()].validate(t, r, this) : 0;
};
ve.prototype.match = function(t) {
  const u = [];
  let r = 0;
  this.__index__ >= 0 && this.__text_cache__ === t && (u.push(Sr(this, r)), r = this.__last_index__);
  let n = r ? t.slice(r) : t;
  for (; this.test(n); )
    u.push(Sr(this, r)), n = n.slice(this.__last_index__), r += this.__last_index__;
  return u.length ? u : null;
};
ve.prototype.matchAtStart = function(t) {
  if (this.__text_cache__ = t, this.__index__ = -1, !t.length)
    return null;
  const u = this.re.schema_at_start.exec(t);
  if (!u)
    return null;
  const r = this.testSchemaAt(t, u[2], u[0].length);
  return r ? (this.__schema__ = u[2], this.__index__ = u.index + u[1].length, this.__last_index__ = u.index + u[0].length + r, Sr(this, 0)) : null;
};
ve.prototype.tlds = function(t, u) {
  return t = Array.isArray(t) ? t : [t], u ? (this.__tlds__ = this.__tlds__.concat(t).sort().filter(function(r, n, o) {
    return r !== o[n - 1];
  }).reverse(), zu(this), this) : (this.__tlds__ = t.slice(), this.__tlds_replaced__ = !0, zu(this), this);
};
ve.prototype.normalize = function(t) {
  t.schema || (t.url = "http://" + t.url), t.schema === "mailto:" && !/^mailto:/i.test(t.url) && (t.url = "mailto:" + t.url);
};
ve.prototype.onCompile = function() {
};
const Pt = 2147483647, Ue = 36, rn = 1, iu = 26, pl = 38, bl = 700, w0 = 72, y0 = 128, v0 = "-", ml = /^xn--/, _l = /[^\0-\x7F]/, xl = /[\x2E\u3002\uFF0E\uFF61]/g, gl = {
  overflow: "Overflow: input needs wider integers to process",
  "not-basic": "Illegal input >= 0x80 (not a basic code point)",
  "invalid-input": "Invalid input"
}, fr = Ue - rn, Ve = Math.floor, dr = String.fromCharCode;
function ct(e) {
  throw new RangeError(gl[e]);
}
function kl(e, t) {
  const u = [];
  let r = e.length;
  for (; r--; )
    u[r] = t(e[r]);
  return u;
}
function C0(e, t) {
  const u = e.split("@");
  let r = "";
  u.length > 1 && (r = u[0] + "@", e = u[1]), e = e.replace(xl, ".");
  const n = e.split("."), o = kl(n, t).join(".");
  return r + o;
}
function E0(e) {
  const t = [];
  let u = 0;
  const r = e.length;
  for (; u < r; ) {
    const n = e.charCodeAt(u++);
    if (n >= 55296 && n <= 56319 && u < r) {
      const o = e.charCodeAt(u++);
      (o & 64512) == 56320 ? t.push(((n & 1023) << 10) + (o & 1023) + 65536) : (t.push(n), u--);
    } else
      t.push(n);
  }
  return t;
}
const wl = (e) => String.fromCodePoint(...e), yl = function(e) {
  return e >= 48 && e < 58 ? 26 + (e - 48) : e >= 65 && e < 91 ? e - 65 : e >= 97 && e < 123 ? e - 97 : Ue;
}, io = function(e, t) {
  return e + 22 + 75 * (e < 26) - ((t != 0) << 5);
}, A0 = function(e, t, u) {
  let r = 0;
  for (e = u ? Ve(e / bl) : e >> 1, e += Ve(e / t); e > fr * iu >> 1; r += Ue)
    e = Ve(e / fr);
  return Ve(r + (fr + 1) * e / (e + pl));
}, D0 = function(e) {
  const t = [], u = e.length;
  let r = 0, n = y0, o = w0, i = e.lastIndexOf(v0);
  i < 0 && (i = 0);
  for (let c = 0; c < i; ++c)
    e.charCodeAt(c) >= 128 && ct("not-basic"), t.push(e.charCodeAt(c));
  for (let c = i > 0 ? i + 1 : 0; c < u; ) {
    const s = r;
    for (let l = 1, d = Ue; ; d += Ue) {
      c >= u && ct("invalid-input");
      const m = yl(e.charCodeAt(c++));
      m >= Ue && ct("invalid-input"), m > Ve((Pt - r) / l) && ct("overflow"), r += m * l;
      const _ = d <= o ? rn : d >= o + iu ? iu : d - o;
      if (m < _)
        break;
      const b = Ue - _;
      l > Ve(Pt / b) && ct("overflow"), l *= b;
    }
    const a = t.length + 1;
    o = A0(r - s, a, s == 0), Ve(r / a) > Pt - n && ct("overflow"), n += Ve(r / a), r %= a, t.splice(r++, 0, n);
  }
  return String.fromCodePoint(...t);
}, S0 = function(e) {
  const t = [];
  e = E0(e);
  const u = e.length;
  let r = y0, n = 0, o = w0;
  for (const s of e)
    s < 128 && t.push(dr(s));
  const i = t.length;
  let c = i;
  for (i && t.push(v0); c < u; ) {
    let s = Pt;
    for (const l of e)
      l >= r && l < s && (s = l);
    const a = c + 1;
    s - r > Ve((Pt - n) / a) && ct("overflow"), n += (s - r) * a, r = s;
    for (const l of e)
      if (l < r && ++n > Pt && ct("overflow"), l === r) {
        let d = n;
        for (let m = Ue; ; m += Ue) {
          const _ = m <= o ? rn : m >= o + iu ? iu : m - o;
          if (d < _)
            break;
          const b = d - _, S = Ue - _;
          t.push(
            dr(io(_ + b % S, 0))
          ), d = Ve(b / S);
        }
        t.push(dr(io(d, 0))), o = A0(n, a, c === i), n = 0, ++c;
      }
    ++n, ++r;
  }
  return t.join("");
}, vl = function(e) {
  return C0(e, function(t) {
    return ml.test(t) ? D0(t.slice(4).toLowerCase()) : t;
  });
}, Cl = function(e) {
  return C0(e, function(t) {
    return _l.test(t) ? "xn--" + S0(t) : t;
  });
}, F0 = {
  /**
   * A string representing the current Punycode.js version number.
   * @memberOf punycode
   * @type String
   */
  version: "2.3.1",
  /**
   * An object of methods to convert from JavaScript's internal character
   * representation (UCS-2) to Unicode code points, and back.
   * @see <https://mathiasbynens.be/notes/javascript-encoding>
   * @memberOf punycode
   * @type Object
   */
  ucs2: {
    decode: E0,
    encode: wl
  },
  decode: D0,
  encode: S0,
  toASCII: Cl,
  toUnicode: vl
}, El = {
  options: {
    // Enable HTML tags in source
    html: !1,
    // Use '/' to close single tags (<br />)
    xhtmlOut: !1,
    // Convert '\n' in paragraphs into <br>
    breaks: !1,
    // CSS language prefix for fenced blocks
    langPrefix: "language-",
    // autoconvert URL-like texts to links
    linkify: !1,
    // Enable some language-neutral replacements + quotes beautification
    typographer: !1,
    // Double + single quotes replacement pairs, when typographer enabled,
    // and smartquotes on. Could be either a String or an Array.
    //
    // For example, you can use '«»„“' for Russian, '„“‚‘' for German,
    // and ['«\xA0', '\xA0»', '‹\xA0', '\xA0›'] for French (including nbsp).
    quotes: "“”‘’",
    /* “”‘’ */
    // Highlighter function. Should return escaped HTML,
    // or '' if the source string is not changed and should be escaped externaly.
    // If result starts with <pre... internal wrapper is skipped.
    //
    // function (/*str, lang*/) { return ''; }
    //
    highlight: null,
    // Internal protection, recursion limit
    maxNesting: 100
  },
  components: {
    core: {},
    block: {},
    inline: {}
  }
}, Al = {
  options: {
    // Enable HTML tags in source
    html: !1,
    // Use '/' to close single tags (<br />)
    xhtmlOut: !1,
    // Convert '\n' in paragraphs into <br>
    breaks: !1,
    // CSS language prefix for fenced blocks
    langPrefix: "language-",
    // autoconvert URL-like texts to links
    linkify: !1,
    // Enable some language-neutral replacements + quotes beautification
    typographer: !1,
    // Double + single quotes replacement pairs, when typographer enabled,
    // and smartquotes on. Could be either a String or an Array.
    //
    // For example, you can use '«»„“' for Russian, '„“‚‘' for German,
    // and ['«\xA0', '\xA0»', '‹\xA0', '\xA0›'] for French (including nbsp).
    quotes: "“”‘’",
    /* “”‘’ */
    // Highlighter function. Should return escaped HTML,
    // or '' if the source string is not changed and should be escaped externaly.
    // If result starts with <pre... internal wrapper is skipped.
    //
    // function (/*str, lang*/) { return ''; }
    //
    highlight: null,
    // Internal protection, recursion limit
    maxNesting: 20
  },
  components: {
    core: {
      rules: [
        "normalize",
        "block",
        "inline",
        "text_join"
      ]
    },
    block: {
      rules: [
        "paragraph"
      ]
    },
    inline: {
      rules: [
        "text"
      ],
      rules2: [
        "balance_pairs",
        "fragments_join"
      ]
    }
  }
}, Dl = {
  options: {
    // Enable HTML tags in source
    html: !0,
    // Use '/' to close single tags (<br />)
    xhtmlOut: !0,
    // Convert '\n' in paragraphs into <br>
    breaks: !1,
    // CSS language prefix for fenced blocks
    langPrefix: "language-",
    // autoconvert URL-like texts to links
    linkify: !1,
    // Enable some language-neutral replacements + quotes beautification
    typographer: !1,
    // Double + single quotes replacement pairs, when typographer enabled,
    // and smartquotes on. Could be either a String or an Array.
    //
    // For example, you can use '«»„“' for Russian, '„“‚‘' for German,
    // and ['«\xA0', '\xA0»', '‹\xA0', '\xA0›'] for French (including nbsp).
    quotes: "“”‘’",
    /* “”‘’ */
    // Highlighter function. Should return escaped HTML,
    // or '' if the source string is not changed and should be escaped externaly.
    // If result starts with <pre... internal wrapper is skipped.
    //
    // function (/*str, lang*/) { return ''; }
    //
    highlight: null,
    // Internal protection, recursion limit
    maxNesting: 20
  },
  components: {
    core: {
      rules: [
        "normalize",
        "block",
        "inline",
        "text_join"
      ]
    },
    block: {
      rules: [
        "blockquote",
        "code",
        "fence",
        "heading",
        "hr",
        "html_block",
        "lheading",
        "list",
        "reference",
        "paragraph"
      ]
    },
    inline: {
      rules: [
        "autolink",
        "backticks",
        "emphasis",
        "entity",
        "escape",
        "html_inline",
        "image",
        "link",
        "newline",
        "text"
      ],
      rules2: [
        "balance_pairs",
        "emphasis",
        "fragments_join"
      ]
    }
  }
}, Sl = {
  default: El,
  zero: Al,
  commonmark: Dl
}, Fl = /^(vbscript|javascript|file|data):/, Tl = /^data:image\/(gif|png|jpeg|webp);/;
function Rl(e) {
  const t = e.trim().toLowerCase();
  return Fl.test(t) ? Tl.test(t) : !0;
}
const T0 = ["http:", "https:", "mailto:"];
function Il(e) {
  const t = Jr(e, !0);
  if (t.hostname && (!t.protocol || T0.indexOf(t.protocol) >= 0))
    try {
      t.hostname = F0.toASCII(t.hostname);
    } catch {
    }
  return su(Yr(t));
}
function Ml(e) {
  const t = Jr(e, !0);
  if (t.hostname && (!t.protocol || T0.indexOf(t.protocol) >= 0))
    try {
      t.hostname = F0.toUnicode(t.hostname);
    } catch {
    }
  return Bt(Yr(t), Bt.defaultChars + "%");
}
function Fe(e, t) {
  if (!(this instanceof Fe))
    return new Fe(e, t);
  t || Qr(e) || (t = e || {}, e = "default"), this.inline = new lu(), this.block = new Gu(), this.core = new tn(), this.renderer = new Ht(), this.linkify = new ve(), this.validateLink = Rl, this.normalizeLink = Il, this.normalizeLinkText = Ml, this.utils = Ps, this.helpers = Zu({}, qs), this.options = {}, this.configure(e), t && this.set(t);
}
Fe.prototype.set = function(e) {
  return Zu(this.options, e), this;
};
Fe.prototype.configure = function(e) {
  const t = this;
  if (Qr(e)) {
    const u = e;
    if (e = Sl[u], !e)
      throw new Error('Wrong `markdown-it` preset "' + u + '", check name');
  }
  if (!e)
    throw new Error("Wrong `markdown-it` preset, can't be empty");
  return e.options && t.set(e.options), e.components && Object.keys(e.components).forEach(function(u) {
    e.components[u].rules && t[u].ruler.enableOnly(e.components[u].rules), e.components[u].rules2 && t[u].ruler2.enableOnly(e.components[u].rules2);
  }), this;
};
Fe.prototype.enable = function(e, t) {
  let u = [];
  Array.isArray(e) || (e = [e]), ["core", "block", "inline"].forEach(function(n) {
    u = u.concat(this[n].ruler.enable(e, !0));
  }, this), u = u.concat(this.inline.ruler2.enable(e, !0));
  const r = e.filter(function(n) {
    return u.indexOf(n) < 0;
  });
  if (r.length && !t)
    throw new Error("MarkdownIt. Failed to enable unknown rule(s): " + r);
  return this;
};
Fe.prototype.disable = function(e, t) {
  let u = [];
  Array.isArray(e) || (e = [e]), ["core", "block", "inline"].forEach(function(n) {
    u = u.concat(this[n].ruler.disable(e, !0));
  }, this), u = u.concat(this.inline.ruler2.disable(e, !0));
  const r = e.filter(function(n) {
    return u.indexOf(n) < 0;
  });
  if (r.length && !t)
    throw new Error("MarkdownIt. Failed to disable unknown rule(s): " + r);
  return this;
};
Fe.prototype.use = function(e) {
  const t = [this].concat(Array.prototype.slice.call(arguments, 1));
  return e.apply(e, t), this;
};
Fe.prototype.parse = function(e, t) {
  if (typeof e != "string")
    throw new Error("Input data should be a String");
  const u = new this.core.State(e, this, t);
  return this.core.process(u), u.tokens;
};
Fe.prototype.render = function(e, t) {
  return t = t || {}, this.renderer.render(this.parse(e, t), this.options, t);
};
Fe.prototype.parseInline = function(e, t) {
  const u = new this.core.State(e, this, t);
  return u.inlineMode = !0, this.core.process(u), u.tokens;
};
Fe.prototype.renderInline = function(e, t) {
  return t = t || {}, this.renderer.render(this.parseInline(e, t), this.options, t);
};
const mt = (e, t) => {
  const u = e.__vccOpts || e;
  for (const [r, n] of t)
    u[r] = n;
  return u;
}, zl = {
  name: "Collapse",
  props: {
    title: {
      type: String,
      required: !0,
      default: ""
    },
    open: {
      type: Boolean,
      required: !1,
      default: !1
    },
    hideArrow: {
      type: Boolean,
      required: !1,
      default: !1
    }
  },
  setup(e) {
    const t = Xe(e.open);
    return {
      isOpen: t,
      toggle: () => {
        t.value = !t.value;
      }
    };
  }
}, Ol = { class: "flex items-center gap-4 py-4 px-2 cursor-pointer justify-between bg-gray-100" }, Pl = { class: "text-xl font-semibold flex items-center gap-2" }, Ll = {
  key: 0,
  class: "swap swap-flip"
}, Nl = ["checked"], Bl = /* @__PURE__ */ p("path", {
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  d: "m8.25 4.5 7.5 7.5-7.5 7.5"
}, null, -1), ql = [
  Bl
], Hl = /* @__PURE__ */ p("path", {
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  d: "m19.5 8.25-7.5 7.5-7.5-7.5"
}, null, -1), jl = [
  Hl
], Ul = { class: "collapse-content p-0 m-0" };
function Vl(e, t, u, r, n, o) {
  return T(), L("div", {
    class: at([[r.isOpen ? "collapse-open" : ""], "collapse h-fit p-0 m-0 rounded-none shadow-md"])
  }, [
    p("div", {
      onClick: t[2] || (t[2] = (...i) => r.toggle && r.toggle(...i)),
      class: "collapse-title text-lg h-auto min-h-0 p-0 m-0"
    }, [
      p("div", Ol, [
        p("span", Pl, [
          wn(e.$slots, "icon"),
          p("span", null, z(u.title), 1)
        ]),
        u.hideArrow ? H("", !0) : (T(), L("label", Ll, [
          p("input", {
            type: "checkbox",
            checked: r.isOpen
          }, null, 8, Nl),
          (T(), L("svg", {
            onClick: t[0] || (t[0] = (...i) => r.toggle && r.toggle(...i)),
            xmlns: "http://www.w3.org/2000/svg",
            fill: "none",
            viewBox: "0 0 24 24",
            "stroke-width": "1.5",
            stroke: "currentColor",
            class: "swap-off w-6 h-6"
          }, ql)),
          (T(), L("svg", {
            onClick: t[1] || (t[1] = (...i) => r.toggle && r.toggle(...i)),
            xmlns: "http://www.w3.org/2000/svg",
            fill: "none",
            viewBox: "0 0 24 24",
            "stroke-width": "1.5",
            stroke: "currentColor",
            class: "swap-on w-6 h-6"
          }, jl))
        ]))
      ])
    ]),
    p("div", Ul, [
      wn(e.$slots, "default")
    ])
  ], 2);
}
const fu = /* @__PURE__ */ mt(zl, [["render", Vl]]), $l = {
  name: "MarkdownSection",
  props: {
    title: {
      type: String,
      required: !1,
      default: ""
    },
    text: {
      type: String,
      required: !0,
      default: ""
    },
    open: {
      type: Boolean,
      required: !1,
      default: !1
    },
    isCollapsible: {
      type: Boolean,
      required: !1,
      default: !0
    }
  },
  setup() {
    const e = new Fe({
      linkify: !0
    });
    return e.linkify.set({
      fuzzyEmail: !1
    }), {
      md: e,
      ohneHtml: (u) => String(u || "").replace(/<br\s*\/?>/gi, `  
`).replace(/<\/p>|<\/div>|<\/h[1-6]>/gi, `

`).replace(/<\/li>|<\/tr>/gi, `  
`).replace(/<\/td>|<\/th>/gi, " ").replace(/<\/?[a-z][a-z0-9]*(?:\s[^<>]*)?\/?>/gi, "")
    };
  },
  components: { Collapse: fu }
}, Zl = /* @__PURE__ */ p("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  fill: "none",
  viewBox: "0 0 24 24",
  "stroke-width": "1.5",
  stroke: "currentColor",
  class: "w-6 h-6"
}, [
  /* @__PURE__ */ p("path", {
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    d: "M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
  })
], -1), Wl = ["innerHTML"], Gl = {
  key: 1,
  class: "grid break-words w-full gap-4"
}, Kl = { class: "text-xl font-semibold" }, Yl = ["innerHTML"];
function Jl(e, t, u, r, n, o) {
  const i = Re("Collapse");
  return u.isCollapsible ? (T(), me(i, {
    key: 0,
    title: u.title,
    open: u.open
  }, {
    icon: et(() => [
      Zl
    ]),
    default: et(() => [
      p("div", {
        class: "prose p-2",
        innerHTML: r.md.render(r.ohneHtml(u.text))
      }, null, 8, Wl)
    ]),
    _: 1
  }, 8, ["title", "open"])) : (T(), L("div", Gl, [
    p("span", Kl, z(u.title), 1),
    p("div", {
      style: { "word-break": "break-word" },
      innerHTML: r.md.render(r.ohneHtml(u.text))
    }, null, 8, Yl)
  ]));
}
const Xl = /* @__PURE__ */ mt($l, [["render", Jl]]), Ql = {
  name: "OpeningHours",
  props: {
    openingHours: {
      type: Array,
      required: !0,
      default: []
    }
  },
  setup(e) {
    const { openingHours: t } = e, u = Xe(null);
    function r(n) {
      return n.open ? `${n.from} - ${n.to}` : "Geschlossen";
    }
    return t.length === 7 && (u.value = [
      {
        day: "Montag",
        openingHours: r(t[1].opening),
        pickupTime: r(t[1].pickup),
        returnTime: r(t[1].return),
        isToday: (/* @__PURE__ */ new Date()).getDay() === 1
      },
      {
        day: "Dienstag",
        openingHours: r(t[2].opening),
        pickupTime: r(t[2].pickup),
        returnTime: r(t[2].return),
        isToday: (/* @__PURE__ */ new Date()).getDay() === 2
      },
      {
        day: "Mittwoch",
        openingHours: r(t[3].opening),
        pickupTime: r(t[3].pickup),
        returnTime: r(t[3].return),
        isToday: (/* @__PURE__ */ new Date()).getDay() === 3
      },
      {
        day: "Donnerstag",
        openingHours: r(t[4].opening),
        pickupTime: r(t[4].pickup),
        returnTime: r(t[4].return),
        isToday: (/* @__PURE__ */ new Date()).getDay() === 4
      },
      {
        day: "Freitag",
        openingHours: r(t[5].opening),
        pickupTime: r(t[5].pickup),
        returnTime: r(t[5].return),
        isToday: (/* @__PURE__ */ new Date()).getDay() === 5
      },
      {
        day: "Samstag",
        openingHours: r(t[6].opening),
        pickupTime: r(t[6].pickup),
        returnTime: r(t[6].return),
        isToday: (/* @__PURE__ */ new Date()).getDay() === 6
      },
      {
        day: "Sonntag",
        openingHours: r(t[0].opening),
        pickupTime: r(t[0].pickup),
        returnTime: r(t[0].return),
        isToday: (/* @__PURE__ */ new Date()).getDay() === 0
      }
    ]), {
      rows: u
    };
  },
  components: { Collapse: fu }
}, ef = /* @__PURE__ */ p("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  fill: "none",
  viewBox: "0 0 24 24",
  "stroke-width": "1.5",
  stroke: "currentColor",
  class: "w-6 h-6"
}, [
  /* @__PURE__ */ p("path", {
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    d: "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5m-9-6h.008v.008H12v-.008ZM12 15h.008v.008H12V15Zm0 2.25h.008v.008H12v-.008ZM9.75 15h.008v.008H9.75V15Zm0 2.25h.008v.008H9.75v-.008ZM7.5 15h.008v.008H7.5V15Zm0 2.25h.008v.008H7.5v-.008Zm6.75-4.5h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V15Zm0 2.25h.008v.008h-.008v-.008Zm2.25-4.5h.008v.008H16.5v-.008Zm0 2.25h.008v.008H16.5V15Z"
  })
], -1), tf = { class: "w-full border-collapse" }, uf = /* @__PURE__ */ p("thead", null, [
  /* @__PURE__ */ p("tr", { class: "text-left" }, [
    /* @__PURE__ */ p("th", { class: "p-2 max-sm:hidden" }, "Wochentag"),
    /* @__PURE__ */ p("th", { class: "p-2 max-sm:hidden" }, "Öffnungszeiten"),
    /* @__PURE__ */ p("th", { class: "p-2 max-sm:hidden" }, "Abholzeit"),
    /* @__PURE__ */ p("th", { class: "p-2 max-sm:hidden" }, "Rückgabezeit")
  ])
], -1), rf = { class: "[&>*:nth-child(odd)]:bg-gray-100" }, nf = { class: "text-left" };
function of(e, t, u, r, n, o) {
  const i = Re("Collapse");
  return T(), me(i, {
    title: "Öffnungszeiten",
    open: !0
  }, {
    icon: et(() => [
      ef
    ]),
    default: et(() => [
      p("table", tf, [
        uf,
        p("tbody", rf, [
          (T(!0), L(ae, null, Su(r.rows, (c) => (T(), L("tr", nf, [
            p("th", {
              class: at([c.isToday ? "text-primary-blue" : "text-gray-900", "max-sm:text-lg max-sm:grid-cols-1 p-2 max-sm:grid max-sm:font-bold max-sm:text-primary-braun max-sm:before:capitalize max-sm:before:content-[attr(data-cell)]"])
            }, z(c.day), 3),
            p("th", {
              class: at([c.isToday ? "text-primary-blue" : "", "max-sm:grid-cols-2 p-2 max-sm:grid max-sm:before:font-bold max-sm:before:capitalize max-sm:before:content-[attr(data-cell)]"]),
              "data-cell": "Öffnungszeiten"
            }, z(c.openingHours), 3),
            p("th", {
              class: at([c.isToday ? "text-primary-blue" : "", "max-sm:grid-cols-2 p-2 max-sm:grid max-sm:before:font-bold max-sm:before:capitalize max-sm:before:content-[attr(data-cell)]"]),
              "data-cell": "Abholzeit"
            }, z(c.pickupTime), 3),
            p("th", {
              class: at([c.isToday ? "text-primary-blue" : "", "max-sm:grid-cols-2 p-2 max-sm:grid max-sm:before:font-bold max-sm:before:capitalize max-sm:before:content-[attr(data-cell)]"]),
              "data-cell": "Rückgabezeit"
            }, z(c.returnTime), 3)
          ]))), 256))
        ])
      ])
    ]),
    _: 1
  });
}
const cf = /* @__PURE__ */ mt(Ql, [["render", of]]), sf = {
  name: "Seasons",
  props: {
    seasons: {
      type: Array,
      required: !0,
      default: []
    },
    minDays: {
      required: !0
    },
    rates: {
      required: !0
    }
  },
  setup(e) {
    const { minDays: t, rates: u, seasons: r } = e, n = new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR"
    }), o = {
      high: "Haupt-Saison",
      pre: "Vorsaison",
      std: "Standard-Saison",
      low: "Neben-Saison",
      off: "Außer-Saison"
    };
    function i(a) {
      return r.filter((l) => l.type == a).sort((l, d) => new Date(d.from) - new Date(l.from)).map((l) => l);
    }
    function c(a) {
      let l = "", d = i(a), m = { month: "short", day: "numeric" };
      return d.length > 0 && (l = new Date(d[0].from).toLocaleDateString("de-DE", m) + " - " + new Date(d[0].to).toLocaleDateString("de-DE", m)), l;
    }
    return {
      seasons_list: Gr(() => {
        let a = [];
        for (let l in u) {
          let d = {
            name: o[l],
            rate: u[l],
            minDays: t[l],
            range: c(l)
          };
          a.push(d);
        }
        return a;
      }),
      EUR: n
    };
  },
  components: { Collapse: fu }
}, af = { class: "w-full border-collapse" }, lf = /* @__PURE__ */ p("thead", null, [
  /* @__PURE__ */ p("tr", { class: "text-left" }, [
    /* @__PURE__ */ p("th", { class: "p-2 max-sm:hidden" }, "Saison"),
    /* @__PURE__ */ p("th", { class: "p-2 max-sm:hidden" }, "Zeitraum"),
    /* @__PURE__ */ p("th", { class: "p-2 max-sm:hidden" }, "Mindestmietdauer"),
    /* @__PURE__ */ p("th", { class: "p-2 max-sm:hidden" }, "Preis pro Nacht")
  ])
], -1), ff = { class: "[&>*:nth-child(odd)]:bg-gray-100" }, df = { class: "text-left" }, hf = {
  class: "max-sm:grid-cols-2 p-2 max-sm:grid max-sm:before:font-bold max-sm:before:content-[attr(data-cell)] font-semibold",
  "data-cell": "Saison"
}, pf = {
  class: "max-sm:grid-cols-2 p-2 max-sm:grid max-sm:before:font-bold max-sm:before:content-[attr(data-cell)]",
  "data-cell": "Zeitraum"
}, bf = {
  class: "max-sm:grid-cols-2 p-2 max-sm:grid max-sm:before:font-bold max-sm:before:content-[attr(data-cell)]",
  "data-cell": "Mindestmietdauer"
}, mf = {
  class: "max-sm:grid-cols-2 p-2 max-sm:grid max-sm:before:font-bold max-sm:before:content-[attr(data-cell)] font-semibold text-primary-blue",
  "data-cell": "Preis pro Nacht"
};
function _f(e, t, u, r, n, o) {
  const i = Re("Collapse");
  return T(), me(i, {
    title: "Preisgestaltung",
    open: !0,
    hideArrow: !0
  }, {
    default: et(() => [
      p("table", af, [
        lf,
        p("tbody", ff, [
          (T(!0), L(ae, null, Su(r.seasons_list, (c) => (T(), L("tr", df, [
            p("th", hf, z(c.name), 1),
            p("th", pf, z(c.range), 1),
            p("th", bf, "ab " + z(c.minDays) + " Nächte", 1),
            p("th", mf, z(r.EUR.format(c.rate)), 1)
          ]))), 256))
        ])
      ])
    ]),
    _: 1
  });
}
const xf = /* @__PURE__ */ mt(sf, [["render", _f]]), gf = {
  name: "Overview",
  props: {
    vehicleId: {
      type: String,
      required: !0,
      default: ""
    },
    features: {
      type: Object,
      required: !0
    }
  },
  setup(e) {
    const t = {
      vehicle: {
        CENTRAL_LOCK: "Zentralverriegelung",
        POWER_STEERING: "Servolenkung",
        ABS: "ABS",
        SPEEDOMETER: "Tempomat",
        VEHICLE_ALARM: "Alarmanlage",
        ESP: "ESP",
        BACKWARDS_DRIVE_CAMERA: "Rückfahrkamera",
        TRAILER_HITCH: "Anhängerkupplung"
      },
      dashboard: {
        CASSETTE_PLAYER: "Kassettenspieler",
        APPLE_CONNECTOR: "iPhone/iPod-Anschluss",
        BLUETOOTH: "Bluetooth",
        CD_PLAYER: "CD-Player",
        USB_CONNECTOR: "USB-Anschluss",
        MINIJACK_CONNECTOR: "MP3-Anschluss",
        RADIO: "Radio",
        GPS: "Navigation"
      },
      caravan: {
        FRESH_WATER_TANK: "Frischwassertank",
        WASTE_WATER_TANK: "Abwassertank",
        DIESEL_HEATER: "Dieselheizung",
        SOLAR_PANEL: "Solarzellen",
        HEAVY_CURRENT_CONNECTOR: "Starkstromanschluss",
        ADDITIONAL_BATTERY: "Versorgerbatterie",
        WATER_TAP: "Wasseranschluss",
        UNDERFLOOR_HEATING: "Fußbodenheizung",
        AC_DRIVER_CABIN: "Klimaanlage Fahrerhaus",
        AC: "Klimaanlage",
        GAS_HEATER: "Gasheizung",
        ELECTRIC_HEATER: "Elektrische Heizung",
        GENERATOR: "Generator",
        AC_ROOM: "Klimaanlage mobil",
        WATER_HEATER: "Warmwasser",
        SUITABLE_FOR_WINTER: "Wintertauglich",
        AC_C: "Klimaanlage Aufbau"
      },
      kitchen: {
        EXTRACTOR: "Dunstabzugshaube",
        FREEZER: "Gefrierfach",
        SINK: "Spüle",
        COOKER: "Herd",
        GRILL_FUNCTIONALITY: "Grill-Funktion",
        OVEN: "Backofen",
        MICROWAVE: "Mikrowelle",
        FRIDGE: "Kühlschrank"
      },
      bathroom: {
        OUTDOOR_SHOWER: "Außendusche",
        SINK: "Waschbecken",
        SHOWER: "Dusche",
        CAMPING_TOILET: "Campingtoilette",
        TOILET: "Toilette"
      },
      other: {
        SEPARATED_SLEEPING_SPACE: "Getrennter Schlafbereich",
        CROCKERY: "Geschirrset",
        ALL_INCLUSIVE: "All-inclusive",
        BIKE_HOLDER: "Fahrradträger",
        AD_HOC_TENT: "Vorzelt",
        TV: "TV",
        ROOF_HATCH: "Dachluke",
        AWNING: "Markise",
        AUDIO_SYSTEM: "Audio System",
        SLIDE_OUT: "Slide-out",
        CAMPING_SET: "Campingset",
        SEPARATED_BEDS: "Einzelbetten",
        NO_BARRIERS: "Barrierefrei",
        SAT_ENABLED: "SAT-Anlage",
        PETS_ALLOWED: "Haustiere erlaubt",
        DVD: "DVD",
        STOWING_ROOM: "Heckgarage"
      },
      itemCategories: {
        vehicle: "Fahrzeugdetails",
        dashboard: "Fahrerhaus",
        caravan: "Strom, Wasser, Heizung",
        kitchen: "Kochen",
        bathroom: "Waschen",
        other: "Zusätzliches"
      }
    }, u = `https://www.camperfuchs.de/api/V1/articles/${e.vehicleId}/outline/night`, r = Object.keys(e.features).map((n) => {
      const o = t.itemCategories[n], c = e.features[n].map((s) => ({
        text: t[n][s]
      }));
      return {
        category: o,
        features: c
      };
    });
    return {
      outlineURL: u,
      featuresList: r
    };
  },
  components: { Collapse: fu }
}, kf = { class: "w-full" }, wf = ["src"], yf = { class: "grid sm:grid-cols-2 gap-6" }, vf = /* @__PURE__ */ p("span", { class: "w-8 h-8 flex items-center text-primary-blue" }, [
  /* @__PURE__ */ p("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    "stroke-width": "1.5",
    stroke: "currentColor",
    class: "w-6 h-6"
  }, [
    /* @__PURE__ */ p("path", {
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      d: "m4.5 12.75 6 6 9-13.5"
    })
  ])
], -1);
function Cf(e, t, u, r, n, o) {
  const i = Re("Collapse");
  return T(), L(ae, null, [
    p("div", kf, [
      p("img", {
        src: r.outlineURL,
        class: "object-contain max-w-full",
        alt: ""
      }, null, 8, wf)
    ]),
    p("div", yf, [
      (T(!0), L(ae, null, Su(r.featuresList, (c) => (T(), me(i, {
        key: c.category,
        title: c.category,
        open: !1
      }, {
        default: et(() => [
          (T(!0), L(ae, null, Su(c.features, (s) => (T(), L("div", {
            key: s.text,
            class: "w-full flex items-center gap-1 p-2"
          }, [
            vf,
            p("span", null, z(s.text), 1)
          ]))), 128))
        ]),
        _: 2
      }, 1032, ["title"]))), 128))
    ])
  ], 64);
}
const Ef = /* @__PURE__ */ mt(gf, [["render", Cf]]), Af = {
  name: "TechnicalDetails",
  props: ["technicalData", "isofixSeats", "sittingPlaces"],
  setup(e) {
  },
  components: { Collapse: fu }
}, Df = /* @__PURE__ */ p("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  fill: "none",
  viewBox: "0 0 24 24",
  "stroke-width": "1.5",
  stroke: "currentColor",
  class: "w-6 h-6"
}, [
  /* @__PURE__ */ p("path", {
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    d: "M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"
  }),
  /* @__PURE__ */ p("path", {
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    d: "M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
  })
], -1), Sf = { class: "w-full border-collapse" }, Ff = /* @__PURE__ */ p("thead", null, [
  /* @__PURE__ */ p("tr", { class: "text-left" }, [
    /* @__PURE__ */ p("th", { class: "p-2 max-sm:hidden" }),
    /* @__PURE__ */ p("th", { class: "p-2 max-sm:hidden" })
  ])
], -1), Tf = { class: "[&>*:nth-child(odd)]:bg-gray-100" }, Rf = {
  key: 0,
  class: "text-left"
}, If = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Hersteller (Wohnmobilmarke)", -1), Mf = { class: "p-2 text-right" }, zf = { key: 1 }, Of = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Model", -1), Pf = { class: "p-2 text-right" }, Lf = { key: 2 }, Nf = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Hersteller (Chassis)", -1), Bf = { class: "p-2 text-right" }, qf = { key: 3 }, Hf = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Modellbezeichnung (Chassis)", -1), jf = { class: "p-2 text-right" }, Uf = { key: 4 }, Vf = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Hauptkategorie", -1), $f = { class: "p-2 text-right" }, Zf = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "ISOFIX-Sitze", -1), Wf = { class: "p-2 text-right" }, Gf = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Sitzplätze mit Gurt", -1), Kf = { class: "p-2 text-right" }, Yf = { key: 5 }, Jf = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Zulässiges Gesamtgewicht", -1), Xf = { class: "p-2 text-right" }, Qf = { key: 6 }, e1 = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Gewicht in fahrbereitem Zustand", -1), t1 = { class: "p-2 text-right" }, u1 = { key: 7 }, r1 = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Baujahr", -1), n1 = { class: "p-2 text-right" }, o1 = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Länge", -1), i1 = { class: "p-2 text-right" }, c1 = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Breite", -1), s1 = { class: "p-2 text-right" }, a1 = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Höhe", -1), l1 = { class: "p-2 text-right" }, f1 = { key: 8 }, d1 = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Motorleistung", -1), h1 = { class: "p-2 text-right" }, p1 = { key: 9 }, b1 = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Kraftstoff", -1), m1 = { class: "p-2 text-right capitalize" }, _1 = { key: 10 }, x1 = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Antriebsart", -1), g1 = { class: "p-2 text-right" }, k1 = { key: 11 }, w1 = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Anzahl der Gänge", -1), y1 = { class: "p-2 text-right" }, v1 = { key: 12 }, C1 = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Getriebe", -1), E1 = { class: "p-2 text-right" }, A1 = { key: 13 }, D1 = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Kraftstofftank-Kapazität", -1), S1 = { class: "p-2 text-right" }, F1 = { key: 14 }, T1 = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Frischwassertank", -1), R1 = { class: "p-2 text-right" }, I1 = { key: 15 }, M1 = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Abwassertank", -1), z1 = { class: "p-2 text-right" }, O1 = { key: 16 }, P1 = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Achsen", -1), L1 = { class: "p-2 text-right" }, N1 = { key: 17 }, B1 = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Reifen", -1), q1 = { class: "p-2 text-right" }, H1 = { key: 18 }, j1 = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Verbrauch pro 100 km", -1), U1 = { class: "p-2 text-right" }, V1 = { key: 19 }, $1 = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Schadstoffklasse", -1), Z1 = { class: "p-2 text-right uppercase" }, W1 = { key: 20 }, G1 = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Umweltplakette", -1), K1 = { class: "text-right p-2" }, Y1 = { key: 0 }, J1 = { key: 1 }, X1 = { key: 2 }, Q1 = { key: 21 }, ed = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Ladekapazität", -1), td = { class: "p-2 text-right" }, ud = { key: 22 }, rd = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Maße vordere Seitensitzgruppe", -1), nd = { class: "p-2 text-right" }, od = { key: 23 }, id = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Stauklappengröße im Heck", -1), cd = { class: "p-2 text-right" }, sd = { key: 24 }, ad = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Bettumbau Sitzgruppe", -1), ld = { class: "p-2 text-right" }, fd = { key: 25 }, dd = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Maße Heckbett", -1), hd = { class: "p-2 text-right" }, pd = { key: 26 }, bd = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Maße Hubbett", -1), md = { class: "p-2 text-right" }, _d = { key: 27 }, xd = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Maße Längsbank", -1), gd = { class: "p-2 text-right" }, kd = { key: 28 }, wd = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Batteriekapazität", -1), yd = { class: "p-2 text-right" }, vd = { key: 29 }, Cd = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Anhängerkupplung", -1), Ed = { class: "p-2 text-right" }, Ad = { key: 30 }, Dd = /* @__PURE__ */ p("th", { class: "p-2 text-left" }, "Kapazität Kühlschrank", -1), Sd = { class: "p-2 text-right" };
function Fd(e, t, u, r, n, o) {
  const i = Re("Collapse");
  return T(), me(i, {
    title: "Technische Angaben",
    open: !0
  }, {
    icon: et(() => [
      Df
    ]),
    default: et(() => {
      var c, s, a, l, d, m, _, b, S, O, N, j, C, R, A, I, K, ue, Ce, Ee, Le, We, Ge, Ke, Ae, re, J, G, Ne, _t, Be, ke, jt, du, hu, De, xt, Dt, Ut, Ye, St, Ft, f, h, x, g, k, v, D, y, E, w, F, P, M, B, V, Z, Y, te, pe, Je, Vt, ut, $t, se, we, Zt, nn, on, cn, sn;
      return [
        p("table", Sf, [
          Ff,
          p("tbody", Tf, [
            (c = u.technicalData) != null && c.manufacturer ? (T(), L("tr", Rf, [
              If,
              p("th", Mf, z((s = u.technicalData) == null ? void 0 : s.manufacturer), 1)
            ])) : H("", !0),
            u.technicalData.model ? (T(), L("tr", zf, [
              Of,
              p("th", Pf, z(u.technicalData.model), 1)
            ])) : H("", !0),
            (a = u.technicalData) != null && a.manufacturerChassis ? (T(), L("tr", Lf, [
              Nf,
              p("th", Bf, z((l = u.technicalData) == null ? void 0 : l.manufacturerChassis), 1)
            ])) : H("", !0),
            (d = u.technicalData) != null && d.modelChassis ? (T(), L("tr", qf, [
              Hf,
              p("th", jf, z((m = u.technicalData) == null ? void 0 : m.modelChassis), 1)
            ])) : H("", !0),
            (_ = u.technicalData) != null && _.type ? (T(), L("tr", Uf, [
              Vf,
              p("th", $f, z((b = u.technicalData) == null ? void 0 : b.type), 1)
            ])) : H("", !0),
            p("tr", null, [
              Zf,
              p("th", Wf, z(u.isofixSeats ?? "-"), 1)
            ]),
            p("tr", null, [
              Gf,
              p("th", Kf, z(u.sittingPlaces), 1)
            ]),
            (S = u.technicalData) != null && S.grossVehicleWeight ? (T(), L("tr", Yf, [
              Jf,
              p("th", Xf, z(((O = u.technicalData) == null ? void 0 : O.grossVehicleWeight.split("_")[0]) === "higher" ? "über" : "bis") + " " + z((N = u.technicalData) == null ? void 0 : N.grossVehicleWeight.split("_")[1]) + " kg ", 1)
            ])) : H("", !0),
            (j = u.technicalData) != null && j.emptyWeight ? (T(), L("tr", Qf, [
              e1,
              p("th", t1, z((C = u.technicalData) == null ? void 0 : C.emptyWeight) + " kg", 1)
            ])) : H("", !0),
            (R = u.technicalData) != null && R.constructionYear ? (T(), L("tr", u1, [
              r1,
              p("th", n1, z((A = u.technicalData) == null ? void 0 : A.constructionYear), 1)
            ])) : H("", !0),
            p("tr", null, [
              o1,
              p("th", i1, z((I = u.technicalData) == null ? void 0 : I.length) + " cm", 1)
            ]),
            p("tr", null, [
              c1,
              p("th", s1, z((K = u.technicalData) == null ? void 0 : K.width) + " cm", 1)
            ]),
            p("tr", null, [
              a1,
              p("th", l1, z((ue = u.technicalData) == null ? void 0 : ue.height) + " cm", 1)
            ]),
            (Ce = u.technicalData) != null && Ce.power ? (T(), L("tr", f1, [
              d1,
              p("th", h1, z((Ee = u.technicalData) == null ? void 0 : Ee.power) + " PS", 1)
            ])) : H("", !0),
            (Le = u.technicalData) != null && Le.fuelType ? (T(), L("tr", p1, [
              b1,
              p("th", m1, z((We = u.technicalData) == null ? void 0 : We.fuelType), 1)
            ])) : H("", !0),
            (Ge = u.technicalData) != null && Ge.modeOfDrive ? (T(), L("tr", _1, [
              x1,
              p("th", g1, z(((Ke = u.technicalData) == null ? void 0 : Ke.modeOfDrive) === "2wheel" && "Zweirad"), 1)
            ])) : H("", !0),
            (Ae = u.technicalData) != null && Ae.numberOfGears ? (T(), L("tr", k1, [
              w1,
              p("th", y1, z((re = u.technicalData) == null ? void 0 : re.numberOfGears), 1)
            ])) : H("", !0),
            (J = u.technicalData) != null && J.transmission ? (T(), L("tr", v1, [
              C1,
              p("th", E1, z(((G = u.technicalData) == null ? void 0 : G.transmission) === "manual" ? "Manuell" : "Automatik"), 1)
            ])) : H("", !0),
            (Ne = u.technicalData) != null && Ne.fuelTankCapacity ? (T(), L("tr", A1, [
              D1,
              p("th", S1, z((_t = u.technicalData) == null ? void 0 : _t.fuelTankCapacity) + " Liter", 1)
            ])) : H("", !0),
            (Be = u.technicalData) != null && Be.freshWaterTank ? (T(), L("tr", F1, [
              T1,
              p("th", R1, z((ke = u.technicalData) == null ? void 0 : ke.freshWaterTankCapacity) + " Liter", 1)
            ])) : H("", !0),
            (jt = u.technicalData) != null && jt.wasteWaterTank ? (T(), L("tr", I1, [
              M1,
              p("th", z1, z((du = u.technicalData) == null ? void 0 : du.wasteWaterTankCapacity) + " Liter", 1)
            ])) : H("", !0),
            (hu = u.technicalData) != null && hu.axis ? (T(), L("tr", O1, [
              P1,
              p("th", L1, z((De = u.technicalData) == null ? void 0 : De.axis), 1)
            ])) : H("", !0),
            (xt = u.technicalData) != null && xt.tyresWidth && ((Dt = u.technicalData) != null && Dt.tyresRelation) && ((Ut = u.technicalData) != null && Ut.tyresType) && u.technicalData.tyresDiameter && u.technicalData.tyresSpeedIndex ? (T(), L("tr", N1, [
              B1,
              p("th", q1, z((Ye = u.technicalData) == null ? void 0 : Ye.tyresWidth) + "/" + z((St = u.technicalData) == null ? void 0 : St.tyresRelation) + " " + z((Ft = u.technicalData) == null ? void 0 : Ft.tyresType) + " " + z((f = u.technicalData) == null ? void 0 : f.tyresDiameter) + " " + z((h = u.technicalData) == null ? void 0 : h.tyresSpeedIndex), 1)
            ])) : H("", !0),
            (x = u.technicalData) != null && x.consumptionPer100km ? (T(), L("tr", H1, [
              j1,
              p("th", U1, z((g = u.technicalData) == null ? void 0 : g.consumptionPer100km) + " L/100km", 1)
            ])) : H("", !0),
            (k = u.technicalData) != null && k.emissionStandard ? (T(), L("tr", V1, [
              $1,
              p("th", Z1, z((v = u.technicalData) == null ? void 0 : v.emissionStandard), 1)
            ])) : H("", !0),
            (D = u.technicalData) != null && D.environmentalBadge ? (T(), L("tr", W1, [
              G1,
              p("th", K1, [
                ((y = u.technicalData) == null ? void 0 : y.environmentalBadge) === "green" ? (T(), L("span", Y1, "Grün")) : H("", !0),
                ((E = u.technicalData) == null ? void 0 : E.environmentalBadge) === "yellow" ? (T(), L("span", J1, "Gelb")) : H("", !0),
                ((w = u.technicalData) == null ? void 0 : w.environmentalBadge) === "red" ? (T(), L("span", X1, "Rot")) : H("", !0)
              ])
            ])) : H("", !0),
            (F = u.technicalData) != null && F.capacityLoading ? (T(), L("tr", Q1, [
              ed,
              p("th", td, z((P = u.technicalData) == null ? void 0 : P.capacityLoading) + " L", 1)
            ])) : H("", !0),
            (M = u.technicalData) != null && M.sizeSittingSide ? (T(), L("tr", ud, [
              rd,
              p("th", nd, z((B = u.technicalData) == null ? void 0 : B.sizeSittingSide), 1)
            ])) : H("", !0),
            (V = u.technicalData) != null && V.sizeLoadingOpening ? (T(), L("tr", od, [
              id,
              p("th", cd, z((Z = u.technicalData) == null ? void 0 : Z.sizeLoadingOpening), 1)
            ])) : H("", !0),
            (Y = u.technicalData) != null && Y.bedSize ? (T(), L("tr", sd, [
              ad,
              p("th", ld, z((te = u.technicalData) == null ? void 0 : te.bedSize), 1)
            ])) : H("", !0),
            (pe = u.technicalData) != null && pe.cornerBedSize ? (T(), L("tr", fd, [
              dd,
              p("th", hd, z((Je = u.technicalData) == null ? void 0 : Je.cornerBedSize), 1)
            ])) : H("", !0),
            (Vt = u.technicalData) != null && Vt.mainBedSize ? (T(), L("tr", pd, [
              bd,
              p("th", md, z((ut = u.technicalData) == null ? void 0 : ut.mainBedSize), 1)
            ])) : H("", !0),
            ($t = u.technicalData) != null && $t.bankSize ? (T(), L("tr", _d, [
              xd,
              p("th", gd, z((se = u.technicalData) == null ? void 0 : se.bankSize), 1)
            ])) : H("", !0),
            (we = u.technicalData) != null && we.batteryCapacity ? (T(), L("tr", kd, [
              wd,
              p("th", yd, z((Zt = u.technicalData) == null ? void 0 : Zt.batteryCapacity) + " Ah", 1)
            ])) : H("", !0),
            (nn = u.technicalData) != null && nn.towingCapacity ? (T(), L("tr", vd, [
              Cd,
              p("th", Ed, z((on = u.technicalData) == null ? void 0 : on.towingCapacity) + " kg", 1)
            ])) : H("", !0),
            (cn = u.technicalData) != null && cn.fridgeVolume ? (T(), L("tr", Ad, [
              Dd,
              p("th", Sd, z((sn = u.technicalData) == null ? void 0 : sn.fridgeVolume) + " Liter", 1)
            ])) : H("", !0)
          ])
        ])
      ];
    }),
    _: 1
  });
}
const Td = /* @__PURE__ */ mt(Af, [["render", Fd]]), Rd = {
  name: "FirstSection",
  props: {
    location: {
      type: String,
      required: !0,
      default: ""
    },
    maxSeats: {
      type: Number,
      required: !0,
      default: 0
    },
    maxBeds: {
      type: Number,
      required: !0,
      default: 0
    },
    petsAllowed: {
      type: Boolean,
      required: !0,
      default: !1
    },
    grossVehicleWeight: {
      type: String,
      required: !0,
      default: ""
    },
    onlineBookable: {
      type: Boolean,
      required: !0,
      default: !1
    }
  },
  setup(e) {
    return console.log(e), {
      driver_license: Gr(() => e.grossVehicleWeight.split("_")[0] === "higher" ? "Führerscheinklasse C1" : "Führerscheinklasse B")
    };
  }
}, Id = { class: "grid w-full gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-6 text-center font-semibold" }, Md = { class: "w-full gap-2 flex flex-col items-center" }, zd = /* @__PURE__ */ p("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  fill: "none",
  viewBox: "0 0 24 24",
  "stroke-width": "1.5",
  stroke: "currentColor",
  class: "w-10 h-10 text-secondary-braun"
}, [
  /* @__PURE__ */ p("path", {
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    d: "M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
  }),
  /* @__PURE__ */ p("path", {
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    d: "M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
  })
], -1), Od = { class: "w-full gap-2 flex flex-col items-center" }, Pd = /* @__PURE__ */ p("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  fill: "none",
  viewBox: "0 0 24 24",
  "stroke-width": "1.5",
  stroke: "currentColor",
  class: "w-10 h-10 text-secondary-braun"
}, [
  /* @__PURE__ */ p("path", {
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    d: "M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
  })
], -1), Ld = { class: "w-full gap-2 flex flex-col items-center" }, Nd = /* @__PURE__ */ p("svg", {
  "aria-hidden": "true",
  focusable: "false",
  "data-prefix": "fas",
  "data-icon": "bed",
  class: "w-10 h-10 text-secondary-braun",
  role: "img",
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 512",
  color: "#cbc5b9"
}, [
  /* @__PURE__ */ p("path", {
    fill: "currentColor",
    d: "M176 256c44.11 0 80-35.89 80-80s-35.89-80-80-80-80 35.89-80 80 35.89 80 80 80zm352-128H304c-8.84 0-16 7.16-16 16v144H64V80c0-8.84-7.16-16-16-16H16C7.16 64 0 71.16 0 80v352c0 8.84 7.16 16 16 16h32c8.84 0 16-7.16 16-16v-48h512v48c0 8.84 7.16 16 16 16h32c8.84 0 16-7.16 16-16V240c0-61.86-50.14-112-112-112z"
  })
], -1), Bd = { class: "w-full gap-2 flex flex-col items-center" }, qd = /* @__PURE__ */ p("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  fill: "none",
  viewBox: "0 0 24 24",
  "stroke-width": "1.5",
  stroke: "currentColor",
  class: "w-10 h-10 text-secondary-braun"
}, [
  /* @__PURE__ */ p("path", {
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    d: "M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Zm6-10.125a1.875 1.875 0 1 1-3.75 0 1.875 1.875 0 0 1 3.75 0Zm1.294 6.336a6.721 6.721 0 0 1-3.17.789 6.721 6.721 0 0 1-3.168-.789 3.376 3.376 0 0 1 6.338 0Z"
  })
], -1), Hd = {
  key: 0,
  class: "w-full gap-2 flex flex-col items-center"
}, jd = /* @__PURE__ */ p("svg", {
  "aria-hidden": "true",
  focusable: "false",
  "data-prefix": "fas",
  "data-icon": "paw",
  class: "w-10 h-10 text-secondary-braun",
  role: "img",
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 512 512",
  color: "#cbc5b9"
}, [
  /* @__PURE__ */ p("path", {
    fill: "currentColor",
    d: "M256 224c-79.41 0-192 122.76-192 200.25 0 34.9 26.81 55.75 71.74 55.75 48.84 0 81.09-25.08 120.26-25.08 39.51 0 71.85 25.08 120.26 25.08 44.93 0 71.74-20.85 71.74-55.75C448 346.76 335.41 224 256 224zm-147.28-12.61c-10.4-34.65-42.44-57.09-71.56-50.13-29.12 6.96-44.29 40.69-33.89 75.34 10.4 34.65 42.44 57.09 71.56 50.13 29.12-6.96 44.29-40.69 33.89-75.34zm84.72-20.78c30.94-8.14 46.42-49.94 34.58-93.36s-46.52-72.01-77.46-63.87-46.42 49.94-34.58 93.36c11.84 43.42 46.53 72.02 77.46 63.87zm281.39-29.34c-29.12-6.96-61.15 15.48-71.56 50.13-10.4 34.65 4.77 68.38 33.89 75.34 29.12 6.96 61.15-15.48 71.56-50.13 10.4-34.65-4.77-68.38-33.89-75.34zm-156.27 29.34c30.94 8.14 65.62-20.45 77.46-63.87 11.84-43.42-3.64-85.21-34.58-93.36s-65.62 20.45-77.46 63.87c-11.84 43.42 3.64 85.22 34.58 93.36z"
  })
], -1), Ud = {
  key: 1,
  class: "w-full gap-2 flex flex-col items-center"
}, Vd = /* @__PURE__ */ p("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  fill: "none",
  viewBox: "0 0 24 24",
  "stroke-width": "1.5",
  stroke: "currentColor",
  class: "w-10 h-10 text-secondary-braun"
}, [
  /* @__PURE__ */ p("path", {
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    d: "M15.042 21.672 13.684 16.6m0 0-2.51 2.225.569-9.47 5.227 7.917-3.286-.672ZM12 2.25V4.5m5.834.166-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243-1.59-1.59"
  })
], -1);
function $d(e, t, u, r, n, o) {
  return T(), L("div", Id, [
    p("div", Md, [
      zd,
      wt(" " + z(u.location), 1)
    ]),
    p("div", Od, [
      Pd,
      wt(" " + z(u.maxSeats), 1)
    ]),
    p("div", Ld, [
      Nd,
      wt(" " + z(u.maxBeds), 1)
    ]),
    p("div", Bd, [
      qd,
      wt(" " + z(r.driver_license), 1)
    ]),
    u.petsAllowed ? (T(), L("div", Hd, [
      jd,
      wt(" Haustiere erlaubt ")
    ])) : H("", !0),
    u.onlineBookable ? (T(), L("div", Ud, [
      Vd,
      wt(" Direkt buchbar ")
    ])) : H("", !0)
  ]);
}
const Zd = /* @__PURE__ */ mt(Rd, [["render", $d]]), Wd = ':root,[data-theme]{background-color:var(--fallback-b1,oklch(var(--b1)/1));color:var(--fallback-bc,oklch(var(--bc)/1))}@supports not (color: oklch(0 0 0)){:root{color-scheme:light;--fallback-p: #491eff;--fallback-pc: #d4dbff;--fallback-s: #ff41c7;--fallback-sc: #fff9fc;--fallback-a: #00cfbd;--fallback-ac: #00100d;--fallback-n: #2b3440;--fallback-nc: #d7dde4;--fallback-b1: #ffffff;--fallback-b2: #e5e6e6;--fallback-b3: #e5e6e6;--fallback-bc: #1f2937;--fallback-in: #00b3f0;--fallback-inc: #000000;--fallback-su: #00ca92;--fallback-suc: #000000;--fallback-wa: #ffc22d;--fallback-wac: #000000;--fallback-er: #ff6f70;--fallback-erc: #000000 }@media (prefers-color-scheme: dark){:root{color-scheme:dark;--fallback-p: #7582ff;--fallback-pc: #050617;--fallback-s: #ff71cf;--fallback-sc: #190211;--fallback-a: #00c7b5;--fallback-ac: #000e0c;--fallback-n: #2a323c;--fallback-nc: #a6adbb;--fallback-b1: #1d232a;--fallback-b2: #191e24;--fallback-b3: #15191e;--fallback-bc: #a6adbb;--fallback-in: #00b3f0;--fallback-inc: #000000;--fallback-su: #00ca92;--fallback-suc: #000000;--fallback-wa: #ffc22d;--fallback-wac: #000000;--fallback-er: #ff6f70;--fallback-erc: #000000 }}}html{-webkit-tap-highlight-color:transparent}:root{color-scheme:light;--in: .7206 .191 231.6;--su: 64.8% .15 160;--wa: .8471 .199 83.87;--er: .7176 .221 22.18;--pc: .89824 .06192 275.75;--ac: .15352 .0368 183.61;--inc: 0 0 0;--suc: 0 0 0;--wac: 0 0 0;--erc: 0 0 0;--rounded-box: 1rem;--rounded-btn: .5rem;--rounded-badge: 1.9rem;--animation-btn: .25s;--animation-input: .2s;--btn-focus-scale: .95;--border-btn: 1px;--tab-border: 1px;--tab-radius: .5rem;--p: .4912 .3096 275.75;--s: .6971 .329 342.55;--sc: .9871 .0106 342.55;--a: .7676 .184 183.61;--n: .321785 .02476 255.701624;--nc: .894994 .011585 252.096176;--b1: 1 0 0;--b2: .961151 0 0;--b3: .924169 .00108 197.137559;--bc: .278078 .029596 256.847952 }[data-theme=light]{color-scheme:light;--in: .7206 .191 231.6;--su: 64.8% .15 160;--wa: .8471 .199 83.87;--er: .7176 .221 22.18;--pc: .89824 .06192 275.75;--ac: .15352 .0368 183.61;--inc: 0 0 0;--suc: 0 0 0;--wac: 0 0 0;--erc: 0 0 0;--rounded-box: 1rem;--rounded-btn: .5rem;--rounded-badge: 1.9rem;--animation-btn: .25s;--animation-input: .2s;--btn-focus-scale: .95;--border-btn: 1px;--tab-border: 1px;--tab-radius: .5rem;--p: .4912 .3096 275.75;--s: .6971 .329 342.55;--sc: .9871 .0106 342.55;--a: .7676 .184 183.61;--n: .321785 .02476 255.701624;--nc: .894994 .011585 252.096176;--b1: 1 0 0;--b2: .961151 0 0;--b3: .924169 .00108 197.137559;--bc: .278078 .029596 256.847952 }[data-theme=dark]{color-scheme:dark;--in: .7206 .191 231.6;--su: 64.8% .15 160;--wa: .8471 .199 83.87;--er: .7176 .221 22.18;--pc: .13138 .0392 275.75;--sc: .1496 .052 342.55;--ac: .14902 .0334 183.61;--inc: 0 0 0;--suc: 0 0 0;--wac: 0 0 0;--erc: 0 0 0;--rounded-box: 1rem;--rounded-btn: .5rem;--rounded-badge: 1.9rem;--animation-btn: .25s;--animation-input: .2s;--btn-focus-scale: .95;--border-btn: 1px;--tab-border: 1px;--tab-radius: .5rem;--p: .6569 .196 275.75;--s: .748 .26 342.55;--a: .7451 .167 183.61;--n: .313815 .021108 254.139175;--nc: .746477 .0216 264.435964;--b1: .253267 .015896 252.417568;--b2: .232607 .013807 253.100675;--b3: .211484 .01165 254.087939;--bc: .746477 .0216 264.435964 }*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: }.container{width:100%}@media (min-width: 640px){.container{max-width:640px}}@media (min-width: 768px){.container{max-width:768px}}@media (min-width: 1024px){.container{max-width:1024px}}@media (min-width: 1280px){.container{max-width:1280px}}@media (min-width: 1536px){.container{max-width:1536px}}@media (hover:hover){.label a:hover{--tw-text-opacity: 1;color:var(--fallback-bc,oklch(var(--bc)/var(--tw-text-opacity)))}.table tr.hover:hover,.table tr.hover:nth-child(2n):hover{--tw-bg-opacity: 1;background-color:var(--fallback-b2,oklch(var(--b2)/var(--tw-bg-opacity)))}}.checkbox{flex-shrink:0;--chkbg: var(--fallback-bc,oklch(var(--bc)/1));--chkfg: var(--fallback-b1,oklch(var(--b1)/1));height:1.5rem;width:1.5rem;cursor:pointer;-webkit-appearance:none;-moz-appearance:none;appearance:none;border-radius:var(--rounded-btn, .5rem);border-width:1px;border-color:var(--fallback-bc,oklch(var(--bc)/var(--tw-border-opacity)));--tw-border-opacity: .2 }.collapse:not(td):not(tr):not(colgroup){visibility:visible}.collapse{position:relative;display:grid;overflow:hidden;grid-template-rows:auto 0fr;transition:grid-template-rows .2s;width:100%;border-radius:var(--rounded-box, 1rem)}.collapse-title,.collapse>input[type=checkbox],.collapse>input[type=radio],.collapse-content{grid-column-start:1;grid-row-start:1}.collapse>input[type=checkbox],.collapse>input[type=radio]{-webkit-appearance:none;-moz-appearance:none;appearance:none;opacity:0}.collapse-content{visibility:hidden;grid-column-start:1;grid-row-start:2;min-height:0px;transition:visibility .2s;transition:padding .2s ease-out,background-color .2s ease-out;padding-left:1rem;padding-right:1rem;cursor:unset}.collapse[open],.collapse-open,.collapse:focus:not(.collapse-close){grid-template-rows:auto 1fr}.collapse:not(.collapse-close):has(>input[type=checkbox]:checked),.collapse:not(.collapse-close):has(>input[type=radio]:checked){grid-template-rows:auto 1fr}.collapse[open]>.collapse-content,.collapse-open>.collapse-content,.collapse:focus:not(.collapse-close)>.collapse-content,.collapse:not(.collapse-close)>input[type=checkbox]:checked~.collapse-content,.collapse:not(.collapse-close)>input[type=radio]:checked~.collapse-content{visibility:visible;min-height:-moz-fit-content;min-height:fit-content}.divider{display:flex;flex-direction:row;align-items:center;align-self:stretch;margin-top:1rem;margin-bottom:1rem;height:1rem;white-space:nowrap}.divider:before,.divider:after{height:.125rem;width:100%;flex-grow:1;--tw-content: "";content:var(--tw-content);background-color:var(--fallback-bc,oklch(var(--bc)/.1))}.label{display:flex;-webkit-user-select:none;-moz-user-select:none;user-select:none;align-items:center;justify-content:space-between;padding:.5rem .25rem}.input{flex-shrink:1;-webkit-appearance:none;-moz-appearance:none;appearance:none;height:3rem;padding-left:1rem;padding-right:1rem;font-size:1rem;line-height:2;line-height:1.5rem;border-radius:var(--rounded-btn, .5rem);border-width:1px;border-color:transparent;--tw-bg-opacity: 1;background-color:var(--fallback-b1,oklch(var(--b1)/var(--tw-bg-opacity)))}.link{cursor:pointer;text-decoration-line:underline}.range{height:1.5rem;width:100%;cursor:pointer;-moz-appearance:none;appearance:none;-webkit-appearance:none;--range-shdw: var(--fallback-bc,oklch(var(--bc)/1));overflow:hidden;border-radius:var(--rounded-box, 1rem);background-color:transparent}.range:focus{outline:none}.swap{position:relative;display:inline-grid;-webkit-user-select:none;-moz-user-select:none;user-select:none;place-content:center;cursor:pointer}.swap>*{grid-column-start:1;grid-row-start:1;transition-duration:.3s;transition-timing-function:cubic-bezier(0,0,.2,1);transition-property:transform,opacity}.swap input{-webkit-appearance:none;-moz-appearance:none;appearance:none}.swap .swap-on,.swap .swap-indeterminate,.swap input:indeterminate~.swap-on{opacity:0}.swap input:checked~.swap-off,.swap-active .swap-off,.swap input:indeterminate~.swap-off{opacity:0}.swap input:checked~.swap-on,.swap-active .swap-on,.swap input:indeterminate~.swap-indeterminate{opacity:1}.table{position:relative;width:100%;border-radius:var(--rounded-box, 1rem);text-align:left;font-size:.875rem;line-height:1.25rem}.table :where(.table-pin-rows thead tr){position:sticky;top:0;z-index:1;--tw-bg-opacity: 1;background-color:var(--fallback-b1,oklch(var(--b1)/var(--tw-bg-opacity)))}.table :where(.table-pin-rows tfoot tr){position:sticky;bottom:0;z-index:1;--tw-bg-opacity: 1;background-color:var(--fallback-b1,oklch(var(--b1)/var(--tw-bg-opacity)))}.table :where(.table-pin-cols tr th){position:sticky;left:0;right:0;--tw-bg-opacity: 1;background-color:var(--fallback-b1,oklch(var(--b1)/var(--tw-bg-opacity)))}.toggle{flex-shrink:0;--tglbg: var(--fallback-b1,oklch(var(--b1)/1));--handleoffset: 1.5rem;--handleoffsetcalculator: calc(var(--handleoffset) * -1);--togglehandleborder: 0 0;height:1.5rem;width:3rem;cursor:pointer;-webkit-appearance:none;-moz-appearance:none;appearance:none;border-radius:var(--rounded-badge, 1.9rem);border-width:1px;border-color:currentColor;background-color:currentColor;color:var(--fallback-bc,oklch(var(--bc)/.5));transition:background,box-shadow var(--animation-input, .2s) ease-out;box-shadow:var(--handleoffsetcalculator) 0 0 2px var(--tglbg) inset,0 0 0 2px var(--tglbg) inset,var(--togglehandleborder)}.btm-nav>* .label{font-size:1rem;line-height:1.5rem}@supports not (color: oklch(0 0 0)){.prose :where(code):not(:where([class~=not-prose] *,pre *)){background-color:var(--fallback-b3,oklch(var(--b3)/1))}}@keyframes button-pop{0%{transform:scale(var(--btn-focus-scale, .98))}40%{transform:scale(1.02)}to{transform:scale(1)}}.checkbox:focus{box-shadow:none}.checkbox:focus-visible{outline-style:solid;outline-width:2px;outline-offset:2px;outline-color:var(--fallback-bc,oklch(var(--bc)/1))}.checkbox:checked,.checkbox[checked=true],.checkbox[aria-checked=true]{background-repeat:no-repeat;animation:checkmark var(--animation-input, .2s) ease-out;background-color:var(--chkbg);background-image:linear-gradient(-45deg,transparent 65%,var(--chkbg) 65.99%),linear-gradient(45deg,transparent 75%,var(--chkbg) 75.99%),linear-gradient(-45deg,var(--chkbg) 40%,transparent 40.99%),linear-gradient(45deg,var(--chkbg) 30%,var(--chkfg) 30.99%,var(--chkfg) 40%,transparent 40.99%),linear-gradient(-45deg,var(--chkfg) 50%,var(--chkbg) 50.99%)}.checkbox:indeterminate{--tw-bg-opacity: 1;background-color:var(--fallback-bc,oklch(var(--bc)/var(--tw-bg-opacity)));background-repeat:no-repeat;animation:checkmark var(--animation-input, .2s) ease-out;background-image:linear-gradient(90deg,transparent 80%,var(--chkbg) 80%),linear-gradient(-90deg,transparent 80%,var(--chkbg) 80%),linear-gradient(0deg,var(--chkbg) 43%,var(--chkfg) 43%,var(--chkfg) 57%,var(--chkbg) 57%)}.checkbox:disabled{cursor:not-allowed;border-color:transparent;--tw-bg-opacity: 1;background-color:var(--fallback-bc,oklch(var(--bc)/var(--tw-bg-opacity)));opacity:.2}@keyframes checkmark{0%{background-position-y:5px}50%{background-position-y:-2px}to{background-position-y:0}}details.collapse{width:100%}details.collapse summary{position:relative;display:block;outline:2px solid transparent;outline-offset:2px}details.collapse summary::-webkit-details-marker{display:none}.collapse:focus-visible{outline-style:solid;outline-width:2px;outline-offset:2px;outline-color:var(--fallback-bc,oklch(var(--bc)/1))}.collapse:has(.collapse-title:focus-visible),.collapse:has(>input[type=checkbox]:focus-visible),.collapse:has(>input[type=radio]:focus-visible){outline-style:solid;outline-width:2px;outline-offset:2px;outline-color:var(--fallback-bc,oklch(var(--bc)/1))}.collapse-arrow>.collapse-title:after{position:absolute;display:block;height:.5rem;width:.5rem;--tw-translate-y: -100%;--tw-rotate: 45deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-timing-function:cubic-bezier(0,0,.2,1);transition-duration:.15s;transition-duration:.2s;top:1.9rem;inset-inline-end:1.4rem;content:"";transform-origin:75% 75%;box-shadow:2px 2px;pointer-events:none}.collapse-plus>.collapse-title:after{position:absolute;display:block;height:.5rem;width:.5rem;transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-timing-function:cubic-bezier(0,0,.2,1);transition-duration:.3s;top:.9rem;inset-inline-end:1.4rem;content:"+";pointer-events:none}.collapse:not(.collapse-open):not(.collapse-close)>input[type=checkbox],.collapse:not(.collapse-open):not(.collapse-close)>input[type=radio]:not(:checked),.collapse:not(.collapse-open):not(.collapse-close)>.collapse-title{cursor:pointer}.collapse:focus:not(.collapse-open):not(.collapse-close):not(.collapse[open])>.collapse-title{cursor:unset}.collapse-title{position:relative}:where(.collapse>input[type=checkbox]),:where(.collapse>input[type=radio]){z-index:1}.collapse-title,:where(.collapse>input[type=checkbox]),:where(.collapse>input[type=radio]){width:100%;padding:1rem;padding-inline-end:3rem;min-height:3.75rem;transition:background-color .2s ease-out}.collapse[open]>:where(.collapse-content),.collapse-open>:where(.collapse-content),.collapse:focus:not(.collapse-close)>:where(.collapse-content),.collapse:not(.collapse-close)>:where(input[type=checkbox]:checked~.collapse-content),.collapse:not(.collapse-close)>:where(input[type=radio]:checked~.collapse-content){padding-bottom:1rem;transition:padding .2s ease-out,background-color .2s ease-out}.collapse[open].collapse-arrow>.collapse-title:after,.collapse-open.collapse-arrow>.collapse-title:after,.collapse-arrow:focus:not(.collapse-close)>.collapse-title:after,.collapse-arrow:not(.collapse-close)>input[type=checkbox]:checked~.collapse-title:after,.collapse-arrow:not(.collapse-close)>input[type=radio]:checked~.collapse-title:after{--tw-translate-y: -50%;--tw-rotate: 225deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.collapse[open].collapse-plus>.collapse-title:after,.collapse-open.collapse-plus>.collapse-title:after,.collapse-plus:focus:not(.collapse-close)>.collapse-title:after,.collapse-plus:not(.collapse-close)>input[type=checkbox]:checked~.collapse-title:after,.collapse-plus:not(.collapse-close)>input[type=radio]:checked~.collapse-title:after{content:"−"}.divider:not(:empty){gap:1rem}.input input:focus{outline:2px solid transparent;outline-offset:2px}.input[list]::-webkit-calendar-picker-indicator{line-height:1em}.input:focus,.input:focus-within{box-shadow:none;border-color:var(--fallback-bc,oklch(var(--bc)/.2));outline-style:solid;outline-width:2px;outline-offset:2px;outline-color:var(--fallback-bc,oklch(var(--bc)/.2))}.input-disabled,.input:disabled,.input[disabled]{cursor:not-allowed;--tw-border-opacity: 1;border-color:var(--fallback-b2,oklch(var(--b2)/var(--tw-border-opacity)));--tw-bg-opacity: 1;background-color:var(--fallback-b2,oklch(var(--b2)/var(--tw-bg-opacity)));color:var(--fallback-bc,oklch(var(--bc)/.4))}.input-disabled::-moz-placeholder,.input:disabled::-moz-placeholder,.input[disabled]::-moz-placeholder{color:var(--fallback-bc,oklch(var(--bc)/var(--tw-placeholder-opacity)));--tw-placeholder-opacity: .2 }.input-disabled::placeholder,.input:disabled::placeholder,.input[disabled]::placeholder{color:var(--fallback-bc,oklch(var(--bc)/var(--tw-placeholder-opacity)));--tw-placeholder-opacity: .2 }.input::-webkit-date-and-time-value{text-align:inherit}.link:focus{outline:2px solid transparent;outline-offset:2px}.link:focus-visible{outline:2px solid currentColor;outline-offset:2px}.mockup-browser .mockup-browser-toolbar .input{position:relative;margin-left:auto;margin-right:auto;display:block;height:1.75rem;width:24rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;--tw-bg-opacity: 1;background-color:var(--fallback-b2,oklch(var(--b2)/var(--tw-bg-opacity)));padding-left:2rem;direction:ltr}.mockup-browser .mockup-browser-toolbar .input:before{content:"";position:absolute;left:.5rem;top:50%;aspect-ratio:1 / 1;height:.75rem;--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));border-radius:9999px;border-width:2px;border-color:currentColor;opacity:.6}.mockup-browser .mockup-browser-toolbar .input:after{content:"";position:absolute;left:1.25rem;top:50%;height:.5rem;--tw-translate-y: 25%;--tw-rotate: -45deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));border-radius:9999px;border-width:1px;border-color:currentColor;opacity:.6}@keyframes modal-pop{0%{opacity:0}}@keyframes progress-loading{50%{background-position-x:-115%}}@keyframes radiomark{0%{box-shadow:0 0 0 12px var(--fallback-b1,oklch(var(--b1)/1)) inset,0 0 0 12px var(--fallback-b1,oklch(var(--b1)/1)) inset}50%{box-shadow:0 0 0 3px var(--fallback-b1,oklch(var(--b1)/1)) inset,0 0 0 3px var(--fallback-b1,oklch(var(--b1)/1)) inset}to{box-shadow:0 0 0 4px var(--fallback-b1,oklch(var(--b1)/1)) inset,0 0 0 4px var(--fallback-b1,oklch(var(--b1)/1)) inset}}.range:focus-visible::-webkit-slider-thumb{--focus-shadow: 0 0 0 6px var(--fallback-b1,oklch(var(--b1)/1)) inset, 0 0 0 2rem var(--range-shdw) inset }.range:focus-visible::-moz-range-thumb{--focus-shadow: 0 0 0 6px var(--fallback-b1,oklch(var(--b1)/1)) inset, 0 0 0 2rem var(--range-shdw) inset }.range::-webkit-slider-runnable-track{height:.5rem;width:100%;border-radius:var(--rounded-box, 1rem);background-color:var(--fallback-bc,oklch(var(--bc)/.1))}.range::-moz-range-track{height:.5rem;width:100%;border-radius:var(--rounded-box, 1rem);background-color:var(--fallback-bc,oklch(var(--bc)/.1))}.range::-webkit-slider-thumb{position:relative;height:1.5rem;width:1.5rem;border-radius:var(--rounded-box, 1rem);border-style:none;--tw-bg-opacity: 1;background-color:var(--fallback-b1,oklch(var(--b1)/var(--tw-bg-opacity)));-moz-appearance:none;appearance:none;-webkit-appearance:none;top:50%;color:var(--range-shdw);transform:translateY(-50%);--filler-size: 100rem;--filler-offset: .6rem;box-shadow:0 0 0 3px var(--range-shdw) inset,var(--focus-shadow, 0 0),calc(var(--filler-size) * -1 - var(--filler-offset)) 0 0 var(--filler-size)}.range::-moz-range-thumb{position:relative;height:1.5rem;width:1.5rem;border-radius:var(--rounded-box, 1rem);border-style:none;--tw-bg-opacity: 1;background-color:var(--fallback-b1,oklch(var(--b1)/var(--tw-bg-opacity)));top:50%;color:var(--range-shdw);--filler-size: 100rem;--filler-offset: .5rem;box-shadow:0 0 0 3px var(--range-shdw) inset,var(--focus-shadow, 0 0),calc(var(--filler-size) * -1 - var(--filler-offset)) 0 0 var(--filler-size)}@keyframes rating-pop{0%{transform:translateY(-.125em)}40%{transform:translateY(-.125em)}to{transform:translateY(0)}}@keyframes skeleton{0%{background-position:150%}to{background-position:-50%}}.swap-rotate .swap-on,.swap-rotate .swap-indeterminate,.swap-rotate input:indeterminate~.swap-on{--tw-rotate: 45deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.swap-rotate input:checked~.swap-off,.swap-active:where(.swap-rotate) .swap-off,.swap-rotate input:indeterminate~.swap-off{--tw-rotate: -45deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.swap-rotate input:checked~.swap-on,.swap-active:where(.swap-rotate) .swap-on,.swap-rotate input:indeterminate~.swap-indeterminate{--tw-rotate: 0deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.swap-flip{transform-style:preserve-3d;perspective:16em}.swap-flip .swap-on,.swap-flip .swap-indeterminate,.swap-flip input:indeterminate~.swap-on{transform:rotateY(180deg);backface-visibility:hidden;opacity:1}.swap-flip input:checked~.swap-off,.swap-active:where(.swap-flip) .swap-off,.swap-flip input:indeterminate~.swap-off{transform:rotateY(-180deg);backface-visibility:hidden;opacity:1}.swap-flip input:checked~.swap-on,.swap-active:where(.swap-flip) .swap-on,.swap-flip input:indeterminate~.swap-indeterminate{transform:rotateY(0)}:is([dir=rtl] .table){text-align:right}.table :where(th,td){padding:.75rem 1rem;vertical-align:middle}.table tr.active,.table tr.active:nth-child(2n),.table-zebra tbody tr:nth-child(2n){--tw-bg-opacity: 1;background-color:var(--fallback-b2,oklch(var(--b2)/var(--tw-bg-opacity)))}.table :where(thead,tbody) :where(tr:not(:last-child)),.table :where(thead,tbody) :where(tr:first-child:last-child){border-bottom-width:1px;--tw-border-opacity: 1;border-bottom-color:var(--fallback-b2,oklch(var(--b2)/var(--tw-border-opacity)))}.table :where(thead,tfoot){white-space:nowrap;font-size:.75rem;line-height:1rem;font-weight:700;color:var(--fallback-bc,oklch(var(--bc)/.6))}@keyframes toast-pop{0%{transform:scale(.9);opacity:0}to{transform:scale(1);opacity:1}}[dir=rtl] .toggle{--handleoffsetcalculator: calc(var(--handleoffset) * 1) }.toggle:focus-visible{outline-style:solid;outline-width:2px;outline-offset:2px;outline-color:var(--fallback-bc,oklch(var(--bc)/.2))}.toggle:hover{background-color:currentColor}.toggle:checked,.toggle[checked=true],.toggle[aria-checked=true]{background-image:none;--handleoffsetcalculator: var(--handleoffset);--tw-text-opacity: 1;color:var(--fallback-bc,oklch(var(--bc)/var(--tw-text-opacity)))}[dir=rtl] .toggle:checked,[dir=rtl] .toggle[checked=true],[dir=rtl] .toggle[aria-checked=true]{--handleoffsetcalculator: calc(var(--handleoffset) * -1) }.toggle:indeterminate{--tw-text-opacity: 1;color:var(--fallback-bc,oklch(var(--bc)/var(--tw-text-opacity)));box-shadow:calc(var(--handleoffset) / 2) 0 0 2px var(--tglbg) inset,calc(var(--handleoffset) / -2) 0 0 2px var(--tglbg) inset,0 0 0 2px var(--tglbg) inset}[dir=rtl] .toggle:indeterminate{box-shadow:calc(var(--handleoffset) / 2) 0 0 2px var(--tglbg) inset,calc(var(--handleoffset) / -2) 0 0 2px var(--tglbg) inset,0 0 0 2px var(--tglbg) inset}.toggle:disabled{cursor:not-allowed;--tw-border-opacity: 1;border-color:var(--fallback-bc,oklch(var(--bc)/var(--tw-border-opacity)));background-color:transparent;opacity:.3;--togglehandleborder: 0 0 0 3px var(--fallback-bc,oklch(var(--bc)/1)) inset, var(--handleoffsetcalculator) 0 0 3px var(--fallback-bc,oklch(var(--bc)/1)) inset }:root .prose{--tw-prose-body: var(--fallback-bc,oklch(var(--bc)/.8));--tw-prose-headings: var(--fallback-bc,oklch(var(--bc)/1));--tw-prose-lead: var(--fallback-bc,oklch(var(--bc)/1));--tw-prose-links: var(--fallback-bc,oklch(var(--bc)/1));--tw-prose-bold: var(--fallback-bc,oklch(var(--bc)/1));--tw-prose-counters: var(--fallback-bc,oklch(var(--bc)/1));--tw-prose-bullets: var(--fallback-bc,oklch(var(--bc)/.5));--tw-prose-hr: var(--fallback-bc,oklch(var(--bc)/.2));--tw-prose-quotes: var(--fallback-bc,oklch(var(--bc)/1));--tw-prose-quote-borders: var(--fallback-bc,oklch(var(--bc)/.2));--tw-prose-captions: var(--fallback-bc,oklch(var(--bc)/.5));--tw-prose-code: var(--fallback-bc,oklch(var(--bc)/1));--tw-prose-pre-code: var(--fallback-nc,oklch(var(--nc)/1));--tw-prose-pre-bg: var(--fallback-n,oklch(var(--n)/1));--tw-prose-th-borders: var(--fallback-bc,oklch(var(--bc)/.5));--tw-prose-td-borders: var(--fallback-bc,oklch(var(--bc)/.2)) }.prose :where(code):not(:where([class~=not-prose] *,pre *)){padding:1px 8px;border-radius:var(--rounded-badge);font-weight:initial;background-color:var(--fallback-bc,oklch(var(--bc)/.1))}.prose :where(code):not(:where([class~=not-prose],[class~=not-prose] *)):before,.prose :where(code):not(:where([class~=not-prose],[class~=not-prose] *)):after{display:none}.prose pre code{border-radius:0;padding:0}.prose :where(tbody tr,thead):not(:where([class~=not-prose] *)){border-bottom-color:var(--fallback-bc,oklch(var(--bc)/.2))}.collapse{visibility:collapse}.m-0{margin:0}.flex{display:flex}.table{display:table}.grid{display:grid}.h-10{height:2.5rem}.h-6{height:1.5rem}.h-8{height:2rem}.h-auto{height:auto}.h-fit{height:-moz-fit-content;height:fit-content}.min-h-0{min-height:0px}.w-10{width:2.5rem}.w-6{width:1.5rem}.w-8{width:2rem}.w-full{width:100%}.max-w-full{max-width:100%}.border-collapse{border-collapse:collapse}.cursor-pointer{cursor:pointer}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.items-center{align-items:center}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-2{gap:.5rem}.gap-4{gap:1rem}.gap-6{gap:1.5rem}.rounded-none{border-radius:0}.bg-gray-100{--tw-bg-opacity: 1;background-color:rgb(243 244 246 / var(--tw-bg-opacity))}.object-contain{-o-object-fit:contain;object-fit:contain}.p-0{padding:0}.p-2{padding:.5rem}.px-2{padding-left:.5rem;padding-right:.5rem}.py-4{padding-top:1rem;padding-bottom:1rem}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.capitalize{text-transform:capitalize}.text-gray-900{--tw-text-opacity: 1;color:rgb(17 24 39 / var(--tw-text-opacity))}.text-primary-blue{--tw-text-opacity: 1;color:rgb(9 135 197 / var(--tw-text-opacity))}.text-secondary-braun{--tw-text-opacity: 1;color:rgb(203 197 185 / var(--tw-text-opacity))}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1);--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}@media not all and (min-width: 640px){.max-sm\\:grid{display:grid}.max-sm\\:hidden{display:none}.max-sm\\:grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.max-sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.max-sm\\:text-lg{font-size:1.125rem;line-height:1.75rem}.max-sm\\:font-bold{font-weight:700}.max-sm\\:text-primary-braun{--tw-text-opacity: 1;color:rgb(107 63 18 / var(--tw-text-opacity))}.max-sm\\:before\\:font-bold:before{content:var(--tw-content);font-weight:700}.max-sm\\:before\\:capitalize:before{content:var(--tw-content);text-transform:capitalize}.max-sm\\:before\\:content-\\[attr\\(data-cell\\)\\]:before{--tw-content: attr(data-cell);content:var(--tw-content)}}@media (min-width: 640px){.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (min-width: 768px){.md\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}}@media (min-width: 1024px){.lg\\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}}.\\[\\&\\>\\*\\:nth-child\\(odd\\)\\]\\:bg-gray-100>*:nth-child(odd){--tw-bg-opacity: 1;background-color:rgb(243 244 246 / var(--tw-bg-opacity))}:host{--cf-linie: #e7e0d6;--cf-papier: #f6f4f0;--cf-titel: #2e2e30;--cf-text: #3f3b36;--cf-neben: #6b6864;display:block;font-family:CF Source Sans,Source Sans Pro,system-ui,-apple-system,Segoe UI,sans-serif;font-size:16px;line-height:1.5;color:var(--cf-text)}.container{background:transparent;color:var(--cf-text)}h1{font-family:CF Montserrat,Montserrat,CF Source Sans,sans-serif!important;font-weight:600!important;font-size:24px!important;line-height:1.25!important;color:var(--cf-titel)!important}.divider:before,.divider:after{background-color:var(--cf-linie)!important}.collapse{background:#fff!important;border:1px solid var(--cf-linie)!important;border-radius:12px!important;box-shadow:none!important;overflow:hidden}.collapse-title,.collapse-title>div{background:#fff!important;font-family:CF Montserrat,Montserrat,CF Source Sans,sans-serif;font-weight:600;font-size:18px!important;color:var(--cf-titel)}.collapse-title>div{padding-left:16px!important;padding-right:16px!important}tbody>tr:nth-child(odd){background:var(--cf-papier)!important}thead th{color:var(--cf-neben);font-weight:600}th{color:var(--cf-text)}.text-primary-blue{color:var(--cf-titel)!important;font-weight:600}th.text-primary-blue[data-cell="Preis pro Nacht"]{font-family:CF Montserrat,Montserrat,CF Source Sans,sans-serif}.text-secondary-braun,span.text-primary-blue{color:var(--cf-neben)!important;font-weight:400}.max-sm\\:text-primary-braun{color:var(--cf-titel)!important}.text-xl.font-semibold{font-family:CF Montserrat,Montserrat,CF Source Sans,sans-serif;font-size:20px!important;color:var(--cf-titel)}.prose{color:var(--cf-text)!important;font-size:16px;line-height:1.5;max-width:none}.prose h1,.prose h2,.prose h3,.prose h4,.prose strong{color:var(--cf-titel)!important}', Gd = {
  name: "VehicleDetails",
  components: {
    MarkdownSection: Xl,
    OpeningHours: cf,
    Seasons: xf,
    Overview: Ef,
    TechnicalDetails: Td,
    FirstSection: Zd
  },
  props: {
    vehicleId: {
      type: String,
      required: !0,
      default: ""
    }
  },
  setup(e) {
    const t = Xe(null), u = Xe(null), r = Xe(null), n = Xe(null), o = Xe(null), i = Xe(null), c = Xe(null), s = `https://www.camperfuchs.de/api/V1/articles/${e.vehicleId}/resolve`, a = async () => {
      var l;
      try {
        const m = await (await fetch(s)).json();
        t.value = m, u.value = (l = m.descriptions) == null ? void 0 : l.german, r.value = m.contractTerms, n.value = m.pickupAndReturnTimes, o.value = m.rates, i.value = m.minDays, c.value = m.seasons;
      } catch (d) {
        console.error("An error occurred while fetching the data:", d);
      }
    };
    return Vo(() => {
      a();
    }), {
      article: t,
      openingHours: n,
      contractTerms: r,
      rates: o,
      minDays: i,
      seasons: c,
      description: u
    };
  }
}, Kd = { class: "flex justify-center w-full" }, Yd = { class: "container flex flex-col gap-6 w-full text-left" }, Jd = { class: "p-0 m-0 text-xl" }, Xd = /* @__PURE__ */ p("div", { class: "divider p-0 m-0" }, null, -1);
function Qd(e, t, u, r, n, o) {
  var m;
  const i = Re("FirstSection"), c = Re("Seasons"), s = Re("MarkdownSection"), a = Re("Overview"), l = Re("TechnicalDetails"), d = Re("OpeningHours");
  return T(), L("div", Kd, [
    p("div", Yd, [
      p("h1", Jd, z((m = r.article) == null ? void 0 : m.title), 1),
      Xd,
      r.article ? (T(), me(i, {
        key: 0,
        location: r.article.location,
        maxSeats: r.article.maxSeats,
        maxBeds: r.article.maxBeds,
        petsAllowed: r.article.petsAllowed,
        grossVehicleWeight: r.article.technicalData.grossVehicleWeight,
        onlineBookable: r.article.onlineBookable
      }, null, 8, ["location", "maxSeats", "maxBeds", "petsAllowed", "grossVehicleWeight", "onlineBookable"])) : H("", !0),
      r.rates && r.minDays && r.seasons ? (T(), me(c, {
        key: 1,
        rates: r.rates,
        minDays: r.minDays,
        seasons: r.seasons
      }, null, 8, ["rates", "minDays", "seasons"])) : H("", !0),
      r.description ? (T(), me(s, {
        key: 2,
        text: r.description,
        title: "Detaillierte Beschreibung",
        isCollapsible: !1
      }, null, 8, ["text"])) : H("", !0),
      r.article ? (T(), me(a, {
        key: 3,
        features: r.article.features,
        vehicleId: r.article.id
      }, null, 8, ["features", "vehicleId"])) : H("", !0),
      r.article ? (T(), me(l, {
        key: 4,
        technicalData: r.article.technicalData,
        isofixSeats: r.article.isofixSeats,
        sittingPlaces: r.article.maxSeats
      }, null, 8, ["technicalData", "isofixSeats", "sittingPlaces"])) : H("", !0),
      r.openingHours ? (T(), me(d, {
        key: 5,
        openingHours: r.openingHours
      }, null, 8, ["openingHours"])) : H("", !0),
      r.contractTerms ? (T(), me(s, {
        key: 6,
        text: r.contractTerms,
        title: "Mietbedingungen"
      }, null, 8, ["text"])) : H("", !0)
    ])
  ]);
}
const eh = /* @__PURE__ */ mt(Gd, [["render", Qd], ["styles", [Wd]]]), th = /* @__PURE__ */ Zc(eh);
customElements.define("vehicle-details", th);
