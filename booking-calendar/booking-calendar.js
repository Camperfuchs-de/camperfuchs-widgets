function as(e, t) {
  const r = new Set(e.split(","));
  return t ? (n) => r.has(n.toLowerCase()) : (n) => r.has(n);
}
const Se = {}, Wr = [], ht = () => {
}, Uf = () => !1, Fa = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), os = (e) => e.startsWith("onUpdate:"), Be = Object.assign, ss = (e, t) => {
  const r = e.indexOf(t);
  r > -1 && e.splice(r, 1);
}, zf = Object.prototype.hasOwnProperty, ye = (e, t) => zf.call(e, t), le = Array.isArray, Kr = (e) => Ba(e) === "[object Map]", lc = (e) => Ba(e) === "[object Set]", ve = (e) => typeof e == "function", Re = (e) => typeof e == "string", on = (e) => typeof e == "symbol", Ie = (e) => e !== null && typeof e == "object", cc = (e) => (Ie(e) || ve(e)) && ve(e.then) && ve(e.catch), uc = Object.prototype.toString, Ba = (e) => uc.call(e), Wf = (e) => Ba(e).slice(8, -1), fc = (e) => Ba(e) === "[object Object]", is = (e) => Re(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, da = /* @__PURE__ */ as(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), ja = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (r) => t[r] || (t[r] = e(r));
}, Kf = /-(\w)/g, ft = ja((e) => e.replace(Kf, (t, r) => r ? r.toUpperCase() : "")), Gf = /\B([A-Z])/g, pt = ja(
  (e) => e.replace(Gf, "-$1").toLowerCase()
), Ha = ja((e) => e.charAt(0).toUpperCase() + e.slice(1)), va = ja((e) => e ? `on${Ha(e)}` : ""), cr = (e, t) => !Object.is(e, t), co = (e, t) => {
  for (let r = 0; r < e.length; r++)
    e[r](t);
}, Da = (e, t, r) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    value: r
  });
}, Vf = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, Io = (e) => {
  const t = Re(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let ri;
const dc = () => ri || (ri = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Ut(e) {
  if (le(e)) {
    const t = {};
    for (let r = 0; r < e.length; r++) {
      const n = e[r], a = Re(n) ? Jf(n) : Ut(n);
      if (a)
        for (const o in a)
          t[o] = a[o];
    }
    return t;
  } else if (Re(e) || Ie(e))
    return e;
}
const Qf = /;(?![^(]*\))/g, Zf = /:([^]+)/, qf = /\/\*[^]*?\*\//g;
function Jf(e) {
  const t = {};
  return e.replace(qf, "").split(Qf).forEach((r) => {
    if (r) {
      const n = r.split(Zf);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function ke(e) {
  let t = "";
  if (Re(e))
    t = e;
  else if (le(e))
    for (let r = 0; r < e.length; r++) {
      const n = ke(e[r]);
      n && (t += n + " ");
    }
  else if (Ie(e))
    for (const r in e)
      e[r] && (t += r + " ");
  return t.trim();
}
function In(e) {
  if (!e)
    return null;
  let { class: t, style: r } = e;
  return t && !Re(t) && (e.class = ke(t)), r && (e.style = Ut(r)), e;
}
const Xf = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", ed = /* @__PURE__ */ as(Xf);
function vc(e) {
  return !!e || e === "";
}
const Oe = (e) => Re(e) ? e : e == null ? "" : le(e) || Ie(e) && (e.toString === uc || !ve(e.toString)) ? JSON.stringify(e, pc, 2) : String(e), pc = (e, t) => t && t.__v_isRef ? pc(e, t.value) : Kr(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (r, [n, a], o) => (r[uo(n, o) + " =>"] = a, r),
    {}
  )
} : lc(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((r) => uo(r))
} : on(t) ? uo(t) : Ie(t) && !le(t) && !fc(t) ? String(t) : t, uo = (e, t = "") => {
  var r;
  return on(e) ? `Symbol(${(r = e.description) != null ? r : t})` : e;
};
let xt;
class td {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this.effects = [], this.cleanups = [], this.parent = xt, !t && xt && (this.index = (xt.scopes || (xt.scopes = [])).push(
      this
    ) - 1);
  }
  get active() {
    return this._active;
  }
  run(t) {
    if (this._active) {
      const r = xt;
      try {
        return xt = this, t();
      } finally {
        xt = r;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    xt = this;
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    xt = this.parent;
  }
  stop(t) {
    if (this._active) {
      let r, n;
      for (r = 0, n = this.effects.length; r < n; r++)
        this.effects[r].stop();
      for (r = 0, n = this.cleanups.length; r < n; r++)
        this.cleanups[r]();
      if (this.scopes)
        for (r = 0, n = this.scopes.length; r < n; r++)
          this.scopes[r].stop(!0);
      if (!this.detached && this.parent && !t) {
        const a = this.parent.scopes.pop();
        a && a !== this && (this.parent.scopes[this.index] = a, a.index = this.index);
      }
      this.parent = void 0, this._active = !1;
    }
  }
}
function rd(e, t = xt) {
  t && t.active && t.effects.push(e);
}
function nd() {
  return xt;
}
let Ar;
class ls {
  constructor(t, r, n, a) {
    this.fn = t, this.trigger = r, this.scheduler = n, this.active = !0, this.deps = [], this._dirtyLevel = 3, this._trackId = 0, this._runnings = 0, this._queryings = 0, this._depsLength = 0, rd(this, a);
  }
  get dirty() {
    if (this._dirtyLevel === 1) {
      this._dirtyLevel = 0, this._queryings++, Sr();
      for (const t of this.deps)
        if (t.computed && (ad(t.computed), this._dirtyLevel >= 2))
          break;
      Tr(), this._queryings--;
    }
    return this._dirtyLevel >= 2;
  }
  set dirty(t) {
    this._dirtyLevel = t ? 3 : 0;
  }
  run() {
    if (this._dirtyLevel = 0, !this.active)
      return this.fn();
    let t = ir, r = Ar;
    try {
      return ir = !0, Ar = this, this._runnings++, ni(this), this.fn();
    } finally {
      ai(this), this._runnings--, Ar = r, ir = t;
    }
  }
  stop() {
    var t;
    this.active && (ni(this), ai(this), (t = this.onStop) == null || t.call(this), this.active = !1);
  }
}
function ad(e) {
  return e.value;
}
function ni(e) {
  e._trackId++, e._depsLength = 0;
}
function ai(e) {
  if (e.deps && e.deps.length > e._depsLength) {
    for (let t = e._depsLength; t < e.deps.length; t++)
      hc(e.deps[t], e);
    e.deps.length = e._depsLength;
  }
}
function hc(e, t) {
  const r = e.get(t);
  r !== void 0 && t._trackId !== r && (e.delete(t), e.size === 0 && e.cleanup());
}
let ir = !0, $o = 0;
const gc = [];
function Sr() {
  gc.push(ir), ir = !1;
}
function Tr() {
  const e = gc.pop();
  ir = e === void 0 ? !0 : e;
}
function cs() {
  $o++;
}
function us() {
  for ($o--; !$o && So.length; )
    So.shift()();
}
function mc(e, t, r) {
  if (t.get(e) !== e._trackId) {
    t.set(e, e._trackId);
    const n = e.deps[e._depsLength];
    n !== t ? (n && hc(n, e), e.deps[e._depsLength++] = t) : e._depsLength++;
  }
}
const So = [];
function yc(e, t, r) {
  cs();
  for (const n of e.keys())
    if (!(!n.allowRecurse && n._runnings) && n._dirtyLevel < t && (!n._runnings || t !== 2)) {
      const a = n._dirtyLevel;
      n._dirtyLevel = t, a === 0 && (!n._queryings || t !== 2) && (n.trigger(), n.scheduler && So.push(n.scheduler));
    }
  us();
}
const bc = (e, t) => {
  const r = /* @__PURE__ */ new Map();
  return r.cleanup = e, r.computed = t, r;
}, _a = /* @__PURE__ */ new WeakMap(), kr = Symbol(""), To = Symbol("");
function lt(e, t, r) {
  if (ir && Ar) {
    let n = _a.get(e);
    n || _a.set(e, n = /* @__PURE__ */ new Map());
    let a = n.get(r);
    a || n.set(r, a = bc(() => n.delete(r))), mc(
      Ar,
      a
    );
  }
}
function zt(e, t, r, n, a, o) {
  const s = _a.get(e);
  if (!s)
    return;
  let i = [];
  if (t === "clear")
    i = [...s.values()];
  else if (r === "length" && le(e)) {
    const l = Number(n);
    s.forEach((c, u) => {
      (u === "length" || !on(u) && u >= l) && i.push(c);
    });
  } else
    switch (r !== void 0 && i.push(s.get(r)), t) {
      case "add":
        le(e) ? is(r) && i.push(s.get("length")) : (i.push(s.get(kr)), Kr(e) && i.push(s.get(To)));
        break;
      case "delete":
        le(e) || (i.push(s.get(kr)), Kr(e) && i.push(s.get(To)));
        break;
      case "set":
        Kr(e) && i.push(s.get(kr));
        break;
    }
  cs();
  for (const l of i)
    l && yc(
      l,
      3
    );
  us();
}
function od(e, t) {
  var r;
  return (r = _a.get(e)) == null ? void 0 : r.get(t);
}
const sd = /* @__PURE__ */ as("__proto__,__v_isRef,__isVue"), wc = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(on)
), oi = /* @__PURE__ */ id();
function id() {
  const e = {};
  return ["includes", "indexOf", "lastIndexOf"].forEach((t) => {
    e[t] = function(...r) {
      const n = be(this);
      for (let o = 0, s = this.length; o < s; o++)
        lt(n, "get", o + "");
      const a = n[t](...r);
      return a === -1 || a === !1 ? n[t](...r.map(be)) : a;
    };
  }), ["push", "pop", "shift", "unshift", "splice"].forEach((t) => {
    e[t] = function(...r) {
      Sr(), cs();
      const n = be(this)[t].apply(this, r);
      return us(), Tr(), n;
    };
  }), e;
}
function ld(e) {
  const t = be(this);
  return lt(t, "has", e), t.hasOwnProperty(e);
}
class Dc {
  constructor(t = !1, r = !1) {
    this._isReadonly = t, this._shallow = r;
  }
  get(t, r, n) {
    const a = this._isReadonly, o = this._shallow;
    if (r === "__v_isReactive")
      return !a;
    if (r === "__v_isReadonly")
      return a;
    if (r === "__v_isShallow")
      return o;
    if (r === "__v_raw")
      return n === (a ? o ? Dd : kc : o ? Ac : xc).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the reciever is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const s = le(t);
    if (!a) {
      if (s && ye(oi, r))
        return Reflect.get(oi, r, n);
      if (r === "hasOwnProperty")
        return ld;
    }
    const i = Reflect.get(t, r, n);
    return (on(r) ? wc.has(r) : sd(r)) || (a || lt(t, "get", r), o) ? i : Ye(i) ? s && is(r) ? i : i.value : Ie(i) ? a ? Cc(i) : sn(i) : i;
  }
}
class _c extends Dc {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, r, n, a) {
    let o = t[r];
    if (!this._shallow) {
      const l = qr(o);
      if (!Hr(n) && !qr(n) && (o = be(o), n = be(n)), !le(t) && Ye(o) && !Ye(n))
        return l ? !1 : (o.value = n, !0);
    }
    const s = le(t) && is(r) ? Number(r) < t.length : ye(t, r), i = Reflect.set(t, r, n, a);
    return t === be(a) && (s ? cr(n, o) && zt(t, "set", r, n) : zt(t, "add", r, n)), i;
  }
  deleteProperty(t, r) {
    const n = ye(t, r);
    t[r];
    const a = Reflect.deleteProperty(t, r);
    return a && n && zt(t, "delete", r, void 0), a;
  }
  has(t, r) {
    const n = Reflect.has(t, r);
    return (!on(r) || !wc.has(r)) && lt(t, "has", r), n;
  }
  ownKeys(t) {
    return lt(
      t,
      "iterate",
      le(t) ? "length" : kr
    ), Reflect.ownKeys(t);
  }
}
class cd extends Dc {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, r) {
    return !0;
  }
  deleteProperty(t, r) {
    return !0;
  }
}
const ud = /* @__PURE__ */ new _c(), fd = /* @__PURE__ */ new cd(), dd = /* @__PURE__ */ new _c(
  !0
), fs = (e) => e, Ua = (e) => Reflect.getPrototypeOf(e);
function Jn(e, t, r = !1, n = !1) {
  e = e.__v_raw;
  const a = be(e), o = be(t);
  r || (cr(t, o) && lt(a, "get", t), lt(a, "get", o));
  const { has: s } = Ua(a), i = n ? fs : r ? ps : Yn;
  if (s.call(a, t))
    return i(e.get(t));
  if (s.call(a, o))
    return i(e.get(o));
  e !== a && e.get(t);
}
function Xn(e, t = !1) {
  const r = this.__v_raw, n = be(r), a = be(e);
  return t || (cr(e, a) && lt(n, "has", e), lt(n, "has", a)), e === a ? r.has(e) : r.has(e) || r.has(a);
}
function ea(e, t = !1) {
  return e = e.__v_raw, !t && lt(be(e), "iterate", kr), Reflect.get(e, "size", e);
}
function si(e) {
  e = be(e);
  const t = be(this);
  return Ua(t).has.call(t, e) || (t.add(e), zt(t, "add", e, e)), this;
}
function ii(e, t) {
  t = be(t);
  const r = be(this), { has: n, get: a } = Ua(r);
  let o = n.call(r, e);
  o || (e = be(e), o = n.call(r, e));
  const s = a.call(r, e);
  return r.set(e, t), o ? cr(t, s) && zt(r, "set", e, t) : zt(r, "add", e, t), this;
}
function li(e) {
  const t = be(this), { has: r, get: n } = Ua(t);
  let a = r.call(t, e);
  a || (e = be(e), a = r.call(t, e)), n && n.call(t, e);
  const o = t.delete(e);
  return a && zt(t, "delete", e, void 0), o;
}
function ci() {
  const e = be(this), t = e.size !== 0, r = e.clear();
  return t && zt(e, "clear", void 0, void 0), r;
}
function ta(e, t) {
  return function(n, a) {
    const o = this, s = o.__v_raw, i = be(s), l = t ? fs : e ? ps : Yn;
    return !e && lt(i, "iterate", kr), s.forEach((c, u) => n.call(a, l(c), l(u), o));
  };
}
function ra(e, t, r) {
  return function(...n) {
    const a = this.__v_raw, o = be(a), s = Kr(o), i = e === "entries" || e === Symbol.iterator && s, l = e === "keys" && s, c = a[e](...n), u = r ? fs : t ? ps : Yn;
    return !t && lt(
      o,
      "iterate",
      l ? To : kr
    ), {
      // iterator protocol
      next() {
        const { value: f, done: d } = c.next();
        return d ? { value: f, done: d } : {
          value: i ? [u(f[0]), u(f[1])] : u(f),
          done: d
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function Jt(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function vd() {
  const e = {
    get(o) {
      return Jn(this, o);
    },
    get size() {
      return ea(this);
    },
    has: Xn,
    add: si,
    set: ii,
    delete: li,
    clear: ci,
    forEach: ta(!1, !1)
  }, t = {
    get(o) {
      return Jn(this, o, !1, !0);
    },
    get size() {
      return ea(this);
    },
    has: Xn,
    add: si,
    set: ii,
    delete: li,
    clear: ci,
    forEach: ta(!1, !0)
  }, r = {
    get(o) {
      return Jn(this, o, !0);
    },
    get size() {
      return ea(this, !0);
    },
    has(o) {
      return Xn.call(this, o, !0);
    },
    add: Jt("add"),
    set: Jt("set"),
    delete: Jt("delete"),
    clear: Jt("clear"),
    forEach: ta(!0, !1)
  }, n = {
    get(o) {
      return Jn(this, o, !0, !0);
    },
    get size() {
      return ea(this, !0);
    },
    has(o) {
      return Xn.call(this, o, !0);
    },
    add: Jt("add"),
    set: Jt("set"),
    delete: Jt("delete"),
    clear: Jt("clear"),
    forEach: ta(!0, !0)
  };
  return ["keys", "values", "entries", Symbol.iterator].forEach((o) => {
    e[o] = ra(
      o,
      !1,
      !1
    ), r[o] = ra(
      o,
      !0,
      !1
    ), t[o] = ra(
      o,
      !1,
      !0
    ), n[o] = ra(
      o,
      !0,
      !0
    );
  }), [
    e,
    r,
    t,
    n
  ];
}
const [
  pd,
  hd,
  gd,
  md
] = /* @__PURE__ */ vd();
function ds(e, t) {
  const r = t ? e ? md : gd : e ? hd : pd;
  return (n, a, o) => a === "__v_isReactive" ? !e : a === "__v_isReadonly" ? e : a === "__v_raw" ? n : Reflect.get(
    ye(r, a) && a in n ? r : n,
    a,
    o
  );
}
const yd = {
  get: /* @__PURE__ */ ds(!1, !1)
}, bd = {
  get: /* @__PURE__ */ ds(!1, !0)
}, wd = {
  get: /* @__PURE__ */ ds(!0, !1)
}, xc = /* @__PURE__ */ new WeakMap(), Ac = /* @__PURE__ */ new WeakMap(), kc = /* @__PURE__ */ new WeakMap(), Dd = /* @__PURE__ */ new WeakMap();
function _d(e) {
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
function xd(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : _d(Wf(e));
}
function sn(e) {
  return qr(e) ? e : vs(
    e,
    !1,
    ud,
    yd,
    xc
  );
}
function Ad(e) {
  return vs(
    e,
    !1,
    dd,
    bd,
    Ac
  );
}
function Cc(e) {
  return vs(
    e,
    !0,
    fd,
    wd,
    kc
  );
}
function vs(e, t, r, n, a) {
  if (!Ie(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const o = a.get(e);
  if (o)
    return o;
  const s = xd(e);
  if (s === 0)
    return e;
  const i = new Proxy(
    e,
    s === 2 ? n : r
  );
  return a.set(e, i), i;
}
function Gr(e) {
  return qr(e) ? Gr(e.__v_raw) : !!(e && e.__v_isReactive);
}
function qr(e) {
  return !!(e && e.__v_isReadonly);
}
function Hr(e) {
  return !!(e && e.__v_isShallow);
}
function Mc(e) {
  return Gr(e) || qr(e);
}
function be(e) {
  const t = e && e.__v_raw;
  return t ? be(t) : e;
}
function Oc(e) {
  return Da(e, "__v_skip", !0), e;
}
const Yn = (e) => Ie(e) ? sn(e) : e, ps = (e) => Ie(e) ? Cc(e) : e;
class Ic {
  constructor(t, r, n, a) {
    this._setter = r, this.dep = void 0, this.__v_isRef = !0, this.__v_isReadonly = !1, this.effect = new ls(
      () => t(this._value),
      () => Po(this, 1)
    ), this.effect.computed = this, this.effect.active = this._cacheable = !a, this.__v_isReadonly = n;
  }
  get value() {
    const t = be(this);
    return $c(t), (!t._cacheable || t.effect.dirty) && cr(t._value, t._value = t.effect.run()) && Po(t, 2), t._value;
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
function kd(e, t, r = !1) {
  let n, a;
  const o = ve(e);
  return o ? (n = e, a = ht) : (n = e.get, a = e.set), new Ic(n, a, o || !a, r);
}
function $c(e) {
  ir && Ar && (e = be(e), mc(
    Ar,
    e.dep || (e.dep = bc(
      () => e.dep = void 0,
      e instanceof Ic ? e : void 0
    ))
  ));
}
function Po(e, t = 3, r) {
  e = be(e);
  const n = e.dep;
  n && yc(
    n,
    t
  );
}
function Ye(e) {
  return !!(e && e.__v_isRef === !0);
}
function _e(e) {
  return Cd(e, !1);
}
function Cd(e, t) {
  return Ye(e) ? e : new Md(e, t);
}
class Md {
  constructor(t, r) {
    this.__v_isShallow = r, this.dep = void 0, this.__v_isRef = !0, this._rawValue = r ? t : be(t), this._value = r ? t : Yn(t);
  }
  get value() {
    return $c(this), this._value;
  }
  set value(t) {
    const r = this.__v_isShallow || Hr(t) || qr(t);
    t = r ? t : be(t), cr(t, this._rawValue) && (this._rawValue = t, this._value = r ? t : Yn(t), Po(this, 3));
  }
}
function S(e) {
  return Ye(e) ? e.value : e;
}
const Od = {
  get: (e, t, r) => S(Reflect.get(e, t, r)),
  set: (e, t, r, n) => {
    const a = e[t];
    return Ye(a) && !Ye(r) ? (a.value = r, !0) : Reflect.set(e, t, r, n);
  }
};
function Sc(e) {
  return Gr(e) ? e : new Proxy(e, Od);
}
function Id(e) {
  const t = le(e) ? new Array(e.length) : {};
  for (const r in e)
    t[r] = Tc(e, r);
  return t;
}
class $d {
  constructor(t, r, n) {
    this._object = t, this._key = r, this._defaultValue = n, this.__v_isRef = !0;
  }
  get value() {
    const t = this._object[this._key];
    return t === void 0 ? this._defaultValue : t;
  }
  set value(t) {
    this._object[this._key] = t;
  }
  get dep() {
    return od(be(this._object), this._key);
  }
}
class Sd {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0;
  }
  get value() {
    return this._getter();
  }
}
function pa(e, t, r) {
  return Ye(e) ? e : ve(e) ? new Sd(e) : Ie(e) && arguments.length > 1 ? Tc(e, t, r) : _e(e);
}
function Tc(e, t, r) {
  const n = e[t];
  return Ye(n) ? n : new $d(e, t, r);
}
function lr(e, t, r, n) {
  let a;
  try {
    a = n ? e(...n) : e();
  } catch (o) {
    za(o, t, r);
  }
  return a;
}
function mt(e, t, r, n) {
  if (ve(e)) {
    const o = lr(e, t, r, n);
    return o && cc(o) && o.catch((s) => {
      za(s, t, r);
    }), o;
  }
  const a = [];
  for (let o = 0; o < e.length; o++)
    a.push(mt(e[o], t, r, n));
  return a;
}
function za(e, t, r, n = !0) {
  const a = t ? t.vnode : null;
  if (t) {
    let o = t.parent;
    const s = t.proxy, i = `https://vuejs.org/errors/#runtime-${r}`;
    for (; o; ) {
      const c = o.ec;
      if (c) {
        for (let u = 0; u < c.length; u++)
          if (c[u](e, s, i) === !1)
            return;
      }
      o = o.parent;
    }
    const l = t.appContext.config.errorHandler;
    if (l) {
      lr(
        l,
        null,
        10,
        [e, s, i]
      );
      return;
    }
  }
  Td(e, r, a, n);
}
function Td(e, t, r, n = !0) {
  console.error(e);
}
let Nn = !1, Eo = !1;
const Qe = [];
let Pt = 0;
const Vr = [];
let Bt = null, wr = 0;
const Pc = /* @__PURE__ */ Promise.resolve();
let hs = null;
function _r(e) {
  const t = hs || Pc;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Pd(e) {
  let t = Pt + 1, r = Qe.length;
  for (; t < r; ) {
    const n = t + r >>> 1, a = Qe[n], o = Ln(a);
    o < e || o === e && a.pre ? t = n + 1 : r = n;
  }
  return t;
}
function gs(e) {
  (!Qe.length || !Qe.includes(
    e,
    Nn && e.allowRecurse ? Pt + 1 : Pt
  )) && (e.id == null ? Qe.push(e) : Qe.splice(Pd(e.id), 0, e), Ec());
}
function Ec() {
  !Nn && !Eo && (Eo = !0, hs = Pc.then(Nc));
}
function Ed(e) {
  const t = Qe.indexOf(e);
  t > Pt && Qe.splice(t, 1);
}
function Yd(e) {
  le(e) ? Vr.push(...e) : (!Bt || !Bt.includes(
    e,
    e.allowRecurse ? wr + 1 : wr
  )) && Vr.push(e), Ec();
}
function ui(e, t, r = Nn ? Pt + 1 : 0) {
  for (; r < Qe.length; r++) {
    const n = Qe[r];
    if (n && n.pre) {
      if (e && n.id !== e.uid)
        continue;
      Qe.splice(r, 1), r--, n();
    }
  }
}
function Yc(e) {
  if (Vr.length) {
    const t = [...new Set(Vr)];
    if (Vr.length = 0, Bt) {
      Bt.push(...t);
      return;
    }
    for (Bt = t, Bt.sort((r, n) => Ln(r) - Ln(n)), wr = 0; wr < Bt.length; wr++)
      Bt[wr]();
    Bt = null, wr = 0;
  }
}
const Ln = (e) => e.id == null ? 1 / 0 : e.id, Nd = (e, t) => {
  const r = Ln(e) - Ln(t);
  if (r === 0) {
    if (e.pre && !t.pre)
      return -1;
    if (t.pre && !e.pre)
      return 1;
  }
  return r;
};
function Nc(e) {
  Eo = !1, Nn = !0, Qe.sort(Nd);
  try {
    for (Pt = 0; Pt < Qe.length; Pt++) {
      const t = Qe[Pt];
      t && t.active !== !1 && lr(t, null, 14);
    }
  } finally {
    Pt = 0, Qe.length = 0, Yc(), Nn = !1, hs = null, (Qe.length || Vr.length) && Nc();
  }
}
function Ld(e, t, ...r) {
  if (e.isUnmounted)
    return;
  const n = e.vnode.props || Se;
  let a = r;
  const o = t.startsWith("update:"), s = o && t.slice(7);
  if (s && s in n) {
    const u = `${s === "modelValue" ? "model" : s}Modifiers`, { number: f, trim: d } = n[u] || Se;
    d && (a = r.map((h) => Re(h) ? h.trim() : h)), f && (a = r.map(Vf));
  }
  let i, l = n[i = va(t)] || // also try camelCase event handler (#2249)
  n[i = va(ft(t))];
  !l && o && (l = n[i = va(pt(t))]), l && mt(
    l,
    e,
    6,
    a
  );
  const c = n[i + "Once"];
  if (c) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[i])
      return;
    e.emitted[i] = !0, mt(
      c,
      e,
      6,
      a
    );
  }
}
function Lc(e, t, r = !1) {
  const n = t.emitsCache, a = n.get(e);
  if (a !== void 0)
    return a;
  const o = e.emits;
  let s = {}, i = !1;
  if (!ve(e)) {
    const l = (c) => {
      const u = Lc(c, t, !0);
      u && (i = !0, Be(s, u));
    };
    !r && t.mixins.length && t.mixins.forEach(l), e.extends && l(e.extends), e.mixins && e.mixins.forEach(l);
  }
  return !o && !i ? (Ie(e) && n.set(e, null), null) : (le(o) ? o.forEach((l) => s[l] = null) : Be(s, o), Ie(e) && n.set(e, s), s);
}
function Wa(e, t) {
  return !e || !Fa(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), ye(e, t[0].toLowerCase() + t.slice(1)) || ye(e, pt(t)) || ye(e, t));
}
let Ke = null, Rc = null;
function xa(e) {
  const t = Ke;
  return Ke = e, Rc = e && e.type.__scopeId || null, t;
}
function Le(e, t = Ke, r) {
  if (!t || e._n)
    return e;
  const n = (...a) => {
    n._d && _i(-1);
    const o = xa(t);
    let s;
    try {
      s = e(...a);
    } finally {
      xa(o), n._d && _i(1);
    }
    return s;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function fo(e) {
  const {
    type: t,
    vnode: r,
    proxy: n,
    withProxy: a,
    props: o,
    propsOptions: [s],
    slots: i,
    attrs: l,
    emit: c,
    render: u,
    renderCache: f,
    data: d,
    setupState: h,
    ctx: m,
    inheritAttrs: b
  } = e;
  let _, y;
  const z = xa(e);
  try {
    if (r.shapeFlag & 4) {
      const I = a || n, x = I;
      _ = Tt(
        u.call(
          x,
          I,
          f,
          o,
          h,
          d,
          m
        )
      ), y = l;
    } else {
      const I = t;
      _ = Tt(
        I.length > 1 ? I(
          o,
          { attrs: l, slots: i, emit: c }
        ) : I(
          o,
          null
          /* we know it doesn't need it */
        )
      ), y = t.props ? l : Rd(l);
    }
  } catch (I) {
    Tn.length = 0, za(I, e, 1), _ = ce(yt);
  }
  let Y = _;
  if (y && b !== !1) {
    const I = Object.keys(y), { shapeFlag: x } = Y;
    I.length && x & 7 && (s && I.some(os) && (y = Fd(
      y,
      s
    )), Y = ur(Y, y));
  }
  return r.dirs && (Y = ur(Y), Y.dirs = Y.dirs ? Y.dirs.concat(r.dirs) : r.dirs), r.transition && (Y.transition = r.transition), _ = Y, xa(z), _;
}
const Rd = (e) => {
  let t;
  for (const r in e)
    (r === "class" || r === "style" || Fa(r)) && ((t || (t = {}))[r] = e[r]);
  return t;
}, Fd = (e, t) => {
  const r = {};
  for (const n in e)
    (!os(n) || !(n.slice(9) in t)) && (r[n] = e[n]);
  return r;
};
function Bd(e, t, r) {
  const { props: n, children: a, component: o } = e, { props: s, children: i, patchFlag: l } = t, c = o.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (r && l >= 0) {
    if (l & 1024)
      return !0;
    if (l & 16)
      return n ? fi(n, s, c) : !!s;
    if (l & 8) {
      const u = t.dynamicProps;
      for (let f = 0; f < u.length; f++) {
        const d = u[f];
        if (s[d] !== n[d] && !Wa(c, d))
          return !0;
      }
    }
  } else
    return (a || i) && (!i || !i.$stable) ? !0 : n === s ? !1 : n ? s ? fi(n, s, c) : !0 : !!s;
  return !1;
}
function fi(e, t, r) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let a = 0; a < n.length; a++) {
    const o = n[a];
    if (t[o] !== e[o] && !Wa(r, o))
      return !0;
  }
  return !1;
}
function jd({ vnode: e, parent: t }, r) {
  if (r)
    for (; t; ) {
      const n = t.subTree;
      if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
        (e = t.vnode).el = r, t = t.parent;
      else
        break;
    }
}
const ms = "components", Hd = "directives";
function St(e, t) {
  return ys(ms, e, !0, t) || e;
}
const Fc = Symbol.for("v-ndc");
function Bc(e) {
  return Re(e) ? ys(ms, e, !1) || e : e || Fc;
}
function Ud(e) {
  return ys(Hd, e);
}
function ys(e, t, r = !0, n = !1) {
  const a = Ke || Ue;
  if (a) {
    const o = a.type;
    if (e === ms) {
      const i = Lv(
        o,
        !1
      );
      if (i && (i === t || i === ft(t) || i === Ha(ft(t))))
        return o;
    }
    const s = (
      // local registration
      // check instance[type] first which is resolved for options API
      di(a[e] || o[e], t) || // global registration
      di(a.appContext[e], t)
    );
    return !s && n ? o : s;
  }
}
function di(e, t) {
  return e && (e[t] || e[ft(t)] || e[Ha(ft(t))]);
}
const zd = (e) => e.__isSuspense;
function Wd(e, t) {
  t && t.pendingBranch ? le(e) ? t.effects.push(...e) : t.effects.push(e) : Yd(e);
}
const Kd = Symbol.for("v-scx"), Gd = () => Wt(Kd);
function jc(e, t) {
  return bs(e, null, t);
}
const na = {};
function je(e, t, r) {
  return bs(e, t, r);
}
function bs(e, t, {
  immediate: r,
  deep: n,
  flush: a,
  once: o,
  onTrack: s,
  onTrigger: i
} = Se) {
  var l;
  if (t && o) {
    const x = t;
    t = (...Z) => {
      x(...Z), I();
    };
  }
  const c = nd() === ((l = Ue) == null ? void 0 : l.scope) ? Ue : null;
  let u, f = !1, d = !1;
  if (Ye(e) ? (u = () => e.value, f = Hr(e)) : Gr(e) ? (u = Hr(e) || n === !1 ? () => jt(e, 1) : () => jt(e), f = !0) : le(e) ? (d = !0, f = e.some((x) => Gr(x) || Hr(x)), u = () => e.map((x) => {
    if (Ye(x))
      return x.value;
    if (Gr(x))
      return jt(x, Hr(x) || n === !1 ? 1 : void 0);
    if (ve(x))
      return lr(x, c, 2);
  })) : ve(e) ? t ? u = () => lr(e, c, 2) : u = () => {
    if (!(c && c.isUnmounted))
      return h && h(), mt(
        e,
        c,
        3,
        [m]
      );
  } : u = ht, t && n) {
    const x = u;
    u = () => jt(x());
  }
  let h, m = (x) => {
    h = Y.onStop = () => {
      lr(x, c, 4), h = Y.onStop = void 0;
    };
  }, b;
  if (Za)
    if (m = ht, t ? r && mt(t, c, 3, [
      u(),
      d ? [] : void 0,
      m
    ]) : u(), a === "sync") {
      const x = Gd();
      b = x.__watcherHandles || (x.__watcherHandles = []);
    } else
      return ht;
  let _ = d ? new Array(e.length).fill(na) : na;
  const y = () => {
    if (!(!Y.active || !Y.dirty))
      if (t) {
        const x = Y.run();
        (n || f || (d ? x.some((Z, W) => cr(Z, _[W])) : cr(x, _))) && (h && h(), mt(t, c, 3, [
          x,
          // pass undefined as the old value when it's changed for the first time
          _ === na ? void 0 : d && _[0] === na ? [] : _,
          m
        ]), _ = x);
      } else
        Y.run();
  };
  y.allowRecurse = !!t;
  let z;
  a === "sync" ? z = y : a === "post" ? z = () => at(y, c && c.suspense) : (y.pre = !0, c && (y.id = c.uid), z = () => gs(y));
  const Y = new ls(u, ht, z), I = () => {
    Y.stop(), c && c.scope && ss(c.scope.effects, Y);
  };
  return t ? r ? y() : _ = Y.run() : a === "post" ? at(
    Y.run.bind(Y),
    c && c.suspense
  ) : Y.run(), b && b.push(I), I;
}
function Vd(e, t, r) {
  const n = this.proxy, a = Re(e) ? e.includes(".") ? Hc(n, e) : () => n[e] : e.bind(n, n);
  let o;
  ve(t) ? o = t : (o = t.handler, r = t);
  const s = Ue;
  Jr(this);
  const i = bs(a, o.bind(n), r);
  return s ? Jr(s) : Mr(), i;
}
function Hc(e, t) {
  const r = t.split(".");
  return () => {
    let n = e;
    for (let a = 0; a < r.length && n; a++)
      n = n[r[a]];
    return n;
  };
}
function jt(e, t, r = 0, n) {
  if (!Ie(e) || e.__v_skip)
    return e;
  if (t && t > 0) {
    if (r >= t)
      return e;
    r++;
  }
  if (n = n || /* @__PURE__ */ new Set(), n.has(e))
    return e;
  if (n.add(e), Ye(e))
    jt(e.value, t, r, n);
  else if (le(e))
    for (let a = 0; a < e.length; a++)
      jt(e[a], t, r, n);
  else if (lc(e) || Kr(e))
    e.forEach((a) => {
      jt(a, t, r, n);
    });
  else if (fc(e))
    for (const a in e)
      jt(e[a], t, r, n);
  return e;
}
function Ur(e, t) {
  const r = Ke;
  if (r === null)
    return e;
  const n = qa(r) || r.proxy, a = e.dirs || (e.dirs = []);
  for (let o = 0; o < t.length; o++) {
    let [s, i, l, c = Se] = t[o];
    s && (ve(s) && (s = {
      mounted: s,
      updated: s
    }), s.deep && jt(i), a.push({
      dir: s,
      instance: n,
      value: i,
      oldValue: void 0,
      arg: l,
      modifiers: c
    }));
  }
  return e;
}
function hr(e, t, r, n) {
  const a = e.dirs, o = t && t.dirs;
  for (let s = 0; s < a.length; s++) {
    const i = a[s];
    o && (i.oldValue = o[s].value);
    let l = i.dir[n];
    l && (Sr(), mt(l, r, 8, [
      e.el,
      i,
      e,
      t
    ]), Tr());
  }
}
const rr = Symbol("_leaveCb"), aa = Symbol("_enterCb");
function Qd() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return Pr(() => {
    e.isMounted = !0;
  }), Gc(() => {
    e.isUnmounting = !0;
  }), e;
}
const vt = [Function, Array], Uc = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: vt,
  onEnter: vt,
  onAfterEnter: vt,
  onEnterCancelled: vt,
  // leave
  onBeforeLeave: vt,
  onLeave: vt,
  onAfterLeave: vt,
  onLeaveCancelled: vt,
  // appear
  onBeforeAppear: vt,
  onAppear: vt,
  onAfterAppear: vt,
  onAppearCancelled: vt
}, Zd = {
  name: "BaseTransition",
  props: Uc,
  setup(e, { slots: t }) {
    const r = Tv(), n = Qd();
    let a;
    return () => {
      const o = t.default && Wc(t.default(), !0);
      if (!o || !o.length)
        return;
      let s = o[0];
      if (o.length > 1) {
        for (const b of o)
          if (b.type !== yt) {
            s = b;
            break;
          }
      }
      const i = be(e), { mode: l } = i;
      if (n.isLeaving)
        return vo(s);
      const c = vi(s);
      if (!c)
        return vo(s);
      const u = Yo(
        c,
        i,
        n,
        r
      );
      No(c, u);
      const f = r.subTree, d = f && vi(f);
      let h = !1;
      const { getTransitionKey: m } = c.type;
      if (m) {
        const b = m();
        a === void 0 ? a = b : b !== a && (a = b, h = !0);
      }
      if (d && d.type !== yt && (!Dr(c, d) || h)) {
        const b = Yo(
          d,
          i,
          n,
          r
        );
        if (No(d, b), l === "out-in")
          return n.isLeaving = !0, b.afterLeave = () => {
            n.isLeaving = !1, r.update.active !== !1 && (r.effect.dirty = !0, r.update());
          }, vo(s);
        l === "in-out" && c.type !== yt && (b.delayLeave = (_, y, z) => {
          const Y = zc(
            n,
            d
          );
          Y[String(d.key)] = d, _[rr] = () => {
            y(), _[rr] = void 0, delete u.delayedLeave;
          }, u.delayedLeave = z;
        });
      }
      return s;
    };
  }
}, qd = Zd;
function zc(e, t) {
  const { leavingVNodes: r } = e;
  let n = r.get(t.type);
  return n || (n = /* @__PURE__ */ Object.create(null), r.set(t.type, n)), n;
}
function Yo(e, t, r, n) {
  const {
    appear: a,
    mode: o,
    persisted: s = !1,
    onBeforeEnter: i,
    onEnter: l,
    onAfterEnter: c,
    onEnterCancelled: u,
    onBeforeLeave: f,
    onLeave: d,
    onAfterLeave: h,
    onLeaveCancelled: m,
    onBeforeAppear: b,
    onAppear: _,
    onAfterAppear: y,
    onAppearCancelled: z
  } = t, Y = String(e.key), I = zc(r, e), x = (N, J) => {
    N && mt(
      N,
      n,
      9,
      J
    );
  }, Z = (N, J) => {
    const q = J[1];
    x(N, J), le(N) ? N.every((ae) => ae.length <= 1) && q() : N.length <= 1 && q();
  }, W = {
    mode: o,
    persisted: s,
    beforeEnter(N) {
      let J = i;
      if (!r.isMounted)
        if (a)
          J = b || i;
        else
          return;
      N[rr] && N[rr](
        !0
        /* cancelled */
      );
      const q = I[Y];
      q && Dr(e, q) && q.el[rr] && q.el[rr](), x(J, [N]);
    },
    enter(N) {
      let J = l, q = c, ae = u;
      if (!r.isMounted)
        if (a)
          J = _ || l, q = y || c, ae = z || u;
        else
          return;
      let A = !1;
      const V = N[aa] = (ue) => {
        A || (A = !0, ue ? x(ae, [N]) : x(q, [N]), W.delayedLeave && W.delayedLeave(), N[aa] = void 0);
      };
      J ? Z(J, [N, V]) : V();
    },
    leave(N, J) {
      const q = String(e.key);
      if (N[aa] && N[aa](
        !0
        /* cancelled */
      ), r.isUnmounting)
        return J();
      x(f, [N]);
      let ae = !1;
      const A = N[rr] = (V) => {
        ae || (ae = !0, J(), V ? x(m, [N]) : x(h, [N]), N[rr] = void 0, I[q] === e && delete I[q]);
      };
      I[q] = e, d ? Z(d, [N, A]) : A();
    },
    clone(N) {
      return Yo(N, t, r, n);
    }
  };
  return W;
}
function vo(e) {
  if (Ka(e))
    return e = ur(e), e.children = null, e;
}
function vi(e) {
  return Ka(e) ? (
    // #7121 ensure get the child component subtree in case
    // it's been replaced during HMR
    e.children ? e.children[0] : void 0
  ) : e;
}
function No(e, t) {
  e.shapeFlag & 6 && e.component ? No(e.component.subTree, t) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function Wc(e, t = !1, r) {
  let n = [], a = 0;
  for (let o = 0; o < e.length; o++) {
    let s = e[o];
    const i = r == null ? s.key : String(r) + String(s.key != null ? s.key : o);
    s.type === we ? (s.patchFlag & 128 && a++, n = n.concat(
      Wc(s.children, t, i)
    )) : (t || s.type !== yt) && n.push(i != null ? ur(s, { key: i }) : s);
  }
  if (a > 1)
    for (let o = 0; o < n.length; o++)
      n[o].patchFlag = -2;
  return n;
}
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function ze(e, t) {
  return ve(e) ? (
    // #8326: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Be({ name: e.name }, t, { setup: e })
  ) : e;
}
const $n = (e) => !!e.type.__asyncLoader, Ka = (e) => e.type.__isKeepAlive;
function Jd(e, t) {
  Kc(e, "a", t);
}
function Xd(e, t) {
  Kc(e, "da", t);
}
function Kc(e, t, r = Ue) {
  const n = e.__wdc || (e.__wdc = () => {
    let a = r;
    for (; a; ) {
      if (a.isDeactivated)
        return;
      a = a.parent;
    }
    return e();
  });
  if (Ga(t, n, r), r) {
    let a = r.parent;
    for (; a && a.parent; )
      Ka(a.parent.vnode) && ev(n, t, r, a), a = a.parent;
  }
}
function ev(e, t, r, n) {
  const a = Ga(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  Wn(() => {
    ss(n[t], a);
  }, r);
}
function Ga(e, t, r = Ue, n = !1) {
  if (r) {
    const a = r[e] || (r[e] = []), o = t.__weh || (t.__weh = (...s) => {
      if (r.isUnmounted)
        return;
      Sr(), Jr(r);
      const i = mt(t, r, e, s);
      return Mr(), Tr(), i;
    });
    return n ? a.unshift(o) : a.push(o), o;
  }
}
const Qt = (e) => (t, r = Ue) => (
  // post-create lifecycle registrations are noops during SSR (except for serverPrefetch)
  (!Za || e === "sp") && Ga(e, (...n) => t(...n), r)
), tv = Qt("bm"), Pr = Qt("m"), rv = Qt("bu"), nv = Qt("u"), Gc = Qt("bum"), Wn = Qt("um"), av = Qt("sp"), ov = Qt(
  "rtg"
), sv = Qt(
  "rtc"
);
function iv(e, t = Ue) {
  Ga("ec", e, t);
}
function ot(e, t, r, n) {
  let a;
  const o = r && r[n];
  if (le(e) || Re(e)) {
    a = new Array(e.length);
    for (let s = 0, i = e.length; s < i; s++)
      a[s] = t(e[s], s, void 0, o && o[s]);
  } else if (typeof e == "number") {
    a = new Array(e);
    for (let s = 0; s < e; s++)
      a[s] = t(s + 1, s, void 0, o && o[s]);
  } else if (Ie(e))
    if (e[Symbol.iterator])
      a = Array.from(
        e,
        (s, i) => t(s, i, void 0, o && o[i])
      );
    else {
      const s = Object.keys(e);
      a = new Array(s.length);
      for (let i = 0, l = s.length; i < l; i++) {
        const c = s[i];
        a[i] = t(e[c], c, i, o && o[i]);
      }
    }
  else
    a = [];
  return r && (r[n] = a), a;
}
function Kn(e, t, r = {}, n, a) {
  if (Ke.isCE || Ke.parent && $n(Ke.parent) && Ke.parent.isCE)
    return t !== "default" && (r.name = t), ce("slot", r, n && n());
  let o = e[t];
  o && o._c && (o._d = !1), U();
  const s = o && Vc(o(r)), i = Ge(
    we,
    {
      key: r.key || // slot content array of a dynamic conditional slot may have a branch
      // key attached in the `createSlots` helper, respect that
      s && s.key || `_${t}`
    },
    s || (n ? n() : []),
    s && e._ === 1 ? 64 : -2
  );
  return !a && i.scopeId && (i.slotScopeIds = [i.scopeId + "-s"]), o && o._c && (o._d = !0), i;
}
function Vc(e) {
  return e.some((t) => Ca(t) ? !(t.type === yt || t.type === we && !Vc(t.children)) : !0) ? e : null;
}
function lv(e, t) {
  const r = {};
  for (const n in e)
    r[t && /[A-Z]/.test(n) ? `on:${n}` : va(n)] = e[n];
  return r;
}
const Lo = (e) => e ? su(e) ? qa(e) || e.proxy : Lo(e.parent) : null, Sn = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Be(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Lo(e.parent),
    $root: (e) => Lo(e.root),
    $emit: (e) => e.emit,
    $options: (e) => ws(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      e.effect.dirty = !0, gs(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = _r.bind(e.proxy)),
    $watch: (e) => Vd.bind(e)
  })
), po = (e, t) => e !== Se && !e.__isScriptSetup && ye(e, t), cv = {
  get({ _: e }, t) {
    const { ctx: r, setupState: n, data: a, props: o, accessCache: s, type: i, appContext: l } = e;
    let c;
    if (t[0] !== "$") {
      const h = s[t];
      if (h !== void 0)
        switch (h) {
          case 1:
            return n[t];
          case 2:
            return a[t];
          case 4:
            return r[t];
          case 3:
            return o[t];
        }
      else {
        if (po(n, t))
          return s[t] = 1, n[t];
        if (a !== Se && ye(a, t))
          return s[t] = 2, a[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (c = e.propsOptions[0]) && ye(c, t)
        )
          return s[t] = 3, o[t];
        if (r !== Se && ye(r, t))
          return s[t] = 4, r[t];
        Ro && (s[t] = 0);
      }
    }
    const u = Sn[t];
    let f, d;
    if (u)
      return t === "$attrs" && lt(e, "get", t), u(e);
    if (
      // css module (injected by vue-loader)
      (f = i.__cssModules) && (f = f[t])
    )
      return f;
    if (r !== Se && ye(r, t))
      return s[t] = 4, r[t];
    if (
      // global properties
      d = l.config.globalProperties, ye(d, t)
    )
      return d[t];
  },
  set({ _: e }, t, r) {
    const { data: n, setupState: a, ctx: o } = e;
    return po(a, t) ? (a[t] = r, !0) : n !== Se && ye(n, t) ? (n[t] = r, !0) : ye(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = r, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: r, ctx: n, appContext: a, propsOptions: o }
  }, s) {
    let i;
    return !!r[s] || e !== Se && ye(e, s) || po(t, s) || (i = o[0]) && ye(i, s) || ye(n, s) || ye(Sn, s) || ye(a.config.globalProperties, s);
  },
  defineProperty(e, t, r) {
    return r.get != null ? e._.accessCache[t] = 0 : ye(r, "value") && this.set(e, t, r.value, null), Reflect.defineProperty(e, t, r);
  }
};
function pi(e) {
  return le(e) ? e.reduce(
    (t, r) => (t[r] = null, t),
    {}
  ) : e;
}
let Ro = !0;
function uv(e) {
  const t = ws(e), r = e.proxy, n = e.ctx;
  Ro = !1, t.beforeCreate && hi(t.beforeCreate, e, "bc");
  const {
    // state
    data: a,
    computed: o,
    methods: s,
    watch: i,
    provide: l,
    inject: c,
    // lifecycle
    created: u,
    beforeMount: f,
    mounted: d,
    beforeUpdate: h,
    updated: m,
    activated: b,
    deactivated: _,
    beforeDestroy: y,
    beforeUnmount: z,
    destroyed: Y,
    unmounted: I,
    render: x,
    renderTracked: Z,
    renderTriggered: W,
    errorCaptured: N,
    serverPrefetch: J,
    // public API
    expose: q,
    inheritAttrs: ae,
    // assets
    components: A,
    directives: V,
    filters: ue
  } = t;
  if (c && fv(c, n, null), s)
    for (const E in s) {
      const B = s[E];
      ve(B) && (n[E] = B.bind(r));
    }
  if (a) {
    const E = a.call(r, r);
    Ie(E) && (e.data = sn(E));
  }
  if (Ro = !0, o)
    for (const E in o) {
      const B = o[E], ne = ve(B) ? B.bind(r, r) : ve(B.get) ? B.get.bind(r, r) : ht, T = !ve(B) && ve(B.set) ? B.set.bind(r) : ht, ie = D({
        get: ne,
        set: T
      });
      Object.defineProperty(n, E, {
        enumerable: !0,
        configurable: !0,
        get: () => ie.value,
        set: (j) => ie.value = j
      });
    }
  if (i)
    for (const E in i)
      Qc(i[E], n, r, E);
  if (l) {
    const E = ve(l) ? l.call(r) : l;
    Reflect.ownKeys(E).forEach((B) => {
      ln(B, E[B]);
    });
  }
  u && hi(u, e, "c");
  function k(E, B) {
    le(B) ? B.forEach((ne) => E(ne.bind(r))) : B && E(B.bind(r));
  }
  if (k(tv, f), k(Pr, d), k(rv, h), k(nv, m), k(Jd, b), k(Xd, _), k(iv, N), k(sv, Z), k(ov, W), k(Gc, z), k(Wn, I), k(av, J), le(q))
    if (q.length) {
      const E = e.exposed || (e.exposed = {});
      q.forEach((B) => {
        Object.defineProperty(E, B, {
          get: () => r[B],
          set: (ne) => r[B] = ne
        });
      });
    } else
      e.exposed || (e.exposed = {});
  x && e.render === ht && (e.render = x), ae != null && (e.inheritAttrs = ae), A && (e.components = A), V && (e.directives = V);
}
function fv(e, t, r = ht) {
  le(e) && (e = Fo(e));
  for (const n in e) {
    const a = e[n];
    let o;
    Ie(a) ? "default" in a ? o = Wt(
      a.from || n,
      a.default,
      !0
    ) : o = Wt(a.from || n) : o = Wt(a), Ye(o) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => o.value,
      set: (s) => o.value = s
    }) : t[n] = o;
  }
}
function hi(e, t, r) {
  mt(
    le(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    r
  );
}
function Qc(e, t, r, n) {
  const a = n.includes(".") ? Hc(r, n) : () => r[n];
  if (Re(e)) {
    const o = t[e];
    ve(o) && je(a, o);
  } else if (ve(e))
    je(a, e.bind(r));
  else if (Ie(e))
    if (le(e))
      e.forEach((o) => Qc(o, t, r, n));
    else {
      const o = ve(e.handler) ? e.handler.bind(r) : t[e.handler];
      ve(o) && je(a, o, e);
    }
}
function ws(e) {
  const t = e.type, { mixins: r, extends: n } = t, {
    mixins: a,
    optionsCache: o,
    config: { optionMergeStrategies: s }
  } = e.appContext, i = o.get(t);
  let l;
  return i ? l = i : !a.length && !r && !n ? l = t : (l = {}, a.length && a.forEach(
    (c) => Aa(l, c, s, !0)
  ), Aa(l, t, s)), Ie(t) && o.set(t, l), l;
}
function Aa(e, t, r, n = !1) {
  const { mixins: a, extends: o } = t;
  o && Aa(e, o, r, !0), a && a.forEach(
    (s) => Aa(e, s, r, !0)
  );
  for (const s in t)
    if (!(n && s === "expose")) {
      const i = dv[s] || r && r[s];
      e[s] = i ? i(e[s], t[s]) : t[s];
    }
  return e;
}
const dv = {
  data: gi,
  props: mi,
  emits: mi,
  // objects
  methods: Cn,
  computed: Cn,
  // lifecycle
  beforeCreate: et,
  created: et,
  beforeMount: et,
  mounted: et,
  beforeUpdate: et,
  updated: et,
  beforeDestroy: et,
  beforeUnmount: et,
  destroyed: et,
  unmounted: et,
  activated: et,
  deactivated: et,
  errorCaptured: et,
  serverPrefetch: et,
  // assets
  components: Cn,
  directives: Cn,
  // watch
  watch: pv,
  // provide / inject
  provide: gi,
  inject: vv
};
function gi(e, t) {
  return t ? e ? function() {
    return Be(
      ve(e) ? e.call(this, this) : e,
      ve(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function vv(e, t) {
  return Cn(Fo(e), Fo(t));
}
function Fo(e) {
  if (le(e)) {
    const t = {};
    for (let r = 0; r < e.length; r++)
      t[e[r]] = e[r];
    return t;
  }
  return e;
}
function et(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Cn(e, t) {
  return e ? Be(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function mi(e, t) {
  return e ? le(e) && le(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Be(
    /* @__PURE__ */ Object.create(null),
    pi(e),
    pi(t ?? {})
  ) : t;
}
function pv(e, t) {
  if (!e)
    return t;
  if (!t)
    return e;
  const r = Be(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    r[n] = et(e[n], t[n]);
  return r;
}
function Zc() {
  return {
    app: null,
    config: {
      isNativeTag: Uf,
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
let hv = 0;
function gv(e, t) {
  return function(n, a = null) {
    ve(n) || (n = Be({}, n)), a != null && !Ie(a) && (a = null);
    const o = Zc(), s = /* @__PURE__ */ new WeakSet();
    let i = !1;
    const l = o.app = {
      _uid: hv++,
      _component: n,
      _props: a,
      _container: null,
      _context: o,
      _instance: null,
      version: Bv,
      get config() {
        return o.config;
      },
      set config(c) {
      },
      use(c, ...u) {
        return s.has(c) || (c && ve(c.install) ? (s.add(c), c.install(l, ...u)) : ve(c) && (s.add(c), c(l, ...u))), l;
      },
      mixin(c) {
        return o.mixins.includes(c) || o.mixins.push(c), l;
      },
      component(c, u) {
        return u ? (o.components[c] = u, l) : o.components[c];
      },
      directive(c, u) {
        return u ? (o.directives[c] = u, l) : o.directives[c];
      },
      mount(c, u, f) {
        if (!i) {
          const d = ce(n, a);
          return d.appContext = o, f === !0 ? f = "svg" : f === !1 && (f = void 0), u && t ? t(d, c) : e(d, c, f), i = !0, l._container = c, c.__vue_app__ = l, qa(d.component) || d.component.proxy;
        }
      },
      unmount() {
        i && (e(null, l._container), delete l._container.__vue_app__);
      },
      provide(c, u) {
        return o.provides[c] = u, l;
      },
      runWithContext(c) {
        ka = l;
        try {
          return c();
        } finally {
          ka = null;
        }
      }
    };
    return l;
  };
}
let ka = null;
function ln(e, t) {
  if (Ue) {
    let r = Ue.provides;
    const n = Ue.parent && Ue.parent.provides;
    n === r && (r = Ue.provides = Object.create(n)), r[e] = t;
  }
}
function Wt(e, t, r = !1) {
  const n = Ue || Ke;
  if (n || ka) {
    const a = n ? n.parent == null ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : ka._context.provides;
    if (a && e in a)
      return a[e];
    if (arguments.length > 1)
      return r && ve(t) ? t.call(n && n.proxy) : t;
  }
}
function mv(e, t, r, n = !1) {
  const a = {}, o = {};
  Da(o, Qa, 1), e.propsDefaults = /* @__PURE__ */ Object.create(null), qc(e, t, a, o);
  for (const s in e.propsOptions[0])
    s in a || (a[s] = void 0);
  r ? e.props = n ? a : Ad(a) : e.type.props ? e.props = a : e.props = o, e.attrs = o;
}
function yv(e, t, r, n) {
  const {
    props: a,
    attrs: o,
    vnode: { patchFlag: s }
  } = e, i = be(a), [l] = e.propsOptions;
  let c = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || s > 0) && !(s & 16)
  ) {
    if (s & 8) {
      const u = e.vnode.dynamicProps;
      for (let f = 0; f < u.length; f++) {
        let d = u[f];
        if (Wa(e.emitsOptions, d))
          continue;
        const h = t[d];
        if (l)
          if (ye(o, d))
            h !== o[d] && (o[d] = h, c = !0);
          else {
            const m = ft(d);
            a[m] = Bo(
              l,
              i,
              m,
              h,
              e,
              !1
            );
          }
        else
          h !== o[d] && (o[d] = h, c = !0);
      }
    }
  } else {
    qc(e, t, a, o) && (c = !0);
    let u;
    for (const f in i)
      (!t || // for camelCase
      !ye(t, f) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = pt(f)) === f || !ye(t, u))) && (l ? r && // for camelCase
      (r[f] !== void 0 || // for kebab-case
      r[u] !== void 0) && (a[f] = Bo(
        l,
        i,
        f,
        void 0,
        e,
        !0
      )) : delete a[f]);
    if (o !== i)
      for (const f in o)
        (!t || !ye(t, f)) && (delete o[f], c = !0);
  }
  c && zt(e, "set", "$attrs");
}
function qc(e, t, r, n) {
  const [a, o] = e.propsOptions;
  let s = !1, i;
  if (t)
    for (let l in t) {
      if (da(l))
        continue;
      const c = t[l];
      let u;
      a && ye(a, u = ft(l)) ? !o || !o.includes(u) ? r[u] = c : (i || (i = {}))[u] = c : Wa(e.emitsOptions, l) || (!(l in n) || c !== n[l]) && (n[l] = c, s = !0);
    }
  if (o) {
    const l = be(r), c = i || Se;
    for (let u = 0; u < o.length; u++) {
      const f = o[u];
      r[f] = Bo(
        a,
        l,
        f,
        c[f],
        e,
        !ye(c, f)
      );
    }
  }
  return s;
}
function Bo(e, t, r, n, a, o) {
  const s = e[r];
  if (s != null) {
    const i = ye(s, "default");
    if (i && n === void 0) {
      const l = s.default;
      if (s.type !== Function && !s.skipFactory && ve(l)) {
        const { propsDefaults: c } = a;
        r in c ? n = c[r] : (Jr(a), n = c[r] = l.call(
          null,
          t
        ), Mr());
      } else
        n = l;
    }
    s[
      0
      /* shouldCast */
    ] && (o && !i ? n = !1 : s[
      1
      /* shouldCastTrue */
    ] && (n === "" || n === pt(r)) && (n = !0));
  }
  return n;
}
function Jc(e, t, r = !1) {
  const n = t.propsCache, a = n.get(e);
  if (a)
    return a;
  const o = e.props, s = {}, i = [];
  let l = !1;
  if (!ve(e)) {
    const u = (f) => {
      l = !0;
      const [d, h] = Jc(f, t, !0);
      Be(s, d), h && i.push(...h);
    };
    !r && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!o && !l)
    return Ie(e) && n.set(e, Wr), Wr;
  if (le(o))
    for (let u = 0; u < o.length; u++) {
      const f = ft(o[u]);
      yi(f) && (s[f] = Se);
    }
  else if (o)
    for (const u in o) {
      const f = ft(u);
      if (yi(f)) {
        const d = o[u], h = s[f] = le(d) || ve(d) ? { type: d } : Be({}, d);
        if (h) {
          const m = Di(Boolean, h.type), b = Di(String, h.type);
          h[
            0
            /* shouldCast */
          ] = m > -1, h[
            1
            /* shouldCastTrue */
          ] = b < 0 || m < b, (m > -1 || ye(h, "default")) && i.push(f);
        }
      }
    }
  const c = [s, i];
  return Ie(e) && n.set(e, c), c;
}
function yi(e) {
  return e[0] !== "$";
}
function bi(e) {
  const t = e && e.toString().match(/^\s*(function|class) (\w+)/);
  return t ? t[2] : e === null ? "null" : "";
}
function wi(e, t) {
  return bi(e) === bi(t);
}
function Di(e, t) {
  return le(t) ? t.findIndex((r) => wi(r, e)) : ve(t) && wi(t, e) ? 0 : -1;
}
const Xc = (e) => e[0] === "_" || e === "$stable", Ds = (e) => le(e) ? e.map(Tt) : [Tt(e)], bv = (e, t, r) => {
  if (t._n)
    return t;
  const n = Le((...a) => Ds(t(...a)), r);
  return n._c = !1, n;
}, eu = (e, t, r) => {
  const n = e._ctx;
  for (const a in e) {
    if (Xc(a))
      continue;
    const o = e[a];
    if (ve(o))
      t[a] = bv(a, o, n);
    else if (o != null) {
      const s = Ds(o);
      t[a] = () => s;
    }
  }
}, tu = (e, t) => {
  const r = Ds(t);
  e.slots.default = () => r;
}, wv = (e, t) => {
  if (e.vnode.shapeFlag & 32) {
    const r = t._;
    r ? (e.slots = be(t), Da(t, "_", r)) : eu(
      t,
      e.slots = {}
    );
  } else
    e.slots = {}, t && tu(e, t);
  Da(e.slots, Qa, 1);
}, Dv = (e, t, r) => {
  const { vnode: n, slots: a } = e;
  let o = !0, s = Se;
  if (n.shapeFlag & 32) {
    const i = t._;
    i ? r && i === 1 ? o = !1 : (Be(a, t), !r && i === 1 && delete a._) : (o = !t.$stable, eu(t, a)), s = t;
  } else
    t && (tu(e, t), s = { default: 1 });
  if (o)
    for (const i in a)
      !Xc(i) && s[i] == null && delete a[i];
};
function jo(e, t, r, n, a = !1) {
  if (le(e)) {
    e.forEach(
      (d, h) => jo(
        d,
        t && (le(t) ? t[h] : t),
        r,
        n,
        a
      )
    );
    return;
  }
  if ($n(n) && !a)
    return;
  const o = n.shapeFlag & 4 ? qa(n.component) || n.component.proxy : n.el, s = a ? null : o, { i, r: l } = e, c = t && t.r, u = i.refs === Se ? i.refs = {} : i.refs, f = i.setupState;
  if (c != null && c !== l && (Re(c) ? (u[c] = null, ye(f, c) && (f[c] = null)) : Ye(c) && (c.value = null)), ve(l))
    lr(l, i, 12, [s, u]);
  else {
    const d = Re(l), h = Ye(l);
    if (d || h) {
      const m = () => {
        if (e.f) {
          const b = d ? ye(f, l) ? f[l] : u[l] : l.value;
          a ? le(b) && ss(b, o) : le(b) ? b.includes(o) || b.push(o) : d ? (u[l] = [o], ye(f, l) && (f[l] = u[l])) : (l.value = [o], e.k && (u[e.k] = l.value));
        } else
          d ? (u[l] = s, ye(f, l) && (f[l] = s)) : h && (l.value = s, e.k && (u[e.k] = s));
      };
      s ? (m.id = -1, at(m, r)) : m();
    }
  }
}
const at = Wd;
function _v(e) {
  return xv(e);
}
function xv(e, t) {
  const r = dc();
  r.__VUE__ = !0;
  const {
    insert: n,
    remove: a,
    patchProp: o,
    createElement: s,
    createText: i,
    createComment: l,
    setText: c,
    setElementText: u,
    parentNode: f,
    nextSibling: d,
    setScopeId: h = ht,
    insertStaticContent: m
  } = e, b = (v, g, w, M = null, C = null, R = null, H = void 0, L = null, F = !!g.dynamicChildren) => {
    if (v === g)
      return;
    v && !Dr(v, g) && (M = Ae(v), j(v, C, R, !0), v = null), g.patchFlag === -2 && (F = !1, g.dynamicChildren = null);
    const { type: $, ref: K, shapeFlag: te } = g;
    switch ($) {
      case Va:
        _(v, g, w, M);
        break;
      case yt:
        y(v, g, w, M);
        break;
      case go:
        v == null && z(g, w, M, H);
        break;
      case we:
        A(
          v,
          g,
          w,
          M,
          C,
          R,
          H,
          L,
          F
        );
        break;
      default:
        te & 1 ? x(
          v,
          g,
          w,
          M,
          C,
          R,
          H,
          L,
          F
        ) : te & 6 ? V(
          v,
          g,
          w,
          M,
          C,
          R,
          H,
          L,
          F
        ) : (te & 64 || te & 128) && $.process(
          v,
          g,
          w,
          M,
          C,
          R,
          H,
          L,
          F,
          Fe
        );
    }
    K != null && C && jo(K, v && v.ref, R, g || v, !g);
  }, _ = (v, g, w, M) => {
    if (v == null)
      n(
        g.el = i(g.children),
        w,
        M
      );
    else {
      const C = g.el = v.el;
      g.children !== v.children && c(C, g.children);
    }
  }, y = (v, g, w, M) => {
    v == null ? n(
      g.el = l(g.children || ""),
      w,
      M
    ) : g.el = v.el;
  }, z = (v, g, w, M) => {
    [v.el, v.anchor] = m(
      v.children,
      g,
      w,
      M,
      v.el,
      v.anchor
    );
  }, Y = ({ el: v, anchor: g }, w, M) => {
    let C;
    for (; v && v !== g; )
      C = d(v), n(v, w, M), v = C;
    n(g, w, M);
  }, I = ({ el: v, anchor: g }) => {
    let w;
    for (; v && v !== g; )
      w = d(v), a(v), v = w;
    a(g);
  }, x = (v, g, w, M, C, R, H, L, F) => {
    g.type === "svg" ? H = "svg" : g.type === "math" && (H = "mathml"), v == null ? Z(
      g,
      w,
      M,
      C,
      R,
      H,
      L,
      F
    ) : J(
      v,
      g,
      C,
      R,
      H,
      L,
      F
    );
  }, Z = (v, g, w, M, C, R, H, L) => {
    let F, $;
    const { props: K, shapeFlag: te, transition: X, dirs: se } = v;
    if (F = v.el = s(
      v.type,
      R,
      K && K.is,
      K
    ), te & 8 ? u(F, v.children) : te & 16 && N(
      v.children,
      F,
      null,
      M,
      C,
      ho(v, R),
      H,
      L
    ), se && hr(v, null, M, "created"), W(F, v, v.scopeId, H, M), K) {
      for (const he in K)
        he !== "value" && !da(he) && o(
          F,
          he,
          null,
          K[he],
          R,
          v.children,
          M,
          C,
          me
        );
      "value" in K && o(F, "value", null, K.value, R), ($ = K.onVnodeBeforeMount) && $t($, M, v);
    }
    se && hr(v, null, M, "beforeMount");
    const fe = Av(C, X);
    fe && X.beforeEnter(F), n(F, g, w), (($ = K && K.onVnodeMounted) || fe || se) && at(() => {
      $ && $t($, M, v), fe && X.enter(F), se && hr(v, null, M, "mounted");
    }, C);
  }, W = (v, g, w, M, C) => {
    if (w && h(v, w), M)
      for (let R = 0; R < M.length; R++)
        h(v, M[R]);
    if (C) {
      let R = C.subTree;
      if (g === R) {
        const H = C.vnode;
        W(
          v,
          H,
          H.scopeId,
          H.slotScopeIds,
          C.parent
        );
      }
    }
  }, N = (v, g, w, M, C, R, H, L, F = 0) => {
    for (let $ = F; $ < v.length; $++) {
      const K = v[$] = L ? nr(v[$]) : Tt(v[$]);
      b(
        null,
        K,
        g,
        w,
        M,
        C,
        R,
        H,
        L
      );
    }
  }, J = (v, g, w, M, C, R, H) => {
    const L = g.el = v.el;
    let { patchFlag: F, dynamicChildren: $, dirs: K } = g;
    F |= v.patchFlag & 16;
    const te = v.props || Se, X = g.props || Se;
    let se;
    if (w && gr(w, !1), (se = X.onVnodeBeforeUpdate) && $t(se, w, g, v), K && hr(g, v, w, "beforeUpdate"), w && gr(w, !0), $ ? q(
      v.dynamicChildren,
      $,
      L,
      w,
      M,
      ho(g, C),
      R
    ) : H || B(
      v,
      g,
      L,
      null,
      w,
      M,
      ho(g, C),
      R,
      !1
    ), F > 0) {
      if (F & 16)
        ae(
          L,
          g,
          te,
          X,
          w,
          M,
          C
        );
      else if (F & 2 && te.class !== X.class && o(L, "class", null, X.class, C), F & 4 && o(L, "style", te.style, X.style, C), F & 8) {
        const fe = g.dynamicProps;
        for (let he = 0; he < fe.length; he++) {
          const De = fe[he], Ee = te[De], We = X[De];
          (We !== Ee || De === "value") && o(
            L,
            De,
            Ee,
            We,
            C,
            v.children,
            w,
            M,
            me
          );
        }
      }
      F & 1 && v.children !== g.children && u(L, g.children);
    } else
      !H && $ == null && ae(
        L,
        g,
        te,
        X,
        w,
        M,
        C
      );
    ((se = X.onVnodeUpdated) || K) && at(() => {
      se && $t(se, w, g, v), K && hr(g, v, w, "updated");
    }, M);
  }, q = (v, g, w, M, C, R, H) => {
    for (let L = 0; L < g.length; L++) {
      const F = v[L], $ = g[L], K = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        F.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (F.type === we || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Dr(F, $) || // - In the case of a component, it could contain anything.
        F.shapeFlag & 70) ? f(F.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          w
        )
      );
      b(
        F,
        $,
        K,
        null,
        M,
        C,
        R,
        H,
        !0
      );
    }
  }, ae = (v, g, w, M, C, R, H) => {
    if (w !== M) {
      if (w !== Se)
        for (const L in w)
          !da(L) && !(L in M) && o(
            v,
            L,
            w[L],
            null,
            H,
            g.children,
            C,
            R,
            me
          );
      for (const L in M) {
        if (da(L))
          continue;
        const F = M[L], $ = w[L];
        F !== $ && L !== "value" && o(
          v,
          L,
          $,
          F,
          H,
          g.children,
          C,
          R,
          me
        );
      }
      "value" in M && o(v, "value", w.value, M.value, H);
    }
  }, A = (v, g, w, M, C, R, H, L, F) => {
    const $ = g.el = v ? v.el : i(""), K = g.anchor = v ? v.anchor : i("");
    let { patchFlag: te, dynamicChildren: X, slotScopeIds: se } = g;
    se && (L = L ? L.concat(se) : se), v == null ? (n($, w, M), n(K, w, M), N(
      g.children,
      w,
      K,
      C,
      R,
      H,
      L,
      F
    )) : te > 0 && te & 64 && X && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    v.dynamicChildren ? (q(
      v.dynamicChildren,
      X,
      w,
      C,
      R,
      H,
      L
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (g.key != null || C && g === C.subTree) && ru(
      v,
      g,
      !0
      /* shallow */
    )) : B(
      v,
      g,
      w,
      K,
      C,
      R,
      H,
      L,
      F
    );
  }, V = (v, g, w, M, C, R, H, L, F) => {
    g.slotScopeIds = L, v == null ? g.shapeFlag & 512 ? C.ctx.activate(
      g,
      w,
      M,
      H,
      F
    ) : ue(
      g,
      w,
      M,
      C,
      R,
      H,
      F
    ) : re(v, g, F);
  }, ue = (v, g, w, M, C, R, H) => {
    const L = v.component = Sv(
      v,
      M,
      C
    );
    if (Ka(v) && (L.ctx.renderer = Fe), Pv(L), L.asyncDep) {
      if (C && C.registerDep(L, k), !v.el) {
        const F = L.subTree = ce(yt);
        y(null, F, g, w);
      }
    } else
      k(
        L,
        v,
        g,
        w,
        C,
        R,
        H
      );
  }, re = (v, g, w) => {
    const M = g.component = v.component;
    if (Bd(v, g, w))
      if (M.asyncDep && !M.asyncResolved) {
        E(M, g, w);
        return;
      } else
        M.next = g, Ed(M.update), M.effect.dirty = !0, M.update();
    else
      g.el = v.el, M.vnode = g;
  }, k = (v, g, w, M, C, R, H) => {
    const L = () => {
      if (v.isMounted) {
        let { next: K, bu: te, u: X, parent: se, vnode: fe } = v;
        {
          const Ot = nu(v);
          if (Ot) {
            K && (K.el = fe.el, E(v, K, H)), Ot.asyncDep.then(() => {
              v.isUnmounted || L();
            });
            return;
          }
        }
        let he = K, De;
        gr(v, !1), K ? (K.el = fe.el, E(v, K, H)) : K = fe, te && co(te), (De = K.props && K.props.onVnodeBeforeUpdate) && $t(De, se, K, fe), gr(v, !0);
        const Ee = fo(v), We = v.subTree;
        v.subTree = Ee, b(
          We,
          Ee,
          // parent may have changed if it's in a teleport
          f(We.el),
          // anchor may have changed if it's in a fragment
          Ae(We),
          v,
          C,
          R
        ), K.el = Ee.el, he === null && jd(v, Ee.el), X && at(X, C), (De = K.props && K.props.onVnodeUpdated) && at(
          () => $t(De, se, K, fe),
          C
        );
      } else {
        let K;
        const { el: te, props: X } = g, { bm: se, m: fe, parent: he } = v, De = $n(g);
        if (gr(v, !1), se && co(se), !De && (K = X && X.onVnodeBeforeMount) && $t(K, he, g), gr(v, !0), te && qe) {
          const Ee = () => {
            v.subTree = fo(v), qe(
              te,
              v.subTree,
              v,
              C,
              null
            );
          };
          De ? g.type.__asyncLoader().then(
            // note: we are moving the render call into an async callback,
            // which means it won't track dependencies - but it's ok because
            // a server-rendered async wrapper is already in resolved state
            // and it will never need to change.
            () => !v.isUnmounted && Ee()
          ) : Ee();
        } else {
          const Ee = v.subTree = fo(v);
          b(
            null,
            Ee,
            w,
            M,
            v,
            C,
            R
          ), g.el = Ee.el;
        }
        if (fe && at(fe, C), !De && (K = X && X.onVnodeMounted)) {
          const Ee = g;
          at(
            () => $t(K, he, Ee),
            C
          );
        }
        (g.shapeFlag & 256 || he && $n(he.vnode) && he.vnode.shapeFlag & 256) && v.a && at(v.a, C), v.isMounted = !0, g = w = M = null;
      }
    }, F = v.effect = new ls(
      L,
      ht,
      () => gs($),
      v.scope
      // track it in component's effect scope
    ), $ = v.update = () => {
      F.dirty && F.run();
    };
    $.id = v.uid, gr(v, !0), $();
  }, E = (v, g, w) => {
    g.component = v;
    const M = v.vnode.props;
    v.vnode = g, v.next = null, yv(v, g.props, M, w), Dv(v, g.children, w), Sr(), ui(v), Tr();
  }, B = (v, g, w, M, C, R, H, L, F = !1) => {
    const $ = v && v.children, K = v ? v.shapeFlag : 0, te = g.children, { patchFlag: X, shapeFlag: se } = g;
    if (X > 0) {
      if (X & 128) {
        T(
          $,
          te,
          w,
          M,
          C,
          R,
          H,
          L,
          F
        );
        return;
      } else if (X & 256) {
        ne(
          $,
          te,
          w,
          M,
          C,
          R,
          H,
          L,
          F
        );
        return;
      }
    }
    se & 8 ? (K & 16 && me($, C, R), te !== $ && u(w, te)) : K & 16 ? se & 16 ? T(
      $,
      te,
      w,
      M,
      C,
      R,
      H,
      L,
      F
    ) : me($, C, R, !0) : (K & 8 && u(w, ""), se & 16 && N(
      te,
      w,
      M,
      C,
      R,
      H,
      L,
      F
    ));
  }, ne = (v, g, w, M, C, R, H, L, F) => {
    v = v || Wr, g = g || Wr;
    const $ = v.length, K = g.length, te = Math.min($, K);
    let X;
    for (X = 0; X < te; X++) {
      const se = g[X] = F ? nr(g[X]) : Tt(g[X]);
      b(
        v[X],
        se,
        w,
        null,
        C,
        R,
        H,
        L,
        F
      );
    }
    $ > K ? me(
      v,
      C,
      R,
      !0,
      !1,
      te
    ) : N(
      g,
      w,
      M,
      C,
      R,
      H,
      L,
      F,
      te
    );
  }, T = (v, g, w, M, C, R, H, L, F) => {
    let $ = 0;
    const K = g.length;
    let te = v.length - 1, X = K - 1;
    for (; $ <= te && $ <= X; ) {
      const se = v[$], fe = g[$] = F ? nr(g[$]) : Tt(g[$]);
      if (Dr(se, fe))
        b(
          se,
          fe,
          w,
          null,
          C,
          R,
          H,
          L,
          F
        );
      else
        break;
      $++;
    }
    for (; $ <= te && $ <= X; ) {
      const se = v[te], fe = g[X] = F ? nr(g[X]) : Tt(g[X]);
      if (Dr(se, fe))
        b(
          se,
          fe,
          w,
          null,
          C,
          R,
          H,
          L,
          F
        );
      else
        break;
      te--, X--;
    }
    if ($ > te) {
      if ($ <= X) {
        const se = X + 1, fe = se < K ? g[se].el : M;
        for (; $ <= X; )
          b(
            null,
            g[$] = F ? nr(g[$]) : Tt(g[$]),
            w,
            fe,
            C,
            R,
            H,
            L,
            F
          ), $++;
      }
    } else if ($ > X)
      for (; $ <= te; )
        j(v[$], C, R, !0), $++;
    else {
      const se = $, fe = $, he = /* @__PURE__ */ new Map();
      for ($ = fe; $ <= X; $++) {
        const He = g[$] = F ? nr(g[$]) : Tt(g[$]);
        He.key != null && he.set(He.key, $);
      }
      let De, Ee = 0;
      const We = X - fe + 1;
      let Ot = !1, pr = 0;
      const It = new Array(We);
      for ($ = 0; $ < We; $++)
        It[$] = 0;
      for ($ = se; $ <= te; $++) {
        const He = v[$];
        if (Ee >= We) {
          j(He, C, R, !0);
          continue;
        }
        let Je;
        if (He.key != null)
          Je = he.get(He.key);
        else
          for (De = fe; De <= X; De++)
            if (It[De - fe] === 0 && Dr(He, g[De])) {
              Je = De;
              break;
            }
        Je === void 0 ? j(He, C, R, !0) : (It[Je - fe] = $ + 1, Je >= pr ? pr = Je : Ot = !0, b(
          He,
          g[Je],
          w,
          null,
          C,
          R,
          H,
          L,
          F
        ), Ee++);
      }
      const Rr = Ot ? kv(It) : Wr;
      for (De = Rr.length - 1, $ = We - 1; $ >= 0; $--) {
        const He = fe + $, Je = g[He], P = He + 1 < K ? g[He + 1].el : M;
        It[$] === 0 ? b(
          null,
          Je,
          w,
          P,
          C,
          R,
          H,
          L,
          F
        ) : Ot && (De < 0 || $ !== Rr[De] ? ie(Je, w, P, 2) : De--);
      }
    }
  }, ie = (v, g, w, M, C = null) => {
    const { el: R, type: H, transition: L, children: F, shapeFlag: $ } = v;
    if ($ & 6) {
      ie(v.component.subTree, g, w, M);
      return;
    }
    if ($ & 128) {
      v.suspense.move(g, w, M);
      return;
    }
    if ($ & 64) {
      H.move(v, g, w, Fe);
      return;
    }
    if (H === we) {
      n(R, g, w);
      for (let te = 0; te < F.length; te++)
        ie(F[te], g, w, M);
      n(v.anchor, g, w);
      return;
    }
    if (H === go) {
      Y(v, g, w);
      return;
    }
    if (M !== 2 && $ & 1 && L)
      if (M === 0)
        L.beforeEnter(R), n(R, g, w), at(() => L.enter(R), C);
      else {
        const { leave: te, delayLeave: X, afterLeave: se } = L, fe = () => n(R, g, w), he = () => {
          te(R, () => {
            fe(), se && se();
          });
        };
        X ? X(R, fe, he) : he();
      }
    else
      n(R, g, w);
  }, j = (v, g, w, M = !1, C = !1) => {
    const {
      type: R,
      props: H,
      ref: L,
      children: F,
      dynamicChildren: $,
      shapeFlag: K,
      patchFlag: te,
      dirs: X
    } = v;
    if (L != null && jo(L, null, w, v, !0), K & 256) {
      g.ctx.deactivate(v);
      return;
    }
    const se = K & 1 && X, fe = !$n(v);
    let he;
    if (fe && (he = H && H.onVnodeBeforeUnmount) && $t(he, g, v), K & 6)
      Me(v.component, w, M);
    else {
      if (K & 128) {
        v.suspense.unmount(w, M);
        return;
      }
      se && hr(v, null, g, "beforeUnmount"), K & 64 ? v.type.remove(
        v,
        g,
        w,
        C,
        Fe,
        M
      ) : $ && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (R !== we || te > 0 && te & 64) ? me(
        $,
        g,
        w,
        !1,
        !0
      ) : (R === we && te & 384 || !C && K & 16) && me(F, g, w), M && ge(v);
    }
    (fe && (he = H && H.onVnodeUnmounted) || se) && at(() => {
      he && $t(he, g, v), se && hr(v, null, g, "unmounted");
    }, w);
  }, ge = (v) => {
    const { type: g, el: w, anchor: M, transition: C } = v;
    if (g === we) {
      pe(w, M);
      return;
    }
    if (g === go) {
      I(v);
      return;
    }
    const R = () => {
      a(w), C && !C.persisted && C.afterLeave && C.afterLeave();
    };
    if (v.shapeFlag & 1 && C && !C.persisted) {
      const { leave: H, delayLeave: L } = C, F = () => H(w, R);
      L ? L(v.el, R, F) : F();
    } else
      R();
  }, pe = (v, g) => {
    let w;
    for (; v !== g; )
      w = d(v), a(v), v = w;
    a(g);
  }, Me = (v, g, w) => {
    const { bum: M, scope: C, update: R, subTree: H, um: L } = v;
    M && co(M), C.stop(), R && (R.active = !1, j(H, v, g, w)), L && at(L, g), at(() => {
      v.isUnmounted = !0;
    }, g), g && g.pendingBranch && !g.isUnmounted && v.asyncDep && !v.asyncResolved && v.suspenseId === g.pendingId && (g.deps--, g.deps === 0 && g.resolve());
  }, me = (v, g, w, M = !1, C = !1, R = 0) => {
    for (let H = R; H < v.length; H++)
      j(v[H], g, w, M, C);
  }, Ae = (v) => v.shapeFlag & 6 ? Ae(v.component.subTree) : v.shapeFlag & 128 ? v.suspense.next() : d(v.anchor || v.el), Pe = (v, g, w) => {
    v == null ? g._vnode && j(g._vnode, null, null, !0) : b(
      g._vnode || null,
      v,
      g,
      null,
      null,
      null,
      w
    ), ui(), Yc(), g._vnode = v;
  }, Fe = {
    p: b,
    um: j,
    m: ie,
    r: ge,
    mt: ue,
    mc: N,
    pc: B,
    pbc: q,
    n: Ae,
    o: e
  };
  let ct, qe;
  return t && ([ct, qe] = t(
    Fe
  )), {
    render: Pe,
    hydrate: ct,
    createApp: gv(Pe, ct)
  };
}
function ho({ type: e, props: t }, r) {
  return r === "svg" && e === "foreignObject" || r === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : r;
}
function gr({ effect: e, update: t }, r) {
  e.allowRecurse = t.allowRecurse = r;
}
function Av(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function ru(e, t, r = !1) {
  const n = e.children, a = t.children;
  if (le(n) && le(a))
    for (let o = 0; o < n.length; o++) {
      const s = n[o];
      let i = a[o];
      i.shapeFlag & 1 && !i.dynamicChildren && ((i.patchFlag <= 0 || i.patchFlag === 32) && (i = a[o] = nr(a[o]), i.el = s.el), r || ru(s, i)), i.type === Va && (i.el = s.el);
    }
}
function kv(e) {
  const t = e.slice(), r = [0];
  let n, a, o, s, i;
  const l = e.length;
  for (n = 0; n < l; n++) {
    const c = e[n];
    if (c !== 0) {
      if (a = r[r.length - 1], e[a] < c) {
        t[n] = a, r.push(n);
        continue;
      }
      for (o = 0, s = r.length - 1; o < s; )
        i = o + s >> 1, e[r[i]] < c ? o = i + 1 : s = i;
      c < e[r[o]] && (o > 0 && (t[n] = r[o - 1]), r[o] = n);
    }
  }
  for (o = r.length, s = r[o - 1]; o-- > 0; )
    r[o] = s, s = t[s];
  return r;
}
function nu(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : nu(t);
}
const Cv = (e) => e.__isTeleport, we = Symbol.for("v-fgt"), Va = Symbol.for("v-txt"), yt = Symbol.for("v-cmt"), go = Symbol.for("v-stc"), Tn = [];
let At = null;
function U(e = !1) {
  Tn.push(At = e ? null : []);
}
function Mv() {
  Tn.pop(), At = Tn[Tn.length - 1] || null;
}
let Rn = 1;
function _i(e) {
  Rn += e;
}
function au(e) {
  return e.dynamicChildren = Rn > 0 ? At || Wr : null, Mv(), Rn > 0 && At && At.push(e), e;
}
function ee(e, t, r, n, a, o) {
  return au(
    Q(
      e,
      t,
      r,
      n,
      a,
      o,
      !0
    )
  );
}
function Ge(e, t, r, n, a) {
  return au(
    ce(
      e,
      t,
      r,
      n,
      a,
      !0
    )
  );
}
function Ca(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Dr(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Qa = "__vInternal", ou = ({ key: e }) => e ?? null, ha = ({
  ref: e,
  ref_key: t,
  ref_for: r
}) => (typeof e == "number" && (e = "" + e), e != null ? Re(e) || Ye(e) || ve(e) ? { i: Ke, r: e, k: t, f: !!r } : e : null);
function Q(e, t = null, r = null, n = 0, a = null, o = e === we ? 0 : 1, s = !1, i = !1) {
  const l = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && ou(t),
    ref: t && ha(t),
    scopeId: Rc,
    slotScopeIds: null,
    children: r,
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
    patchFlag: n,
    dynamicProps: a,
    dynamicChildren: null,
    appContext: null,
    ctx: Ke
  };
  return i ? (_s(l, r), o & 128 && e.normalize(l)) : r && (l.shapeFlag |= Re(r) ? 8 : 16), Rn > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  At && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (l.patchFlag > 0 || o & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  l.patchFlag !== 32 && At.push(l), l;
}
const ce = Ov;
function Ov(e, t = null, r = null, n = 0, a = null, o = !1) {
  if ((!e || e === Fc) && (e = yt), Ca(e)) {
    const i = ur(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return r && _s(i, r), Rn > 0 && !o && At && (i.shapeFlag & 6 ? At[At.indexOf(e)] = i : At.push(i)), i.patchFlag |= -2, i;
  }
  if (Rv(e) && (e = e.__vccOpts), t) {
    t = Ma(t);
    let { class: i, style: l } = t;
    i && !Re(i) && (t.class = ke(i)), Ie(l) && (Mc(l) && !le(l) && (l = Be({}, l)), t.style = Ut(l));
  }
  const s = Re(e) ? 1 : zd(e) ? 128 : Cv(e) ? 64 : Ie(e) ? 4 : ve(e) ? 2 : 0;
  return Q(
    e,
    t,
    r,
    n,
    a,
    s,
    o,
    !0
  );
}
function Ma(e) {
  return e ? Mc(e) || Qa in e ? Be({}, e) : e : null;
}
function ur(e, t, r = !1) {
  const { props: n, ref: a, patchFlag: o, children: s } = e, i = t ? Er(n || {}, t) : n;
  return {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: i,
    key: i && ou(i),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      r && a ? le(a) ? a.concat(ha(t)) : [a, ha(t)] : ha(t)
    ) : a,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: s,
    target: e.target,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== we ? o === -1 ? 16 : o | 16 : o,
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
    ssContent: e.ssContent && ur(e.ssContent),
    ssFallback: e.ssFallback && ur(e.ssFallback),
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
}
function Cr(e = " ", t = 0) {
  return ce(Va, null, e, t);
}
function Ne(e = "", t = !1) {
  return t ? (U(), Ge(yt, null, e)) : ce(yt, null, e);
}
function Tt(e) {
  return e == null || typeof e == "boolean" ? ce(yt) : le(e) ? ce(
    we,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : typeof e == "object" ? nr(e) : ce(Va, null, String(e));
}
function nr(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : ur(e);
}
function _s(e, t) {
  let r = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (le(t))
    r = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const a = t.default;
      a && (a._c && (a._d = !1), _s(e, a()), a._c && (a._d = !0));
      return;
    } else {
      r = 32;
      const a = t._;
      !a && !(Qa in t) ? t._ctx = Ke : a === 3 && Ke && (Ke.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else
    ve(t) ? (t = { default: t, _ctx: Ke }, r = 32) : (t = String(t), n & 64 ? (r = 16, t = [Cr(t)]) : r = 8);
  e.children = t, e.shapeFlag |= r;
}
function Er(...e) {
  const t = {};
  for (let r = 0; r < e.length; r++) {
    const n = e[r];
    for (const a in n)
      if (a === "class")
        t.class !== n.class && (t.class = ke([t.class, n.class]));
      else if (a === "style")
        t.style = Ut([t.style, n.style]);
      else if (Fa(a)) {
        const o = t[a], s = n[a];
        s && o !== s && !(le(o) && o.includes(s)) && (t[a] = o ? [].concat(o, s) : s);
      } else
        a !== "" && (t[a] = n[a]);
  }
  return t;
}
function $t(e, t, r, n = null) {
  mt(e, t, 7, [
    r,
    n
  ]);
}
const Iv = Zc();
let $v = 0;
function Sv(e, t, r) {
  const n = e.type, a = (t ? t.appContext : e.appContext) || Iv, o = {
    uid: $v++,
    vnode: e,
    type: n,
    parent: t,
    appContext: a,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    scope: new td(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(a.provides),
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Jc(n, a),
    emitsOptions: Lc(n, a),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Se,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: Se,
    data: Se,
    props: Se,
    attrs: Se,
    slots: Se,
    refs: Se,
    setupState: Se,
    setupContext: null,
    attrsProxy: null,
    slotsProxy: null,
    // suspense related
    suspense: r,
    suspenseId: r ? r.pendingId : 0,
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
  return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = Ld.bind(null, o), e.ce && e.ce(o), o;
}
let Ue = null;
const Tv = () => Ue || Ke;
let xs, Ho;
{
  const e = dc(), t = (r, n) => {
    let a;
    return (a = e[r]) || (a = e[r] = []), a.push(n), (o) => {
      a.length > 1 ? a.forEach((s) => s(o)) : a[0](o);
    };
  };
  xs = t(
    "__VUE_INSTANCE_SETTERS__",
    (r) => Ue = r
  ), Ho = t(
    "__VUE_SSR_SETTERS__",
    (r) => Za = r
  );
}
const Jr = (e) => {
  xs(e), e.scope.on();
}, Mr = () => {
  Ue && Ue.scope.off(), xs(null);
};
function su(e) {
  return e.vnode.shapeFlag & 4;
}
let Za = !1;
function Pv(e, t = !1) {
  t && Ho(t);
  const { props: r, children: n } = e.vnode, a = su(e);
  mv(e, r, a, t), wv(e, n);
  const o = a ? Ev(e, t) : void 0;
  return t && Ho(!1), o;
}
function Ev(e, t) {
  const r = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = Oc(new Proxy(e.ctx, cv));
  const { setup: n } = r;
  if (n) {
    const a = e.setupContext = n.length > 1 ? Nv(e) : null;
    Jr(e), Sr();
    const o = lr(
      n,
      e,
      0,
      [
        e.props,
        a
      ]
    );
    if (Tr(), Mr(), cc(o)) {
      if (o.then(Mr, Mr), t)
        return o.then((s) => {
          xi(e, s, t);
        }).catch((s) => {
          za(s, e, 0);
        });
      e.asyncDep = o;
    } else
      xi(e, o, t);
  } else
    iu(e, t);
}
function xi(e, t, r) {
  ve(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Ie(t) && (e.setupState = Sc(t)), iu(e, r);
}
let Ai;
function iu(e, t, r) {
  const n = e.type;
  if (!e.render) {
    if (!t && Ai && !n.render) {
      const a = n.template || ws(e).template;
      if (a) {
        const { isCustomElement: o, compilerOptions: s } = e.appContext.config, { delimiters: i, compilerOptions: l } = n, c = Be(
          Be(
            {
              isCustomElement: o,
              delimiters: i
            },
            s
          ),
          l
        );
        n.render = Ai(a, c);
      }
    }
    e.render = n.render || ht;
  }
  {
    Jr(e), Sr();
    try {
      uv(e);
    } finally {
      Tr(), Mr();
    }
  }
}
function Yv(e) {
  return e.attrsProxy || (e.attrsProxy = new Proxy(
    e.attrs,
    {
      get(t, r) {
        return lt(e, "get", "$attrs"), t[r];
      }
    }
  ));
}
function Nv(e) {
  const t = (r) => {
    e.exposed = r || {};
  };
  return {
    get attrs() {
      return Yv(e);
    },
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function qa(e) {
  if (e.exposed)
    return e.exposeProxy || (e.exposeProxy = new Proxy(Sc(Oc(e.exposed)), {
      get(t, r) {
        if (r in t)
          return t[r];
        if (r in Sn)
          return Sn[r](e);
      },
      has(t, r) {
        return r in t || r in Sn;
      }
    }));
}
function Lv(e, t = !0) {
  return ve(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Rv(e) {
  return ve(e) && "__vccOpts" in e;
}
const D = (e, t) => kd(e, t, Za);
function Fv(e, t, r) {
  const n = arguments.length;
  return n === 2 ? Ie(t) && !le(t) ? Ca(t) ? ce(e, null, [t]) : ce(e, t) : ce(e, null, t) : (n > 3 ? r = Array.prototype.slice.call(arguments, 2) : n === 3 && Ca(r) && (r = [r]), ce(e, t, r));
}
const Bv = "3.4.3", jv = "http://www.w3.org/2000/svg", Hv = "http://www.w3.org/1998/Math/MathML", ar = typeof document < "u" ? document : null, ki = ar && /* @__PURE__ */ ar.createElement("template"), Uv = {
  insert: (e, t, r) => {
    t.insertBefore(e, r || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, r, n) => {
    const a = t === "svg" ? ar.createElementNS(jv, e) : t === "mathml" ? ar.createElementNS(Hv, e) : ar.createElement(e, r ? { is: r } : void 0);
    return e === "select" && n && n.multiple != null && a.setAttribute("multiple", n.multiple), a;
  },
  createText: (e) => ar.createTextNode(e),
  createComment: (e) => ar.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => ar.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, r, n, a, o) {
    const s = r ? r.previousSibling : t.lastChild;
    if (a && (a === o || a.nextSibling))
      for (; t.insertBefore(a.cloneNode(!0), r), !(a === o || !(a = a.nextSibling)); )
        ;
    else {
      ki.innerHTML = n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e;
      const i = ki.content;
      if (n === "svg" || n === "mathml") {
        const l = i.firstChild;
        for (; l.firstChild; )
          i.appendChild(l.firstChild);
        i.removeChild(l);
      }
      t.insertBefore(i, r);
    }
    return [
      // first
      s ? s.nextSibling : t.firstChild,
      // last
      r ? r.previousSibling : t.lastChild
    ];
  }
}, Xt = "transition", bn = "animation", Fn = Symbol("_vtc"), Ja = (e, { slots: t }) => Fv(qd, zv(e), t);
Ja.displayName = "Transition";
const lu = {
  name: String,
  type: String,
  css: {
    type: Boolean,
    default: !0
  },
  duration: [String, Number, Object],
  enterFromClass: String,
  enterActiveClass: String,
  enterToClass: String,
  appearFromClass: String,
  appearActiveClass: String,
  appearToClass: String,
  leaveFromClass: String,
  leaveActiveClass: String,
  leaveToClass: String
};
Ja.props = /* @__PURE__ */ Be(
  {},
  Uc,
  lu
);
const mr = (e, t = []) => {
  le(e) ? e.forEach((r) => r(...t)) : e && e(...t);
}, Ci = (e) => e ? le(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function zv(e) {
  const t = {};
  for (const A in e)
    A in lu || (t[A] = e[A]);
  if (e.css === !1)
    return t;
  const {
    name: r = "v",
    type: n,
    duration: a,
    enterFromClass: o = `${r}-enter-from`,
    enterActiveClass: s = `${r}-enter-active`,
    enterToClass: i = `${r}-enter-to`,
    appearFromClass: l = o,
    appearActiveClass: c = s,
    appearToClass: u = i,
    leaveFromClass: f = `${r}-leave-from`,
    leaveActiveClass: d = `${r}-leave-active`,
    leaveToClass: h = `${r}-leave-to`
  } = e, m = Wv(a), b = m && m[0], _ = m && m[1], {
    onBeforeEnter: y,
    onEnter: z,
    onEnterCancelled: Y,
    onLeave: I,
    onLeaveCancelled: x,
    onBeforeAppear: Z = y,
    onAppear: W = z,
    onAppearCancelled: N = Y
  } = t, J = (A, V, ue) => {
    yr(A, V ? u : i), yr(A, V ? c : s), ue && ue();
  }, q = (A, V) => {
    A._isLeaving = !1, yr(A, f), yr(A, h), yr(A, d), V && V();
  }, ae = (A) => (V, ue) => {
    const re = A ? W : z, k = () => J(V, A, ue);
    mr(re, [V, k]), Mi(() => {
      yr(V, A ? l : o), er(V, A ? u : i), Ci(re) || Oi(V, n, b, k);
    });
  };
  return Be(t, {
    onBeforeEnter(A) {
      mr(y, [A]), er(A, o), er(A, s);
    },
    onBeforeAppear(A) {
      mr(Z, [A]), er(A, l), er(A, c);
    },
    onEnter: ae(!1),
    onAppear: ae(!0),
    onLeave(A, V) {
      A._isLeaving = !0;
      const ue = () => q(A, V);
      er(A, f), Vv(), er(A, d), Mi(() => {
        A._isLeaving && (yr(A, f), er(A, h), Ci(I) || Oi(A, n, _, ue));
      }), mr(I, [A, ue]);
    },
    onEnterCancelled(A) {
      J(A, !1), mr(Y, [A]);
    },
    onAppearCancelled(A) {
      J(A, !0), mr(N, [A]);
    },
    onLeaveCancelled(A) {
      q(A), mr(x, [A]);
    }
  });
}
function Wv(e) {
  if (e == null)
    return null;
  if (Ie(e))
    return [mo(e.enter), mo(e.leave)];
  {
    const t = mo(e);
    return [t, t];
  }
}
function mo(e) {
  return Io(e);
}
function er(e, t) {
  t.split(/\s+/).forEach((r) => r && e.classList.add(r)), (e[Fn] || (e[Fn] = /* @__PURE__ */ new Set())).add(t);
}
function yr(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.remove(n));
  const r = e[Fn];
  r && (r.delete(t), r.size || (e[Fn] = void 0));
}
function Mi(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let Kv = 0;
function Oi(e, t, r, n) {
  const a = e._endId = ++Kv, o = () => {
    a === e._endId && n();
  };
  if (r)
    return setTimeout(o, r);
  const { type: s, timeout: i, propCount: l } = Gv(e, t);
  if (!s)
    return n();
  const c = s + "end";
  let u = 0;
  const f = () => {
    e.removeEventListener(c, d), o();
  }, d = (h) => {
    h.target === e && ++u >= l && f();
  };
  setTimeout(() => {
    u < l && f();
  }, i + 1), e.addEventListener(c, d);
}
function Gv(e, t) {
  const r = window.getComputedStyle(e), n = (m) => (r[m] || "").split(", "), a = n(`${Xt}Delay`), o = n(`${Xt}Duration`), s = Ii(a, o), i = n(`${bn}Delay`), l = n(`${bn}Duration`), c = Ii(i, l);
  let u = null, f = 0, d = 0;
  t === Xt ? s > 0 && (u = Xt, f = s, d = o.length) : t === bn ? c > 0 && (u = bn, f = c, d = l.length) : (f = Math.max(s, c), u = f > 0 ? s > c ? Xt : bn : null, d = u ? u === Xt ? o.length : l.length : 0);
  const h = u === Xt && /\b(transform|all)(,|$)/.test(
    n(`${Xt}Property`).toString()
  );
  return {
    type: u,
    timeout: f,
    propCount: d,
    hasTransform: h
  };
}
function Ii(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((r, n) => $i(r) + $i(e[n])));
}
function $i(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function Vv() {
  return document.body.offsetHeight;
}
function Qv(e, t, r) {
  const n = e[Fn];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : r ? e.setAttribute("class", t) : e.className = t;
}
const As = Symbol("_vod"), oa = {
  beforeMount(e, { value: t }, { transition: r }) {
    e[As] = e.style.display === "none" ? "" : e.style.display, r && t ? r.beforeEnter(e) : wn(e, t);
  },
  mounted(e, { value: t }, { transition: r }) {
    r && t && r.enter(e);
  },
  updated(e, { value: t, oldValue: r }, { transition: n }) {
    !t != !r && (n ? t ? (n.beforeEnter(e), wn(e, !0), n.enter(e)) : n.leave(e, () => {
      wn(e, !1);
    }) : wn(e, t));
  },
  beforeUnmount(e, { value: t }) {
    wn(e, t);
  }
};
function wn(e, t) {
  e.style.display = t ? e[As] : "none";
}
const Zv = Symbol("");
function qv(e, t, r) {
  const n = e.style, a = Re(r);
  if (r && !a) {
    if (t && !Re(t))
      for (const o in t)
        r[o] == null && Uo(n, o, "");
    for (const o in r)
      Uo(n, o, r[o]);
  } else {
    const o = n.display;
    if (a) {
      if (t !== r) {
        const s = n[Zv];
        s && (r += ";" + s), n.cssText = r;
      }
    } else
      t && e.removeAttribute("style");
    As in e && (n.display = o);
  }
}
const Si = /\s*!important$/;
function Uo(e, t, r) {
  if (le(r))
    r.forEach((n) => Uo(e, t, n));
  else if (r == null && (r = ""), t.startsWith("--"))
    e.setProperty(t, r);
  else {
    const n = Jv(e, t);
    Si.test(r) ? e.setProperty(
      pt(n),
      r.replace(Si, ""),
      "important"
    ) : e[n] = r;
  }
}
const Ti = ["Webkit", "Moz", "ms"], yo = {};
function Jv(e, t) {
  const r = yo[t];
  if (r)
    return r;
  let n = ft(t);
  if (n !== "filter" && n in e)
    return yo[t] = n;
  n = Ha(n);
  for (let a = 0; a < Ti.length; a++) {
    const o = Ti[a] + n;
    if (o in e)
      return yo[t] = o;
  }
  return t;
}
const Pi = "http://www.w3.org/1999/xlink";
function Xv(e, t, r, n, a) {
  if (n && t.startsWith("xlink:"))
    r == null ? e.removeAttributeNS(Pi, t.slice(6, t.length)) : e.setAttributeNS(Pi, t, r);
  else {
    const o = ed(t);
    r == null || o && !vc(r) ? e.removeAttribute(t) : e.setAttribute(t, o ? "" : r);
  }
}
function ep(e, t, r, n, a, o, s) {
  if (t === "innerHTML" || t === "textContent") {
    n && s(n, a, o), e[t] = r ?? "";
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    e._value = r;
    const c = i === "OPTION" ? e.getAttribute("value") : e.value, u = r ?? "";
    c !== u && (e.value = u), r == null && e.removeAttribute(t);
    return;
  }
  let l = !1;
  if (r === "" || r == null) {
    const c = typeof e[t];
    c === "boolean" ? r = vc(r) : r == null && c === "string" ? (r = "", l = !0) : c === "number" && (r = 0, l = !0);
  }
  try {
    e[t] = r;
  } catch {
  }
  l && e.removeAttribute(t);
}
function tp(e, t, r, n) {
  e.addEventListener(t, r, n);
}
function rp(e, t, r, n) {
  e.removeEventListener(t, r, n);
}
const Ei = Symbol("_vei");
function np(e, t, r, n, a = null) {
  const o = e[Ei] || (e[Ei] = {}), s = o[t];
  if (n && s)
    s.value = n;
  else {
    const [i, l] = ap(t);
    if (n) {
      const c = o[t] = ip(n, a);
      tp(e, i, c, l);
    } else
      s && (rp(e, i, s, l), o[t] = void 0);
  }
}
const Yi = /(?:Once|Passive|Capture)$/;
function ap(e) {
  let t;
  if (Yi.test(e)) {
    t = {};
    let n;
    for (; n = e.match(Yi); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : pt(e.slice(2)), t];
}
let bo = 0;
const op = /* @__PURE__ */ Promise.resolve(), sp = () => bo || (op.then(() => bo = 0), bo = Date.now());
function ip(e, t) {
  const r = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= r.attached)
      return;
    mt(
      lp(n, r.value),
      t,
      5,
      [n]
    );
  };
  return r.value = e, r.attached = sp(), r;
}
function lp(e, t) {
  if (le(t)) {
    const r = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      r.call(e), e._stopped = !0;
    }, t.map((n) => (a) => !a._stopped && n && n(a));
  } else
    return t;
}
const Ni = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, cp = (e, t, r, n, a, o, s, i, l) => {
  const c = a === "svg";
  t === "class" ? Qv(e, n, c) : t === "style" ? qv(e, r, n) : Fa(t) ? os(t) || np(e, t, r, n, s) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : up(e, t, n, c)) ? ep(
    e,
    t,
    n,
    o,
    s,
    i,
    l
  ) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), Xv(e, t, n, c));
};
function up(e, t, r, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Ni(t) && ve(r));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const a = e.tagName;
    if (a === "IMG" || a === "VIDEO" || a === "CANVAS" || a === "SOURCE")
      return !1;
  }
  return Ni(t) && Re(r) ? !1 : t in e;
}
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function fp(e, t) {
  const r = /* @__PURE__ */ ze(e);
  class n extends ks {
    constructor(o) {
      super(r, o, t);
    }
  }
  return n.def = r, n;
}
const dp = typeof HTMLElement < "u" ? HTMLElement : class {
};
class ks extends dp {
  constructor(t, r = {}, n) {
    super(), this._def = t, this._props = r, this._instance = null, this._connected = !1, this._resolved = !1, this._numberProps = null, this._ob = null, this.shadowRoot && n ? n(this._createVNode(), this.shadowRoot) : (this.attachShadow({ mode: "open" }), this._def.__asyncLoader || this._resolveProps(this._def));
  }
  connectedCallback() {
    this._connected = !0, this._instance || (this._resolved ? this._update() : this._resolveDef());
  }
  disconnectedCallback() {
    this._connected = !1, this._ob && (this._ob.disconnect(), this._ob = null), _r(() => {
      this._connected || (Fi(null, this.shadowRoot), this._instance = null);
    });
  }
  /**
   * resolve inner component definition (handle possible async component)
   */
  _resolveDef() {
    this._resolved = !0;
    for (let n = 0; n < this.attributes.length; n++)
      this._setAttr(this.attributes[n].name);
    this._ob = new MutationObserver((n) => {
      for (const a of n)
        this._setAttr(a.attributeName);
    }), this._ob.observe(this, { attributes: !0 });
    const t = (n, a = !1) => {
      const { props: o, styles: s } = n;
      let i;
      if (o && !le(o))
        for (const l in o) {
          const c = o[l];
          (c === Number || c && c.type === Number) && (l in this._props && (this._props[l] = Io(this._props[l])), (i || (i = /* @__PURE__ */ Object.create(null)))[ft(l)] = !0);
        }
      this._numberProps = i, a && this._resolveProps(n), this._applyStyles(s), this._update();
    }, r = this._def.__asyncLoader;
    r ? r().then((n) => t(n, !0)) : t(this._def);
  }
  _resolveProps(t) {
    const { props: r } = t, n = le(r) ? r : Object.keys(r || {});
    for (const a of Object.keys(this))
      a[0] !== "_" && n.includes(a) && this._setProp(a, this[a], !0, !1);
    for (const a of n.map(ft))
      Object.defineProperty(this, a, {
        get() {
          return this._getProp(a);
        },
        set(o) {
          this._setProp(a, o);
        }
      });
  }
  _setAttr(t) {
    let r = this.getAttribute(t);
    const n = ft(t);
    this._numberProps && this._numberProps[n] && (r = Io(r)), this._setProp(n, r, !1);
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
  _setProp(t, r, n = !0, a = !0) {
    r !== this._props[t] && (this._props[t] = r, a && this._instance && this._update(), n && (r === !0 ? this.setAttribute(pt(t), "") : typeof r == "string" || typeof r == "number" ? this.setAttribute(pt(t), r + "") : r || this.removeAttribute(pt(t))));
  }
  _update() {
    Fi(this._createVNode(), this.shadowRoot);
  }
  _createVNode() {
    const t = ce(this._def, Be({}, this._props));
    return this._instance || (t.ce = (r) => {
      this._instance = r, r.isCE = !0;
      const n = (o, s) => {
        this.dispatchEvent(
          new CustomEvent(o, {
            detail: s
          })
        );
      };
      r.emit = (o, ...s) => {
        n(o, s), pt(o) !== o && n(pt(o), s);
      };
      let a = this;
      for (; a = a && (a.parentNode || a.host); )
        if (a instanceof ks) {
          r.parent = a._instance, r.provides = a._instance.provides;
          break;
        }
    }), t;
  }
  _applyStyles(t) {
    t && t.forEach((r) => {
      const n = document.createElement("style");
      n.textContent = r, this.shadowRoot.appendChild(n);
    });
  }
}
const vp = ["ctrl", "shift", "alt", "meta"], pp = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, t) => vp.some((r) => e[`${r}Key`] && !t.includes(r))
}, hp = (e, t) => {
  const r = e._withMods || (e._withMods = {}), n = t.join(".");
  return r[n] || (r[n] = (a, ...o) => {
    for (let s = 0; s < t.length; s++) {
      const i = pp[t[s]];
      if (i && i(a, t))
        return;
    }
    return e(a, ...o);
  });
}, gp = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Li = (e, t) => {
  const r = e._withKeys || (e._withKeys = {}), n = t.join(".");
  return r[n] || (r[n] = (a) => {
    if (!("key" in a))
      return;
    const o = pt(a.key);
    if (t.some((s) => s === o || gp[s] === o))
      return e(a);
  });
}, mp = /* @__PURE__ */ Be({ patchProp: cp }, Uv);
let Ri;
function yp() {
  return Ri || (Ri = _v(mp));
}
const Fi = (...e) => {
  yp().render(...e);
};
var st = "top", Dt = "bottom", _t = "right", it = "left", Cs = "auto", Gn = [st, Dt, _t, it], Xr = "start", Bn = "end", bp = "clippingParents", cu = "viewport", Dn = "popper", wp = "reference", Bi = /* @__PURE__ */ Gn.reduce(function(e, t) {
  return e.concat([t + "-" + Xr, t + "-" + Bn]);
}, []), uu = /* @__PURE__ */ [].concat(Gn, [Cs]).reduce(function(e, t) {
  return e.concat([t, t + "-" + Xr, t + "-" + Bn]);
}, []), Dp = "beforeRead", _p = "read", xp = "afterRead", Ap = "beforeMain", kp = "main", Cp = "afterMain", Mp = "beforeWrite", Op = "write", Ip = "afterWrite", $p = [Dp, _p, xp, Ap, kp, Cp, Mp, Op, Ip];
function Lt(e) {
  return e ? (e.nodeName || "").toLowerCase() : null;
}
function dt(e) {
  if (e == null)
    return window;
  if (e.toString() !== "[object Window]") {
    var t = e.ownerDocument;
    return t && t.defaultView || window;
  }
  return e;
}
function Ir(e) {
  var t = dt(e).Element;
  return e instanceof t || e instanceof Element;
}
function bt(e) {
  var t = dt(e).HTMLElement;
  return e instanceof t || e instanceof HTMLElement;
}
function Ms(e) {
  if (typeof ShadowRoot > "u")
    return !1;
  var t = dt(e).ShadowRoot;
  return e instanceof t || e instanceof ShadowRoot;
}
function Sp(e) {
  var t = e.state;
  Object.keys(t.elements).forEach(function(r) {
    var n = t.styles[r] || {}, a = t.attributes[r] || {}, o = t.elements[r];
    !bt(o) || !Lt(o) || (Object.assign(o.style, n), Object.keys(a).forEach(function(s) {
      var i = a[s];
      i === !1 ? o.removeAttribute(s) : o.setAttribute(s, i === !0 ? "" : i);
    }));
  });
}
function Tp(e) {
  var t = e.state, r = {
    popper: {
      position: t.options.strategy,
      left: "0",
      top: "0",
      margin: "0"
    },
    arrow: {
      position: "absolute"
    },
    reference: {}
  };
  return Object.assign(t.elements.popper.style, r.popper), t.styles = r, t.elements.arrow && Object.assign(t.elements.arrow.style, r.arrow), function() {
    Object.keys(t.elements).forEach(function(n) {
      var a = t.elements[n], o = t.attributes[n] || {}, s = Object.keys(t.styles.hasOwnProperty(n) ? t.styles[n] : r[n]), i = s.reduce(function(l, c) {
        return l[c] = "", l;
      }, {});
      !bt(a) || !Lt(a) || (Object.assign(a.style, i), Object.keys(o).forEach(function(l) {
        a.removeAttribute(l);
      }));
    });
  };
}
const Pp = {
  name: "applyStyles",
  enabled: !0,
  phase: "write",
  fn: Sp,
  effect: Tp,
  requires: ["computeStyles"]
};
function Nt(e) {
  return e.split("-")[0];
}
var Or = Math.max, Oa = Math.min, en = Math.round;
function zo() {
  var e = navigator.userAgentData;
  return e != null && e.brands && Array.isArray(e.brands) ? e.brands.map(function(t) {
    return t.brand + "/" + t.version;
  }).join(" ") : navigator.userAgent;
}
function fu() {
  return !/^((?!chrome|android).)*safari/i.test(zo());
}
function tn(e, t, r) {
  t === void 0 && (t = !1), r === void 0 && (r = !1);
  var n = e.getBoundingClientRect(), a = 1, o = 1;
  t && bt(e) && (a = e.offsetWidth > 0 && en(n.width) / e.offsetWidth || 1, o = e.offsetHeight > 0 && en(n.height) / e.offsetHeight || 1);
  var s = Ir(e) ? dt(e) : window, i = s.visualViewport, l = !fu() && r, c = (n.left + (l && i ? i.offsetLeft : 0)) / a, u = (n.top + (l && i ? i.offsetTop : 0)) / o, f = n.width / a, d = n.height / o;
  return {
    width: f,
    height: d,
    top: u,
    right: c + f,
    bottom: u + d,
    left: c,
    x: c,
    y: u
  };
}
function Os(e) {
  var t = tn(e), r = e.offsetWidth, n = e.offsetHeight;
  return Math.abs(t.width - r) <= 1 && (r = t.width), Math.abs(t.height - n) <= 1 && (n = t.height), {
    x: e.offsetLeft,
    y: e.offsetTop,
    width: r,
    height: n
  };
}
function du(e, t) {
  var r = t.getRootNode && t.getRootNode();
  if (e.contains(t))
    return !0;
  if (r && Ms(r)) {
    var n = t;
    do {
      if (n && e.isSameNode(n))
        return !0;
      n = n.parentNode || n.host;
    } while (n);
  }
  return !1;
}
function Kt(e) {
  return dt(e).getComputedStyle(e);
}
function Ep(e) {
  return ["table", "td", "th"].indexOf(Lt(e)) >= 0;
}
function dr(e) {
  return ((Ir(e) ? e.ownerDocument : (
    // $FlowFixMe[prop-missing]
    e.document
  )) || window.document).documentElement;
}
function Xa(e) {
  return Lt(e) === "html" ? e : (
    // this is a quicker (but less type safe) way to save quite some bytes from the bundle
    // $FlowFixMe[incompatible-return]
    // $FlowFixMe[prop-missing]
    e.assignedSlot || // step into the shadow DOM of the parent of a slotted node
    e.parentNode || // DOM Element detected
    (Ms(e) ? e.host : null) || // ShadowRoot detected
    // $FlowFixMe[incompatible-call]: HTMLElement is a Node
    dr(e)
  );
}
function ji(e) {
  return !bt(e) || // https://github.com/popperjs/popper-core/issues/837
  Kt(e).position === "fixed" ? null : e.offsetParent;
}
function Yp(e) {
  var t = /firefox/i.test(zo()), r = /Trident/i.test(zo());
  if (r && bt(e)) {
    var n = Kt(e);
    if (n.position === "fixed")
      return null;
  }
  var a = Xa(e);
  for (Ms(a) && (a = a.host); bt(a) && ["html", "body"].indexOf(Lt(a)) < 0; ) {
    var o = Kt(a);
    if (o.transform !== "none" || o.perspective !== "none" || o.contain === "paint" || ["transform", "perspective"].indexOf(o.willChange) !== -1 || t && o.willChange === "filter" || t && o.filter && o.filter !== "none")
      return a;
    a = a.parentNode;
  }
  return null;
}
function Vn(e) {
  for (var t = dt(e), r = ji(e); r && Ep(r) && Kt(r).position === "static"; )
    r = ji(r);
  return r && (Lt(r) === "html" || Lt(r) === "body" && Kt(r).position === "static") ? t : r || Yp(e) || t;
}
function Is(e) {
  return ["top", "bottom"].indexOf(e) >= 0 ? "x" : "y";
}
function Pn(e, t, r) {
  return Or(e, Oa(t, r));
}
function Np(e, t, r) {
  var n = Pn(e, t, r);
  return n > r ? r : n;
}
function vu() {
  return {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0
  };
}
function pu(e) {
  return Object.assign({}, vu(), e);
}
function hu(e, t) {
  return t.reduce(function(r, n) {
    return r[n] = e, r;
  }, {});
}
var Lp = function(t, r) {
  return t = typeof t == "function" ? t(Object.assign({}, r.rects, {
    placement: r.placement
  })) : t, pu(typeof t != "number" ? t : hu(t, Gn));
};
function Rp(e) {
  var t, r = e.state, n = e.name, a = e.options, o = r.elements.arrow, s = r.modifiersData.popperOffsets, i = Nt(r.placement), l = Is(i), c = [it, _t].indexOf(i) >= 0, u = c ? "height" : "width";
  if (!(!o || !s)) {
    var f = Lp(a.padding, r), d = Os(o), h = l === "y" ? st : it, m = l === "y" ? Dt : _t, b = r.rects.reference[u] + r.rects.reference[l] - s[l] - r.rects.popper[u], _ = s[l] - r.rects.reference[l], y = Vn(o), z = y ? l === "y" ? y.clientHeight || 0 : y.clientWidth || 0 : 0, Y = b / 2 - _ / 2, I = f[h], x = z - d[u] - f[m], Z = z / 2 - d[u] / 2 + Y, W = Pn(I, Z, x), N = l;
    r.modifiersData[n] = (t = {}, t[N] = W, t.centerOffset = W - Z, t);
  }
}
function Fp(e) {
  var t = e.state, r = e.options, n = r.element, a = n === void 0 ? "[data-popper-arrow]" : n;
  a != null && (typeof a == "string" && (a = t.elements.popper.querySelector(a), !a) || du(t.elements.popper, a) && (t.elements.arrow = a));
}
const Bp = {
  name: "arrow",
  enabled: !0,
  phase: "main",
  fn: Rp,
  effect: Fp,
  requires: ["popperOffsets"],
  requiresIfExists: ["preventOverflow"]
};
function rn(e) {
  return e.split("-")[1];
}
var jp = {
  top: "auto",
  right: "auto",
  bottom: "auto",
  left: "auto"
};
function Hp(e, t) {
  var r = e.x, n = e.y, a = t.devicePixelRatio || 1;
  return {
    x: en(r * a) / a || 0,
    y: en(n * a) / a || 0
  };
}
function Hi(e) {
  var t, r = e.popper, n = e.popperRect, a = e.placement, o = e.variation, s = e.offsets, i = e.position, l = e.gpuAcceleration, c = e.adaptive, u = e.roundOffsets, f = e.isFixed, d = s.x, h = d === void 0 ? 0 : d, m = s.y, b = m === void 0 ? 0 : m, _ = typeof u == "function" ? u({
    x: h,
    y: b
  }) : {
    x: h,
    y: b
  };
  h = _.x, b = _.y;
  var y = s.hasOwnProperty("x"), z = s.hasOwnProperty("y"), Y = it, I = st, x = window;
  if (c) {
    var Z = Vn(r), W = "clientHeight", N = "clientWidth";
    if (Z === dt(r) && (Z = dr(r), Kt(Z).position !== "static" && i === "absolute" && (W = "scrollHeight", N = "scrollWidth")), Z = Z, a === st || (a === it || a === _t) && o === Bn) {
      I = Dt;
      var J = f && Z === x && x.visualViewport ? x.visualViewport.height : (
        // $FlowFixMe[prop-missing]
        Z[W]
      );
      b -= J - n.height, b *= l ? 1 : -1;
    }
    if (a === it || (a === st || a === Dt) && o === Bn) {
      Y = _t;
      var q = f && Z === x && x.visualViewport ? x.visualViewport.width : (
        // $FlowFixMe[prop-missing]
        Z[N]
      );
      h -= q - n.width, h *= l ? 1 : -1;
    }
  }
  var ae = Object.assign({
    position: i
  }, c && jp), A = u === !0 ? Hp({
    x: h,
    y: b
  }, dt(r)) : {
    x: h,
    y: b
  };
  if (h = A.x, b = A.y, l) {
    var V;
    return Object.assign({}, ae, (V = {}, V[I] = z ? "0" : "", V[Y] = y ? "0" : "", V.transform = (x.devicePixelRatio || 1) <= 1 ? "translate(" + h + "px, " + b + "px)" : "translate3d(" + h + "px, " + b + "px, 0)", V));
  }
  return Object.assign({}, ae, (t = {}, t[I] = z ? b + "px" : "", t[Y] = y ? h + "px" : "", t.transform = "", t));
}
function Up(e) {
  var t = e.state, r = e.options, n = r.gpuAcceleration, a = n === void 0 ? !0 : n, o = r.adaptive, s = o === void 0 ? !0 : o, i = r.roundOffsets, l = i === void 0 ? !0 : i, c = {
    placement: Nt(t.placement),
    variation: rn(t.placement),
    popper: t.elements.popper,
    popperRect: t.rects.popper,
    gpuAcceleration: a,
    isFixed: t.options.strategy === "fixed"
  };
  t.modifiersData.popperOffsets != null && (t.styles.popper = Object.assign({}, t.styles.popper, Hi(Object.assign({}, c, {
    offsets: t.modifiersData.popperOffsets,
    position: t.options.strategy,
    adaptive: s,
    roundOffsets: l
  })))), t.modifiersData.arrow != null && (t.styles.arrow = Object.assign({}, t.styles.arrow, Hi(Object.assign({}, c, {
    offsets: t.modifiersData.arrow,
    position: "absolute",
    adaptive: !1,
    roundOffsets: l
  })))), t.attributes.popper = Object.assign({}, t.attributes.popper, {
    "data-popper-placement": t.placement
  });
}
const zp = {
  name: "computeStyles",
  enabled: !0,
  phase: "beforeWrite",
  fn: Up,
  data: {}
};
var sa = {
  passive: !0
};
function Wp(e) {
  var t = e.state, r = e.instance, n = e.options, a = n.scroll, o = a === void 0 ? !0 : a, s = n.resize, i = s === void 0 ? !0 : s, l = dt(t.elements.popper), c = [].concat(t.scrollParents.reference, t.scrollParents.popper);
  return o && c.forEach(function(u) {
    u.addEventListener("scroll", r.update, sa);
  }), i && l.addEventListener("resize", r.update, sa), function() {
    o && c.forEach(function(u) {
      u.removeEventListener("scroll", r.update, sa);
    }), i && l.removeEventListener("resize", r.update, sa);
  };
}
const Kp = {
  name: "eventListeners",
  enabled: !0,
  phase: "write",
  fn: function() {
  },
  effect: Wp,
  data: {}
};
var Gp = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function ga(e) {
  return e.replace(/left|right|bottom|top/g, function(t) {
    return Gp[t];
  });
}
var Vp = {
  start: "end",
  end: "start"
};
function Ui(e) {
  return e.replace(/start|end/g, function(t) {
    return Vp[t];
  });
}
function $s(e) {
  var t = dt(e), r = t.pageXOffset, n = t.pageYOffset;
  return {
    scrollLeft: r,
    scrollTop: n
  };
}
function Ss(e) {
  return tn(dr(e)).left + $s(e).scrollLeft;
}
function Qp(e, t) {
  var r = dt(e), n = dr(e), a = r.visualViewport, o = n.clientWidth, s = n.clientHeight, i = 0, l = 0;
  if (a) {
    o = a.width, s = a.height;
    var c = fu();
    (c || !c && t === "fixed") && (i = a.offsetLeft, l = a.offsetTop);
  }
  return {
    width: o,
    height: s,
    x: i + Ss(e),
    y: l
  };
}
function Zp(e) {
  var t, r = dr(e), n = $s(e), a = (t = e.ownerDocument) == null ? void 0 : t.body, o = Or(r.scrollWidth, r.clientWidth, a ? a.scrollWidth : 0, a ? a.clientWidth : 0), s = Or(r.scrollHeight, r.clientHeight, a ? a.scrollHeight : 0, a ? a.clientHeight : 0), i = -n.scrollLeft + Ss(e), l = -n.scrollTop;
  return Kt(a || r).direction === "rtl" && (i += Or(r.clientWidth, a ? a.clientWidth : 0) - o), {
    width: o,
    height: s,
    x: i,
    y: l
  };
}
function Ts(e) {
  var t = Kt(e), r = t.overflow, n = t.overflowX, a = t.overflowY;
  return /auto|scroll|overlay|hidden/.test(r + a + n);
}
function gu(e) {
  return ["html", "body", "#document"].indexOf(Lt(e)) >= 0 ? e.ownerDocument.body : bt(e) && Ts(e) ? e : gu(Xa(e));
}
function En(e, t) {
  var r;
  t === void 0 && (t = []);
  var n = gu(e), a = n === ((r = e.ownerDocument) == null ? void 0 : r.body), o = dt(n), s = a ? [o].concat(o.visualViewport || [], Ts(n) ? n : []) : n, i = t.concat(s);
  return a ? i : (
    // $FlowFixMe[incompatible-call]: isBody tells us target will be an HTMLElement here
    i.concat(En(Xa(s)))
  );
}
function Wo(e) {
  return Object.assign({}, e, {
    left: e.x,
    top: e.y,
    right: e.x + e.width,
    bottom: e.y + e.height
  });
}
function qp(e, t) {
  var r = tn(e, !1, t === "fixed");
  return r.top = r.top + e.clientTop, r.left = r.left + e.clientLeft, r.bottom = r.top + e.clientHeight, r.right = r.left + e.clientWidth, r.width = e.clientWidth, r.height = e.clientHeight, r.x = r.left, r.y = r.top, r;
}
function zi(e, t, r) {
  return t === cu ? Wo(Qp(e, r)) : Ir(t) ? qp(t, r) : Wo(Zp(dr(e)));
}
function Jp(e) {
  var t = En(Xa(e)), r = ["absolute", "fixed"].indexOf(Kt(e).position) >= 0, n = r && bt(e) ? Vn(e) : e;
  return Ir(n) ? t.filter(function(a) {
    return Ir(a) && du(a, n) && Lt(a) !== "body";
  }) : [];
}
function Xp(e, t, r, n) {
  var a = t === "clippingParents" ? Jp(e) : [].concat(t), o = [].concat(a, [r]), s = o[0], i = o.reduce(function(l, c) {
    var u = zi(e, c, n);
    return l.top = Or(u.top, l.top), l.right = Oa(u.right, l.right), l.bottom = Oa(u.bottom, l.bottom), l.left = Or(u.left, l.left), l;
  }, zi(e, s, n));
  return i.width = i.right - i.left, i.height = i.bottom - i.top, i.x = i.left, i.y = i.top, i;
}
function mu(e) {
  var t = e.reference, r = e.element, n = e.placement, a = n ? Nt(n) : null, o = n ? rn(n) : null, s = t.x + t.width / 2 - r.width / 2, i = t.y + t.height / 2 - r.height / 2, l;
  switch (a) {
    case st:
      l = {
        x: s,
        y: t.y - r.height
      };
      break;
    case Dt:
      l = {
        x: s,
        y: t.y + t.height
      };
      break;
    case _t:
      l = {
        x: t.x + t.width,
        y: i
      };
      break;
    case it:
      l = {
        x: t.x - r.width,
        y: i
      };
      break;
    default:
      l = {
        x: t.x,
        y: t.y
      };
  }
  var c = a ? Is(a) : null;
  if (c != null) {
    var u = c === "y" ? "height" : "width";
    switch (o) {
      case Xr:
        l[c] = l[c] - (t[u] / 2 - r[u] / 2);
        break;
      case Bn:
        l[c] = l[c] + (t[u] / 2 - r[u] / 2);
        break;
    }
  }
  return l;
}
function jn(e, t) {
  t === void 0 && (t = {});
  var r = t, n = r.placement, a = n === void 0 ? e.placement : n, o = r.strategy, s = o === void 0 ? e.strategy : o, i = r.boundary, l = i === void 0 ? bp : i, c = r.rootBoundary, u = c === void 0 ? cu : c, f = r.elementContext, d = f === void 0 ? Dn : f, h = r.altBoundary, m = h === void 0 ? !1 : h, b = r.padding, _ = b === void 0 ? 0 : b, y = pu(typeof _ != "number" ? _ : hu(_, Gn)), z = d === Dn ? wp : Dn, Y = e.rects.popper, I = e.elements[m ? z : d], x = Xp(Ir(I) ? I : I.contextElement || dr(e.elements.popper), l, u, s), Z = tn(e.elements.reference), W = mu({
    reference: Z,
    element: Y,
    strategy: "absolute",
    placement: a
  }), N = Wo(Object.assign({}, Y, W)), J = d === Dn ? N : Z, q = {
    top: x.top - J.top + y.top,
    bottom: J.bottom - x.bottom + y.bottom,
    left: x.left - J.left + y.left,
    right: J.right - x.right + y.right
  }, ae = e.modifiersData.offset;
  if (d === Dn && ae) {
    var A = ae[a];
    Object.keys(q).forEach(function(V) {
      var ue = [_t, Dt].indexOf(V) >= 0 ? 1 : -1, re = [st, Dt].indexOf(V) >= 0 ? "y" : "x";
      q[V] += A[re] * ue;
    });
  }
  return q;
}
function eh(e, t) {
  t === void 0 && (t = {});
  var r = t, n = r.placement, a = r.boundary, o = r.rootBoundary, s = r.padding, i = r.flipVariations, l = r.allowedAutoPlacements, c = l === void 0 ? uu : l, u = rn(n), f = u ? i ? Bi : Bi.filter(function(m) {
    return rn(m) === u;
  }) : Gn, d = f.filter(function(m) {
    return c.indexOf(m) >= 0;
  });
  d.length === 0 && (d = f);
  var h = d.reduce(function(m, b) {
    return m[b] = jn(e, {
      placement: b,
      boundary: a,
      rootBoundary: o,
      padding: s
    })[Nt(b)], m;
  }, {});
  return Object.keys(h).sort(function(m, b) {
    return h[m] - h[b];
  });
}
function th(e) {
  if (Nt(e) === Cs)
    return [];
  var t = ga(e);
  return [Ui(e), t, Ui(t)];
}
function rh(e) {
  var t = e.state, r = e.options, n = e.name;
  if (!t.modifiersData[n]._skip) {
    for (var a = r.mainAxis, o = a === void 0 ? !0 : a, s = r.altAxis, i = s === void 0 ? !0 : s, l = r.fallbackPlacements, c = r.padding, u = r.boundary, f = r.rootBoundary, d = r.altBoundary, h = r.flipVariations, m = h === void 0 ? !0 : h, b = r.allowedAutoPlacements, _ = t.options.placement, y = Nt(_), z = y === _, Y = l || (z || !m ? [ga(_)] : th(_)), I = [_].concat(Y).reduce(function(pe, Me) {
      return pe.concat(Nt(Me) === Cs ? eh(t, {
        placement: Me,
        boundary: u,
        rootBoundary: f,
        padding: c,
        flipVariations: m,
        allowedAutoPlacements: b
      }) : Me);
    }, []), x = t.rects.reference, Z = t.rects.popper, W = /* @__PURE__ */ new Map(), N = !0, J = I[0], q = 0; q < I.length; q++) {
      var ae = I[q], A = Nt(ae), V = rn(ae) === Xr, ue = [st, Dt].indexOf(A) >= 0, re = ue ? "width" : "height", k = jn(t, {
        placement: ae,
        boundary: u,
        rootBoundary: f,
        altBoundary: d,
        padding: c
      }), E = ue ? V ? _t : it : V ? Dt : st;
      x[re] > Z[re] && (E = ga(E));
      var B = ga(E), ne = [];
      if (o && ne.push(k[A] <= 0), i && ne.push(k[E] <= 0, k[B] <= 0), ne.every(function(pe) {
        return pe;
      })) {
        J = ae, N = !1;
        break;
      }
      W.set(ae, ne);
    }
    if (N)
      for (var T = m ? 3 : 1, ie = function(Me) {
        var me = I.find(function(Ae) {
          var Pe = W.get(Ae);
          if (Pe)
            return Pe.slice(0, Me).every(function(Fe) {
              return Fe;
            });
        });
        if (me)
          return J = me, "break";
      }, j = T; j > 0; j--) {
        var ge = ie(j);
        if (ge === "break")
          break;
      }
    t.placement !== J && (t.modifiersData[n]._skip = !0, t.placement = J, t.reset = !0);
  }
}
const nh = {
  name: "flip",
  enabled: !0,
  phase: "main",
  fn: rh,
  requiresIfExists: ["offset"],
  data: {
    _skip: !1
  }
};
function Wi(e, t, r) {
  return r === void 0 && (r = {
    x: 0,
    y: 0
  }), {
    top: e.top - t.height - r.y,
    right: e.right - t.width + r.x,
    bottom: e.bottom - t.height + r.y,
    left: e.left - t.width - r.x
  };
}
function Ki(e) {
  return [st, _t, Dt, it].some(function(t) {
    return e[t] >= 0;
  });
}
function ah(e) {
  var t = e.state, r = e.name, n = t.rects.reference, a = t.rects.popper, o = t.modifiersData.preventOverflow, s = jn(t, {
    elementContext: "reference"
  }), i = jn(t, {
    altBoundary: !0
  }), l = Wi(s, n), c = Wi(i, a, o), u = Ki(l), f = Ki(c);
  t.modifiersData[r] = {
    referenceClippingOffsets: l,
    popperEscapeOffsets: c,
    isReferenceHidden: u,
    hasPopperEscaped: f
  }, t.attributes.popper = Object.assign({}, t.attributes.popper, {
    "data-popper-reference-hidden": u,
    "data-popper-escaped": f
  });
}
const oh = {
  name: "hide",
  enabled: !0,
  phase: "main",
  requiresIfExists: ["preventOverflow"],
  fn: ah
};
function sh(e, t, r) {
  var n = Nt(e), a = [it, st].indexOf(n) >= 0 ? -1 : 1, o = typeof r == "function" ? r(Object.assign({}, t, {
    placement: e
  })) : r, s = o[0], i = o[1];
  return s = s || 0, i = (i || 0) * a, [it, _t].indexOf(n) >= 0 ? {
    x: i,
    y: s
  } : {
    x: s,
    y: i
  };
}
function ih(e) {
  var t = e.state, r = e.options, n = e.name, a = r.offset, o = a === void 0 ? [0, 0] : a, s = uu.reduce(function(u, f) {
    return u[f] = sh(f, t.rects, o), u;
  }, {}), i = s[t.placement], l = i.x, c = i.y;
  t.modifiersData.popperOffsets != null && (t.modifiersData.popperOffsets.x += l, t.modifiersData.popperOffsets.y += c), t.modifiersData[n] = s;
}
const lh = {
  name: "offset",
  enabled: !0,
  phase: "main",
  requires: ["popperOffsets"],
  fn: ih
};
function ch(e) {
  var t = e.state, r = e.name;
  t.modifiersData[r] = mu({
    reference: t.rects.reference,
    element: t.rects.popper,
    strategy: "absolute",
    placement: t.placement
  });
}
const uh = {
  name: "popperOffsets",
  enabled: !0,
  phase: "read",
  fn: ch,
  data: {}
};
function fh(e) {
  return e === "x" ? "y" : "x";
}
function dh(e) {
  var t = e.state, r = e.options, n = e.name, a = r.mainAxis, o = a === void 0 ? !0 : a, s = r.altAxis, i = s === void 0 ? !1 : s, l = r.boundary, c = r.rootBoundary, u = r.altBoundary, f = r.padding, d = r.tether, h = d === void 0 ? !0 : d, m = r.tetherOffset, b = m === void 0 ? 0 : m, _ = jn(t, {
    boundary: l,
    rootBoundary: c,
    padding: f,
    altBoundary: u
  }), y = Nt(t.placement), z = rn(t.placement), Y = !z, I = Is(y), x = fh(I), Z = t.modifiersData.popperOffsets, W = t.rects.reference, N = t.rects.popper, J = typeof b == "function" ? b(Object.assign({}, t.rects, {
    placement: t.placement
  })) : b, q = typeof J == "number" ? {
    mainAxis: J,
    altAxis: J
  } : Object.assign({
    mainAxis: 0,
    altAxis: 0
  }, J), ae = t.modifiersData.offset ? t.modifiersData.offset[t.placement] : null, A = {
    x: 0,
    y: 0
  };
  if (Z) {
    if (o) {
      var V, ue = I === "y" ? st : it, re = I === "y" ? Dt : _t, k = I === "y" ? "height" : "width", E = Z[I], B = E + _[ue], ne = E - _[re], T = h ? -N[k] / 2 : 0, ie = z === Xr ? W[k] : N[k], j = z === Xr ? -N[k] : -W[k], ge = t.elements.arrow, pe = h && ge ? Os(ge) : {
        width: 0,
        height: 0
      }, Me = t.modifiersData["arrow#persistent"] ? t.modifiersData["arrow#persistent"].padding : vu(), me = Me[ue], Ae = Me[re], Pe = Pn(0, W[k], pe[k]), Fe = Y ? W[k] / 2 - T - Pe - me - q.mainAxis : ie - Pe - me - q.mainAxis, ct = Y ? -W[k] / 2 + T + Pe + Ae + q.mainAxis : j + Pe + Ae + q.mainAxis, qe = t.elements.arrow && Vn(t.elements.arrow), v = qe ? I === "y" ? qe.clientTop || 0 : qe.clientLeft || 0 : 0, g = (V = ae == null ? void 0 : ae[I]) != null ? V : 0, w = E + Fe - g - v, M = E + ct - g, C = Pn(h ? Oa(B, w) : B, E, h ? Or(ne, M) : ne);
      Z[I] = C, A[I] = C - E;
    }
    if (i) {
      var R, H = I === "x" ? st : it, L = I === "x" ? Dt : _t, F = Z[x], $ = x === "y" ? "height" : "width", K = F + _[H], te = F - _[L], X = [st, it].indexOf(y) !== -1, se = (R = ae == null ? void 0 : ae[x]) != null ? R : 0, fe = X ? K : F - W[$] - N[$] - se + q.altAxis, he = X ? F + W[$] + N[$] - se - q.altAxis : te, De = h && X ? Np(fe, F, he) : Pn(h ? fe : K, F, h ? he : te);
      Z[x] = De, A[x] = De - F;
    }
    t.modifiersData[n] = A;
  }
}
const vh = {
  name: "preventOverflow",
  enabled: !0,
  phase: "main",
  fn: dh,
  requiresIfExists: ["offset"]
};
function ph(e) {
  return {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  };
}
function hh(e) {
  return e === dt(e) || !bt(e) ? $s(e) : ph(e);
}
function gh(e) {
  var t = e.getBoundingClientRect(), r = en(t.width) / e.offsetWidth || 1, n = en(t.height) / e.offsetHeight || 1;
  return r !== 1 || n !== 1;
}
function mh(e, t, r) {
  r === void 0 && (r = !1);
  var n = bt(t), a = bt(t) && gh(t), o = dr(t), s = tn(e, a, r), i = {
    scrollLeft: 0,
    scrollTop: 0
  }, l = {
    x: 0,
    y: 0
  };
  return (n || !n && !r) && ((Lt(t) !== "body" || // https://github.com/popperjs/popper-core/issues/1078
  Ts(o)) && (i = hh(t)), bt(t) ? (l = tn(t, !0), l.x += t.clientLeft, l.y += t.clientTop) : o && (l.x = Ss(o))), {
    x: s.left + i.scrollLeft - l.x,
    y: s.top + i.scrollTop - l.y,
    width: s.width,
    height: s.height
  };
}
function yh(e) {
  var t = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), n = [];
  e.forEach(function(o) {
    t.set(o.name, o);
  });
  function a(o) {
    r.add(o.name);
    var s = [].concat(o.requires || [], o.requiresIfExists || []);
    s.forEach(function(i) {
      if (!r.has(i)) {
        var l = t.get(i);
        l && a(l);
      }
    }), n.push(o);
  }
  return e.forEach(function(o) {
    r.has(o.name) || a(o);
  }), n;
}
function bh(e) {
  var t = yh(e);
  return $p.reduce(function(r, n) {
    return r.concat(t.filter(function(a) {
      return a.phase === n;
    }));
  }, []);
}
function wh(e) {
  var t;
  return function() {
    return t || (t = new Promise(function(r) {
      Promise.resolve().then(function() {
        t = void 0, r(e());
      });
    })), t;
  };
}
function Dh(e) {
  var t = e.reduce(function(r, n) {
    var a = r[n.name];
    return r[n.name] = a ? Object.assign({}, a, n, {
      options: Object.assign({}, a.options, n.options),
      data: Object.assign({}, a.data, n.data)
    }) : n, r;
  }, {});
  return Object.keys(t).map(function(r) {
    return t[r];
  });
}
var Gi = {
  placement: "bottom",
  modifiers: [],
  strategy: "absolute"
};
function Vi() {
  for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++)
    t[r] = arguments[r];
  return !t.some(function(n) {
    return !(n && typeof n.getBoundingClientRect == "function");
  });
}
function _h(e) {
  e === void 0 && (e = {});
  var t = e, r = t.defaultModifiers, n = r === void 0 ? [] : r, a = t.defaultOptions, o = a === void 0 ? Gi : a;
  return function(i, l, c) {
    c === void 0 && (c = o);
    var u = {
      placement: "bottom",
      orderedModifiers: [],
      options: Object.assign({}, Gi, o),
      modifiersData: {},
      elements: {
        reference: i,
        popper: l
      },
      attributes: {},
      styles: {}
    }, f = [], d = !1, h = {
      state: u,
      setOptions: function(y) {
        var z = typeof y == "function" ? y(u.options) : y;
        b(), u.options = Object.assign({}, o, u.options, z), u.scrollParents = {
          reference: Ir(i) ? En(i) : i.contextElement ? En(i.contextElement) : [],
          popper: En(l)
        };
        var Y = bh(Dh([].concat(n, u.options.modifiers)));
        return u.orderedModifiers = Y.filter(function(I) {
          return I.enabled;
        }), m(), h.update();
      },
      // Sync update – it will always be executed, even if not necessary. This
      // is useful for low frequency updates where sync behavior simplifies the
      // logic.
      // For high frequency updates (e.g. `resize` and `scroll` events), always
      // prefer the async Popper#update method
      forceUpdate: function() {
        if (!d) {
          var y = u.elements, z = y.reference, Y = y.popper;
          if (Vi(z, Y)) {
            u.rects = {
              reference: mh(z, Vn(Y), u.options.strategy === "fixed"),
              popper: Os(Y)
            }, u.reset = !1, u.placement = u.options.placement, u.orderedModifiers.forEach(function(q) {
              return u.modifiersData[q.name] = Object.assign({}, q.data);
            });
            for (var I = 0; I < u.orderedModifiers.length; I++) {
              if (u.reset === !0) {
                u.reset = !1, I = -1;
                continue;
              }
              var x = u.orderedModifiers[I], Z = x.fn, W = x.options, N = W === void 0 ? {} : W, J = x.name;
              typeof Z == "function" && (u = Z({
                state: u,
                options: N,
                name: J,
                instance: h
              }) || u);
            }
          }
        }
      },
      // Async and optimistically optimized update – it will not be executed if
      // not necessary (debounced to run at most once-per-tick)
      update: wh(function() {
        return new Promise(function(_) {
          h.forceUpdate(), _(u);
        });
      }),
      destroy: function() {
        b(), d = !0;
      }
    };
    if (!Vi(i, l))
      return h;
    h.setOptions(c).then(function(_) {
      !d && c.onFirstUpdate && c.onFirstUpdate(_);
    });
    function m() {
      u.orderedModifiers.forEach(function(_) {
        var y = _.name, z = _.options, Y = z === void 0 ? {} : z, I = _.effect;
        if (typeof I == "function") {
          var x = I({
            state: u,
            name: y,
            instance: h,
            options: Y
          }), Z = function() {
          };
          f.push(x || Z);
        }
      });
    }
    function b() {
      f.forEach(function(_) {
        return _();
      }), f = [];
    }
    return h;
  };
}
var xh = [Kp, uh, zp, Pp, lh, nh, vh, Bp, oh], Ah = /* @__PURE__ */ _h({
  defaultModifiers: xh
}), kh = Object.defineProperty, Ch = (e, t, r) => t in e ? kh(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, oe = (e, t, r) => (Ch(e, typeof t != "symbol" ? t + "" : t, r), r), ia = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function yu(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Mh = Object.prototype, Oh = Mh.hasOwnProperty;
function Ih(e, t) {
  return e != null && Oh.call(e, t);
}
var $h = Ih, Sh = Array.isArray, Ct = Sh, Th = typeof ia == "object" && ia && ia.Object === Object && ia, bu = Th, Ph = bu, Eh = typeof self == "object" && self && self.Object === Object && self, Yh = Ph || Eh || Function("return this")(), Rt = Yh, Nh = Rt, Lh = Nh.Symbol, eo = Lh, Qi = eo, wu = Object.prototype, Rh = wu.hasOwnProperty, Fh = wu.toString, _n = Qi ? Qi.toStringTag : void 0;
function Bh(e) {
  var t = Rh.call(e, _n), r = e[_n];
  try {
    e[_n] = void 0;
    var n = !0;
  } catch {
  }
  var a = Fh.call(e);
  return n && (t ? e[_n] = r : delete e[_n]), a;
}
var jh = Bh, Hh = Object.prototype, Uh = Hh.toString;
function zh(e) {
  return Uh.call(e);
}
var Wh = zh, Zi = eo, Kh = jh, Gh = Wh, Vh = "[object Null]", Qh = "[object Undefined]", qi = Zi ? Zi.toStringTag : void 0;
function Zh(e) {
  return e == null ? e === void 0 ? Qh : Vh : qi && qi in Object(e) ? Kh(e) : Gh(e);
}
var Ft = Zh;
function qh(e) {
  return e != null && typeof e == "object";
}
var Mt = qh, Jh = Ft, Xh = Mt, eg = "[object Symbol]";
function tg(e) {
  return typeof e == "symbol" || Xh(e) && Jh(e) == eg;
}
var Ps = tg, rg = Ct, ng = Ps, ag = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, og = /^\w*$/;
function sg(e, t) {
  if (rg(e))
    return !1;
  var r = typeof e;
  return r == "number" || r == "symbol" || r == "boolean" || e == null || ng(e) ? !0 : og.test(e) || !ag.test(e) || t != null && e in Object(t);
}
var Es = sg;
function ig(e) {
  var t = typeof e;
  return e != null && (t == "object" || t == "function");
}
var Zt = ig, lg = Ft, cg = Zt, ug = "[object AsyncFunction]", fg = "[object Function]", dg = "[object GeneratorFunction]", vg = "[object Proxy]";
function pg(e) {
  if (!cg(e))
    return !1;
  var t = lg(e);
  return t == fg || t == dg || t == ug || t == vg;
}
var Yr = pg, hg = Rt, gg = hg["__core-js_shared__"], mg = gg, wo = mg, Ji = function() {
  var e = /[^.]+$/.exec(wo && wo.keys && wo.keys.IE_PROTO || "");
  return e ? "Symbol(src)_1." + e : "";
}();
function yg(e) {
  return !!Ji && Ji in e;
}
var bg = yg, wg = Function.prototype, Dg = wg.toString;
function _g(e) {
  if (e != null) {
    try {
      return Dg.call(e);
    } catch {
    }
    try {
      return e + "";
    } catch {
    }
  }
  return "";
}
var Du = _g, xg = Yr, Ag = bg, kg = Zt, Cg = Du, Mg = /[\\^$.*+?()[\]{}|]/g, Og = /^\[object .+?Constructor\]$/, Ig = Function.prototype, $g = Object.prototype, Sg = Ig.toString, Tg = $g.hasOwnProperty, Pg = RegExp(
  "^" + Sg.call(Tg).replace(Mg, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
);
function Eg(e) {
  if (!kg(e) || Ag(e))
    return !1;
  var t = xg(e) ? Pg : Og;
  return t.test(Cg(e));
}
var Yg = Eg;
function Ng(e, t) {
  return e == null ? void 0 : e[t];
}
var Lg = Ng, Rg = Yg, Fg = Lg;
function Bg(e, t) {
  var r = Fg(e, t);
  return Rg(r) ? r : void 0;
}
var Nr = Bg, jg = Nr, Hg = jg(Object, "create"), to = Hg, Xi = to;
function Ug() {
  this.__data__ = Xi ? Xi(null) : {}, this.size = 0;
}
var zg = Ug;
function Wg(e) {
  var t = this.has(e) && delete this.__data__[e];
  return this.size -= t ? 1 : 0, t;
}
var Kg = Wg, Gg = to, Vg = "__lodash_hash_undefined__", Qg = Object.prototype, Zg = Qg.hasOwnProperty;
function qg(e) {
  var t = this.__data__;
  if (Gg) {
    var r = t[e];
    return r === Vg ? void 0 : r;
  }
  return Zg.call(t, e) ? t[e] : void 0;
}
var Jg = qg, Xg = to, em = Object.prototype, tm = em.hasOwnProperty;
function rm(e) {
  var t = this.__data__;
  return Xg ? t[e] !== void 0 : tm.call(t, e);
}
var nm = rm, am = to, om = "__lodash_hash_undefined__";
function sm(e, t) {
  var r = this.__data__;
  return this.size += this.has(e) ? 0 : 1, r[e] = am && t === void 0 ? om : t, this;
}
var im = sm, lm = zg, cm = Kg, um = Jg, fm = nm, dm = im;
function cn(e) {
  var t = -1, r = e == null ? 0 : e.length;
  for (this.clear(); ++t < r; ) {
    var n = e[t];
    this.set(n[0], n[1]);
  }
}
cn.prototype.clear = lm;
cn.prototype.delete = cm;
cn.prototype.get = um;
cn.prototype.has = fm;
cn.prototype.set = dm;
var vm = cn;
function pm() {
  this.__data__ = [], this.size = 0;
}
var hm = pm;
function gm(e, t) {
  return e === t || e !== e && t !== t;
}
var un = gm, mm = un;
function ym(e, t) {
  for (var r = e.length; r--; )
    if (mm(e[r][0], t))
      return r;
  return -1;
}
var ro = ym, bm = ro, wm = Array.prototype, Dm = wm.splice;
function _m(e) {
  var t = this.__data__, r = bm(t, e);
  if (r < 0)
    return !1;
  var n = t.length - 1;
  return r == n ? t.pop() : Dm.call(t, r, 1), --this.size, !0;
}
var xm = _m, Am = ro;
function km(e) {
  var t = this.__data__, r = Am(t, e);
  return r < 0 ? void 0 : t[r][1];
}
var Cm = km, Mm = ro;
function Om(e) {
  return Mm(this.__data__, e) > -1;
}
var Im = Om, $m = ro;
function Sm(e, t) {
  var r = this.__data__, n = $m(r, e);
  return n < 0 ? (++this.size, r.push([e, t])) : r[n][1] = t, this;
}
var Tm = Sm, Pm = hm, Em = xm, Ym = Cm, Nm = Im, Lm = Tm;
function fn(e) {
  var t = -1, r = e == null ? 0 : e.length;
  for (this.clear(); ++t < r; ) {
    var n = e[t];
    this.set(n[0], n[1]);
  }
}
fn.prototype.clear = Pm;
fn.prototype.delete = Em;
fn.prototype.get = Ym;
fn.prototype.has = Nm;
fn.prototype.set = Lm;
var no = fn, Rm = Nr, Fm = Rt, Bm = Rm(Fm, "Map"), Ys = Bm, el = vm, jm = no, Hm = Ys;
function Um() {
  this.size = 0, this.__data__ = {
    hash: new el(),
    map: new (Hm || jm)(),
    string: new el()
  };
}
var zm = Um;
function Wm(e) {
  var t = typeof e;
  return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
var Km = Wm, Gm = Km;
function Vm(e, t) {
  var r = e.__data__;
  return Gm(t) ? r[typeof t == "string" ? "string" : "hash"] : r.map;
}
var ao = Vm, Qm = ao;
function Zm(e) {
  var t = Qm(this, e).delete(e);
  return this.size -= t ? 1 : 0, t;
}
var qm = Zm, Jm = ao;
function Xm(e) {
  return Jm(this, e).get(e);
}
var ey = Xm, ty = ao;
function ry(e) {
  return ty(this, e).has(e);
}
var ny = ry, ay = ao;
function oy(e, t) {
  var r = ay(this, e), n = r.size;
  return r.set(e, t), this.size += r.size == n ? 0 : 1, this;
}
var sy = oy, iy = zm, ly = qm, cy = ey, uy = ny, fy = sy;
function dn(e) {
  var t = -1, r = e == null ? 0 : e.length;
  for (this.clear(); ++t < r; ) {
    var n = e[t];
    this.set(n[0], n[1]);
  }
}
dn.prototype.clear = iy;
dn.prototype.delete = ly;
dn.prototype.get = cy;
dn.prototype.has = uy;
dn.prototype.set = fy;
var Ns = dn, _u = Ns, dy = "Expected a function";
function Ls(e, t) {
  if (typeof e != "function" || t != null && typeof t != "function")
    throw new TypeError(dy);
  var r = function() {
    var n = arguments, a = t ? t.apply(this, n) : n[0], o = r.cache;
    if (o.has(a))
      return o.get(a);
    var s = e.apply(this, n);
    return r.cache = o.set(a, s) || o, s;
  };
  return r.cache = new (Ls.Cache || _u)(), r;
}
Ls.Cache = _u;
var vy = Ls, py = vy, hy = 500;
function gy(e) {
  var t = py(e, function(n) {
    return r.size === hy && r.clear(), n;
  }), r = t.cache;
  return t;
}
var my = gy, yy = my, by = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, wy = /\\(\\)?/g, Dy = yy(function(e) {
  var t = [];
  return e.charCodeAt(0) === 46 && t.push(""), e.replace(by, function(r, n, a, o) {
    t.push(a ? o.replace(wy, "$1") : n || r);
  }), t;
}), _y = Dy;
function xy(e, t) {
  for (var r = -1, n = e == null ? 0 : e.length, a = Array(n); ++r < n; )
    a[r] = t(e[r], r, e);
  return a;
}
var Ay = xy, tl = eo, ky = Ay, Cy = Ct, My = Ps, Oy = 1 / 0, rl = tl ? tl.prototype : void 0, nl = rl ? rl.toString : void 0;
function xu(e) {
  if (typeof e == "string")
    return e;
  if (Cy(e))
    return ky(e, xu) + "";
  if (My(e))
    return nl ? nl.call(e) : "";
  var t = e + "";
  return t == "0" && 1 / e == -Oy ? "-0" : t;
}
var Iy = xu, $y = Iy;
function Sy(e) {
  return e == null ? "" : $y(e);
}
var Ty = Sy, Py = Ct, Ey = Es, Yy = _y, Ny = Ty;
function Ly(e, t) {
  return Py(e) ? e : Ey(e, t) ? [e] : Yy(Ny(e));
}
var Au = Ly, Ry = Ft, Fy = Mt, By = "[object Arguments]";
function jy(e) {
  return Fy(e) && Ry(e) == By;
}
var Hy = jy, al = Hy, Uy = Mt, ku = Object.prototype, zy = ku.hasOwnProperty, Wy = ku.propertyIsEnumerable, Ky = al(/* @__PURE__ */ function() {
  return arguments;
}()) ? al : function(e) {
  return Uy(e) && zy.call(e, "callee") && !Wy.call(e, "callee");
}, Rs = Ky, Gy = 9007199254740991, Vy = /^(?:0|[1-9]\d*)$/;
function Qy(e, t) {
  var r = typeof e;
  return t = t ?? Gy, !!t && (r == "number" || r != "symbol" && Vy.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
var Fs = Qy, Zy = 9007199254740991;
function qy(e) {
  return typeof e == "number" && e > -1 && e % 1 == 0 && e <= Zy;
}
var Bs = qy, Jy = Ps, Xy = 1 / 0;
function e0(e) {
  if (typeof e == "string" || Jy(e))
    return e;
  var t = e + "";
  return t == "0" && 1 / e == -Xy ? "-0" : t;
}
var oo = e0, t0 = Au, r0 = Rs, n0 = Ct, a0 = Fs, o0 = Bs, s0 = oo;
function i0(e, t, r) {
  t = t0(t, e);
  for (var n = -1, a = t.length, o = !1; ++n < a; ) {
    var s = s0(t[n]);
    if (!(o = e != null && r(e, s)))
      break;
    e = e[s];
  }
  return o || ++n != a ? o : (a = e == null ? 0 : e.length, !!a && o0(a) && a0(s, a) && (n0(e) || r0(e)));
}
var Cu = i0, l0 = $h, c0 = Cu;
function u0(e, t) {
  return e != null && c0(e, t, l0);
}
var Mu = u0, f0 = Ft, d0 = Mt, v0 = "[object Date]";
function p0(e) {
  return d0(e) && f0(e) == v0;
}
var h0 = p0;
function g0(e) {
  return function(t) {
    return e(t);
  };
}
var Ou = g0, Hn = {}, m0 = {
  get exports() {
    return Hn;
  },
  set exports(e) {
    Hn = e;
  }
};
(function(e, t) {
  var r = bu, n = t && !t.nodeType && t, a = n && !0 && e && !e.nodeType && e, o = a && a.exports === n, s = o && r.process, i = function() {
    try {
      var l = a && a.require && a.require("util").types;
      return l || s && s.binding && s.binding("util");
    } catch {
    }
  }();
  e.exports = i;
})(m0, Hn);
var y0 = h0, b0 = Ou, ol = Hn, sl = ol && ol.isDate, w0 = sl ? b0(sl) : y0, D0 = w0, _0 = Ft, x0 = Ct, A0 = Mt, k0 = "[object String]";
function C0(e) {
  return typeof e == "string" || !x0(e) && A0(e) && _0(e) == k0;
}
var Et = C0;
function M0(e, t) {
  for (var r = -1, n = e == null ? 0 : e.length; ++r < n; )
    if (t(e[r], r, e))
      return !0;
  return !1;
}
var Iu = M0, O0 = no;
function I0() {
  this.__data__ = new O0(), this.size = 0;
}
var $0 = I0;
function S0(e) {
  var t = this.__data__, r = t.delete(e);
  return this.size = t.size, r;
}
var T0 = S0;
function P0(e) {
  return this.__data__.get(e);
}
var E0 = P0;
function Y0(e) {
  return this.__data__.has(e);
}
var N0 = Y0, L0 = no, R0 = Ys, F0 = Ns, B0 = 200;
function j0(e, t) {
  var r = this.__data__;
  if (r instanceof L0) {
    var n = r.__data__;
    if (!R0 || n.length < B0 - 1)
      return n.push([e, t]), this.size = ++r.size, this;
    r = this.__data__ = new F0(n);
  }
  return r.set(e, t), this.size = r.size, this;
}
var H0 = j0, U0 = no, z0 = $0, W0 = T0, K0 = E0, G0 = N0, V0 = H0;
function vn(e) {
  var t = this.__data__ = new U0(e);
  this.size = t.size;
}
vn.prototype.clear = z0;
vn.prototype.delete = W0;
vn.prototype.get = K0;
vn.prototype.has = G0;
vn.prototype.set = V0;
var js = vn, Q0 = "__lodash_hash_undefined__";
function Z0(e) {
  return this.__data__.set(e, Q0), this;
}
var q0 = Z0;
function J0(e) {
  return this.__data__.has(e);
}
var X0 = J0, eb = Ns, tb = q0, rb = X0;
function Ia(e) {
  var t = -1, r = e == null ? 0 : e.length;
  for (this.__data__ = new eb(); ++t < r; )
    this.add(e[t]);
}
Ia.prototype.add = Ia.prototype.push = tb;
Ia.prototype.has = rb;
var nb = Ia;
function ab(e, t) {
  return e.has(t);
}
var ob = ab, sb = nb, ib = Iu, lb = ob, cb = 1, ub = 2;
function fb(e, t, r, n, a, o) {
  var s = r & cb, i = e.length, l = t.length;
  if (i != l && !(s && l > i))
    return !1;
  var c = o.get(e), u = o.get(t);
  if (c && u)
    return c == t && u == e;
  var f = -1, d = !0, h = r & ub ? new sb() : void 0;
  for (o.set(e, t), o.set(t, e); ++f < i; ) {
    var m = e[f], b = t[f];
    if (n)
      var _ = s ? n(b, m, f, t, e, o) : n(m, b, f, e, t, o);
    if (_ !== void 0) {
      if (_)
        continue;
      d = !1;
      break;
    }
    if (h) {
      if (!ib(t, function(y, z) {
        if (!lb(h, z) && (m === y || a(m, y, r, n, o)))
          return h.push(z);
      })) {
        d = !1;
        break;
      }
    } else if (!(m === b || a(m, b, r, n, o))) {
      d = !1;
      break;
    }
  }
  return o.delete(e), o.delete(t), d;
}
var $u = fb, db = Rt, vb = db.Uint8Array, Su = vb;
function pb(e) {
  var t = -1, r = Array(e.size);
  return e.forEach(function(n, a) {
    r[++t] = [a, n];
  }), r;
}
var hb = pb;
function gb(e) {
  var t = -1, r = Array(e.size);
  return e.forEach(function(n) {
    r[++t] = n;
  }), r;
}
var mb = gb, il = eo, ll = Su, yb = un, bb = $u, wb = hb, Db = mb, _b = 1, xb = 2, Ab = "[object Boolean]", kb = "[object Date]", Cb = "[object Error]", Mb = "[object Map]", Ob = "[object Number]", Ib = "[object RegExp]", $b = "[object Set]", Sb = "[object String]", Tb = "[object Symbol]", Pb = "[object ArrayBuffer]", Eb = "[object DataView]", cl = il ? il.prototype : void 0, Do = cl ? cl.valueOf : void 0;
function Yb(e, t, r, n, a, o, s) {
  switch (r) {
    case Eb:
      if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset)
        return !1;
      e = e.buffer, t = t.buffer;
    case Pb:
      return !(e.byteLength != t.byteLength || !o(new ll(e), new ll(t)));
    case Ab:
    case kb:
    case Ob:
      return yb(+e, +t);
    case Cb:
      return e.name == t.name && e.message == t.message;
    case Ib:
    case Sb:
      return e == t + "";
    case Mb:
      var i = wb;
    case $b:
      var l = n & _b;
      if (i || (i = Db), e.size != t.size && !l)
        return !1;
      var c = s.get(e);
      if (c)
        return c == t;
      n |= xb, s.set(e, t);
      var u = bb(i(e), i(t), n, a, o, s);
      return s.delete(e), u;
    case Tb:
      if (Do)
        return Do.call(e) == Do.call(t);
  }
  return !1;
}
var Nb = Yb;
function Lb(e, t) {
  for (var r = -1, n = t.length, a = e.length; ++r < n; )
    e[a + r] = t[r];
  return e;
}
var Rb = Lb, Fb = Rb, Bb = Ct;
function jb(e, t, r) {
  var n = t(e);
  return Bb(e) ? n : Fb(n, r(e));
}
var Hb = jb;
function Ub(e, t) {
  for (var r = -1, n = e == null ? 0 : e.length, a = 0, o = []; ++r < n; ) {
    var s = e[r];
    t(s, r, e) && (o[a++] = s);
  }
  return o;
}
var zb = Ub;
function Wb() {
  return [];
}
var Kb = Wb, Gb = zb, Vb = Kb, Qb = Object.prototype, Zb = Qb.propertyIsEnumerable, ul = Object.getOwnPropertySymbols, qb = ul ? function(e) {
  return e == null ? [] : (e = Object(e), Gb(ul(e), function(t) {
    return Zb.call(e, t);
  }));
} : Vb, Jb = qb;
function Xb(e, t) {
  for (var r = -1, n = Array(e); ++r < e; )
    n[r] = t(r);
  return n;
}
var ew = Xb, nn = {}, tw = {
  get exports() {
    return nn;
  },
  set exports(e) {
    nn = e;
  }
};
function rw() {
  return !1;
}
var nw = rw;
(function(e, t) {
  var r = Rt, n = nw, a = t && !t.nodeType && t, o = a && !0 && e && !e.nodeType && e, s = o && o.exports === a, i = s ? r.Buffer : void 0, l = i ? i.isBuffer : void 0, c = l || n;
  e.exports = c;
})(tw, nn);
var aw = Ft, ow = Bs, sw = Mt, iw = "[object Arguments]", lw = "[object Array]", cw = "[object Boolean]", uw = "[object Date]", fw = "[object Error]", dw = "[object Function]", vw = "[object Map]", pw = "[object Number]", hw = "[object Object]", gw = "[object RegExp]", mw = "[object Set]", yw = "[object String]", bw = "[object WeakMap]", ww = "[object ArrayBuffer]", Dw = "[object DataView]", _w = "[object Float32Array]", xw = "[object Float64Array]", Aw = "[object Int8Array]", kw = "[object Int16Array]", Cw = "[object Int32Array]", Mw = "[object Uint8Array]", Ow = "[object Uint8ClampedArray]", Iw = "[object Uint16Array]", $w = "[object Uint32Array]", $e = {};
$e[_w] = $e[xw] = $e[Aw] = $e[kw] = $e[Cw] = $e[Mw] = $e[Ow] = $e[Iw] = $e[$w] = !0;
$e[iw] = $e[lw] = $e[ww] = $e[cw] = $e[Dw] = $e[uw] = $e[fw] = $e[dw] = $e[vw] = $e[pw] = $e[hw] = $e[gw] = $e[mw] = $e[yw] = $e[bw] = !1;
function Sw(e) {
  return sw(e) && ow(e.length) && !!$e[aw(e)];
}
var Tw = Sw, Pw = Tw, Ew = Ou, fl = Hn, dl = fl && fl.isTypedArray, Yw = dl ? Ew(dl) : Pw, Hs = Yw, Nw = ew, Lw = Rs, Rw = Ct, Fw = nn, Bw = Fs, jw = Hs, Hw = Object.prototype, Uw = Hw.hasOwnProperty;
function zw(e, t) {
  var r = Rw(e), n = !r && Lw(e), a = !r && !n && Fw(e), o = !r && !n && !a && jw(e), s = r || n || a || o, i = s ? Nw(e.length, String) : [], l = i.length;
  for (var c in e)
    (t || Uw.call(e, c)) && !(s && // Safari 9 has enumerable `arguments.length` in strict mode.
    (c == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
    a && (c == "offset" || c == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
    o && (c == "buffer" || c == "byteLength" || c == "byteOffset") || // Skip index properties.
    Bw(c, l))) && i.push(c);
  return i;
}
var Tu = zw, Ww = Object.prototype;
function Kw(e) {
  var t = e && e.constructor, r = typeof t == "function" && t.prototype || Ww;
  return e === r;
}
var Us = Kw;
function Gw(e, t) {
  return function(r) {
    return e(t(r));
  };
}
var Pu = Gw, Vw = Pu, Qw = Vw(Object.keys, Object), Zw = Qw, qw = Us, Jw = Zw, Xw = Object.prototype, e1 = Xw.hasOwnProperty;
function t1(e) {
  if (!qw(e))
    return Jw(e);
  var t = [];
  for (var r in Object(e))
    e1.call(e, r) && r != "constructor" && t.push(r);
  return t;
}
var r1 = t1, n1 = Yr, a1 = Bs;
function o1(e) {
  return e != null && a1(e.length) && !n1(e);
}
var Qn = o1, s1 = Tu, i1 = r1, l1 = Qn;
function c1(e) {
  return l1(e) ? s1(e) : i1(e);
}
var zs = c1, u1 = Hb, f1 = Jb, d1 = zs;
function v1(e) {
  return u1(e, d1, f1);
}
var p1 = v1, vl = p1, h1 = 1, g1 = Object.prototype, m1 = g1.hasOwnProperty;
function y1(e, t, r, n, a, o) {
  var s = r & h1, i = vl(e), l = i.length, c = vl(t), u = c.length;
  if (l != u && !s)
    return !1;
  for (var f = l; f--; ) {
    var d = i[f];
    if (!(s ? d in t : m1.call(t, d)))
      return !1;
  }
  var h = o.get(e), m = o.get(t);
  if (h && m)
    return h == t && m == e;
  var b = !0;
  o.set(e, t), o.set(t, e);
  for (var _ = s; ++f < l; ) {
    d = i[f];
    var y = e[d], z = t[d];
    if (n)
      var Y = s ? n(z, y, d, t, e, o) : n(y, z, d, e, t, o);
    if (!(Y === void 0 ? y === z || a(y, z, r, n, o) : Y)) {
      b = !1;
      break;
    }
    _ || (_ = d == "constructor");
  }
  if (b && !_) {
    var I = e.constructor, x = t.constructor;
    I != x && "constructor" in e && "constructor" in t && !(typeof I == "function" && I instanceof I && typeof x == "function" && x instanceof x) && (b = !1);
  }
  return o.delete(e), o.delete(t), b;
}
var b1 = y1, w1 = Nr, D1 = Rt, _1 = w1(D1, "DataView"), x1 = _1, A1 = Nr, k1 = Rt, C1 = A1(k1, "Promise"), M1 = C1, O1 = Nr, I1 = Rt, $1 = O1(I1, "Set"), S1 = $1, T1 = Nr, P1 = Rt, E1 = T1(P1, "WeakMap"), Y1 = E1, Ko = x1, Go = Ys, Vo = M1, Qo = S1, Zo = Y1, Eu = Ft, pn = Du, pl = "[object Map]", N1 = "[object Object]", hl = "[object Promise]", gl = "[object Set]", ml = "[object WeakMap]", yl = "[object DataView]", L1 = pn(Ko), R1 = pn(Go), F1 = pn(Vo), B1 = pn(Qo), j1 = pn(Zo), br = Eu;
(Ko && br(new Ko(new ArrayBuffer(1))) != yl || Go && br(new Go()) != pl || Vo && br(Vo.resolve()) != hl || Qo && br(new Qo()) != gl || Zo && br(new Zo()) != ml) && (br = function(e) {
  var t = Eu(e), r = t == N1 ? e.constructor : void 0, n = r ? pn(r) : "";
  if (n)
    switch (n) {
      case L1:
        return yl;
      case R1:
        return pl;
      case F1:
        return hl;
      case B1:
        return gl;
      case j1:
        return ml;
    }
  return t;
});
var H1 = br, _o = js, U1 = $u, z1 = Nb, W1 = b1, bl = H1, wl = Ct, Dl = nn, K1 = Hs, G1 = 1, _l = "[object Arguments]", xl = "[object Array]", la = "[object Object]", V1 = Object.prototype, Al = V1.hasOwnProperty;
function Q1(e, t, r, n, a, o) {
  var s = wl(e), i = wl(t), l = s ? xl : bl(e), c = i ? xl : bl(t);
  l = l == _l ? la : l, c = c == _l ? la : c;
  var u = l == la, f = c == la, d = l == c;
  if (d && Dl(e)) {
    if (!Dl(t))
      return !1;
    s = !0, u = !1;
  }
  if (d && !u)
    return o || (o = new _o()), s || K1(e) ? U1(e, t, r, n, a, o) : z1(e, t, l, r, n, a, o);
  if (!(r & G1)) {
    var h = u && Al.call(e, "__wrapped__"), m = f && Al.call(t, "__wrapped__");
    if (h || m) {
      var b = h ? e.value() : e, _ = m ? t.value() : t;
      return o || (o = new _o()), a(b, _, r, n, o);
    }
  }
  return d ? (o || (o = new _o()), W1(e, t, r, n, a, o)) : !1;
}
var Z1 = Q1, q1 = Z1, kl = Mt;
function Yu(e, t, r, n, a) {
  return e === t ? !0 : e == null || t == null || !kl(e) && !kl(t) ? e !== e && t !== t : q1(e, t, r, n, Yu, a);
}
var Nu = Yu, J1 = js, X1 = Nu, eD = 1, tD = 2;
function rD(e, t, r, n) {
  var a = r.length, o = a, s = !n;
  if (e == null)
    return !o;
  for (e = Object(e); a--; ) {
    var i = r[a];
    if (s && i[2] ? i[1] !== e[i[0]] : !(i[0] in e))
      return !1;
  }
  for (; ++a < o; ) {
    i = r[a];
    var l = i[0], c = e[l], u = i[1];
    if (s && i[2]) {
      if (c === void 0 && !(l in e))
        return !1;
    } else {
      var f = new J1();
      if (n)
        var d = n(c, u, l, e, t, f);
      if (!(d === void 0 ? X1(u, c, eD | tD, n, f) : d))
        return !1;
    }
  }
  return !0;
}
var nD = rD, aD = Zt;
function oD(e) {
  return e === e && !aD(e);
}
var Lu = oD, sD = Lu, iD = zs;
function lD(e) {
  for (var t = iD(e), r = t.length; r--; ) {
    var n = t[r], a = e[n];
    t[r] = [n, a, sD(a)];
  }
  return t;
}
var cD = lD;
function uD(e, t) {
  return function(r) {
    return r == null ? !1 : r[e] === t && (t !== void 0 || e in Object(r));
  };
}
var Ru = uD, fD = nD, dD = cD, vD = Ru;
function pD(e) {
  var t = dD(e);
  return t.length == 1 && t[0][2] ? vD(t[0][0], t[0][1]) : function(r) {
    return r === e || fD(r, e, t);
  };
}
var hD = pD, gD = Au, mD = oo;
function yD(e, t) {
  t = gD(t, e);
  for (var r = 0, n = t.length; e != null && r < n; )
    e = e[mD(t[r++])];
  return r && r == n ? e : void 0;
}
var Fu = yD, bD = Fu;
function wD(e, t, r) {
  var n = e == null ? void 0 : bD(e, t);
  return n === void 0 ? r : n;
}
var xr = wD;
function DD(e, t) {
  return e != null && t in Object(e);
}
var _D = DD, xD = _D, AD = Cu;
function kD(e, t) {
  return e != null && AD(e, t, xD);
}
var CD = kD, MD = Nu, OD = xr, ID = CD, $D = Es, SD = Lu, TD = Ru, PD = oo, ED = 1, YD = 2;
function ND(e, t) {
  return $D(e) && SD(t) ? TD(PD(e), t) : function(r) {
    var n = OD(r, e);
    return n === void 0 && n === t ? ID(r, e) : MD(t, n, ED | YD);
  };
}
var LD = ND;
function RD(e) {
  return e;
}
var Ws = RD;
function FD(e) {
  return function(t) {
    return t == null ? void 0 : t[e];
  };
}
var BD = FD, jD = Fu;
function HD(e) {
  return function(t) {
    return jD(t, e);
  };
}
var UD = HD, zD = BD, WD = UD, KD = Es, GD = oo;
function VD(e) {
  return KD(e) ? zD(GD(e)) : WD(e);
}
var QD = VD, ZD = hD, qD = LD, JD = Ws, XD = Ct, e_ = QD;
function t_(e) {
  return typeof e == "function" ? e : e == null ? JD : typeof e == "object" ? XD(e) ? qD(e[0], e[1]) : ZD(e) : e_(e);
}
var Bu = t_;
function r_(e) {
  return function(t, r, n) {
    for (var a = -1, o = Object(t), s = n(t), i = s.length; i--; ) {
      var l = s[e ? i : ++a];
      if (r(o[l], l, o) === !1)
        break;
    }
    return t;
  };
}
var n_ = r_, a_ = n_, o_ = a_(), ju = o_, s_ = ju, i_ = zs;
function l_(e, t) {
  return e && s_(e, t, i_);
}
var Hu = l_, c_ = Qn;
function u_(e, t) {
  return function(r, n) {
    if (r == null)
      return r;
    if (!c_(r))
      return e(r, n);
    for (var a = r.length, o = t ? a : -1, s = Object(r); (t ? o-- : ++o < a) && n(s[o], o, s) !== !1; )
      ;
    return r;
  };
}
var f_ = u_, d_ = Hu, v_ = f_, p_ = v_(d_), h_ = p_, g_ = h_;
function m_(e, t) {
  var r;
  return g_(e, function(n, a, o) {
    return r = t(n, a, o), !r;
  }), !!r;
}
var y_ = m_, b_ = un, w_ = Qn, D_ = Fs, __ = Zt;
function x_(e, t, r) {
  if (!__(r))
    return !1;
  var n = typeof t;
  return (n == "number" ? w_(r) && D_(t, r.length) : n == "string" && t in r) ? b_(r[t], e) : !1;
}
var Ks = x_, A_ = Iu, k_ = Bu, C_ = y_, M_ = Ct, O_ = Ks;
function I_(e, t, r) {
  var n = M_(e) ? A_ : C_;
  return r && O_(e, t, r) && (t = void 0), n(e, k_(t));
}
var $_ = I_, S_ = Ft, T_ = Mt, P_ = "[object Boolean]";
function E_(e) {
  return e === !0 || e === !1 || T_(e) && S_(e) == P_;
}
var Y_ = E_, N_ = Ft, L_ = Mt, R_ = "[object Number]";
function F_(e) {
  return typeof e == "number" || L_(e) && N_(e) == R_;
}
var kt = F_, B_ = Nr, j_ = function() {
  try {
    var e = B_(Object, "defineProperty");
    return e({}, "", {}), e;
  } catch {
  }
}(), Uu = j_, Cl = Uu;
function H_(e, t, r) {
  t == "__proto__" && Cl ? Cl(e, t, {
    configurable: !0,
    enumerable: !0,
    value: r,
    writable: !0
  }) : e[t] = r;
}
var so = H_, U_ = so, z_ = un, W_ = Object.prototype, K_ = W_.hasOwnProperty;
function G_(e, t, r) {
  var n = e[t];
  (!(K_.call(e, t) && z_(n, r)) || r === void 0 && !(t in e)) && U_(e, t, r);
}
var V_ = G_, Q_ = so, Z_ = Hu, q_ = Bu;
function J_(e, t) {
  var r = {};
  return t = q_(t), Z_(e, function(n, a, o) {
    Q_(r, a, t(n, a, o));
  }), r;
}
var X_ = J_;
function ex(e, t, r) {
  switch (r.length) {
    case 0:
      return e.call(t);
    case 1:
      return e.call(t, r[0]);
    case 2:
      return e.call(t, r[0], r[1]);
    case 3:
      return e.call(t, r[0], r[1], r[2]);
  }
  return e.apply(t, r);
}
var zu = ex, tx = zu, Ml = Math.max;
function rx(e, t, r) {
  return t = Ml(t === void 0 ? e.length - 1 : t, 0), function() {
    for (var n = arguments, a = -1, o = Ml(n.length - t, 0), s = Array(o); ++a < o; )
      s[a] = n[t + a];
    a = -1;
    for (var i = Array(t + 1); ++a < t; )
      i[a] = n[a];
    return i[t] = r(s), tx(e, this, i);
  };
}
var nx = rx;
function ax(e) {
  return function() {
    return e;
  };
}
var ox = ax, sx = ox, Ol = Uu, ix = Ws, lx = Ol ? function(e, t) {
  return Ol(e, "toString", {
    configurable: !0,
    enumerable: !1,
    value: sx(t),
    writable: !0
  });
} : ix, cx = lx, ux = 800, fx = 16, dx = Date.now;
function vx(e) {
  var t = 0, r = 0;
  return function() {
    var n = dx(), a = fx - (n - r);
    if (r = n, a > 0) {
      if (++t >= ux)
        return arguments[0];
    } else
      t = 0;
    return e.apply(void 0, arguments);
  };
}
var px = vx, hx = cx, gx = px, mx = gx(hx), yx = mx, bx = Ws, wx = nx, Dx = yx;
function _x(e, t) {
  return Dx(wx(e, t, bx), e + "");
}
var Gs = _x;
function xx(e) {
  var t = [];
  if (e != null)
    for (var r in Object(e))
      t.push(r);
  return t;
}
var Ax = xx, kx = Zt, Cx = Us, Mx = Ax, Ox = Object.prototype, Ix = Ox.hasOwnProperty;
function $x(e) {
  if (!kx(e))
    return Mx(e);
  var t = Cx(e), r = [];
  for (var n in e)
    n == "constructor" && (t || !Ix.call(e, n)) || r.push(n);
  return r;
}
var Sx = $x, Tx = Tu, Px = Sx, Ex = Qn;
function Yx(e) {
  return Ex(e) ? Tx(e, !0) : Px(e);
}
var Vs = Yx, Nx = Gs, Lx = un, Rx = Ks, Fx = Vs, Wu = Object.prototype, Bx = Wu.hasOwnProperty, jx = Nx(function(e, t) {
  e = Object(e);
  var r = -1, n = t.length, a = n > 2 ? t[2] : void 0;
  for (a && Rx(t[0], t[1], a) && (n = 1); ++r < n; )
    for (var o = t[r], s = Fx(o), i = -1, l = s.length; ++i < l; ) {
      var c = s[i], u = e[c];
      (u === void 0 || Lx(u, Wu[c]) && !Bx.call(e, c)) && (e[c] = o[c]);
    }
  return e;
}), Il = jx, Hx = so, Ux = un;
function zx(e, t, r) {
  (r !== void 0 && !Ux(e[t], r) || r === void 0 && !(t in e)) && Hx(e, t, r);
}
var Ku = zx, $a = {}, Wx = {
  get exports() {
    return $a;
  },
  set exports(e) {
    $a = e;
  }
};
(function(e, t) {
  var r = Rt, n = t && !t.nodeType && t, a = n && !0 && e && !e.nodeType && e, o = a && a.exports === n, s = o ? r.Buffer : void 0, i = s ? s.allocUnsafe : void 0;
  function l(c, u) {
    if (u)
      return c.slice();
    var f = c.length, d = i ? i(f) : new c.constructor(f);
    return c.copy(d), d;
  }
  e.exports = l;
})(Wx, $a);
var $l = Su;
function Kx(e) {
  var t = new e.constructor(e.byteLength);
  return new $l(t).set(new $l(e)), t;
}
var Gx = Kx, Vx = Gx;
function Qx(e, t) {
  var r = t ? Vx(e.buffer) : e.buffer;
  return new e.constructor(r, e.byteOffset, e.length);
}
var Zx = Qx;
function qx(e, t) {
  var r = -1, n = e.length;
  for (t || (t = Array(n)); ++r < n; )
    t[r] = e[r];
  return t;
}
var Jx = qx, Xx = Zt, Sl = Object.create, eA = /* @__PURE__ */ function() {
  function e() {
  }
  return function(t) {
    if (!Xx(t))
      return {};
    if (Sl)
      return Sl(t);
    e.prototype = t;
    var r = new e();
    return e.prototype = void 0, r;
  };
}(), tA = eA, rA = Pu, nA = rA(Object.getPrototypeOf, Object), Gu = nA, aA = tA, oA = Gu, sA = Us;
function iA(e) {
  return typeof e.constructor == "function" && !sA(e) ? aA(oA(e)) : {};
}
var lA = iA, cA = Qn, uA = Mt;
function fA(e) {
  return uA(e) && cA(e);
}
var dA = fA, vA = Ft, pA = Gu, hA = Mt, gA = "[object Object]", mA = Function.prototype, yA = Object.prototype, Vu = mA.toString, bA = yA.hasOwnProperty, wA = Vu.call(Object);
function DA(e) {
  if (!hA(e) || vA(e) != gA)
    return !1;
  var t = pA(e);
  if (t === null)
    return !0;
  var r = bA.call(t, "constructor") && t.constructor;
  return typeof r == "function" && r instanceof r && Vu.call(r) == wA;
}
var _A = DA;
function xA(e, t) {
  if (!(t === "constructor" && typeof e[t] == "function") && t != "__proto__")
    return e[t];
}
var Qu = xA, AA = V_, kA = so;
function CA(e, t, r, n) {
  var a = !r;
  r || (r = {});
  for (var o = -1, s = t.length; ++o < s; ) {
    var i = t[o], l = n ? n(r[i], e[i], i, r, e) : void 0;
    l === void 0 && (l = e[i]), a ? kA(r, i, l) : AA(r, i, l);
  }
  return r;
}
var MA = CA, OA = MA, IA = Vs;
function $A(e) {
  return OA(e, IA(e));
}
var SA = $A, Tl = Ku, TA = $a, PA = Zx, EA = Jx, YA = lA, Pl = Rs, El = Ct, NA = dA, LA = nn, RA = Yr, FA = Zt, BA = _A, jA = Hs, Yl = Qu, HA = SA;
function UA(e, t, r, n, a, o, s) {
  var i = Yl(e, r), l = Yl(t, r), c = s.get(l);
  if (c) {
    Tl(e, r, c);
    return;
  }
  var u = o ? o(i, l, r + "", e, t, s) : void 0, f = u === void 0;
  if (f) {
    var d = El(l), h = !d && LA(l), m = !d && !h && jA(l);
    u = l, d || h || m ? El(i) ? u = i : NA(i) ? u = EA(i) : h ? (f = !1, u = TA(l, !0)) : m ? (f = !1, u = PA(l, !0)) : u = [] : BA(l) || Pl(l) ? (u = i, Pl(i) ? u = HA(i) : (!FA(i) || RA(i)) && (u = YA(l))) : f = !1;
  }
  f && (s.set(l, u), a(u, l, n, o, s), s.delete(l)), Tl(e, r, u);
}
var zA = UA, WA = js, KA = Ku, GA = ju, VA = zA, QA = Zt, ZA = Vs, qA = Qu;
function Zu(e, t, r, n, a) {
  e !== t && GA(t, function(o, s) {
    if (a || (a = new WA()), QA(o))
      VA(e, t, s, r, Zu, n, a);
    else {
      var i = n ? n(qA(e, s), o, s + "", e, t, a) : void 0;
      i === void 0 && (i = o), KA(e, s, i);
    }
  }, ZA);
}
var qu = Zu, JA = qu, Nl = Zt;
function Ju(e, t, r, n, a, o) {
  return Nl(e) && Nl(t) && (o.set(t, e), JA(e, t, void 0, Ju, o), o.delete(t)), e;
}
var XA = Ju, ek = Gs, tk = Ks;
function rk(e) {
  return ek(function(t, r) {
    var n = -1, a = r.length, o = a > 1 ? r[a - 1] : void 0, s = a > 2 ? r[2] : void 0;
    for (o = e.length > 3 && typeof o == "function" ? (a--, o) : void 0, s && tk(r[0], r[1], s) && (o = a < 3 ? void 0 : o, a = 1), t = Object(t); ++n < a; ) {
      var i = r[n];
      i && e(t, i, n, o);
    }
    return t;
  });
}
var nk = rk, ak = qu, ok = nk, sk = ok(function(e, t, r, n) {
  ak(e, t, r, n);
}), ik = sk, lk = zu, ck = Gs, uk = XA, fk = ik, dk = ck(function(e) {
  return e.push(void 0, uk), lk(fk, void 0, e);
}), Un = dk;
function vk(e) {
  return e && e.length ? e[0] : void 0;
}
var Xu = vk;
function pk(e) {
  var t = e == null ? 0 : e.length;
  return t ? e[t - 1] : void 0;
}
var zr = pk;
const hk = (e) => Object.prototype.toString.call(e).slice(8, -1), Qr = (e) => D0(e) && !isNaN(e.getTime()), Gt = (e) => hk(e) === "Object", ef = Mu, Ll = (e, t) => $_(t, (r) => Mu(e, r)), xe = (e, t, r = "0") => {
  for (e = e != null ? String(e) : "", t = t || 2; e.length < t; )
    e = `${r}${e}`;
  return e;
}, wt = (e) => Array.isArray(e), Ht = (e) => wt(e) && e.length > 0, Sa = (e) => e == null ? null : document && Et(e) ? document.querySelector(e) : e.$el ?? e, or = (e, t, r, n = void 0) => {
  e.removeEventListener(t, r, n);
}, sr = (e, t, r, n = void 0) => (e.addEventListener(t, r, n), () => or(e, t, r, n)), ma = (e, t) => !!e && !!t && (e === t || e.contains(t)), ca = (e, t) => {
  (e.key === " " || e.key === "Enter") && (t(e), e.preventDefault());
}, tf = (e, ...t) => {
  const r = {};
  let n;
  for (n in e)
    t.includes(n) || (r[n] = e[n]);
  return r;
}, rf = (e, t) => {
  const r = {};
  return t.forEach((n) => {
    n in e && (r[n] = e[n]);
  }), r;
};
function gk(e, t, r) {
  return Math.min(Math.max(e, t), r);
}
var Ta = {}, mk = {
  get exports() {
    return Ta;
  },
  set exports(e) {
    Ta = e;
  }
};
(function(e, t) {
  Object.defineProperty(t, "__esModule", {
    value: !0
  }), t.default = r;
  function r(n) {
    if (n === null || n === !0 || n === !1)
      return NaN;
    var a = Number(n);
    return isNaN(a) ? a : a < 0 ? Math.ceil(a) : Math.floor(a);
  }
  e.exports = t.default;
})(mk, Ta);
const yk = /* @__PURE__ */ yu(Ta);
var Pa = {}, bk = {
  get exports() {
    return Pa;
  },
  set exports(e) {
    Pa = e;
  }
};
(function(e, t) {
  Object.defineProperty(t, "__esModule", {
    value: !0
  }), t.default = r;
  function r(n) {
    var a = new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate(), n.getHours(), n.getMinutes(), n.getSeconds(), n.getMilliseconds()));
    return a.setUTCFullYear(n.getFullYear()), n.getTime() - a.getTime();
  }
  e.exports = t.default;
})(bk, Pa);
const Rl = /* @__PURE__ */ yu(Pa);
function wk(e, t) {
  var r = Ak(t);
  return r.formatToParts ? _k(r, e) : xk(r, e);
}
var Dk = {
  year: 0,
  month: 1,
  day: 2,
  hour: 3,
  minute: 4,
  second: 5
};
function _k(e, t) {
  try {
    for (var r = e.formatToParts(t), n = [], a = 0; a < r.length; a++) {
      var o = Dk[r[a].type];
      o >= 0 && (n[o] = parseInt(r[a].value, 10));
    }
    return n;
  } catch (s) {
    if (s instanceof RangeError)
      return [NaN];
    throw s;
  }
}
function xk(e, t) {
  var r = e.format(t).replace(/\u200E/g, ""), n = /(\d+)\/(\d+)\/(\d+),? (\d+):(\d+):(\d+)/.exec(r);
  return [n[3], n[1], n[2], n[4], n[5], n[6]];
}
var xo = {};
function Ak(e) {
  if (!xo[e]) {
    var t = new Intl.DateTimeFormat("en-US", {
      hour12: !1,
      timeZone: "America/New_York",
      year: "numeric",
      month: "numeric",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }).format(/* @__PURE__ */ new Date("2014-06-25T04:00:00.123Z")), r = t === "06/25/2014, 00:00:00" || t === "‎06‎/‎25‎/‎2014‎ ‎00‎:‎00‎:‎00";
    xo[e] = r ? new Intl.DateTimeFormat("en-US", {
      hour12: !1,
      timeZone: e,
      year: "numeric",
      month: "numeric",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }) : new Intl.DateTimeFormat("en-US", {
      hourCycle: "h23",
      timeZone: e,
      year: "numeric",
      month: "numeric",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  }
  return xo[e];
}
function nf(e, t, r, n, a, o, s) {
  var i = /* @__PURE__ */ new Date(0);
  return i.setUTCFullYear(e, t, r), i.setUTCHours(n, a, o, s), i;
}
var Fl = 36e5, kk = 6e4, Ao = {
  timezone: /([Z+-].*)$/,
  timezoneZ: /^(Z)$/,
  timezoneHH: /^([+-]\d{2})$/,
  timezoneHHMM: /^([+-]\d{2}):?(\d{2})$/
};
function Ck(e, t, r) {
  var n, a;
  if (!e || (n = Ao.timezoneZ.exec(e), n))
    return 0;
  var o;
  if (n = Ao.timezoneHH.exec(e), n)
    return o = parseInt(n[1], 10), Bl(o) ? -(o * Fl) : NaN;
  if (n = Ao.timezoneHHMM.exec(e), n) {
    o = parseInt(n[1], 10);
    var s = parseInt(n[2], 10);
    return Bl(o, s) ? (a = Math.abs(o) * Fl + s * kk, o > 0 ? -a : a) : NaN;
  }
  if (Ik(e)) {
    t = new Date(t || Date.now());
    var i = r ? t : Mk(t), l = qo(i, e), c = r ? l : Ok(t, l, e);
    return -c;
  }
  return NaN;
}
function Mk(e) {
  return nf(
    e.getFullYear(),
    e.getMonth(),
    e.getDate(),
    e.getHours(),
    e.getMinutes(),
    e.getSeconds(),
    e.getMilliseconds()
  );
}
function qo(e, t) {
  var r = wk(e, t), n = nf(
    r[0],
    r[1] - 1,
    r[2],
    r[3] % 24,
    r[4],
    r[5],
    0
  ).getTime(), a = e.getTime(), o = a % 1e3;
  return a -= o >= 0 ? o : 1e3 + o, n - a;
}
function Ok(e, t, r) {
  var n = e.getTime(), a = n - t, o = qo(new Date(a), r);
  if (t === o)
    return t;
  a -= o - t;
  var s = qo(new Date(a), r);
  return o === s ? o : Math.max(o, s);
}
function Bl(e, t) {
  return -23 <= e && e <= 23 && (t == null || 0 <= t && t <= 59);
}
var jl = {};
function Ik(e) {
  if (jl[e])
    return !0;
  try {
    return new Intl.DateTimeFormat(void 0, { timeZone: e }), jl[e] = !0, !0;
  } catch {
    return !1;
  }
}
var $k = /(Z|[+-]\d{2}(?::?\d{2})?| UTC| [a-zA-Z]+\/[a-zA-Z_]+(?:\/[a-zA-Z_]+)?)$/;
const Sk = $k;
var ko = 36e5, Hl = 6e4, Tk = 2, rt = {
  dateTimePattern: /^([0-9W+-]+)(T| )(.*)/,
  datePattern: /^([0-9W+-]+)(.*)/,
  plainTime: /:/,
  // year tokens
  YY: /^(\d{2})$/,
  YYY: [
    /^([+-]\d{2})$/,
    // 0 additional digits
    /^([+-]\d{3})$/,
    // 1 additional digit
    /^([+-]\d{4})$/
    // 2 additional digits
  ],
  YYYY: /^(\d{4})/,
  YYYYY: [
    /^([+-]\d{4})/,
    // 0 additional digits
    /^([+-]\d{5})/,
    // 1 additional digit
    /^([+-]\d{6})/
    // 2 additional digits
  ],
  // date tokens
  MM: /^-(\d{2})$/,
  DDD: /^-?(\d{3})$/,
  MMDD: /^-?(\d{2})-?(\d{2})$/,
  Www: /^-?W(\d{2})$/,
  WwwD: /^-?W(\d{2})-?(\d{1})$/,
  HH: /^(\d{2}([.,]\d*)?)$/,
  HHMM: /^(\d{2}):?(\d{2}([.,]\d*)?)$/,
  HHMMSS: /^(\d{2}):?(\d{2}):?(\d{2}([.,]\d*)?)$/,
  // time zone tokens (to identify the presence of a tz)
  timeZone: Sk
};
function Pk(e, t) {
  if (arguments.length < 1)
    throw new TypeError("1 argument required, but only " + arguments.length + " present");
  if (e === null)
    return /* @__PURE__ */ new Date(NaN);
  var r = t || {}, n = r.additionalDigits == null ? Tk : yk(r.additionalDigits);
  if (n !== 2 && n !== 1 && n !== 0)
    throw new RangeError("additionalDigits must be 0, 1 or 2");
  if (e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]")
    return new Date(e.getTime());
  if (typeof e == "number" || Object.prototype.toString.call(e) === "[object Number]")
    return new Date(e);
  if (!(typeof e == "string" || Object.prototype.toString.call(e) === "[object String]"))
    return /* @__PURE__ */ new Date(NaN);
  var a = Ek(e), o = Yk(a.date, n), s = o.year, i = o.restDateString, l = Nk(i, s);
  if (isNaN(l))
    return /* @__PURE__ */ new Date(NaN);
  if (l) {
    var c = l.getTime(), u = 0, f;
    if (a.time && (u = Lk(a.time), isNaN(u)))
      return /* @__PURE__ */ new Date(NaN);
    if (a.timeZone || r.timeZone) {
      if (f = Ck(a.timeZone || r.timeZone, new Date(c + u)), isNaN(f))
        return /* @__PURE__ */ new Date(NaN);
    } else
      f = Rl(new Date(c + u)), f = Rl(new Date(c + u + f));
    return new Date(c + u + f);
  } else
    return /* @__PURE__ */ new Date(NaN);
}
function Ek(e) {
  var t = {}, r = rt.dateTimePattern.exec(e), n;
  if (r ? (t.date = r[1], n = r[3]) : (r = rt.datePattern.exec(e), r ? (t.date = r[1], n = r[2]) : (t.date = null, n = e)), n) {
    var a = rt.timeZone.exec(n);
    a ? (t.time = n.replace(a[1], ""), t.timeZone = a[1].trim()) : t.time = n;
  }
  return t;
}
function Yk(e, t) {
  var r = rt.YYY[t], n = rt.YYYYY[t], a;
  if (a = rt.YYYY.exec(e) || n.exec(e), a) {
    var o = a[1];
    return {
      year: parseInt(o, 10),
      restDateString: e.slice(o.length)
    };
  }
  if (a = rt.YY.exec(e) || r.exec(e), a) {
    var s = a[1];
    return {
      year: parseInt(s, 10) * 100,
      restDateString: e.slice(s.length)
    };
  }
  return {
    year: null
  };
}
function Nk(e, t) {
  if (t === null)
    return null;
  var r, n, a, o;
  if (e.length === 0)
    return n = /* @__PURE__ */ new Date(0), n.setUTCFullYear(t), n;
  if (r = rt.MM.exec(e), r)
    return n = /* @__PURE__ */ new Date(0), a = parseInt(r[1], 10) - 1, zl(t, a) ? (n.setUTCFullYear(t, a), n) : /* @__PURE__ */ new Date(NaN);
  if (r = rt.DDD.exec(e), r) {
    n = /* @__PURE__ */ new Date(0);
    var s = parseInt(r[1], 10);
    return Bk(t, s) ? (n.setUTCFullYear(t, 0, s), n) : /* @__PURE__ */ new Date(NaN);
  }
  if (r = rt.MMDD.exec(e), r) {
    n = /* @__PURE__ */ new Date(0), a = parseInt(r[1], 10) - 1;
    var i = parseInt(r[2], 10);
    return zl(t, a, i) ? (n.setUTCFullYear(t, a, i), n) : /* @__PURE__ */ new Date(NaN);
  }
  if (r = rt.Www.exec(e), r)
    return o = parseInt(r[1], 10) - 1, Wl(t, o) ? Ul(t, o) : /* @__PURE__ */ new Date(NaN);
  if (r = rt.WwwD.exec(e), r) {
    o = parseInt(r[1], 10) - 1;
    var l = parseInt(r[2], 10) - 1;
    return Wl(t, o, l) ? Ul(t, o, l) : /* @__PURE__ */ new Date(NaN);
  }
  return null;
}
function Lk(e) {
  var t, r, n;
  if (t = rt.HH.exec(e), t)
    return r = parseFloat(t[1].replace(",", ".")), Co(r) ? r % 24 * ko : NaN;
  if (t = rt.HHMM.exec(e), t)
    return r = parseInt(t[1], 10), n = parseFloat(t[2].replace(",", ".")), Co(r, n) ? r % 24 * ko + n * Hl : NaN;
  if (t = rt.HHMMSS.exec(e), t) {
    r = parseInt(t[1], 10), n = parseInt(t[2], 10);
    var a = parseFloat(t[3].replace(",", "."));
    return Co(r, n, a) ? r % 24 * ko + n * Hl + a * 1e3 : NaN;
  }
  return null;
}
function Ul(e, t, r) {
  t = t || 0, r = r || 0;
  var n = /* @__PURE__ */ new Date(0);
  n.setUTCFullYear(e, 0, 4);
  var a = n.getUTCDay() || 7, o = t * 7 + r + 1 - a;
  return n.setUTCDate(n.getUTCDate() + o), n;
}
var Rk = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], Fk = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function af(e) {
  return e % 400 === 0 || e % 4 === 0 && e % 100 !== 0;
}
function zl(e, t, r) {
  if (t < 0 || t > 11)
    return !1;
  if (r != null) {
    if (r < 1)
      return !1;
    var n = af(e);
    if (n && r > Fk[t] || !n && r > Rk[t])
      return !1;
  }
  return !0;
}
function Bk(e, t) {
  if (t < 1)
    return !1;
  var r = af(e);
  return !(r && t > 366 || !r && t > 365);
}
function Wl(e, t, r) {
  return !(t < 0 || t > 52 || r != null && (r < 0 || r > 6));
}
function Co(e, t, r) {
  return !(e != null && (e < 0 || e >= 25) || t != null && (t < 0 || t >= 60) || r != null && (r < 0 || r >= 60));
}
function Ze(e, t) {
  if (t.length < e)
    throw new TypeError(e + " argument" + (e > 1 ? "s" : "") + " required, but only " + t.length + " present");
}
function ya(e) {
  "@babel/helpers - typeof";
  return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? ya = function(r) {
    return typeof r;
  } : ya = function(r) {
    return r && typeof Symbol == "function" && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r;
  }, ya(e);
}
function qt(e) {
  Ze(1, arguments);
  var t = Object.prototype.toString.call(e);
  return e instanceof Date || ya(e) === "object" && t === "[object Date]" ? new Date(e.getTime()) : typeof e == "number" || t === "[object Number]" ? new Date(e) : ((typeof e == "string" || t === "[object String]") && typeof console < "u" && (console.warn("Starting with v2.0.0-beta.1 date-fns doesn't accept strings as date arguments. Please use `parseISO` to parse strings. See: https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#string-arguments"), console.warn(new Error().stack)), /* @__PURE__ */ new Date(NaN));
}
function hn(e) {
  if (e === null || e === !0 || e === !1)
    return NaN;
  var t = Number(e);
  return isNaN(t) ? t : t < 0 ? Math.ceil(t) : Math.floor(t);
}
var jk = {};
function Qs() {
  return jk;
}
function $r(e, t) {
  var r, n, a, o, s, i, l, c;
  Ze(1, arguments);
  var u = Qs(), f = hn((r = (n = (a = (o = t == null ? void 0 : t.weekStartsOn) !== null && o !== void 0 ? o : t == null || (s = t.locale) === null || s === void 0 || (i = s.options) === null || i === void 0 ? void 0 : i.weekStartsOn) !== null && a !== void 0 ? a : u.weekStartsOn) !== null && n !== void 0 ? n : (l = u.locale) === null || l === void 0 || (c = l.options) === null || c === void 0 ? void 0 : c.weekStartsOn) !== null && r !== void 0 ? r : 0);
  if (!(f >= 0 && f <= 6))
    throw new RangeError("weekStartsOn must be between 0 and 6 inclusively");
  var d = qt(e), h = d.getDay(), m = (h < f ? 7 : 0) + h - f;
  return d.setDate(d.getDate() - m), d.setHours(0, 0, 0, 0), d;
}
function Kl(e) {
  var t = new Date(Date.UTC(e.getFullYear(), e.getMonth(), e.getDate(), e.getHours(), e.getMinutes(), e.getSeconds(), e.getMilliseconds()));
  return t.setUTCFullYear(e.getFullYear()), e.getTime() - t.getTime();
}
var Hk = 6048e5;
function Uk(e, t, r) {
  Ze(2, arguments);
  var n = $r(e, r), a = $r(t, r), o = n.getTime() - Kl(n), s = a.getTime() - Kl(a);
  return Math.round((o - s) / Hk);
}
function zk(e) {
  Ze(1, arguments);
  var t = qt(e), r = t.getMonth();
  return t.setFullYear(t.getFullYear(), r + 1, 0), t.setHours(0, 0, 0, 0), t;
}
function Wk(e) {
  Ze(1, arguments);
  var t = qt(e);
  return t.setDate(1), t.setHours(0, 0, 0, 0), t;
}
function Kk(e, t) {
  return Ze(1, arguments), Uk(zk(e), Wk(e), t) + 1;
}
function Gk(e, t) {
  var r, n, a, o, s, i, l, c;
  Ze(1, arguments);
  var u = qt(e), f = u.getFullYear(), d = Qs(), h = hn((r = (n = (a = (o = t == null ? void 0 : t.firstWeekContainsDate) !== null && o !== void 0 ? o : t == null || (s = t.locale) === null || s === void 0 || (i = s.options) === null || i === void 0 ? void 0 : i.firstWeekContainsDate) !== null && a !== void 0 ? a : d.firstWeekContainsDate) !== null && n !== void 0 ? n : (l = d.locale) === null || l === void 0 || (c = l.options) === null || c === void 0 ? void 0 : c.firstWeekContainsDate) !== null && r !== void 0 ? r : 1);
  if (!(h >= 1 && h <= 7))
    throw new RangeError("firstWeekContainsDate must be between 1 and 7 inclusively");
  var m = /* @__PURE__ */ new Date(0);
  m.setFullYear(f + 1, 0, h), m.setHours(0, 0, 0, 0);
  var b = $r(m, t), _ = /* @__PURE__ */ new Date(0);
  _.setFullYear(f, 0, h), _.setHours(0, 0, 0, 0);
  var y = $r(_, t);
  return u.getTime() >= b.getTime() ? f + 1 : u.getTime() >= y.getTime() ? f : f - 1;
}
function Vk(e, t) {
  var r, n, a, o, s, i, l, c;
  Ze(1, arguments);
  var u = Qs(), f = hn((r = (n = (a = (o = t == null ? void 0 : t.firstWeekContainsDate) !== null && o !== void 0 ? o : t == null || (s = t.locale) === null || s === void 0 || (i = s.options) === null || i === void 0 ? void 0 : i.firstWeekContainsDate) !== null && a !== void 0 ? a : u.firstWeekContainsDate) !== null && n !== void 0 ? n : (l = u.locale) === null || l === void 0 || (c = l.options) === null || c === void 0 ? void 0 : c.firstWeekContainsDate) !== null && r !== void 0 ? r : 1), d = Gk(e, t), h = /* @__PURE__ */ new Date(0);
  h.setFullYear(d, 0, f), h.setHours(0, 0, 0, 0);
  var m = $r(h, t);
  return m;
}
var Qk = 6048e5;
function Zk(e, t) {
  Ze(1, arguments);
  var r = qt(e), n = $r(r, t).getTime() - Vk(r, t).getTime();
  return Math.round(n / Qk) + 1;
}
function Ea(e) {
  return Ze(1, arguments), $r(e, {
    weekStartsOn: 1
  });
}
function qk(e) {
  Ze(1, arguments);
  var t = qt(e), r = t.getFullYear(), n = /* @__PURE__ */ new Date(0);
  n.setFullYear(r + 1, 0, 4), n.setHours(0, 0, 0, 0);
  var a = Ea(n), o = /* @__PURE__ */ new Date(0);
  o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0);
  var s = Ea(o);
  return t.getTime() >= a.getTime() ? r + 1 : t.getTime() >= s.getTime() ? r : r - 1;
}
function Jk(e) {
  Ze(1, arguments);
  var t = qk(e), r = /* @__PURE__ */ new Date(0);
  r.setFullYear(t, 0, 4), r.setHours(0, 0, 0, 0);
  var n = Ea(r);
  return n;
}
var Xk = 6048e5;
function eC(e) {
  Ze(1, arguments);
  var t = qt(e), r = Ea(t).getTime() - Jk(t).getTime();
  return Math.round(r / Xk) + 1;
}
function tt(e, t) {
  Ze(2, arguments);
  var r = qt(e), n = hn(t);
  return isNaN(n) ? /* @__PURE__ */ new Date(NaN) : (n && r.setDate(r.getDate() + n), r);
}
function Ya(e, t) {
  Ze(2, arguments);
  var r = qt(e), n = hn(t);
  if (isNaN(n))
    return /* @__PURE__ */ new Date(NaN);
  if (!n)
    return r;
  var a = r.getDate(), o = new Date(r.getTime());
  o.setMonth(r.getMonth() + n + 1, 0);
  var s = o.getDate();
  return a >= s ? o : (r.setFullYear(o.getFullYear(), o.getMonth(), a), r);
}
function Gl(e, t) {
  Ze(2, arguments);
  var r = hn(t);
  return Ya(e, r * 12);
}
const tC = {
  daily: ["year", "month", "day"],
  weekly: ["year", "month", "week"],
  monthly: ["year", "month"]
};
function rC({
  monthComps: e,
  prevMonthComps: t,
  nextMonthComps: r
}, n) {
  const a = [], {
    firstDayOfWeek: o,
    firstWeekday: s,
    isoWeeknumbers: i,
    weeknumbers: l,
    numDays: c,
    numWeeks: u
  } = e, f = s + (s < o ? Ve : 0) - o;
  let d = !0, h = !1, m = !1, b = 0;
  const _ = new Intl.DateTimeFormat(n.id, {
    weekday: "long",
    year: "numeric",
    month: "short",
    day: "numeric"
  });
  let y = t.numDays - f + 1, z = t.numDays - y + 1, Y = Math.floor((y - 1) / Ve + 1), I = 1, x = t.numWeeks, Z = 1, W = t.month, N = t.year;
  const J = /* @__PURE__ */ new Date(), q = J.getDate(), ae = J.getMonth() + 1, A = J.getFullYear();
  for (let V = 1; V <= VC; V++) {
    for (let ue = 1, re = o; ue <= Ve; ue++, re += re === Ve ? 1 - Ve : 1) {
      d && re === s && (y = 1, z = e.numDays, Y = Math.floor((y - 1) / Ve + 1), I = Math.floor((c - y) / Ve + 1), x = 1, Z = u, W = e.month, N = e.year, d = !1, h = !0);
      const k = n.getDateFromParams(N, W, y, 0, 0, 0, 0), E = n.getDateFromParams(N, W, y, 12, 0, 0, 0), B = n.getDateFromParams(
        N,
        W,
        y,
        23,
        59,
        59,
        999
      ), ne = k, T = `${xe(N, 4)}-${xe(W, 2)}-${xe(y, 2)}`, ie = ue, j = Ve - ue, ge = l[V - 1], pe = i[V - 1], Me = y === q && W === ae && N === A, me = h && y === 1, Ae = h && y === c, Pe = V === 1, Fe = V === u, ct = ue === 1, qe = ue === Ve, v = mf(N, W, y);
      a.push({
        locale: n,
        id: T,
        position: ++b,
        label: y.toString(),
        ariaLabel: _.format(new Date(N, W - 1, y)),
        day: y,
        dayFromEnd: z,
        weekday: re,
        weekdayPosition: ie,
        weekdayPositionFromEnd: j,
        weekdayOrdinal: Y,
        weekdayOrdinalFromEnd: I,
        week: x,
        weekFromEnd: Z,
        weekPosition: V,
        weeknumber: ge,
        isoWeeknumber: pe,
        month: W,
        year: N,
        date: ne,
        startDate: k,
        endDate: B,
        noonDate: E,
        dayIndex: v,
        isToday: Me,
        isFirstDay: me,
        isLastDay: Ae,
        isDisabled: !h,
        isFocusable: !h,
        isFocused: !1,
        inMonth: h,
        inPrevMonth: d,
        inNextMonth: m,
        onTop: Pe,
        onBottom: Fe,
        onLeft: ct,
        onRight: qe,
        classes: [
          `id-${T}`,
          `day-${y}`,
          `day-from-end-${z}`,
          `weekday-${re}`,
          `weekday-position-${ie}`,
          `weekday-ordinal-${Y}`,
          `weekday-ordinal-from-end-${I}`,
          `week-${x}`,
          `week-from-end-${Z}`,
          {
            "is-today": Me,
            "is-first-day": me,
            "is-last-day": Ae,
            "in-month": h,
            "in-prev-month": d,
            "in-next-month": m,
            "on-top": Pe,
            "on-bottom": Fe,
            "on-left": ct,
            "on-right": qe
          }
        ]
      }), h && Ae ? (h = !1, m = !0, y = 1, z = c, Y = 1, I = Math.floor((c - y) / Ve + 1), x = 1, Z = r.numWeeks, W = r.month, N = r.year) : (y++, z--, Y = Math.floor((y - 1) / Ve + 1), I = Math.floor((c - y) / Ve + 1));
    }
    x++, Z--;
  }
  return a;
}
function nC(e, t, r, n) {
  const a = e.reduce((o, s, i) => {
    const l = Math.floor(i / 7);
    let c = o[l];
    return c || (c = {
      id: `week-${l + 1}`,
      title: "",
      week: s.week,
      weekPosition: s.weekPosition,
      weeknumber: s.weeknumber,
      isoWeeknumber: s.isoWeeknumber,
      weeknumberDisplay: t ? s.weeknumber : r ? s.isoWeeknumber : void 0,
      days: []
    }, o[l] = c), c.days.push(s), o;
  }, Array(e.length / Ve));
  return a.forEach((o) => {
    const s = o.days[0], i = o.days[o.days.length - 1];
    s.month === i.month ? o.title = `${n.formatDate(s.date, "MMMM YYYY")}` : s.year === i.year ? o.title = `${n.formatDate(
      s.date,
      "MMM"
    )} - ${n.formatDate(i.date, "MMM YYYY")}` : o.title = `${n.formatDate(
      s.date,
      "MMM YYYY"
    )} - ${n.formatDate(i.date, "MMM YYYY")}`;
  }), a;
}
function aC(e, t) {
  return e.days.map((r) => ({
    label: t.formatDate(r.date, t.masks.weekdays),
    weekday: r.weekday
  }));
}
function oC(e, t) {
  return `${t}.${xe(e, 2)}`;
}
function of(e, t, r) {
  return rf(
    r.getDateParts(r.toDate(e)),
    tC[t]
  );
}
function sf({ day: e, week: t, month: r, year: n }, a, o, s) {
  if (o === "daily" && e) {
    const i = new Date(n, r - 1, e), l = tt(i, a);
    return {
      day: l.getDate(),
      month: l.getMonth() + 1,
      year: l.getFullYear()
    };
  } else if (o === "weekly" && t) {
    const l = s.getMonthParts(r, n).firstDayOfMonth, c = tt(l, (t - 1 + a) * 7), u = s.getDateParts(c);
    return {
      week: u.week,
      month: u.month,
      year: u.year
    };
  } else {
    const i = new Date(n, r - 1, 1), l = Ya(i, a);
    return {
      month: l.getMonth() + 1,
      year: l.getFullYear()
    };
  }
}
function Yt(e) {
  return e != null && e.month != null && e.year != null;
}
function Jo(e, t) {
  return !Yt(e) || !Yt(t) ? !1 : (e = e, t = t, e.year !== t.year ? e.year < t.year : e.month && t.month && e.month !== t.month ? e.month < t.month : e.week && t.week && e.week !== t.week ? e.week < t.week : e.day && t.day && e.day !== t.day ? e.day < t.day : !1);
}
function Na(e, t) {
  return !Yt(e) || !Yt(t) ? !1 : (e = e, t = t, e.year !== t.year ? e.year > t.year : e.month && t.month && e.month !== t.month ? e.month > t.month : e.week && t.week && e.week !== t.week ? e.week > t.week : e.day && t.day && e.day !== t.day ? e.day > t.day : !1);
}
function sC(e, t, r) {
  return (e || !1) && !Jo(e, t) && !Na(e, r);
}
function iC(e, t) {
  return !e && t || e && !t ? !1 : !e && !t ? !0 : (e = e, t = t, e.year === t.year && e.month === t.month && e.week === t.week && e.day === t.day);
}
function lC(e, t, r, n) {
  if (!Yt(e) || !Yt(t))
    return [];
  const a = [];
  for (; !Na(e, t); )
    a.push(e), e = sf(e, 1, r, n);
  return a;
}
function lf(e) {
  const { day: t, week: r, month: n, year: a } = e;
  let o = `${a}-${xe(n, 2)}`;
  return r && (o = `${o}-w${r}`), t && (o = `${o}-${xe(t, 2)}`), o;
}
function cC(e, t) {
  const { month: r, year: n, showWeeknumbers: a, showIsoWeeknumbers: o } = e, s = new Date(n, r - 1, 15), i = t.getMonthParts(r, n), l = t.getPrevMonthParts(r, n), c = t.getNextMonthParts(r, n), u = rC({ monthComps: i, prevMonthComps: l, nextMonthComps: c }, t), f = nC(u, a, o, t), d = aC(f[0], t);
  return {
    id: lf(e),
    month: r,
    year: n,
    monthTitle: t.formatDate(s, t.masks.title),
    shortMonthLabel: t.formatDate(s, "MMM"),
    monthLabel: t.formatDate(s, "MMMM"),
    shortYearLabel: n.toString().substring(2),
    yearLabel: n.toString(),
    monthComps: i,
    prevMonthComps: l,
    nextMonthComps: c,
    days: u,
    weeks: f,
    weekdays: d
  };
}
function uC(e, t) {
  const { day: r, week: n, view: a, trimWeeks: o } = e, s = {
    ...t,
    ...e,
    title: "",
    viewDays: [],
    viewWeeks: []
  };
  switch (a) {
    case "daily": {
      let i = s.days.find((c) => c.inMonth);
      r ? i = s.days.find((c) => c.day === r && c.inMonth) || i : n && (i = s.days.find((c) => c.week === n && c.inMonth));
      const l = s.weeks[i.week - 1];
      s.viewWeeks = [l], s.viewDays = [i], s.week = i.week, s.weekTitle = l.title, s.day = i.day, s.dayTitle = i.ariaLabel, s.title = s.dayTitle;
      break;
    }
    case "weekly": {
      s.week = n || 1;
      const i = s.weeks[s.week - 1];
      s.viewWeeks = [i], s.viewDays = i.days, s.weekTitle = i.title, s.title = s.weekTitle;
      break;
    }
    default: {
      s.title = s.monthTitle, s.viewWeeks = s.weeks.slice(
        0,
        o ? s.monthComps.numWeeks : void 0
      ), s.viewDays = s.days;
      break;
    }
  }
  return s;
}
class Vl {
  constructor(t, r, n) {
    oe(this, "keys", []), oe(this, "store", {}), this.size = t, this.createKey = r, this.createItem = n;
  }
  get(...t) {
    const r = this.createKey(...t);
    return this.store[r];
  }
  getOrSet(...t) {
    const r = this.createKey(...t);
    if (this.store[r])
      return this.store[r];
    const n = this.createItem(...t);
    if (this.keys.length >= this.size) {
      const a = this.keys.shift();
      a != null && delete this.store[a];
    }
    return this.keys.push(r), this.store[r] = n, n;
  }
}
class Zr {
  constructor(t, r = new La()) {
    oe(this, "order"), oe(this, "locale"), oe(this, "start", null), oe(this, "end", null), oe(this, "repeat", null);
    var n;
    this.locale = r;
    const { start: a, end: o, span: s, order: i, repeat: l } = t;
    Qr(a) && (this.start = r.getDateParts(a)), Qr(o) ? this.end = r.getDateParts(o) : this.start != null && s && (this.end = r.getDateParts(tt(this.start.date, s - 1))), this.order = i ?? 0, l && (this.repeat = new Ra(
      {
        from: (n = this.start) == null ? void 0 : n.date,
        ...l
      },
      {
        locale: this.locale
      }
    ));
  }
  static fromMany(t, r) {
    return (wt(t) ? t : [t]).filter((n) => n).map((n) => Zr.from(n, r));
  }
  static from(t, r) {
    if (t instanceof Zr)
      return t;
    const n = {
      start: null,
      end: null
    };
    return t != null && (wt(t) ? (n.start = t[0] ?? null, n.end = t[1] ?? null) : Gt(t) ? Object.assign(n, t) : (n.start = t, n.end = t)), n.start != null && (n.start = new Date(n.start)), n.end != null && (n.end = new Date(n.end)), new Zr(n, r);
  }
  get opts() {
    const { order: t, locale: r } = this;
    return { order: t, locale: r };
  }
  get hasRepeat() {
    return !!this.repeat;
  }
  get isSingleDay() {
    const { start: t, end: r } = this;
    return t && r && t.year === r.year && t.month === r.month && t.day === r.day;
  }
  get isMultiDay() {
    return !this.isSingleDay;
  }
  get daySpan() {
    return this.start == null || this.end == null ? this.hasRepeat ? 1 : 1 / 0 : this.end.dayIndex - this.start.dayIndex;
  }
  startsOnDay(t) {
    var r, n;
    return ((r = this.start) == null ? void 0 : r.dayIndex) === t.dayIndex || !!((n = this.repeat) != null && n.passes(t));
  }
  intersectsDay(t) {
    return this.intersectsDayRange(t, t);
  }
  intersectsRange(t) {
    var r, n;
    return this.intersectsDayRange(
      ((r = t.start) == null ? void 0 : r.dayIndex) ?? -1 / 0,
      ((n = t.end) == null ? void 0 : n.dayIndex) ?? 1 / 0
    );
  }
  intersectsDayRange(t, r) {
    return !(this.start && this.start.dayIndex > r || this.end && this.end.dayIndex < t);
  }
}
class fC {
  constructor() {
    oe(this, "records", {});
  }
  render(t, r, n) {
    var a, o, s, i;
    let l = null;
    const c = n[0].dayIndex, u = n[n.length - 1].dayIndex;
    return r.hasRepeat ? n.forEach((f) => {
      var d, h;
      if (r.startsOnDay(f)) {
        const m = r.daySpan < 1 / 0 ? r.daySpan : 1;
        l = {
          startDay: f.dayIndex,
          startTime: ((d = r.start) == null ? void 0 : d.time) ?? 0,
          endDay: f.dayIndex + m - 1,
          endTime: ((h = r.end) == null ? void 0 : h.time) ?? ba
        }, this.getRangeRecords(t).push(l);
      }
    }) : r.intersectsDayRange(c, u) && (l = {
      startDay: ((a = r.start) == null ? void 0 : a.dayIndex) ?? -1 / 0,
      startTime: ((o = r.start) == null ? void 0 : o.time) ?? -1 / 0,
      endDay: ((s = r.end) == null ? void 0 : s.dayIndex) ?? 1 / 0,
      endTime: ((i = r.end) == null ? void 0 : i.time) ?? 1 / 0
    }, this.getRangeRecords(t).push(l)), l;
  }
  getRangeRecords(t) {
    let r = this.records[t.key];
    return r || (r = {
      ranges: [],
      data: t
    }, this.records[t.key] = r), r.ranges;
  }
  getCell(t, r) {
    return this.getCells(r).find((o) => o.data.key === t);
  }
  cellExists(t, r) {
    const n = this.records[t];
    return n == null ? !1 : n.ranges.some(
      (a) => a.startDay <= r && a.endDay >= r
    );
  }
  getCells(t) {
    const r = Object.values(this.records), n = [], { dayIndex: a } = t;
    return r.forEach(({ data: o, ranges: s }) => {
      s.filter((i) => i.startDay <= a && i.endDay >= a).forEach((i) => {
        const l = a === i.startDay, c = a === i.endDay, u = l ? i.startTime : 0, f = new Date(t.startDate.getTime() + u), d = c ? i.endTime : ba, h = new Date(t.endDate.getTime() + d), m = u === 0 && d === ba, b = o.order || 0;
        n.push({
          ...i,
          data: o,
          onStart: l,
          onEnd: c,
          startTime: u,
          startDate: f,
          endTime: d,
          endDate: h,
          allDay: m,
          order: b
        });
      });
    }), n.sort((o, s) => o.order - s.order), n;
  }
}
const Vt = {
  // Arabic
  ar: { dow: 7, L: "D/‏M/‏YYYY" },
  // Bulgarian
  bg: { dow: 2, L: "D.MM.YYYY" },
  // Catalan
  ca: { dow: 2, L: "DD/MM/YYYY" },
  // Chinese (China)
  "zh-CN": { dow: 2, L: "YYYY/MM/DD" },
  // Chinese (Taiwan)
  "zh-TW": { dow: 1, L: "YYYY/MM/DD" },
  // Croatian
  hr: { dow: 2, L: "DD.MM.YYYY" },
  // Czech
  cs: { dow: 2, L: "DD.MM.YYYY" },
  // Danish
  da: { dow: 2, L: "DD.MM.YYYY" },
  // Dutch
  nl: { dow: 2, L: "DD-MM-YYYY" },
  // English (US)
  "en-US": { dow: 1, L: "MM/DD/YYYY" },
  // English (Australia)
  "en-AU": { dow: 2, L: "DD/MM/YYYY" },
  // English (Canada)
  "en-CA": { dow: 1, L: "YYYY-MM-DD" },
  // English (Great Britain)
  "en-GB": { dow: 2, L: "DD/MM/YYYY" },
  // English (Ireland)
  "en-IE": { dow: 2, L: "DD-MM-YYYY" },
  // English (New Zealand)
  "en-NZ": { dow: 2, L: "DD/MM/YYYY" },
  // English (South Africa)
  "en-ZA": { dow: 1, L: "YYYY/MM/DD" },
  // Esperanto
  eo: { dow: 2, L: "YYYY-MM-DD" },
  // Estonian
  et: { dow: 2, L: "DD.MM.YYYY" },
  // Finnish
  fi: { dow: 2, L: "DD.MM.YYYY" },
  // French
  fr: { dow: 2, L: "DD/MM/YYYY" },
  // French (Canada)
  "fr-CA": { dow: 1, L: "YYYY-MM-DD" },
  // French (Switzerland)
  "fr-CH": { dow: 2, L: "DD.MM.YYYY" },
  // German
  de: { dow: 2, L: "DD.MM.YYYY" },
  // Hebrew
  he: { dow: 1, L: "DD.MM.YYYY" },
  // Indonesian
  id: { dow: 2, L: "DD/MM/YYYY" },
  // Italian
  it: { dow: 2, L: "DD/MM/YYYY" },
  // Japanese
  ja: { dow: 1, L: "YYYY年M月D日" },
  // Korean
  ko: { dow: 1, L: "YYYY.MM.DD" },
  // Latvian
  lv: { dow: 2, L: "DD.MM.YYYY" },
  // Lithuanian
  lt: { dow: 2, L: "DD.MM.YYYY" },
  // Macedonian
  mk: { dow: 2, L: "D.MM.YYYY" },
  // Norwegian
  nb: { dow: 2, L: "D. MMMM YYYY" },
  nn: { dow: 2, L: "D. MMMM YYYY" },
  // Polish
  pl: { dow: 2, L: "DD.MM.YYYY" },
  // Portuguese
  pt: { dow: 2, L: "DD/MM/YYYY" },
  // Romanian
  ro: { dow: 2, L: "DD.MM.YYYY" },
  // Russian
  ru: { dow: 2, L: "DD.MM.YYYY" },
  // Slovak
  sk: { dow: 2, L: "DD.MM.YYYY" },
  // Spanish (Spain)
  "es-ES": { dow: 2, L: "DD/MM/YYYY" },
  // Spanish (Mexico)
  "es-MX": { dow: 2, L: "DD/MM/YYYY" },
  // Swedish
  sv: { dow: 2, L: "YYYY-MM-DD" },
  // Thai
  th: { dow: 1, L: "DD/MM/YYYY" },
  // Turkish
  tr: { dow: 2, L: "DD.MM.YYYY" },
  // Ukrainian
  uk: { dow: 2, L: "DD.MM.YYYY" },
  // Vietnam
  vi: { dow: 2, L: "DD/MM/YYYY" }
};
Vt.en = Vt["en-US"];
Vt.es = Vt["es-ES"];
Vt.no = Vt.nb;
Vt.zh = Vt["zh-CN"];
const dC = Object.entries(Vt).reduce(
  (e, [t, { dow: r, L: n }]) => (e[t] = {
    id: t,
    firstDayOfWeek: r,
    masks: { L: n }
  }, e),
  {}
), vC = "MMMM YYYY", pC = "W", hC = "MMM", gC = "h A", mC = [
  "L",
  "YYYY-MM-DD",
  "YYYY/MM/DD"
], yC = [
  "L h:mm A",
  "YYYY-MM-DD h:mm A",
  "YYYY/MM/DD h:mm A"
], bC = [
  "L HH:mm",
  "YYYY-MM-DD HH:mm",
  "YYYY/MM/DD HH:mm"
], wC = [
  "h:mm A"
], DC = [
  "HH:mm"
], _C = "WWW, MMM D, YYYY", xC = [
  "L",
  "YYYY-MM-DD",
  "YYYY/MM/DD"
], AC = "iso", kC = "YYYY-MM-DDTHH:mm:ss.SSSZ", CC = {
  title: vC,
  weekdays: pC,
  navMonths: hC,
  hours: gC,
  input: mC,
  inputDateTime: yC,
  inputDateTime24hr: bC,
  inputTime: wC,
  inputTime24hr: DC,
  dayPopover: _C,
  data: xC,
  model: AC,
  iso: kC
}, MC = 300, OC = 60, IC = 80, $C = {
  maxSwipeTime: MC,
  minHorizontalSwipeDistance: OC,
  maxVerticalSwipeDistance: IC
}, SC = {
  componentPrefix: "V",
  color: "blue",
  isDark: !1,
  navVisibility: "click",
  titlePosition: "center",
  transition: "slide-h",
  touch: $C,
  masks: CC,
  locales: dC,
  datePicker: {
    updateOnInput: !0,
    inputDebounce: 1e3,
    popover: {
      visibility: "hover-focus",
      placement: "bottom-start",
      isInteractive: !0
    }
  }
}, Xo = sn(SC), TC = D(() => X_(Xo.locales, (e) => (e.masks = Un(e.masks, Xo.masks), e))), fr = (e) => typeof window < "u" && ef(window.__vcalendar__, e) ? xr(window.__vcalendar__, e) : xr(Xo, e), PC = 12, EC = 5;
function YC(e, t) {
  const r = new Intl.DateTimeFormat().resolvedOptions().locale;
  let n;
  Et(e) ? n = e : ef(e, "id") && (n = e.id), n = (n || r).toLowerCase();
  const a = Object.keys(t), o = (l) => a.find((c) => c.toLowerCase() === l);
  n = o(n) || o(n.substring(0, 2)) || r;
  const s = {
    ...t["en-IE"],
    ...t[n],
    id: n,
    monthCacheSize: PC,
    pageCacheSize: EC
  };
  return Gt(e) ? Un(e, s) : s;
}
class La {
  constructor(t = void 0, r) {
    oe(this, "id"), oe(this, "daysInWeek"), oe(this, "firstDayOfWeek"), oe(this, "masks"), oe(this, "timezone"), oe(this, "hourLabels"), oe(this, "dayNames"), oe(this, "dayNamesShort"), oe(this, "dayNamesShorter"), oe(this, "dayNamesNarrow"), oe(this, "monthNames"), oe(this, "monthNamesShort"), oe(this, "relativeTimeNames"), oe(this, "amPm", ["am", "pm"]), oe(this, "monthCache"), oe(this, "pageCache");
    const { id: n, firstDayOfWeek: a, masks: o, monthCacheSize: s, pageCacheSize: i } = YC(t, TC.value);
    this.monthCache = new Vl(
      s,
      nM,
      aM
    ), this.pageCache = new Vl(i, lf, cC), this.id = n, this.daysInWeek = Ve, this.firstDayOfWeek = gk(a, 1, Ve), this.masks = o, this.timezone = r || void 0, this.hourLabels = this.getHourLabels(), this.dayNames = Mo("long", this.id), this.dayNamesShort = Mo("short", this.id), this.dayNamesShorter = this.dayNamesShort.map((l) => l.substring(0, 2)), this.dayNamesNarrow = Mo("narrow", this.id), this.monthNames = ec("long", this.id), this.monthNamesShort = ec("short", this.id), this.relativeTimeNames = iM(this.id);
  }
  formatDate(t, r) {
    return dM(t, r, this);
  }
  parseDate(t, r) {
    return tc(t, r, this);
  }
  toDate(t, r = {}) {
    const n = /* @__PURE__ */ new Date(NaN);
    let a = n;
    const { fillDate: o, mask: s, patch: i, rules: l } = r;
    if (kt(t) ? (r.type = "number", a = /* @__PURE__ */ new Date(+t)) : Et(t) ? (r.type = "string", a = t ? tc(t, s || "iso", this) : n) : Qr(t) ? (r.type = "date", a = new Date(t.getTime())) : Zs(t) && (r.type = "object", a = this.getDateFromParts(t)), a && (i || l)) {
      let c = this.getDateParts(a);
      if (i && o != null) {
        const u = this.getDateParts(this.toDate(o));
        c = this.getDateParts(
          this.toDate({ ...u, ...rf(c, GC[i]) })
        );
      }
      l && (c = fM(c, l)), a = this.getDateFromParts(c);
    }
    return a || n;
  }
  toDateOrNull(t, r = {}) {
    const n = this.toDate(t, r);
    return isNaN(n.getTime()) ? null : n;
  }
  fromDate(t, { type: r, mask: n } = {}) {
    switch (r) {
      case "number":
        return t ? t.getTime() : NaN;
      case "string":
        return t ? this.formatDate(t, n || "iso") : "";
      case "object":
        return t ? this.getDateParts(t) : null;
      default:
        return t ? new Date(t) : null;
    }
  }
  range(t) {
    return Zr.from(t, this);
  }
  ranges(t) {
    return Zr.fromMany(t, this);
  }
  getDateParts(t) {
    return rM(t, this);
  }
  getDateFromParts(t) {
    return bf(t, this.timezone);
  }
  getDateFromParams(t, r, n, a, o, s, i) {
    return this.getDateFromParts({
      year: t,
      month: r,
      day: n,
      hours: a,
      minutes: o,
      seconds: s,
      milliseconds: i
    });
  }
  getPage(t) {
    const r = this.pageCache.getOrSet(t, this);
    return uC(t, r);
  }
  getMonthParts(t, r) {
    const { firstDayOfWeek: n } = this;
    return this.monthCache.getOrSet(t, r, n);
  }
  getThisMonthParts() {
    const t = /* @__PURE__ */ new Date();
    return this.getMonthParts(
      t.getMonth() + 1,
      t.getFullYear()
    );
  }
  getPrevMonthParts(t, r) {
    return t === 1 ? this.getMonthParts(12, r - 1) : this.getMonthParts(t - 1, r);
  }
  getNextMonthParts(t, r) {
    return t === 12 ? this.getMonthParts(1, r + 1) : this.getMonthParts(t + 1, r);
  }
  getHourLabels() {
    return sM().map((t) => this.formatDate(t, this.masks.hours));
  }
  getDayId(t) {
    return this.formatDate(t, "YYYY-MM-DD");
  }
}
var jr = /* @__PURE__ */ ((e) => (e.Any = "any", e.All = "all", e))(jr || {}), cf = /* @__PURE__ */ ((e) => (e.Days = "days", e.Weeks = "weeks", e.Months = "months", e.Years = "years", e))(cf || {}), uf = /* @__PURE__ */ ((e) => (e.Days = "days", e.Weekdays = "weekdays", e.Weeks = "weeks", e.Months = "months", e.Years = "years", e))(uf || {}), ff = /* @__PURE__ */ ((e) => (e.OrdinalWeekdays = "ordinalWeekdays", e))(ff || {});
class NC {
  constructor(t, r, n) {
    oe(this, "validated", !0), this.type = t, this.interval = r, this.from = n, this.from || (console.error(
      'A valid "from" date is required for date interval rule. This rule will be skipped.'
    ), this.validated = !1);
  }
  passes(t) {
    if (!this.validated)
      return !0;
    const { date: r } = t;
    switch (this.type) {
      case "days":
        return qs(this.from.date, r) % this.interval === 0;
      case "weeks":
        return eM(this.from.date, r) % this.interval === 0;
      case "months":
        return tM(this.from.date, r) % this.interval === 0;
      case "years":
        return yf(this.from.date, r) % this.interval === 0;
      default:
        return !1;
    }
  }
}
class gn {
  constructor(t, r, n, a) {
    oe(this, "components", []), this.type = t, this.validator = n, this.getter = a, this.components = this.normalizeComponents(r);
  }
  static create(t, r) {
    switch (t) {
      case "days":
        return new LC(r);
      case "weekdays":
        return new RC(r);
      case "weeks":
        return new FC(r);
      case "months":
        return new BC(r);
      case "years":
        return new jC(r);
    }
  }
  normalizeComponents(t) {
    if (this.validator(t))
      return [t];
    if (!wt(t))
      return [];
    const r = [];
    return t.forEach((n) => {
      if (!this.validator(n)) {
        console.error(
          `Component value ${n} in invalid for "${this.type}" rule. This rule will be skipped.`
        );
        return;
      }
      r.push(n);
    }), r;
  }
  passes(t) {
    return this.getter(t).some((a) => this.components.includes(a));
  }
}
class LC extends gn {
  constructor(t) {
    super(
      "days",
      t,
      zC,
      ({ day: r, dayFromEnd: n }) => [r, -n]
    );
  }
}
class RC extends gn {
  constructor(t) {
    super(
      "weekdays",
      t,
      es,
      ({ weekday: r }) => [r]
    );
  }
}
class FC extends gn {
  constructor(t) {
    super(
      "weeks",
      t,
      WC,
      ({ week: r, weekFromEnd: n }) => [r, -n]
    );
  }
}
class BC extends gn {
  constructor(t) {
    super("months", t, KC, ({ month: r }) => [
      r
    ]);
  }
}
class jC extends gn {
  constructor(t) {
    super("years", t, kt, ({ year: r }) => [r]);
  }
}
class HC {
  constructor(t, r) {
    oe(this, "components"), this.type = t, this.components = this.normalizeComponents(r);
  }
  normalizeArrayConfig(t) {
    const r = [];
    return t.forEach((n, a) => {
      if (kt(n)) {
        if (a === 0)
          return;
        if (!Ql(t[0])) {
          console.error(
            `Ordinal range for "${this.type}" rule is from -5 to -1 or 1 to 5. This rule will be skipped.`
          );
          return;
        }
        if (!es(n)) {
          console.error(
            `Acceptable range for "${this.type}" rule is from 1 to 5. This rule will be skipped`
          );
          return;
        }
        r.push([t[0], n]);
      } else
        wt(n) && r.push(...this.normalizeArrayConfig(n));
    }), r;
  }
  normalizeComponents(t) {
    const r = [];
    return t.forEach((n, a) => {
      if (kt(n)) {
        if (a === 0)
          return;
        if (!Ql(t[0])) {
          console.error(
            `Ordinal range for "${this.type}" rule is from -5 to -1 or 1 to 5. This rule will be skipped.`
          );
          return;
        }
        if (!es(n)) {
          console.error(
            `Acceptable range for "${this.type}" rule is from 1 to 5. This rule will be skipped`
          );
          return;
        }
        r.push([t[0], n]);
      } else
        wt(n) && r.push(...this.normalizeArrayConfig(n));
    }), r;
  }
  passes(t) {
    const { weekday: r, weekdayOrdinal: n, weekdayOrdinalFromEnd: a } = t;
    return this.components.some(
      ([o, s]) => (o === n || o === -a) && r === s
    );
  }
}
class UC {
  constructor(t) {
    oe(this, "type", "function"), oe(this, "validated", !0), this.fn = t, Yr(t) || (console.error(
      "The function rule requires a valid function. This rule will be skipped."
    ), this.validated = !1);
  }
  passes(t) {
    return this.validated ? this.fn(t) : !0;
  }
}
class Ra {
  constructor(t, r = {}, n) {
    oe(this, "validated", !0), oe(this, "config"), oe(this, "type", jr.Any), oe(this, "from"), oe(this, "until"), oe(this, "rules", []), oe(this, "locale", new La()), this.parent = n, r.locale && (this.locale = r.locale), this.config = t, Yr(t) ? (this.type = jr.All, this.rules = [new UC(t)]) : wt(t) ? (this.type = jr.Any, this.rules = t.map((a) => new Ra(a, r, this))) : Gt(t) ? (this.type = jr.All, this.from = t.from ? this.locale.getDateParts(t.from) : n == null ? void 0 : n.from, this.until = t.until ? this.locale.getDateParts(t.until) : n == null ? void 0 : n.until, this.rules = this.getObjectRules(t)) : (console.error("Rule group configuration must be an object or an array."), this.validated = !1);
  }
  getObjectRules(t) {
    const r = [];
    if (t.every && (Et(t.every) && (t.every = [1, `${t.every}s`]), wt(t.every))) {
      const [n = 1, a = cf.Days] = t.every;
      r.push(new NC(a, n, this.from));
    }
    return Object.values(uf).forEach((n) => {
      n in t && r.push(gn.create(n, t[n]));
    }), Object.values(ff).forEach((n) => {
      n in t && r.push(new HC(n, t[n]));
    }), t.on != null && (wt(t.on) || (t.on = [t.on]), r.push(
      new Ra(t.on, { locale: this.locale }, this.parent)
    )), r;
  }
  passes(t) {
    return this.validated ? this.from && t.dayIndex <= this.from.dayIndex || this.until && t.dayIndex >= this.until.dayIndex ? !1 : this.type === jr.Any ? this.rules.some((r) => r.passes(t)) : this.rules.every((r) => r.passes(t)) : !0;
  }
}
function zC(e) {
  return kt(e) ? e >= 1 && e <= 31 : !1;
}
function es(e) {
  return kt(e) ? e >= 1 && e <= 7 : !1;
}
function WC(e) {
  return kt(e) ? e >= -6 && e <= -1 || e >= 1 && e <= 6 : !1;
}
function KC(e) {
  return kt(e) ? e >= 1 && e <= 12 : !1;
}
function Ql(e) {
  return !(!kt(e) || e < -5 || e > 5 || e === 0);
}
const GC = {
  dateTime: [
    "year",
    "month",
    "day",
    "hours",
    "minutes",
    "seconds",
    "milliseconds"
  ],
  date: ["year", "month", "day"],
  time: ["hours", "minutes", "seconds", "milliseconds"]
}, Ve = 7, VC = 6, df = 1e3, vf = df * 60, pf = vf * 60, ba = pf * 24, QC = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], ZC = ["L", "iso"], Mn = {
  milliseconds: [0, 999, 3],
  seconds: [0, 59, 2],
  minutes: [0, 59, 2],
  hours: [0, 23, 2]
}, hf = /d{1,2}|W{1,4}|M{1,4}|YY(?:YY)?|S{1,3}|Do|Z{1,4}|([HhMsDm])\1?|[aA]|"[^"]*"|'[^']*'/g, qC = /\[([^]*?)\]/gm, Zl = {
  D(e) {
    return e.day;
  },
  DD(e) {
    return xe(e.day, 2);
  },
  // Do(d: DateParts, l: Locale) {
  //   return l.DoFn(d.day);
  // },
  d(e) {
    return e.weekday - 1;
  },
  dd(e) {
    return xe(e.weekday - 1, 2);
  },
  W(e, t) {
    return t.dayNamesNarrow[e.weekday - 1];
  },
  WW(e, t) {
    return t.dayNamesShorter[e.weekday - 1];
  },
  WWW(e, t) {
    return t.dayNamesShort[e.weekday - 1];
  },
  WWWW(e, t) {
    return t.dayNames[e.weekday - 1];
  },
  M(e) {
    return e.month;
  },
  MM(e) {
    return xe(e.month, 2);
  },
  MMM(e, t) {
    return t.monthNamesShort[e.month - 1];
  },
  MMMM(e, t) {
    return t.monthNames[e.month - 1];
  },
  YY(e) {
    return String(e.year).substr(2);
  },
  YYYY(e) {
    return xe(e.year, 4);
  },
  h(e) {
    return e.hours % 12 || 12;
  },
  hh(e) {
    return xe(e.hours % 12 || 12, 2);
  },
  H(e) {
    return e.hours;
  },
  HH(e) {
    return xe(e.hours, 2);
  },
  m(e) {
    return e.minutes;
  },
  mm(e) {
    return xe(e.minutes, 2);
  },
  s(e) {
    return e.seconds;
  },
  ss(e) {
    return xe(e.seconds, 2);
  },
  S(e) {
    return Math.round(e.milliseconds / 100);
  },
  SS(e) {
    return xe(Math.round(e.milliseconds / 10), 2);
  },
  SSS(e) {
    return xe(e.milliseconds, 3);
  },
  a(e, t) {
    return e.hours < 12 ? t.amPm[0] : t.amPm[1];
  },
  A(e, t) {
    return e.hours < 12 ? t.amPm[0].toUpperCase() : t.amPm[1].toUpperCase();
  },
  Z() {
    return "Z";
  },
  ZZ(e) {
    const t = e.timezoneOffset;
    return `${t > 0 ? "-" : "+"}${xe(Math.floor(Math.abs(t) / 60), 2)}`;
  },
  ZZZ(e) {
    const t = e.timezoneOffset;
    return `${t > 0 ? "-" : "+"}${xe(
      Math.floor(Math.abs(t) / 60) * 100 + Math.abs(t) % 60,
      4
    )}`;
  },
  ZZZZ(e) {
    const t = e.timezoneOffset;
    return `${t > 0 ? "-" : "+"}${xe(Math.floor(Math.abs(t) / 60), 2)}:${xe(
      Math.abs(t) % 60,
      2
    )}`;
  }
}, tr = /\d\d?/, JC = /\d{3}/, XC = /\d{4}/, xn = /[0-9]*['a-z\u00A0-\u05FF\u0700-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]+|[\u0600-\u06FF/]+(\s*?[\u0600-\u06FF]+){1,2}/i, ql = () => {
}, Jl = (e) => (t, r, n) => {
  const a = n[e].indexOf(
    r.charAt(0).toUpperCase() + r.substr(1).toLowerCase()
  );
  ~a && (t.month = a);
}, Ce = {
  D: [
    tr,
    (e, t) => {
      e.day = t;
    }
  ],
  Do: [
    new RegExp(tr.source + xn.source),
    (e, t) => {
      e.day = parseInt(t, 10);
    }
  ],
  d: [tr, ql],
  W: [xn, ql],
  M: [
    tr,
    (e, t) => {
      e.month = t - 1;
    }
  ],
  MMM: [xn, Jl("monthNamesShort")],
  MMMM: [xn, Jl("monthNames")],
  YY: [
    tr,
    (e, t) => {
      const n = +(/* @__PURE__ */ new Date()).getFullYear().toString().substr(0, 2);
      e.year = +`${t > 68 ? n - 1 : n}${t}`;
    }
  ],
  YYYY: [
    XC,
    (e, t) => {
      e.year = t;
    }
  ],
  S: [
    /\d/,
    (e, t) => {
      e.milliseconds = t * 100;
    }
  ],
  SS: [
    /\d{2}/,
    (e, t) => {
      e.milliseconds = t * 10;
    }
  ],
  SSS: [
    JC,
    (e, t) => {
      e.milliseconds = t;
    }
  ],
  h: [
    tr,
    (e, t) => {
      e.hours = t;
    }
  ],
  m: [
    tr,
    (e, t) => {
      e.minutes = t;
    }
  ],
  s: [
    tr,
    (e, t) => {
      e.seconds = t;
    }
  ],
  a: [
    xn,
    (e, t, r) => {
      const n = t.toLowerCase();
      n === r.amPm[0] ? e.isPm = !1 : n === r.amPm[1] && (e.isPm = !0);
    }
  ],
  Z: [
    /[^\s]*?[+-]\d\d:?\d\d|[^\s]*?Z?/,
    (e, t) => {
      t === "Z" && (t = "+00:00");
      const r = `${t}`.match(/([+-]|\d\d)/gi);
      if (r) {
        const n = +r[1] * 60 + parseInt(r[2], 10);
        e.timezoneOffset = r[0] === "+" ? n : -n;
      }
    }
  ]
};
Ce.DD = Ce.D;
Ce.dd = Ce.d;
Ce.WWWW = Ce.WWW = Ce.WW = Ce.W;
Ce.MM = Ce.M;
Ce.mm = Ce.m;
Ce.hh = Ce.H = Ce.HH = Ce.h;
Ce.ss = Ce.s;
Ce.A = Ce.a;
Ce.ZZZZ = Ce.ZZZ = Ce.ZZ = Ce.Z;
function gf(e, t) {
  return (Ht(e) && e || [
    Et(e) && e || "YYYY-MM-DD"
  ]).map(
    (r) => ZC.reduce(
      (n, a) => n.replace(a, t.masks[a] || ""),
      r
    )
  );
}
function Zs(e) {
  return Gt(e) && "year" in e && "month" in e && "day" in e;
}
function Xl(e, t = 1) {
  const r = e.getDay() + 1, n = r >= t ? t - r : -(7 - (t - r));
  return tt(e, n);
}
function mf(e, t, r) {
  const n = Date.UTC(e, t - 1, r);
  return qs(/* @__PURE__ */ new Date(0), new Date(n));
}
function qs(e, t) {
  return Math.round((t.getTime() - e.getTime()) / ba);
}
function eM(e, t) {
  return Math.ceil(qs(Xl(e), Xl(t)) / 7);
}
function yf(e, t) {
  return t.getUTCFullYear() - e.getUTCFullYear();
}
function tM(e, t) {
  return yf(e, t) * 12 + (t.getMonth() - e.getMonth());
}
function bf(e, t = "") {
  const r = /* @__PURE__ */ new Date(), {
    year: n = r.getFullYear(),
    month: a = r.getMonth() + 1,
    day: o = r.getDate(),
    hours: s = 0,
    minutes: i = 0,
    seconds: l = 0,
    milliseconds: c = 0
  } = e;
  if (t) {
    const u = `${xe(n, 4)}-${xe(a, 2)}-${xe(o, 2)}T${xe(
      s,
      2
    )}:${xe(i, 2)}:${xe(l, 2)}.${xe(c, 3)}`;
    return Pk(u, { timeZone: t });
  }
  return new Date(n, a - 1, o, s, i, l, c);
}
function rM(e, t) {
  let r = new Date(e.getTime());
  t.timezone && (r = new Date(
    e.toLocaleString("en-US", { timeZone: t.timezone })
  ), r.setMilliseconds(e.getMilliseconds()));
  const n = r.getMilliseconds(), a = r.getSeconds(), o = r.getMinutes(), s = r.getHours(), i = n + a * df + o * vf + s * pf, l = r.getMonth() + 1, c = r.getFullYear(), u = t.getMonthParts(l, c), f = r.getDate(), d = u.numDays - f + 1, h = r.getDay() + 1, m = Math.floor((f - 1) / 7 + 1), b = Math.floor((u.numDays - f) / 7 + 1), _ = Math.ceil(
    (f + Math.abs(u.firstWeekday - u.firstDayOfWeek)) / 7
  ), y = u.numWeeks - _ + 1, z = u.weeknumbers[_], Y = mf(c, l, f);
  return {
    milliseconds: n,
    seconds: a,
    minutes: o,
    hours: s,
    time: i,
    day: f,
    dayFromEnd: d,
    weekday: h,
    weekdayOrdinal: m,
    weekdayOrdinalFromEnd: b,
    week: _,
    weekFromEnd: y,
    weeknumber: z,
    month: l,
    year: c,
    date: r,
    dateTime: r.getTime(),
    dayIndex: Y,
    timezoneOffset: 0,
    isValid: !0
  };
}
function nM(e, t, r) {
  return `${t}-${e}-${r}`;
}
function aM(e, t, r) {
  const n = t % 4 === 0 && t % 100 !== 0 || t % 400 === 0, a = new Date(t, e - 1, 1), o = a.getDay() + 1, s = e === 2 && n ? 29 : QC[e - 1], i = r - 1, l = Kk(a, {
    weekStartsOn: i
  }), c = [], u = [];
  for (let f = 0; f < l; f++) {
    const d = tt(a, f * 7);
    c.push(Zk(d, { weekStartsOn: i })), u.push(eC(d));
  }
  return {
    firstDayOfWeek: r,
    firstDayOfMonth: a,
    inLeapYear: n,
    firstWeekday: o,
    numDays: s,
    numWeeks: l,
    month: e,
    year: t,
    weeknumbers: c,
    isoWeeknumbers: u
  };
}
function oM() {
  const e = [];
  for (let a = 0; a < Ve; a++)
    e.push(
      bf({
        year: 2020,
        month: 1,
        day: 5 + a,
        hours: 12
      })
    );
  return e;
}
function Mo(e, t = void 0) {
  const r = new Intl.DateTimeFormat(t, {
    weekday: e
  });
  return oM().map((n) => r.format(n));
}
function sM() {
  const e = [];
  for (let t = 0; t <= 24; t++)
    e.push(new Date(2e3, 0, 1, t));
  return e;
}
function iM(e = void 0) {
  const t = [
    "second",
    "minute",
    "hour",
    "day",
    "week",
    "month",
    "quarter",
    "year"
  ], r = new Intl.RelativeTimeFormat(e);
  return t.reduce((n, a) => {
    const o = r.formatToParts(100, a);
    return n[a] = o[1].unit, n;
  }, {});
}
function wf() {
  const e = [];
  for (let t = 0; t < 12; t++)
    e.push(new Date(2e3, t, 15));
  return e;
}
function ec(e, t = void 0) {
  const r = new Intl.DateTimeFormat(t, {
    month: e,
    timeZone: "UTC"
  });
  return wf().map((n) => r.format(n));
}
function lM(e, t, r) {
  return kt(t) ? t === e : wt(t) ? t.includes(e) : Yr(t) ? t(e, r) : !(t.min != null && t.min > e || t.max != null && t.max < e || t.interval != null && e % t.interval !== 0);
}
function On(e, t, r) {
  const n = [], [a, o, s] = t;
  for (let i = a; i <= o; i++)
    (r == null || lM(i, r, e)) && n.push({
      value: i,
      label: xe(i, s)
    });
  return n;
}
function cM(e, t) {
  return {
    milliseconds: On(
      e,
      Mn.milliseconds,
      t.milliseconds
    ),
    seconds: On(e, Mn.seconds, t.seconds),
    minutes: On(e, Mn.minutes, t.minutes),
    hours: On(e, Mn.hours, t.hours)
  };
}
function uM(e, t, r, n) {
  const o = On(e, t, n).reduce((s, i) => {
    if (i.disabled)
      return s;
    if (isNaN(s))
      return i.value;
    const l = Math.abs(s - r);
    return Math.abs(i.value - r) < l ? i.value : s;
  }, NaN);
  return isNaN(o) ? r : o;
}
function fM(e, t) {
  const r = { ...e };
  return Object.entries(t).forEach(([n, a]) => {
    const o = Mn[n], s = e[n];
    r[n] = uM(
      e,
      o,
      s,
      a
    );
  }), r;
}
function tc(e, t, r) {
  return gf(t, r).map((a) => {
    if (typeof a != "string")
      throw new Error("Invalid mask");
    let o = e;
    if (o.length > 1e3)
      return !1;
    let s = !0;
    const i = {};
    if (a.replace(hf, (u) => {
      if (Ce[u]) {
        const f = Ce[u], d = o.search(f[0]);
        ~d ? o.replace(f[0], (h) => (f[1](i, h, r), o = o.substr(d + h.length), h)) : s = !1;
      }
      return Ce[u] ? "" : u.slice(1, u.length - 1);
    }), !s)
      return !1;
    const l = /* @__PURE__ */ new Date();
    i.hours != null && (i.isPm === !0 && +i.hours != 12 ? i.hours = +i.hours + 12 : i.isPm === !1 && +i.hours == 12 && (i.hours = 0));
    let c;
    return i.timezoneOffset != null ? (i.minutes = +(i.minutes || 0) - +i.timezoneOffset, c = new Date(
      Date.UTC(
        i.year || l.getFullYear(),
        i.month || 0,
        i.day || 1,
        i.hours || 0,
        i.minutes || 0,
        i.seconds || 0,
        i.milliseconds || 0
      )
    )) : c = r.getDateFromParts({
      year: i.year || l.getFullYear(),
      month: (i.month || 0) + 1,
      day: i.day || 1,
      hours: i.hours || 0,
      minutes: i.minutes || 0,
      seconds: i.seconds || 0,
      milliseconds: i.milliseconds || 0
    }), c;
  }).find((a) => a) || new Date(e);
}
function dM(e, t, r) {
  if (e == null)
    return "";
  let n = gf(t, r)[0];
  /Z$/.test(n) && (r.timezone = "utc");
  const a = [];
  n = n.replace(qC, (s, i) => (a.push(i), "??"));
  const o = r.getDateParts(e);
  return n = n.replace(
    hf,
    (s) => s in Zl ? Zl[s](o, r) : s.slice(1, s.length - 1)
  ), n.replace(/\?\?/g, () => a.shift());
}
let vM = 0;
class Df {
  constructor(t, r, n) {
    oe(this, "key", ""), oe(this, "hashcode", ""), oe(this, "highlight", null), oe(this, "content", null), oe(this, "dot", null), oe(this, "bar", null), oe(this, "event", null), oe(this, "popover", null), oe(this, "customData", null), oe(this, "ranges"), oe(this, "hasRanges", !1), oe(this, "order", 0), oe(this, "pinPage", !1), oe(this, "maxRepeatSpan", 0), oe(this, "locale");
    const { dates: a } = Object.assign(
      this,
      { hashcode: "", order: 0, pinPage: !1 },
      t
    );
    this.key || (this.key = ++vM), this.locale = n, r.normalizeGlyphs(this), this.ranges = n.ranges(a ?? []), this.hasRanges = !!Ht(this.ranges), this.maxRepeatSpan = this.ranges.filter((o) => o.hasRepeat).map((o) => o.daySpan).reduce((o, s) => Math.max(o, s), 0);
  }
  intersectsRange({ start: t, end: r }) {
    if (t == null || r == null)
      return !1;
    const n = this.ranges.filter((s) => !s.hasRepeat);
    for (const s of n)
      if (s.intersectsDayRange(t.dayIndex, r.dayIndex))
        return !0;
    const a = this.ranges.filter((s) => s.hasRepeat);
    if (!a.length)
      return !1;
    let o = t;
    for (this.maxRepeatSpan > 1 && (o = this.locale.getDateParts(tt(o.date, -this.maxRepeatSpan))); o.dayIndex <= r.dayIndex; ) {
      for (const s of a)
        if (s.startsOnDay(o))
          return !0;
      o = this.locale.getDateParts(tt(o.date, 1));
    }
    return !1;
  }
}
function ts(e) {
  document && document.dispatchEvent(
    new CustomEvent("show-popover", {
      detail: e
    })
  );
}
function zn(e) {
  document && document.dispatchEvent(
    new CustomEvent("hide-popover", {
      detail: e
    })
  );
}
function _f(e) {
  document && document.dispatchEvent(
    new CustomEvent("toggle-popover", {
      detail: e
    })
  );
}
function xf(e) {
  const { visibility: t } = e, r = t === "click", n = t === "hover", a = t === "hover-focus", o = t === "focus";
  e.autoHide = !r;
  let s = !1, i = !1;
  const l = (m) => {
    r && (_f({
      ...e,
      target: e.target || m.currentTarget
    }), m.stopPropagation());
  }, c = (m) => {
    s || (s = !0, (n || a) && ts({
      ...e,
      target: e.target || m.currentTarget
    }));
  }, u = () => {
    s && (s = !1, (n || a && !i) && zn(e));
  }, f = (m) => {
    i || (i = !0, (o || a) && ts({
      ...e,
      target: e.target || m.currentTarget
    }));
  }, d = (m) => {
    i && !ma(m.currentTarget, m.relatedTarget) && (i = !1, (o || a && !s) && zn(e));
  }, h = {};
  switch (e.visibility) {
    case "click":
      h.click = l;
      break;
    case "hover":
      h.mousemove = c, h.mouseleave = u;
      break;
    case "focus":
      h.focusin = f, h.focusout = d;
      break;
    case "hover-focus":
      h.mousemove = c, h.mouseleave = u, h.focusin = f, h.focusout = d;
      break;
  }
  return h;
}
const rc = (e) => {
  const t = Sa(e);
  if (t == null)
    return;
  const r = t.popoverHandlers;
  !r || !r.length || (r.forEach((n) => n()), delete t.popoverHandlers);
}, nc = (e, t) => {
  const r = Sa(e);
  if (r == null)
    return;
  const n = [], a = xf(t);
  Object.entries(a).forEach(([o, s]) => {
    n.push(sr(r, o, s));
  }), r.popoverHandlers = n;
}, Af = {
  mounted(e, t) {
    const { value: r } = t;
    r && nc(e, r);
  },
  updated(e, t) {
    const { oldValue: r, value: n } = t, a = r == null ? void 0 : r.visibility, o = n == null ? void 0 : n.visibility;
    a !== o && (a && (rc(e), o || zn(r)), o && nc(e, n));
  },
  unmounted(e) {
    rc(e);
  }
}, pM = (e, t, {
  maxSwipeTime: r,
  minHorizontalSwipeDistance: n,
  maxVerticalSwipeDistance: a
}) => {
  if (!e || !e.addEventListener || !Yr(t))
    return null;
  let o = 0, s = 0, i = null, l = !1;
  function c(f) {
    const d = f.changedTouches[0];
    o = d.screenX, s = d.screenY, i = (/* @__PURE__ */ new Date()).getTime(), l = !0;
  }
  function u(f) {
    if (!l || !i)
      return;
    l = !1;
    const d = f.changedTouches[0], h = d.screenX - o, m = d.screenY - s;
    if ((/* @__PURE__ */ new Date()).getTime() - i < r && Math.abs(h) >= n && Math.abs(m) <= a) {
      const _ = { toLeft: !1, toRight: !1 };
      h < 0 ? _.toLeft = !0 : _.toRight = !0, t(_);
    }
  }
  return sr(e, "touchstart", c, { passive: !0 }), sr(e, "touchend", u, { passive: !0 }), () => {
    or(e, "touchstart", c), or(e, "touchend", u);
  };
}, wa = {}, hM = (e, t = 10) => {
  wa[e] = Date.now() + t;
}, gM = (e, t) => {
  if (e in wa) {
    const r = wa[e];
    if (Date.now() < r)
      return;
    delete wa[e];
  }
  t();
};
function kf() {
  return typeof window < "u";
}
function mM(e) {
  return kf() && e in window;
}
function yM(e) {
  const t = _e(!1), r = D(() => t.value ? "dark" : "light");
  let n, a;
  function o(h) {
    t.value = h.matches;
  }
  function s() {
    mM("matchMedia") && (n = window.matchMedia("(prefers-color-scheme: dark)"), n.addEventListener("change", o), t.value = n.matches);
  }
  function i() {
    const { selector: h = ":root", darkClass: m = "dark" } = e.value, b = document.querySelector(h);
    t.value = b.classList.contains(m);
  }
  function l(h) {
    const { selector: m = ":root", darkClass: b = "dark" } = h;
    if (kf() && m && b) {
      const _ = document.querySelector(m);
      _ && (a = new MutationObserver(i), a.observe(_, {
        attributes: !0,
        attributeFilter: ["class"]
      }), t.value = _.classList.contains(b));
    }
  }
  function c() {
    f();
    const h = typeof e.value;
    h === "string" && e.value.toLowerCase() === "system" ? s() : h === "object" ? l(e.value) : t.value = !!e.value;
  }
  const u = je(() => e.value, () => c(), {
    immediate: !0
  });
  function f() {
    n && (n.removeEventListener("change", o), n = void 0), a && (a.disconnect(), a = void 0);
  }
  function d() {
    f(), u();
  }
  return Wn(() => d()), {
    isDark: t,
    displayMode: r,
    cleanup: d
  };
}
const bM = ["base", "start", "end", "startEnd"], wM = [
  "class",
  "wrapperClass",
  "contentClass",
  "style",
  "contentStyle",
  "color",
  "fillMode"
], DM = { base: {}, start: {}, end: {} };
function Js(e, t, r = DM) {
  let n = e, a = {};
  t === !0 || Et(t) ? (n = Et(t) ? t : n, a = { ...r }) : Gt(t) && (Ll(t, bM) ? a = { ...t } : a = {
    base: { ...t },
    start: { ...t },
    end: { ...t }
  });
  const o = Un(
    a,
    { start: a.startEnd, end: a.startEnd },
    r
  );
  return Object.entries(o).forEach(([s, i]) => {
    let l = n;
    i === !0 || Et(i) ? (l = Et(i) ? i : l, o[s] = { color: l }) : Gt(i) && (Ll(i, wM) ? o[s] = { ...i } : o[s] = {}), Un(o[s], { color: l });
  }), o;
}
class _M {
  constructor() {
    oe(this, "type", "highlight");
  }
  normalizeConfig(t, r) {
    return Js(t, r, {
      base: { fillMode: "light" },
      start: { fillMode: "solid" },
      end: { fillMode: "solid" }
    });
  }
  prepareRender(t) {
    t.highlights = [], t.content || (t.content = []);
  }
  render({ data: t, onStart: r, onEnd: n }, a) {
    const { key: o, highlight: s } = t;
    if (!s)
      return;
    const { highlights: i } = a, { base: l, start: c, end: u } = s;
    r && n ? i.push({
      ...c,
      key: o,
      wrapperClass: `vc-day-layer vc-day-box-center-center vc-attr vc-${c.color}`,
      class: [`vc-highlight vc-highlight-bg-${c.fillMode}`, c.class],
      contentClass: [
        `vc-attr vc-highlight-content-${c.fillMode} vc-${c.color}`,
        c.contentClass
      ]
    }) : r ? (i.push({
      ...l,
      key: `${o}-base`,
      wrapperClass: `vc-day-layer vc-day-box-right-center vc-attr vc-${l.color}`,
      class: [
        `vc-highlight vc-highlight-base-start vc-highlight-bg-${l.fillMode}`,
        l.class
      ]
    }), i.push({
      ...c,
      key: o,
      wrapperClass: `vc-day-layer vc-day-box-center-center vc-attr vc-${c.color}`,
      class: [`vc-highlight vc-highlight-bg-${c.fillMode}`, c.class],
      contentClass: [
        `vc-attr vc-highlight-content-${c.fillMode} vc-${c.color}`,
        c.contentClass
      ]
    })) : n ? (i.push({
      ...l,
      key: `${o}-base`,
      wrapperClass: `vc-day-layer vc-day-box-left-center vc-attr vc-${l.color}`,
      class: [
        `vc-highlight vc-highlight-base-end vc-highlight-bg-${l.fillMode}`,
        l.class
      ]
    }), i.push({
      ...u,
      key: o,
      wrapperClass: `vc-day-layer vc-day-box-center-center vc-attr vc-${u.color}`,
      class: [`vc-highlight vc-highlight-bg-${u.fillMode}`, u.class],
      contentClass: [
        `vc-attr vc-highlight-content-${u.fillMode} vc-${u.color}`,
        u.contentClass
      ]
    })) : i.push({
      ...l,
      key: `${o}-middle`,
      wrapperClass: `vc-day-layer vc-day-box-center-center vc-attr vc-${l.color}`,
      class: [
        `vc-highlight vc-highlight-base-middle vc-highlight-bg-${l.fillMode}`,
        l.class
      ],
      contentClass: [
        `vc-attr vc-highlight-content-${l.fillMode} vc-${l.color}`,
        l.contentClass
      ]
    });
  }
}
class Xs {
  constructor(t, r) {
    oe(this, "type", ""), oe(this, "collectionType", ""), this.type = t, this.collectionType = r;
  }
  normalizeConfig(t, r) {
    return Js(t, r);
  }
  prepareRender(t) {
    t[this.collectionType] = [];
  }
  render({ data: t, onStart: r, onEnd: n }, a) {
    const { key: o } = t, s = t[this.type];
    if (!o || !s)
      return;
    const i = a[this.collectionType], { base: l, start: c, end: u } = s;
    r ? i.push({
      ...c,
      key: o,
      class: [
        `vc-${this.type} vc-${this.type}-start vc-${c.color} vc-attr`,
        c.class
      ]
    }) : n ? i.push({
      ...u,
      key: o,
      class: [
        `vc-${this.type} vc-${this.type}-end vc-${u.color} vc-attr`,
        u.class
      ]
    }) : i.push({
      ...l,
      key: o,
      class: [
        `vc-${this.type} vc-${this.type}-base vc-${l.color} vc-attr`,
        l.class
      ]
    });
  }
}
class xM extends Xs {
  constructor() {
    super("content", "content");
  }
  normalizeConfig(t, r) {
    return Js("base", r);
  }
}
class AM extends Xs {
  constructor() {
    super("dot", "dots");
  }
}
class kM extends Xs {
  constructor() {
    super("bar", "bars");
  }
}
class CM {
  constructor(t) {
    oe(this, "color"), oe(this, "renderers", [
      new xM(),
      new _M(),
      new AM(),
      new kM()
    ]), this.color = t;
  }
  normalizeGlyphs(t) {
    this.renderers.forEach((r) => {
      const n = r.type;
      t[n] != null && (t[n] = r.normalizeConfig(this.color, t[n]));
    });
  }
  prepareRender(t = {}) {
    return this.renderers.forEach((r) => {
      r.prepareRender(t);
    }), t;
  }
  render(t, r) {
    this.renderers.forEach((n) => {
      n.render(t, r);
    });
  }
}
const Cf = Symbol("__vc_base_context__"), Mf = {
  color: {
    type: String,
    default: () => fr("color")
  },
  isDark: {
    type: [Boolean, String, Object],
    default: () => fr("isDark")
  },
  firstDayOfWeek: Number,
  masks: Object,
  locale: [String, Object],
  timezone: String,
  minDate: null,
  maxDate: null,
  disabledDates: null
};
function Of(e) {
  const t = D(() => e.color ?? ""), r = D(() => e.isDark ?? !1), { displayMode: n } = yM(r), a = D(() => new CM(t.value)), o = D(() => {
    if (e.locale instanceof La)
      return e.locale;
    const d = Gt(e.locale) ? e.locale : {
      id: e.locale,
      firstDayOfWeek: e.firstDayOfWeek,
      masks: e.masks
    };
    return new La(d, e.timezone);
  }), s = D(() => o.value.masks), i = D(() => e.minDate), l = D(() => e.maxDate), c = D(() => {
    const d = e.disabledDates ? [...e.disabledDates] : [];
    return i.value != null && d.push({
      start: null,
      end: tt(o.value.toDate(i.value), -1)
    }), l.value != null && d.push({
      start: tt(o.value.toDate(l.value), 1),
      end: null
    }), o.value.ranges(d);
  }), u = D(() => new Df(
    {
      key: "disabled",
      dates: c.value,
      order: 100
    },
    a.value,
    o.value
  )), f = {
    color: t,
    isDark: r,
    displayMode: n,
    theme: a,
    locale: o,
    masks: s,
    minDate: i,
    maxDate: l,
    disabledDates: c,
    disabledAttribute: u
  };
  return ln(Cf, f), f;
}
function MM(e) {
  return Wt(Cf, () => Of(e), !0);
}
function If(e) {
  return `__vc_slot_${e}__`;
}
function $f(e, t = {}) {
  Object.keys(e).forEach((r) => {
    ln(If(t[r] ?? r), e[r]);
  });
}
function Sf(e) {
  return Wt(If(e), null);
}
const OM = {
  ...Mf,
  view: {
    type: String,
    default: "monthly",
    validator(e) {
      return ["daily", "weekly", "monthly"].includes(e);
    }
  },
  rows: {
    type: Number,
    default: 1
  },
  columns: {
    type: Number,
    default: 1
  },
  step: Number,
  titlePosition: {
    type: String,
    default: () => fr("titlePosition")
  },
  navVisibility: {
    type: String,
    default: () => fr("navVisibility")
  },
  showWeeknumbers: [Boolean, String],
  showIsoWeeknumbers: [Boolean, String],
  expanded: Boolean,
  borderless: Boolean,
  transparent: Boolean,
  initialPage: Object,
  initialPagePosition: { type: Number, default: 1 },
  minPage: Object,
  maxPage: Object,
  transition: String,
  attributes: Array,
  trimWeeks: Boolean,
  disablePageSwipe: Boolean
}, IM = [
  "dayclick",
  "daymouseenter",
  "daymouseleave",
  "dayfocusin",
  "dayfocusout",
  "daykeydown",
  "weeknumberclick",
  "transition-start",
  "transition-end",
  "did-move",
  "update:view",
  "update:pages"
], Tf = Symbol("__vc_calendar_context__");
function $M(e, { slots: t, emit: r }) {
  const n = _e(null), a = _e(null), o = _e((/* @__PURE__ */ new Date()).getDate()), s = _e(!1), i = _e(Symbol()), l = _e(Symbol()), c = _e(e.view), u = _e([]), f = _e("");
  let d = null, h = null;
  $f(t);
  const {
    theme: m,
    color: b,
    displayMode: _,
    locale: y,
    masks: z,
    minDate: Y,
    maxDate: I,
    disabledAttribute: x,
    disabledDates: Z
  } = MM(e), W = D(() => e.rows * e.columns), N = D(() => e.step || W.value), J = D(() => Xu(u.value) ?? null), q = D(() => zr(u.value) ?? null), ae = D(
    () => e.minPage || (Y.value ? j(Y.value) : null)
  ), A = D(
    () => e.maxPage || (I.value ? j(I.value) : null)
  ), V = D(() => e.navVisibility), ue = D(() => !!e.showWeeknumbers), re = D(() => !!e.showIsoWeeknumbers), k = D(() => c.value === "monthly"), E = D(() => c.value === "weekly"), B = D(() => c.value === "daily"), ne = () => {
    s.value = !0, r("transition-start");
  }, T = () => {
    s.value = !1, r("transition-end"), d && (d.resolve(!0), d = null);
  }, ie = (P, p, O = c.value) => sf(P, p, O, y.value), j = (P) => of(P, c.value, y.value), ge = (P) => {
    !x.value || !Fe.value || (P.isDisabled = Fe.value.cellExists(
      x.value.key,
      P.dayIndex
    ));
  }, pe = (P) => {
    P.isFocusable = P.inMonth && P.day === o.value;
  }, Me = (P, p) => {
    for (const O of P)
      for (const G of O.days)
        if (p(G) === !1)
          return;
  }, me = D(
    () => u.value.reduce((P, p) => (P.push(...p.viewDays), P), [])
  ), Ae = D(() => {
    const P = [];
    return (e.attributes || []).forEach((p, O) => {
      !p || !p.dates || P.push(
        new Df(
          {
            ...p,
            order: p.order || 0
          },
          m.value,
          y.value
        )
      );
    }), x.value && P.push(x.value), P;
  }), Pe = D(() => Ht(Ae.value)), Fe = D(() => {
    const P = new fC();
    return Ae.value.forEach((p) => {
      p.ranges.forEach((O) => {
        P.render(p, O, me.value);
      });
    }), P;
  }), ct = D(() => me.value.reduce((P, p) => (P[p.dayIndex] = { day: p, cells: [] }, P[p.dayIndex].cells.push(...Fe.value.getCells(p)), P), {})), qe = (P, p) => {
    const O = e.showWeeknumbers || e.showIsoWeeknumbers;
    return O == null ? "" : Y_(O) ? O ? "left" : "" : O.startsWith("right") ? p > 1 ? "right" : O : P > 1 ? "left" : O;
  }, v = () => {
    var P, p;
    if (!Pe.value)
      return null;
    const O = Ae.value.find((Te) => Te.pinPage) || Ae.value[0];
    if (!O || !O.hasRanges)
      return null;
    const [G] = O.ranges, de = ((P = G.start) == null ? void 0 : P.date) || ((p = G.end) == null ? void 0 : p.date);
    return de ? j(de) : null;
  }, g = () => {
    if (Yt(J.value))
      return J.value;
    const P = v();
    return Yt(P) ? P : j(/* @__PURE__ */ new Date());
  }, w = (P, p = {}) => {
    const { view: O = c.value, position: G = 1, force: de } = p, Te = G > 0 ? 1 - G : -(W.value + G);
    let Xe = ie(P, Te, O), ut = ie(Xe, W.value - 1, O);
    return de || (Jo(Xe, ae.value) ? Xe = ae.value : Na(ut, A.value) && (Xe = ie(A.value, 1 - W.value)), ut = ie(Xe, W.value - 1)), { fromPage: Xe, toPage: ut };
  }, M = (P, p, O = "") => {
    if (O === "none" || O === "fade")
      return O;
    if ((P == null ? void 0 : P.view) !== (p == null ? void 0 : p.view))
      return "fade";
    const G = Na(p, P), de = Jo(p, P);
    return !G && !de ? "fade" : O === "slide-v" ? de ? "slide-down" : "slide-up" : de ? "slide-right" : "slide-left";
  }, C = (P = {}) => new Promise((p, O) => {
    const { position: G = 1, force: de = !1, transition: Te } = P, Xe = Yt(P.page) ? P.page : g(), { fromPage: ut } = w(Xe, {
      position: G,
      force: de
    }), Fr = [];
    for (let Br = 0; Br < W.value; Br++) {
      const io = ie(ut, Br), nt = Br + 1, lo = Math.ceil(nt / e.columns), qn = e.rows - lo + 1, mn = nt % e.columns || e.columns, yn = e.columns - mn + 1, Hf = qe(mn, yn);
      Fr.push(
        y.value.getPage({
          ...io,
          view: c.value,
          titlePosition: e.titlePosition,
          trimWeeks: e.trimWeeks,
          position: nt,
          row: lo,
          rowFromEnd: qn,
          column: mn,
          columnFromEnd: yn,
          showWeeknumbers: ue.value,
          showIsoWeeknumbers: re.value,
          weeknumberPosition: Hf
        })
      );
    }
    f.value = M(
      u.value[0],
      Fr[0],
      Te
    ), u.value = Fr, f.value && f.value !== "none" ? d = {
      resolve: p,
      reject: O
    } : p(!0);
  }), R = (P) => {
    const p = J.value ?? j(/* @__PURE__ */ new Date());
    return ie(p, P);
  }, H = (P, p = {}) => {
    const O = Yt(P) ? P : j(P);
    return Object.assign(
      p,
      w(O, {
        ...p,
        force: !0
      })
    ), lC(
      p.fromPage,
      p.toPage,
      c.value,
      y.value
    ).map((de) => sC(de, ae.value, A.value)).some((de) => de);
  }, L = (P, p = {}) => H(R(P), p), F = D(() => L(-N.value)), $ = D(() => L(N.value)), K = async (P, p = {}) => !p.force && !H(P, p) ? !1 : (p.fromPage && !iC(p.fromPage, J.value) && (zn({ id: i.value, hideDelay: 0 }), p.view && (hM("view", 10), c.value = p.view), await C({
    ...p,
    page: p.fromPage,
    position: 1,
    force: !0
  }), r("did-move", u.value)), !0), te = (P, p = {}) => K(R(P), p), X = () => te(-N.value), se = () => te(N.value), fe = (P) => {
    const p = k.value ? ".in-month" : "", O = `.id-${y.value.getDayId(P)}${p}`, G = `${O}.vc-focusable, ${O} .vc-focusable`, de = n.value;
    if (de) {
      const Te = de.querySelector(G);
      if (Te)
        return Te.focus(), !0;
    }
    return !1;
  }, he = async (P, p = {}) => fe(P) ? !0 : (await K(P, p), fe(P)), De = (P, p) => {
    o.value = P.day, r("dayclick", P, p);
  }, Ee = (P, p) => {
    r("daymouseenter", P, p);
  }, We = (P, p) => {
    r("daymouseleave", P, p);
  }, Ot = (P, p) => {
    o.value = P.day, a.value = P, P.isFocused = !0, r("dayfocusin", P, p);
  }, pr = (P, p) => {
    a.value = null, P.isFocused = !1, r("dayfocusout", P, p);
  }, It = (P, p) => {
    r("daykeydown", P, p);
    const O = P.noonDate;
    let G = null;
    switch (p.key) {
      case "ArrowLeft": {
        G = tt(O, -1);
        break;
      }
      case "ArrowRight": {
        G = tt(O, 1);
        break;
      }
      case "ArrowUp": {
        G = tt(O, -7);
        break;
      }
      case "ArrowDown": {
        G = tt(O, 7);
        break;
      }
      case "Home": {
        G = tt(O, -P.weekdayPosition + 1);
        break;
      }
      case "End": {
        G = tt(O, P.weekdayPositionFromEnd);
        break;
      }
      case "PageUp": {
        p.altKey ? G = Gl(O, -1) : G = Ya(O, -1);
        break;
      }
      case "PageDown": {
        p.altKey ? G = Gl(O, 1) : G = Ya(O, 1);
        break;
      }
    }
    G && (p.preventDefault(), he(G).catch());
  }, Rr = (P) => {
    const p = a.value;
    p != null && It(p, P);
  }, He = (P, p) => {
    r("weeknumberclick", P, p);
  };
  C({
    page: e.initialPage,
    position: e.initialPagePosition
  }), Pr(() => {
    !e.disablePageSwipe && n.value && (h = pM(
      n.value,
      ({ toLeft: P = !1, toRight: p = !1 }) => {
        P ? se() : p && X();
      },
      fr("touch")
    ));
  }), Wn(() => {
    u.value = [], h && h();
  }), je(
    () => y.value,
    () => {
      C();
    }
  ), je(
    () => W.value,
    () => C()
  ), je(
    () => e.view,
    () => c.value = e.view
  ), je(
    () => c.value,
    () => {
      gM("view", () => {
        C();
      }), r("update:view", c.value);
    }
  ), je(
    () => o.value,
    () => {
      Me(u.value, (P) => pe(P));
    }
  ), jc(() => {
    r("update:pages", u.value), Me(u.value, (P) => {
      ge(P), pe(P);
    });
  });
  const Je = {
    emit: r,
    containerRef: n,
    focusedDay: a,
    inTransition: s,
    navPopoverId: i,
    dayPopoverId: l,
    view: c,
    pages: u,
    transitionName: f,
    theme: m,
    color: b,
    displayMode: _,
    locale: y,
    masks: z,
    attributes: Ae,
    disabledAttribute: x,
    disabledDates: Z,
    attributeContext: Fe,
    days: me,
    dayCells: ct,
    count: W,
    step: N,
    firstPage: J,
    lastPage: q,
    canMovePrev: F,
    canMoveNext: $,
    minPage: ae,
    maxPage: A,
    isMonthly: k,
    isWeekly: E,
    isDaily: B,
    navVisibility: V,
    showWeeknumbers: ue,
    showIsoWeeknumbers: re,
    getDateAddress: j,
    canMove: H,
    canMoveBy: L,
    move: K,
    moveBy: te,
    movePrev: X,
    moveNext: se,
    onTransitionBeforeEnter: ne,
    onTransitionAfterEnter: T,
    tryFocusDate: fe,
    focusDate: he,
    onKeydown: Rr,
    onDayKeydown: It,
    onDayClick: De,
    onDayMouseenter: Ee,
    onDayMouseleave: We,
    onDayFocusin: Ot,
    onDayFocusout: pr,
    onWeeknumberClick: He
  };
  return ln(Tf, Je), Je;
}
function Lr() {
  const e = Wt(Tf);
  if (e)
    return e;
  throw new Error(
    "Calendar context missing. Please verify this component is nested within a valid context provider."
  );
}
const SM = /* @__PURE__ */ ze({
  inheritAttrs: !1,
  emits: ["before-show", "after-show", "before-hide", "after-hide"],
  props: {
    id: { type: [Number, String, Symbol], required: !0 },
    showDelay: { type: Number, default: 0 },
    hideDelay: { type: Number, default: 110 },
    boundarySelector: { type: String }
  },
  setup(e, { emit: t }) {
    let r;
    const n = _e();
    let a = null, o = null;
    const s = sn({
      isVisible: !1,
      target: null,
      data: null,
      transition: "slide-fade",
      placement: "bottom",
      direction: "",
      positionFixed: !1,
      modifiers: [],
      isInteractive: !0,
      visibility: "click",
      isHovered: !1,
      isFocused: !1,
      autoHide: !1,
      force: !1
    });
    function i(T) {
      T && (s.direction = T.split("-")[0]);
    }
    function l({ placement: T, options: ie }) {
      i(T || (ie == null ? void 0 : ie.placement));
    }
    const c = D(() => ({
      placement: s.placement,
      strategy: s.positionFixed ? "fixed" : "absolute",
      boundary: "",
      modifiers: [
        {
          name: "onUpdate",
          enabled: !0,
          phase: "afterWrite",
          fn: l
        },
        ...s.modifiers || []
      ],
      onFirstUpdate: l
    })), u = D(() => {
      const T = s.direction === "left" || s.direction === "right";
      let ie = "";
      if (s.placement) {
        const j = s.placement.split("-");
        j.length > 1 && (ie = j[1]);
      }
      return ["start", "top", "left"].includes(ie) ? T ? "top" : "left" : ["end", "bottom", "right"].includes(ie) ? T ? "bottom" : "right" : T ? "middle" : "center";
    });
    function f() {
      o && (o.destroy(), o = null);
    }
    function d() {
      _r(() => {
        const T = Sa(s.target);
        !T || !n.value || (o && o.state.elements.reference !== T && f(), o ? o.update() : o = Ah(
          T,
          n.value,
          c.value
        ));
      });
    }
    function h(T) {
      Object.assign(s, tf(T, "force"));
    }
    function m(T, ie) {
      clearTimeout(r), T > 0 ? r = setTimeout(ie, T) : ie();
    }
    function b(T) {
      return !T || !o ? !1 : Sa(T) === o.state.elements.reference;
    }
    async function _(T = {}) {
      s.force || (T.force && (s.force = !0), m(T.showDelay ?? e.showDelay, () => {
        s.isVisible && (s.force = !1), h({
          ...T,
          isVisible: !0
        }), d();
      }));
    }
    function y(T = {}) {
      o && (T.target && !b(T.target) || s.force || (T.force && (s.force = !0), m(T.hideDelay ?? e.hideDelay, () => {
        s.isVisible || (s.force = !1), s.isVisible = !1;
      })));
    }
    function z(T = {}) {
      T.target != null && (s.isVisible && b(T.target) ? y(T) : _(T));
    }
    function Y(T) {
      if (!o)
        return;
      const ie = o.state.elements.reference;
      if (!n.value || !ie)
        return;
      const j = T.target;
      ma(n.value, j) || ma(ie, j) || y({ force: !0 });
    }
    function I(T) {
      (T.key === "Esc" || T.key === "Escape") && y();
    }
    function x({ detail: T }) {
      !T.id || T.id !== e.id || _(T);
    }
    function Z({ detail: T }) {
      !T.id || T.id !== e.id || y(T);
    }
    function W({ detail: T }) {
      !T.id || T.id !== e.id || z(T);
    }
    function N() {
      sr(document, "keydown", I), sr(document, "click", Y), sr(document, "show-popover", x), sr(document, "hide-popover", Z), sr(document, "toggle-popover", W);
    }
    function J() {
      or(document, "keydown", I), or(document, "click", Y), or(document, "show-popover", x), or(document, "hide-popover", Z), or(document, "toggle-popover", W);
    }
    function q(T) {
      t("before-show", T);
    }
    function ae(T) {
      s.force = !1, t("after-show", T);
    }
    function A(T) {
      t("before-hide", T);
    }
    function V(T) {
      s.force = !1, f(), t("after-hide", T);
    }
    function ue(T) {
      T.stopPropagation();
    }
    function re() {
      s.isHovered = !0, s.isInteractive && ["hover", "hover-focus"].includes(s.visibility) && _();
    }
    function k() {
      if (s.isHovered = !1, !o)
        return;
      const T = o.state.elements.reference;
      s.autoHide && !s.isFocused && (!T || T !== document.activeElement) && ["hover", "hover-focus"].includes(s.visibility) && y();
    }
    function E() {
      s.isFocused = !0, s.isInteractive && ["focus", "hover-focus"].includes(s.visibility) && _();
    }
    function B(T) {
      ["focus", "hover-focus"].includes(s.visibility) && (!T.relatedTarget || !ma(n.value, T.relatedTarget)) && (s.isFocused = !1, !s.isHovered && s.autoHide && y());
    }
    function ne() {
      a != null && (a.disconnect(), a = null);
    }
    return je(
      () => n.value,
      (T) => {
        ne(), T && (a = new ResizeObserver(() => {
          o && o.update();
        }), a.observe(T));
      }
    ), je(() => s.placement, i, {
      immediate: !0
    }), Pr(() => {
      N();
    }), Wn(() => {
      f(), ne(), J();
    }), {
      ...Id(s),
      popoverRef: n,
      alignment: u,
      hide: y,
      setupPopper: d,
      beforeEnter: q,
      afterEnter: ae,
      beforeLeave: A,
      afterLeave: V,
      onClick: ue,
      onMouseOver: re,
      onMouseLeave: k,
      onFocusIn: E,
      onFocusOut: B
    };
  }
}), vr = (e, t) => {
  const r = e.__vccOpts || e;
  for (const [n, a] of t)
    r[n] = a;
  return r;
};
function TM(e, t, r, n, a, o) {
  return U(), ee("div", {
    class: ke(["vc-popover-content-wrapper", { "is-interactive": e.isInteractive }]),
    ref: "popoverRef",
    onClick: t[0] || (t[0] = (...s) => e.onClick && e.onClick(...s)),
    onMouseover: t[1] || (t[1] = (...s) => e.onMouseOver && e.onMouseOver(...s)),
    onMouseleave: t[2] || (t[2] = (...s) => e.onMouseLeave && e.onMouseLeave(...s)),
    onFocusin: t[3] || (t[3] = (...s) => e.onFocusIn && e.onFocusIn(...s)),
    onFocusout: t[4] || (t[4] = (...s) => e.onFocusOut && e.onFocusOut(...s))
  }, [
    ce(Ja, {
      name: `vc-${e.transition}`,
      appear: "",
      onBeforeEnter: e.beforeEnter,
      onAfterEnter: e.afterEnter,
      onBeforeLeave: e.beforeLeave,
      onAfterLeave: e.afterLeave
    }, {
      default: Le(() => [
        e.isVisible ? (U(), ee("div", Er({
          key: 0,
          tabindex: "-1",
          class: `vc-popover-content direction-${e.direction}`
        }, e.$attrs), [
          Kn(e.$slots, "default", {
            direction: e.direction,
            alignment: e.alignment,
            data: e.data,
            hide: e.hide
          }, () => [
            Cr(Oe(e.data), 1)
          ]),
          Q("span", {
            class: ke([
              "vc-popover-caret",
              `direction-${e.direction}`,
              `align-${e.alignment}`
            ])
          }, null, 2)
        ], 16)) : Ne("", !0)
      ]),
      _: 3
    }, 8, ["name", "onBeforeEnter", "onAfterEnter", "onBeforeLeave", "onAfterLeave"])
  ], 34);
}
const ei = /* @__PURE__ */ vr(SM, [["render", TM]]), PM = { class: "vc-day-popover-row" }, EM = {
  key: 0,
  class: "vc-day-popover-row-indicator"
}, YM = { class: "vc-day-popover-row-label" }, NM = /* @__PURE__ */ ze({
  __name: "PopoverRow",
  props: {
    attribute: null
  },
  setup(e) {
    const t = e, r = D(() => {
      const { content: n, highlight: a, dot: o, bar: s, popover: i } = t.attribute;
      return i && i.hideIndicator ? null : n ? {
        class: `vc-bar vc-day-popover-row-bar vc-attr vc-${n.base.color}`
      } : a ? {
        class: `vc-highlight-bg-solid vc-day-popover-row-highlight vc-attr vc-${a.base.color}`
      } : o ? {
        class: `vc-dot vc-attr vc-${o.base.color}`
      } : s ? {
        class: `vc-bar vc-day-popover-row-bar vc-attr vc-${s.base.color}`
      } : null;
    });
    return (n, a) => (U(), ee("div", PM, [
      S(r) ? (U(), ee("div", EM, [
        Q("span", {
          class: ke(S(r).class)
        }, null, 2)
      ])) : Ne("", !0),
      Q("div", YM, [
        Kn(n.$slots, "default", {}, () => [
          Cr(Oe(e.attribute.popover ? e.attribute.popover.label : "No content provided"), 1)
        ])
      ])
    ]));
  }
}), LM = {
  inheritAttrs: !1
}, gt = /* @__PURE__ */ ze({
  ...LM,
  __name: "CalendarSlot",
  props: {
    name: null
  },
  setup(e) {
    const r = Sf(e.name);
    return (n, a) => S(r) ? (U(), Ge(Bc(S(r)), In(Er({ key: 0 }, n.$attrs)), null, 16)) : Kn(n.$slots, "default", { key: 1 });
  }
}), RM = { class: "vc-day-popover-container" }, FM = {
  key: 0,
  class: "vc-day-popover-header"
}, BM = /* @__PURE__ */ ze({
  __name: "CalendarDayPopover",
  setup(e) {
    const { dayPopoverId: t, displayMode: r, color: n, masks: a, locale: o } = Lr();
    function s(l, c) {
      return o.value.formatDate(l, c);
    }
    function i(l) {
      return o.value.formatDate(l.date, a.value.dayPopover);
    }
    return (l, c) => (U(), Ge(ei, {
      id: S(t),
      class: ke([`vc-${S(n)}`, `vc-${S(r)}`])
    }, {
      default: Le(({ data: { day: u, attributes: f }, hide: d }) => [
        ce(gt, {
          name: "day-popover",
          day: u,
          "day-title": i(u),
          attributes: f,
          format: s,
          masks: S(a),
          hide: d
        }, {
          default: Le(() => [
            Q("div", RM, [
              S(a).dayPopover ? (U(), ee("div", FM, Oe(i(u)), 1)) : Ne("", !0),
              (U(!0), ee(we, null, ot(f, (h) => (U(), Ge(NM, {
                key: h.key,
                attribute: h
              }, null, 8, ["attribute"]))), 128))
            ])
          ]),
          _: 2
        }, 1032, ["day", "day-title", "attributes", "masks", "hide"])
      ]),
      _: 1
    }, 8, ["id", "class"]));
  }
}), jM = {}, HM = {
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  viewBox: "0 0 24 24"
}, UM = /* @__PURE__ */ Q("polyline", { points: "9 18 15 12 9 6" }, null, -1), zM = [
  UM
];
function WM(e, t) {
  return U(), ee("svg", HM, zM);
}
const KM = /* @__PURE__ */ vr(jM, [["render", WM]]), GM = {}, VM = {
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  viewBox: "0 0 24 24"
}, QM = /* @__PURE__ */ Q("polyline", { points: "15 18 9 12 15 6" }, null, -1), ZM = [
  QM
];
function qM(e, t) {
  return U(), ee("svg", VM, ZM);
}
const JM = /* @__PURE__ */ vr(GM, [["render", qM]]), XM = {}, e2 = {
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  viewBox: "0 0 24 24"
}, t2 = /* @__PURE__ */ Q("polyline", { points: "6 9 12 15 18 9" }, null, -1), r2 = [
  t2
];
function n2(e, t) {
  return U(), ee("svg", e2, r2);
}
const a2 = /* @__PURE__ */ vr(XM, [["render", n2]]), o2 = {}, s2 = {
  fill: "none",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "stroke-width": "2",
  viewBox: "0 0 24 24"
}, i2 = /* @__PURE__ */ Q("path", { d: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" }, null, -1), l2 = [
  i2
];
function c2(e, t) {
  return U(), ee("svg", s2, l2);
}
const u2 = /* @__PURE__ */ vr(o2, [["render", c2]]), f2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  IconChevronDown: a2,
  IconChevronLeft: JM,
  IconChevronRight: KM,
  IconClock: u2
}, Symbol.toStringTag, { value: "Module" })), an = /* @__PURE__ */ ze({
  __name: "BaseIcon",
  props: {
    name: { type: String, required: !0 },
    width: { type: String },
    height: { type: String },
    size: { type: String, default: "26" },
    viewBox: { type: String }
  },
  setup(e) {
    const t = e, r = D(() => t.width || t.size), n = D(() => t.height || t.size), a = D(() => f2[`Icon${t.name}`]);
    return (o, s) => (U(), Ge(Bc(S(a)), {
      width: S(r),
      height: S(n),
      class: "vc-base-icon"
    }, null, 8, ["width", "height"]));
  }
}), d2 = ["disabled"], v2 = {
  key: 1,
  class: "vc-title-wrapper"
}, p2 = {
  type: "button",
  class: "vc-title"
}, h2 = ["disabled"], Pf = /* @__PURE__ */ ze({
  __name: "CalendarHeader",
  props: {
    page: null,
    layout: null,
    isLg: { type: Boolean },
    isXl: { type: Boolean },
    is2xl: { type: Boolean },
    hideTitle: { type: Boolean },
    hideArrows: { type: Boolean }
  },
  setup(e) {
    const t = e, {
      navPopoverId: r,
      navVisibility: n,
      canMovePrev: a,
      movePrev: o,
      canMoveNext: s,
      moveNext: i
    } = Lr(), l = D(() => {
      switch (t.page.titlePosition) {
        case "left":
          return "bottom-start";
        case "right":
          return "bottom-end";
        default:
          return "bottom";
      }
    }), c = D(() => {
      const { page: b } = t;
      return {
        id: r.value,
        visibility: n.value,
        placement: l.value,
        modifiers: [{ name: "flip", options: { fallbackPlacements: ["bottom"] } }],
        data: { page: b },
        isInteractive: !0
      };
    }), u = D(() => t.page.titlePosition.includes("left")), f = D(() => t.page.titlePosition.includes("right")), d = D(() => t.layout ? t.layout : u.value ? "tu-pn" : f.value ? "pn-tu" : "p-tu-n;"), h = D(() => ({
      prev: d.value.includes("p") && !t.hideArrows,
      title: d.value.includes("t") && !t.hideTitle,
      next: d.value.includes("n") && !t.hideArrows
    })), m = D(() => ({ gridTemplateColumns: d.value.split("").map((_) => {
      switch (_) {
        case "p":
          return "[prev] auto";
        case "n":
          return "[next] auto";
        case "t":
          return "[title] auto";
        case "-":
          return "1fr";
        default:
          return "";
      }
    }).join(" ") }));
    return (b, _) => (U(), ee("div", {
      class: ke(["vc-header", { "is-lg": e.isLg, "is-xl": e.isXl, "is-2xl": e.is2xl }]),
      style: Ut(S(m))
    }, [
      S(h).prev ? (U(), ee("button", {
        key: 0,
        type: "button",
        class: "vc-arrow vc-prev vc-focus",
        disabled: !S(a),
        onClick: _[0] || (_[0] = //@ts-ignore
        (...y) => S(o) && S(o)(...y)),
        onKeydown: _[1] || (_[1] = Li(
          //@ts-ignore
          (...y) => S(o) && S(o)(...y),
          ["space", "enter"]
        ))
      }, [
        ce(gt, {
          name: "header-prev-button",
          disabled: !S(a)
        }, {
          default: Le(() => [
            ce(an, {
              name: "ChevronLeft",
              size: "24"
            })
          ]),
          _: 1
        }, 8, ["disabled"])
      ], 40, d2)) : Ne("", !0),
      S(h).title ? (U(), ee("div", v2, [
        ce(gt, { name: "header-title-wrapper" }, {
          default: Le(() => [
            Ur((U(), ee("button", p2, [
              ce(gt, {
                name: "header-title",
                title: e.page.title
              }, {
                default: Le(() => [
                  Q("span", null, Oe(e.page.title), 1)
                ]),
                _: 1
              }, 8, ["title"])
            ])), [
              [S(Af), S(c)]
            ])
          ]),
          _: 1
        })
      ])) : Ne("", !0),
      S(h).next ? (U(), ee("button", {
        key: 2,
        type: "button",
        class: "vc-arrow vc-next vc-focus",
        disabled: !S(s),
        onClick: _[2] || (_[2] = //@ts-ignore
        (...y) => S(i) && S(i)(...y)),
        onKeydown: _[3] || (_[3] = Li(
          //@ts-ignore
          (...y) => S(i) && S(i)(...y),
          ["space", "enter"]
        ))
      }, [
        ce(gt, {
          name: "header-next-button",
          disabled: !S(s)
        }, {
          default: Le(() => [
            ce(an, {
              name: "ChevronRight",
              size: "24"
            })
          ]),
          _: 1
        }, 8, ["disabled"])
      ], 40, h2)) : Ne("", !0)
    ], 6));
  }
}), Ef = Symbol("__vc_page_context__");
function g2(e) {
  const { locale: t, getDateAddress: r, canMove: n } = Lr();
  function a(i, l) {
    const { month: c, year: u } = r(/* @__PURE__ */ new Date());
    return wf().map((f, d) => {
      const h = d + 1;
      return {
        month: h,
        year: i,
        id: oC(h, i),
        label: t.value.formatDate(f, l),
        ariaLabel: t.value.formatDate(f, "MMMM"),
        isActive: h === e.value.month && i === e.value.year,
        isCurrent: h === c && i === u,
        isDisabled: !n(
          { month: h, year: i },
          { position: e.value.position }
        )
      };
    });
  }
  function o(i, l) {
    const { year: c } = r(/* @__PURE__ */ new Date()), { position: u } = e.value, f = [];
    for (let d = i; d <= l; d += 1) {
      const h = [...Array(12).keys()].some(
        (m) => n({ month: m + 1, year: d }, { position: u })
      );
      f.push({
        year: d,
        id: d.toString(),
        label: d.toString(),
        ariaLabel: d.toString(),
        isActive: d === e.value.year,
        isCurrent: d === c,
        isDisabled: !h
      });
    }
    return f;
  }
  const s = { page: e, getMonthItems: a, getYearItems: o };
  return ln(Ef, s), s;
}
function Yf() {
  const e = Wt(Ef);
  if (e)
    return e;
  throw new Error(
    "Page context missing. Please verify this component is nested within a valid context provider."
  );
}
const m2 = { class: "vc-nav-header" }, y2 = ["disabled"], b2 = ["disabled"], w2 = { class: "vc-nav-items" }, D2 = ["data-id", "aria-label", "disabled", "onClick", "onKeydown"], _2 = /* @__PURE__ */ ze({
  __name: "CalendarNav",
  setup(e) {
    const { masks: t, move: r } = Lr(), { page: n, getMonthItems: a, getYearItems: o } = Yf(), s = _e(!0), i = 12, l = _e(n.value.year), c = _e(d(n.value.year)), u = _e(null);
    function f() {
      setTimeout(() => {
        if (u.value == null)
          return;
        const j = u.value.querySelector(
          ".vc-nav-item:not(:disabled)"
        );
        j && j.focus();
      }, 10);
    }
    function d(j) {
      return Math.floor(j / i);
    }
    function h() {
      s.value = !s.value;
    }
    function m(j) {
      return j * i;
    }
    function b(j) {
      return i * (j + 1) - 1;
    }
    function _() {
      E.value && (s.value && z(), I());
    }
    function y() {
      B.value && (s.value && Y(), x());
    }
    function z() {
      l.value--;
    }
    function Y() {
      l.value++;
    }
    function I() {
      c.value--;
    }
    function x() {
      c.value++;
    }
    const Z = D(
      () => a(l.value, t.value.navMonths).map((j) => ({
        ...j,
        click: () => r(
          { month: j.month, year: j.year },
          { position: n.value.position }
        )
      }))
    ), W = D(
      () => a(l.value - 1, t.value.navMonths)
    ), N = D(
      () => W.value.some((j) => !j.isDisabled)
    ), J = D(
      () => a(l.value + 1, t.value.navMonths)
    ), q = D(
      () => J.value.some((j) => !j.isDisabled)
    ), ae = D(
      () => o(
        m(c.value),
        b(c.value)
      ).map((j) => ({
        ...j,
        click: () => {
          l.value = j.year, s.value = !0, f();
        }
      }))
    ), A = D(
      () => o(
        m(c.value - 1),
        b(c.value - 1)
      )
    ), V = D(
      () => A.value.some((j) => !j.isDisabled)
    ), ue = D(
      () => o(
        m(c.value + 1),
        b(c.value + 1)
      )
    ), re = D(
      () => ue.value.some((j) => !j.isDisabled)
    ), k = D(
      () => s.value ? Z.value : ae.value
    ), E = D(
      () => s.value ? N.value : V.value
    ), B = D(
      () => s.value ? q.value : re.value
    ), ne = D(() => Xu(ae.value.map((j) => j.year))), T = D(() => zr(ae.value.map((j) => j.year))), ie = D(() => s.value ? l.value : `${ne.value} - ${T.value}`);
    return jc(() => {
      l.value = n.value.year, f();
    }), je(
      () => l.value,
      (j) => c.value = d(j)
    ), Pr(() => f()), (j, ge) => (U(), ee("div", {
      class: "vc-nav-container",
      ref_key: "navContainer",
      ref: u
    }, [
      Q("div", m2, [
        Q("button", {
          type: "button",
          class: "vc-nav-arrow is-left vc-focus",
          disabled: !S(E),
          onClick: _,
          onKeydown: ge[0] || (ge[0] = (pe) => S(ca)(pe, _))
        }, [
          ce(gt, {
            name: "nav-prev-button",
            move: _,
            disabled: !S(E)
          }, {
            default: Le(() => [
              ce(an, {
                name: "ChevronLeft",
                width: "22px",
                height: "24px"
              })
            ]),
            _: 1
          }, 8, ["disabled"])
        ], 40, y2),
        Q("button", {
          type: "button",
          class: "vc-nav-title vc-focus",
          onClick: h,
          onKeydown: ge[1] || (ge[1] = (pe) => S(ca)(pe, h))
        }, Oe(S(ie)), 33),
        Q("button", {
          type: "button",
          class: "vc-nav-arrow is-right vc-focus",
          disabled: !S(B),
          onClick: y,
          onKeydown: ge[2] || (ge[2] = (pe) => S(ca)(pe, y))
        }, [
          ce(gt, {
            name: "nav-next-button",
            move: y,
            disabled: !S(B)
          }, {
            default: Le(() => [
              ce(an, {
                name: "ChevronRight",
                width: "22px",
                height: "24px"
              })
            ]),
            _: 1
          }, 8, ["disabled"])
        ], 40, b2)
      ]),
      Q("div", w2, [
        (U(!0), ee(we, null, ot(S(k), (pe) => (U(), ee("button", {
          key: pe.label,
          type: "button",
          "data-id": pe.id,
          "aria-label": pe.ariaLabel,
          class: ke(["vc-nav-item vc-focus", [
            pe.isActive ? "is-active" : pe.isCurrent ? "is-current" : ""
          ]]),
          disabled: pe.isDisabled,
          onClick: pe.click,
          onKeydown: (Me) => S(ca)(Me, pe.click)
        }, Oe(pe.label), 43, D2))), 128))
      ])
    ], 512));
  }
}), Nf = /* @__PURE__ */ ze({
  __name: "CalendarPageProvider",
  props: {
    page: null
  },
  setup(e) {
    return g2(pa(e, "page")), (r, n) => Kn(r.$slots, "default");
  }
}), x2 = /* @__PURE__ */ ze({
  __name: "CalendarNavPopover",
  setup(e) {
    const { navPopoverId: t, color: r, displayMode: n } = Lr();
    return (a, o) => (U(), Ge(ei, {
      id: S(t),
      class: ke(["vc-nav-popover-container", `vc-${S(r)}`, `vc-${S(n)}`])
    }, {
      default: Le(({ data: s }) => [
        ce(Nf, {
          page: s.page
        }, {
          default: Le(() => [
            ce(gt, { name: "nav" }, {
              default: Le(() => [
                ce(_2)
              ]),
              _: 1
            })
          ]),
          _: 2
        }, 1032, ["page"])
      ]),
      _: 1
    }, 8, ["id", "class"]));
  }
}), A2 = /* @__PURE__ */ ze({
  directives: { popover: Af },
  components: { CalendarSlot: gt },
  props: {
    day: { type: Object, required: !0 }
  },
  setup(e) {
    const {
      locale: t,
      theme: r,
      attributeContext: n,
      dayPopoverId: a,
      onDayClick: o,
      onDayMouseenter: s,
      onDayMouseleave: i,
      onDayFocusin: l,
      onDayFocusout: c,
      onDayKeydown: u
    } = Lr(), f = D(() => e.day), d = D(() => n.value.getCells(f.value)), h = D(
      () => d.value.map((re) => re.data)
    ), m = D(() => ({
      ...f.value,
      attributes: h.value,
      attributeCells: d.value
    }));
    function b({ data: re }, { popovers: k }) {
      const { key: E, customData: B, popover: ne } = re;
      if (!ne)
        return;
      const T = Il(
        {
          key: E,
          customData: B,
          attribute: re
        },
        { ...ne },
        {
          visibility: ne.label ? "hover" : "click",
          placement: "bottom",
          isInteractive: !ne.label
        }
      );
      k.splice(0, 0, T);
    }
    const _ = D(() => {
      const re = {
        ...r.value.prepareRender({}),
        popovers: []
      };
      return d.value.forEach((k) => {
        r.value.render(k, re), b(k, re);
      }), re;
    }), y = D(() => _.value.highlights), z = D(() => !!Ht(y.value)), Y = D(() => _.value.content), I = D(() => _.value.dots), x = D(() => !!Ht(I.value)), Z = D(() => _.value.bars), W = D(() => !!Ht(Z.value)), N = D(() => _.value.popovers), J = D(
      () => N.value.map((re) => re.attribute)
    ), q = Sf("day-content"), ae = D(() => [
      "vc-day",
      ...f.value.classes,
      { "vc-day-box-center-center": !q },
      { "is-not-in-month": !e.day.inMonth }
    ]), A = D(() => {
      let re;
      f.value.isFocusable ? re = "0" : re = "-1";
      const k = [
        "vc-day-content vc-focusable vc-focus vc-attr",
        { "vc-disabled": f.value.isDisabled },
        xr(zr(y.value), "contentClass"),
        xr(zr(Y.value), "class") || ""
      ], E = {
        ...xr(zr(y.value), "contentStyle"),
        ...xr(zr(Y.value), "style")
      };
      return {
        class: k,
        style: E,
        tabindex: re,
        "aria-label": f.value.ariaLabel,
        "aria-disabled": !!f.value.isDisabled,
        role: "button"
      };
    }), V = D(() => ({
      click(re) {
        o(m.value, re);
      },
      mouseenter(re) {
        s(m.value, re);
      },
      mouseleave(re) {
        i(m.value, re);
      },
      focusin(re) {
        l(m.value, re);
      },
      focusout(re) {
        c(m.value, re);
      },
      keydown(re) {
        u(m.value, re);
      }
    })), ue = D(() => Ht(N.value) ? Il(
      {
        id: a.value,
        data: { day: f, attributes: J.value }
      },
      ...N.value
    ) : null);
    return {
      attributes: h,
      attributeCells: d,
      bars: Z,
      dayClasses: ae,
      dayContentProps: A,
      dayContentEvents: V,
      dayPopover: ue,
      glyphs: _,
      dots: I,
      hasDots: x,
      hasBars: W,
      highlights: y,
      hasHighlights: z,
      locale: t,
      popovers: N
    };
  }
}), k2 = {
  key: 0,
  class: "vc-highlights vc-day-layer"
}, C2 = {
  key: 1,
  class: "vc-day-layer vc-day-box-center-bottom"
}, M2 = { class: "vc-dots" }, O2 = {
  key: 2,
  class: "vc-day-layer vc-day-box-center-bottom"
}, I2 = { class: "vc-bars" };
function $2(e, t, r, n, a, o) {
  const s = St("CalendarSlot"), i = Ud("popover");
  return U(), ee("div", {
    class: ke(e.dayClasses)
  }, [
    e.hasHighlights ? (U(), ee("div", k2, [
      (U(!0), ee(we, null, ot(e.highlights, ({ key: l, wrapperClass: c, class: u, style: f }) => (U(), ee("div", {
        key: l,
        class: ke(c)
      }, [
        Q("div", {
          class: ke(u),
          style: Ut(f)
        }, null, 6)
      ], 2))), 128))
    ])) : Ne("", !0),
    ce(s, {
      name: "day-content",
      day: e.day,
      attributes: e.attributes,
      "attribute-cells": e.attributeCells,
      dayProps: e.dayContentProps,
      dayEvents: e.dayContentEvents,
      locale: e.locale
    }, {
      default: Le(() => [
        Ur((U(), ee("div", Er(e.dayContentProps, lv(e.dayContentEvents, !0)), [
          Cr(Oe(e.day.label), 1)
        ], 16)), [
          [i, e.dayPopover]
        ])
      ]),
      _: 1
    }, 8, ["day", "attributes", "attribute-cells", "dayProps", "dayEvents", "locale"]),
    e.hasDots ? (U(), ee("div", C2, [
      Q("div", M2, [
        (U(!0), ee(we, null, ot(e.dots, ({ key: l, class: c, style: u }) => (U(), ee("span", {
          key: l,
          class: ke(c),
          style: Ut(u)
        }, null, 6))), 128))
      ])
    ])) : Ne("", !0),
    e.hasBars ? (U(), ee("div", O2, [
      Q("div", I2, [
        (U(!0), ee(we, null, ot(e.bars, ({ key: l, class: c, style: u }) => (U(), ee("span", {
          key: l,
          class: ke(c),
          style: Ut(u)
        }, null, 6))), 128))
      ])
    ])) : Ne("", !0)
  ], 2);
}
const S2 = /* @__PURE__ */ vr(A2, [["render", $2]]), T2 = { class: "vc-weekdays" }, P2 = ["onClick"], E2 = {
  inheritAttrs: !1
}, Y2 = /* @__PURE__ */ ze({
  ...E2,
  __name: "CalendarPage",
  setup(e) {
    const { page: t } = Yf(), { onWeeknumberClick: r } = Lr();
    return (n, a) => (U(), ee("div", {
      class: ke([
        "vc-pane",
        `row-${S(t).row}`,
        `row-from-end-${S(t).rowFromEnd}`,
        `column-${S(t).column}`,
        `column-from-end-${S(t).columnFromEnd}`
      ]),
      ref: "pane"
    }, [
      ce(Pf, {
        page: S(t),
        "is-lg": "",
        "hide-arrows": ""
      }, null, 8, ["page"]),
      Q("div", {
        class: ke(["vc-weeks", {
          [`vc-show-weeknumbers-${S(t).weeknumberPosition}`]: S(t).weeknumberPosition
        }])
      }, [
        Q("div", T2, [
          (U(!0), ee(we, null, ot(S(t).weekdays, ({ weekday: o, label: s }, i) => (U(), ee("div", {
            key: i,
            class: ke(`vc-weekday vc-weekday-${o}`)
          }, Oe(s), 3))), 128))
        ]),
        (U(!0), ee(we, null, ot(S(t).viewWeeks, (o) => (U(), ee("div", {
          key: `weeknumber-${o.weeknumber}`,
          class: "vc-week"
        }, [
          S(t).weeknumberPosition ? (U(), ee("div", {
            key: 0,
            class: ke(["vc-weeknumber", `is-${S(t).weeknumberPosition}`])
          }, [
            Q("span", {
              class: ke(["vc-weeknumber-content"]),
              onClick: (s) => S(r)(o, s)
            }, Oe(o.weeknumberDisplay), 9, P2)
          ], 2)) : Ne("", !0),
          (U(!0), ee(we, null, ot(o.days, (s) => (U(), Ge(S2, {
            key: s.id,
            day: s
          }, null, 8, ["day"]))), 128))
        ]))), 128))
      ], 2)
    ], 2));
  }
}), N2 = /* @__PURE__ */ ze({
  components: {
    CalendarHeader: Pf,
    CalendarPage: Y2,
    CalendarNavPopover: x2,
    CalendarDayPopover: BM,
    CalendarPageProvider: Nf,
    CalendarSlot: gt
  },
  props: OM,
  emit: IM,
  setup(e, { emit: t, slots: r }) {
    return $M(e, { emit: t, slots: r });
  }
}), L2 = { class: "vc-pane-header-wrapper" };
function R2(e, t, r, n, a, o) {
  const s = St("CalendarHeader"), i = St("CalendarPage"), l = St("CalendarSlot"), c = St("CalendarPageProvider"), u = St("CalendarDayPopover"), f = St("CalendarNavPopover");
  return U(), ee(we, null, [
    Q("div", Er({ "data-helptext": "Press the arrow keys to navigate by day, Home and End to navigate to week ends, PageUp and PageDown to navigate by month, Alt+PageUp and Alt+PageDown to navigate by year" }, e.$attrs, {
      class: [
        "vc-container",
        `vc-${e.view}`,
        `vc-${e.color}`,
        `vc-${e.displayMode}`,
        {
          "vc-expanded": e.expanded,
          "vc-bordered": !e.borderless,
          "vc-transparent": e.transparent
        }
      ],
      onMouseup: t[0] || (t[0] = hp(() => {
      }, ["prevent"])),
      ref: "containerRef"
    }), [
      Q("div", {
        class: ke(["vc-pane-container", { "in-transition": e.inTransition }])
      }, [
        Q("div", L2, [
          e.firstPage ? (U(), Ge(s, {
            key: 0,
            page: e.firstPage,
            "is-lg": "",
            "hide-title": ""
          }, null, 8, ["page"])) : Ne("", !0)
        ]),
        ce(Ja, {
          name: `vc-${e.transitionName}`,
          onBeforeEnter: e.onTransitionBeforeEnter,
          onAfterEnter: e.onTransitionAfterEnter
        }, {
          default: Le(() => [
            (U(), ee("div", {
              key: e.pages[0].id,
              class: "vc-pane-layout",
              style: Ut({
                gridTemplateColumns: `repeat(${e.columns}, 1fr)`
              })
            }, [
              (U(!0), ee(we, null, ot(e.pages, (d) => (U(), Ge(c, {
                key: d.id,
                page: d
              }, {
                default: Le(() => [
                  ce(l, {
                    name: "page",
                    page: d
                  }, {
                    default: Le(() => [
                      ce(i)
                    ]),
                    _: 2
                  }, 1032, ["page"])
                ]),
                _: 2
              }, 1032, ["page"]))), 128))
            ], 4))
          ]),
          _: 1
        }, 8, ["name", "onBeforeEnter", "onAfterEnter"]),
        ce(l, { name: "footer" })
      ], 2)
    ], 16),
    ce(u),
    ce(f)
  ], 64);
}
const F2 = /* @__PURE__ */ vr(N2, [["render", R2]]), Lf = Symbol("__vc_date_picker_context__"), B2 = {
  ...Mf,
  mode: { type: String, default: "date" },
  modelValue: {
    type: [Number, String, Date, Object]
  },
  modelModifiers: {
    type: Object,
    default: () => ({})
  },
  rules: [String, Object],
  is24hr: Boolean,
  hideTimeHeader: Boolean,
  timeAccuracy: { type: Number, default: 2 },
  isRequired: Boolean,
  isRange: Boolean,
  updateOnInput: {
    type: Boolean,
    default: () => fr("datePicker.updateOnInput")
  },
  inputDebounce: {
    type: Number,
    default: () => fr("datePicker.inputDebounce")
  },
  popover: {
    type: [Boolean, Object],
    default: !0
  },
  dragAttribute: Object,
  selectAttribute: Object,
  attributes: [Object, Array]
}, j2 = [
  "update:modelValue",
  "drag",
  "dayclick",
  "daykeydown",
  "popover-will-show",
  "popover-did-show",
  "popover-will-hide",
  "popover-did-hide"
];
function H2(e, { emit: t, slots: r }) {
  $f(r, { footer: "dp-footer" });
  const n = Of(e), { locale: a, masks: o, disabledAttribute: s } = n, i = _e(!1), l = _e(Symbol()), c = _e(null), u = _e(null), f = _e(["", ""]), d = _e(null), h = _e(null);
  let m, b, _ = !0;
  const y = D(() => e.isRange || e.modelModifiers.range === !0), z = D(
    () => y.value && c.value != null ? c.value.start : null
  ), Y = D(
    () => y.value && c.value != null ? c.value.end : null
  ), I = D(() => e.mode.toLowerCase() === "date"), x = D(
    () => e.mode.toLowerCase() === "datetime"
  ), Z = D(() => e.mode.toLowerCase() === "time"), W = D(() => !!u.value), N = D(() => {
    let p = "date";
    e.modelModifiers.number && (p = "number"), e.modelModifiers.string && (p = "string");
    const O = o.value.modelValue || "iso";
    return ge({ type: p, mask: O });
  }), J = D(
    () => L(u.value ?? c.value)
  ), q = D(() => Z.value ? e.is24hr ? o.value.inputTime24hr : o.value.inputTime : x.value ? e.is24hr ? o.value.inputDateTime24hr : o.value.inputDateTime : o.value.input), ae = D(() => /[Hh]/g.test(q.value)), A = D(
    () => /[dD]{1,2}|Do|W{1,4}|M{1,4}|YY(?:YY)?/g.test(q.value)
  ), V = D(() => {
    if (ae.value && A.value)
      return "dateTime";
    if (A.value)
      return "date";
    if (ae.value)
      return "time";
  }), ue = D(() => {
    var p;
    const O = ((p = d.value) == null ? void 0 : p.$el.previousElementSibling) ?? void 0;
    return Un({}, e.popover, fr("datePicker.popover"), {
      target: O
    });
  }), re = D(
    () => xf({
      ...ue.value,
      id: l.value
    })
  ), k = D(() => y.value ? {
    start: f.value[0],
    end: f.value[1]
  } : f.value[0]), E = D(() => {
    const p = ["start", "end"].map((O) => ({
      input: C(O),
      change: R(O),
      keyup: H,
      ...e.popover && re.value
    }));
    return y.value ? {
      start: p[0],
      end: p[1]
    } : p[0];
  }), B = D(() => {
    if (!Ae(c.value))
      return null;
    const p = {
      key: "select-drag",
      ...e.selectAttribute,
      dates: c.value,
      pinPage: !0
    }, { dot: O, bar: G, highlight: de, content: Te } = p;
    return !O && !G && !de && !Te && (p.highlight = !0), p;
  }), ne = D(() => {
    if (!y.value || !Ae(u.value))
      return null;
    const p = {
      key: "select-drag",
      ...e.dragAttribute,
      dates: u.value
    }, { dot: O, bar: G, highlight: de, content: Te } = p;
    return !O && !G && !de && !Te && (p.highlight = {
      startEnd: {
        fillMode: "outline"
      }
    }), p;
  }), T = D(() => {
    const p = wt(e.attributes) ? [...e.attributes] : [];
    return ne.value ? p.unshift(ne.value) : B.value && p.unshift(B.value), p;
  }), ie = D(() => ge(
    e.rules === "auto" ? j() : e.rules ?? {}
  ));
  function j() {
    const p = {
      ms: [0, 999],
      sec: [0, 59],
      min: [0, 59],
      hr: [0, 23]
    }, O = I.value ? 0 : e.timeAccuracy;
    return [0, 1].map((G) => {
      switch (O) {
        case 0:
          return {
            hours: p.hr[G],
            minutes: p.min[G],
            seconds: p.sec[G],
            milliseconds: p.ms[G]
          };
        case 1:
          return {
            minutes: p.min[G],
            seconds: p.sec[G],
            milliseconds: p.ms[G]
          };
        case 3:
          return { milliseconds: p.ms[G] };
        case 4:
          return {};
        default:
          return { seconds: p.sec[G], milliseconds: p.ms[G] };
      }
    });
  }
  function ge(p) {
    return wt(p) ? p.length === 1 ? [p[0], p[0]] : p : [p, p];
  }
  function pe(p) {
    return ge(p).map(
      (O, G) => ({
        ...O,
        rules: ie.value[G]
      })
    );
  }
  function Me(p) {
    return p == null ? !1 : kt(p) ? !isNaN(p) : Qr(p) ? !isNaN(p.getTime()) : Et(p) ? p !== "" : Zs(p);
  }
  function me(p) {
    return Gt(p) && "start" in p && "end" in p && Me(p.start ?? null) && Me(p.end ?? null);
  }
  function Ae(p) {
    return me(p) || Me(p);
  }
  function Pe(p, O) {
    if (p == null && O == null)
      return !0;
    if (p == null || O == null)
      return !1;
    const G = Qr(p), de = Qr(O);
    return G && de ? p.getTime() === O.getTime() : G || de ? !1 : Pe(p.start, O.start) && Pe(p.end, O.end);
  }
  function Fe(p) {
    return !Ae(p) || !s.value ? !1 : s.value.intersectsRange(a.value.range(p));
  }
  function ct(p, O, G, de) {
    if (!Ae(p))
      return null;
    if (me(p)) {
      const Te = a.value.toDate(p.start, {
        ...O[0],
        fillDate: z.value ?? void 0,
        patch: G
      }), Xe = a.value.toDate(p.end, {
        ...O[1],
        fillDate: Y.value ?? void 0,
        patch: G
      });
      return pr({ start: Te, end: Xe }, de);
    }
    return a.value.toDateOrNull(p, {
      ...O[0],
      fillDate: c.value,
      patch: G
    });
  }
  function qe(p, O) {
    return me(p) ? {
      start: a.value.fromDate(p.start, O[0]),
      end: a.value.fromDate(p.end, O[1])
    } : y.value ? null : a.value.fromDate(p, O[0]);
  }
  function v(p, O = {}) {
    return clearTimeout(m), new Promise((G) => {
      const { debounce: de = 0, ...Te } = O;
      de > 0 ? m = window.setTimeout(() => {
        G(g(p, Te));
      }, de) : G(g(p, Te));
    });
  }
  function g(p, {
    config: O = N.value,
    patch: G = "dateTime",
    clearIfEqual: de = !1,
    formatInput: Te = !0,
    hidePopover: Xe = !1,
    dragging: ut = W.value,
    targetPriority: Fr,
    moveToValue: Br = !1
  } = {}) {
    const io = pe(O);
    let nt = ct(
      p,
      io,
      G,
      Fr
    );
    if (Fe(nt)) {
      if (ut)
        return null;
      nt = c.value, Xe = !1;
    } else
      nt == null && e.isRequired ? nt = c.value : (
        // Clear value if same value was passed
        nt != null && Pe(c.value, nt) && de && (nt = null)
      );
    const qn = ut ? u : c, mn = !Pe(qn.value, nt);
    qn.value = nt, ut || (u.value = null);
    const yn = qe(
      nt,
      N.value
    );
    return mn && (_ = !1, t(ut ? "drag" : "update:modelValue", yn), _r(() => _ = !0)), Xe && !ut && We(), Te && w(), Br && _r(() => He(Fr ?? "start")), yn;
  }
  function w() {
    _r(() => {
      const p = pe({
        type: "string",
        mask: q.value
      }), O = qe(
        u.value ?? c.value,
        p
      );
      y.value ? f.value = [O && O.start, O && O.end] : f.value = [O, ""];
    });
  }
  function M(p, O, G) {
    f.value.splice(O === "start" ? 0 : 1, 1, p);
    const de = y.value ? {
      start: f.value[0],
      end: f.value[1] || f.value[0]
    } : p, Te = {
      type: "string",
      mask: q.value
    };
    v(de, {
      ...G,
      config: Te,
      patch: V.value,
      targetPriority: O,
      moveToValue: !0
    });
  }
  function C(p) {
    return (O) => {
      e.updateOnInput && M(O.currentTarget.value, p, {
        formatInput: !1,
        hidePopover: !1,
        debounce: e.inputDebounce
      });
    };
  }
  function R(p) {
    return (O) => {
      M(O.currentTarget.value, p, {
        formatInput: !0,
        hidePopover: !1
      });
    };
  }
  function H(p) {
    p.key === "Escape" && v(c.value, {
      formatInput: !0,
      hidePopover: !0
    });
  }
  function L(p) {
    return y.value ? [
      p && p.start ? a.value.getDateParts(p.start) : null,
      p && p.end ? a.value.getDateParts(p.end) : null
    ] : [p ? a.value.getDateParts(p) : null];
  }
  function F() {
    u.value = null, w();
  }
  function $(p) {
    t("popover-will-show", p);
  }
  function K(p) {
    t("popover-did-show", p);
  }
  function te(p) {
    F(), t("popover-will-hide", p);
  }
  function X(p) {
    t("popover-did-hide", p);
  }
  function se(p) {
    const O = {
      patch: "date",
      formatInput: !0,
      hidePopover: !0
    };
    if (y.value) {
      const G = !W.value;
      G ? b = { start: p.startDate, end: p.endDate } : b != null && (b.end = p.date), v(b, {
        ...O,
        dragging: G
      });
    } else
      v(p.date, {
        ...O,
        clearIfEqual: !e.isRequired
      });
  }
  function fe(p, O) {
    se(p), t("dayclick", p, O);
  }
  function he(p, O) {
    switch (O.key) {
      case " ":
      case "Enter": {
        se(p), O.preventDefault();
        break;
      }
      case "Escape":
        We();
    }
    t("daykeydown", p, O);
  }
  function De(p, O) {
    !W.value || b == null || (b.end = p.date, v(pr(b), {
      patch: "date",
      formatInput: !0
    }));
  }
  function Ee(p = {}) {
    ts({
      ...ue.value,
      ...p,
      isInteractive: !0,
      id: l.value
    });
  }
  function We(p = {}) {
    zn({
      hideDelay: 10,
      force: !0,
      ...ue.value,
      ...p,
      id: l.value
    });
  }
  function Ot(p) {
    _f({
      ...ue.value,
      ...p,
      isInteractive: !0,
      id: l.value
    });
  }
  function pr(p, O) {
    const { start: G, end: de } = p;
    if (G > de)
      switch (O) {
        case "start":
          return { start: G, end: G };
        case "end":
          return { start: de, end: de };
        default:
          return { start: de, end: G };
      }
    return { start: G, end: de };
  }
  async function It(p, O = {}) {
    return h.value == null ? !1 : h.value.move(p, O);
  }
  async function Rr(p, O = {}) {
    return h.value == null ? !1 : h.value.moveBy(p, O);
  }
  async function He(p, O = {}) {
    const G = c.value;
    if (h.value == null || !Ae(G))
      return !1;
    const de = p !== "end", Te = de ? 1 : -1, Xe = me(G) ? de ? G.start : G.end : G, ut = of(Xe, "monthly", a.value);
    return h.value.move(ut, { position: Te, ...O });
  }
  je(
    () => e.isRange,
    (p) => {
      p && console.warn(
        "The `is-range` prop will be deprecated in future releases. Please use the `range` modifier."
      );
    },
    { immediate: !0 }
  ), je(
    () => y.value,
    () => {
      g(null, { formatInput: !0 });
    }
  ), je(
    () => q.value,
    () => w()
  ), je(
    () => e.modelValue,
    (p) => {
      _ && g(p, {
        formatInput: !0,
        hidePopover: !1
      });
    }
  ), je(
    () => ie.value,
    () => {
      Gt(e.rules) && g(e.modelValue, {
        formatInput: !0,
        hidePopover: !1
      });
    }
  ), je(
    () => e.timezone,
    () => {
      g(c.value, { formatInput: !0 });
    }
  );
  const Je = ge(N.value);
  c.value = ct(
    e.modelValue ?? null,
    Je,
    "dateTime"
  ), Pr(() => {
    g(e.modelValue, {
      formatInput: !0,
      hidePopover: !1
    });
  }), _r(() => i.value = !0);
  const P = {
    ...n,
    showCalendar: i,
    datePickerPopoverId: l,
    popoverRef: d,
    popoverEvents: re,
    calendarRef: h,
    isRange: y,
    isTimeMode: Z,
    isDateTimeMode: x,
    is24hr: pa(e, "is24hr"),
    hideTimeHeader: pa(e, "hideTimeHeader"),
    timeAccuracy: pa(e, "timeAccuracy"),
    isDragging: W,
    inputValue: k,
    inputEvents: E,
    dateParts: J,
    attributes: T,
    rules: ie,
    move: It,
    moveBy: Rr,
    moveToValue: He,
    updateValue: v,
    showPopover: Ee,
    hidePopover: We,
    togglePopover: Ot,
    onDayClick: fe,
    onDayKeydown: he,
    onDayMouseEnter: De,
    onPopoverBeforeShow: $,
    onPopoverAfterShow: K,
    onPopoverBeforeHide: te,
    onPopoverAfterHide: X
  };
  return ln(Lf, P), P;
}
function ti() {
  const e = Wt(Lf);
  if (e)
    return e;
  throw new Error(
    "DatePicker context missing. Please verify this component is nested within a valid context provider."
  );
}
const U2 = [
  { value: 0, label: "12" },
  { value: 1, label: "1" },
  { value: 2, label: "2" },
  { value: 3, label: "3" },
  { value: 4, label: "4" },
  { value: 5, label: "5" },
  { value: 6, label: "6" },
  { value: 7, label: "7" },
  { value: 8, label: "8" },
  { value: 9, label: "9" },
  { value: 10, label: "10" },
  { value: 11, label: "11" }
], z2 = [
  { value: 12, label: "12" },
  { value: 13, label: "1" },
  { value: 14, label: "2" },
  { value: 15, label: "3" },
  { value: 16, label: "4" },
  { value: 17, label: "5" },
  { value: 18, label: "6" },
  { value: 19, label: "7" },
  { value: 20, label: "8" },
  { value: 21, label: "9" },
  { value: 22, label: "10" },
  { value: 23, label: "11" }
];
function W2(e) {
  const t = ti(), {
    locale: r,
    isRange: n,
    isTimeMode: a,
    dateParts: o,
    rules: s,
    is24hr: i,
    hideTimeHeader: l,
    timeAccuracy: c,
    updateValue: u
  } = t;
  function f(A) {
    A = Object.assign(h.value, A);
    let V = null;
    if (n.value) {
      const ue = d.value ? A : o.value[0], re = d.value ? o.value[1] : A;
      V = { start: ue, end: re };
    } else
      V = A;
    u(V, {
      patch: "time",
      targetPriority: d.value ? "start" : "end",
      moveToValue: !0
    });
  }
  const d = D(() => e.position === 0), h = D(
    () => o.value[e.position] || { isValid: !1 }
  ), m = D(() => Zs(h.value)), b = D(() => !!h.value.isValid), _ = D(() => !l.value && b.value), y = D(() => {
    if (!m.value)
      return null;
    let A = r.value.toDate(h.value);
    return h.value.hours === 24 && (A = new Date(A.getTime() - 1)), A;
  }), z = D({
    get() {
      return h.value.hours;
    },
    set(A) {
      f({ hours: A });
    }
  }), Y = D({
    get() {
      return h.value.minutes;
    },
    set(A) {
      f({ minutes: A });
    }
  }), I = D({
    get() {
      return h.value.seconds;
    },
    set(A) {
      f({ seconds: A });
    }
  }), x = D({
    get() {
      return h.value.milliseconds;
    },
    set(A) {
      f({ milliseconds: A });
    }
  }), Z = D({
    get() {
      return h.value.hours < 12;
    },
    set(A) {
      A = String(A).toLowerCase() == "true";
      let V = z.value;
      A && V >= 12 ? V -= 12 : !A && V < 12 && (V += 12), f({ hours: V });
    }
  }), W = D(
    () => cM(h.value, s.value[e.position])
  ), N = D(() => U2.filter(
    (A) => W.value.hours.some((V) => V.value === A.value)
  )), J = D(() => z2.filter(
    (A) => W.value.hours.some((V) => V.value === A.value)
  )), q = D(() => i.value ? W.value.hours : Z.value ? N.value : J.value), ae = D(() => {
    const A = [];
    return Ht(N.value) && A.push({ value: !0, label: "AM" }), Ht(J.value) && A.push({ value: !1, label: "PM" }), A;
  });
  return {
    ...t,
    showHeader: _,
    timeAccuracy: c,
    parts: h,
    isValid: b,
    date: y,
    hours: z,
    minutes: Y,
    seconds: I,
    milliseconds: x,
    options: W,
    hourOptions: q,
    isAM: Z,
    isAMOptions: ae,
    is24hr: i
  };
}
const K2 = ["value"], G2 = ["value", "disabled"], V2 = {
  key: 1,
  class: "vc-base-sizer",
  "aria-hidden": "true"
}, Q2 = {
  inheritAttrs: !1
}, An = /* @__PURE__ */ ze({
  ...Q2,
  __name: "BaseSelect",
  props: {
    options: null,
    modelValue: null,
    alignRight: { type: Boolean },
    alignLeft: { type: Boolean },
    showIcon: { type: Boolean },
    fitContent: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, r = D(() => {
      const n = t.options.find((a) => a.value === t.modelValue);
      return n == null ? void 0 : n.label;
    });
    return (n, a) => (U(), ee("div", {
      class: ke(["vc-base-select", {
        "vc-fit-content": e.fitContent,
        "vc-has-icon": e.showIcon
      }])
    }, [
      Q("select", Er(n.$attrs, {
        value: e.modelValue,
        class: ["vc-focus", {
          "vc-align-right": e.alignRight,
          "vc-align-left": e.alignLeft
        }],
        onChange: a[0] || (a[0] = (o) => n.$emit("update:modelValue", o.target.value))
      }), [
        (U(!0), ee(we, null, ot(e.options, (o) => (U(), ee("option", {
          key: o.value,
          value: o.value,
          disabled: o.disabled
        }, Oe(o.label), 9, G2))), 128))
      ], 16, K2),
      e.showIcon ? (U(), Ge(an, {
        key: 0,
        name: "ChevronDown",
        size: "18"
      })) : Ne("", !0),
      e.fitContent ? (U(), ee("div", V2, Oe(S(r)), 1)) : Ne("", !0)
    ], 2));
  }
}), Z2 = {
  key: 0,
  class: "vc-time-header"
}, q2 = { class: "vc-time-weekday" }, J2 = { class: "vc-time-month" }, X2 = { class: "vc-time-day" }, eO = { class: "vc-time-year" }, tO = { class: "vc-time-select-group" }, rO = /* @__PURE__ */ Q("span", { class: "vc-time-colon" }, ":", -1), nO = /* @__PURE__ */ Q("span", { class: "vc-time-colon" }, ":", -1), aO = /* @__PURE__ */ Q("span", { class: "vc-time-decimal" }, ".", -1), ac = /* @__PURE__ */ ze({
  __name: "TimePicker",
  props: {
    position: null
  },
  setup(e, { expose: t }) {
    const n = W2(e);
    t(n);
    const {
      locale: a,
      isValid: o,
      date: s,
      hours: i,
      minutes: l,
      seconds: c,
      milliseconds: u,
      options: f,
      hourOptions: d,
      isTimeMode: h,
      isAM: m,
      isAMOptions: b,
      is24hr: _,
      showHeader: y,
      timeAccuracy: z
    } = n;
    return (Y, I) => (U(), ee("div", {
      class: ke(["vc-time-picker", [{ "vc-invalid": !S(o), "vc-attached": !S(h) }]])
    }, [
      ce(gt, { name: "time-header" }, {
        default: Le(() => [
          S(y) && S(s) ? (U(), ee("div", Z2, [
            Q("span", q2, Oe(S(a).formatDate(S(s), "WWW")), 1),
            Q("span", J2, Oe(S(a).formatDate(S(s), "MMM")), 1),
            Q("span", X2, Oe(S(a).formatDate(S(s), "D")), 1),
            Q("span", eO, Oe(S(a).formatDate(S(s), "YYYY")), 1)
          ])) : Ne("", !0)
        ]),
        _: 1
      }),
      Q("div", tO, [
        ce(an, {
          name: "Clock",
          size: "17"
        }),
        ce(An, {
          modelValue: S(i),
          "onUpdate:modelValue": I[0] || (I[0] = (x) => Ye(i) ? i.value = x : null),
          modelModifiers: { number: !0 },
          options: S(d),
          class: "vc-time-select-hours",
          "align-right": ""
        }, null, 8, ["modelValue", "options"]),
        S(z) > 1 ? (U(), ee(we, { key: 0 }, [
          rO,
          ce(An, {
            modelValue: S(l),
            "onUpdate:modelValue": I[1] || (I[1] = (x) => Ye(l) ? l.value = x : null),
            modelModifiers: { number: !0 },
            options: S(f).minutes,
            class: "vc-time-select-minutes",
            "align-left": S(z) === 2
          }, null, 8, ["modelValue", "options", "align-left"])
        ], 64)) : Ne("", !0),
        S(z) > 2 ? (U(), ee(we, { key: 1 }, [
          nO,
          ce(An, {
            modelValue: S(c),
            "onUpdate:modelValue": I[2] || (I[2] = (x) => Ye(c) ? c.value = x : null),
            modelModifiers: { number: !0 },
            options: S(f).seconds,
            class: "vc-time-select-seconds",
            "align-left": S(z) === 3
          }, null, 8, ["modelValue", "options", "align-left"])
        ], 64)) : Ne("", !0),
        S(z) > 3 ? (U(), ee(we, { key: 2 }, [
          aO,
          ce(An, {
            modelValue: S(u),
            "onUpdate:modelValue": I[3] || (I[3] = (x) => Ye(u) ? u.value = x : null),
            modelModifiers: { number: !0 },
            options: S(f).milliseconds,
            class: "vc-time-select-milliseconds",
            "align-left": ""
          }, null, 8, ["modelValue", "options"])
        ], 64)) : Ne("", !0),
        S(_) ? Ne("", !0) : (U(), Ge(An, {
          key: 3,
          modelValue: S(m),
          "onUpdate:modelValue": I[4] || (I[4] = (x) => Ye(m) ? m.value = x : null),
          options: S(b)
        }, null, 8, ["modelValue", "options"]))
      ])
    ], 2));
  }
}), Rf = /* @__PURE__ */ ze({
  __name: "DatePickerBase",
  setup(e) {
    const {
      attributes: t,
      calendarRef: r,
      color: n,
      displayMode: a,
      isDateTimeMode: o,
      isTimeMode: s,
      isRange: i,
      onDayClick: l,
      onDayMouseEnter: c,
      onDayKeydown: u
    } = ti(), f = i.value ? [0, 1] : [0];
    return (d, h) => S(s) ? (U(), ee("div", {
      key: 0,
      class: ke(`vc-container vc-bordered vc-${S(n)} vc-${S(a)}`)
    }, [
      (U(!0), ee(we, null, ot(S(f), (m) => (U(), Ge(ac, {
        key: m,
        position: m
      }, null, 8, ["position"]))), 128))
    ], 2)) : (U(), Ge(F2, {
      key: 1,
      attributes: S(t),
      ref_key: "calendarRef",
      ref: r,
      onDayclick: S(l),
      onDaymouseenter: S(c),
      onDaykeydown: S(u)
    }, {
      footer: Le(() => [
        S(o) ? (U(!0), ee(we, { key: 0 }, ot(S(f), (m) => (U(), Ge(ac, {
          key: m,
          position: m
        }, null, 8, ["position"]))), 128)) : Ne("", !0),
        ce(gt, { name: "dp-footer" })
      ]),
      _: 1
    }, 8, ["attributes", "onDayclick", "onDaymouseenter", "onDaykeydown"]));
  }
}), oO = {
  inheritAttrs: !1
}, sO = /* @__PURE__ */ ze({
  ...oO,
  __name: "DatePickerPopover",
  setup(e) {
    const {
      datePickerPopoverId: t,
      color: r,
      displayMode: n,
      popoverRef: a,
      onPopoverBeforeShow: o,
      onPopoverAfterShow: s,
      onPopoverBeforeHide: i,
      onPopoverAfterHide: l
    } = ti();
    return (c, u) => (U(), Ge(ei, {
      id: S(t),
      placement: "bottom-start",
      class: ke(`vc-date-picker-content vc-${S(r)} vc-${S(n)}`),
      ref_key: "popoverRef",
      ref: a,
      onBeforeShow: S(o),
      onAfterShow: S(s),
      onBeforeHide: S(i),
      onAfterHide: S(l)
    }, {
      default: Le(() => [
        ce(Rf, In(Ma(c.$attrs)), null, 16)
      ]),
      _: 1
    }, 8, ["id", "class", "onBeforeShow", "onAfterShow", "onBeforeHide", "onAfterHide"]));
  }
}), iO = /* @__PURE__ */ ze({
  inheritAttrs: !1,
  emits: j2,
  props: B2,
  components: { DatePickerBase: Rf, DatePickerPopover: sO },
  setup(e, t) {
    const r = H2(e, t), n = sn(tf(r, "calendarRef", "popoverRef"));
    return { ...r, slotCtx: n };
  }
});
function lO(e, t, r, n, a, o) {
  const s = St("DatePickerPopover"), i = St("DatePickerBase");
  return e.$slots.default ? (U(), ee(we, { key: 0 }, [
    Kn(e.$slots, "default", In(Ma(e.slotCtx))),
    ce(s, In(Ma(e.$attrs)), null, 16)
  ], 64)) : (U(), Ge(i, In(Er({ key: 1 }, e.$attrs)), null, 16));
}
const cO = /* @__PURE__ */ vr(iO, [["render", lO]]);
function rs(e) {
  "@babel/helpers - typeof";
  return rs = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, rs(e);
}
function uO(e) {
  if (e === null || e === !0 || e === !1)
    return NaN;
  var t = Number(e);
  return isNaN(t) ? t : t < 0 ? Math.ceil(t) : Math.floor(t);
}
function Zn(e, t) {
  if (t.length < e)
    throw new TypeError(e + " argument" + (e > 1 ? "s" : "") + " required, but only " + t.length + " present");
}
function ns(e) {
  Zn(1, arguments);
  var t = Object.prototype.toString.call(e);
  return e instanceof Date || rs(e) === "object" && t === "[object Date]" ? new Date(e.getTime()) : typeof e == "number" || t === "[object Number]" ? new Date(e) : ((typeof e == "string" || t === "[object String]") && typeof console < "u" && (console.warn("Starting with v2.0.0-beta.1 date-fns doesn't accept strings as date arguments. Please use `parseISO` to parse strings. See: https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#string-arguments"), console.warn(new Error().stack)), /* @__PURE__ */ new Date(NaN));
}
function oc(e) {
  var t = new Date(Date.UTC(e.getFullYear(), e.getMonth(), e.getDate(), e.getHours(), e.getMinutes(), e.getSeconds(), e.getMilliseconds()));
  return t.setUTCFullYear(e.getFullYear()), e.getTime() - t.getTime();
}
function sc(e) {
  Zn(1, arguments);
  var t = ns(e);
  return t.setHours(0, 0, 0, 0), t;
}
var fO = 864e5;
function dO(e, t) {
  Zn(2, arguments);
  var r = sc(e), n = sc(t), a = r.getTime() - oc(r), o = n.getTime() - oc(n);
  return Math.round((a - o) / fO);
}
var Ff = 6e4, Bf = 36e5;
function ic(e, t) {
  var r = e.getFullYear() - t.getFullYear() || e.getMonth() - t.getMonth() || e.getDate() - t.getDate() || e.getHours() - t.getHours() || e.getMinutes() - t.getMinutes() || e.getSeconds() - t.getSeconds() || e.getMilliseconds() - t.getMilliseconds();
  return r < 0 ? -1 : r > 0 ? 1 : r;
}
function vO(e, t) {
  Zn(2, arguments);
  var r = ns(e), n = ns(t), a = ic(r, n), o = Math.abs(dO(r, n));
  r.setDate(r.getDate() - a * o);
  var s = +(ic(r, n) === -a), i = a * (o - s);
  return i === 0 ? 0 : i;
}
function ua(e, t) {
  var r;
  Zn(1, arguments);
  var n = uO((r = t == null ? void 0 : t.additionalDigits) !== null && r !== void 0 ? r : 2);
  if (n !== 2 && n !== 1 && n !== 0)
    throw new RangeError("additionalDigits must be 0, 1 or 2");
  if (!(typeof e == "string" || Object.prototype.toString.call(e) === "[object String]"))
    return /* @__PURE__ */ new Date(NaN);
  var a = mO(e), o;
  if (a.date) {
    var s = yO(a.date, n);
    o = bO(s.restDateString, s.year);
  }
  if (!o || isNaN(o.getTime()))
    return /* @__PURE__ */ new Date(NaN);
  var i = o.getTime(), l = 0, c;
  if (a.time && (l = wO(a.time), isNaN(l)))
    return /* @__PURE__ */ new Date(NaN);
  if (a.timezone) {
    if (c = DO(a.timezone), isNaN(c))
      return /* @__PURE__ */ new Date(NaN);
  } else {
    var u = new Date(i + l), f = /* @__PURE__ */ new Date(0);
    return f.setFullYear(u.getUTCFullYear(), u.getUTCMonth(), u.getUTCDate()), f.setHours(u.getUTCHours(), u.getUTCMinutes(), u.getUTCSeconds(), u.getUTCMilliseconds()), f;
  }
  return new Date(i + l + c);
}
var fa = {
  dateTimeDelimiter: /[T ]/,
  timeZoneDelimiter: /[Z ]/i,
  timezone: /([Z+-].*)$/
}, pO = /^-?(?:(\d{3})|(\d{2})(?:-?(\d{2}))?|W(\d{2})(?:-?(\d{1}))?|)$/, hO = /^(\d{2}(?:[.,]\d*)?)(?::?(\d{2}(?:[.,]\d*)?))?(?::?(\d{2}(?:[.,]\d*)?))?$/, gO = /^([+-])(\d{2})(?::?(\d{2}))?$/;
function mO(e) {
  var t = {}, r = e.split(fa.dateTimeDelimiter), n;
  if (r.length > 2)
    return t;
  if (/:/.test(r[0]) ? n = r[0] : (t.date = r[0], n = r[1], fa.timeZoneDelimiter.test(t.date) && (t.date = e.split(fa.timeZoneDelimiter)[0], n = e.substr(t.date.length, e.length))), n) {
    var a = fa.timezone.exec(n);
    a ? (t.time = n.replace(a[1], ""), t.timezone = a[1]) : t.time = n;
  }
  return t;
}
function yO(e, t) {
  var r = new RegExp("^(?:(\\d{4}|[+-]\\d{" + (4 + t) + "})|(\\d{2}|[+-]\\d{" + (2 + t) + "})$)"), n = e.match(r);
  if (!n)
    return {
      year: NaN,
      restDateString: ""
    };
  var a = n[1] ? parseInt(n[1]) : null, o = n[2] ? parseInt(n[2]) : null;
  return {
    year: o === null ? a : o * 100,
    restDateString: e.slice((n[1] || n[2]).length)
  };
}
function bO(e, t) {
  if (t === null)
    return /* @__PURE__ */ new Date(NaN);
  var r = e.match(pO);
  if (!r)
    return /* @__PURE__ */ new Date(NaN);
  var n = !!r[4], a = kn(r[1]), o = kn(r[2]) - 1, s = kn(r[3]), i = kn(r[4]), l = kn(r[5]) - 1;
  if (n)
    return CO(t, i, l) ? _O(t, i, l) : /* @__PURE__ */ new Date(NaN);
  var c = /* @__PURE__ */ new Date(0);
  return !AO(t, o, s) || !kO(t, a) ? /* @__PURE__ */ new Date(NaN) : (c.setUTCFullYear(t, o, Math.max(a, s)), c);
}
function kn(e) {
  return e ? parseInt(e) : 1;
}
function wO(e) {
  var t = e.match(hO);
  if (!t)
    return NaN;
  var r = Oo(t[1]), n = Oo(t[2]), a = Oo(t[3]);
  return MO(r, n, a) ? r * Bf + n * Ff + a * 1e3 : NaN;
}
function Oo(e) {
  return e && parseFloat(e.replace(",", ".")) || 0;
}
function DO(e) {
  if (e === "Z")
    return 0;
  var t = e.match(gO);
  if (!t)
    return 0;
  var r = t[1] === "+" ? -1 : 1, n = parseInt(t[2]), a = t[3] && parseInt(t[3]) || 0;
  return OO(n, a) ? r * (n * Bf + a * Ff) : NaN;
}
function _O(e, t, r) {
  var n = /* @__PURE__ */ new Date(0);
  n.setUTCFullYear(e, 0, 4);
  var a = n.getUTCDay() || 7, o = (t - 1) * 7 + r + 1 - a;
  return n.setUTCDate(n.getUTCDate() + o), n;
}
var xO = [31, null, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function jf(e) {
  return e % 400 === 0 || e % 4 === 0 && e % 100 !== 0;
}
function AO(e, t, r) {
  return t >= 0 && t <= 11 && r >= 1 && r <= (xO[t] || (jf(e) ? 29 : 28));
}
function kO(e, t) {
  return t >= 1 && t <= (jf(e) ? 366 : 365);
}
function CO(e, t, r) {
  return t >= 1 && t <= 53 && r >= 0 && r <= 6;
}
function MO(e, t, r) {
  return e === 24 ? t === 0 && r === 0 : r >= 0 && r < 60 && t >= 0 && t < 60 && e >= 0 && e < 25;
}
function OO(e, t) {
  return t >= 0 && t <= 59;
}
const IO = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQIAAACTCAYAAABlAhcCAAAACXBIWXMAAAsTAAALEwEAmpwYAAABLGlDQ1BQaG90b3Nob3AgSUNDIHByb2ZpbGUAAHjarZCxSsNQFIa/GwdFSlUMTg4XcdAhBce6JW0pBYcaHZKAg7kNQaRpSK5a36AP4CTOzj6Cjg5iQXByEJ9BOok4RAmdRPCbvvMP5xx+MFbtptMyFqGf6MxtO9LzAzn7iMEKFWZYOFR5ane7OwDJIImYRsDkGQHwZNlNp8XfmFdppoEPYL0X5QqEBOIznWoQI8AMj1MN4gows323AeIGqMaF3wLVsPAxUM08PwDxCphx4e+AGXp+AMYcYOpoqAE21Kbcqtfr0u4Nwkjunec66ueyk6gaxT8AVFqNjuW2ndqRUvw3nh/IwiYv311ul1mJOslOf3oXD7/P5Y7rIex+Tt+yLuBSwtJBma3dw/Ib3I2/AGL5TD2MChgLAAAAIGNIUk0AAIcKAACMCgABBbcAAIDmAABSCAABFVgAADavAAAfQIQCtHoAAC88SURBVHja7H1rfNzUte9/8+uX0xaikHcCiRzCs6WReeUJ0QB5kOcYGgIJJTPtKY9Asd32nHvP/WL70723p2Cb8ig9bWfMAVoIicd5QAKBkUMCSYBaobQUSGIFyDshCpye+6la94O2ZiSNNKMZjxMn3su//bM9I21JW3v913+tvfbeICIMlCIkL//rzqsU0Qrntgwk3TtPvI6BJ/9255USgTpFSwg5XSKAYGBKlgGGaAYhAggGKxtYemUKgEIEXbSGEAEEgxcEErDDJd2iRYScLvmGaIKBIf9z6RUpAiVcH2miVYQIIBhMIPD9K1IguEFA/z8v/80ULSNEAMEgkP/x/SskACkC4r6vOkTrCBExgsEAAndcLoMoC6I4iOArmQrqS4hWFSKA4OwCARVADwAl4Gv9/6752Cinvn+94/IEAUtEywoRQHCWyL/ecXkzAVkCJAIQUNrLqu/2y+MgpEDoEq0rpFJhAym1lzF27gLA7ZfLAFIA1CKHmb9Y+/HQ6HVepgDIAsAv1n4yVHTns0sGku4JRnBaQOCyBoB68iBAYSUyG/iXussUImQBSETlsQghQvwiRg36FwAUAK1eAAiyDDYbYAxtUUGAMwGJCCYQ7TwhQgQQnGb5l7rLmonQVMYpLb9Y+4lZ6qCfxy/NgQD/qP3fO0ufJ0SIiBGcXgBQeSxALuM0/d87P6mNAAIJXnfuvF9mPq0V3VjECAQjGCDy8/ilMoBWIopXcHoyQv3NQAHDaBQtL0QAwcAAAAlAQ4CSRnYJfpn5VA/78mdLLpUApIgKsg9bHu36VBNvQIhwDc6w/GzJpQnG0Ory1znli1yF9mjXp7Hw+icpADoD3Az90a49wiUQroFgBGcWACapAEsBkL3vsqwXqwOoC/vyp4snNRChNeArs9h5QoQIIOh/AFCQGw4srfRFAF8HEHts3R7T/0Xj4kkyC0g8cqpiQN1j6/YY4m0IEUBwmuWniydJAFrJO1W4fCrIQYCFgcCiSQ0AmsjtarjBhCH52Lo9Ii4gRADB6ZRGGwAaCKhnfG5ApdrPJcOV2QMCDYsuUQCkAFKc4wOu1da2bm9avBUh/SEiWBgGAosmxQG0gkEO9wIIZXzT0rZ+b7MPACREG3FIt63fmxTd9dwSESwcwNKw6BIZQIpAagldjyoagGTb+r0ev75h4SVx2MFAuSQIbBAgIEQAwekEgeai1jk6KGQAdAHQ2jZ4AcAlBuyEoFmwA4OKAAEhwjU4g65Bw8JLVISnBRuwh+yUEtWYsNcSSLdt2GvUL5yoMLC4S9E5lpC7Xg1AV/uGfZn6hRNlDkIJBwTaN+wTICBcAwEEpwkEwliAAaCFQAYDywYoslvaALS0b9hn1i+YqIKhCf51B4o3swGgpX3jvnT9gokKALV94742oSoCCAQQ9LNwC9wZYOlNrtRt9QsmSgB6wSCFKLIOINm+cZ/Oj02hcCHScrwMDaDk4xt7DaEmAghOpwzKhUnqF0yMg9ADguJbGyQNQk37hpw1bgJCQSANINa+cZ/+yIKJCgG9BMRDlxzhbML5KfjWXrRUBaHnkfk1qlATIYIR9KM8smBiAwNafU9tMNuya67jZAC9IbY8/fjG3iQAPDK/RoF3fYDoFqH418lfvdKbFl1UMALBCKoOAjUpgFp9FjkNUK0bBPhbagpYZhygPAj8ZH6NUmIh0sBi8VLiuNTDt8kJoS5CBCOoJgjMr7H3FfRZ3ccDrO5P5teEsAFkfvVKbx0APDy/RoK9JLlchgmo5NaTT7xqCGYgGIFgBH2Vn8yvSRGQcFlbk4Dax0OoNwH1ARbaJPcCIjZjkINZQ0gpAy9cJfXQPMEMhAgg6JM8fJvcmgMBIhCRSUCMiGcOBmti0O5DjU+80mvyOmXYqcFRlblPeEGg1Kp5E+KiuwoRQFAZCCQANLg0zAQQg72cmBZ0zkPzZAV8nQFXMdz0nAhNFShzxT+8gtSquRMU0WWFCCAoQx6aJ8tEaPUpaIz/nvDEq4YecqoaoMgtzh+r5k2QCZSoSJl9/kdYCY5RQiIg++DcCZLotkIEEESXFLxDeo1PbjJ0AjWhyKKfBJocoMgZ1wHxihS5ULFDSxE/QwJRp+i2QgQQRJBV8yYkCKS6FFl7cpPRtmruhASA3U9uMsxw577ALcg8tWm/6TLkS/qgyJELuYu3fvWB2eNbRdcVIoCgiDw4d4LkdwlAdrSfgCai4rsCUWFi0G6fUqtlK7MfLIqcZvFSgk003D97vCq6rxABBOGS8LkELU9t3m88OGd8AkTa05v3m0XPJlJ8iqw5Xz0wZ7xaSpmtKMpcDpsIl877b71YxAuECCAI1mOq92leOscGImw5HmCVTdd3cillruKDlHIZJCoxhClEyKAEgvtnj1dBkF1WOf30a58Z988eHycCfv3aZ3pJ/fP9/8zrnnPkvipygf8fVqIADaH+x7cIViBEAIFfVvqUpYv/XgJ71aAoonsUOUC5+6LIFIY+lYw+2C5QXHRjIQIIvKK6/jafef2zzH23XiyBKAGiroiuhelW5CB9jarIfR1KDLk/f1kiurGQvso5s2bhfbdeLBORXGDZAZUA/GbL51o0Sg+jGNuvQgyjujER/0pIQoQMakZQuMhIN1feWUTQylCs3e5qfnzLxWoJi1xWiUAmTAI0AmKukiSgLYQ1SD+KXaSIrixEAIGtFIpPSXSXu6CXYbG1MOWNqMhllYAKJRBUELJ8ToP5uze/SINwqohrsVJ0ZSECCGwlHeJTYJN/rhDRqaj1/PbNL3RulR1lVVxKr0UaLqxSvMAGMcom1XEKgSYXLHyWf9ZEUh0nie4sZNDHCMi3COnv3vxC+9HNFynkjRdErSwDvogJAZNdn5s+5c8gUtSe+hJzkGDvu6iWOKYBQPO52EnvvWmszJmdDGACvMO4OoBTsGeT6s9uPWgKtR7EQBCod5TLMDTLPL0LudWMKAcwv8t+of8wNs751wDQTuQBApODQzf/3nFNJrg6ciWiFmdDAICmxKxxmXT3Af0cUf447GHfUu3mtE0TEfCDG8fqAGkA2v/zrUOGUPHBxggoqh0uLb/PfpFJquNMbmmVpDpOSmkHuKsBHTb70HxMQwdQl9IO+Duf5vyRVMcpsP35BFxp0JUMJITsr9C58qaxtR1nqVX8wY1jJIA1AFhJ5Ff+yKxK4aXhnpljNAAdz207lBaqPnhiBAUBPiKSw6L1ESQdYpEdxd7PwcEBgyAQ8EhKO6CntAONKe3AUCIkLSLDojJXNnCeJzj+IBOQvfemsWdVvOCemWOke2aOaSZCLxE1ud9bvkRdAMY7U5OA1IqZY3pXzBiTEOo+CIAggp9dLsNod3W4Ja7Pu/lnOgBYRO0WUaYUCBSgTPeBdEf3wRoQWkAwq5h8pMAGA/ksAYFm2AvFNjnvqaIRmPxMUx9Akm0QQKl7bhzTs3zGaFWo/TnNCAotBREM/r9SNh3oPmAQKM3tcNz1ecaZ9MM/yoDQVel9d2w92MxzBfQqtoNChJ4f3DhGGajva8WMMeqKGWN6+WQwyTdtPEiZS6R0F/wYZMcKWpxiWWQCaFo+XYDBuRsjAOluCr9y1ljZ5UdPqLDSFuL+/L03jU08u/VgmlusjBPA6ug+aPrciLLl2a0HdQC19940ttkJeoXdUBkxEglA9p6ZYxoHko+8fMZoCfa28/GKAzlU9KsMA1peePuwLtR7MLoGhFM+ei0TwayUEXBrbbiU3J200wVgSLUf4dmtB5uJKEZERrDlQ7m+ssR95NSKmWPOeNxg+fTRcRB6QYj3w9wMk4C6P7x9uE6AwGB2DVAwxi9zSwsASh8CaC0cUNQf3DhG5gqb9s1rqJr851uHNAC1CEkpjuInB9DrBBFll88YfUZchbunj5bunj66k4DOUrtCFTKdyOnbJhEtuWvaqOZl00Yllk0bJej/oGQEPh/bGX4igmYrB1XUMZ7detAgonZukZtc9Rv99SDPbTtkPrftUCOAGAh6H/xk9yrKCgjZ5dNHN5zOl3LXtFEqEfUQUbyf5mY4Reb7VzTBXrg2u2zaKFo2dVTPsqmjWpdNHRUX6j4YGAGRblkEpxDRLOdzrsRL+qCYzQToBCRWzLRZAQHt/U23n992SHt++6FaAiWBAOApl17b1rj17umjs3dPHy2fBhBohr1BrBxRmcseFSg+BZxAIIVADQTqvHPqyJN3Th2ZunPqSAEKPjmn9j68Z+aYXqfTEWA+v+3Q0BUzxyiw9yg0n992aGilda+YMUYhUA+A9AvbDyfPEMVO8FiFWiZIBn1sAmj54ztH2qp9n8umjpLB0Al32nf1kqb6YCw8/xqwl65Lr9551DxDxksAQX8AwYqZYzoBHoiypfb57Yf0FTNsgCBQ8oXth9MVB7tmjG4G0ARC7IW3D2tnqp3unj5aJnu3plnw5kiY8K+6nJdZXDEln15qABpffOdIVQJs3NqmGJh0GpS5GmICaFy982haAME5AgTLZ4xuAOBe87/lhe2Hm3MKDGgvbD8c66MS9gDAH94+XHs2UsBl00apsGMdflZR9+KOI5k+gkArIuwJOQDcyMAYEwHJNbuO6YMRCM61zMKMz1dewjlmmvuY6t19TyapIyL5rmmjGs7GBnrxnSMagcyAgKJSaZ1Lp4xUlk4Z2UOEhiptCF1SgcotlquEhBQUAD13XD+iWcQIznJG4LLYiqvT1P7xnSP63dNHp4goAUD74ztH+sQK7po2SiWgE0Dti+8cMcrynb2z6WZxX3U/p9E6/9/gxymwR0OMl3YcrZqlWjplZDaAESQrocdLp4xMcBYm9bc1rKinUkVfZQBKrn33eL/GDoRr0I9AwC212z1I//GdI8m7po2SYOe0SwTUvfhO32jwsmmjEiDUv7jjSEkXgfvNTUBZiU0a7OnMTmdcwvdY6AKQ6UuAa+mUAgpvrN55tKacOr5/wwiJt3NiACpyRRX6VEEHEOt8r//AQABBPwLBMlvhT3qCQYSaF3ccMZfZw1lNfIHS2hd3HOnTS75z6sgUAPOlHUcbSxyTCOh0GmO5dQsM32tQYWcuKvxvA/l1DmQA9byjVgQKS6eMlAH0Ou+eMVa7emd0xnHHDSMU2GP1Sl90r/Ke16eFXsq5ig5CLPN+/4CBAIJ+BII7p46UGJjHUhGo5aUdR5v5947r0FZMgctQqhSA7iBavXTKyGbOBHKWF/YEmLKUd+mUkSrsRTri/H21MMZMmyWQytlD18u7jmUiKLEEe2zfUeLkml3HIrsEt18/ogFAEyscfegPq9xXRe4zneDuWqzr/ROmAIKzBAg4BVe4YmTdrIAINat3HjXvnDpSAZAle/Wi2OqdR7U+AoEEO17Q6Laq/HM3M2lbvbPvwPP9G0YoZDMCFUAH7LkQDlDYoGCv4KyvefeY5lJgCUCc2cAkc5cjuebd0uBhnz9cslkAi58uRS6qr1RpfRWdqHW9fyImgOAsAAKueL0A6lbvPKoFBMTSq3ceTboCXCluoWv7mlCydMpIiYg6AdS9vOuYyRVWdYFR28u7jjVWs63usBU7AaCebOBrWfvuMeOO60eofK+DWVzh5YDYQxeA9Np3j0V67rrrhsd5e0lnwipXQZGrAVxt6/50olEAwcAHgmYATat3HmX8fwV2RqFbcgzACZgRUeblXcfq+qyYTvCM0Ljm3WPmHV4gGLpm1zGzv9rt9utHJABayVlOBwCt873juk+ZJQBK53vHIzOg+LXDJTCkELZA69mlyNFAi4red2xDz5eaAIIBCgQ8gt0LQH9517GY6/OUN1ZgR4Idpbwj/33jml3H2qphpcmOpDuW4yQArH33GDsd7Vd33XCZK+1kHxNwgpKZqFHwJdcOS/BYi9Sfylyk++ncfTERnC05xBXnUMBnNRYfZaC+3qsBoHaj/qUpgGAAAsEdN4xwqH7Lml3Hmn1WujfXme1HTa9591jSpbwp2LPWYmtdPnXl1nm4BHv58Ubkh9di5VjiMylLrh0m87ZUT5NVNrm7spv/Ntb96YRRSUULay9UOSjM4vcv9cN9t2zUv2wWQDAQgeD6EVnuFxco8+3Xj4jDDua5X0Fy7bvH0y7lTQGIEyHmp9R9sM4NvGNnCTAy7x0f8CnJi68Z1gzvKEdV6bXLKmcYWDcAbX3PCb2/nmeBcqHCGdJKRFhKnqInLdS8svukIYBgAAFB3XXDJcac6DwbGhQAq7tueNBYfq1b6fkxcQJqMlVKIolfO7yB/9kKIJ15/3hyIALAotphKoAUY5D7kV5nwPMeNvRUh1qXI/OVoQoI9RwYpMigFizpV3efTAogGFhAkLP4ne8dZ2FgwS2z4nrLJoBY5v08GMSvG94Awkr+edU665JrhyU4GGS63j8xYMBgYe2FMr+veD/4+OBxiQ4A6Y36l8ZAeObbJg+VYGdV1ocBQkSdqNn0gWkIIBggQBC/dngrGBpA0DLvH48VOU6GPYoguaybCTtZRHcpbZx3krpqJpEsvmaYwn1vAKir1A+uEmWWADQwZrsB1Y28EwBoDKx9o/5lZqC6QfO+J5UEhBLMoG3zB2bjuQIEZ/3sQwIpzjJdRXnp+8cNAsXcM+9gL6Od5UoKAOh6/0QGQJIIrYuvGSZV6z7X/emEvu5PJ2qJ0GURZRfWXthwhkAgAb6PQPjCp8U3VylS0iDEXtFPxgYyCADApg9Mc9MHZjMBNQSkK9grIYFzSM56RrD4mmG9jEEmgr7uTydqIxyfcyVcYhIhub7nRMZ3rLTuT9VPLV1Ya1tkIsyCHYXW+t1Hnjw0zt0AuXywLUn/27nf3Ke2mvs9Seb3p3Ar7d/wVA04zYR7vUo7qxJ8TwPztT+f0qNce87VQ1TO2CK3DxHqXv/wVMWAJ1yD6gIBuaxupAoW1Q5LECgV8FXjhp4v206zhY4DkDfq/XPd2yYPVYHAhUj60lFN2KnNHZs+MPU+KL2C/MpJSgFFr17QUgOgkw0S2usfnjJDwEDiC9RGZWvp1z88lRRAMACAYGHthe4HqNnQEy0otbD2QgV25p/k85MzAJLVSho5gz5wxQAQZvn55iHdmz4wy7aCc64eIsEOSjpj/HI1n7fMbqwD0Ajo2PJhIWOY/d0hcQpLqfZeyNzyl6+GCiAYYEBAhORG/ct0GdZY4W6C7LM2BgjJV3af1M42AJj7PUllIQBQwZvWwYf8Nldg+edcPURGfhxf6YMye+l/sKiRn9V7IQN8ZGPLX77KGZFbv3OBAtdU6yL1xd74y1eaAIIzDAS3TR7acx5jTifLbNS/LGvewHxlqARCZ4jipAE09tX3PS0AcLWkgoUwAIpMrw3kJyVpr/35VNnPPfu7QyTYORuRlN8HOgbsDEPdUf4wGh8mt37nAnecYQL/rUac/JQB0P7GX23FvuWqCyR4p2wHNWnLm3/9qlkAwRkGgvmTh3bCNQ5OwNBKFPe2yUObEZBVR0QmgJZNH5htAxEA5lw9xFG6SlwA06f4RqX3cet3h8QBrGTedxF+XSINjO0GoG358FS/M69brrpARX5Wplr8/sggQkv2o6/TN191gQRQbn2LAHXRsh99HRNAcOYZQQO8S5M1vrr7ZEVKy/3qwMgx8UVFNn9gps90O3GrG+d5AHIZvrKj+E7QTO/Lfdz6nQsk2IG1KCm8ugM6Wyqk0tWSm686X4KdUr4ERZKp+DtPah99ralXnh+40hQAU/vo66ECCM4wEMyzo8+9bnq76QOzptJ7mGsnmhRGjvPNZBCo5bU/n0qfAQCQYSfAJBAtTdYkQGNVUnyPdWVY6VEMClX+DgCZN/76lYEBKOqV58suVyYMzDQiSjLGcpOxfHpT0/23/zIEEJxBIODK61+EpGXzB2ZzX+5lztVDFM401CLWtZ0I6dc/PNWvnfzW71wQB2MrC6xXyPr8DtWvpuW9+aoLFGYrS9ytMBTcLmkAHW/+9SsdZ5HMuuLbCaCQZbmkDfnVpd0S6/7bf2kCCM40EFwtqQTK+j6ujZpMUgIQ4kQlE3EyxKPrWz4sP8AWaHW/c4HMQixVwBvLcOXPvPGXr8xqvY/YlecrjAUof3CX0QB0ZD/6Oo2zXGZd8e0EzyeQ/S1OgMHy2+rl3NG3Pv57mwCCMwwEXGGzedqWs0yxatHh2d8d4uy0K5ewyhkAXVSBUvIodRwo7rsWKP9fq6P86pXnSwBUll//sBQAmfw+WrSPvjZwjsmNl3+rGUFzEQobouWtT/7eLIBgAAAB9599k4psMNhSJTDgNF2FvU5gPCzC5KPpGoBuArQ3QxT25qvOjwPMUX6pSIUmeDrvm3/tu+Jx/1iFvaJREOUtCkLaOWD9S8nMy74lo8QMTSJq2/7pfzcKIBgAQJDzpQvnEYCAxjf+8lVbNe/1lqsukOGi7kWGopw/DNtv/ro5ZlveOOyhrADlry7tnnXFtyWu5DJXegWAwhiTynj/Onjgr5LA2NkuMy79ZgLhOzpp2z/975gAggECBNy3ToAQNI/AIDv5o+pW7OarzleJcmP5so8N7IadzirBu+x4KTG44qWJSI5wvOSy6O71/NTyOqeHfWjc/dC2fjz4lN8v0yd9U0Hwxi7a23sEEAwoIODW2tmbUCoI9lButlwm2w9+rXrl+Yr20de6euX5DtUuun6er/0dn7uDA4Gzoo5cgSKX9FsCPs0NNW79+O8ahBTItEnflDgYxF2Np72zVwDBgAMCAIjZ/m/gIpzktbqO1dYBGOUGvWZd8W3VZY2d1YOVMqpwlL+LCDpAcYCFpOdSmSpekurrzrO/JRS/LJl6yTebkc9E1XYIIBiYQOCy0HGUmIdP4ePxZsgpSjG/PoJV5m4D69j68X/pN17+LdVl/cvoSSW/Ml3PsZsDn7HtE6H01ZApE7+Z4MZG27lPAMGABgKX5U4gYk4+Vbg9DxX39zVw2v3Wx38PZB03Xv4tCeRhAmoZFt+t3Pq2T/5uClXtf7lh4j8pANRd+/5fmwCCswAIHLnp8m/LtuWlAt+9Stt2O1a426Hfb33yd0OojBABBAMICAKssOLx6+3lw9x67nYDHCV3W/r9DuUWlliIAIKzFAiECBFAcA6sYixEiBABBEKECBFAIESIECFChAjpsxCRYARChAgRroEQIUIEEAgRIkQAgRAhQgQQCBEiRACBECFCBBAIESLEkW9EPfDh2+Q4GFvC8ltYAwCc2QF8VxgdfGXdX73Sa4rmFeKXf739MhVgaskDC6edaL9Y87F2LrXFv915pTPZQPvfL30UG9BA8NA8uZmvbS+DCrfNdP0vgzEZQBxErQ/fJmcAtDzxqmGI7i8k118IKkBNAFB0jhkFooJ2bjXGWeAarJo7QV01b0IvgZosItkigkUEIoQXi+wCSAQkiNDz0Dy5WXR/IXkgyBsTIsAq1p9yhQbUTL1qtoU1QJ4tkBE8MGd8AwGtQYjlvEZWjMrlz5MANK2aN2EWgLqnNu0X7oJgBHCYJWO5PR+Kewk2ddDORSAYKMSgAAjunz0+RYRE4HpdzKvrLIjmBPM9FUD2wTnjY0+/9pkAg0HOCJyOQ4Tux7r2NA/etgiNh5xZILjv1osTIEqQR6+ZX9nTsJfhMjzxAWezDiIphDEosBcRTQp1GOyMYOAowIAIEtAAAoIf33KxTIRW/zuyiOy/GdIAGn+z5fMwi56+f/b4RgANRFRPgMTcDIGgA2gUqjDYuz4FuZCDmxEMJNfAIkqxsIU8GUv+x5bP06Uqe+b1z0wAzffdenEGhJQFKIz48t0MsSIg4mYlEvh2YL5dZ3UGdD+z5fMMd2EkBKz9/8zrn2kB7o4a4N3ov7bvFw/MGe9s/Km4nlkHUdfTr30W6Js+OHeCc4/ue9ABdD21eX9Rf3bVvAkKXG3N7Lsyntxkj7A8NE+WASQYw2S+QxKYvV5iN4BMX0ZifjK/RkZ+uzU3ezPIXvI886tXekvW/8iCiarvI/Pxjfv0+gUTJQANvH6nTVraN+4zHdeAVYEONCy8xN2GetuGvZFdzsZFl8jIL29vtK7fG7k9GxdPkgHEGd/DwkWYTfD2e7Rrj15OjCBIfh6/1HlH/v7V8cvMp3rU+/2XustUePu2CT7E/++dn5gevfhhbJwMsF4EMTaG5O/e/CJd7ov655svkgBkARiMseR/vFEaBH58y8XNAOodQMrFIbyBSANAkn+W9YcwntnyOQsAgqAWj/FGaYVviXNfBRkCks84oDF7vAKGFPODkMeFIg1A8unXPgvsYKvmTsjt3Oy6WAsIabDCDTdZodKkCdRYTvD14dtkJehZ/TEdZre7BqKWJ141QgHtkfk15DtRI0IjA7JgjoLmVL6mfeM+AwDqF0xsRn5jkJb2jfuaKwSCrOtZYm0b9mqRz110iece2tbvbY5wjsqAplwORHEcMwC0t67b01bsoJ8tmZTLI3i0a0+Mfxa33xOTi5yaAZB8tOvTou//5/FLU7D358y9a1fejwmi5C8zn2aIyGYERKj37QGf63Cp7IF0JS/qt29+YQKojXLsj2zQ6CQi1c9GCJ6ABThLyJJFaf9ip1Qe8q70NJKvHpdbE4e992Dt/bPHJwhIgQKuRZ7RFJWAnvtnj69xACT0fvJ/TgbQAzApjE67njZBQPzBuRNiT2/eX9I6rJo3IUHB+0Hm+Snz3I7KAPWh2+SWJ181ApXEyp3HnA8kMJYFIOWfyWaDj7sYRrWGyvpUD5UFOBIH0ARF8OtZPmbW2rDokpUAkm3r9+rBbVjANlIW2X2SoWiwPg6C/NPFk2KPrdtjhoBMK5Gvf7sCtZxNdf48fmkbgMbzAMCySA3JEzgtPj0RZYmgho4p83Z3xl0te/gpYbn/LzIea1lkF2+9iaBrORezvHkRyn23XJwiohS5ruUu4L9d48ISiDrDOkBAiVsEKXdNp7iu4X5WEElElH1gznilWNs+OHdCMxFSVtB9u3+o8FpE1LRq3oRUGH64c0cAKEQkBVynww8gudJHIHA/R8XnFgGU+gUTJQJlCZTIv2cYIDSCUNO2fi9zCgg1ICSJoLn6kgJClrsxRe+jYdElKSJK8IY1yK5r6GPr9rDH1u1hBAwlQgtZMLlOKEQI7F8/XTxJJkKDq30aH+36lD3a9SkjoloiyriuLeViBAQoeaDLNUz62a0Hzf4GgaQ6rpUIigOxFILgwaOSLBLIk6v3hh3HAurxGjYkWBE+SF5q7fjC6n23XCz/5o3PjajWzMdGEJzL4UH1VBjzemD2+DgRNRXU7fmAaSi+hVviwbkTup/evD9d8AwsOPBFXrcmHRogI5rw0DxZLdVHeFMY7tiIRVS0jarBJgiUAjHF1Uca2zbuDaT7bRv2GrBH1NL1CyeqyG/CKwHorF8wsdaJkwQ0lOr6KA2gsW2D19K32pa/uWHRJRkQepzzGhZdorat97pFFlE8/2pYo9tF4fGLusbFkxIA6lvX7Un+EsB598wco+YsptcC7e5vEFh501jZImoIYSMmEdq4Lx8jQsyy0MY/92ScUQRGUHhs7jo6R/IYEerciO5hI15rZhBRkohivKSDrDb/Wwm1piFshAhpIqpz1Z8k+5pBz6zcd+vFzUFBV4so5b8GZx8Zi1D79Gufsac37489vXn/ULKohixqCWQjFrXy4KzXmuWOg789a57atJ+BEHtyk2EGWkH7J8EtbmgBkCVC1k9zPWykTDfBYSNOCQmqJogQdzG+uvaN+9qi1N++YZ8Guz+Z/L1qUZgJgTJtG/YmiwU+29bv1UFoc3XMlQEIJrl0JPDarev2pFvX7ckZkG94lYe5kxz0/gYCApq8o0m5f3QGxDoKGYm2ctbYdhA6eV4CSgTVPIrnjY3lNiON/V474L5OJqmOyweiCtmIDrDY77JfuM/RfhS7aL8rAOW+KYUHdwr960I2YgJI/vbNLzIBj5H+8S0Xp0LiGisBNPsaNwEGKQAcG3+z5fOCDv3r1z8zADTfP3u8lgvCejNEG9zXsCgkPsLQ6ARJg0ZPcvdTPAGtWHzE31fKHoZzshuLBf0soibXV42/etXIlHON9o379Efm18QASO2v9IYCAdyjDsSS0e6f2vn7QNDImY/3KkBpXT7P7ad6LJrV/4OclkXxADZiEqGuI8Qt6eg+aBBQ52UGjrWjkj5hPl5AIEJdygsCTkdp99Rr5QsRGn/vBQGn46Q9/q9TAtoxxEqDgMYQEAAA/McbnyctIi0gNiL/6OaLFN/9rAyIjWhBIOCWZ17/TMsxA6/FWlnUmnGm9OuQ4daQ+IhhWaRZFmnkL+QtFpHXvfKxkfIMkDc2EhxcJdlpsydeNdoq6d+Pv9KrPx4CAnAYSX6+RfvjftchHGQMF4sIYpy6q3+1PrKgRilVp4cRUGWB1Ypk+YzRskUksUI20v789oNGsXOf3XrQuGfmmLQLFYsaFosCjiFkOrYeCLxOuvtA5t6bxgYNJxrp7oOBLzalHTASs8aZRXztUj6q/vsIIzQ8gNsT8J5UB/l/GLtIIoKSpxo5GyH96OaLsigRJ7F4AMk/WvPPN18k//bNL4wgK8xybKmsZ+/4zZbPKxo+tKhCOsBBpFinIb7/JW+1jn5jxBaBsZxHWBbjsOy5F2qQoj6+cV/mJ/NrdFfsJ/uT+TUtv3qlNxTQvmERmSG0WkE/TvQg8iQLuYdLMtE6AnUBaMj3dVay8/n6zO7SHZb59UEvcU86Imy7HsRcGFhXlOf+ffYLPamOM5BPiHHTd+feFQp2a5QwPswQNvPXAyQy7DHy3DP4gqy7I7z3ao00Vc5ES4AIWZQDUdafOgDK3cJTm0oPAxeAGSvaPknu4jkBy9aHb5NXAmgMyg8576UdR3WHVvvKrH6ND1Dw0NgLbx+O1CAvbD+sUYBbExocKixmic5i+IfCLIt2l/NMYbQ1KFDop74lgMTwugd5K+av3+XSoFiQNcil8QdZLYsk/zUs31TiSIG6Kky/LQiyVtD3EHIPfGgOREBYUliVjGFFrk0eRMLb8IlXDZ0Itb7gt0KE7EPz5CzPXs0DAW8YPaBzxL9/wwi53+IDhR25gqBPwbh3yQb3RLeL120EKUgZ/m/oPbnjIo6yWWXEZIJiI+57C8qvcMdG/KXYWgBuIHEHpsKApJx770sYyn/tShTQCgVqOi1rIFiuEZr+AJEnNxnGk5uMGME16mT/qETUs2ruhNz7/AbvOJr9kgu4RiuAukof9I4bRkgAsGbXMbMYRXRHOZdOGamu3nm0JB27c+pINU9PWckG9x/CIrwkd0pmWb6n6wJUxDXwujU0uYwO5An+cPrfHdy2nmNaylpjwv0c5HXborZ9NSl9IL1H+bMWchPpwtvXdr0Ygzsu0i+s2P5TqwREoj77U5v2pwGkH5w7oQEWNQGQwJgEouyDc8bXAjC+kYuSAw0o7BDx+HXDE5n3jqfLvdHbrx8uO5lPt18/PLb23eNmgcUNfpFLojQMEZYEAUkYjfIfQhEQN+cbs+gdzHOBECApGEGz7zCOCLMzl88YrYYEWU1/27LCa2ae23ZIr04njtb2UeIjFSpRtxOPofLPHeKa+qQHuAY2ENj3qsJO8ukX14D14eRyvaKnN+9ve2D2+DQBWdj5LRLsIe/keQDQ+d5xIygphlPL1JJrhzWUc4/xa4erFqGHiBS7IBu/brgnmv7yrmNGIf0GLKJE3XXDlaJM4/oRsmVRwoqYUBSawFOiwwal35ZD2ckKGz4MTOeV75o2qiHC+28Nio24E0ee23bIIF8cgZematLaoEStct2avrqW3DVSytQhxdX2ZsCzdblcqib0k5TjUgUxokriI3zGbcwdAsjFCOyHR8s/LDLdY+a5QmhdVDssu7D2wqIR8cXXDJMXXzMsRaCsk3fuZNcRUXbJtcMkb4Mj4/epLYJEQCp+bTAY1F03XLGIOgkkFYJI8U5bjr9PnoBZdPDw+OYIzoMv4pu3Lps6KhFU97Kpo6RlU0eleFv6QcTwB1mJ0OH3hYkQv3v66FSxZ7h7+mhl+fTRvcunj04tnz5aLu6je/pIJJ/fHxvpg0HUKBeHybPDUnLvTWMlyyLFaf+UdiCIfaad5wIgJ2aNa6jkHpPqOCWpjlP6JVhYYXwEsJcLIILGKYWUixEAwPqeE8YC5cJGAqWCwqgAVMagLlAu1Dl13w+bVinMnna6xCJSmDs70UurFRCa3PSXQO1kIcFYwdi7AiC75NphaSJ0uYbAllhECQYmFS7zRKXpaPHh4/AYRokstCD/Nz98x8ql1amlU0YugT1+7VgrhUD1Nl11uxS5ulsCnrkNhHpnSrDrSoll00bJILS/uONIzudfNm2UyoCVxFeoYowlACTumjYqDaDlj+8cMfwWibnmhzCK3oHhiY1UJs9uPaj94MYxJqe36j0zx6jPbTsUxdduIj5DkkCBblJKO2CuvGlsC4Amfrut9940Vnt268HIblVi1jiFCFnGICVmjWsB0Jbu9iavWX0cAi3Wej+MXST/Phse2/C6l75VjDfqX6b9GXL+rDx7jJoaCNTK88FbidDEhyaKDUNpBPJ02K73TxgWUcs/LMI/cpYiZ2Uky0IDAVmL7GLPqILkr7/kXAOf9XWhfSTrXixLMGzUIH+tYowgtMSJqJPIzrUH0EoEOWS0QHtxx5ECH/bFd46YBGoMqV8lUOeyqaPIKeD5/O77tuyZlwlC4Sy3kHkVkTqw263pm3vCLbd9z53LZ4wuylhXzBzTYFnU4OqT7WHHdmw92EyA7mLfPT+4cWwkZnDvTWPjFnFWbBVmZVaLEYS1eVIdlyCinjA28sPYRQlHX53Rs4LFS1/dfTI573tSLm8+bDagbVlZ0YCRC3HSG/WTgXnUG3q+bFugXDgZ/vneBdcqYvMJRSPYFjfPrCzE9c8HYOVZuwjHUZG4N4vARnigK3RU56UdR9NLp4ychdB1F4q8t3ymkAl74lcoY6p01KCvYUMCtRAhwYgnzTBkl08fnSagiwHaC28fNpdPHy0BiINhpbPeBX9K7blth9Il3JgYB2JHoVrvmTmmnjMw7blth3IW956ZYyQAccaw0t67IdeGJoC6ju7CVHarj3kUIUwk7qw9wRh6OBtJp7sPGIlZ4yTG0ODMSOVVtBcwAkc2fWA2W0R1FpFZbMw5zPd2B2IsorpXdp8sOplio/5lMihXn4qPg2v+e7JKzD4sKyfAKswJKJ1HEDxOH7HujD3PInKCj24RYi8HDM26ZfXOo0mLqLFY2wbmBNixEZ0INS/tOGpW+qyl4iN9kRe2HzYBxHL91CJYNuh1EnDy7umjiYCTBKSIoLqCrDoRlRwWf27bIZOIYt6+RrK9LgV6V8wYQytm2sW5jkVQXX1WtyyKhbkUfclXCGtzAmlOXhDvL00E6l05aywR6KRF1OTSYS2l2WntoRucvPbnUxki1BChxT3Bx4rQSfmLabGIajZ9YGaiPNiru08myQYfI1QZ7GsZfLpwS9A9lQr8RU8O8iX8RAUPq3QALUSxd1tEtf5JRQFujWkRWixCbO27xUHAkTW7jrXxBSm0wrYtTIQigklAy+qdR2tX7zxqlurElYwaVBot98sf3j6s836acY/UBCdOEYiojYhiL7x9OFLbPb/9sPnC9sMxPlXdKBitCV5AxrCIks9tO1RbbLi2nCBrVBDp6D5oEhAjoC2/oE+gS5mxXGBYdMuz1z88ZcKeetp8y3cuiHOK5Cx6qbgYpAHAIIIOxrq3fHgqU8lL5aCRmXP1kDgCFm5kYN2b/2wDy9zvSRKAWBS6T25qSwgdP/Y1dGMu0JZva6MEeDR6Ap8UfI4VkPHDwLC+54QBILb4mmEK8guMOhTeYMxevLTrvRNmuW279t3jOoBY/LrhMq97MgDZlTtiwp4roK9973imtEWy29TX/kaEDpxGPk/EQBXkxR1HTAB1d04ZKYPxdiNPANpgYN0EZPix5bOPtw+nAaTvmjZKARAnu/0k1+I1JmNsN4DMHyKmyRMoBl8OSBnBwkY4K4UXBlJNAI33zBzTDv9CtfZ8ma7/fMsbWB30K8ufCZmvDM0CUH1xh5aN+pfNonWEnG7JLV4q5HQ3fPFgnRAhp1sEEJwByQ0pCj4mRADBIAaCChKchAgRQHAO+mSFroJAAyECCAaV/MMzDTZoIXUhQgQQDAJGYKeu+gDAEC0j5EwJIxKWSIiQwS7/fwCWWFPGtSp+HgAAAABJRU5ErkJggg==", $O = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: }.flex{display:flex!important}.h-6{height:1.5rem!important}.h-2{height:.5rem!important}.h-4{height:1rem!important}.h-5{height:1.25rem!important}.w-full{width:100%!important}.w-2{width:.5rem!important}.w-4{width:1rem!important}.w-5{width:1.25rem!important}.w-fit{width:-moz-fit-content!important;width:fit-content!important}.cursor-pointer{cursor:pointer!important}.appearance-none{-webkit-appearance:none!important;-moz-appearance:none!important;appearance:none!important}.flex-col{flex-direction:column!important}.flex-wrap{flex-wrap:wrap!important}.items-end{align-items:flex-end!important}.items-center{align-items:center!important}.justify-center{justify-content:center!important}.justify-between{justify-content:space-between!important}.gap-1{gap:.25rem!important}.gap-2{gap:.5rem!important}.gap-4{gap:1rem!important}.break-words{overflow-wrap:break-word!important}.rounded-full{border-radius:9999px!important}.rounded-lg{border-radius:.5rem!important}.border{border-width:1px!important}.border-solid{border-style:solid!important}.border-none{border-style:none!important}.bg-booked{--tw-bg-opacity: 1 !important;background-color:rgb(150 3 3 / var(--tw-bg-opacity))!important}.bg-primary-blue\\/90{background-color:#0987c5e6!important}.bg-secondary-braun{--tw-bg-opacity: 1 !important;background-color:rgb(216 189 0 / var(--tw-bg-opacity))!important}.bg-white{--tw-bg-opacity: 1 !important;background-color:rgb(255 255 255 / var(--tw-bg-opacity))!important}.object-contain{-o-object-fit:contain!important;object-fit:contain!important}.p-2{padding:.5rem!important}.p-4{padding:1rem!important}.px-2{padding-left:.5rem!important;padding-right:.5rem!important}.text-center{text-align:center!important}.text-sm{font-size:.875rem!important;line-height:1.25rem!important}.text-xs{font-size:.75rem!important;line-height:1rem!important}.font-medium{font-weight:500!important}.font-normal{font-weight:400!important}.font-semibold{font-weight:600!important}.tabular-nums{--tw-numeric-spacing: tabular-nums !important;font-variant-numeric:var(--tw-ordinal) var(--tw-slashed-zero) var(--tw-numeric-figure) var(--tw-numeric-spacing) var(--tw-numeric-fraction)!important}.text-gray-700{--tw-text-opacity: 1 !important;color:rgb(55 65 81 / var(--tw-text-opacity))!important}.text-primary-braun{--tw-text-opacity: 1 !important;color:rgb(107 63 18 / var(--tw-text-opacity))!important}.text-red-500{--tw-text-opacity: 1 !important;color:rgb(239 68 68 / var(--tw-text-opacity))!important}.text-white{--tw-text-opacity: 1 !important;color:rgb(255 255 255 / var(--tw-text-opacity))!important}.no-underline{text-decoration-line:none!important}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1) !important;--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color) !important;box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)!important}.duration-300{transition-duration:.3s!important}.hover\\:bg-primary-blue:hover{--tw-bg-opacity: 1 !important;background-color:rgb(9 135 197 / var(--tw-bg-opacity))!important}.hover\\:bg-secondary-blue\\/40:hover{background-color:#75bce166!important}@media not all and (min-width: 768px){.max-md\\:flex-wrap{flex-wrap:wrap!important}}@media not all and (min-width: 640px){.max-sm\\:flex-wrap{flex-wrap:wrap!important}}.vc-popover-content-wrapper{--popover-horizontal-content-offset: 8px;--popover-vertical-content-offset: 10px;--popover-caret-horizontal-offset: 18px;--popover-caret-vertical-offset: 8px;position:absolute;display:block;outline:none;z-index:10}.vc-popover-content-wrapper:not(.is-interactive){pointer-events:none}.vc-popover-content{position:relative;color:var(--vc-popover-content-color);font-weight:var(--vc-font-medium);background-color:var(--vc-popover-content-bg);border:1px solid;border-color:var(--vc-popover-content-border);border-radius:var(--vc-rounded-lg);padding:4px;outline:none;z-index:10;box-shadow:var(--vc-shadow-lg)}.vc-popover-content.direction-bottom{margin-top:var(--popover-vertical-content-offset)}.vc-popover-content.direction-top{margin-bottom:var(--popover-vertical-content-offset)}.vc-popover-content.direction-left{margin-right:var(--popover-horizontal-content-offset)}.vc-popover-content.direction-right{margin-left:var(--popover-horizontal-content-offset)}.vc-popover-caret{content:"";position:absolute;display:block;width:12px;height:12px;border-top:inherit;border-left:inherit;background-color:inherit;z-index:-1}.vc-popover-caret.direction-bottom{top:0}.vc-popover-caret.direction-bottom.align-left{transform:translateY(-50%) rotate(45deg)}.vc-popover-caret.direction-bottom.align-center{transform:translate(-50%) translateY(-50%) rotate(45deg)}.vc-popover-caret.direction-bottom.align-right{transform:translateY(-50%) rotate(45deg)}.vc-popover-caret.direction-top{top:100%}.vc-popover-caret.direction-top.align-left{transform:translateY(-50%) rotate(-135deg)}.vc-popover-caret.direction-top.align-center{transform:translate(-50%) translateY(-50%) rotate(-135deg)}.vc-popover-caret.direction-top.align-right{transform:translateY(-50%) rotate(-135deg)}.vc-popover-caret.direction-left{left:100%}.vc-popover-caret.direction-left.align-top{transform:translate(-50%) rotate(135deg)}.vc-popover-caret.direction-left.align-middle{transform:translateY(-50%) translate(-50%) rotate(135deg)}.vc-popover-caret.direction-left.align-bottom{transform:translate(-50%) rotate(135deg)}.vc-popover-caret.direction-right{left:0}.vc-popover-caret.direction-right.align-top{transform:translate(-50%) rotate(-45deg)}.vc-popover-caret.direction-right.align-middle{transform:translateY(-50%) translate(-50%) rotate(-45deg)}.vc-popover-caret.direction-right.align-bottom{transform:translate(-50%) rotate(-45deg)}.vc-popover-caret.align-left{left:var(--popover-caret-horizontal-offset)}.vc-popover-caret.align-center{left:50%}.vc-popover-caret.align-right{right:var(--popover-caret-horizontal-offset)}.vc-popover-caret.align-top{top:var(--popover-caret-vertical-offset)}.vc-popover-caret.align-middle{top:50%}.vc-popover-caret.align-bottom{bottom:var(--popover-caret-vertical-offset)}.vc-day-popover-row{display:flex;align-items:center;transition:var(--vc-day-content-transition)}.vc-day-popover-row-indicator{display:flex;justify-content:center;align-items:center;flex-grow:0;width:15px}.vc-day-popover-row-indicator span{transition:var(--vc-day-content-transition)}.vc-day-popover-row-label{display:flex;align-items:center;flex-wrap:none;flex-grow:1;width:-moz-max-content;width:max-content;margin-left:4px;margin-right:4px;font-size:var(--vc-text-xs);line-height:var(--vc-leading-normal)}.vc-day-popover-row-highlight{width:8px;height:5px;border-radius:3px}.vc-day-popover-row-bar{width:10px;height:3px}.vc-base-icon{display:inline-block;stroke:currentColor;stroke-width:2;fill:none}.vc-header{display:grid;grid-gap:4px;align-items:center;height:30px;margin-top:10px;padding-left:10px;padding-right:10px}.vc-header.is-lg{font-size:var(--vc-text-lg)}.vc-header.is-xl{font-size:var(--vc-text-xl)}.vc-header.is-2xl{font-size:var(--vc-text-2xl)}.vc-header .vc-title-wrapper{grid-row:1;grid-column:title}.vc-header .vc-prev{grid-row:1;grid-column:prev}.vc-header .vc-next{grid-row:1;grid-column:next}.vc-header .vc-title,.vc-header .vc-prev,.vc-header .vc-next{display:flex;align-items:center;border:0;border-radius:var(--vc-rounded);pointer-events:auto;-webkit-user-select:none;-moz-user-select:none;user-select:none;cursor:pointer}.vc-header .vc-title{color:var(--vc-header-title-color);font-weight:var(--vc-font-semibold);white-space:nowrap;padding:0 8px;margin:0;line-height:30px}.vc-header .vc-title:hover{opacity:.75}.vc-header .vc-arrow{display:flex;justify-content:center;align-items:center;color:var(--vc-header-arrow-color);width:28px;height:30px;margin:0;padding:0}.vc-header .vc-arrow:hover{background:var(--vc-header-arrow-hover-bg)}.vc-header .vc-arrow:disabled{opacity:.25;pointer-events:none}.vc-nav-header{display:flex;justify-content:space-between}.vc-nav-title,.vc-nav-arrow,.vc-nav-item{font-size:var(--vc-text-sm);margin:0;cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none;border:0;border-radius:var(--vc-rounded);white-space:nowrap}.vc-nav-title:hover,.vc-nav-arrow:hover,.vc-nav-item:hover{background-color:var(--vc-nav-hover-bg)}.vc-nav-title:disabled,.vc-nav-arrow:disabled,.vc-nav-item:disabled{opacity:.25;pointer-events:none}.vc-nav-title{color:var(--vc-nav-title-color);font-weight:var(--vc-font-bold);line-height:var(--vc-leading-snug);height:30px;padding:0 6px}.vc-nav-arrow{display:flex;justify-content:center;align-items:center;color:var(--vc-header-arrow-color);width:26px;height:30px;padding:0}.vc-nav-items{display:grid;grid-template-columns:repeat(3,1fr);grid-row-gap:2px;grid-column-gap:5px;margin-top:2px}.vc-nav-item{width:48px;text-align:center;font-weight:var(--vc-font-semibold);line-height:var(--vc-leading-snug);padding:6px 0}.vc-nav-item.is-active{color:var(--vc-nav-item-active-color);background-color:var(--vc-nav-item-active-bg);font-weight:var(--vc-font-bold)}.vc-nav-item.is-active:not(:focus){box-shadow:var(--vc-nav-item-active-box-shadow)}.vc-nav-item.is-current{color:var(--vc-nav-item-current-color)}.vc-day{position:relative;min-height:32px;z-index:1}.vc-monthly .is-not-in-month *{opacity:0;pointer-events:none}.vc-day-layer{position:absolute;left:0;right:0;top:0;bottom:0;pointer-events:none}.vc-day-box-center-center{display:flex;justify-content:center;align-items:center;transform-origin:50% 50%}.vc-day-box-left-center{display:flex;justify-content:flex-start;align-items:center;transform-origin:0% 50%}.vc-day-box-right-center{display:flex;justify-content:flex-end;align-items:center;transform-origin:100% 50%}.vc-day-box-center-bottom{display:flex;justify-content:center;align-items:flex-end}.vc-day-content{display:flex;justify-content:center;align-items:center;font-size:var(--vc-text-sm);font-weight:var(--vc-font-medium);width:28px;height:28px;line-height:28px;border-radius:var(--vc-rounded-full);-webkit-user-select:none;-moz-user-select:none;user-select:none;cursor:pointer}.vc-day-content:hover{background-color:var(--vc-day-content-hover-bg)}.vc-day-content.vc-disabled{color:var(--vc-day-content-disabled-color)}.vc-content:not(.vc-base){font-weight:var(--vc-font-bold);color:var(--vc-content-color)}.vc-highlights{overflow:hidden;pointer-events:none;z-index:-1}.vc-highlight{width:28px;height:28px}.vc-highlight.vc-highlight-base-start{width:50%!important;border-radius:0!important;border-right-width:0!important}.vc-highlight.vc-highlight-base-end{width:50%!important;border-radius:0!important;border-left-width:0!important}.vc-highlight.vc-highlight-base-middle{width:100%;border-radius:0!important;border-left-width:0!important;border-right-width:0!important;margin:0 -1px}.vc-highlight-bg-outline,.vc-highlight-bg-none{background-color:var(--vc-highlight-outline-bg);border:2px solid;border-color:var(--vc-highlight-outline-border);border-radius:var(--vc-rounded-full)}.vc-highlight-bg-light{background-color:var(--vc-highlight-light-bg);border-radius:var(--vc-rounded-full)}.vc-highlight-bg-solid{background-color:var(--vc-highlight-solid-bg);border-radius:var(--vc-rounded-full)}.vc-highlight-content-outline,.vc-highlight-content-none{font-weight:var(--vc-font-bold);color:var(--vc-highlight-outline-content-color)}.vc-highlight-content-light{font-weight:var(--vc-font-bold);color:var(--vc-highlight-light-content-color)}.vc-highlight-content-solid{font-weight:var(--vc-font-bold);color:var(--vc-highlight-solid-content-color)}.vc-dots{display:flex;justify-content:center;align-items:center}.vc-dot{width:5px;height:5px;border-radius:9999px;transition:var(--vc-day-content-transition)}.vc-dot:not(:last-child){margin-right:3px}.vc-bars{display:flex;justify-content:flex-start;align-items:center;width:75%}.vc-bar{flex-grow:1;height:3px;transition:var(--vc-day-content-transition)}.vc-dot{background-color:var(--vc-dot-bg)}.vc-bar{background-color:var(--vc-bar-bg)}.vc-pane{min-width:250px}.vc-weeknumber{display:flex;justify-content:center;align-items:center;position:absolute}.vc-weeknumber.is-left{left:calc(var(--vc-weeknumber-offset-inside) * -1)}.vc-weeknumber.is-right{right:calc(var(--vc-weeknumber-offset-inside) * -1)}.vc-weeknumber.is-left-outside{left:calc(var(--vc-weeknumber-offset-outside) * -1)}.vc-weeknumber.is-right-outside{right:calc(var(--vc-weeknumber-offset-outside) * -1)}.vc-weeknumber-content{display:flex;justify-content:center;align-items:center;font-size:var(--vc-text-xs);font-weight:var(--vc-font-medium);font-style:italic;width:28px;height:28px;margin-top:2px;color:var(--vc-weeknumber-color);-webkit-user-select:none;-moz-user-select:none;user-select:none}.vc-weeks{position:relative;-webkit-overflow-scrolling:touch;padding:6px;min-width:232px}.vc-weeks.vc-show-weeknumbers-left{margin-left:var(--vc-weeknumber-offset-inside)}.vc-weeks.vc-show-weeknumbers-right{margin-right:var(--vc-weeknumber-offset-inside)}.vc-weekday{text-align:center;color:var(--vc-weekday-color);font-size:var(--vc-text-sm);font-weight:var(--vc-font-bold);line-height:14px;padding-top:4px;padding-bottom:8px;cursor:default;-webkit-user-select:none;-moz-user-select:none;user-select:none}.vc-week,.vc-weekdays{display:grid;grid-template-columns:repeat(7,1fr);position:relative}.vc-pane-container{width:100%;position:relative}.vc-pane-container.in-transition{overflow:hidden}.vc-pane-layout{display:grid}.vc-pane-header-wrapper{position:absolute;top:0;width:100%;pointer-events:none}.vc-day-popover-container{font-size:var(--vc-text-xs);font-weight:var(--vc-font-medium)}.vc-day-popover-header{font-size:var(--vc-text-xs);color:var(--vc-day-popover-header-color);font-weight:var(--vc-font-semibold);text-align:center}.vc-base-select{position:relative;display:flex;justify-content:center;align-items:center;height:30px;font-size:var(--vc-text-base);font-weight:var(--vc-font-medium)}.vc-base-select.vc-has-icon select{padding:0 27px 0 9px}.vc-base-select.vc-has-icon .vc-base-sizer{padding:0 28px 0 10px}.vc-base-select.vc-fit-content select{position:absolute;top:0;left:0;width:100%}.vc-base-select .vc-base-icon{position:absolute;top:6px;right:4px;opacity:.6;pointer-events:none}.vc-base-select .vc-base-sizer{font-size:var(--vc-text-base);font-weight:var(--vc-font-medium);color:transparent;padding:0 8px;margin:0}.vc-base-select select{display:inline-flex;justify-content:center;color:var(--vc-select-color);display:block;-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:var(--vc-select-bg);border-radius:var(--vc-rounded);height:30px;width:-moz-max-content;width:max-content;padding:0 7px;margin:0;line-height:var(--leading-none);text-indent:0px;background-image:none;cursor:pointer;text-align:center}.vc-base-select select:hover{background-color:var(--vc-select-hover-bg)}.vc-base-select select.vc-align-left{text-align:left}.vc-base-select select.vc-align-right{text-align:right}.vc-time-picker{display:flex;flex-direction:column;align-items:center;padding:8px 4px}.vc-time-picker.vc-invalid{pointer-events:none;opacity:.5}.vc-time-picker.vc-attached{border-top:1px solid var(--vc-time-picker-border)}.vc-time-picker>*+*{margin-top:4px}.vc-time-header{display:flex;align-items:center;font-size:var(--vc-text-sm);font-weight:var(--vc-font-semibold);text-transform:uppercase;margin-top:-4px;padding-left:4px;padding-right:4px;line-height:21px}.vc-time-select-group{display:inline-flex;align-items:center;padding:0 4px;background:var(--vc-time-select-group-bg);border-radius:var(--vc-rounded-md);border:1px solid var(--vc-time-select-group-border)}.vc-time-select-group .vc-base-icon{margin-right:4px;color:var(--vc-time-select-group-icon-color)}.vc-time-select-group select{background:transparent;padding:0 4px}.vc-time-weekday{color:var(--vc-time-weekday-color);letter-spacing:var(--tracking-wide)}.vc-time-month{color:var(--vc-time-month-color);margin-left:8px}.vc-time-day{color:var(--vc-time-day-color);margin-left:4px}.vc-time-year{color:var(--vc-time-year-color);margin-left:8px}.vc-time-colon{margin:0 1px 2px 2px}.vc-time-decimal{margin:0 0 0 1px}.vc-none-enter-active,.vc-none-leave-active{transition-duration:0s}.vc-fade-enter-active,.vc-fade-leave-active,.vc-slide-left-enter-active,.vc-slide-left-leave-active,.vc-slide-right-enter-active,.vc-slide-right-leave-active,.vc-slide-up-enter-active,.vc-slide-up-leave-active,.vc-slide-down-enter-active,.vc-slide-down-leave-active,.vc-slide-fade-enter-active,.vc-slide-fade-leave-active{transition:transform var(--vc-slide-duration) var(--vc-slide-timing),opacity var(--vc-slide-duration) var(--vc-slide-timing);backface-visibility:hidden;pointer-events:none}.vc-none-leave-active,.vc-fade-leave-active,.vc-slide-left-leave-active,.vc-slide-right-leave-active,.vc-slide-up-leave-active,.vc-slide-down-leave-active{position:absolute!important;width:100%}.vc-none-enter-from,.vc-none-leave-to,.vc-fade-enter-from,.vc-fade-leave-to,.vc-slide-left-enter-from,.vc-slide-left-leave-to,.vc-slide-right-enter-from,.vc-slide-right-leave-to,.vc-slide-up-enter-from,.vc-slide-up-leave-to,.vc-slide-down-enter-from,.vc-slide-down-leave-to,.vc-slide-fade-enter-from,.vc-slide-fade-leave-to{opacity:0}.vc-slide-left-enter-from,.vc-slide-right-leave-to,.vc-slide-fade-enter-from.direction-left,.vc-slide-fade-leave-to.direction-left{transform:translate(var(--vc-slide-translate))}.vc-slide-right-enter-from,.vc-slide-left-leave-to,.vc-slide-fade-enter-from.direction-right,.vc-slide-fade-leave-to.direction-right{transform:translate(calc(-1 * var(--vc-slide-translate)))}.vc-slide-up-enter-from,.vc-slide-down-leave-to,.vc-slide-fade-enter-from.direction-top,.vc-slide-fade-leave-to.direction-top{transform:translateY(var(--vc-slide-translate))}.vc-slide-down-enter-from,.vc-slide-up-leave-to,.vc-slide-fade-enter-from.direction-bottom,.vc-slide-fade-leave-to.direction-bottom{transform:translateY(calc(-1 * var(--vc-slide-translate)))}:root{--vc-white: #ffffff;--vc-black: #000000;--vc-gray-50: #f8fafc;--vc-gray-100: #f1f5f9;--vc-gray-200: #e2e8f0;--vc-gray-300: #cbd5e1;--vc-gray-400: #94a3b8;--vc-gray-500: #64748b;--vc-gray-600: #475569;--vc-gray-700: #334155;--vc-gray-800: #1e293b;--vc-gray-900: #0f172a;--vc-font-family: BlinkMacSystemFont, -apple-system, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", "Helvetica", "Arial", sans-serif;--vc-font-normal: 400;--vc-font-medium: 500;--vc-font-semibold: 600;--vc-font-bold: 700;--vc-text-2xs: 10px;--vc-text-xs: 12px;--vc-text-sm: 14px;--vc-text-base: 16px;--vc-text-lg: 18px;--vc-text-xl: 20px;--vc-text-2xl: 24px;--vc-leading-none: 1;--vc-leading-tight: 1.25;--vc-leading-snug: 1.375;--vc-leading-normal: 1.5;--vc-rounded: .25rem;--vc-rounded-md: .375rem;--vc-rounded-lg: .5rem;--vc-rounded-full: 9999px;--vc-shadow: 0 1px 3px 0 rgba(0, 0, 0, .1), 0 1px 2px 0 rgba(0, 0, 0, .06);--vc-shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, .1), 0 4px 6px -2px rgba(0, 0, 0, .05);--vc-shadow-inner: inset 0 2px 4px 0 rgba(0, 0, 0, .06);--vc-slide-translate: 22px;--vc-slide-duration: .15s;--vc-slide-timing: ease;--vc-day-content-transition: all .13s ease-in;--vc-weeknumber-offset-inside: 26px;--vc-weeknumber-offset-outside: 34px}.vc-gray{--vc-accent-50: var(--vc-gray-50);--vc-accent-100: var(--vc-gray-100);--vc-accent-200: var(--vc-gray-200);--vc-accent-300: var(--vc-gray-300);--vc-accent-400: var(--vc-gray-400);--vc-accent-500: var(--vc-gray-500);--vc-accent-600: var(--vc-gray-600);--vc-accent-700: var(--vc-gray-700);--vc-accent-800: var(--vc-gray-800);--vc-accent-900: var(--vc-gray-900)}.vc-red{--vc-accent-50: #fef2f2;--vc-accent-100: #fee2e2;--vc-accent-200: #fecaca;--vc-accent-300: #fca5a5;--vc-accent-400: #f87171;--vc-accent-500: #ef4444;--vc-accent-600: #dc2626;--vc-accent-700: #b91c1c;--vc-accent-800: #991b1b;--vc-accent-900: #7f1d1d}.vc-orange{--vc-accent-50: #fff7ed;--vc-accent-100: #ffedd5;--vc-accent-200: #fed7aa;--vc-accent-300: #fdba74;--vc-accent-400: #fb923c;--vc-accent-500: #f97316;--vc-accent-600: #ea580c;--vc-accent-700: #c2410c;--vc-accent-800: #9a3412;--vc-accent-900: #7c2d12}.vc-yellow{--vc-accent-50: #fefce8;--vc-accent-100: #fef9c3;--vc-accent-200: #fef08a;--vc-accent-300: #fde047;--vc-accent-400: #facc15;--vc-accent-500: #eab308;--vc-accent-600: #ca8a04;--vc-accent-700: #a16207;--vc-accent-800: #854d0e;--vc-accent-900: #713f12}.vc-green{--vc-accent-50: #f0fdf4;--vc-accent-100: #dcfce7;--vc-accent-200: #bbf7d0;--vc-accent-300: #86efac;--vc-accent-400: #4ade80;--vc-accent-500: #22c55e;--vc-accent-600: #16a34a;--vc-accent-700: #15803d;--vc-accent-800: #166534;--vc-accent-900: #14532d}.vc-teal{--vc-accent-50: #f0fdfa;--vc-accent-100: #ccfbf1;--vc-accent-200: #99f6e4;--vc-accent-300: #5eead4;--vc-accent-400: #2dd4bf;--vc-accent-500: #14b8a6;--vc-accent-600: #0d9488;--vc-accent-700: #0f766e;--vc-accent-800: #115e59;--vc-accent-900: #134e4a}.vc-blue{--vc-accent-50: #eff6ff;--vc-accent-100: #dbeafe;--vc-accent-200: #bfdbfe;--vc-accent-300: #93c5fd;--vc-accent-400: #60a5fa;--vc-accent-500: #3b82f6;--vc-accent-600: #2563eb;--vc-accent-700: #1d4ed8;--vc-accent-800: #1e40af;--vc-accent-900: #1e3a8a}.vc-indigo{--vc-accent-50: #eef2ff;--vc-accent-100: #e0e7ff;--vc-accent-200: #c7d2fe;--vc-accent-300: #a5b4fc;--vc-accent-400: #818cf8;--vc-accent-500: #6366f1;--vc-accent-600: #4f46e5;--vc-accent-700: #4338ca;--vc-accent-800: #3730a3;--vc-accent-900: #312e81}.vc-purple{--vc-accent-50: #faf5ff;--vc-accent-100: #f3e8ff;--vc-accent-200: #e9d5ff;--vc-accent-300: #d8b4fe;--vc-accent-400: #c084fc;--vc-accent-500: #a855f7;--vc-accent-600: #9333ea;--vc-accent-700: #7e22ce;--vc-accent-800: #6b21a8;--vc-accent-900: #581c87}.vc-pink{--vc-accent-50: #fdf2f8;--vc-accent-100: #fce7f3;--vc-accent-200: #fbcfe8;--vc-accent-300: #f9a8d4;--vc-accent-400: #f472b6;--vc-accent-500: #ec4899;--vc-accent-600: #db2777;--vc-accent-700: #be185d;--vc-accent-800: #9d174d;--vc-accent-900: #831843}.vc-focus:focus-within{outline:0;box-shadow:var(--vc-focus-ring)}.vc-light{--vc-color: var(--vc-gray-900);--vc-bg: var(--vc-white);--vc-border: var(--vc-gray-300);--vc-hover-bg: hsla(211, 25%, 84%, .3);--vc-focus-ring: 0 0 0 2px rgb(59, 131, 246, .4);--vc-header-arrow-color: var(--vc-gray-500);--vc-header-arrow-hover-bg: var(--vc-gray-200);--vc-header-title-color: var(--vc-gray-900);--vc-weekday-color: var(--vc-gray-500);--vc-weeknumber-color: var(--vc-gray-400);--vc-nav-hover-bg: var(--vc-gray-200);--vc-nav-title-color: var(--vc-gray-900);--vc-nav-item-hover-box-shadow: none;--vc-nav-item-active-color: var(--vc-white);--vc-nav-item-active-bg: var(--vc-accent-500);--vc-nav-item-active-box-shadow: var(--vc-shadow);--vc-nav-item-current-color: var(--vc-accent-600);--vc-day-popover-container-color: var(--vc-white);--vc-day-popover-container-bg: var(--vc-gray-800);--vc-day-popover-container-border: var(--vc-gray-700);--vc-day-popover-header-color: var(--vc-gray-700);--vc-popover-content-color: var(--vc-gray-900);--vc-popover-content-bg: var(--vc-gray-50);--vc-popover-content-border: var(--vc-gray-300);--vc-time-picker-border: var(--vc-gray-300);--vc-time-weekday-color: var(--vc-gray-700);--vc-time-month-color: var(--vc-accent-600);--vc-time-day-color: var(--vc-accent-600);--vc-time-year-color: var(--vc-gray-500);--vc-time-select-group-bg: var(--vc-gray-50);--vc-time-select-group-border: var(--vc-gray-300);--vc-time-select-group-icon-color: var(--vc-accent-500);--vc-select-color: var(--vc-gray-900);--vc-select-bg: var(--vc-gray-100);--vc-select-hover-bg: var(--vc-gray-200);--vc-day-content-hover-bg: var(--vc-hover-bg);--vc-day-content-disabled-color: var(--vc-gray-400)}.vc-light.vc-attr,.vc-light .vc-attr{--vc-content-color: var(--vc-accent-600);--vc-highlight-outline-bg: var(--vc-white);--vc-highlight-outline-border: var(--vc-accent-600);--vc-highlight-outline-content-color: var(--vc-accent-700);--vc-highlight-light-bg: var(--vc-accent-200);--vc-highlight-light-content-color: var(--vc-accent-900);--vc-highlight-solid-bg: var(--vc-accent-600);--vc-highlight-solid-content-color: var(--vc-white);--vc-dot-bg: var(--vc-accent-600);--vc-bar-bg: var(--vc-accent-600)}.vc-dark{--vc-color: var(--vc-white);--vc-bg: var(--vc-gray-900);--vc-border: var(--vc-gray-700);--vc-hover-bg: hsla(216, 15%, 52%, .3);--vc-focus-ring: 0 0 0 2px rgb(59 130 246 / .7);--vc-header-arrow-color: var(--vc-gray-300);--vc-header-arrow-hover-bg: var(--vc-gray-800);--vc-header-title-color: var(--vc-gray-100);--vc-weekday-color: var(--vc-accent-200);--vc-weeknumber-color: var(--vc-gray-500);--vc-nav-hover-bg: var(--vc-gray-700);--vc-nav-title-color: var(--vc-gray-100);--vc-nav-item-hover-box-shadow: none;--vc-nav-item-active-color: var(--vc-white);--vc-nav-item-active-bg: var(--vc-accent-500);--vc-nav-item-active-box-shadow: none;--vc-nav-item-current-color: var(--vc-accent-400);--vc-day-popover-container-color: var(--vc-gray-800);--vc-day-popover-container-bg: var(--vc-white);--vc-day-popover-container-border: var(--vc-gray-100);--vc-day-popover-header-color: var(--vc-gray-300);--vc-popover-content-color: var(--vc-white);--vc-popover-content-bg: var(--vc-gray-800);--vc-popover-content-border: var(--vc-gray-700);--vc-time-picker-border: var(--vc-gray-700);--vc-time-weekday-color: var(--vc-gray-400);--vc-time-month-color: var(--vc-accent-400);--vc-time-day-color: var(--vc-accent-400);--vc-time-year-color: var(--vc-gray-500);--vc-time-select-group-bg: var(--vc-gray-700);--vc-time-select-group-border: var(--vc-gray-500);--vc-time-select-group-icon-color: var(--vc-accent-400);--vc-select-color: var(--vc-gray-200);--vc-select-bg: var(--vc-gray-700);--vc-select-hover-bg: var(--vc-gray-600);--vc-day-content-hover-bg: var(--vc-hover-bg);--vc-day-content-disabled-color: var(--vc-gray-600)}.vc-dark.vc-attr,.vc-dark .vc-attr{--vc-content-color: var(--vc-accent-500);--vc-highlight-outline-bg: var(--vc-gray-900);--vc-highlight-outline-border: var(--vc-accent-300);--vc-highlight-outline-content-color: var(--vc-accent-200);--vc-highlight-light-bg: var(--vc-accent-800);--vc-highlight-light-content-color: var(--vc-accent-100);--vc-highlight-solid-bg: var(--vc-accent-500);--vc-highlight-solid-content-color: var(--vc-white);--vc-dot-bg: var(--vc-accent-500);--vc-bar-bg: var(--vc-accent-500)}.vc-container{position:relative;display:inline-flex;width:-moz-max-content;width:max-content;height:-moz-max-content;height:max-content;font-family:var(--vc-font-family);color:var(--vc-color);background-color:var(--vc-bg);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;-webkit-tap-highlight-color:transparent}.vc-container,.vc-container *{box-sizing:border-box}.vc-container:focus,.vc-container *:focus{outline:none}.vc-container .vc-container{border:none}.vc-bordered{border:1px solid;border-color:var(--vc-border);border-radius:var(--vc-rounded-lg)}.vc-expanded{min-width:100%}.vc-transparent{background-color:transparent}.vc-date-picker-content{padding:0;background-color:var(--vc-bg)}.vc-date-picker-content .vc-container{border:0}div.vc-day{border-left:1px solid #e4e7e7!important;border-top:1px solid #e4e7e7!important;padding:0!important}div.vc-day.weekday-position-7{border-right:1px solid #e4e7e7!important}div.vc-weeks>div.vc-week:last-child>div.vc-day{border-bottom:1px solid #e4e7e7!important}div.vc-day-content{width:100%!important;border-radius:0!important;margin:0!important}.dp__theme_light{--dp-background-color: #ffffff;--dp-text-color: #212121;--dp-hover-color: #75bce1;--dp-hover-text-color: #ffffff;--dp-hover-icon-color: #ffffff;--dp-primary-color: #0987ca;--dp-primary-text-color: #ffffff;--dp-secondary-color: #212121;--dp-border-color: #ffffff;--dp-range-between-dates-background-color: var(--dp-hover-color, #75bce1);--dp-range-between-dates-text-color: var(--dp-hover-text-color, #ffffff);--dp-range-between-border-color: var(--dp-hover-color, #ffffff)}:host{--cf-aktion: #0a6da8;--cf-aktion-hover: #085a8b;--cf-aktion-gewaehlt: #e8f4fa;--cf-linie: #e7e0d6;--cf-linie-stark: #d3c9bb;--cf-titel: #2e2e30;--cf-text: #3f3b36;--cf-neben: #6b6864;--cf-fehler: #a63232;--cf-belegt: #960303;--cf-zu: #d8bd00;display:block;font-family:CF Source Sans,Source Sans Pro,system-ui,-apple-system,Segoe UI,sans-serif;color:var(--cf-text)}.cf-karte{display:flex;flex-direction:column;gap:12px;background:#fff;border:1px solid var(--cf-linie);border-radius:12px;padding:16px;box-sizing:border-box}.cf-karte .vc-container{font-family:inherit;color:var(--cf-text);--vc-font-family: inherit}.cf-karte .vc-header{margin-bottom:8px}.cf-karte .vc-title{background:none!important;font-family:CF Montserrat,Montserrat,CF Source Sans,sans-serif;font-weight:600;font-size:18px;color:var(--cf-titel);text-transform:none}.cf-karte .vc-arrow{width:40px;height:40px;background:#fff!important;border:1px solid var(--cf-linie-stark);border-radius:8px;color:var(--cf-titel)}.cf-karte .vc-arrow:hover{border-color:var(--cf-aktion);color:var(--cf-aktion)}.cf-karte .vc-weekday{font-size:13px;font-weight:400;color:var(--cf-neben)}.cf-karte .vc-day-content{font-size:15px;font-weight:400;color:var(--cf-text);height:44px}.cf-karte .vc-day-content.vc-disabled{color:#bdb8b2}.cf-karte .vc-highlight.cf-belegt{border-radius:0!important;width:100%!important;height:100%!important}.cf-karte .vc-highlight-content-solid{font-weight:600;color:#fff}.cf-karte .vc-day:has(.cf-belegt) .vc-day-content{color:#fff;font-weight:600}.cf-karte .vc-blue{--vc-accent-50: #e8f4fa;--vc-accent-100: #e8f4fa;--vc-accent-200: #cfe6f3;--vc-accent-300: #9fcde6;--vc-accent-400: #3f8fc0;--vc-accent-500: #0a6da8;--vc-accent-600: #0a6da8;--vc-accent-700: #085a8b;--vc-accent-800: #085a8b;--vc-accent-900: #064a73}.cf-fuss{width:100%}.cf-legende{display:flex;flex-wrap:wrap;gap:8px 20px;padding:12px 4px 0;font-size:15px}.cf-legende-eintrag{display:inline-flex;align-items:center;gap:6px}.cf-punkt{width:14px;height:14px;border-radius:50%;display:inline-block;box-sizing:border-box}.cf-punkt-frei{border:1.5px solid var(--cf-neben);background:#fff}.cf-punkt-belegt{background:var(--cf-belegt)}.cf-punkt-zu{background:var(--cf-zu)}.cf-zusammenfassung{display:flex;flex-direction:column;border-top:1px solid var(--cf-linie);font-size:15px;font-variant-numeric:tabular-nums}.cf-saison{padding:10px 4px 4px;color:var(--cf-neben);font-size:14px}.cf-zeile{display:flex;justify-content:space-between;gap:16px;padding:9px 4px;border-bottom:1px solid var(--cf-linie)}.cf-zeile-laedt{color:var(--cf-neben)}.cf-zeile-preis{font-family:CF Montserrat,Montserrat,sans-serif;font-weight:600;color:var(--cf-titel)}.cf-hinweis,.cf-fehler,.cf-klein{margin:0;text-align:center}.cf-hinweis{font-size:15px;color:var(--cf-neben)}.cf-fehler{font-size:15px;color:var(--cf-fehler)}.cf-klein{font-size:13px;color:var(--cf-neben);margin-top:-4px}.cf-knopf{-webkit-appearance:none;-moz-appearance:none;appearance:none;width:100%;padding:12px 20px;font-family:inherit;font-size:16px;font-weight:600;color:#fff;background:var(--cf-aktion);border:1px solid var(--cf-aktion);border-radius:8px;cursor:pointer;transition:background-color .2s}.cf-knopf:hover{background:var(--cf-aktion-hover);border-color:var(--cf-aktion-hover)}.cf-knopf:focus-visible{outline:2px solid var(--cf-aktion);outline-offset:2px}.cf-knopf-umriss{color:var(--cf-aktion);background:#fff}.cf-knopf-umriss:hover{color:var(--cf-aktion-hover);background:var(--cf-aktion-gewaehlt)}.cf-marke{display:flex;align-items:center;justify-content:center;gap:6px;font-size:13px;color:var(--cf-neben);text-decoration:none}.cf-marke img{height:22px;width:auto;-o-object-fit:contain;object-fit:contain}', SO = (e, t) => {
  const r = e.__vccOpts || e;
  for (const [n, a] of t)
    r[n] = a;
  return r;
}, TO = {
  name: "Calendar",
  components: {
    "v-calendar": cO
  },
  props: {
    vehicleId: {
      type: String,
      required: !0,
      default: ""
    }
  },
  setup(e) {
    const n = { weekdays: "WW", title: "MMMM YYYY" }, a = `https://www.camperfuchs.de/api/V1/articles/${e.vehicleId}/calendar`, o = `https://www.camperfuchs.de/api/V1/articles/${e.vehicleId}/resolve`, s = _e([
      {
        start: new Date(2e3, 0, 1),
        end: /* @__PURE__ */ new Date()
      }
    ]), i = _e([
      {
        dates: /* @__PURE__ */ new Date()
      }
    ]), l = _e(null), c = _e({
      start: null,
      end: null
    }), u = _e(!1), f = function(k) {
      c.value = k;
    }, d = D(() => {
      var k, E, B;
      return `https://www.camperfuchs.de/checkout/${e.vehicleId}/${(k = l.value) == null ? void 0 : k.relevantStationId}?from=${(E = c.value) == null ? void 0 : E.start}&to=${(B = c.value) == null ? void 0 : B.end}&quelle=plugin`;
    }), h = D(() => {
      var k, E, B;
      return `https://www.camperfuchs.de/checkout/${e.vehicleId}/${(k = l.value) == null ? void 0 : k.relevantStationId}/request?from=${(E = c.value) == null ? void 0 : E.start}&to=${(B = c.value) == null ? void 0 : B.end}&quelle=plugin`;
    });
    function m(k, E) {
      let B = ua(k), ne = ua(E);
      B > ne && ([B, ne] = [ne, B]), i.value.push({
        highlight: {
          color: "white",
          fillMode: "solid",
          class: "cf-belegt",
          style: {
            color: "white",
            backgroundColor: "#960303"
          }
        },
        dates: {
          start: B,
          end: ne
        }
      }), s.value.push({
        start: B,
        end: ne
      });
    }
    const b = _e([]);
    function _(k) {
      var ne, T, ie;
      let E = /* @__PURE__ */ new Set(), B = /* @__PURE__ */ new Set();
      for (let j = 0; j < ((ne = k.value) == null ? void 0 : ne.pickupAndReturnTimes.length); j++)
        for (let ge in (T = k.value) == null ? void 0 : T.pickupAndReturnTimes[j])
          (ie = k.value) != null && ie.pickupAndReturnTimes[j][ge].open || (B.add(j + 1), E.add(j));
      b.value = Array.from(E), i.value.push({
        highlight: {
          color: "black",
          fillMode: "solid",
          style: {
            color: "black",
            backgroundColor: "#d8bd00"
          }
        },
        dates: {
          repeat: {
            weekdays: Array.from(B)
          }
        }
      });
    }
    const y = async () => {
      try {
        const E = await (await fetch(a)).json();
        E.bookedDays.forEach((ne) => m(ne.from, ne.to, "Fahrzeug ist nicht verfügbar", "#960303")), E.daysOff.forEach((ne) => i.value.push({
          highlight: {
            color: "black",
            fillMode: "solid",
            style: {
              color: "black",
              backgroundColor: "#d8bd00"
            }
          },
          dates: {
            start: ne.from,
            end: ne.to
          }
        }));
        const B = await fetch(o);
        l.value = await B.json(), _(l);
      } catch (k) {
        console.error("An error occurred while fetching the data:", k);
      }
    }, z = D(() => {
      var k, E, B;
      return ((k = c.value) == null ? void 0 : k.start) === null || ((E = c.value) == null ? void 0 : E.end) === null || ((B = l.value) == null ? void 0 : B.relevantStationId) === null;
    }), Y = D(() => {
      var E, B, ne, T, ie, j;
      let k = {
        isValid: !1,
        season: "std",
        minDays: (E = l.value) == null ? void 0 : E.minDays.std,
        days: 0
      };
      if (((B = c.value) == null ? void 0 : B.start) !== null && ((ne = c.value) == null ? void 0 : ne.end) !== null) {
        let ge = (T = c.value) == null ? void 0 : T.start, pe = (ie = c.value) == null ? void 0 : ie.end;
        if (u.value = b.value.includes(ge.getDay()) || b.value.includes(pe.getDay()), ge > pe) {
          let me = ge;
          ge = pe, pe = me;
        }
        const Me = vO(pe, ge);
        (j = l.value) == null || j.seasons.forEach((me) => {
          const Ae = ua(me.from), Pe = ua(me.to);
          ge >= Ae && pe <= Pe && (k.season = me.type, k.minDays = l.value.minDays[me.type], k.days = Me);
        }), k.isValid = Me >= k.minDays, k.days = Me;
      }
      return k;
    }), I = _e(null), x = _e("leer");
    let Z = 0;
    const W = (k) => `${k.getFullYear()}-${String(k.getMonth() + 1).padStart(2, "0")}-${String(k.getDate()).padStart(2, "0")}`;
    je(() => {
      var k, E;
      return [(k = c.value) == null ? void 0 : k.start, (E = c.value) == null ? void 0 : E.end, Y.value.isValid];
    }, async () => {
      var ie;
      const k = ++Z;
      if (I.value = null, x.value = Y.value.isValid ? "laedt" : "leer", !Y.value.isValid || (await new Promise((j) => setTimeout(j, 300)), k !== Z))
        return;
      let [E, B] = [c.value.start, c.value.end];
      E > B && ([E, B] = [B, E]);
      const ne = (ie = l.value) != null && ie.relevantStationId ? `&articleLocation=${encodeURIComponent(l.value.relevantStationId)}` : "", T = `https://www.camperfuchs.de/api/V1/articles/${e.vehicleId}/rate?from=${W(E)}&to=${W(B)}${ne}`;
      try {
        const j = await fetch(T), ge = j.ok ? await j.json() : null;
        if (k !== Z)
          return;
        ge ? (I.value = { url: T, daten: ge }, x.value = "ok") : x.value = "fehler";
      } catch (j) {
        console.error("Preis konnte nicht geladen werden:", j), k === Z && (x.value = "fehler");
      }
    });
    const N = D(() => {
      var E, B;
      if (!Y.value.isValid)
        return 0;
      const k = Number((B = (E = I.value) == null ? void 0 : E.daten) == null ? void 0 : B.rate);
      return Number.isFinite(k) && k > 0 ? k : Y.value.days * l.value.rates[Y.value.season];
    }), J = D(() => {
      var B;
      const k = (B = I.value) == null ? void 0 : B.daten;
      if (!k || !Y.value.isValid)
        return [];
      const E = [];
      return Number(k.surchargeAmount) > 0 && E.push({ name: k.surchargeLabel || "Zuschlag", preis: Number(k.surchargeAmount) }), (k.weekdaySurcharges || []).forEach((ne) => {
        Number(ne.amount) > 0 && E.push({ name: ne.label || "Zuschlag", preis: Number(ne.amount) });
      }), Number(k.discountAmount) > 0 && E.push({ name: k.discountLabel || "Rabatt", preis: -Number(k.discountAmount) }), E;
    }), q = D(() => {
      var k;
      return Number((k = l.value) == null ? void 0 : k.serviceRate) || 0;
    }), ae = D(() => {
      var k;
      return Y.value.isValid ? (((k = l.value) == null ? void 0 : k.additions) || []).filter((E) => {
        var B;
        return E.mandatory && Number(E.rate) !== 0 && !(((B = l.value) == null ? void 0 : B.weekdayReplacedAdditions) || []).includes(E.name);
      }).map((E) => ({
        name: E.name || E.title || "Pflichtleistung",
        preis: (Number(E.rate) || 0) * (E.rateType === "daily" ? Y.value.days : 1)
      })) : [];
    }), A = D(() => {
      if (!Y.value.isValid)
        return 0;
      const k = (E) => E.reduce((B, ne) => B + ne.preis, 0);
      return Math.max(0, N.value + k(J.value) + q.value + k(ae.value));
    }), V = {
      std: "Standard Saison",
      high: "Hauptsaison",
      low: "Nebensaison",
      pre: "Vorsaison",
      off: "Außersaison"
    };
    return Pr(() => {
      y();
    }), {
      disabledDates: s,
      isDisabled: z,
      bookingUrl: d,
      requestUrl: h,
      article: l,
      isPickupReturnDaysWrong: u,
      season: V,
      isValidRange: Y,
      totalRate: N,
      preisStatus: x,
      zuschlaege: J,
      serviceRate: q,
      pflichtleistungen: ae,
      gesamtpreis: A,
      attributes: i,
      setRange: f,
      range: c,
      navigateToBookingUrl: () => {
        Y.value.isValid && !u.value && window.open(d.value, "_blank");
      },
      navigateToRequestUrl: () => {
        Y.value.isValid && !u.value && window.open(h.value, "_blank");
      },
      columns: 1,
      expanded: !0,
      masks: n
    };
  }
}, PO = { class: "cf-karte" }, EO = /* @__PURE__ */ Q("div", { class: "cf-fuss" }, [
  /* @__PURE__ */ Q("div", { class: "cf-legende" }, [
    /* @__PURE__ */ Q("span", { class: "cf-legende-eintrag" }, [
      /* @__PURE__ */ Q("span", { class: "cf-punkt cf-punkt-frei" }),
      /* @__PURE__ */ Cr("frei")
    ]),
    /* @__PURE__ */ Q("span", { class: "cf-legende-eintrag" }, [
      /* @__PURE__ */ Q("span", { class: "cf-punkt cf-punkt-belegt" }),
      /* @__PURE__ */ Cr("belegt")
    ]),
    /* @__PURE__ */ Q("span", { class: "cf-legende-eintrag" }, [
      /* @__PURE__ */ Q("span", { class: "cf-punkt cf-punkt-zu" }),
      /* @__PURE__ */ Cr("geschlossen")
    ])
  ])
], -1), YO = {
  key: 0,
  class: "cf-zusammenfassung"
}, NO = { class: "cf-saison" }, LO = { class: "cf-zeile" }, RO = /* @__PURE__ */ Q("span", null, "Nächte", -1), FO = {
  key: 0,
  class: "cf-zeile cf-zeile-laedt"
}, BO = /* @__PURE__ */ Q("span", null, "Preis wird berechnet …", -1), jO = /* @__PURE__ */ Q("span", null, null, -1), HO = [
  BO,
  jO
], UO = { class: "cf-zeile" }, zO = /* @__PURE__ */ Q("span", null, "Mietpreis", -1), WO = {
  key: 0,
  class: "cf-zeile"
}, KO = /* @__PURE__ */ Q("span", null, "Servicepauschale", -1), GO = { class: "cf-zeile cf-zeile-preis" }, VO = /* @__PURE__ */ Q("span", null, "Gesamtpreis", -1), QO = { class: "cf-zeile" }, ZO = /* @__PURE__ */ Q("span", null, "Kaution", -1), qO = { class: "cf-hinweis" }, JO = { class: "cf-fehler" }, XO = /* @__PURE__ */ Q("p", { class: "cf-klein" }, "Kostenlos und unverbindlich, noch keine Buchung", -1), eI = /* @__PURE__ */ Q("a", {
  href: "https://www.camperfuchs.de/wohnmobil-mieten",
  target: "_blank",
  rel: "noopener",
  class: "cf-marke"
}, [
  /* @__PURE__ */ Q("span", null, "powered by"),
  /* @__PURE__ */ Q("img", {
    src: IO,
    alt: "Camperfuchs"
  })
], -1);
function tI(e, t, r, n, a, o) {
  var i, l, c, u;
  const s = St("v-calendar");
  return U(), ee("div", PO, [
    ce(s, {
      class: "w-full",
      columns: n.columns,
      onDrag: n.setRange,
      attributes: n.attributes,
      "disabled-dates": n.disabledDates,
      locale: "de",
      modelValue: n.range,
      "onUpdate:modelValue": t[0] || (t[0] = (f) => n.range = f),
      modelModifiers: { range: !0 },
      expanded: n.expanded,
      masks: n.masks,
      borderless: ""
    }, {
      footer: Le(() => [
        EO
      ]),
      _: 1
    }, 8, ["columns", "onDrag", "attributes", "disabled-dates", "modelValue", "expanded", "masks"]),
    n.isValidRange.isValid && !n.isPickupReturnDaysWrong ? (U(), ee("div", YO, [
      Q("span", NO, Oe(n.season[n.isValidRange.season]), 1),
      Q("span", LO, [
        RO,
        Q("span", null, Oe(n.isValidRange.days), 1)
      ]),
      n.preisStatus === "laedt" ? (U(), ee("span", FO, HO)) : (U(), ee(we, { key: 1 }, [
        Q("span", UO, [
          zO,
          Q("span", null, Oe(n.totalRate.toLocaleString("de-DE")) + " €", 1)
        ]),
        (U(!0), ee(we, null, ot(n.zuschlaege, (f) => (U(), ee("span", {
          key: f.name,
          class: "cf-zeile"
        }, [
          Q("span", null, Oe(f.name), 1),
          Q("span", null, Oe(f.preis.toLocaleString("de-DE")) + " €", 1)
        ]))), 128)),
        n.serviceRate > 0 ? (U(), ee("span", WO, [
          KO,
          Q("span", null, Oe(n.serviceRate.toLocaleString("de-DE")) + " €", 1)
        ])) : Ne("", !0),
        (U(!0), ee(we, null, ot(n.pflichtleistungen, (f) => (U(), ee("span", {
          key: f.name,
          class: "cf-zeile"
        }, [
          Q("span", null, Oe(f.name), 1),
          Q("span", null, Oe(f.preis.toLocaleString("de-DE")) + " €", 1)
        ]))), 128)),
        Q("span", GO, [
          VO,
          Q("span", null, Oe(n.gesamtpreis.toLocaleString("de-DE")) + " €", 1)
        ])
      ], 64)),
      Q("span", QO, [
        ZO,
        Q("span", null, Oe((l = (i = n.article) == null ? void 0 : i.deposit) == null ? void 0 : l.toLocaleString("de-DE")) + " €", 1)
      ])
    ])) : Ne("", !0),
    Ur(Q("p", qO, "Abholtag und Rückgabetag im Kalender anklicken.", 512), [
      [oa, !n.isValidRange.isValid && n.isValidRange.days === 0]
    ]),
    Ur(Q("p", { class: "cf-fehler" }, "Mindestmietdauer " + Oe(n.isValidRange.minDays) + " Nächte", 513), [
      [oa, !n.isValidRange.isValid && n.isValidRange.days !== 0]
    ]),
    Ur(Q("p", JO, "An Tagen, an denen der Standort geschlossen ist, ist keine Abholung oder Rückgabe möglich.", 512), [
      [oa, n.isPickupReturnDaysWrong]
    ]),
    Ur(Q("button", {
      onClick: t[1] || (t[1] = (...f) => n.navigateToBookingUrl && n.navigateToBookingUrl(...f)),
      class: "cf-knopf"
    }, "Zur Buchung", 512), [
      [oa, (c = n.article) == null ? void 0 : c.onlineBookable]
    ]),
    Q("button", {
      onClick: t[2] || (t[2] = (...f) => n.navigateToRequestUrl && n.navigateToRequestUrl(...f)),
      class: ke((u = n.article) != null && u.onlineBookable ? "cf-knopf cf-knopf-umriss" : "cf-knopf")
    }, "Unverbindlich anfragen", 2),
    XO,
    eI
  ]);
}
const rI = /* @__PURE__ */ SO(TO, [["render", tI], ["styles", [$O]]]), nI = /* @__PURE__ */ fp(rI);
customElements.define("booking-calendar", nI);
