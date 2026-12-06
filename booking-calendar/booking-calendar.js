function li(e, t) {
  const r = new Set(e.split(","));
  return t ? (n) => r.has(n.toLowerCase()) : (n) => r.has(n);
}
const Ie = {}, Gr = [], ht = () => {
}, td = () => !1, za = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), ui = (e) => e.startsWith("onUpdate:"), je = Object.assign, fi = (e, t) => {
  const r = e.indexOf(t);
  r > -1 && e.splice(r, 1);
}, rd = Object.prototype.hasOwnProperty, be = (e, t) => rd.call(e, t), ce = Array.isArray, Vr = (e) => Ha(e) === "[object Map]", pl = (e) => Ha(e) === "[object Set]", ve = (e) => typeof e == "function", Le = (e) => typeof e == "string", cn = (e) => typeof e == "symbol", Me = (e) => e !== null && typeof e == "object", hl = (e) => (Me(e) || ve(e)) && ve(e.then) && ve(e.catch), gl = Object.prototype.toString, Ha = (e) => gl.call(e), nd = (e) => Ha(e).slice(8, -1), ml = (e) => Ha(e) === "[object Object]", di = (e) => Le(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, pa = /* @__PURE__ */ li(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Ua = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (r) => t[r] || (t[r] = e(r));
}, ad = /-(\w)/g, ft = Ua((e) => e.replace(ad, (t, r) => r ? r.toUpperCase() : "")), od = /\B([A-Z])/g, pt = Ua(
  (e) => e.replace(od, "-$1").toLowerCase()
), Wa = Ua((e) => e.charAt(0).toUpperCase() + e.slice(1)), ha = Ua((e) => e ? `on${Wa(e)}` : ""), fr = (e, t) => !Object.is(e, t), vo = (e, t) => {
  for (let r = 0; r < e.length; r++)
    e[r](t);
}, _a = (e, t, r) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    value: r
  });
}, id = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, To = (e) => {
  const t = Le(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let ss;
const bl = () => ss || (ss = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Ht(e) {
  if (ce(e)) {
    const t = {};
    for (let r = 0; r < e.length; r++) {
      const n = e[r], a = Le(n) ? ud(n) : Ht(n);
      if (a)
        for (const o in a)
          t[o] = a[o];
    }
    return t;
  } else if (Le(e) || Me(e))
    return e;
}
const sd = /;(?![^(]*\))/g, cd = /:([^]+)/, ld = /\/\*[^]*?\*\//g;
function ud(e) {
  const t = {};
  return e.replace(ld, "").split(sd).forEach((r) => {
    if (r) {
      const n = r.split(cd);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function _e(e) {
  let t = "";
  if (Le(e))
    t = e;
  else if (ce(e))
    for (let r = 0; r < e.length; r++) {
      const n = _e(e[r]);
      n && (t += n + " ");
    }
  else if (Me(e))
    for (const r in e)
      e[r] && (t += r + " ");
  return t.trim();
}
function Tn(e) {
  if (!e)
    return null;
  let { class: t, style: r } = e;
  return t && !Le(t) && (e.class = _e(t)), r && (e.style = Ht(r)), e;
}
const fd = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", dd = /* @__PURE__ */ li(fd);
function yl(e) {
  return !!e || e === "";
}
const ge = (e) => Le(e) ? e : e == null ? "" : ce(e) || Me(e) && (e.toString === gl || !ve(e.toString)) ? JSON.stringify(e, wl, 2) : String(e), wl = (e, t) => t && t.__v_isRef ? wl(e, t.value) : Vr(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (r, [n, a], o) => (r[po(n, o) + " =>"] = a, r),
    {}
  )
} : pl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((r) => po(r))
} : cn(t) ? po(t) : Me(t) && !ce(t) && !ml(t) ? String(t) : t, po = (e, t = "") => {
  var r;
  return cn(e) ? `Symbol(${(r = e.description) != null ? r : t})` : e;
};
let _t;
class vd {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this.effects = [], this.cleanups = [], this.parent = _t, !t && _t && (this.index = (_t.scopes || (_t.scopes = [])).push(
      this
    ) - 1);
  }
  get active() {
    return this._active;
  }
  run(t) {
    if (this._active) {
      const r = _t;
      try {
        return _t = this, t();
      } finally {
        _t = r;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    _t = this;
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    _t = this.parent;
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
function pd(e, t = _t) {
  t && t.active && t.effects.push(e);
}
function hd() {
  return _t;
}
let Mr;
class vi {
  constructor(t, r, n, a) {
    this.fn = t, this.trigger = r, this.scheduler = n, this.active = !0, this.deps = [], this._dirtyLevel = 3, this._trackId = 0, this._runnings = 0, this._queryings = 0, this._depsLength = 0, pd(this, a);
  }
  get dirty() {
    if (this._dirtyLevel === 1) {
      this._dirtyLevel = 0, this._queryings++, Pr();
      for (const t of this.deps)
        if (t.computed && (gd(t.computed), this._dirtyLevel >= 2))
          break;
      Er(), this._queryings--;
    }
    return this._dirtyLevel >= 2;
  }
  set dirty(t) {
    this._dirtyLevel = t ? 3 : 0;
  }
  run() {
    if (this._dirtyLevel = 0, !this.active)
      return this.fn();
    let t = lr, r = Mr;
    try {
      return lr = !0, Mr = this, this._runnings++, cs(this), this.fn();
    } finally {
      ls(this), this._runnings--, Mr = r, lr = t;
    }
  }
  stop() {
    var t;
    this.active && (cs(this), ls(this), (t = this.onStop) == null || t.call(this), this.active = !1);
  }
}
function gd(e) {
  return e.value;
}
function cs(e) {
  e._trackId++, e._depsLength = 0;
}
function ls(e) {
  if (e.deps && e.deps.length > e._depsLength) {
    for (let t = e._depsLength; t < e.deps.length; t++)
      xl(e.deps[t], e);
    e.deps.length = e._depsLength;
  }
}
function xl(e, t) {
  const r = e.get(t);
  r !== void 0 && t._trackId !== r && (e.delete(t), e.size === 0 && e.cleanup());
}
let lr = !0, Po = 0;
const kl = [];
function Pr() {
  kl.push(lr), lr = !1;
}
function Er() {
  const e = kl.pop();
  lr = e === void 0 ? !0 : e;
}
function pi() {
  Po++;
}
function hi() {
  for (Po--; !Po && Eo.length; )
    Eo.shift()();
}
function _l(e, t, r) {
  if (t.get(e) !== e._trackId) {
    t.set(e, e._trackId);
    const n = e.deps[e._depsLength];
    n !== t ? (n && xl(n, e), e.deps[e._depsLength++] = t) : e._depsLength++;
  }
}
const Eo = [];
function Dl(e, t, r) {
  pi();
  for (const n of e.keys())
    if (!(!n.allowRecurse && n._runnings) && n._dirtyLevel < t && (!n._runnings || t !== 2)) {
      const a = n._dirtyLevel;
      n._dirtyLevel = t, a === 0 && (!n._queryings || t !== 2) && (n.trigger(), n.scheduler && Eo.push(n.scheduler));
    }
  hi();
}
const Al = (e, t) => {
  const r = /* @__PURE__ */ new Map();
  return r.cleanup = e, r.computed = t, r;
}, Da = /* @__PURE__ */ new WeakMap(), $r = Symbol(""), Yo = Symbol("");
function ct(e, t, r) {
  if (lr && Mr) {
    let n = Da.get(e);
    n || Da.set(e, n = /* @__PURE__ */ new Map());
    let a = n.get(r);
    a || n.set(r, a = Al(() => n.delete(r))), _l(
      Mr,
      a
    );
  }
}
function Ut(e, t, r, n, a, o) {
  const i = Da.get(e);
  if (!i)
    return;
  let s = [];
  if (t === "clear")
    s = [...i.values()];
  else if (r === "length" && ce(e)) {
    const c = Number(n);
    i.forEach((l, u) => {
      (u === "length" || !cn(u) && u >= c) && s.push(l);
    });
  } else
    switch (r !== void 0 && s.push(i.get(r)), t) {
      case "add":
        ce(e) ? di(r) && s.push(i.get("length")) : (s.push(i.get($r)), Vr(e) && s.push(i.get(Yo)));
        break;
      case "delete":
        ce(e) || (s.push(i.get($r)), Vr(e) && s.push(i.get(Yo)));
        break;
      case "set":
        Vr(e) && s.push(i.get($r));
        break;
    }
  pi();
  for (const c of s)
    c && Dl(
      c,
      3
    );
  hi();
}
function md(e, t) {
  var r;
  return (r = Da.get(e)) == null ? void 0 : r.get(t);
}
const bd = /* @__PURE__ */ li("__proto__,__v_isRef,__isVue"), Cl = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(cn)
), us = /* @__PURE__ */ yd();
function yd() {
  const e = {};
  return ["includes", "indexOf", "lastIndexOf"].forEach((t) => {
    e[t] = function(...r) {
      const n = ye(this);
      for (let o = 0, i = this.length; o < i; o++)
        ct(n, "get", o + "");
      const a = n[t](...r);
      return a === -1 || a === !1 ? n[t](...r.map(ye)) : a;
    };
  }), ["push", "pop", "shift", "unshift", "splice"].forEach((t) => {
    e[t] = function(...r) {
      Pr(), pi();
      const n = ye(this)[t].apply(this, r);
      return hi(), Er(), n;
    };
  }), e;
}
function wd(e) {
  const t = ye(this);
  return ct(t, "has", e), t.hasOwnProperty(e);
}
class Ml {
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
      return n === (a ? o ? Pd : Sl : o ? Il : Ol).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the reciever is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const i = ce(t);
    if (!a) {
      if (i && be(us, r))
        return Reflect.get(us, r, n);
      if (r === "hasOwnProperty")
        return wd;
    }
    const s = Reflect.get(t, r, n);
    return (cn(r) ? Cl.has(r) : bd(r)) || (a || ct(t, "get", r), o) ? s : Ye(s) ? i && di(r) ? s : s.value : Me(s) ? a ? Tl(s) : ln(s) : s;
  }
}
class $l extends Ml {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, r, n, a) {
    let o = t[r];
    if (!this._shallow) {
      const c = Xr(o);
      if (!Hr(n) && !Xr(n) && (o = ye(o), n = ye(n)), !ce(t) && Ye(o) && !Ye(n))
        return c ? !1 : (o.value = n, !0);
    }
    const i = ce(t) && di(r) ? Number(r) < t.length : be(t, r), s = Reflect.set(t, r, n, a);
    return t === ye(a) && (i ? fr(n, o) && Ut(t, "set", r, n) : Ut(t, "add", r, n)), s;
  }
  deleteProperty(t, r) {
    const n = be(t, r);
    t[r];
    const a = Reflect.deleteProperty(t, r);
    return a && n && Ut(t, "delete", r, void 0), a;
  }
  has(t, r) {
    const n = Reflect.has(t, r);
    return (!cn(r) || !Cl.has(r)) && ct(t, "has", r), n;
  }
  ownKeys(t) {
    return ct(
      t,
      "iterate",
      ce(t) ? "length" : $r
    ), Reflect.ownKeys(t);
  }
}
class xd extends Ml {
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
const kd = /* @__PURE__ */ new $l(), _d = /* @__PURE__ */ new xd(), Dd = /* @__PURE__ */ new $l(
  !0
), gi = (e) => e, Ka = (e) => Reflect.getPrototypeOf(e);
function ta(e, t, r = !1, n = !1) {
  e = e.__v_raw;
  const a = ye(e), o = ye(t);
  r || (fr(t, o) && ct(a, "get", t), ct(a, "get", o));
  const { has: i } = Ka(a), s = n ? gi : r ? yi : Rn;
  if (i.call(a, t))
    return s(e.get(t));
  if (i.call(a, o))
    return s(e.get(o));
  e !== a && e.get(t);
}
function ra(e, t = !1) {
  const r = this.__v_raw, n = ye(r), a = ye(e);
  return t || (fr(e, a) && ct(n, "has", e), ct(n, "has", a)), e === a ? r.has(e) : r.has(e) || r.has(a);
}
function na(e, t = !1) {
  return e = e.__v_raw, !t && ct(ye(e), "iterate", $r), Reflect.get(e, "size", e);
}
function fs(e) {
  e = ye(e);
  const t = ye(this);
  return Ka(t).has.call(t, e) || (t.add(e), Ut(t, "add", e, e)), this;
}
function ds(e, t) {
  t = ye(t);
  const r = ye(this), { has: n, get: a } = Ka(r);
  let o = n.call(r, e);
  o || (e = ye(e), o = n.call(r, e));
  const i = a.call(r, e);
  return r.set(e, t), o ? fr(t, i) && Ut(r, "set", e, t) : Ut(r, "add", e, t), this;
}
function vs(e) {
  const t = ye(this), { has: r, get: n } = Ka(t);
  let a = r.call(t, e);
  a || (e = ye(e), a = r.call(t, e)), n && n.call(t, e);
  const o = t.delete(e);
  return a && Ut(t, "delete", e, void 0), o;
}
function ps() {
  const e = ye(this), t = e.size !== 0, r = e.clear();
  return t && Ut(e, "clear", void 0, void 0), r;
}
function aa(e, t) {
  return function(n, a) {
    const o = this, i = o.__v_raw, s = ye(i), c = t ? gi : e ? yi : Rn;
    return !e && ct(s, "iterate", $r), i.forEach((l, u) => n.call(a, c(l), c(u), o));
  };
}
function oa(e, t, r) {
  return function(...n) {
    const a = this.__v_raw, o = ye(a), i = Vr(o), s = e === "entries" || e === Symbol.iterator && i, c = e === "keys" && i, l = a[e](...n), u = r ? gi : t ? yi : Rn;
    return !t && ct(
      o,
      "iterate",
      c ? Yo : $r
    ), {
      // iterator protocol
      next() {
        const { value: f, done: d } = l.next();
        return d ? { value: f, done: d } : {
          value: s ? [u(f[0]), u(f[1])] : u(f),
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
function Xt(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Ad() {
  const e = {
    get(o) {
      return ta(this, o);
    },
    get size() {
      return na(this);
    },
    has: ra,
    add: fs,
    set: ds,
    delete: vs,
    clear: ps,
    forEach: aa(!1, !1)
  }, t = {
    get(o) {
      return ta(this, o, !1, !0);
    },
    get size() {
      return na(this);
    },
    has: ra,
    add: fs,
    set: ds,
    delete: vs,
    clear: ps,
    forEach: aa(!1, !0)
  }, r = {
    get(o) {
      return ta(this, o, !0);
    },
    get size() {
      return na(this, !0);
    },
    has(o) {
      return ra.call(this, o, !0);
    },
    add: Xt("add"),
    set: Xt("set"),
    delete: Xt("delete"),
    clear: Xt("clear"),
    forEach: aa(!0, !1)
  }, n = {
    get(o) {
      return ta(this, o, !0, !0);
    },
    get size() {
      return na(this, !0);
    },
    has(o) {
      return ra.call(this, o, !0);
    },
    add: Xt("add"),
    set: Xt("set"),
    delete: Xt("delete"),
    clear: Xt("clear"),
    forEach: aa(!0, !0)
  };
  return ["keys", "values", "entries", Symbol.iterator].forEach((o) => {
    e[o] = oa(
      o,
      !1,
      !1
    ), r[o] = oa(
      o,
      !0,
      !1
    ), t[o] = oa(
      o,
      !1,
      !0
    ), n[o] = oa(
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
  Cd,
  Md,
  $d,
  Od
] = /* @__PURE__ */ Ad();
function mi(e, t) {
  const r = t ? e ? Od : $d : e ? Md : Cd;
  return (n, a, o) => a === "__v_isReactive" ? !e : a === "__v_isReadonly" ? e : a === "__v_raw" ? n : Reflect.get(
    be(r, a) && a in n ? r : n,
    a,
    o
  );
}
const Id = {
  get: /* @__PURE__ */ mi(!1, !1)
}, Sd = {
  get: /* @__PURE__ */ mi(!1, !0)
}, Td = {
  get: /* @__PURE__ */ mi(!0, !1)
}, Ol = /* @__PURE__ */ new WeakMap(), Il = /* @__PURE__ */ new WeakMap(), Sl = /* @__PURE__ */ new WeakMap(), Pd = /* @__PURE__ */ new WeakMap();
function Ed(e) {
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
function Yd(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Ed(nd(e));
}
function ln(e) {
  return Xr(e) ? e : bi(
    e,
    !1,
    kd,
    Id,
    Ol
  );
}
function Nd(e) {
  return bi(
    e,
    !1,
    Dd,
    Sd,
    Il
  );
}
function Tl(e) {
  return bi(
    e,
    !0,
    _d,
    Td,
    Sl
  );
}
function bi(e, t, r, n, a) {
  if (!Me(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const o = a.get(e);
  if (o)
    return o;
  const i = Yd(e);
  if (i === 0)
    return e;
  const s = new Proxy(
    e,
    i === 2 ? n : r
  );
  return a.set(e, s), s;
}
function Qr(e) {
  return Xr(e) ? Qr(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Xr(e) {
  return !!(e && e.__v_isReadonly);
}
function Hr(e) {
  return !!(e && e.__v_isShallow);
}
function Pl(e) {
  return Qr(e) || Xr(e);
}
function ye(e) {
  const t = e && e.__v_raw;
  return t ? ye(t) : e;
}
function El(e) {
  return _a(e, "__v_skip", !0), e;
}
const Rn = (e) => Me(e) ? ln(e) : e, yi = (e) => Me(e) ? Tl(e) : e;
class Yl {
  constructor(t, r, n, a) {
    this._setter = r, this.dep = void 0, this.__v_isRef = !0, this.__v_isReadonly = !1, this.effect = new vi(
      () => t(this._value),
      () => No(this, 1)
    ), this.effect.computed = this, this.effect.active = this._cacheable = !a, this.__v_isReadonly = n;
  }
  get value() {
    const t = ye(this);
    return Nl(t), (!t._cacheable || t.effect.dirty) && fr(t._value, t._value = t.effect.run()) && No(t, 2), t._value;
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
function Ld(e, t, r = !1) {
  let n, a;
  const o = ve(e);
  return o ? (n = e, a = ht) : (n = e.get, a = e.set), new Yl(n, a, o || !a, r);
}
function Nl(e) {
  lr && Mr && (e = ye(e), _l(
    Mr,
    e.dep || (e.dep = Al(
      () => e.dep = void 0,
      e instanceof Yl ? e : void 0
    ))
  ));
}
function No(e, t = 3, r) {
  e = ye(e);
  const n = e.dep;
  n && Dl(
    n,
    t
  );
}
function Ye(e) {
  return !!(e && e.__v_isRef === !0);
}
function pe(e) {
  return Rd(e, !1);
}
function Rd(e, t) {
  return Ye(e) ? e : new Fd(e, t);
}
class Fd {
  constructor(t, r) {
    this.__v_isShallow = r, this.dep = void 0, this.__v_isRef = !0, this._rawValue = r ? t : ye(t), this._value = r ? t : Rn(t);
  }
  get value() {
    return Nl(this), this._value;
  }
  set value(t) {
    const r = this.__v_isShallow || Hr(t) || Xr(t);
    t = r ? t : ye(t), fr(t, this._rawValue) && (this._rawValue = t, this._value = r ? t : Rn(t), No(this, 3));
  }
}
function P(e) {
  return Ye(e) ? e.value : e;
}
const Bd = {
  get: (e, t, r) => P(Reflect.get(e, t, r)),
  set: (e, t, r, n) => {
    const a = e[t];
    return Ye(a) && !Ye(r) ? (a.value = r, !0) : Reflect.set(e, t, r, n);
  }
};
function Ll(e) {
  return Qr(e) ? e : new Proxy(e, Bd);
}
function jd(e) {
  const t = ce(e) ? new Array(e.length) : {};
  for (const r in e)
    t[r] = Rl(e, r);
  return t;
}
class zd {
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
    return md(ye(this._object), this._key);
  }
}
class Hd {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0;
  }
  get value() {
    return this._getter();
  }
}
function ga(e, t, r) {
  return Ye(e) ? e : ve(e) ? new Hd(e) : Me(e) && arguments.length > 1 ? Rl(e, t, r) : pe(e);
}
function Rl(e, t, r) {
  const n = e[t];
  return Ye(n) ? n : new zd(e, t, r);
}
function ur(e, t, r, n) {
  let a;
  try {
    a = n ? e(...n) : e();
  } catch (o) {
    Ga(o, t, r);
  }
  return a;
}
function mt(e, t, r, n) {
  if (ve(e)) {
    const o = ur(e, t, r, n);
    return o && hl(o) && o.catch((i) => {
      Ga(i, t, r);
    }), o;
  }
  const a = [];
  for (let o = 0; o < e.length; o++)
    a.push(mt(e[o], t, r, n));
  return a;
}
function Ga(e, t, r, n = !0) {
  const a = t ? t.vnode : null;
  if (t) {
    let o = t.parent;
    const i = t.proxy, s = `https://vuejs.org/errors/#runtime-${r}`;
    for (; o; ) {
      const l = o.ec;
      if (l) {
        for (let u = 0; u < l.length; u++)
          if (l[u](e, i, s) === !1)
            return;
      }
      o = o.parent;
    }
    const c = t.appContext.config.errorHandler;
    if (c) {
      ur(
        c,
        null,
        10,
        [e, i, s]
      );
      return;
    }
  }
  Ud(e, r, a, n);
}
function Ud(e, t, r, n = !0) {
  console.error(e);
}
let Fn = !1, Lo = !1;
const Qe = [];
let Pt = 0;
const Zr = [];
let Bt = null, _r = 0;
const Fl = /* @__PURE__ */ Promise.resolve();
let wi = null;
function Ar(e) {
  const t = wi || Fl;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Wd(e) {
  let t = Pt + 1, r = Qe.length;
  for (; t < r; ) {
    const n = t + r >>> 1, a = Qe[n], o = Bn(a);
    o < e || o === e && a.pre ? t = n + 1 : r = n;
  }
  return t;
}
function xi(e) {
  (!Qe.length || !Qe.includes(
    e,
    Fn && e.allowRecurse ? Pt + 1 : Pt
  )) && (e.id == null ? Qe.push(e) : Qe.splice(Wd(e.id), 0, e), Bl());
}
function Bl() {
  !Fn && !Lo && (Lo = !0, wi = Fl.then(zl));
}
function Kd(e) {
  const t = Qe.indexOf(e);
  t > Pt && Qe.splice(t, 1);
}
function Gd(e) {
  ce(e) ? Zr.push(...e) : (!Bt || !Bt.includes(
    e,
    e.allowRecurse ? _r + 1 : _r
  )) && Zr.push(e), Bl();
}
function hs(e, t, r = Fn ? Pt + 1 : 0) {
  for (; r < Qe.length; r++) {
    const n = Qe[r];
    if (n && n.pre) {
      if (e && n.id !== e.uid)
        continue;
      Qe.splice(r, 1), r--, n();
    }
  }
}
function jl(e) {
  if (Zr.length) {
    const t = [...new Set(Zr)];
    if (Zr.length = 0, Bt) {
      Bt.push(...t);
      return;
    }
    for (Bt = t, Bt.sort((r, n) => Bn(r) - Bn(n)), _r = 0; _r < Bt.length; _r++)
      Bt[_r]();
    Bt = null, _r = 0;
  }
}
const Bn = (e) => e.id == null ? 1 / 0 : e.id, Vd = (e, t) => {
  const r = Bn(e) - Bn(t);
  if (r === 0) {
    if (e.pre && !t.pre)
      return -1;
    if (t.pre && !e.pre)
      return 1;
  }
  return r;
};
function zl(e) {
  Lo = !1, Fn = !0, Qe.sort(Vd);
  try {
    for (Pt = 0; Pt < Qe.length; Pt++) {
      const t = Qe[Pt];
      t && t.active !== !1 && ur(t, null, 14);
    }
  } finally {
    Pt = 0, Qe.length = 0, jl(), Fn = !1, wi = null, (Qe.length || Zr.length) && zl();
  }
}
function Qd(e, t, ...r) {
  if (e.isUnmounted)
    return;
  const n = e.vnode.props || Ie;
  let a = r;
  const o = t.startsWith("update:"), i = o && t.slice(7);
  if (i && i in n) {
    const u = `${i === "modelValue" ? "model" : i}Modifiers`, { number: f, trim: d } = n[u] || Ie;
    d && (a = r.map((h) => Le(h) ? h.trim() : h)), f && (a = r.map(id));
  }
  let s, c = n[s = ha(t)] || // also try camelCase event handler (#2249)
  n[s = ha(ft(t))];
  !c && o && (c = n[s = ha(pt(t))]), c && mt(
    c,
    e,
    6,
    a
  );
  const l = n[s + "Once"];
  if (l) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[s])
      return;
    e.emitted[s] = !0, mt(
      l,
      e,
      6,
      a
    );
  }
}
function Hl(e, t, r = !1) {
  const n = t.emitsCache, a = n.get(e);
  if (a !== void 0)
    return a;
  const o = e.emits;
  let i = {}, s = !1;
  if (!ve(e)) {
    const c = (l) => {
      const u = Hl(l, t, !0);
      u && (s = !0, je(i, u));
    };
    !r && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  return !o && !s ? (Me(e) && n.set(e, null), null) : (ce(o) ? o.forEach((c) => i[c] = null) : je(i, o), Me(e) && n.set(e, i), i);
}
function Va(e, t) {
  return !e || !za(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), be(e, t[0].toLowerCase() + t.slice(1)) || be(e, pt(t)) || be(e, t));
}
let Ke = null, Ul = null;
function Aa(e) {
  const t = Ke;
  return Ke = e, Ul = e && e.type.__scopeId || null, t;
}
function Ne(e, t = Ke, r) {
  if (!t || e._n)
    return e;
  const n = (...a) => {
    n._d && Ms(-1);
    const o = Aa(t);
    let i;
    try {
      i = e(...a);
    } finally {
      Aa(o), n._d && Ms(1);
    }
    return i;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function ho(e) {
  const {
    type: t,
    vnode: r,
    proxy: n,
    withProxy: a,
    props: o,
    propsOptions: [i],
    slots: s,
    attrs: c,
    emit: l,
    render: u,
    renderCache: f,
    data: d,
    setupState: h,
    ctx: b,
    inheritAttrs: x
  } = e;
  let w, y;
  const K = Aa(e);
  try {
    if (r.shapeFlag & 4) {
      const $ = a || n, A = $;
      w = Tt(
        u.call(
          A,
          $,
          f,
          o,
          h,
          d,
          b
        )
      ), y = c;
    } else {
      const $ = t;
      w = Tt(
        $.length > 1 ? $(
          o,
          { attrs: c, slots: s, emit: l }
        ) : $(
          o,
          null
          /* we know it doesn't need it */
        )
      ), y = t.props ? c : Zd(c);
    }
  } catch ($) {
    Yn.length = 0, Ga($, e, 1), w = le(bt);
  }
  let F = w;
  if (y && x !== !1) {
    const $ = Object.keys(y), { shapeFlag: A } = F;
    $.length && A & 7 && (i && $.some(ui) && (y = qd(
      y,
      i
    )), F = dr(F, y));
  }
  return r.dirs && (F = dr(F), F.dirs = F.dirs ? F.dirs.concat(r.dirs) : r.dirs), r.transition && (F.transition = r.transition), w = F, Aa(K), w;
}
const Zd = (e) => {
  let t;
  for (const r in e)
    (r === "class" || r === "style" || za(r)) && ((t || (t = {}))[r] = e[r]);
  return t;
}, qd = (e, t) => {
  const r = {};
  for (const n in e)
    (!ui(n) || !(n.slice(9) in t)) && (r[n] = e[n]);
  return r;
};
function Jd(e, t, r) {
  const { props: n, children: a, component: o } = e, { props: i, children: s, patchFlag: c } = t, l = o.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (r && c >= 0) {
    if (c & 1024)
      return !0;
    if (c & 16)
      return n ? gs(n, i, l) : !!i;
    if (c & 8) {
      const u = t.dynamicProps;
      for (let f = 0; f < u.length; f++) {
        const d = u[f];
        if (i[d] !== n[d] && !Va(l, d))
          return !0;
      }
    }
  } else
    return (a || s) && (!s || !s.$stable) ? !0 : n === i ? !1 : n ? i ? gs(n, i, l) : !0 : !!i;
  return !1;
}
function gs(e, t, r) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let a = 0; a < n.length; a++) {
    const o = n[a];
    if (t[o] !== e[o] && !Va(r, o))
      return !0;
  }
  return !1;
}
function Xd({ vnode: e, parent: t }, r) {
  if (r)
    for (; t; ) {
      const n = t.subTree;
      if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
        (e = t.vnode).el = r, t = t.parent;
      else
        break;
    }
}
const ki = "components", ev = "directives";
function Dt(e, t) {
  return _i(ki, e, !0, t) || e;
}
const Wl = Symbol.for("v-ndc");
function Kl(e) {
  return Le(e) ? _i(ki, e, !1) || e : e || Wl;
}
function tv(e) {
  return _i(ev, e);
}
function _i(e, t, r = !0, n = !1) {
  const a = Ke || He;
  if (a) {
    const o = a.type;
    if (e === ki) {
      const s = Qv(
        o,
        !1
      );
      if (s && (s === t || s === ft(t) || s === Wa(ft(t))))
        return o;
    }
    const i = (
      // local registration
      // check instance[type] first which is resolved for options API
      ms(a[e] || o[e], t) || // global registration
      ms(a.appContext[e], t)
    );
    return !i && n ? o : i;
  }
}
function ms(e, t) {
  return e && (e[t] || e[ft(t)] || e[Wa(ft(t))]);
}
const rv = (e) => e.__isSuspense;
function nv(e, t) {
  t && t.pendingBranch ? ce(e) ? t.effects.push(...e) : t.effects.push(e) : Gd(e);
}
const av = Symbol.for("v-scx"), ov = () => Wt(av);
function Gl(e, t) {
  return Di(e, null, t);
}
const ia = {};
function Be(e, t, r) {
  return Di(e, t, r);
}
function Di(e, t, {
  immediate: r,
  deep: n,
  flush: a,
  once: o,
  onTrack: i,
  onTrigger: s
} = Ie) {
  var c;
  if (t && o) {
    const A = t;
    t = (...X) => {
      A(...X), $();
    };
  }
  const l = hd() === ((c = He) == null ? void 0 : c.scope) ? He : null;
  let u, f = !1, d = !1;
  if (Ye(e) ? (u = () => e.value, f = Hr(e)) : Qr(e) ? (u = Hr(e) || n === !1 ? () => jt(e, 1) : () => jt(e), f = !0) : ce(e) ? (d = !0, f = e.some((A) => Qr(A) || Hr(A)), u = () => e.map((A) => {
    if (Ye(A))
      return A.value;
    if (Qr(A))
      return jt(A, Hr(A) || n === !1 ? 1 : void 0);
    if (ve(A))
      return ur(A, l, 2);
  })) : ve(e) ? t ? u = () => ur(e, l, 2) : u = () => {
    if (!(l && l.isUnmounted))
      return h && h(), mt(
        e,
        l,
        3,
        [b]
      );
  } : u = ht, t && n) {
    const A = u;
    u = () => jt(A());
  }
  let h, b = (A) => {
    h = F.onStop = () => {
      ur(A, l, 4), h = F.onStop = void 0;
    };
  }, x;
  if (Xa)
    if (b = ht, t ? r && mt(t, l, 3, [
      u(),
      d ? [] : void 0,
      b
    ]) : u(), a === "sync") {
      const A = ov();
      x = A.__watcherHandles || (A.__watcherHandles = []);
    } else
      return ht;
  let w = d ? new Array(e.length).fill(ia) : ia;
  const y = () => {
    if (!(!F.active || !F.dirty))
      if (t) {
        const A = F.run();
        (n || f || (d ? A.some((X, U) => fr(X, w[U])) : fr(A, w))) && (h && h(), mt(t, l, 3, [
          A,
          // pass undefined as the old value when it's changed for the first time
          w === ia ? void 0 : d && w[0] === ia ? [] : w,
          b
        ]), w = A);
      } else
        F.run();
  };
  y.allowRecurse = !!t;
  let K;
  a === "sync" ? K = y : a === "post" ? K = () => ot(y, l && l.suspense) : (y.pre = !0, l && (y.id = l.uid), K = () => xi(y));
  const F = new vi(u, ht, K), $ = () => {
    F.stop(), l && l.scope && fi(l.scope.effects, F);
  };
  return t ? r ? y() : w = F.run() : a === "post" ? ot(
    F.run.bind(F),
    l && l.suspense
  ) : F.run(), x && x.push($), $;
}
function iv(e, t, r) {
  const n = this.proxy, a = Le(e) ? e.includes(".") ? Vl(n, e) : () => n[e] : e.bind(n, n);
  let o;
  ve(t) ? o = t : (o = t.handler, r = t);
  const i = He;
  en(this);
  const s = Di(a, o.bind(n), r);
  return i ? en(i) : Or(), s;
}
function Vl(e, t) {
  const r = t.split(".");
  return () => {
    let n = e;
    for (let a = 0; a < r.length && n; a++)
      n = n[r[a]];
    return n;
  };
}
function jt(e, t, r = 0, n) {
  if (!Me(e) || e.__v_skip)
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
  else if (ce(e))
    for (let a = 0; a < e.length; a++)
      jt(e[a], t, r, n);
  else if (pl(e) || Vr(e))
    e.forEach((a) => {
      jt(a, t, r, n);
    });
  else if (ml(e))
    for (const a in e)
      jt(e[a], t, r, n);
  return e;
}
function Ur(e, t) {
  const r = Ke;
  if (r === null)
    return e;
  const n = eo(r) || r.proxy, a = e.dirs || (e.dirs = []);
  for (let o = 0; o < t.length; o++) {
    let [i, s, c, l = Ie] = t[o];
    i && (ve(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && jt(s), a.push({
      dir: i,
      instance: n,
      value: s,
      oldValue: void 0,
      arg: c,
      modifiers: l
    }));
  }
  return e;
}
function br(e, t, r, n) {
  const a = e.dirs, o = t && t.dirs;
  for (let i = 0; i < a.length; i++) {
    const s = a[i];
    o && (s.oldValue = o[i].value);
    let c = s.dir[n];
    c && (Pr(), mt(c, r, 8, [
      e.el,
      s,
      e,
      t
    ]), Er());
  }
}
const nr = Symbol("_leaveCb"), sa = Symbol("_enterCb");
function sv() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return pr(() => {
    e.isMounted = !0;
  }), Xl(() => {
    e.isUnmounting = !0;
  }), e;
}
const vt = [Function, Array], Ql = {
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
}, cv = {
  name: "BaseTransition",
  props: Ql,
  setup(e, { slots: t }) {
    const r = Uv(), n = sv();
    let a;
    return () => {
      const o = t.default && ql(t.default(), !0);
      if (!o || !o.length)
        return;
      let i = o[0];
      if (o.length > 1) {
        for (const x of o)
          if (x.type !== bt) {
            i = x;
            break;
          }
      }
      const s = ye(e), { mode: c } = s;
      if (n.isLeaving)
        return go(i);
      const l = bs(i);
      if (!l)
        return go(i);
      const u = Ro(
        l,
        s,
        n,
        r
      );
      Fo(l, u);
      const f = r.subTree, d = f && bs(f);
      let h = !1;
      const { getTransitionKey: b } = l.type;
      if (b) {
        const x = b();
        a === void 0 ? a = x : x !== a && (a = x, h = !0);
      }
      if (d && d.type !== bt && (!Dr(l, d) || h)) {
        const x = Ro(
          d,
          s,
          n,
          r
        );
        if (Fo(d, x), c === "out-in")
          return n.isLeaving = !0, x.afterLeave = () => {
            n.isLeaving = !1, r.update.active !== !1 && (r.effect.dirty = !0, r.update());
          }, go(i);
        c === "in-out" && l.type !== bt && (x.delayLeave = (w, y, K) => {
          const F = Zl(
            n,
            d
          );
          F[String(d.key)] = d, w[nr] = () => {
            y(), w[nr] = void 0, delete u.delayedLeave;
          }, u.delayedLeave = K;
        });
      }
      return i;
    };
  }
}, lv = cv;
function Zl(e, t) {
  const { leavingVNodes: r } = e;
  let n = r.get(t.type);
  return n || (n = /* @__PURE__ */ Object.create(null), r.set(t.type, n)), n;
}
function Ro(e, t, r, n) {
  const {
    appear: a,
    mode: o,
    persisted: i = !1,
    onBeforeEnter: s,
    onEnter: c,
    onAfterEnter: l,
    onEnterCancelled: u,
    onBeforeLeave: f,
    onLeave: d,
    onAfterLeave: h,
    onLeaveCancelled: b,
    onBeforeAppear: x,
    onAppear: w,
    onAfterAppear: y,
    onAppearCancelled: K
  } = t, F = String(e.key), $ = Zl(r, e), A = (Y, re) => {
    Y && mt(
      Y,
      n,
      9,
      re
    );
  }, X = (Y, re) => {
    const te = re[1];
    A(Y, re), ce(Y) ? Y.every((D) => D.length <= 1) && te() : Y.length <= 1 && te();
  }, U = {
    mode: o,
    persisted: i,
    beforeEnter(Y) {
      let re = s;
      if (!r.isMounted)
        if (a)
          re = x || s;
        else
          return;
      Y[nr] && Y[nr](
        !0
        /* cancelled */
      );
      const te = $[F];
      te && Dr(e, te) && te.el[nr] && te.el[nr](), A(re, [Y]);
    },
    enter(Y) {
      let re = c, te = l, D = u;
      if (!r.isMounted)
        if (a)
          re = w || c, te = y || l, D = K || u;
        else
          return;
      let m = !1;
      const M = Y[sa] = (J) => {
        m || (m = !0, J ? A(D, [Y]) : A(te, [Y]), U.delayedLeave && U.delayedLeave(), Y[sa] = void 0);
      };
      re ? X(re, [Y, M]) : M();
    },
    leave(Y, re) {
      const te = String(e.key);
      if (Y[sa] && Y[sa](
        !0
        /* cancelled */
      ), r.isUnmounting)
        return re();
      A(f, [Y]);
      let D = !1;
      const m = Y[nr] = (M) => {
        D || (D = !0, re(), M ? A(b, [Y]) : A(h, [Y]), Y[nr] = void 0, $[te] === e && delete $[te]);
      };
      $[te] = e, d ? X(d, [Y, m]) : m();
    },
    clone(Y) {
      return Ro(Y, t, r, n);
    }
  };
  return U;
}
function go(e) {
  if (Qa(e))
    return e = dr(e), e.children = null, e;
}
function bs(e) {
  return Qa(e) ? (
    // #7121 ensure get the child component subtree in case
    // it's been replaced during HMR
    e.children ? e.children[0] : void 0
  ) : e;
}
function Fo(e, t) {
  e.shapeFlag & 6 && e.component ? Fo(e.component.subTree, t) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function ql(e, t = !1, r) {
  let n = [], a = 0;
  for (let o = 0; o < e.length; o++) {
    let i = e[o];
    const s = r == null ? i.key : String(r) + String(i.key != null ? i.key : o);
    i.type === me ? (i.patchFlag & 128 && a++, n = n.concat(
      ql(i.children, t, s)
    )) : (t || i.type !== bt) && n.push(s != null ? dr(i, { key: s }) : i);
  }
  if (a > 1)
    for (let o = 0; o < n.length; o++)
      n[o].patchFlag = -2;
  return n;
}
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function Ue(e, t) {
  return ve(e) ? (
    // #8326: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    je({ name: e.name }, t, { setup: e })
  ) : e;
}
const Pn = (e) => !!e.type.__asyncLoader, Qa = (e) => e.type.__isKeepAlive;
function uv(e, t) {
  Jl(e, "a", t);
}
function fv(e, t) {
  Jl(e, "da", t);
}
function Jl(e, t, r = He) {
  const n = e.__wdc || (e.__wdc = () => {
    let a = r;
    for (; a; ) {
      if (a.isDeactivated)
        return;
      a = a.parent;
    }
    return e();
  });
  if (Za(t, n, r), r) {
    let a = r.parent;
    for (; a && a.parent; )
      Qa(a.parent.vnode) && dv(n, t, r, a), a = a.parent;
  }
}
function dv(e, t, r, n) {
  const a = Za(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  Vn(() => {
    fi(n[t], a);
  }, r);
}
function Za(e, t, r = He, n = !1) {
  if (r) {
    const a = r[e] || (r[e] = []), o = t.__weh || (t.__weh = (...i) => {
      if (r.isUnmounted)
        return;
      Pr(), en(r);
      const s = mt(t, r, e, i);
      return Or(), Er(), s;
    });
    return n ? a.unshift(o) : a.push(o), o;
  }
}
const Zt = (e) => (t, r = He) => (
  // post-create lifecycle registrations are noops during SSR (except for serverPrefetch)
  (!Xa || e === "sp") && Za(e, (...n) => t(...n), r)
), vv = Zt("bm"), pr = Zt("m"), pv = Zt("bu"), hv = Zt("u"), Xl = Zt("bum"), Vn = Zt("um"), gv = Zt("sp"), mv = Zt(
  "rtg"
), bv = Zt(
  "rtc"
);
function yv(e, t = He) {
  Za("ec", e, t);
}
function nt(e, t, r, n) {
  let a;
  const o = r && r[n];
  if (ce(e) || Le(e)) {
    a = new Array(e.length);
    for (let i = 0, s = e.length; i < s; i++)
      a[i] = t(e[i], i, void 0, o && o[i]);
  } else if (typeof e == "number") {
    a = new Array(e);
    for (let i = 0; i < e; i++)
      a[i] = t(i + 1, i, void 0, o && o[i]);
  } else if (Me(e))
    if (e[Symbol.iterator])
      a = Array.from(
        e,
        (i, s) => t(i, s, void 0, o && o[s])
      );
    else {
      const i = Object.keys(e);
      a = new Array(i.length);
      for (let s = 0, c = i.length; s < c; s++) {
        const l = i[s];
        a[s] = t(e[l], l, s, o && o[s]);
      }
    }
  else
    a = [];
  return r && (r[n] = a), a;
}
function Qn(e, t, r = {}, n, a) {
  if (Ke.isCE || Ke.parent && Pn(Ke.parent) && Ke.parent.isCE)
    return t !== "default" && (r.name = t), le("slot", r, n && n());
  let o = e[t];
  o && o._c && (o._d = !1), R();
  const i = o && eu(o(r)), s = Ge(
    me,
    {
      key: r.key || // slot content array of a dynamic conditional slot may have a branch
      // key attached in the `createSlots` helper, respect that
      i && i.key || `_${t}`
    },
    i || (n ? n() : []),
    i && e._ === 1 ? 64 : -2
  );
  return !a && s.scopeId && (s.slotScopeIds = [s.scopeId + "-s"]), o && o._c && (o._d = !0), s;
}
function eu(e) {
  return e.some((t) => $a(t) ? !(t.type === bt || t.type === me && !eu(t.children)) : !0) ? e : null;
}
function wv(e, t) {
  const r = {};
  for (const n in e)
    r[t && /[A-Z]/.test(n) ? `on:${n}` : ha(n)] = e[n];
  return r;
}
const Bo = (e) => e ? du(e) ? eo(e) || e.proxy : Bo(e.parent) : null, En = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ je(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Bo(e.parent),
    $root: (e) => Bo(e.root),
    $emit: (e) => e.emit,
    $options: (e) => Ai(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      e.effect.dirty = !0, xi(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Ar.bind(e.proxy)),
    $watch: (e) => iv.bind(e)
  })
), mo = (e, t) => e !== Ie && !e.__isScriptSetup && be(e, t), xv = {
  get({ _: e }, t) {
    const { ctx: r, setupState: n, data: a, props: o, accessCache: i, type: s, appContext: c } = e;
    let l;
    if (t[0] !== "$") {
      const h = i[t];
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
        if (mo(n, t))
          return i[t] = 1, n[t];
        if (a !== Ie && be(a, t))
          return i[t] = 2, a[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (l = e.propsOptions[0]) && be(l, t)
        )
          return i[t] = 3, o[t];
        if (r !== Ie && be(r, t))
          return i[t] = 4, r[t];
        jo && (i[t] = 0);
      }
    }
    const u = En[t];
    let f, d;
    if (u)
      return t === "$attrs" && ct(e, "get", t), u(e);
    if (
      // css module (injected by vue-loader)
      (f = s.__cssModules) && (f = f[t])
    )
      return f;
    if (r !== Ie && be(r, t))
      return i[t] = 4, r[t];
    if (
      // global properties
      d = c.config.globalProperties, be(d, t)
    )
      return d[t];
  },
  set({ _: e }, t, r) {
    const { data: n, setupState: a, ctx: o } = e;
    return mo(a, t) ? (a[t] = r, !0) : n !== Ie && be(n, t) ? (n[t] = r, !0) : be(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = r, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: r, ctx: n, appContext: a, propsOptions: o }
  }, i) {
    let s;
    return !!r[i] || e !== Ie && be(e, i) || mo(t, i) || (s = o[0]) && be(s, i) || be(n, i) || be(En, i) || be(a.config.globalProperties, i);
  },
  defineProperty(e, t, r) {
    return r.get != null ? e._.accessCache[t] = 0 : be(r, "value") && this.set(e, t, r.value, null), Reflect.defineProperty(e, t, r);
  }
};
function ys(e) {
  return ce(e) ? e.reduce(
    (t, r) => (t[r] = null, t),
    {}
  ) : e;
}
let jo = !0;
function kv(e) {
  const t = Ai(e), r = e.proxy, n = e.ctx;
  jo = !1, t.beforeCreate && ws(t.beforeCreate, e, "bc");
  const {
    // state
    data: a,
    computed: o,
    methods: i,
    watch: s,
    provide: c,
    inject: l,
    // lifecycle
    created: u,
    beforeMount: f,
    mounted: d,
    beforeUpdate: h,
    updated: b,
    activated: x,
    deactivated: w,
    beforeDestroy: y,
    beforeUnmount: K,
    destroyed: F,
    unmounted: $,
    render: A,
    renderTracked: X,
    renderTriggered: U,
    errorCaptured: Y,
    serverPrefetch: re,
    // public API
    expose: te,
    inheritAttrs: D,
    // assets
    components: m,
    directives: M,
    filters: J
  } = t;
  if (l && _v(l, n, null), i)
    for (const z in i) {
      const G = i[z];
      ve(G) && (n[z] = G.bind(r));
    }
  if (a) {
    const z = a.call(r, r);
    Me(z) && (e.data = ln(z));
  }
  if (jo = !0, o)
    for (const z in o) {
      const G = o[z], se = ve(G) ? G.bind(r, r) : ve(G.get) ? G.get.bind(r, r) : ht, N = !ve(G) && ve(G.set) ? G.set.bind(r) : ht, ue = _({
        get: se,
        set: N
      });
      Object.defineProperty(n, z, {
        enumerable: !0,
        configurable: !0,
        get: () => ue.value,
        set: (ee) => ue.value = ee
      });
    }
  if (s)
    for (const z in s)
      tu(s[z], n, r, z);
  if (c) {
    const z = ve(c) ? c.call(r) : c;
    Reflect.ownKeys(z).forEach((G) => {
      un(G, z[G]);
    });
  }
  u && ws(u, e, "c");
  function T(z, G) {
    ce(G) ? G.forEach((se) => z(se.bind(r))) : G && z(G.bind(r));
  }
  if (T(vv, f), T(pr, d), T(pv, h), T(hv, b), T(uv, x), T(fv, w), T(yv, Y), T(bv, X), T(mv, U), T(Xl, K), T(Vn, $), T(gv, re), ce(te))
    if (te.length) {
      const z = e.exposed || (e.exposed = {});
      te.forEach((G) => {
        Object.defineProperty(z, G, {
          get: () => r[G],
          set: (se) => r[G] = se
        });
      });
    } else
      e.exposed || (e.exposed = {});
  A && e.render === ht && (e.render = A), D != null && (e.inheritAttrs = D), m && (e.components = m), M && (e.directives = M);
}
function _v(e, t, r = ht) {
  ce(e) && (e = zo(e));
  for (const n in e) {
    const a = e[n];
    let o;
    Me(a) ? "default" in a ? o = Wt(
      a.from || n,
      a.default,
      !0
    ) : o = Wt(a.from || n) : o = Wt(a), Ye(o) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => o.value,
      set: (i) => o.value = i
    }) : t[n] = o;
  }
}
function ws(e, t, r) {
  mt(
    ce(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    r
  );
}
function tu(e, t, r, n) {
  const a = n.includes(".") ? Vl(r, n) : () => r[n];
  if (Le(e)) {
    const o = t[e];
    ve(o) && Be(a, o);
  } else if (ve(e))
    Be(a, e.bind(r));
  else if (Me(e))
    if (ce(e))
      e.forEach((o) => tu(o, t, r, n));
    else {
      const o = ve(e.handler) ? e.handler.bind(r) : t[e.handler];
      ve(o) && Be(a, o, e);
    }
}
function Ai(e) {
  const t = e.type, { mixins: r, extends: n } = t, {
    mixins: a,
    optionsCache: o,
    config: { optionMergeStrategies: i }
  } = e.appContext, s = o.get(t);
  let c;
  return s ? c = s : !a.length && !r && !n ? c = t : (c = {}, a.length && a.forEach(
    (l) => Ca(c, l, i, !0)
  ), Ca(c, t, i)), Me(t) && o.set(t, c), c;
}
function Ca(e, t, r, n = !1) {
  const { mixins: a, extends: o } = t;
  o && Ca(e, o, r, !0), a && a.forEach(
    (i) => Ca(e, i, r, !0)
  );
  for (const i in t)
    if (!(n && i === "expose")) {
      const s = Dv[i] || r && r[i];
      e[i] = s ? s(e[i], t[i]) : t[i];
    }
  return e;
}
const Dv = {
  data: xs,
  props: ks,
  emits: ks,
  // objects
  methods: $n,
  computed: $n,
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
  components: $n,
  directives: $n,
  // watch
  watch: Cv,
  // provide / inject
  provide: xs,
  inject: Av
};
function xs(e, t) {
  return t ? e ? function() {
    return je(
      ve(e) ? e.call(this, this) : e,
      ve(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Av(e, t) {
  return $n(zo(e), zo(t));
}
function zo(e) {
  if (ce(e)) {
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
function $n(e, t) {
  return e ? je(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ks(e, t) {
  return e ? ce(e) && ce(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : je(
    /* @__PURE__ */ Object.create(null),
    ys(e),
    ys(t ?? {})
  ) : t;
}
function Cv(e, t) {
  if (!e)
    return t;
  if (!t)
    return e;
  const r = je(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    r[n] = et(e[n], t[n]);
  return r;
}
function ru() {
  return {
    app: null,
    config: {
      isNativeTag: td,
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
let Mv = 0;
function $v(e, t) {
  return function(n, a = null) {
    ve(n) || (n = je({}, n)), a != null && !Me(a) && (a = null);
    const o = ru(), i = /* @__PURE__ */ new WeakSet();
    let s = !1;
    const c = o.app = {
      _uid: Mv++,
      _component: n,
      _props: a,
      _container: null,
      _context: o,
      _instance: null,
      version: Jv,
      get config() {
        return o.config;
      },
      set config(l) {
      },
      use(l, ...u) {
        return i.has(l) || (l && ve(l.install) ? (i.add(l), l.install(c, ...u)) : ve(l) && (i.add(l), l(c, ...u))), c;
      },
      mixin(l) {
        return o.mixins.includes(l) || o.mixins.push(l), c;
      },
      component(l, u) {
        return u ? (o.components[l] = u, c) : o.components[l];
      },
      directive(l, u) {
        return u ? (o.directives[l] = u, c) : o.directives[l];
      },
      mount(l, u, f) {
        if (!s) {
          const d = le(n, a);
          return d.appContext = o, f === !0 ? f = "svg" : f === !1 && (f = void 0), u && t ? t(d, l) : e(d, l, f), s = !0, c._container = l, l.__vue_app__ = c, eo(d.component) || d.component.proxy;
        }
      },
      unmount() {
        s && (e(null, c._container), delete c._container.__vue_app__);
      },
      provide(l, u) {
        return o.provides[l] = u, c;
      },
      runWithContext(l) {
        Ma = c;
        try {
          return l();
        } finally {
          Ma = null;
        }
      }
    };
    return c;
  };
}
let Ma = null;
function un(e, t) {
  if (He) {
    let r = He.provides;
    const n = He.parent && He.parent.provides;
    n === r && (r = He.provides = Object.create(n)), r[e] = t;
  }
}
function Wt(e, t, r = !1) {
  const n = He || Ke;
  if (n || Ma) {
    const a = n ? n.parent == null ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : Ma._context.provides;
    if (a && e in a)
      return a[e];
    if (arguments.length > 1)
      return r && ve(t) ? t.call(n && n.proxy) : t;
  }
}
function Ov(e, t, r, n = !1) {
  const a = {}, o = {};
  _a(o, Ja, 1), e.propsDefaults = /* @__PURE__ */ Object.create(null), nu(e, t, a, o);
  for (const i in e.propsOptions[0])
    i in a || (a[i] = void 0);
  r ? e.props = n ? a : Nd(a) : e.type.props ? e.props = a : e.props = o, e.attrs = o;
}
function Iv(e, t, r, n) {
  const {
    props: a,
    attrs: o,
    vnode: { patchFlag: i }
  } = e, s = ye(a), [c] = e.propsOptions;
  let l = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || i > 0) && !(i & 16)
  ) {
    if (i & 8) {
      const u = e.vnode.dynamicProps;
      for (let f = 0; f < u.length; f++) {
        let d = u[f];
        if (Va(e.emitsOptions, d))
          continue;
        const h = t[d];
        if (c)
          if (be(o, d))
            h !== o[d] && (o[d] = h, l = !0);
          else {
            const b = ft(d);
            a[b] = Ho(
              c,
              s,
              b,
              h,
              e,
              !1
            );
          }
        else
          h !== o[d] && (o[d] = h, l = !0);
      }
    }
  } else {
    nu(e, t, a, o) && (l = !0);
    let u;
    for (const f in s)
      (!t || // for camelCase
      !be(t, f) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = pt(f)) === f || !be(t, u))) && (c ? r && // for camelCase
      (r[f] !== void 0 || // for kebab-case
      r[u] !== void 0) && (a[f] = Ho(
        c,
        s,
        f,
        void 0,
        e,
        !0
      )) : delete a[f]);
    if (o !== s)
      for (const f in o)
        (!t || !be(t, f)) && (delete o[f], l = !0);
  }
  l && Ut(e, "set", "$attrs");
}
function nu(e, t, r, n) {
  const [a, o] = e.propsOptions;
  let i = !1, s;
  if (t)
    for (let c in t) {
      if (pa(c))
        continue;
      const l = t[c];
      let u;
      a && be(a, u = ft(c)) ? !o || !o.includes(u) ? r[u] = l : (s || (s = {}))[u] = l : Va(e.emitsOptions, c) || (!(c in n) || l !== n[c]) && (n[c] = l, i = !0);
    }
  if (o) {
    const c = ye(r), l = s || Ie;
    for (let u = 0; u < o.length; u++) {
      const f = o[u];
      r[f] = Ho(
        a,
        c,
        f,
        l[f],
        e,
        !be(l, f)
      );
    }
  }
  return i;
}
function Ho(e, t, r, n, a, o) {
  const i = e[r];
  if (i != null) {
    const s = be(i, "default");
    if (s && n === void 0) {
      const c = i.default;
      if (i.type !== Function && !i.skipFactory && ve(c)) {
        const { propsDefaults: l } = a;
        r in l ? n = l[r] : (en(a), n = l[r] = c.call(
          null,
          t
        ), Or());
      } else
        n = c;
    }
    i[
      0
      /* shouldCast */
    ] && (o && !s ? n = !1 : i[
      1
      /* shouldCastTrue */
    ] && (n === "" || n === pt(r)) && (n = !0));
  }
  return n;
}
function au(e, t, r = !1) {
  const n = t.propsCache, a = n.get(e);
  if (a)
    return a;
  const o = e.props, i = {}, s = [];
  let c = !1;
  if (!ve(e)) {
    const u = (f) => {
      c = !0;
      const [d, h] = au(f, t, !0);
      je(i, d), h && s.push(...h);
    };
    !r && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!o && !c)
    return Me(e) && n.set(e, Gr), Gr;
  if (ce(o))
    for (let u = 0; u < o.length; u++) {
      const f = ft(o[u]);
      _s(f) && (i[f] = Ie);
    }
  else if (o)
    for (const u in o) {
      const f = ft(u);
      if (_s(f)) {
        const d = o[u], h = i[f] = ce(d) || ve(d) ? { type: d } : je({}, d);
        if (h) {
          const b = Cs(Boolean, h.type), x = Cs(String, h.type);
          h[
            0
            /* shouldCast */
          ] = b > -1, h[
            1
            /* shouldCastTrue */
          ] = x < 0 || b < x, (b > -1 || be(h, "default")) && s.push(f);
        }
      }
    }
  const l = [i, s];
  return Me(e) && n.set(e, l), l;
}
function _s(e) {
  return e[0] !== "$";
}
function Ds(e) {
  const t = e && e.toString().match(/^\s*(function|class) (\w+)/);
  return t ? t[2] : e === null ? "null" : "";
}
function As(e, t) {
  return Ds(e) === Ds(t);
}
function Cs(e, t) {
  return ce(t) ? t.findIndex((r) => As(r, e)) : ve(t) && As(t, e) ? 0 : -1;
}
const ou = (e) => e[0] === "_" || e === "$stable", Ci = (e) => ce(e) ? e.map(Tt) : [Tt(e)], Sv = (e, t, r) => {
  if (t._n)
    return t;
  const n = Ne((...a) => Ci(t(...a)), r);
  return n._c = !1, n;
}, iu = (e, t, r) => {
  const n = e._ctx;
  for (const a in e) {
    if (ou(a))
      continue;
    const o = e[a];
    if (ve(o))
      t[a] = Sv(a, o, n);
    else if (o != null) {
      const i = Ci(o);
      t[a] = () => i;
    }
  }
}, su = (e, t) => {
  const r = Ci(t);
  e.slots.default = () => r;
}, Tv = (e, t) => {
  if (e.vnode.shapeFlag & 32) {
    const r = t._;
    r ? (e.slots = ye(t), _a(t, "_", r)) : iu(
      t,
      e.slots = {}
    );
  } else
    e.slots = {}, t && su(e, t);
  _a(e.slots, Ja, 1);
}, Pv = (e, t, r) => {
  const { vnode: n, slots: a } = e;
  let o = !0, i = Ie;
  if (n.shapeFlag & 32) {
    const s = t._;
    s ? r && s === 1 ? o = !1 : (je(a, t), !r && s === 1 && delete a._) : (o = !t.$stable, iu(t, a)), i = t;
  } else
    t && (su(e, t), i = { default: 1 });
  if (o)
    for (const s in a)
      !ou(s) && i[s] == null && delete a[s];
};
function Uo(e, t, r, n, a = !1) {
  if (ce(e)) {
    e.forEach(
      (d, h) => Uo(
        d,
        t && (ce(t) ? t[h] : t),
        r,
        n,
        a
      )
    );
    return;
  }
  if (Pn(n) && !a)
    return;
  const o = n.shapeFlag & 4 ? eo(n.component) || n.component.proxy : n.el, i = a ? null : o, { i: s, r: c } = e, l = t && t.r, u = s.refs === Ie ? s.refs = {} : s.refs, f = s.setupState;
  if (l != null && l !== c && (Le(l) ? (u[l] = null, be(f, l) && (f[l] = null)) : Ye(l) && (l.value = null)), ve(c))
    ur(c, s, 12, [i, u]);
  else {
    const d = Le(c), h = Ye(c);
    if (d || h) {
      const b = () => {
        if (e.f) {
          const x = d ? be(f, c) ? f[c] : u[c] : c.value;
          a ? ce(x) && fi(x, o) : ce(x) ? x.includes(o) || x.push(o) : d ? (u[c] = [o], be(f, c) && (f[c] = u[c])) : (c.value = [o], e.k && (u[e.k] = c.value));
        } else
          d ? (u[c] = i, be(f, c) && (f[c] = i)) : h && (c.value = i, e.k && (u[e.k] = i));
      };
      i ? (b.id = -1, ot(b, r)) : b();
    }
  }
}
const ot = nv;
function Ev(e) {
  return Yv(e);
}
function Yv(e, t) {
  const r = bl();
  r.__VUE__ = !0;
  const {
    insert: n,
    remove: a,
    patchProp: o,
    createElement: i,
    createText: s,
    createComment: c,
    setText: l,
    setElementText: u,
    parentNode: f,
    nextSibling: d,
    setScopeId: h = ht,
    insertStaticContent: b
  } = e, x = (v, g, k, O = null, C = null, B = null, W = void 0, L = null, j = !!g.dynamicChildren) => {
    if (v === g)
      return;
    v && !Dr(v, g) && (O = $e(v), ee(v, C, B, !0), v = null), g.patchFlag === -2 && (j = !1, g.dynamicChildren = null);
    const { type: S, ref: Z, shapeFlag: ae } = g;
    switch (S) {
      case qa:
        w(v, g, k, O);
        break;
      case bt:
        y(v, g, k, O);
        break;
      case yo:
        v == null && K(g, k, O, W);
        break;
      case me:
        m(
          v,
          g,
          k,
          O,
          C,
          B,
          W,
          L,
          j
        );
        break;
      default:
        ae & 1 ? A(
          v,
          g,
          k,
          O,
          C,
          B,
          W,
          L,
          j
        ) : ae & 6 ? M(
          v,
          g,
          k,
          O,
          C,
          B,
          W,
          L,
          j
        ) : (ae & 64 || ae & 128) && S.process(
          v,
          g,
          k,
          O,
          C,
          B,
          W,
          L,
          j,
          Fe
        );
    }
    Z != null && C && Uo(Z, v && v.ref, B, g || v, !g);
  }, w = (v, g, k, O) => {
    if (v == null)
      n(
        g.el = s(g.children),
        k,
        O
      );
    else {
      const C = g.el = v.el;
      g.children !== v.children && l(C, g.children);
    }
  }, y = (v, g, k, O) => {
    v == null ? n(
      g.el = c(g.children || ""),
      k,
      O
    ) : g.el = v.el;
  }, K = (v, g, k, O) => {
    [v.el, v.anchor] = b(
      v.children,
      g,
      k,
      O,
      v.el,
      v.anchor
    );
  }, F = ({ el: v, anchor: g }, k, O) => {
    let C;
    for (; v && v !== g; )
      C = d(v), n(v, k, O), v = C;
    n(g, k, O);
  }, $ = ({ el: v, anchor: g }) => {
    let k;
    for (; v && v !== g; )
      k = d(v), a(v), v = k;
    a(g);
  }, A = (v, g, k, O, C, B, W, L, j) => {
    g.type === "svg" ? W = "svg" : g.type === "math" && (W = "mathml"), v == null ? X(
      g,
      k,
      O,
      C,
      B,
      W,
      L,
      j
    ) : re(
      v,
      g,
      C,
      B,
      W,
      L,
      j
    );
  }, X = (v, g, k, O, C, B, W, L) => {
    let j, S;
    const { props: Z, shapeFlag: ae, transition: ne, dirs: ie } = v;
    if (j = v.el = i(
      v.type,
      B,
      Z && Z.is,
      Z
    ), ae & 8 ? u(j, v.children) : ae & 16 && Y(
      v.children,
      j,
      null,
      O,
      C,
      bo(v, B),
      W,
      L
    ), ie && br(v, null, O, "created"), U(j, v, v.scopeId, W, O), Z) {
      for (const he in Z)
        he !== "value" && !pa(he) && o(
          j,
          he,
          null,
          Z[he],
          B,
          v.children,
          O,
          C,
          De
        );
      "value" in Z && o(j, "value", null, Z.value, B), (S = Z.onVnodeBeforeMount) && St(S, O, v);
    }
    ie && br(v, null, O, "beforeMount");
    const fe = Nv(C, ne);
    fe && ne.beforeEnter(j), n(j, g, k), ((S = Z && Z.onVnodeMounted) || fe || ie) && ot(() => {
      S && St(S, O, v), fe && ne.enter(j), ie && br(v, null, O, "mounted");
    }, C);
  }, U = (v, g, k, O, C) => {
    if (k && h(v, k), O)
      for (let B = 0; B < O.length; B++)
        h(v, O[B]);
    if (C) {
      let B = C.subTree;
      if (g === B) {
        const W = C.vnode;
        U(
          v,
          W,
          W.scopeId,
          W.slotScopeIds,
          C.parent
        );
      }
    }
  }, Y = (v, g, k, O, C, B, W, L, j = 0) => {
    for (let S = j; S < v.length; S++) {
      const Z = v[S] = L ? ar(v[S]) : Tt(v[S]);
      x(
        null,
        Z,
        g,
        k,
        O,
        C,
        B,
        W,
        L
      );
    }
  }, re = (v, g, k, O, C, B, W) => {
    const L = g.el = v.el;
    let { patchFlag: j, dynamicChildren: S, dirs: Z } = g;
    j |= v.patchFlag & 16;
    const ae = v.props || Ie, ne = g.props || Ie;
    let ie;
    if (k && yr(k, !1), (ie = ne.onVnodeBeforeUpdate) && St(ie, k, g, v), Z && br(g, v, k, "beforeUpdate"), k && yr(k, !0), S ? te(
      v.dynamicChildren,
      S,
      L,
      k,
      O,
      bo(g, C),
      B
    ) : W || G(
      v,
      g,
      L,
      null,
      k,
      O,
      bo(g, C),
      B,
      !1
    ), j > 0) {
      if (j & 16)
        D(
          L,
          g,
          ae,
          ne,
          k,
          O,
          C
        );
      else if (j & 2 && ae.class !== ne.class && o(L, "class", null, ne.class, C), j & 4 && o(L, "style", ae.style, ne.style, C), j & 8) {
        const fe = g.dynamicProps;
        for (let he = 0; he < fe.length; he++) {
          const xe = fe[he], Ee = ae[xe], We = ne[xe];
          (We !== Ee || xe === "value") && o(
            L,
            xe,
            Ee,
            We,
            C,
            v.children,
            k,
            O,
            De
          );
        }
      }
      j & 1 && v.children !== g.children && u(L, g.children);
    } else
      !W && S == null && D(
        L,
        g,
        ae,
        ne,
        k,
        O,
        C
      );
    ((ie = ne.onVnodeUpdated) || Z) && ot(() => {
      ie && St(ie, k, g, v), Z && br(g, v, k, "updated");
    }, O);
  }, te = (v, g, k, O, C, B, W) => {
    for (let L = 0; L < g.length; L++) {
      const j = v[L], S = g[L], Z = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        j.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (j.type === me || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Dr(j, S) || // - In the case of a component, it could contain anything.
        j.shapeFlag & 70) ? f(j.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          k
        )
      );
      x(
        j,
        S,
        Z,
        null,
        O,
        C,
        B,
        W,
        !0
      );
    }
  }, D = (v, g, k, O, C, B, W) => {
    if (k !== O) {
      if (k !== Ie)
        for (const L in k)
          !pa(L) && !(L in O) && o(
            v,
            L,
            k[L],
            null,
            W,
            g.children,
            C,
            B,
            De
          );
      for (const L in O) {
        if (pa(L))
          continue;
        const j = O[L], S = k[L];
        j !== S && L !== "value" && o(
          v,
          L,
          S,
          j,
          W,
          g.children,
          C,
          B,
          De
        );
      }
      "value" in O && o(v, "value", k.value, O.value, W);
    }
  }, m = (v, g, k, O, C, B, W, L, j) => {
    const S = g.el = v ? v.el : s(""), Z = g.anchor = v ? v.anchor : s("");
    let { patchFlag: ae, dynamicChildren: ne, slotScopeIds: ie } = g;
    ie && (L = L ? L.concat(ie) : ie), v == null ? (n(S, k, O), n(Z, k, O), Y(
      g.children,
      k,
      Z,
      C,
      B,
      W,
      L,
      j
    )) : ae > 0 && ae & 64 && ne && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    v.dynamicChildren ? (te(
      v.dynamicChildren,
      ne,
      k,
      C,
      B,
      W,
      L
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (g.key != null || C && g === C.subTree) && cu(
      v,
      g,
      !0
      /* shallow */
    )) : G(
      v,
      g,
      k,
      Z,
      C,
      B,
      W,
      L,
      j
    );
  }, M = (v, g, k, O, C, B, W, L, j) => {
    g.slotScopeIds = L, v == null ? g.shapeFlag & 512 ? C.ctx.activate(
      g,
      k,
      O,
      W,
      j
    ) : J(
      g,
      k,
      O,
      C,
      B,
      W,
      j
    ) : Q(v, g, j);
  }, J = (v, g, k, O, C, B, W) => {
    const L = v.component = Hv(
      v,
      O,
      C
    );
    if (Qa(v) && (L.ctx.renderer = Fe), Wv(L), L.asyncDep) {
      if (C && C.registerDep(L, T), !v.el) {
        const j = L.subTree = le(bt);
        y(null, j, g, k);
      }
    } else
      T(
        L,
        v,
        g,
        k,
        C,
        B,
        W
      );
  }, Q = (v, g, k) => {
    const O = g.component = v.component;
    if (Jd(v, g, k))
      if (O.asyncDep && !O.asyncResolved) {
        z(O, g, k);
        return;
      } else
        O.next = g, Kd(O.update), O.effect.dirty = !0, O.update();
    else
      g.el = v.el, O.vnode = g;
  }, T = (v, g, k, O, C, B, W) => {
    const L = () => {
      if (v.isMounted) {
        let { next: Z, bu: ae, u: ne, parent: ie, vnode: fe } = v;
        {
          const Ot = lu(v);
          if (Ot) {
            Z && (Z.el = fe.el, z(v, Z, W)), Ot.asyncDep.then(() => {
              v.isUnmounted || L();
            });
            return;
          }
        }
        let he = Z, xe;
        yr(v, !1), Z ? (Z.el = fe.el, z(v, Z, W)) : Z = fe, ae && vo(ae), (xe = Z.props && Z.props.onVnodeBeforeUpdate) && St(xe, ie, Z, fe), yr(v, !0);
        const Ee = ho(v), We = v.subTree;
        v.subTree = Ee, x(
          We,
          Ee,
          // parent may have changed if it's in a teleport
          f(We.el),
          // anchor may have changed if it's in a fragment
          $e(We),
          v,
          C,
          B
        ), Z.el = Ee.el, he === null && Xd(v, Ee.el), ne && ot(ne, C), (xe = Z.props && Z.props.onVnodeUpdated) && ot(
          () => St(xe, ie, Z, fe),
          C
        );
      } else {
        let Z;
        const { el: ae, props: ne } = g, { bm: ie, m: fe, parent: he } = v, xe = Pn(g);
        if (yr(v, !1), ie && vo(ie), !xe && (Z = ne && ne.onVnodeBeforeMount) && St(Z, he, g), yr(v, !0), ae && qe) {
          const Ee = () => {
            v.subTree = ho(v), qe(
              ae,
              v.subTree,
              v,
              C,
              null
            );
          };
          xe ? g.type.__asyncLoader().then(
            // note: we are moving the render call into an async callback,
            // which means it won't track dependencies - but it's ok because
            // a server-rendered async wrapper is already in resolved state
            // and it will never need to change.
            () => !v.isUnmounted && Ee()
          ) : Ee();
        } else {
          const Ee = v.subTree = ho(v);
          x(
            null,
            Ee,
            k,
            O,
            v,
            C,
            B
          ), g.el = Ee.el;
        }
        if (fe && ot(fe, C), !xe && (Z = ne && ne.onVnodeMounted)) {
          const Ee = g;
          ot(
            () => St(Z, he, Ee),
            C
          );
        }
        (g.shapeFlag & 256 || he && Pn(he.vnode) && he.vnode.shapeFlag & 256) && v.a && ot(v.a, C), v.isMounted = !0, g = k = O = null;
      }
    }, j = v.effect = new vi(
      L,
      ht,
      () => xi(S),
      v.scope
      // track it in component's effect scope
    ), S = v.update = () => {
      j.dirty && j.run();
    };
    S.id = v.uid, yr(v, !0), S();
  }, z = (v, g, k) => {
    g.component = v;
    const O = v.vnode.props;
    v.vnode = g, v.next = null, Iv(v, g.props, O, k), Pv(v, g.children, k), Pr(), hs(v), Er();
  }, G = (v, g, k, O, C, B, W, L, j = !1) => {
    const S = v && v.children, Z = v ? v.shapeFlag : 0, ae = g.children, { patchFlag: ne, shapeFlag: ie } = g;
    if (ne > 0) {
      if (ne & 128) {
        N(
          S,
          ae,
          k,
          O,
          C,
          B,
          W,
          L,
          j
        );
        return;
      } else if (ne & 256) {
        se(
          S,
          ae,
          k,
          O,
          C,
          B,
          W,
          L,
          j
        );
        return;
      }
    }
    ie & 8 ? (Z & 16 && De(S, C, B), ae !== S && u(k, ae)) : Z & 16 ? ie & 16 ? N(
      S,
      ae,
      k,
      O,
      C,
      B,
      W,
      L,
      j
    ) : De(S, C, B, !0) : (Z & 8 && u(k, ""), ie & 16 && Y(
      ae,
      k,
      O,
      C,
      B,
      W,
      L,
      j
    ));
  }, se = (v, g, k, O, C, B, W, L, j) => {
    v = v || Gr, g = g || Gr;
    const S = v.length, Z = g.length, ae = Math.min(S, Z);
    let ne;
    for (ne = 0; ne < ae; ne++) {
      const ie = g[ne] = j ? ar(g[ne]) : Tt(g[ne]);
      x(
        v[ne],
        ie,
        k,
        null,
        C,
        B,
        W,
        L,
        j
      );
    }
    S > Z ? De(
      v,
      C,
      B,
      !0,
      !1,
      ae
    ) : Y(
      g,
      k,
      O,
      C,
      B,
      W,
      L,
      j,
      ae
    );
  }, N = (v, g, k, O, C, B, W, L, j) => {
    let S = 0;
    const Z = g.length;
    let ae = v.length - 1, ne = Z - 1;
    for (; S <= ae && S <= ne; ) {
      const ie = v[S], fe = g[S] = j ? ar(g[S]) : Tt(g[S]);
      if (Dr(ie, fe))
        x(
          ie,
          fe,
          k,
          null,
          C,
          B,
          W,
          L,
          j
        );
      else
        break;
      S++;
    }
    for (; S <= ae && S <= ne; ) {
      const ie = v[ae], fe = g[ne] = j ? ar(g[ne]) : Tt(g[ne]);
      if (Dr(ie, fe))
        x(
          ie,
          fe,
          k,
          null,
          C,
          B,
          W,
          L,
          j
        );
      else
        break;
      ae--, ne--;
    }
    if (S > ae) {
      if (S <= ne) {
        const ie = ne + 1, fe = ie < Z ? g[ie].el : O;
        for (; S <= ne; )
          x(
            null,
            g[S] = j ? ar(g[S]) : Tt(g[S]),
            k,
            fe,
            C,
            B,
            W,
            L,
            j
          ), S++;
      }
    } else if (S > ne)
      for (; S <= ae; )
        ee(v[S], C, B, !0), S++;
    else {
      const ie = S, fe = S, he = /* @__PURE__ */ new Map();
      for (S = fe; S <= ne; S++) {
        const ze = g[S] = j ? ar(g[S]) : Tt(g[S]);
        ze.key != null && he.set(ze.key, S);
      }
      let xe, Ee = 0;
      const We = ne - fe + 1;
      let Ot = !1, mr = 0;
      const It = new Array(We);
      for (S = 0; S < We; S++)
        It[S] = 0;
      for (S = ie; S <= ae; S++) {
        const ze = v[S];
        if (Ee >= We) {
          ee(ze, C, B, !0);
          continue;
        }
        let Je;
        if (ze.key != null)
          Je = he.get(ze.key);
        else
          for (xe = fe; xe <= ne; xe++)
            if (It[xe - fe] === 0 && Dr(ze, g[xe])) {
              Je = xe;
              break;
            }
        Je === void 0 ? ee(ze, C, B, !0) : (It[Je - fe] = S + 1, Je >= mr ? mr = Je : Ot = !0, x(
          ze,
          g[Je],
          k,
          null,
          C,
          B,
          W,
          L,
          j
        ), Ee++);
      }
      const Fr = Ot ? Lv(It) : Gr;
      for (xe = Fr.length - 1, S = We - 1; S >= 0; S--) {
        const ze = fe + S, Je = g[ze], E = ze + 1 < Z ? g[ze + 1].el : O;
        It[S] === 0 ? x(
          null,
          Je,
          k,
          E,
          C,
          B,
          W,
          L,
          j
        ) : Ot && (xe < 0 || S !== Fr[xe] ? ue(Je, k, E, 2) : xe--);
      }
    }
  }, ue = (v, g, k, O, C = null) => {
    const { el: B, type: W, transition: L, children: j, shapeFlag: S } = v;
    if (S & 6) {
      ue(v.component.subTree, g, k, O);
      return;
    }
    if (S & 128) {
      v.suspense.move(g, k, O);
      return;
    }
    if (S & 64) {
      W.move(v, g, k, Fe);
      return;
    }
    if (W === me) {
      n(B, g, k);
      for (let ae = 0; ae < j.length; ae++)
        ue(j[ae], g, k, O);
      n(v.anchor, g, k);
      return;
    }
    if (W === yo) {
      F(v, g, k);
      return;
    }
    if (O !== 2 && S & 1 && L)
      if (O === 0)
        L.beforeEnter(B), n(B, g, k), ot(() => L.enter(B), C);
      else {
        const { leave: ae, delayLeave: ne, afterLeave: ie } = L, fe = () => n(B, g, k), he = () => {
          ae(B, () => {
            fe(), ie && ie();
          });
        };
        ne ? ne(B, fe, he) : he();
      }
    else
      n(B, g, k);
  }, ee = (v, g, k, O = !1, C = !1) => {
    const {
      type: B,
      props: W,
      ref: L,
      children: j,
      dynamicChildren: S,
      shapeFlag: Z,
      patchFlag: ae,
      dirs: ne
    } = v;
    if (L != null && Uo(L, null, k, v, !0), Z & 256) {
      g.ctx.deactivate(v);
      return;
    }
    const ie = Z & 1 && ne, fe = !Pn(v);
    let he;
    if (fe && (he = W && W.onVnodeBeforeUnmount) && St(he, g, v), Z & 6)
      Pe(v.component, k, O);
    else {
      if (Z & 128) {
        v.suspense.unmount(k, O);
        return;
      }
      ie && br(v, null, g, "beforeUnmount"), Z & 64 ? v.type.remove(
        v,
        g,
        k,
        C,
        Fe,
        O
      ) : S && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (B !== me || ae > 0 && ae & 64) ? De(
        S,
        g,
        k,
        !1,
        !0
      ) : (B === me && ae & 384 || !C && Z & 16) && De(j, g, k), O && Se(v);
    }
    (fe && (he = W && W.onVnodeUnmounted) || ie) && ot(() => {
      he && St(he, g, v), ie && br(v, null, g, "unmounted");
    }, k);
  }, Se = (v) => {
    const { type: g, el: k, anchor: O, transition: C } = v;
    if (g === me) {
      we(k, O);
      return;
    }
    if (g === yo) {
      $(v);
      return;
    }
    const B = () => {
      a(k), C && !C.persisted && C.afterLeave && C.afterLeave();
    };
    if (v.shapeFlag & 1 && C && !C.persisted) {
      const { leave: W, delayLeave: L } = C, j = () => W(k, B);
      L ? L(v.el, B, j) : j();
    } else
      B();
  }, we = (v, g) => {
    let k;
    for (; v !== g; )
      k = d(v), a(v), v = k;
    a(g);
  }, Pe = (v, g, k) => {
    const { bum: O, scope: C, update: B, subTree: W, um: L } = v;
    O && vo(O), C.stop(), B && (B.active = !1, ee(W, v, g, k)), L && ot(L, g), ot(() => {
      v.isUnmounted = !0;
    }, g), g && g.pendingBranch && !g.isUnmounted && v.asyncDep && !v.asyncResolved && v.suspenseId === g.pendingId && (g.deps--, g.deps === 0 && g.resolve());
  }, De = (v, g, k, O = !1, C = !1, B = 0) => {
    for (let W = B; W < v.length; W++)
      ee(v[W], g, k, O, C);
  }, $e = (v) => v.shapeFlag & 6 ? $e(v.component.subTree) : v.shapeFlag & 128 ? v.suspense.next() : d(v.anchor || v.el), Re = (v, g, k) => {
    v == null ? g._vnode && ee(g._vnode, null, null, !0) : x(
      g._vnode || null,
      v,
      g,
      null,
      null,
      null,
      k
    ), hs(), jl(), g._vnode = v;
  }, Fe = {
    p: x,
    um: ee,
    m: ue,
    r: Se,
    mt: J,
    mc: Y,
    pc: G,
    pbc: te,
    n: $e,
    o: e
  };
  let lt, qe;
  return t && ([lt, qe] = t(
    Fe
  )), {
    render: Re,
    hydrate: lt,
    createApp: $v(Re, lt)
  };
}
function bo({ type: e, props: t }, r) {
  return r === "svg" && e === "foreignObject" || r === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : r;
}
function yr({ effect: e, update: t }, r) {
  e.allowRecurse = t.allowRecurse = r;
}
function Nv(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function cu(e, t, r = !1) {
  const n = e.children, a = t.children;
  if (ce(n) && ce(a))
    for (let o = 0; o < n.length; o++) {
      const i = n[o];
      let s = a[o];
      s.shapeFlag & 1 && !s.dynamicChildren && ((s.patchFlag <= 0 || s.patchFlag === 32) && (s = a[o] = ar(a[o]), s.el = i.el), r || cu(i, s)), s.type === qa && (s.el = i.el);
    }
}
function Lv(e) {
  const t = e.slice(), r = [0];
  let n, a, o, i, s;
  const c = e.length;
  for (n = 0; n < c; n++) {
    const l = e[n];
    if (l !== 0) {
      if (a = r[r.length - 1], e[a] < l) {
        t[n] = a, r.push(n);
        continue;
      }
      for (o = 0, i = r.length - 1; o < i; )
        s = o + i >> 1, e[r[s]] < l ? o = s + 1 : i = s;
      l < e[r[o]] && (o > 0 && (t[n] = r[o - 1]), r[o] = n);
    }
  }
  for (o = r.length, i = r[o - 1]; o-- > 0; )
    r[o] = i, i = t[i];
  return r;
}
function lu(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : lu(t);
}
const Rv = (e) => e.__isTeleport, me = Symbol.for("v-fgt"), qa = Symbol.for("v-txt"), bt = Symbol.for("v-cmt"), yo = Symbol.for("v-stc"), Yn = [];
let At = null;
function R(e = !1) {
  Yn.push(At = e ? null : []);
}
function Fv() {
  Yn.pop(), At = Yn[Yn.length - 1] || null;
}
let jn = 1;
function Ms(e) {
  jn += e;
}
function uu(e) {
  return e.dynamicChildren = jn > 0 ? At || Gr : null, Fv(), jn > 0 && At && At.push(e), e;
}
function V(e, t, r, n, a, o) {
  return uu(
    H(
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
  return uu(
    le(
      e,
      t,
      r,
      n,
      a,
      !0
    )
  );
}
function $a(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Dr(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Ja = "__vInternal", fu = ({ key: e }) => e ?? null, ma = ({
  ref: e,
  ref_key: t,
  ref_for: r
}) => (typeof e == "number" && (e = "" + e), e != null ? Le(e) || Ye(e) || ve(e) ? { i: Ke, r: e, k: t, f: !!r } : e : null);
function H(e, t = null, r = null, n = 0, a = null, o = e === me ? 0 : 1, i = !1, s = !1) {
  const c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && fu(t),
    ref: t && ma(t),
    scopeId: Ul,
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
  return s ? (Mi(c, r), o & 128 && e.normalize(c)) : r && (c.shapeFlag |= Le(r) ? 8 : 16), jn > 0 && // avoid a block node from tracking itself
  !i && // has current parent block
  At && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (c.patchFlag > 0 || o & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  c.patchFlag !== 32 && At.push(c), c;
}
const le = Bv;
function Bv(e, t = null, r = null, n = 0, a = null, o = !1) {
  if ((!e || e === Wl) && (e = bt), $a(e)) {
    const s = dr(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return r && Mi(s, r), jn > 0 && !o && At && (s.shapeFlag & 6 ? At[At.indexOf(e)] = s : At.push(s)), s.patchFlag |= -2, s;
  }
  if (Zv(e) && (e = e.__vccOpts), t) {
    t = Oa(t);
    let { class: s, style: c } = t;
    s && !Le(s) && (t.class = _e(s)), Me(c) && (Pl(c) && !ce(c) && (c = je({}, c)), t.style = Ht(c));
  }
  const i = Le(e) ? 1 : rv(e) ? 128 : Rv(e) ? 64 : Me(e) ? 4 : ve(e) ? 2 : 0;
  return H(
    e,
    t,
    r,
    n,
    a,
    i,
    o,
    !0
  );
}
function Oa(e) {
  return e ? Pl(e) || Ja in e ? je({}, e) : e : null;
}
function dr(e, t, r = !1) {
  const { props: n, ref: a, patchFlag: o, children: i } = e, s = t ? Yr(n || {}, t) : n;
  return {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: s,
    key: s && fu(s),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      r && a ? ce(a) ? a.concat(ma(t)) : [a, ma(t)] : ma(t)
    ) : a,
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
    patchFlag: t && e.type !== me ? o === -1 ? 16 : o | 16 : o,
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
    ssContent: e.ssContent && dr(e.ssContent),
    ssFallback: e.ssFallback && dr(e.ssFallback),
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
}
function Kt(e = " ", t = 0) {
  return le(qa, null, e, t);
}
function Ce(e = "", t = !1) {
  return t ? (R(), Ge(bt, null, e)) : le(bt, null, e);
}
function Tt(e) {
  return e == null || typeof e == "boolean" ? le(bt) : ce(e) ? le(
    me,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : typeof e == "object" ? ar(e) : le(qa, null, String(e));
}
function ar(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : dr(e);
}
function Mi(e, t) {
  let r = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (ce(t))
    r = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const a = t.default;
      a && (a._c && (a._d = !1), Mi(e, a()), a._c && (a._d = !0));
      return;
    } else {
      r = 32;
      const a = t._;
      !a && !(Ja in t) ? t._ctx = Ke : a === 3 && Ke && (Ke.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else
    ve(t) ? (t = { default: t, _ctx: Ke }, r = 32) : (t = String(t), n & 64 ? (r = 16, t = [Kt(t)]) : r = 8);
  e.children = t, e.shapeFlag |= r;
}
function Yr(...e) {
  const t = {};
  for (let r = 0; r < e.length; r++) {
    const n = e[r];
    for (const a in n)
      if (a === "class")
        t.class !== n.class && (t.class = _e([t.class, n.class]));
      else if (a === "style")
        t.style = Ht([t.style, n.style]);
      else if (za(a)) {
        const o = t[a], i = n[a];
        i && o !== i && !(ce(o) && o.includes(i)) && (t[a] = o ? [].concat(o, i) : i);
      } else
        a !== "" && (t[a] = n[a]);
  }
  return t;
}
function St(e, t, r, n = null) {
  mt(e, t, 7, [
    r,
    n
  ]);
}
const jv = ru();
let zv = 0;
function Hv(e, t, r) {
  const n = e.type, a = (t ? t.appContext : e.appContext) || jv, o = {
    uid: zv++,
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
    scope: new vd(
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
    propsOptions: au(n, a),
    emitsOptions: Hl(n, a),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Ie,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: Ie,
    data: Ie,
    props: Ie,
    attrs: Ie,
    slots: Ie,
    refs: Ie,
    setupState: Ie,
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
  return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = Qd.bind(null, o), e.ce && e.ce(o), o;
}
let He = null;
const Uv = () => He || Ke;
let $i, Wo;
{
  const e = bl(), t = (r, n) => {
    let a;
    return (a = e[r]) || (a = e[r] = []), a.push(n), (o) => {
      a.length > 1 ? a.forEach((i) => i(o)) : a[0](o);
    };
  };
  $i = t(
    "__VUE_INSTANCE_SETTERS__",
    (r) => He = r
  ), Wo = t(
    "__VUE_SSR_SETTERS__",
    (r) => Xa = r
  );
}
const en = (e) => {
  $i(e), e.scope.on();
}, Or = () => {
  He && He.scope.off(), $i(null);
};
function du(e) {
  return e.vnode.shapeFlag & 4;
}
let Xa = !1;
function Wv(e, t = !1) {
  t && Wo(t);
  const { props: r, children: n } = e.vnode, a = du(e);
  Ov(e, r, a, t), Tv(e, n);
  const o = a ? Kv(e, t) : void 0;
  return t && Wo(!1), o;
}
function Kv(e, t) {
  const r = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = El(new Proxy(e.ctx, xv));
  const { setup: n } = r;
  if (n) {
    const a = e.setupContext = n.length > 1 ? Vv(e) : null;
    en(e), Pr();
    const o = ur(
      n,
      e,
      0,
      [
        e.props,
        a
      ]
    );
    if (Er(), Or(), hl(o)) {
      if (o.then(Or, Or), t)
        return o.then((i) => {
          $s(e, i, t);
        }).catch((i) => {
          Ga(i, e, 0);
        });
      e.asyncDep = o;
    } else
      $s(e, o, t);
  } else
    vu(e, t);
}
function $s(e, t, r) {
  ve(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Me(t) && (e.setupState = Ll(t)), vu(e, r);
}
let Os;
function vu(e, t, r) {
  const n = e.type;
  if (!e.render) {
    if (!t && Os && !n.render) {
      const a = n.template || Ai(e).template;
      if (a) {
        const { isCustomElement: o, compilerOptions: i } = e.appContext.config, { delimiters: s, compilerOptions: c } = n, l = je(
          je(
            {
              isCustomElement: o,
              delimiters: s
            },
            i
          ),
          c
        );
        n.render = Os(a, l);
      }
    }
    e.render = n.render || ht;
  }
  {
    en(e), Pr();
    try {
      kv(e);
    } finally {
      Er(), Or();
    }
  }
}
function Gv(e) {
  return e.attrsProxy || (e.attrsProxy = new Proxy(
    e.attrs,
    {
      get(t, r) {
        return ct(e, "get", "$attrs"), t[r];
      }
    }
  ));
}
function Vv(e) {
  const t = (r) => {
    e.exposed = r || {};
  };
  return {
    get attrs() {
      return Gv(e);
    },
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function eo(e) {
  if (e.exposed)
    return e.exposeProxy || (e.exposeProxy = new Proxy(Ll(El(e.exposed)), {
      get(t, r) {
        if (r in t)
          return t[r];
        if (r in En)
          return En[r](e);
      },
      has(t, r) {
        return r in t || r in En;
      }
    }));
}
function Qv(e, t = !0) {
  return ve(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Zv(e) {
  return ve(e) && "__vccOpts" in e;
}
const _ = (e, t) => Ld(e, t, Xa);
function qv(e, t, r) {
  const n = arguments.length;
  return n === 2 ? Me(t) && !ce(t) ? $a(t) ? le(e, null, [t]) : le(e, t) : le(e, null, t) : (n > 3 ? r = Array.prototype.slice.call(arguments, 2) : n === 3 && $a(r) && (r = [r]), le(e, t, r));
}
const Jv = "3.4.3", Xv = "http://www.w3.org/2000/svg", ep = "http://www.w3.org/1998/Math/MathML", or = typeof document < "u" ? document : null, Is = or && /* @__PURE__ */ or.createElement("template"), tp = {
  insert: (e, t, r) => {
    t.insertBefore(e, r || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, r, n) => {
    const a = t === "svg" ? or.createElementNS(Xv, e) : t === "mathml" ? or.createElementNS(ep, e) : or.createElement(e, r ? { is: r } : void 0);
    return e === "select" && n && n.multiple != null && a.setAttribute("multiple", n.multiple), a;
  },
  createText: (e) => or.createTextNode(e),
  createComment: (e) => or.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => or.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, r, n, a, o) {
    const i = r ? r.previousSibling : t.lastChild;
    if (a && (a === o || a.nextSibling))
      for (; t.insertBefore(a.cloneNode(!0), r), !(a === o || !(a = a.nextSibling)); )
        ;
    else {
      Is.innerHTML = n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e;
      const s = Is.content;
      if (n === "svg" || n === "mathml") {
        const c = s.firstChild;
        for (; c.firstChild; )
          s.appendChild(c.firstChild);
        s.removeChild(c);
      }
      t.insertBefore(s, r);
    }
    return [
      // first
      i ? i.nextSibling : t.firstChild,
      // last
      r ? r.previousSibling : t.lastChild
    ];
  }
}, er = "transition", xn = "animation", zn = Symbol("_vtc"), to = (e, { slots: t }) => qv(lv, rp(e), t);
to.displayName = "Transition";
const pu = {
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
to.props = /* @__PURE__ */ je(
  {},
  Ql,
  pu
);
const wr = (e, t = []) => {
  ce(e) ? e.forEach((r) => r(...t)) : e && e(...t);
}, Ss = (e) => e ? ce(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function rp(e) {
  const t = {};
  for (const m in e)
    m in pu || (t[m] = e[m]);
  if (e.css === !1)
    return t;
  const {
    name: r = "v",
    type: n,
    duration: a,
    enterFromClass: o = `${r}-enter-from`,
    enterActiveClass: i = `${r}-enter-active`,
    enterToClass: s = `${r}-enter-to`,
    appearFromClass: c = o,
    appearActiveClass: l = i,
    appearToClass: u = s,
    leaveFromClass: f = `${r}-leave-from`,
    leaveActiveClass: d = `${r}-leave-active`,
    leaveToClass: h = `${r}-leave-to`
  } = e, b = np(a), x = b && b[0], w = b && b[1], {
    onBeforeEnter: y,
    onEnter: K,
    onEnterCancelled: F,
    onLeave: $,
    onLeaveCancelled: A,
    onBeforeAppear: X = y,
    onAppear: U = K,
    onAppearCancelled: Y = F
  } = t, re = (m, M, J) => {
    xr(m, M ? u : s), xr(m, M ? l : i), J && J();
  }, te = (m, M) => {
    m._isLeaving = !1, xr(m, f), xr(m, h), xr(m, d), M && M();
  }, D = (m) => (M, J) => {
    const Q = m ? U : K, T = () => re(M, m, J);
    wr(Q, [M, T]), Ts(() => {
      xr(M, m ? c : o), tr(M, m ? u : s), Ss(Q) || Ps(M, n, x, T);
    });
  };
  return je(t, {
    onBeforeEnter(m) {
      wr(y, [m]), tr(m, o), tr(m, i);
    },
    onBeforeAppear(m) {
      wr(X, [m]), tr(m, c), tr(m, l);
    },
    onEnter: D(!1),
    onAppear: D(!0),
    onLeave(m, M) {
      m._isLeaving = !0;
      const J = () => te(m, M);
      tr(m, f), ip(), tr(m, d), Ts(() => {
        m._isLeaving && (xr(m, f), tr(m, h), Ss($) || Ps(m, n, w, J));
      }), wr($, [m, J]);
    },
    onEnterCancelled(m) {
      re(m, !1), wr(F, [m]);
    },
    onAppearCancelled(m) {
      re(m, !0), wr(Y, [m]);
    },
    onLeaveCancelled(m) {
      te(m), wr(A, [m]);
    }
  });
}
function np(e) {
  if (e == null)
    return null;
  if (Me(e))
    return [wo(e.enter), wo(e.leave)];
  {
    const t = wo(e);
    return [t, t];
  }
}
function wo(e) {
  return To(e);
}
function tr(e, t) {
  t.split(/\s+/).forEach((r) => r && e.classList.add(r)), (e[zn] || (e[zn] = /* @__PURE__ */ new Set())).add(t);
}
function xr(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.remove(n));
  const r = e[zn];
  r && (r.delete(t), r.size || (e[zn] = void 0));
}
function Ts(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let ap = 0;
function Ps(e, t, r, n) {
  const a = e._endId = ++ap, o = () => {
    a === e._endId && n();
  };
  if (r)
    return setTimeout(o, r);
  const { type: i, timeout: s, propCount: c } = op(e, t);
  if (!i)
    return n();
  const l = i + "end";
  let u = 0;
  const f = () => {
    e.removeEventListener(l, d), o();
  }, d = (h) => {
    h.target === e && ++u >= c && f();
  };
  setTimeout(() => {
    u < c && f();
  }, s + 1), e.addEventListener(l, d);
}
function op(e, t) {
  const r = window.getComputedStyle(e), n = (b) => (r[b] || "").split(", "), a = n(`${er}Delay`), o = n(`${er}Duration`), i = Es(a, o), s = n(`${xn}Delay`), c = n(`${xn}Duration`), l = Es(s, c);
  let u = null, f = 0, d = 0;
  t === er ? i > 0 && (u = er, f = i, d = o.length) : t === xn ? l > 0 && (u = xn, f = l, d = c.length) : (f = Math.max(i, l), u = f > 0 ? i > l ? er : xn : null, d = u ? u === er ? o.length : c.length : 0);
  const h = u === er && /\b(transform|all)(,|$)/.test(
    n(`${er}Property`).toString()
  );
  return {
    type: u,
    timeout: f,
    propCount: d,
    hasTransform: h
  };
}
function Es(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((r, n) => Ys(r) + Ys(e[n])));
}
function Ys(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function ip() {
  return document.body.offsetHeight;
}
function sp(e, t, r) {
  const n = e[zn];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : r ? e.setAttribute("class", t) : e.className = t;
}
const Oi = Symbol("_vod"), ca = {
  beforeMount(e, { value: t }, { transition: r }) {
    e[Oi] = e.style.display === "none" ? "" : e.style.display, r && t ? r.beforeEnter(e) : kn(e, t);
  },
  mounted(e, { value: t }, { transition: r }) {
    r && t && r.enter(e);
  },
  updated(e, { value: t, oldValue: r }, { transition: n }) {
    !t != !r && (n ? t ? (n.beforeEnter(e), kn(e, !0), n.enter(e)) : n.leave(e, () => {
      kn(e, !1);
    }) : kn(e, t));
  },
  beforeUnmount(e, { value: t }) {
    kn(e, t);
  }
};
function kn(e, t) {
  e.style.display = t ? e[Oi] : "none";
}
const cp = Symbol("");
function lp(e, t, r) {
  const n = e.style, a = Le(r);
  if (r && !a) {
    if (t && !Le(t))
      for (const o in t)
        r[o] == null && Ko(n, o, "");
    for (const o in r)
      Ko(n, o, r[o]);
  } else {
    const o = n.display;
    if (a) {
      if (t !== r) {
        const i = n[cp];
        i && (r += ";" + i), n.cssText = r;
      }
    } else
      t && e.removeAttribute("style");
    Oi in e && (n.display = o);
  }
}
const Ns = /\s*!important$/;
function Ko(e, t, r) {
  if (ce(r))
    r.forEach((n) => Ko(e, t, n));
  else if (r == null && (r = ""), t.startsWith("--"))
    e.setProperty(t, r);
  else {
    const n = up(e, t);
    Ns.test(r) ? e.setProperty(
      pt(n),
      r.replace(Ns, ""),
      "important"
    ) : e[n] = r;
  }
}
const Ls = ["Webkit", "Moz", "ms"], xo = {};
function up(e, t) {
  const r = xo[t];
  if (r)
    return r;
  let n = ft(t);
  if (n !== "filter" && n in e)
    return xo[t] = n;
  n = Wa(n);
  for (let a = 0; a < Ls.length; a++) {
    const o = Ls[a] + n;
    if (o in e)
      return xo[t] = o;
  }
  return t;
}
const Rs = "http://www.w3.org/1999/xlink";
function fp(e, t, r, n, a) {
  if (n && t.startsWith("xlink:"))
    r == null ? e.removeAttributeNS(Rs, t.slice(6, t.length)) : e.setAttributeNS(Rs, t, r);
  else {
    const o = dd(t);
    r == null || o && !yl(r) ? e.removeAttribute(t) : e.setAttribute(t, o ? "" : r);
  }
}
function dp(e, t, r, n, a, o, i) {
  if (t === "innerHTML" || t === "textContent") {
    n && i(n, a, o), e[t] = r ?? "";
    return;
  }
  const s = e.tagName;
  if (t === "value" && s !== "PROGRESS" && // custom elements may use _value internally
  !s.includes("-")) {
    e._value = r;
    const l = s === "OPTION" ? e.getAttribute("value") : e.value, u = r ?? "";
    l !== u && (e.value = u), r == null && e.removeAttribute(t);
    return;
  }
  let c = !1;
  if (r === "" || r == null) {
    const l = typeof e[t];
    l === "boolean" ? r = yl(r) : r == null && l === "string" ? (r = "", c = !0) : l === "number" && (r = 0, c = !0);
  }
  try {
    e[t] = r;
  } catch {
  }
  c && e.removeAttribute(t);
}
function vp(e, t, r, n) {
  e.addEventListener(t, r, n);
}
function pp(e, t, r, n) {
  e.removeEventListener(t, r, n);
}
const Fs = Symbol("_vei");
function hp(e, t, r, n, a = null) {
  const o = e[Fs] || (e[Fs] = {}), i = o[t];
  if (n && i)
    i.value = n;
  else {
    const [s, c] = gp(t);
    if (n) {
      const l = o[t] = yp(n, a);
      vp(e, s, l, c);
    } else
      i && (pp(e, s, i, c), o[t] = void 0);
  }
}
const Bs = /(?:Once|Passive|Capture)$/;
function gp(e) {
  let t;
  if (Bs.test(e)) {
    t = {};
    let n;
    for (; n = e.match(Bs); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : pt(e.slice(2)), t];
}
let ko = 0;
const mp = /* @__PURE__ */ Promise.resolve(), bp = () => ko || (mp.then(() => ko = 0), ko = Date.now());
function yp(e, t) {
  const r = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= r.attached)
      return;
    mt(
      wp(n, r.value),
      t,
      5,
      [n]
    );
  };
  return r.value = e, r.attached = bp(), r;
}
function wp(e, t) {
  if (ce(t)) {
    const r = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      r.call(e), e._stopped = !0;
    }, t.map((n) => (a) => !a._stopped && n && n(a));
  } else
    return t;
}
const js = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, xp = (e, t, r, n, a, o, i, s, c) => {
  const l = a === "svg";
  t === "class" ? sp(e, n, l) : t === "style" ? lp(e, r, n) : za(t) ? ui(t) || hp(e, t, r, n, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : kp(e, t, n, l)) ? dp(
    e,
    t,
    n,
    o,
    i,
    s,
    c
  ) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), fp(e, t, n, l));
};
function kp(e, t, r, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && js(t) && ve(r));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const a = e.tagName;
    if (a === "IMG" || a === "VIDEO" || a === "CANVAS" || a === "SOURCE")
      return !1;
  }
  return js(t) && Le(r) ? !1 : t in e;
}
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function hu(e, t) {
  const r = /* @__PURE__ */ Ue(e);
  class n extends Ii {
    constructor(o) {
      super(r, o, t);
    }
  }
  return n.def = r, n;
}
const _p = typeof HTMLElement < "u" ? HTMLElement : class {
};
class Ii extends _p {
  constructor(t, r = {}, n) {
    super(), this._def = t, this._props = r, this._instance = null, this._connected = !1, this._resolved = !1, this._numberProps = null, this._ob = null, this.shadowRoot && n ? n(this._createVNode(), this.shadowRoot) : (this.attachShadow({ mode: "open" }), this._def.__asyncLoader || this._resolveProps(this._def));
  }
  connectedCallback() {
    this._connected = !0, this._instance || (this._resolved ? this._update() : this._resolveDef());
  }
  disconnectedCallback() {
    this._connected = !1, this._ob && (this._ob.disconnect(), this._ob = null), Ar(() => {
      this._connected || (Us(null, this.shadowRoot), this._instance = null);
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
      const { props: o, styles: i } = n;
      let s;
      if (o && !ce(o))
        for (const c in o) {
          const l = o[c];
          (l === Number || l && l.type === Number) && (c in this._props && (this._props[c] = To(this._props[c])), (s || (s = /* @__PURE__ */ Object.create(null)))[ft(c)] = !0);
        }
      this._numberProps = s, a && this._resolveProps(n), this._applyStyles(i), this._update();
    }, r = this._def.__asyncLoader;
    r ? r().then((n) => t(n, !0)) : t(this._def);
  }
  _resolveProps(t) {
    const { props: r } = t, n = ce(r) ? r : Object.keys(r || {});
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
    this._numberProps && this._numberProps[n] && (r = To(r)), this._setProp(n, r, !1);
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
    Us(this._createVNode(), this.shadowRoot);
  }
  _createVNode() {
    const t = le(this._def, je({}, this._props));
    return this._instance || (t.ce = (r) => {
      this._instance = r, r.isCE = !0;
      const n = (o, i) => {
        this.dispatchEvent(
          new CustomEvent(o, {
            detail: i
          })
        );
      };
      r.emit = (o, ...i) => {
        n(o, i), pt(o) !== o && n(pt(o), i);
      };
      let a = this;
      for (; a = a && (a.parentNode || a.host); )
        if (a instanceof Ii) {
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
const Dp = ["ctrl", "shift", "alt", "meta"], Ap = {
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
  exact: (e, t) => Dp.some((r) => e[`${r}Key`] && !t.includes(r))
}, Cp = (e, t) => {
  const r = e._withMods || (e._withMods = {}), n = t.join(".");
  return r[n] || (r[n] = (a, ...o) => {
    for (let i = 0; i < t.length; i++) {
      const s = Ap[t[i]];
      if (s && s(a, t))
        return;
    }
    return e(a, ...o);
  });
}, Mp = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, zs = (e, t) => {
  const r = e._withKeys || (e._withKeys = {}), n = t.join(".");
  return r[n] || (r[n] = (a) => {
    if (!("key" in a))
      return;
    const o = pt(a.key);
    if (t.some((i) => i === o || Mp[i] === o))
      return e(a);
  });
}, $p = /* @__PURE__ */ je({ patchProp: xp }, tp);
let Hs;
function Op() {
  return Hs || (Hs = Ev($p));
}
const Us = (...e) => {
  Op().render(...e);
};
var it = "top", xt = "bottom", kt = "right", st = "left", Si = "auto", Zn = [it, xt, kt, st], tn = "start", Hn = "end", Ip = "clippingParents", gu = "viewport", _n = "popper", Sp = "reference", Ws = /* @__PURE__ */ Zn.reduce(function(e, t) {
  return e.concat([t + "-" + tn, t + "-" + Hn]);
}, []), mu = /* @__PURE__ */ [].concat(Zn, [Si]).reduce(function(e, t) {
  return e.concat([t, t + "-" + tn, t + "-" + Hn]);
}, []), Tp = "beforeRead", Pp = "read", Ep = "afterRead", Yp = "beforeMain", Np = "main", Lp = "afterMain", Rp = "beforeWrite", Fp = "write", Bp = "afterWrite", jp = [Tp, Pp, Ep, Yp, Np, Lp, Rp, Fp, Bp];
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
function Sr(e) {
  var t = dt(e).Element;
  return e instanceof t || e instanceof Element;
}
function yt(e) {
  var t = dt(e).HTMLElement;
  return e instanceof t || e instanceof HTMLElement;
}
function Ti(e) {
  if (typeof ShadowRoot > "u")
    return !1;
  var t = dt(e).ShadowRoot;
  return e instanceof t || e instanceof ShadowRoot;
}
function zp(e) {
  var t = e.state;
  Object.keys(t.elements).forEach(function(r) {
    var n = t.styles[r] || {}, a = t.attributes[r] || {}, o = t.elements[r];
    !yt(o) || !Lt(o) || (Object.assign(o.style, n), Object.keys(a).forEach(function(i) {
      var s = a[i];
      s === !1 ? o.removeAttribute(i) : o.setAttribute(i, s === !0 ? "" : s);
    }));
  });
}
function Hp(e) {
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
      var a = t.elements[n], o = t.attributes[n] || {}, i = Object.keys(t.styles.hasOwnProperty(n) ? t.styles[n] : r[n]), s = i.reduce(function(c, l) {
        return c[l] = "", c;
      }, {});
      !yt(a) || !Lt(a) || (Object.assign(a.style, s), Object.keys(o).forEach(function(c) {
        a.removeAttribute(c);
      }));
    });
  };
}
const Up = {
  name: "applyStyles",
  enabled: !0,
  phase: "write",
  fn: zp,
  effect: Hp,
  requires: ["computeStyles"]
};
function Nt(e) {
  return e.split("-")[0];
}
var Ir = Math.max, Ia = Math.min, rn = Math.round;
function Go() {
  var e = navigator.userAgentData;
  return e != null && e.brands && Array.isArray(e.brands) ? e.brands.map(function(t) {
    return t.brand + "/" + t.version;
  }).join(" ") : navigator.userAgent;
}
function bu() {
  return !/^((?!chrome|android).)*safari/i.test(Go());
}
function nn(e, t, r) {
  t === void 0 && (t = !1), r === void 0 && (r = !1);
  var n = e.getBoundingClientRect(), a = 1, o = 1;
  t && yt(e) && (a = e.offsetWidth > 0 && rn(n.width) / e.offsetWidth || 1, o = e.offsetHeight > 0 && rn(n.height) / e.offsetHeight || 1);
  var i = Sr(e) ? dt(e) : window, s = i.visualViewport, c = !bu() && r, l = (n.left + (c && s ? s.offsetLeft : 0)) / a, u = (n.top + (c && s ? s.offsetTop : 0)) / o, f = n.width / a, d = n.height / o;
  return {
    width: f,
    height: d,
    top: u,
    right: l + f,
    bottom: u + d,
    left: l,
    x: l,
    y: u
  };
}
function Pi(e) {
  var t = nn(e), r = e.offsetWidth, n = e.offsetHeight;
  return Math.abs(t.width - r) <= 1 && (r = t.width), Math.abs(t.height - n) <= 1 && (n = t.height), {
    x: e.offsetLeft,
    y: e.offsetTop,
    width: r,
    height: n
  };
}
function yu(e, t) {
  var r = t.getRootNode && t.getRootNode();
  if (e.contains(t))
    return !0;
  if (r && Ti(r)) {
    var n = t;
    do {
      if (n && e.isSameNode(n))
        return !0;
      n = n.parentNode || n.host;
    } while (n);
  }
  return !1;
}
function Gt(e) {
  return dt(e).getComputedStyle(e);
}
function Wp(e) {
  return ["table", "td", "th"].indexOf(Lt(e)) >= 0;
}
function hr(e) {
  return ((Sr(e) ? e.ownerDocument : (
    // $FlowFixMe[prop-missing]
    e.document
  )) || window.document).documentElement;
}
function ro(e) {
  return Lt(e) === "html" ? e : (
    // this is a quicker (but less type safe) way to save quite some bytes from the bundle
    // $FlowFixMe[incompatible-return]
    // $FlowFixMe[prop-missing]
    e.assignedSlot || // step into the shadow DOM of the parent of a slotted node
    e.parentNode || // DOM Element detected
    (Ti(e) ? e.host : null) || // ShadowRoot detected
    // $FlowFixMe[incompatible-call]: HTMLElement is a Node
    hr(e)
  );
}
function Ks(e) {
  return !yt(e) || // https://github.com/popperjs/popper-core/issues/837
  Gt(e).position === "fixed" ? null : e.offsetParent;
}
function Kp(e) {
  var t = /firefox/i.test(Go()), r = /Trident/i.test(Go());
  if (r && yt(e)) {
    var n = Gt(e);
    if (n.position === "fixed")
      return null;
  }
  var a = ro(e);
  for (Ti(a) && (a = a.host); yt(a) && ["html", "body"].indexOf(Lt(a)) < 0; ) {
    var o = Gt(a);
    if (o.transform !== "none" || o.perspective !== "none" || o.contain === "paint" || ["transform", "perspective"].indexOf(o.willChange) !== -1 || t && o.willChange === "filter" || t && o.filter && o.filter !== "none")
      return a;
    a = a.parentNode;
  }
  return null;
}
function qn(e) {
  for (var t = dt(e), r = Ks(e); r && Wp(r) && Gt(r).position === "static"; )
    r = Ks(r);
  return r && (Lt(r) === "html" || Lt(r) === "body" && Gt(r).position === "static") ? t : r || Kp(e) || t;
}
function Ei(e) {
  return ["top", "bottom"].indexOf(e) >= 0 ? "x" : "y";
}
function Nn(e, t, r) {
  return Ir(e, Ia(t, r));
}
function Gp(e, t, r) {
  var n = Nn(e, t, r);
  return n > r ? r : n;
}
function wu() {
  return {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0
  };
}
function xu(e) {
  return Object.assign({}, wu(), e);
}
function ku(e, t) {
  return t.reduce(function(r, n) {
    return r[n] = e, r;
  }, {});
}
var Vp = function(t, r) {
  return t = typeof t == "function" ? t(Object.assign({}, r.rects, {
    placement: r.placement
  })) : t, xu(typeof t != "number" ? t : ku(t, Zn));
};
function Qp(e) {
  var t, r = e.state, n = e.name, a = e.options, o = r.elements.arrow, i = r.modifiersData.popperOffsets, s = Nt(r.placement), c = Ei(s), l = [st, kt].indexOf(s) >= 0, u = l ? "height" : "width";
  if (!(!o || !i)) {
    var f = Vp(a.padding, r), d = Pi(o), h = c === "y" ? it : st, b = c === "y" ? xt : kt, x = r.rects.reference[u] + r.rects.reference[c] - i[c] - r.rects.popper[u], w = i[c] - r.rects.reference[c], y = qn(o), K = y ? c === "y" ? y.clientHeight || 0 : y.clientWidth || 0 : 0, F = x / 2 - w / 2, $ = f[h], A = K - d[u] - f[b], X = K / 2 - d[u] / 2 + F, U = Nn($, X, A), Y = c;
    r.modifiersData[n] = (t = {}, t[Y] = U, t.centerOffset = U - X, t);
  }
}
function Zp(e) {
  var t = e.state, r = e.options, n = r.element, a = n === void 0 ? "[data-popper-arrow]" : n;
  a != null && (typeof a == "string" && (a = t.elements.popper.querySelector(a), !a) || yu(t.elements.popper, a) && (t.elements.arrow = a));
}
const qp = {
  name: "arrow",
  enabled: !0,
  phase: "main",
  fn: Qp,
  effect: Zp,
  requires: ["popperOffsets"],
  requiresIfExists: ["preventOverflow"]
};
function an(e) {
  return e.split("-")[1];
}
var Jp = {
  top: "auto",
  right: "auto",
  bottom: "auto",
  left: "auto"
};
function Xp(e, t) {
  var r = e.x, n = e.y, a = t.devicePixelRatio || 1;
  return {
    x: rn(r * a) / a || 0,
    y: rn(n * a) / a || 0
  };
}
function Gs(e) {
  var t, r = e.popper, n = e.popperRect, a = e.placement, o = e.variation, i = e.offsets, s = e.position, c = e.gpuAcceleration, l = e.adaptive, u = e.roundOffsets, f = e.isFixed, d = i.x, h = d === void 0 ? 0 : d, b = i.y, x = b === void 0 ? 0 : b, w = typeof u == "function" ? u({
    x: h,
    y: x
  }) : {
    x: h,
    y: x
  };
  h = w.x, x = w.y;
  var y = i.hasOwnProperty("x"), K = i.hasOwnProperty("y"), F = st, $ = it, A = window;
  if (l) {
    var X = qn(r), U = "clientHeight", Y = "clientWidth";
    if (X === dt(r) && (X = hr(r), Gt(X).position !== "static" && s === "absolute" && (U = "scrollHeight", Y = "scrollWidth")), X = X, a === it || (a === st || a === kt) && o === Hn) {
      $ = xt;
      var re = f && X === A && A.visualViewport ? A.visualViewport.height : (
        // $FlowFixMe[prop-missing]
        X[U]
      );
      x -= re - n.height, x *= c ? 1 : -1;
    }
    if (a === st || (a === it || a === xt) && o === Hn) {
      F = kt;
      var te = f && X === A && A.visualViewport ? A.visualViewport.width : (
        // $FlowFixMe[prop-missing]
        X[Y]
      );
      h -= te - n.width, h *= c ? 1 : -1;
    }
  }
  var D = Object.assign({
    position: s
  }, l && Jp), m = u === !0 ? Xp({
    x: h,
    y: x
  }, dt(r)) : {
    x: h,
    y: x
  };
  if (h = m.x, x = m.y, c) {
    var M;
    return Object.assign({}, D, (M = {}, M[$] = K ? "0" : "", M[F] = y ? "0" : "", M.transform = (A.devicePixelRatio || 1) <= 1 ? "translate(" + h + "px, " + x + "px)" : "translate3d(" + h + "px, " + x + "px, 0)", M));
  }
  return Object.assign({}, D, (t = {}, t[$] = K ? x + "px" : "", t[F] = y ? h + "px" : "", t.transform = "", t));
}
function eh(e) {
  var t = e.state, r = e.options, n = r.gpuAcceleration, a = n === void 0 ? !0 : n, o = r.adaptive, i = o === void 0 ? !0 : o, s = r.roundOffsets, c = s === void 0 ? !0 : s, l = {
    placement: Nt(t.placement),
    variation: an(t.placement),
    popper: t.elements.popper,
    popperRect: t.rects.popper,
    gpuAcceleration: a,
    isFixed: t.options.strategy === "fixed"
  };
  t.modifiersData.popperOffsets != null && (t.styles.popper = Object.assign({}, t.styles.popper, Gs(Object.assign({}, l, {
    offsets: t.modifiersData.popperOffsets,
    position: t.options.strategy,
    adaptive: i,
    roundOffsets: c
  })))), t.modifiersData.arrow != null && (t.styles.arrow = Object.assign({}, t.styles.arrow, Gs(Object.assign({}, l, {
    offsets: t.modifiersData.arrow,
    position: "absolute",
    adaptive: !1,
    roundOffsets: c
  })))), t.attributes.popper = Object.assign({}, t.attributes.popper, {
    "data-popper-placement": t.placement
  });
}
const th = {
  name: "computeStyles",
  enabled: !0,
  phase: "beforeWrite",
  fn: eh,
  data: {}
};
var la = {
  passive: !0
};
function rh(e) {
  var t = e.state, r = e.instance, n = e.options, a = n.scroll, o = a === void 0 ? !0 : a, i = n.resize, s = i === void 0 ? !0 : i, c = dt(t.elements.popper), l = [].concat(t.scrollParents.reference, t.scrollParents.popper);
  return o && l.forEach(function(u) {
    u.addEventListener("scroll", r.update, la);
  }), s && c.addEventListener("resize", r.update, la), function() {
    o && l.forEach(function(u) {
      u.removeEventListener("scroll", r.update, la);
    }), s && c.removeEventListener("resize", r.update, la);
  };
}
const nh = {
  name: "eventListeners",
  enabled: !0,
  phase: "write",
  fn: function() {
  },
  effect: rh,
  data: {}
};
var ah = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function ba(e) {
  return e.replace(/left|right|bottom|top/g, function(t) {
    return ah[t];
  });
}
var oh = {
  start: "end",
  end: "start"
};
function Vs(e) {
  return e.replace(/start|end/g, function(t) {
    return oh[t];
  });
}
function Yi(e) {
  var t = dt(e), r = t.pageXOffset, n = t.pageYOffset;
  return {
    scrollLeft: r,
    scrollTop: n
  };
}
function Ni(e) {
  return nn(hr(e)).left + Yi(e).scrollLeft;
}
function ih(e, t) {
  var r = dt(e), n = hr(e), a = r.visualViewport, o = n.clientWidth, i = n.clientHeight, s = 0, c = 0;
  if (a) {
    o = a.width, i = a.height;
    var l = bu();
    (l || !l && t === "fixed") && (s = a.offsetLeft, c = a.offsetTop);
  }
  return {
    width: o,
    height: i,
    x: s + Ni(e),
    y: c
  };
}
function sh(e) {
  var t, r = hr(e), n = Yi(e), a = (t = e.ownerDocument) == null ? void 0 : t.body, o = Ir(r.scrollWidth, r.clientWidth, a ? a.scrollWidth : 0, a ? a.clientWidth : 0), i = Ir(r.scrollHeight, r.clientHeight, a ? a.scrollHeight : 0, a ? a.clientHeight : 0), s = -n.scrollLeft + Ni(e), c = -n.scrollTop;
  return Gt(a || r).direction === "rtl" && (s += Ir(r.clientWidth, a ? a.clientWidth : 0) - o), {
    width: o,
    height: i,
    x: s,
    y: c
  };
}
function Li(e) {
  var t = Gt(e), r = t.overflow, n = t.overflowX, a = t.overflowY;
  return /auto|scroll|overlay|hidden/.test(r + a + n);
}
function _u(e) {
  return ["html", "body", "#document"].indexOf(Lt(e)) >= 0 ? e.ownerDocument.body : yt(e) && Li(e) ? e : _u(ro(e));
}
function Ln(e, t) {
  var r;
  t === void 0 && (t = []);
  var n = _u(e), a = n === ((r = e.ownerDocument) == null ? void 0 : r.body), o = dt(n), i = a ? [o].concat(o.visualViewport || [], Li(n) ? n : []) : n, s = t.concat(i);
  return a ? s : (
    // $FlowFixMe[incompatible-call]: isBody tells us target will be an HTMLElement here
    s.concat(Ln(ro(i)))
  );
}
function Vo(e) {
  return Object.assign({}, e, {
    left: e.x,
    top: e.y,
    right: e.x + e.width,
    bottom: e.y + e.height
  });
}
function ch(e, t) {
  var r = nn(e, !1, t === "fixed");
  return r.top = r.top + e.clientTop, r.left = r.left + e.clientLeft, r.bottom = r.top + e.clientHeight, r.right = r.left + e.clientWidth, r.width = e.clientWidth, r.height = e.clientHeight, r.x = r.left, r.y = r.top, r;
}
function Qs(e, t, r) {
  return t === gu ? Vo(ih(e, r)) : Sr(t) ? ch(t, r) : Vo(sh(hr(e)));
}
function lh(e) {
  var t = Ln(ro(e)), r = ["absolute", "fixed"].indexOf(Gt(e).position) >= 0, n = r && yt(e) ? qn(e) : e;
  return Sr(n) ? t.filter(function(a) {
    return Sr(a) && yu(a, n) && Lt(a) !== "body";
  }) : [];
}
function uh(e, t, r, n) {
  var a = t === "clippingParents" ? lh(e) : [].concat(t), o = [].concat(a, [r]), i = o[0], s = o.reduce(function(c, l) {
    var u = Qs(e, l, n);
    return c.top = Ir(u.top, c.top), c.right = Ia(u.right, c.right), c.bottom = Ia(u.bottom, c.bottom), c.left = Ir(u.left, c.left), c;
  }, Qs(e, i, n));
  return s.width = s.right - s.left, s.height = s.bottom - s.top, s.x = s.left, s.y = s.top, s;
}
function Du(e) {
  var t = e.reference, r = e.element, n = e.placement, a = n ? Nt(n) : null, o = n ? an(n) : null, i = t.x + t.width / 2 - r.width / 2, s = t.y + t.height / 2 - r.height / 2, c;
  switch (a) {
    case it:
      c = {
        x: i,
        y: t.y - r.height
      };
      break;
    case xt:
      c = {
        x: i,
        y: t.y + t.height
      };
      break;
    case kt:
      c = {
        x: t.x + t.width,
        y: s
      };
      break;
    case st:
      c = {
        x: t.x - r.width,
        y: s
      };
      break;
    default:
      c = {
        x: t.x,
        y: t.y
      };
  }
  var l = a ? Ei(a) : null;
  if (l != null) {
    var u = l === "y" ? "height" : "width";
    switch (o) {
      case tn:
        c[l] = c[l] - (t[u] / 2 - r[u] / 2);
        break;
      case Hn:
        c[l] = c[l] + (t[u] / 2 - r[u] / 2);
        break;
    }
  }
  return c;
}
function Un(e, t) {
  t === void 0 && (t = {});
  var r = t, n = r.placement, a = n === void 0 ? e.placement : n, o = r.strategy, i = o === void 0 ? e.strategy : o, s = r.boundary, c = s === void 0 ? Ip : s, l = r.rootBoundary, u = l === void 0 ? gu : l, f = r.elementContext, d = f === void 0 ? _n : f, h = r.altBoundary, b = h === void 0 ? !1 : h, x = r.padding, w = x === void 0 ? 0 : x, y = xu(typeof w != "number" ? w : ku(w, Zn)), K = d === _n ? Sp : _n, F = e.rects.popper, $ = e.elements[b ? K : d], A = uh(Sr($) ? $ : $.contextElement || hr(e.elements.popper), c, u, i), X = nn(e.elements.reference), U = Du({
    reference: X,
    element: F,
    strategy: "absolute",
    placement: a
  }), Y = Vo(Object.assign({}, F, U)), re = d === _n ? Y : X, te = {
    top: A.top - re.top + y.top,
    bottom: re.bottom - A.bottom + y.bottom,
    left: A.left - re.left + y.left,
    right: re.right - A.right + y.right
  }, D = e.modifiersData.offset;
  if (d === _n && D) {
    var m = D[a];
    Object.keys(te).forEach(function(M) {
      var J = [kt, xt].indexOf(M) >= 0 ? 1 : -1, Q = [it, xt].indexOf(M) >= 0 ? "y" : "x";
      te[M] += m[Q] * J;
    });
  }
  return te;
}
function fh(e, t) {
  t === void 0 && (t = {});
  var r = t, n = r.placement, a = r.boundary, o = r.rootBoundary, i = r.padding, s = r.flipVariations, c = r.allowedAutoPlacements, l = c === void 0 ? mu : c, u = an(n), f = u ? s ? Ws : Ws.filter(function(b) {
    return an(b) === u;
  }) : Zn, d = f.filter(function(b) {
    return l.indexOf(b) >= 0;
  });
  d.length === 0 && (d = f);
  var h = d.reduce(function(b, x) {
    return b[x] = Un(e, {
      placement: x,
      boundary: a,
      rootBoundary: o,
      padding: i
    })[Nt(x)], b;
  }, {});
  return Object.keys(h).sort(function(b, x) {
    return h[b] - h[x];
  });
}
function dh(e) {
  if (Nt(e) === Si)
    return [];
  var t = ba(e);
  return [Vs(e), t, Vs(t)];
}
function vh(e) {
  var t = e.state, r = e.options, n = e.name;
  if (!t.modifiersData[n]._skip) {
    for (var a = r.mainAxis, o = a === void 0 ? !0 : a, i = r.altAxis, s = i === void 0 ? !0 : i, c = r.fallbackPlacements, l = r.padding, u = r.boundary, f = r.rootBoundary, d = r.altBoundary, h = r.flipVariations, b = h === void 0 ? !0 : h, x = r.allowedAutoPlacements, w = t.options.placement, y = Nt(w), K = y === w, F = c || (K || !b ? [ba(w)] : dh(w)), $ = [w].concat(F).reduce(function(we, Pe) {
      return we.concat(Nt(Pe) === Si ? fh(t, {
        placement: Pe,
        boundary: u,
        rootBoundary: f,
        padding: l,
        flipVariations: b,
        allowedAutoPlacements: x
      }) : Pe);
    }, []), A = t.rects.reference, X = t.rects.popper, U = /* @__PURE__ */ new Map(), Y = !0, re = $[0], te = 0; te < $.length; te++) {
      var D = $[te], m = Nt(D), M = an(D) === tn, J = [it, xt].indexOf(m) >= 0, Q = J ? "width" : "height", T = Un(t, {
        placement: D,
        boundary: u,
        rootBoundary: f,
        altBoundary: d,
        padding: l
      }), z = J ? M ? kt : st : M ? xt : it;
      A[Q] > X[Q] && (z = ba(z));
      var G = ba(z), se = [];
      if (o && se.push(T[m] <= 0), s && se.push(T[z] <= 0, T[G] <= 0), se.every(function(we) {
        return we;
      })) {
        re = D, Y = !1;
        break;
      }
      U.set(D, se);
    }
    if (Y)
      for (var N = b ? 3 : 1, ue = function(Pe) {
        var De = $.find(function($e) {
          var Re = U.get($e);
          if (Re)
            return Re.slice(0, Pe).every(function(Fe) {
              return Fe;
            });
        });
        if (De)
          return re = De, "break";
      }, ee = N; ee > 0; ee--) {
        var Se = ue(ee);
        if (Se === "break")
          break;
      }
    t.placement !== re && (t.modifiersData[n]._skip = !0, t.placement = re, t.reset = !0);
  }
}
const ph = {
  name: "flip",
  enabled: !0,
  phase: "main",
  fn: vh,
  requiresIfExists: ["offset"],
  data: {
    _skip: !1
  }
};
function Zs(e, t, r) {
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
function qs(e) {
  return [it, kt, xt, st].some(function(t) {
    return e[t] >= 0;
  });
}
function hh(e) {
  var t = e.state, r = e.name, n = t.rects.reference, a = t.rects.popper, o = t.modifiersData.preventOverflow, i = Un(t, {
    elementContext: "reference"
  }), s = Un(t, {
    altBoundary: !0
  }), c = Zs(i, n), l = Zs(s, a, o), u = qs(c), f = qs(l);
  t.modifiersData[r] = {
    referenceClippingOffsets: c,
    popperEscapeOffsets: l,
    isReferenceHidden: u,
    hasPopperEscaped: f
  }, t.attributes.popper = Object.assign({}, t.attributes.popper, {
    "data-popper-reference-hidden": u,
    "data-popper-escaped": f
  });
}
const gh = {
  name: "hide",
  enabled: !0,
  phase: "main",
  requiresIfExists: ["preventOverflow"],
  fn: hh
};
function mh(e, t, r) {
  var n = Nt(e), a = [st, it].indexOf(n) >= 0 ? -1 : 1, o = typeof r == "function" ? r(Object.assign({}, t, {
    placement: e
  })) : r, i = o[0], s = o[1];
  return i = i || 0, s = (s || 0) * a, [st, kt].indexOf(n) >= 0 ? {
    x: s,
    y: i
  } : {
    x: i,
    y: s
  };
}
function bh(e) {
  var t = e.state, r = e.options, n = e.name, a = r.offset, o = a === void 0 ? [0, 0] : a, i = mu.reduce(function(u, f) {
    return u[f] = mh(f, t.rects, o), u;
  }, {}), s = i[t.placement], c = s.x, l = s.y;
  t.modifiersData.popperOffsets != null && (t.modifiersData.popperOffsets.x += c, t.modifiersData.popperOffsets.y += l), t.modifiersData[n] = i;
}
const yh = {
  name: "offset",
  enabled: !0,
  phase: "main",
  requires: ["popperOffsets"],
  fn: bh
};
function wh(e) {
  var t = e.state, r = e.name;
  t.modifiersData[r] = Du({
    reference: t.rects.reference,
    element: t.rects.popper,
    strategy: "absolute",
    placement: t.placement
  });
}
const xh = {
  name: "popperOffsets",
  enabled: !0,
  phase: "read",
  fn: wh,
  data: {}
};
function kh(e) {
  return e === "x" ? "y" : "x";
}
function _h(e) {
  var t = e.state, r = e.options, n = e.name, a = r.mainAxis, o = a === void 0 ? !0 : a, i = r.altAxis, s = i === void 0 ? !1 : i, c = r.boundary, l = r.rootBoundary, u = r.altBoundary, f = r.padding, d = r.tether, h = d === void 0 ? !0 : d, b = r.tetherOffset, x = b === void 0 ? 0 : b, w = Un(t, {
    boundary: c,
    rootBoundary: l,
    padding: f,
    altBoundary: u
  }), y = Nt(t.placement), K = an(t.placement), F = !K, $ = Ei(y), A = kh($), X = t.modifiersData.popperOffsets, U = t.rects.reference, Y = t.rects.popper, re = typeof x == "function" ? x(Object.assign({}, t.rects, {
    placement: t.placement
  })) : x, te = typeof re == "number" ? {
    mainAxis: re,
    altAxis: re
  } : Object.assign({
    mainAxis: 0,
    altAxis: 0
  }, re), D = t.modifiersData.offset ? t.modifiersData.offset[t.placement] : null, m = {
    x: 0,
    y: 0
  };
  if (X) {
    if (o) {
      var M, J = $ === "y" ? it : st, Q = $ === "y" ? xt : kt, T = $ === "y" ? "height" : "width", z = X[$], G = z + w[J], se = z - w[Q], N = h ? -Y[T] / 2 : 0, ue = K === tn ? U[T] : Y[T], ee = K === tn ? -Y[T] : -U[T], Se = t.elements.arrow, we = h && Se ? Pi(Se) : {
        width: 0,
        height: 0
      }, Pe = t.modifiersData["arrow#persistent"] ? t.modifiersData["arrow#persistent"].padding : wu(), De = Pe[J], $e = Pe[Q], Re = Nn(0, U[T], we[T]), Fe = F ? U[T] / 2 - N - Re - De - te.mainAxis : ue - Re - De - te.mainAxis, lt = F ? -U[T] / 2 + N + Re + $e + te.mainAxis : ee + Re + $e + te.mainAxis, qe = t.elements.arrow && qn(t.elements.arrow), v = qe ? $ === "y" ? qe.clientTop || 0 : qe.clientLeft || 0 : 0, g = (M = D == null ? void 0 : D[$]) != null ? M : 0, k = z + Fe - g - v, O = z + lt - g, C = Nn(h ? Ia(G, k) : G, z, h ? Ir(se, O) : se);
      X[$] = C, m[$] = C - z;
    }
    if (s) {
      var B, W = $ === "x" ? it : st, L = $ === "x" ? xt : kt, j = X[A], S = A === "y" ? "height" : "width", Z = j + w[W], ae = j - w[L], ne = [it, st].indexOf(y) !== -1, ie = (B = D == null ? void 0 : D[A]) != null ? B : 0, fe = ne ? Z : j - U[S] - Y[S] - ie + te.altAxis, he = ne ? j + U[S] + Y[S] - ie - te.altAxis : ae, xe = h && ne ? Gp(fe, j, he) : Nn(h ? fe : Z, j, h ? he : ae);
      X[A] = xe, m[A] = xe - j;
    }
    t.modifiersData[n] = m;
  }
}
const Dh = {
  name: "preventOverflow",
  enabled: !0,
  phase: "main",
  fn: _h,
  requiresIfExists: ["offset"]
};
function Ah(e) {
  return {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  };
}
function Ch(e) {
  return e === dt(e) || !yt(e) ? Yi(e) : Ah(e);
}
function Mh(e) {
  var t = e.getBoundingClientRect(), r = rn(t.width) / e.offsetWidth || 1, n = rn(t.height) / e.offsetHeight || 1;
  return r !== 1 || n !== 1;
}
function $h(e, t, r) {
  r === void 0 && (r = !1);
  var n = yt(t), a = yt(t) && Mh(t), o = hr(t), i = nn(e, a, r), s = {
    scrollLeft: 0,
    scrollTop: 0
  }, c = {
    x: 0,
    y: 0
  };
  return (n || !n && !r) && ((Lt(t) !== "body" || // https://github.com/popperjs/popper-core/issues/1078
  Li(o)) && (s = Ch(t)), yt(t) ? (c = nn(t, !0), c.x += t.clientLeft, c.y += t.clientTop) : o && (c.x = Ni(o))), {
    x: i.left + s.scrollLeft - c.x,
    y: i.top + s.scrollTop - c.y,
    width: i.width,
    height: i.height
  };
}
function Oh(e) {
  var t = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), n = [];
  e.forEach(function(o) {
    t.set(o.name, o);
  });
  function a(o) {
    r.add(o.name);
    var i = [].concat(o.requires || [], o.requiresIfExists || []);
    i.forEach(function(s) {
      if (!r.has(s)) {
        var c = t.get(s);
        c && a(c);
      }
    }), n.push(o);
  }
  return e.forEach(function(o) {
    r.has(o.name) || a(o);
  }), n;
}
function Ih(e) {
  var t = Oh(e);
  return jp.reduce(function(r, n) {
    return r.concat(t.filter(function(a) {
      return a.phase === n;
    }));
  }, []);
}
function Sh(e) {
  var t;
  return function() {
    return t || (t = new Promise(function(r) {
      Promise.resolve().then(function() {
        t = void 0, r(e());
      });
    })), t;
  };
}
function Th(e) {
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
var Js = {
  placement: "bottom",
  modifiers: [],
  strategy: "absolute"
};
function Xs() {
  for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++)
    t[r] = arguments[r];
  return !t.some(function(n) {
    return !(n && typeof n.getBoundingClientRect == "function");
  });
}
function Ph(e) {
  e === void 0 && (e = {});
  var t = e, r = t.defaultModifiers, n = r === void 0 ? [] : r, a = t.defaultOptions, o = a === void 0 ? Js : a;
  return function(s, c, l) {
    l === void 0 && (l = o);
    var u = {
      placement: "bottom",
      orderedModifiers: [],
      options: Object.assign({}, Js, o),
      modifiersData: {},
      elements: {
        reference: s,
        popper: c
      },
      attributes: {},
      styles: {}
    }, f = [], d = !1, h = {
      state: u,
      setOptions: function(y) {
        var K = typeof y == "function" ? y(u.options) : y;
        x(), u.options = Object.assign({}, o, u.options, K), u.scrollParents = {
          reference: Sr(s) ? Ln(s) : s.contextElement ? Ln(s.contextElement) : [],
          popper: Ln(c)
        };
        var F = Ih(Th([].concat(n, u.options.modifiers)));
        return u.orderedModifiers = F.filter(function($) {
          return $.enabled;
        }), b(), h.update();
      },
      // Sync update – it will always be executed, even if not necessary. This
      // is useful for low frequency updates where sync behavior simplifies the
      // logic.
      // For high frequency updates (e.g. `resize` and `scroll` events), always
      // prefer the async Popper#update method
      forceUpdate: function() {
        if (!d) {
          var y = u.elements, K = y.reference, F = y.popper;
          if (Xs(K, F)) {
            u.rects = {
              reference: $h(K, qn(F), u.options.strategy === "fixed"),
              popper: Pi(F)
            }, u.reset = !1, u.placement = u.options.placement, u.orderedModifiers.forEach(function(te) {
              return u.modifiersData[te.name] = Object.assign({}, te.data);
            });
            for (var $ = 0; $ < u.orderedModifiers.length; $++) {
              if (u.reset === !0) {
                u.reset = !1, $ = -1;
                continue;
              }
              var A = u.orderedModifiers[$], X = A.fn, U = A.options, Y = U === void 0 ? {} : U, re = A.name;
              typeof X == "function" && (u = X({
                state: u,
                options: Y,
                name: re,
                instance: h
              }) || u);
            }
          }
        }
      },
      // Async and optimistically optimized update – it will not be executed if
      // not necessary (debounced to run at most once-per-tick)
      update: Sh(function() {
        return new Promise(function(w) {
          h.forceUpdate(), w(u);
        });
      }),
      destroy: function() {
        x(), d = !0;
      }
    };
    if (!Xs(s, c))
      return h;
    h.setOptions(l).then(function(w) {
      !d && l.onFirstUpdate && l.onFirstUpdate(w);
    });
    function b() {
      u.orderedModifiers.forEach(function(w) {
        var y = w.name, K = w.options, F = K === void 0 ? {} : K, $ = w.effect;
        if (typeof $ == "function") {
          var A = $({
            state: u,
            name: y,
            instance: h,
            options: F
          }), X = function() {
          };
          f.push(A || X);
        }
      });
    }
    function x() {
      f.forEach(function(w) {
        return w();
      }), f = [];
    }
    return h;
  };
}
var Eh = [nh, xh, th, Up, yh, ph, Dh, qp, gh], Yh = /* @__PURE__ */ Ph({
  defaultModifiers: Eh
}), Nh = Object.defineProperty, Lh = (e, t, r) => t in e ? Nh(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, oe = (e, t, r) => (Lh(e, typeof t != "symbol" ? t + "" : t, r), r), ua = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Au(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Rh = Object.prototype, Fh = Rh.hasOwnProperty;
function Bh(e, t) {
  return e != null && Fh.call(e, t);
}
var jh = Bh, zh = Array.isArray, Mt = zh, Hh = typeof ua == "object" && ua && ua.Object === Object && ua, Cu = Hh, Uh = Cu, Wh = typeof self == "object" && self && self.Object === Object && self, Kh = Uh || Wh || Function("return this")(), Rt = Kh, Gh = Rt, Vh = Gh.Symbol, no = Vh, ec = no, Mu = Object.prototype, Qh = Mu.hasOwnProperty, Zh = Mu.toString, Dn = ec ? ec.toStringTag : void 0;
function qh(e) {
  var t = Qh.call(e, Dn), r = e[Dn];
  try {
    e[Dn] = void 0;
    var n = !0;
  } catch {
  }
  var a = Zh.call(e);
  return n && (t ? e[Dn] = r : delete e[Dn]), a;
}
var Jh = qh, Xh = Object.prototype, eg = Xh.toString;
function tg(e) {
  return eg.call(e);
}
var rg = tg, tc = no, ng = Jh, ag = rg, og = "[object Null]", ig = "[object Undefined]", rc = tc ? tc.toStringTag : void 0;
function sg(e) {
  return e == null ? e === void 0 ? ig : og : rc && rc in Object(e) ? ng(e) : ag(e);
}
var Ft = sg;
function cg(e) {
  return e != null && typeof e == "object";
}
var $t = cg, lg = Ft, ug = $t, fg = "[object Symbol]";
function dg(e) {
  return typeof e == "symbol" || ug(e) && lg(e) == fg;
}
var Ri = dg, vg = Mt, pg = Ri, hg = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, gg = /^\w*$/;
function mg(e, t) {
  if (vg(e))
    return !1;
  var r = typeof e;
  return r == "number" || r == "symbol" || r == "boolean" || e == null || pg(e) ? !0 : gg.test(e) || !hg.test(e) || t != null && e in Object(t);
}
var Fi = mg;
function bg(e) {
  var t = typeof e;
  return e != null && (t == "object" || t == "function");
}
var qt = bg, yg = Ft, wg = qt, xg = "[object AsyncFunction]", kg = "[object Function]", _g = "[object GeneratorFunction]", Dg = "[object Proxy]";
function Ag(e) {
  if (!wg(e))
    return !1;
  var t = yg(e);
  return t == kg || t == _g || t == xg || t == Dg;
}
var Nr = Ag, Cg = Rt, Mg = Cg["__core-js_shared__"], $g = Mg, _o = $g, nc = function() {
  var e = /[^.]+$/.exec(_o && _o.keys && _o.keys.IE_PROTO || "");
  return e ? "Symbol(src)_1." + e : "";
}();
function Og(e) {
  return !!nc && nc in e;
}
var Ig = Og, Sg = Function.prototype, Tg = Sg.toString;
function Pg(e) {
  if (e != null) {
    try {
      return Tg.call(e);
    } catch {
    }
    try {
      return e + "";
    } catch {
    }
  }
  return "";
}
var $u = Pg, Eg = Nr, Yg = Ig, Ng = qt, Lg = $u, Rg = /[\\^$.*+?()[\]{}|]/g, Fg = /^\[object .+?Constructor\]$/, Bg = Function.prototype, jg = Object.prototype, zg = Bg.toString, Hg = jg.hasOwnProperty, Ug = RegExp(
  "^" + zg.call(Hg).replace(Rg, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
);
function Wg(e) {
  if (!Ng(e) || Yg(e))
    return !1;
  var t = Eg(e) ? Ug : Fg;
  return t.test(Lg(e));
}
var Kg = Wg;
function Gg(e, t) {
  return e == null ? void 0 : e[t];
}
var Vg = Gg, Qg = Kg, Zg = Vg;
function qg(e, t) {
  var r = Zg(e, t);
  return Qg(r) ? r : void 0;
}
var Lr = qg, Jg = Lr, Xg = Jg(Object, "create"), ao = Xg, ac = ao;
function em() {
  this.__data__ = ac ? ac(null) : {}, this.size = 0;
}
var tm = em;
function rm(e) {
  var t = this.has(e) && delete this.__data__[e];
  return this.size -= t ? 1 : 0, t;
}
var nm = rm, am = ao, om = "__lodash_hash_undefined__", im = Object.prototype, sm = im.hasOwnProperty;
function cm(e) {
  var t = this.__data__;
  if (am) {
    var r = t[e];
    return r === om ? void 0 : r;
  }
  return sm.call(t, e) ? t[e] : void 0;
}
var lm = cm, um = ao, fm = Object.prototype, dm = fm.hasOwnProperty;
function vm(e) {
  var t = this.__data__;
  return um ? t[e] !== void 0 : dm.call(t, e);
}
var pm = vm, hm = ao, gm = "__lodash_hash_undefined__";
function mm(e, t) {
  var r = this.__data__;
  return this.size += this.has(e) ? 0 : 1, r[e] = hm && t === void 0 ? gm : t, this;
}
var bm = mm, ym = tm, wm = nm, xm = lm, km = pm, _m = bm;
function fn(e) {
  var t = -1, r = e == null ? 0 : e.length;
  for (this.clear(); ++t < r; ) {
    var n = e[t];
    this.set(n[0], n[1]);
  }
}
fn.prototype.clear = ym;
fn.prototype.delete = wm;
fn.prototype.get = xm;
fn.prototype.has = km;
fn.prototype.set = _m;
var Dm = fn;
function Am() {
  this.__data__ = [], this.size = 0;
}
var Cm = Am;
function Mm(e, t) {
  return e === t || e !== e && t !== t;
}
var dn = Mm, $m = dn;
function Om(e, t) {
  for (var r = e.length; r--; )
    if ($m(e[r][0], t))
      return r;
  return -1;
}
var oo = Om, Im = oo, Sm = Array.prototype, Tm = Sm.splice;
function Pm(e) {
  var t = this.__data__, r = Im(t, e);
  if (r < 0)
    return !1;
  var n = t.length - 1;
  return r == n ? t.pop() : Tm.call(t, r, 1), --this.size, !0;
}
var Em = Pm, Ym = oo;
function Nm(e) {
  var t = this.__data__, r = Ym(t, e);
  return r < 0 ? void 0 : t[r][1];
}
var Lm = Nm, Rm = oo;
function Fm(e) {
  return Rm(this.__data__, e) > -1;
}
var Bm = Fm, jm = oo;
function zm(e, t) {
  var r = this.__data__, n = jm(r, e);
  return n < 0 ? (++this.size, r.push([e, t])) : r[n][1] = t, this;
}
var Hm = zm, Um = Cm, Wm = Em, Km = Lm, Gm = Bm, Vm = Hm;
function vn(e) {
  var t = -1, r = e == null ? 0 : e.length;
  for (this.clear(); ++t < r; ) {
    var n = e[t];
    this.set(n[0], n[1]);
  }
}
vn.prototype.clear = Um;
vn.prototype.delete = Wm;
vn.prototype.get = Km;
vn.prototype.has = Gm;
vn.prototype.set = Vm;
var io = vn, Qm = Lr, Zm = Rt, qm = Qm(Zm, "Map"), Bi = qm, oc = Dm, Jm = io, Xm = Bi;
function e0() {
  this.size = 0, this.__data__ = {
    hash: new oc(),
    map: new (Xm || Jm)(),
    string: new oc()
  };
}
var t0 = e0;
function r0(e) {
  var t = typeof e;
  return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
var n0 = r0, a0 = n0;
function o0(e, t) {
  var r = e.__data__;
  return a0(t) ? r[typeof t == "string" ? "string" : "hash"] : r.map;
}
var so = o0, i0 = so;
function s0(e) {
  var t = i0(this, e).delete(e);
  return this.size -= t ? 1 : 0, t;
}
var c0 = s0, l0 = so;
function u0(e) {
  return l0(this, e).get(e);
}
var f0 = u0, d0 = so;
function v0(e) {
  return d0(this, e).has(e);
}
var p0 = v0, h0 = so;
function g0(e, t) {
  var r = h0(this, e), n = r.size;
  return r.set(e, t), this.size += r.size == n ? 0 : 1, this;
}
var m0 = g0, b0 = t0, y0 = c0, w0 = f0, x0 = p0, k0 = m0;
function pn(e) {
  var t = -1, r = e == null ? 0 : e.length;
  for (this.clear(); ++t < r; ) {
    var n = e[t];
    this.set(n[0], n[1]);
  }
}
pn.prototype.clear = b0;
pn.prototype.delete = y0;
pn.prototype.get = w0;
pn.prototype.has = x0;
pn.prototype.set = k0;
var ji = pn, Ou = ji, _0 = "Expected a function";
function zi(e, t) {
  if (typeof e != "function" || t != null && typeof t != "function")
    throw new TypeError(_0);
  var r = function() {
    var n = arguments, a = t ? t.apply(this, n) : n[0], o = r.cache;
    if (o.has(a))
      return o.get(a);
    var i = e.apply(this, n);
    return r.cache = o.set(a, i) || o, i;
  };
  return r.cache = new (zi.Cache || Ou)(), r;
}
zi.Cache = Ou;
var D0 = zi, A0 = D0, C0 = 500;
function M0(e) {
  var t = A0(e, function(n) {
    return r.size === C0 && r.clear(), n;
  }), r = t.cache;
  return t;
}
var $0 = M0, O0 = $0, I0 = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, S0 = /\\(\\)?/g, T0 = O0(function(e) {
  var t = [];
  return e.charCodeAt(0) === 46 && t.push(""), e.replace(I0, function(r, n, a, o) {
    t.push(a ? o.replace(S0, "$1") : n || r);
  }), t;
}), P0 = T0;
function E0(e, t) {
  for (var r = -1, n = e == null ? 0 : e.length, a = Array(n); ++r < n; )
    a[r] = t(e[r], r, e);
  return a;
}
var Y0 = E0, ic = no, N0 = Y0, L0 = Mt, R0 = Ri, F0 = 1 / 0, sc = ic ? ic.prototype : void 0, cc = sc ? sc.toString : void 0;
function Iu(e) {
  if (typeof e == "string")
    return e;
  if (L0(e))
    return N0(e, Iu) + "";
  if (R0(e))
    return cc ? cc.call(e) : "";
  var t = e + "";
  return t == "0" && 1 / e == -F0 ? "-0" : t;
}
var B0 = Iu, j0 = B0;
function z0(e) {
  return e == null ? "" : j0(e);
}
var H0 = z0, U0 = Mt, W0 = Fi, K0 = P0, G0 = H0;
function V0(e, t) {
  return U0(e) ? e : W0(e, t) ? [e] : K0(G0(e));
}
var Su = V0, Q0 = Ft, Z0 = $t, q0 = "[object Arguments]";
function J0(e) {
  return Z0(e) && Q0(e) == q0;
}
var X0 = J0, lc = X0, eb = $t, Tu = Object.prototype, tb = Tu.hasOwnProperty, rb = Tu.propertyIsEnumerable, nb = lc(/* @__PURE__ */ function() {
  return arguments;
}()) ? lc : function(e) {
  return eb(e) && tb.call(e, "callee") && !rb.call(e, "callee");
}, Hi = nb, ab = 9007199254740991, ob = /^(?:0|[1-9]\d*)$/;
function ib(e, t) {
  var r = typeof e;
  return t = t ?? ab, !!t && (r == "number" || r != "symbol" && ob.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
var Ui = ib, sb = 9007199254740991;
function cb(e) {
  return typeof e == "number" && e > -1 && e % 1 == 0 && e <= sb;
}
var Wi = cb, lb = Ri, ub = 1 / 0;
function fb(e) {
  if (typeof e == "string" || lb(e))
    return e;
  var t = e + "";
  return t == "0" && 1 / e == -ub ? "-0" : t;
}
var co = fb, db = Su, vb = Hi, pb = Mt, hb = Ui, gb = Wi, mb = co;
function bb(e, t, r) {
  t = db(t, e);
  for (var n = -1, a = t.length, o = !1; ++n < a; ) {
    var i = mb(t[n]);
    if (!(o = e != null && r(e, i)))
      break;
    e = e[i];
  }
  return o || ++n != a ? o : (a = e == null ? 0 : e.length, !!a && gb(a) && hb(i, a) && (pb(e) || vb(e)));
}
var Pu = bb, yb = jh, wb = Pu;
function xb(e, t) {
  return e != null && wb(e, t, yb);
}
var Eu = xb, kb = Ft, _b = $t, Db = "[object Date]";
function Ab(e) {
  return _b(e) && kb(e) == Db;
}
var Cb = Ab;
function Mb(e) {
  return function(t) {
    return e(t);
  };
}
var Yu = Mb, Wn = {}, $b = {
  get exports() {
    return Wn;
  },
  set exports(e) {
    Wn = e;
  }
};
(function(e, t) {
  var r = Cu, n = t && !t.nodeType && t, a = n && !0 && e && !e.nodeType && e, o = a && a.exports === n, i = o && r.process, s = function() {
    try {
      var c = a && a.require && a.require("util").types;
      return c || i && i.binding && i.binding("util");
    } catch {
    }
  }();
  e.exports = s;
})($b, Wn);
var Ob = Cb, Ib = Yu, uc = Wn, fc = uc && uc.isDate, Sb = fc ? Ib(fc) : Ob, Tb = Sb, Pb = Ft, Eb = Mt, Yb = $t, Nb = "[object String]";
function Lb(e) {
  return typeof e == "string" || !Eb(e) && Yb(e) && Pb(e) == Nb;
}
var Et = Lb;
function Rb(e, t) {
  for (var r = -1, n = e == null ? 0 : e.length; ++r < n; )
    if (t(e[r], r, e))
      return !0;
  return !1;
}
var Nu = Rb, Fb = io;
function Bb() {
  this.__data__ = new Fb(), this.size = 0;
}
var jb = Bb;
function zb(e) {
  var t = this.__data__, r = t.delete(e);
  return this.size = t.size, r;
}
var Hb = zb;
function Ub(e) {
  return this.__data__.get(e);
}
var Wb = Ub;
function Kb(e) {
  return this.__data__.has(e);
}
var Gb = Kb, Vb = io, Qb = Bi, Zb = ji, qb = 200;
function Jb(e, t) {
  var r = this.__data__;
  if (r instanceof Vb) {
    var n = r.__data__;
    if (!Qb || n.length < qb - 1)
      return n.push([e, t]), this.size = ++r.size, this;
    r = this.__data__ = new Zb(n);
  }
  return r.set(e, t), this.size = r.size, this;
}
var Xb = Jb, ey = io, ty = jb, ry = Hb, ny = Wb, ay = Gb, oy = Xb;
function hn(e) {
  var t = this.__data__ = new ey(e);
  this.size = t.size;
}
hn.prototype.clear = ty;
hn.prototype.delete = ry;
hn.prototype.get = ny;
hn.prototype.has = ay;
hn.prototype.set = oy;
var Ki = hn, iy = "__lodash_hash_undefined__";
function sy(e) {
  return this.__data__.set(e, iy), this;
}
var cy = sy;
function ly(e) {
  return this.__data__.has(e);
}
var uy = ly, fy = ji, dy = cy, vy = uy;
function Sa(e) {
  var t = -1, r = e == null ? 0 : e.length;
  for (this.__data__ = new fy(); ++t < r; )
    this.add(e[t]);
}
Sa.prototype.add = Sa.prototype.push = dy;
Sa.prototype.has = vy;
var py = Sa;
function hy(e, t) {
  return e.has(t);
}
var gy = hy, my = py, by = Nu, yy = gy, wy = 1, xy = 2;
function ky(e, t, r, n, a, o) {
  var i = r & wy, s = e.length, c = t.length;
  if (s != c && !(i && c > s))
    return !1;
  var l = o.get(e), u = o.get(t);
  if (l && u)
    return l == t && u == e;
  var f = -1, d = !0, h = r & xy ? new my() : void 0;
  for (o.set(e, t), o.set(t, e); ++f < s; ) {
    var b = e[f], x = t[f];
    if (n)
      var w = i ? n(x, b, f, t, e, o) : n(b, x, f, e, t, o);
    if (w !== void 0) {
      if (w)
        continue;
      d = !1;
      break;
    }
    if (h) {
      if (!by(t, function(y, K) {
        if (!yy(h, K) && (b === y || a(b, y, r, n, o)))
          return h.push(K);
      })) {
        d = !1;
        break;
      }
    } else if (!(b === x || a(b, x, r, n, o))) {
      d = !1;
      break;
    }
  }
  return o.delete(e), o.delete(t), d;
}
var Lu = ky, _y = Rt, Dy = _y.Uint8Array, Ru = Dy;
function Ay(e) {
  var t = -1, r = Array(e.size);
  return e.forEach(function(n, a) {
    r[++t] = [a, n];
  }), r;
}
var Cy = Ay;
function My(e) {
  var t = -1, r = Array(e.size);
  return e.forEach(function(n) {
    r[++t] = n;
  }), r;
}
var $y = My, dc = no, vc = Ru, Oy = dn, Iy = Lu, Sy = Cy, Ty = $y, Py = 1, Ey = 2, Yy = "[object Boolean]", Ny = "[object Date]", Ly = "[object Error]", Ry = "[object Map]", Fy = "[object Number]", By = "[object RegExp]", jy = "[object Set]", zy = "[object String]", Hy = "[object Symbol]", Uy = "[object ArrayBuffer]", Wy = "[object DataView]", pc = dc ? dc.prototype : void 0, Do = pc ? pc.valueOf : void 0;
function Ky(e, t, r, n, a, o, i) {
  switch (r) {
    case Wy:
      if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset)
        return !1;
      e = e.buffer, t = t.buffer;
    case Uy:
      return !(e.byteLength != t.byteLength || !o(new vc(e), new vc(t)));
    case Yy:
    case Ny:
    case Fy:
      return Oy(+e, +t);
    case Ly:
      return e.name == t.name && e.message == t.message;
    case By:
    case zy:
      return e == t + "";
    case Ry:
      var s = Sy;
    case jy:
      var c = n & Py;
      if (s || (s = Ty), e.size != t.size && !c)
        return !1;
      var l = i.get(e);
      if (l)
        return l == t;
      n |= Ey, i.set(e, t);
      var u = Iy(s(e), s(t), n, a, o, i);
      return i.delete(e), u;
    case Hy:
      if (Do)
        return Do.call(e) == Do.call(t);
  }
  return !1;
}
var Gy = Ky;
function Vy(e, t) {
  for (var r = -1, n = t.length, a = e.length; ++r < n; )
    e[a + r] = t[r];
  return e;
}
var Qy = Vy, Zy = Qy, qy = Mt;
function Jy(e, t, r) {
  var n = t(e);
  return qy(e) ? n : Zy(n, r(e));
}
var Xy = Jy;
function ew(e, t) {
  for (var r = -1, n = e == null ? 0 : e.length, a = 0, o = []; ++r < n; ) {
    var i = e[r];
    t(i, r, e) && (o[a++] = i);
  }
  return o;
}
var tw = ew;
function rw() {
  return [];
}
var nw = rw, aw = tw, ow = nw, iw = Object.prototype, sw = iw.propertyIsEnumerable, hc = Object.getOwnPropertySymbols, cw = hc ? function(e) {
  return e == null ? [] : (e = Object(e), aw(hc(e), function(t) {
    return sw.call(e, t);
  }));
} : ow, lw = cw;
function uw(e, t) {
  for (var r = -1, n = Array(e); ++r < e; )
    n[r] = t(r);
  return n;
}
var fw = uw, on = {}, dw = {
  get exports() {
    return on;
  },
  set exports(e) {
    on = e;
  }
};
function vw() {
  return !1;
}
var pw = vw;
(function(e, t) {
  var r = Rt, n = pw, a = t && !t.nodeType && t, o = a && !0 && e && !e.nodeType && e, i = o && o.exports === a, s = i ? r.Buffer : void 0, c = s ? s.isBuffer : void 0, l = c || n;
  e.exports = l;
})(dw, on);
var hw = Ft, gw = Wi, mw = $t, bw = "[object Arguments]", yw = "[object Array]", ww = "[object Boolean]", xw = "[object Date]", kw = "[object Error]", _w = "[object Function]", Dw = "[object Map]", Aw = "[object Number]", Cw = "[object Object]", Mw = "[object RegExp]", $w = "[object Set]", Ow = "[object String]", Iw = "[object WeakMap]", Sw = "[object ArrayBuffer]", Tw = "[object DataView]", Pw = "[object Float32Array]", Ew = "[object Float64Array]", Yw = "[object Int8Array]", Nw = "[object Int16Array]", Lw = "[object Int32Array]", Rw = "[object Uint8Array]", Fw = "[object Uint8ClampedArray]", Bw = "[object Uint16Array]", jw = "[object Uint32Array]", Oe = {};
Oe[Pw] = Oe[Ew] = Oe[Yw] = Oe[Nw] = Oe[Lw] = Oe[Rw] = Oe[Fw] = Oe[Bw] = Oe[jw] = !0;
Oe[bw] = Oe[yw] = Oe[Sw] = Oe[ww] = Oe[Tw] = Oe[xw] = Oe[kw] = Oe[_w] = Oe[Dw] = Oe[Aw] = Oe[Cw] = Oe[Mw] = Oe[$w] = Oe[Ow] = Oe[Iw] = !1;
function zw(e) {
  return mw(e) && gw(e.length) && !!Oe[hw(e)];
}
var Hw = zw, Uw = Hw, Ww = Yu, gc = Wn, mc = gc && gc.isTypedArray, Kw = mc ? Ww(mc) : Uw, Gi = Kw, Gw = fw, Vw = Hi, Qw = Mt, Zw = on, qw = Ui, Jw = Gi, Xw = Object.prototype, e1 = Xw.hasOwnProperty;
function t1(e, t) {
  var r = Qw(e), n = !r && Vw(e), a = !r && !n && Zw(e), o = !r && !n && !a && Jw(e), i = r || n || a || o, s = i ? Gw(e.length, String) : [], c = s.length;
  for (var l in e)
    (t || e1.call(e, l)) && !(i && // Safari 9 has enumerable `arguments.length` in strict mode.
    (l == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
    a && (l == "offset" || l == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
    o && (l == "buffer" || l == "byteLength" || l == "byteOffset") || // Skip index properties.
    qw(l, c))) && s.push(l);
  return s;
}
var Fu = t1, r1 = Object.prototype;
function n1(e) {
  var t = e && e.constructor, r = typeof t == "function" && t.prototype || r1;
  return e === r;
}
var Vi = n1;
function a1(e, t) {
  return function(r) {
    return e(t(r));
  };
}
var Bu = a1, o1 = Bu, i1 = o1(Object.keys, Object), s1 = i1, c1 = Vi, l1 = s1, u1 = Object.prototype, f1 = u1.hasOwnProperty;
function d1(e) {
  if (!c1(e))
    return l1(e);
  var t = [];
  for (var r in Object(e))
    f1.call(e, r) && r != "constructor" && t.push(r);
  return t;
}
var v1 = d1, p1 = Nr, h1 = Wi;
function g1(e) {
  return e != null && h1(e.length) && !p1(e);
}
var Jn = g1, m1 = Fu, b1 = v1, y1 = Jn;
function w1(e) {
  return y1(e) ? m1(e) : b1(e);
}
var Qi = w1, x1 = Xy, k1 = lw, _1 = Qi;
function D1(e) {
  return x1(e, _1, k1);
}
var A1 = D1, bc = A1, C1 = 1, M1 = Object.prototype, $1 = M1.hasOwnProperty;
function O1(e, t, r, n, a, o) {
  var i = r & C1, s = bc(e), c = s.length, l = bc(t), u = l.length;
  if (c != u && !i)
    return !1;
  for (var f = c; f--; ) {
    var d = s[f];
    if (!(i ? d in t : $1.call(t, d)))
      return !1;
  }
  var h = o.get(e), b = o.get(t);
  if (h && b)
    return h == t && b == e;
  var x = !0;
  o.set(e, t), o.set(t, e);
  for (var w = i; ++f < c; ) {
    d = s[f];
    var y = e[d], K = t[d];
    if (n)
      var F = i ? n(K, y, d, t, e, o) : n(y, K, d, e, t, o);
    if (!(F === void 0 ? y === K || a(y, K, r, n, o) : F)) {
      x = !1;
      break;
    }
    w || (w = d == "constructor");
  }
  if (x && !w) {
    var $ = e.constructor, A = t.constructor;
    $ != A && "constructor" in e && "constructor" in t && !(typeof $ == "function" && $ instanceof $ && typeof A == "function" && A instanceof A) && (x = !1);
  }
  return o.delete(e), o.delete(t), x;
}
var I1 = O1, S1 = Lr, T1 = Rt, P1 = S1(T1, "DataView"), E1 = P1, Y1 = Lr, N1 = Rt, L1 = Y1(N1, "Promise"), R1 = L1, F1 = Lr, B1 = Rt, j1 = F1(B1, "Set"), z1 = j1, H1 = Lr, U1 = Rt, W1 = H1(U1, "WeakMap"), K1 = W1, Qo = E1, Zo = Bi, qo = R1, Jo = z1, Xo = K1, ju = Ft, gn = $u, yc = "[object Map]", G1 = "[object Object]", wc = "[object Promise]", xc = "[object Set]", kc = "[object WeakMap]", _c = "[object DataView]", V1 = gn(Qo), Q1 = gn(Zo), Z1 = gn(qo), q1 = gn(Jo), J1 = gn(Xo), kr = ju;
(Qo && kr(new Qo(new ArrayBuffer(1))) != _c || Zo && kr(new Zo()) != yc || qo && kr(qo.resolve()) != wc || Jo && kr(new Jo()) != xc || Xo && kr(new Xo()) != kc) && (kr = function(e) {
  var t = ju(e), r = t == G1 ? e.constructor : void 0, n = r ? gn(r) : "";
  if (n)
    switch (n) {
      case V1:
        return _c;
      case Q1:
        return yc;
      case Z1:
        return wc;
      case q1:
        return xc;
      case J1:
        return kc;
    }
  return t;
});
var X1 = kr, Ao = Ki, ex = Lu, tx = Gy, rx = I1, Dc = X1, Ac = Mt, Cc = on, nx = Gi, ax = 1, Mc = "[object Arguments]", $c = "[object Array]", fa = "[object Object]", ox = Object.prototype, Oc = ox.hasOwnProperty;
function ix(e, t, r, n, a, o) {
  var i = Ac(e), s = Ac(t), c = i ? $c : Dc(e), l = s ? $c : Dc(t);
  c = c == Mc ? fa : c, l = l == Mc ? fa : l;
  var u = c == fa, f = l == fa, d = c == l;
  if (d && Cc(e)) {
    if (!Cc(t))
      return !1;
    i = !0, u = !1;
  }
  if (d && !u)
    return o || (o = new Ao()), i || nx(e) ? ex(e, t, r, n, a, o) : tx(e, t, c, r, n, a, o);
  if (!(r & ax)) {
    var h = u && Oc.call(e, "__wrapped__"), b = f && Oc.call(t, "__wrapped__");
    if (h || b) {
      var x = h ? e.value() : e, w = b ? t.value() : t;
      return o || (o = new Ao()), a(x, w, r, n, o);
    }
  }
  return d ? (o || (o = new Ao()), rx(e, t, r, n, a, o)) : !1;
}
var sx = ix, cx = sx, Ic = $t;
function zu(e, t, r, n, a) {
  return e === t ? !0 : e == null || t == null || !Ic(e) && !Ic(t) ? e !== e && t !== t : cx(e, t, r, n, zu, a);
}
var Hu = zu, lx = Ki, ux = Hu, fx = 1, dx = 2;
function vx(e, t, r, n) {
  var a = r.length, o = a, i = !n;
  if (e == null)
    return !o;
  for (e = Object(e); a--; ) {
    var s = r[a];
    if (i && s[2] ? s[1] !== e[s[0]] : !(s[0] in e))
      return !1;
  }
  for (; ++a < o; ) {
    s = r[a];
    var c = s[0], l = e[c], u = s[1];
    if (i && s[2]) {
      if (l === void 0 && !(c in e))
        return !1;
    } else {
      var f = new lx();
      if (n)
        var d = n(l, u, c, e, t, f);
      if (!(d === void 0 ? ux(u, l, fx | dx, n, f) : d))
        return !1;
    }
  }
  return !0;
}
var px = vx, hx = qt;
function gx(e) {
  return e === e && !hx(e);
}
var Uu = gx, mx = Uu, bx = Qi;
function yx(e) {
  for (var t = bx(e), r = t.length; r--; ) {
    var n = t[r], a = e[n];
    t[r] = [n, a, mx(a)];
  }
  return t;
}
var wx = yx;
function xx(e, t) {
  return function(r) {
    return r == null ? !1 : r[e] === t && (t !== void 0 || e in Object(r));
  };
}
var Wu = xx, kx = px, _x = wx, Dx = Wu;
function Ax(e) {
  var t = _x(e);
  return t.length == 1 && t[0][2] ? Dx(t[0][0], t[0][1]) : function(r) {
    return r === e || kx(r, e, t);
  };
}
var Cx = Ax, Mx = Su, $x = co;
function Ox(e, t) {
  t = Mx(t, e);
  for (var r = 0, n = t.length; e != null && r < n; )
    e = e[$x(t[r++])];
  return r && r == n ? e : void 0;
}
var Ku = Ox, Ix = Ku;
function Sx(e, t, r) {
  var n = e == null ? void 0 : Ix(e, t);
  return n === void 0 ? r : n;
}
var Cr = Sx;
function Tx(e, t) {
  return e != null && t in Object(e);
}
var Px = Tx, Ex = Px, Yx = Pu;
function Nx(e, t) {
  return e != null && Yx(e, t, Ex);
}
var Lx = Nx, Rx = Hu, Fx = Cr, Bx = Lx, jx = Fi, zx = Uu, Hx = Wu, Ux = co, Wx = 1, Kx = 2;
function Gx(e, t) {
  return jx(e) && zx(t) ? Hx(Ux(e), t) : function(r) {
    var n = Fx(r, e);
    return n === void 0 && n === t ? Bx(r, e) : Rx(t, n, Wx | Kx);
  };
}
var Vx = Gx;
function Qx(e) {
  return e;
}
var Zi = Qx;
function Zx(e) {
  return function(t) {
    return t == null ? void 0 : t[e];
  };
}
var qx = Zx, Jx = Ku;
function Xx(e) {
  return function(t) {
    return Jx(t, e);
  };
}
var ek = Xx, tk = qx, rk = ek, nk = Fi, ak = co;
function ok(e) {
  return nk(e) ? tk(ak(e)) : rk(e);
}
var ik = ok, sk = Cx, ck = Vx, lk = Zi, uk = Mt, fk = ik;
function dk(e) {
  return typeof e == "function" ? e : e == null ? lk : typeof e == "object" ? uk(e) ? ck(e[0], e[1]) : sk(e) : fk(e);
}
var Gu = dk;
function vk(e) {
  return function(t, r, n) {
    for (var a = -1, o = Object(t), i = n(t), s = i.length; s--; ) {
      var c = i[e ? s : ++a];
      if (r(o[c], c, o) === !1)
        break;
    }
    return t;
  };
}
var pk = vk, hk = pk, gk = hk(), Vu = gk, mk = Vu, bk = Qi;
function yk(e, t) {
  return e && mk(e, t, bk);
}
var Qu = yk, wk = Jn;
function xk(e, t) {
  return function(r, n) {
    if (r == null)
      return r;
    if (!wk(r))
      return e(r, n);
    for (var a = r.length, o = t ? a : -1, i = Object(r); (t ? o-- : ++o < a) && n(i[o], o, i) !== !1; )
      ;
    return r;
  };
}
var kk = xk, _k = Qu, Dk = kk, Ak = Dk(_k), Ck = Ak, Mk = Ck;
function $k(e, t) {
  var r;
  return Mk(e, function(n, a, o) {
    return r = t(n, a, o), !r;
  }), !!r;
}
var Ok = $k, Ik = dn, Sk = Jn, Tk = Ui, Pk = qt;
function Ek(e, t, r) {
  if (!Pk(r))
    return !1;
  var n = typeof t;
  return (n == "number" ? Sk(r) && Tk(t, r.length) : n == "string" && t in r) ? Ik(r[t], e) : !1;
}
var qi = Ek, Yk = Nu, Nk = Gu, Lk = Ok, Rk = Mt, Fk = qi;
function Bk(e, t, r) {
  var n = Rk(e) ? Yk : Lk;
  return r && Fk(e, t, r) && (t = void 0), n(e, Nk(t));
}
var jk = Bk, zk = Ft, Hk = $t, Uk = "[object Boolean]";
function Wk(e) {
  return e === !0 || e === !1 || Hk(e) && zk(e) == Uk;
}
var Kk = Wk, Gk = Ft, Vk = $t, Qk = "[object Number]";
function Zk(e) {
  return typeof e == "number" || Vk(e) && Gk(e) == Qk;
}
var Ct = Zk, qk = Lr, Jk = function() {
  try {
    var e = qk(Object, "defineProperty");
    return e({}, "", {}), e;
  } catch {
  }
}(), Zu = Jk, Sc = Zu;
function Xk(e, t, r) {
  t == "__proto__" && Sc ? Sc(e, t, {
    configurable: !0,
    enumerable: !0,
    value: r,
    writable: !0
  }) : e[t] = r;
}
var lo = Xk, e_ = lo, t_ = dn, r_ = Object.prototype, n_ = r_.hasOwnProperty;
function a_(e, t, r) {
  var n = e[t];
  (!(n_.call(e, t) && t_(n, r)) || r === void 0 && !(t in e)) && e_(e, t, r);
}
var o_ = a_, i_ = lo, s_ = Qu, c_ = Gu;
function l_(e, t) {
  var r = {};
  return t = c_(t), s_(e, function(n, a, o) {
    i_(r, a, t(n, a, o));
  }), r;
}
var u_ = l_;
function f_(e, t, r) {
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
var qu = f_, d_ = qu, Tc = Math.max;
function v_(e, t, r) {
  return t = Tc(t === void 0 ? e.length - 1 : t, 0), function() {
    for (var n = arguments, a = -1, o = Tc(n.length - t, 0), i = Array(o); ++a < o; )
      i[a] = n[t + a];
    a = -1;
    for (var s = Array(t + 1); ++a < t; )
      s[a] = n[a];
    return s[t] = r(i), d_(e, this, s);
  };
}
var p_ = v_;
function h_(e) {
  return function() {
    return e;
  };
}
var g_ = h_, m_ = g_, Pc = Zu, b_ = Zi, y_ = Pc ? function(e, t) {
  return Pc(e, "toString", {
    configurable: !0,
    enumerable: !1,
    value: m_(t),
    writable: !0
  });
} : b_, w_ = y_, x_ = 800, k_ = 16, __ = Date.now;
function D_(e) {
  var t = 0, r = 0;
  return function() {
    var n = __(), a = k_ - (n - r);
    if (r = n, a > 0) {
      if (++t >= x_)
        return arguments[0];
    } else
      t = 0;
    return e.apply(void 0, arguments);
  };
}
var A_ = D_, C_ = w_, M_ = A_, $_ = M_(C_), O_ = $_, I_ = Zi, S_ = p_, T_ = O_;
function P_(e, t) {
  return T_(S_(e, t, I_), e + "");
}
var Ji = P_;
function E_(e) {
  var t = [];
  if (e != null)
    for (var r in Object(e))
      t.push(r);
  return t;
}
var Y_ = E_, N_ = qt, L_ = Vi, R_ = Y_, F_ = Object.prototype, B_ = F_.hasOwnProperty;
function j_(e) {
  if (!N_(e))
    return R_(e);
  var t = L_(e), r = [];
  for (var n in e)
    n == "constructor" && (t || !B_.call(e, n)) || r.push(n);
  return r;
}
var z_ = j_, H_ = Fu, U_ = z_, W_ = Jn;
function K_(e) {
  return W_(e) ? H_(e, !0) : U_(e);
}
var Xi = K_, G_ = Ji, V_ = dn, Q_ = qi, Z_ = Xi, Ju = Object.prototype, q_ = Ju.hasOwnProperty, J_ = G_(function(e, t) {
  e = Object(e);
  var r = -1, n = t.length, a = n > 2 ? t[2] : void 0;
  for (a && Q_(t[0], t[1], a) && (n = 1); ++r < n; )
    for (var o = t[r], i = Z_(o), s = -1, c = i.length; ++s < c; ) {
      var l = i[s], u = e[l];
      (u === void 0 || V_(u, Ju[l]) && !q_.call(e, l)) && (e[l] = o[l]);
    }
  return e;
}), Ec = J_, X_ = lo, eD = dn;
function tD(e, t, r) {
  (r !== void 0 && !eD(e[t], r) || r === void 0 && !(t in e)) && X_(e, t, r);
}
var Xu = tD, Ta = {}, rD = {
  get exports() {
    return Ta;
  },
  set exports(e) {
    Ta = e;
  }
};
(function(e, t) {
  var r = Rt, n = t && !t.nodeType && t, a = n && !0 && e && !e.nodeType && e, o = a && a.exports === n, i = o ? r.Buffer : void 0, s = i ? i.allocUnsafe : void 0;
  function c(l, u) {
    if (u)
      return l.slice();
    var f = l.length, d = s ? s(f) : new l.constructor(f);
    return l.copy(d), d;
  }
  e.exports = c;
})(rD, Ta);
var Yc = Ru;
function nD(e) {
  var t = new e.constructor(e.byteLength);
  return new Yc(t).set(new Yc(e)), t;
}
var aD = nD, oD = aD;
function iD(e, t) {
  var r = t ? oD(e.buffer) : e.buffer;
  return new e.constructor(r, e.byteOffset, e.length);
}
var sD = iD;
function cD(e, t) {
  var r = -1, n = e.length;
  for (t || (t = Array(n)); ++r < n; )
    t[r] = e[r];
  return t;
}
var lD = cD, uD = qt, Nc = Object.create, fD = /* @__PURE__ */ function() {
  function e() {
  }
  return function(t) {
    if (!uD(t))
      return {};
    if (Nc)
      return Nc(t);
    e.prototype = t;
    var r = new e();
    return e.prototype = void 0, r;
  };
}(), dD = fD, vD = Bu, pD = vD(Object.getPrototypeOf, Object), ef = pD, hD = dD, gD = ef, mD = Vi;
function bD(e) {
  return typeof e.constructor == "function" && !mD(e) ? hD(gD(e)) : {};
}
var yD = bD, wD = Jn, xD = $t;
function kD(e) {
  return xD(e) && wD(e);
}
var _D = kD, DD = Ft, AD = ef, CD = $t, MD = "[object Object]", $D = Function.prototype, OD = Object.prototype, tf = $D.toString, ID = OD.hasOwnProperty, SD = tf.call(Object);
function TD(e) {
  if (!CD(e) || DD(e) != MD)
    return !1;
  var t = AD(e);
  if (t === null)
    return !0;
  var r = ID.call(t, "constructor") && t.constructor;
  return typeof r == "function" && r instanceof r && tf.call(r) == SD;
}
var PD = TD;
function ED(e, t) {
  if (!(t === "constructor" && typeof e[t] == "function") && t != "__proto__")
    return e[t];
}
var rf = ED, YD = o_, ND = lo;
function LD(e, t, r, n) {
  var a = !r;
  r || (r = {});
  for (var o = -1, i = t.length; ++o < i; ) {
    var s = t[o], c = n ? n(r[s], e[s], s, r, e) : void 0;
    c === void 0 && (c = e[s]), a ? ND(r, s, c) : YD(r, s, c);
  }
  return r;
}
var RD = LD, FD = RD, BD = Xi;
function jD(e) {
  return FD(e, BD(e));
}
var zD = jD, Lc = Xu, HD = Ta, UD = sD, WD = lD, KD = yD, Rc = Hi, Fc = Mt, GD = _D, VD = on, QD = Nr, ZD = qt, qD = PD, JD = Gi, Bc = rf, XD = zD;
function eA(e, t, r, n, a, o, i) {
  var s = Bc(e, r), c = Bc(t, r), l = i.get(c);
  if (l) {
    Lc(e, r, l);
    return;
  }
  var u = o ? o(s, c, r + "", e, t, i) : void 0, f = u === void 0;
  if (f) {
    var d = Fc(c), h = !d && VD(c), b = !d && !h && JD(c);
    u = c, d || h || b ? Fc(s) ? u = s : GD(s) ? u = WD(s) : h ? (f = !1, u = HD(c, !0)) : b ? (f = !1, u = UD(c, !0)) : u = [] : qD(c) || Rc(c) ? (u = s, Rc(s) ? u = XD(s) : (!ZD(s) || QD(s)) && (u = KD(c))) : f = !1;
  }
  f && (i.set(c, u), a(u, c, n, o, i), i.delete(c)), Lc(e, r, u);
}
var tA = eA, rA = Ki, nA = Xu, aA = Vu, oA = tA, iA = qt, sA = Xi, cA = rf;
function nf(e, t, r, n, a) {
  e !== t && aA(t, function(o, i) {
    if (a || (a = new rA()), iA(o))
      oA(e, t, i, r, nf, n, a);
    else {
      var s = n ? n(cA(e, i), o, i + "", e, t, a) : void 0;
      s === void 0 && (s = o), nA(e, i, s);
    }
  }, sA);
}
var af = nf, lA = af, jc = qt;
function of(e, t, r, n, a, o) {
  return jc(e) && jc(t) && (o.set(t, e), lA(e, t, void 0, of, o), o.delete(t)), e;
}
var uA = of, fA = Ji, dA = qi;
function vA(e) {
  return fA(function(t, r) {
    var n = -1, a = r.length, o = a > 1 ? r[a - 1] : void 0, i = a > 2 ? r[2] : void 0;
    for (o = e.length > 3 && typeof o == "function" ? (a--, o) : void 0, i && dA(r[0], r[1], i) && (o = a < 3 ? void 0 : o, a = 1), t = Object(t); ++n < a; ) {
      var s = r[n];
      s && e(t, s, n, o);
    }
    return t;
  });
}
var pA = vA, hA = af, gA = pA, mA = gA(function(e, t, r, n) {
  hA(e, t, r, n);
}), bA = mA, yA = qu, wA = Ji, xA = uA, kA = bA, _A = wA(function(e) {
  return e.push(void 0, xA), yA(kA, void 0, e);
}), Kn = _A;
function DA(e) {
  return e && e.length ? e[0] : void 0;
}
var sf = DA;
function AA(e) {
  var t = e == null ? 0 : e.length;
  return t ? e[t - 1] : void 0;
}
var Wr = AA;
const CA = (e) => Object.prototype.toString.call(e).slice(8, -1), qr = (e) => Tb(e) && !isNaN(e.getTime()), Vt = (e) => CA(e) === "Object", cf = Eu, zc = (e, t) => jk(t, (r) => Eu(e, r)), ke = (e, t, r = "0") => {
  for (e = e != null ? String(e) : "", t = t || 2; e.length < t; )
    e = `${r}${e}`;
  return e;
}, wt = (e) => Array.isArray(e), zt = (e) => wt(e) && e.length > 0, Pa = (e) => e == null ? null : document && Et(e) ? document.querySelector(e) : e.$el ?? e, sr = (e, t, r, n = void 0) => {
  e.removeEventListener(t, r, n);
}, cr = (e, t, r, n = void 0) => (e.addEventListener(t, r, n), () => sr(e, t, r, n)), ya = (e, t) => !!e && !!t && (e === t || e.contains(t)), da = (e, t) => {
  (e.key === " " || e.key === "Enter") && (t(e), e.preventDefault());
}, lf = (e, ...t) => {
  const r = {};
  let n;
  for (n in e)
    t.includes(n) || (r[n] = e[n]);
  return r;
}, uf = (e, t) => {
  const r = {};
  return t.forEach((n) => {
    n in e && (r[n] = e[n]);
  }), r;
};
function MA(e, t, r) {
  return Math.min(Math.max(e, t), r);
}
var Ea = {}, $A = {
  get exports() {
    return Ea;
  },
  set exports(e) {
    Ea = e;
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
})($A, Ea);
const OA = /* @__PURE__ */ Au(Ea);
var Ya = {}, IA = {
  get exports() {
    return Ya;
  },
  set exports(e) {
    Ya = e;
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
})(IA, Ya);
const Hc = /* @__PURE__ */ Au(Ya);
function SA(e, t) {
  var r = YA(t);
  return r.formatToParts ? PA(r, e) : EA(r, e);
}
var TA = {
  year: 0,
  month: 1,
  day: 2,
  hour: 3,
  minute: 4,
  second: 5
};
function PA(e, t) {
  try {
    for (var r = e.formatToParts(t), n = [], a = 0; a < r.length; a++) {
      var o = TA[r[a].type];
      o >= 0 && (n[o] = parseInt(r[a].value, 10));
    }
    return n;
  } catch (i) {
    if (i instanceof RangeError)
      return [NaN];
    throw i;
  }
}
function EA(e, t) {
  var r = e.format(t).replace(/\u200E/g, ""), n = /(\d+)\/(\d+)\/(\d+),? (\d+):(\d+):(\d+)/.exec(r);
  return [n[3], n[1], n[2], n[4], n[5], n[6]];
}
var Co = {};
function YA(e) {
  if (!Co[e]) {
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
    Co[e] = r ? new Intl.DateTimeFormat("en-US", {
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
  return Co[e];
}
function ff(e, t, r, n, a, o, i) {
  var s = /* @__PURE__ */ new Date(0);
  return s.setUTCFullYear(e, t, r), s.setUTCHours(n, a, o, i), s;
}
var Uc = 36e5, NA = 6e4, Mo = {
  timezone: /([Z+-].*)$/,
  timezoneZ: /^(Z)$/,
  timezoneHH: /^([+-]\d{2})$/,
  timezoneHHMM: /^([+-]\d{2}):?(\d{2})$/
};
function LA(e, t, r) {
  var n, a;
  if (!e || (n = Mo.timezoneZ.exec(e), n))
    return 0;
  var o;
  if (n = Mo.timezoneHH.exec(e), n)
    return o = parseInt(n[1], 10), Wc(o) ? -(o * Uc) : NaN;
  if (n = Mo.timezoneHHMM.exec(e), n) {
    o = parseInt(n[1], 10);
    var i = parseInt(n[2], 10);
    return Wc(o, i) ? (a = Math.abs(o) * Uc + i * NA, o > 0 ? -a : a) : NaN;
  }
  if (BA(e)) {
    t = new Date(t || Date.now());
    var s = r ? t : RA(t), c = ei(s, e), l = r ? c : FA(t, c, e);
    return -l;
  }
  return NaN;
}
function RA(e) {
  return ff(
    e.getFullYear(),
    e.getMonth(),
    e.getDate(),
    e.getHours(),
    e.getMinutes(),
    e.getSeconds(),
    e.getMilliseconds()
  );
}
function ei(e, t) {
  var r = SA(e, t), n = ff(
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
function FA(e, t, r) {
  var n = e.getTime(), a = n - t, o = ei(new Date(a), r);
  if (t === o)
    return t;
  a -= o - t;
  var i = ei(new Date(a), r);
  return o === i ? o : Math.max(o, i);
}
function Wc(e, t) {
  return -23 <= e && e <= 23 && (t == null || 0 <= t && t <= 59);
}
var Kc = {};
function BA(e) {
  if (Kc[e])
    return !0;
  try {
    return new Intl.DateTimeFormat(void 0, { timeZone: e }), Kc[e] = !0, !0;
  } catch {
    return !1;
  }
}
var jA = /(Z|[+-]\d{2}(?::?\d{2})?| UTC| [a-zA-Z]+\/[a-zA-Z_]+(?:\/[a-zA-Z_]+)?)$/;
const zA = jA;
var $o = 36e5, Gc = 6e4, HA = 2, rt = {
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
  timeZone: zA
};
function UA(e, t) {
  if (arguments.length < 1)
    throw new TypeError("1 argument required, but only " + arguments.length + " present");
  if (e === null)
    return /* @__PURE__ */ new Date(NaN);
  var r = t || {}, n = r.additionalDigits == null ? HA : OA(r.additionalDigits);
  if (n !== 2 && n !== 1 && n !== 0)
    throw new RangeError("additionalDigits must be 0, 1 or 2");
  if (e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]")
    return new Date(e.getTime());
  if (typeof e == "number" || Object.prototype.toString.call(e) === "[object Number]")
    return new Date(e);
  if (!(typeof e == "string" || Object.prototype.toString.call(e) === "[object String]"))
    return /* @__PURE__ */ new Date(NaN);
  var a = WA(e), o = KA(a.date, n), i = o.year, s = o.restDateString, c = GA(s, i);
  if (isNaN(c))
    return /* @__PURE__ */ new Date(NaN);
  if (c) {
    var l = c.getTime(), u = 0, f;
    if (a.time && (u = VA(a.time), isNaN(u)))
      return /* @__PURE__ */ new Date(NaN);
    if (a.timeZone || r.timeZone) {
      if (f = LA(a.timeZone || r.timeZone, new Date(l + u)), isNaN(f))
        return /* @__PURE__ */ new Date(NaN);
    } else
      f = Hc(new Date(l + u)), f = Hc(new Date(l + u + f));
    return new Date(l + u + f);
  } else
    return /* @__PURE__ */ new Date(NaN);
}
function WA(e) {
  var t = {}, r = rt.dateTimePattern.exec(e), n;
  if (r ? (t.date = r[1], n = r[3]) : (r = rt.datePattern.exec(e), r ? (t.date = r[1], n = r[2]) : (t.date = null, n = e)), n) {
    var a = rt.timeZone.exec(n);
    a ? (t.time = n.replace(a[1], ""), t.timeZone = a[1].trim()) : t.time = n;
  }
  return t;
}
function KA(e, t) {
  var r = rt.YYY[t], n = rt.YYYYY[t], a;
  if (a = rt.YYYY.exec(e) || n.exec(e), a) {
    var o = a[1];
    return {
      year: parseInt(o, 10),
      restDateString: e.slice(o.length)
    };
  }
  if (a = rt.YY.exec(e) || r.exec(e), a) {
    var i = a[1];
    return {
      year: parseInt(i, 10) * 100,
      restDateString: e.slice(i.length)
    };
  }
  return {
    year: null
  };
}
function GA(e, t) {
  if (t === null)
    return null;
  var r, n, a, o;
  if (e.length === 0)
    return n = /* @__PURE__ */ new Date(0), n.setUTCFullYear(t), n;
  if (r = rt.MM.exec(e), r)
    return n = /* @__PURE__ */ new Date(0), a = parseInt(r[1], 10) - 1, Qc(t, a) ? (n.setUTCFullYear(t, a), n) : /* @__PURE__ */ new Date(NaN);
  if (r = rt.DDD.exec(e), r) {
    n = /* @__PURE__ */ new Date(0);
    var i = parseInt(r[1], 10);
    return qA(t, i) ? (n.setUTCFullYear(t, 0, i), n) : /* @__PURE__ */ new Date(NaN);
  }
  if (r = rt.MMDD.exec(e), r) {
    n = /* @__PURE__ */ new Date(0), a = parseInt(r[1], 10) - 1;
    var s = parseInt(r[2], 10);
    return Qc(t, a, s) ? (n.setUTCFullYear(t, a, s), n) : /* @__PURE__ */ new Date(NaN);
  }
  if (r = rt.Www.exec(e), r)
    return o = parseInt(r[1], 10) - 1, Zc(t, o) ? Vc(t, o) : /* @__PURE__ */ new Date(NaN);
  if (r = rt.WwwD.exec(e), r) {
    o = parseInt(r[1], 10) - 1;
    var c = parseInt(r[2], 10) - 1;
    return Zc(t, o, c) ? Vc(t, o, c) : /* @__PURE__ */ new Date(NaN);
  }
  return null;
}
function VA(e) {
  var t, r, n;
  if (t = rt.HH.exec(e), t)
    return r = parseFloat(t[1].replace(",", ".")), Oo(r) ? r % 24 * $o : NaN;
  if (t = rt.HHMM.exec(e), t)
    return r = parseInt(t[1], 10), n = parseFloat(t[2].replace(",", ".")), Oo(r, n) ? r % 24 * $o + n * Gc : NaN;
  if (t = rt.HHMMSS.exec(e), t) {
    r = parseInt(t[1], 10), n = parseInt(t[2], 10);
    var a = parseFloat(t[3].replace(",", "."));
    return Oo(r, n, a) ? r % 24 * $o + n * Gc + a * 1e3 : NaN;
  }
  return null;
}
function Vc(e, t, r) {
  t = t || 0, r = r || 0;
  var n = /* @__PURE__ */ new Date(0);
  n.setUTCFullYear(e, 0, 4);
  var a = n.getUTCDay() || 7, o = t * 7 + r + 1 - a;
  return n.setUTCDate(n.getUTCDate() + o), n;
}
var QA = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], ZA = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function df(e) {
  return e % 400 === 0 || e % 4 === 0 && e % 100 !== 0;
}
function Qc(e, t, r) {
  if (t < 0 || t > 11)
    return !1;
  if (r != null) {
    if (r < 1)
      return !1;
    var n = df(e);
    if (n && r > ZA[t] || !n && r > QA[t])
      return !1;
  }
  return !0;
}
function qA(e, t) {
  if (t < 1)
    return !1;
  var r = df(e);
  return !(r && t > 366 || !r && t > 365);
}
function Zc(e, t, r) {
  return !(t < 0 || t > 52 || r != null && (r < 0 || r > 6));
}
function Oo(e, t, r) {
  return !(e != null && (e < 0 || e >= 25) || t != null && (t < 0 || t >= 60) || r != null && (r < 0 || r >= 60));
}
function Ze(e, t) {
  if (t.length < e)
    throw new TypeError(e + " argument" + (e > 1 ? "s" : "") + " required, but only " + t.length + " present");
}
function wa(e) {
  "@babel/helpers - typeof";
  return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? wa = function(r) {
    return typeof r;
  } : wa = function(r) {
    return r && typeof Symbol == "function" && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r;
  }, wa(e);
}
function Jt(e) {
  Ze(1, arguments);
  var t = Object.prototype.toString.call(e);
  return e instanceof Date || wa(e) === "object" && t === "[object Date]" ? new Date(e.getTime()) : typeof e == "number" || t === "[object Number]" ? new Date(e) : ((typeof e == "string" || t === "[object String]") && typeof console < "u" && (console.warn("Starting with v2.0.0-beta.1 date-fns doesn't accept strings as date arguments. Please use `parseISO` to parse strings. See: https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#string-arguments"), console.warn(new Error().stack)), /* @__PURE__ */ new Date(NaN));
}
function mn(e) {
  if (e === null || e === !0 || e === !1)
    return NaN;
  var t = Number(e);
  return isNaN(t) ? t : t < 0 ? Math.ceil(t) : Math.floor(t);
}
var JA = {};
function es() {
  return JA;
}
function Tr(e, t) {
  var r, n, a, o, i, s, c, l;
  Ze(1, arguments);
  var u = es(), f = mn((r = (n = (a = (o = t == null ? void 0 : t.weekStartsOn) !== null && o !== void 0 ? o : t == null || (i = t.locale) === null || i === void 0 || (s = i.options) === null || s === void 0 ? void 0 : s.weekStartsOn) !== null && a !== void 0 ? a : u.weekStartsOn) !== null && n !== void 0 ? n : (c = u.locale) === null || c === void 0 || (l = c.options) === null || l === void 0 ? void 0 : l.weekStartsOn) !== null && r !== void 0 ? r : 0);
  if (!(f >= 0 && f <= 6))
    throw new RangeError("weekStartsOn must be between 0 and 6 inclusively");
  var d = Jt(e), h = d.getDay(), b = (h < f ? 7 : 0) + h - f;
  return d.setDate(d.getDate() - b), d.setHours(0, 0, 0, 0), d;
}
function qc(e) {
  var t = new Date(Date.UTC(e.getFullYear(), e.getMonth(), e.getDate(), e.getHours(), e.getMinutes(), e.getSeconds(), e.getMilliseconds()));
  return t.setUTCFullYear(e.getFullYear()), e.getTime() - t.getTime();
}
var XA = 6048e5;
function e2(e, t, r) {
  Ze(2, arguments);
  var n = Tr(e, r), a = Tr(t, r), o = n.getTime() - qc(n), i = a.getTime() - qc(a);
  return Math.round((o - i) / XA);
}
function t2(e) {
  Ze(1, arguments);
  var t = Jt(e), r = t.getMonth();
  return t.setFullYear(t.getFullYear(), r + 1, 0), t.setHours(0, 0, 0, 0), t;
}
function r2(e) {
  Ze(1, arguments);
  var t = Jt(e);
  return t.setDate(1), t.setHours(0, 0, 0, 0), t;
}
function n2(e, t) {
  return Ze(1, arguments), e2(t2(e), r2(e), t) + 1;
}
function a2(e, t) {
  var r, n, a, o, i, s, c, l;
  Ze(1, arguments);
  var u = Jt(e), f = u.getFullYear(), d = es(), h = mn((r = (n = (a = (o = t == null ? void 0 : t.firstWeekContainsDate) !== null && o !== void 0 ? o : t == null || (i = t.locale) === null || i === void 0 || (s = i.options) === null || s === void 0 ? void 0 : s.firstWeekContainsDate) !== null && a !== void 0 ? a : d.firstWeekContainsDate) !== null && n !== void 0 ? n : (c = d.locale) === null || c === void 0 || (l = c.options) === null || l === void 0 ? void 0 : l.firstWeekContainsDate) !== null && r !== void 0 ? r : 1);
  if (!(h >= 1 && h <= 7))
    throw new RangeError("firstWeekContainsDate must be between 1 and 7 inclusively");
  var b = /* @__PURE__ */ new Date(0);
  b.setFullYear(f + 1, 0, h), b.setHours(0, 0, 0, 0);
  var x = Tr(b, t), w = /* @__PURE__ */ new Date(0);
  w.setFullYear(f, 0, h), w.setHours(0, 0, 0, 0);
  var y = Tr(w, t);
  return u.getTime() >= x.getTime() ? f + 1 : u.getTime() >= y.getTime() ? f : f - 1;
}
function o2(e, t) {
  var r, n, a, o, i, s, c, l;
  Ze(1, arguments);
  var u = es(), f = mn((r = (n = (a = (o = t == null ? void 0 : t.firstWeekContainsDate) !== null && o !== void 0 ? o : t == null || (i = t.locale) === null || i === void 0 || (s = i.options) === null || s === void 0 ? void 0 : s.firstWeekContainsDate) !== null && a !== void 0 ? a : u.firstWeekContainsDate) !== null && n !== void 0 ? n : (c = u.locale) === null || c === void 0 || (l = c.options) === null || l === void 0 ? void 0 : l.firstWeekContainsDate) !== null && r !== void 0 ? r : 1), d = a2(e, t), h = /* @__PURE__ */ new Date(0);
  h.setFullYear(d, 0, f), h.setHours(0, 0, 0, 0);
  var b = Tr(h, t);
  return b;
}
var i2 = 6048e5;
function s2(e, t) {
  Ze(1, arguments);
  var r = Jt(e), n = Tr(r, t).getTime() - o2(r, t).getTime();
  return Math.round(n / i2) + 1;
}
function Na(e) {
  return Ze(1, arguments), Tr(e, {
    weekStartsOn: 1
  });
}
function c2(e) {
  Ze(1, arguments);
  var t = Jt(e), r = t.getFullYear(), n = /* @__PURE__ */ new Date(0);
  n.setFullYear(r + 1, 0, 4), n.setHours(0, 0, 0, 0);
  var a = Na(n), o = /* @__PURE__ */ new Date(0);
  o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0);
  var i = Na(o);
  return t.getTime() >= a.getTime() ? r + 1 : t.getTime() >= i.getTime() ? r : r - 1;
}
function l2(e) {
  Ze(1, arguments);
  var t = c2(e), r = /* @__PURE__ */ new Date(0);
  r.setFullYear(t, 0, 4), r.setHours(0, 0, 0, 0);
  var n = Na(r);
  return n;
}
var u2 = 6048e5;
function f2(e) {
  Ze(1, arguments);
  var t = Jt(e), r = Na(t).getTime() - l2(t).getTime();
  return Math.round(r / u2) + 1;
}
function tt(e, t) {
  Ze(2, arguments);
  var r = Jt(e), n = mn(t);
  return isNaN(n) ? /* @__PURE__ */ new Date(NaN) : (n && r.setDate(r.getDate() + n), r);
}
function La(e, t) {
  Ze(2, arguments);
  var r = Jt(e), n = mn(t);
  if (isNaN(n))
    return /* @__PURE__ */ new Date(NaN);
  if (!n)
    return r;
  var a = r.getDate(), o = new Date(r.getTime());
  o.setMonth(r.getMonth() + n + 1, 0);
  var i = o.getDate();
  return a >= i ? o : (r.setFullYear(o.getFullYear(), o.getMonth(), a), r);
}
function Jc(e, t) {
  Ze(2, arguments);
  var r = mn(t);
  return La(e, r * 12);
}
const d2 = {
  daily: ["year", "month", "day"],
  weekly: ["year", "month", "week"],
  monthly: ["year", "month"]
};
function v2({
  monthComps: e,
  prevMonthComps: t,
  nextMonthComps: r
}, n) {
  const a = [], {
    firstDayOfWeek: o,
    firstWeekday: i,
    isoWeeknumbers: s,
    weeknumbers: c,
    numDays: l,
    numWeeks: u
  } = e, f = i + (i < o ? Ve : 0) - o;
  let d = !0, h = !1, b = !1, x = 0;
  const w = new Intl.DateTimeFormat(n.id, {
    weekday: "long",
    year: "numeric",
    month: "short",
    day: "numeric"
  });
  let y = t.numDays - f + 1, K = t.numDays - y + 1, F = Math.floor((y - 1) / Ve + 1), $ = 1, A = t.numWeeks, X = 1, U = t.month, Y = t.year;
  const re = /* @__PURE__ */ new Date(), te = re.getDate(), D = re.getMonth() + 1, m = re.getFullYear();
  for (let M = 1; M <= oC; M++) {
    for (let J = 1, Q = o; J <= Ve; J++, Q += Q === Ve ? 1 - Ve : 1) {
      d && Q === i && (y = 1, K = e.numDays, F = Math.floor((y - 1) / Ve + 1), $ = Math.floor((l - y) / Ve + 1), A = 1, X = u, U = e.month, Y = e.year, d = !1, h = !0);
      const T = n.getDateFromParams(Y, U, y, 0, 0, 0, 0), z = n.getDateFromParams(Y, U, y, 12, 0, 0, 0), G = n.getDateFromParams(
        Y,
        U,
        y,
        23,
        59,
        59,
        999
      ), se = T, N = `${ke(Y, 4)}-${ke(U, 2)}-${ke(y, 2)}`, ue = J, ee = Ve - J, Se = c[M - 1], we = s[M - 1], Pe = y === te && U === D && Y === m, De = h && y === 1, $e = h && y === l, Re = M === 1, Fe = M === u, lt = J === 1, qe = J === Ve, v = Df(Y, U, y);
      a.push({
        locale: n,
        id: N,
        position: ++x,
        label: y.toString(),
        ariaLabel: w.format(new Date(Y, U - 1, y)),
        day: y,
        dayFromEnd: K,
        weekday: Q,
        weekdayPosition: ue,
        weekdayPositionFromEnd: ee,
        weekdayOrdinal: F,
        weekdayOrdinalFromEnd: $,
        week: A,
        weekFromEnd: X,
        weekPosition: M,
        weeknumber: Se,
        isoWeeknumber: we,
        month: U,
        year: Y,
        date: se,
        startDate: T,
        endDate: G,
        noonDate: z,
        dayIndex: v,
        isToday: Pe,
        isFirstDay: De,
        isLastDay: $e,
        isDisabled: !h,
        isFocusable: !h,
        isFocused: !1,
        inMonth: h,
        inPrevMonth: d,
        inNextMonth: b,
        onTop: Re,
        onBottom: Fe,
        onLeft: lt,
        onRight: qe,
        classes: [
          `id-${N}`,
          `day-${y}`,
          `day-from-end-${K}`,
          `weekday-${Q}`,
          `weekday-position-${ue}`,
          `weekday-ordinal-${F}`,
          `weekday-ordinal-from-end-${$}`,
          `week-${A}`,
          `week-from-end-${X}`,
          {
            "is-today": Pe,
            "is-first-day": De,
            "is-last-day": $e,
            "in-month": h,
            "in-prev-month": d,
            "in-next-month": b,
            "on-top": Re,
            "on-bottom": Fe,
            "on-left": lt,
            "on-right": qe
          }
        ]
      }), h && $e ? (h = !1, b = !0, y = 1, K = l, F = 1, $ = Math.floor((l - y) / Ve + 1), A = 1, X = r.numWeeks, U = r.month, Y = r.year) : (y++, K--, F = Math.floor((y - 1) / Ve + 1), $ = Math.floor((l - y) / Ve + 1));
    }
    A++, X--;
  }
  return a;
}
function p2(e, t, r, n) {
  const a = e.reduce((o, i, s) => {
    const c = Math.floor(s / 7);
    let l = o[c];
    return l || (l = {
      id: `week-${c + 1}`,
      title: "",
      week: i.week,
      weekPosition: i.weekPosition,
      weeknumber: i.weeknumber,
      isoWeeknumber: i.isoWeeknumber,
      weeknumberDisplay: t ? i.weeknumber : r ? i.isoWeeknumber : void 0,
      days: []
    }, o[c] = l), l.days.push(i), o;
  }, Array(e.length / Ve));
  return a.forEach((o) => {
    const i = o.days[0], s = o.days[o.days.length - 1];
    i.month === s.month ? o.title = `${n.formatDate(i.date, "MMMM YYYY")}` : i.year === s.year ? o.title = `${n.formatDate(
      i.date,
      "MMM"
    )} - ${n.formatDate(s.date, "MMM YYYY")}` : o.title = `${n.formatDate(
      i.date,
      "MMM YYYY"
    )} - ${n.formatDate(s.date, "MMM YYYY")}`;
  }), a;
}
function h2(e, t) {
  return e.days.map((r) => ({
    label: t.formatDate(r.date, t.masks.weekdays),
    weekday: r.weekday
  }));
}
function g2(e, t) {
  return `${t}.${ke(e, 2)}`;
}
function vf(e, t, r) {
  return uf(
    r.getDateParts(r.toDate(e)),
    d2[t]
  );
}
function pf({ day: e, week: t, month: r, year: n }, a, o, i) {
  if (o === "daily" && e) {
    const s = new Date(n, r - 1, e), c = tt(s, a);
    return {
      day: c.getDate(),
      month: c.getMonth() + 1,
      year: c.getFullYear()
    };
  } else if (o === "weekly" && t) {
    const c = i.getMonthParts(r, n).firstDayOfMonth, l = tt(c, (t - 1 + a) * 7), u = i.getDateParts(l);
    return {
      week: u.week,
      month: u.month,
      year: u.year
    };
  } else {
    const s = new Date(n, r - 1, 1), c = La(s, a);
    return {
      month: c.getMonth() + 1,
      year: c.getFullYear()
    };
  }
}
function Yt(e) {
  return e != null && e.month != null && e.year != null;
}
function ti(e, t) {
  return !Yt(e) || !Yt(t) ? !1 : (e = e, t = t, e.year !== t.year ? e.year < t.year : e.month && t.month && e.month !== t.month ? e.month < t.month : e.week && t.week && e.week !== t.week ? e.week < t.week : e.day && t.day && e.day !== t.day ? e.day < t.day : !1);
}
function Ra(e, t) {
  return !Yt(e) || !Yt(t) ? !1 : (e = e, t = t, e.year !== t.year ? e.year > t.year : e.month && t.month && e.month !== t.month ? e.month > t.month : e.week && t.week && e.week !== t.week ? e.week > t.week : e.day && t.day && e.day !== t.day ? e.day > t.day : !1);
}
function m2(e, t, r) {
  return (e || !1) && !ti(e, t) && !Ra(e, r);
}
function b2(e, t) {
  return !e && t || e && !t ? !1 : !e && !t ? !0 : (e = e, t = t, e.year === t.year && e.month === t.month && e.week === t.week && e.day === t.day);
}
function y2(e, t, r, n) {
  if (!Yt(e) || !Yt(t))
    return [];
  const a = [];
  for (; !Ra(e, t); )
    a.push(e), e = pf(e, 1, r, n);
  return a;
}
function hf(e) {
  const { day: t, week: r, month: n, year: a } = e;
  let o = `${a}-${ke(n, 2)}`;
  return r && (o = `${o}-w${r}`), t && (o = `${o}-${ke(t, 2)}`), o;
}
function w2(e, t) {
  const { month: r, year: n, showWeeknumbers: a, showIsoWeeknumbers: o } = e, i = new Date(n, r - 1, 15), s = t.getMonthParts(r, n), c = t.getPrevMonthParts(r, n), l = t.getNextMonthParts(r, n), u = v2({ monthComps: s, prevMonthComps: c, nextMonthComps: l }, t), f = p2(u, a, o, t), d = h2(f[0], t);
  return {
    id: hf(e),
    month: r,
    year: n,
    monthTitle: t.formatDate(i, t.masks.title),
    shortMonthLabel: t.formatDate(i, "MMM"),
    monthLabel: t.formatDate(i, "MMMM"),
    shortYearLabel: n.toString().substring(2),
    yearLabel: n.toString(),
    monthComps: s,
    prevMonthComps: c,
    nextMonthComps: l,
    days: u,
    weeks: f,
    weekdays: d
  };
}
function x2(e, t) {
  const { day: r, week: n, view: a, trimWeeks: o } = e, i = {
    ...t,
    ...e,
    title: "",
    viewDays: [],
    viewWeeks: []
  };
  switch (a) {
    case "daily": {
      let s = i.days.find((l) => l.inMonth);
      r ? s = i.days.find((l) => l.day === r && l.inMonth) || s : n && (s = i.days.find((l) => l.week === n && l.inMonth));
      const c = i.weeks[s.week - 1];
      i.viewWeeks = [c], i.viewDays = [s], i.week = s.week, i.weekTitle = c.title, i.day = s.day, i.dayTitle = s.ariaLabel, i.title = i.dayTitle;
      break;
    }
    case "weekly": {
      i.week = n || 1;
      const s = i.weeks[i.week - 1];
      i.viewWeeks = [s], i.viewDays = s.days, i.weekTitle = s.title, i.title = i.weekTitle;
      break;
    }
    default: {
      i.title = i.monthTitle, i.viewWeeks = i.weeks.slice(
        0,
        o ? i.monthComps.numWeeks : void 0
      ), i.viewDays = i.days;
      break;
    }
  }
  return i;
}
class Xc {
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
class Jr {
  constructor(t, r = new Fa()) {
    oe(this, "order"), oe(this, "locale"), oe(this, "start", null), oe(this, "end", null), oe(this, "repeat", null);
    var n;
    this.locale = r;
    const { start: a, end: o, span: i, order: s, repeat: c } = t;
    qr(a) && (this.start = r.getDateParts(a)), qr(o) ? this.end = r.getDateParts(o) : this.start != null && i && (this.end = r.getDateParts(tt(this.start.date, i - 1))), this.order = s ?? 0, c && (this.repeat = new Ba(
      {
        from: (n = this.start) == null ? void 0 : n.date,
        ...c
      },
      {
        locale: this.locale
      }
    ));
  }
  static fromMany(t, r) {
    return (wt(t) ? t : [t]).filter((n) => n).map((n) => Jr.from(n, r));
  }
  static from(t, r) {
    if (t instanceof Jr)
      return t;
    const n = {
      start: null,
      end: null
    };
    return t != null && (wt(t) ? (n.start = t[0] ?? null, n.end = t[1] ?? null) : Vt(t) ? Object.assign(n, t) : (n.start = t, n.end = t)), n.start != null && (n.start = new Date(n.start)), n.end != null && (n.end = new Date(n.end)), new Jr(n, r);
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
class k2 {
  constructor() {
    oe(this, "records", {});
  }
  render(t, r, n) {
    var a, o, i, s;
    let c = null;
    const l = n[0].dayIndex, u = n[n.length - 1].dayIndex;
    return r.hasRepeat ? n.forEach((f) => {
      var d, h;
      if (r.startsOnDay(f)) {
        const b = r.daySpan < 1 / 0 ? r.daySpan : 1;
        c = {
          startDay: f.dayIndex,
          startTime: ((d = r.start) == null ? void 0 : d.time) ?? 0,
          endDay: f.dayIndex + b - 1,
          endTime: ((h = r.end) == null ? void 0 : h.time) ?? xa
        }, this.getRangeRecords(t).push(c);
      }
    }) : r.intersectsDayRange(l, u) && (c = {
      startDay: ((a = r.start) == null ? void 0 : a.dayIndex) ?? -1 / 0,
      startTime: ((o = r.start) == null ? void 0 : o.time) ?? -1 / 0,
      endDay: ((i = r.end) == null ? void 0 : i.dayIndex) ?? 1 / 0,
      endTime: ((s = r.end) == null ? void 0 : s.time) ?? 1 / 0
    }, this.getRangeRecords(t).push(c)), c;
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
    return r.forEach(({ data: o, ranges: i }) => {
      i.filter((s) => s.startDay <= a && s.endDay >= a).forEach((s) => {
        const c = a === s.startDay, l = a === s.endDay, u = c ? s.startTime : 0, f = new Date(t.startDate.getTime() + u), d = l ? s.endTime : xa, h = new Date(t.endDate.getTime() + d), b = u === 0 && d === xa, x = o.order || 0;
        n.push({
          ...s,
          data: o,
          onStart: c,
          onEnd: l,
          startTime: u,
          startDate: f,
          endTime: d,
          endDate: h,
          allDay: b,
          order: x
        });
      });
    }), n.sort((o, i) => o.order - i.order), n;
  }
}
const Qt = {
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
Qt.en = Qt["en-US"];
Qt.es = Qt["es-ES"];
Qt.no = Qt.nb;
Qt.zh = Qt["zh-CN"];
const _2 = Object.entries(Qt).reduce(
  (e, [t, { dow: r, L: n }]) => (e[t] = {
    id: t,
    firstDayOfWeek: r,
    masks: { L: n }
  }, e),
  {}
), D2 = "MMMM YYYY", A2 = "W", C2 = "MMM", M2 = "h A", $2 = [
  "L",
  "YYYY-MM-DD",
  "YYYY/MM/DD"
], O2 = [
  "L h:mm A",
  "YYYY-MM-DD h:mm A",
  "YYYY/MM/DD h:mm A"
], I2 = [
  "L HH:mm",
  "YYYY-MM-DD HH:mm",
  "YYYY/MM/DD HH:mm"
], S2 = [
  "h:mm A"
], T2 = [
  "HH:mm"
], P2 = "WWW, MMM D, YYYY", E2 = [
  "L",
  "YYYY-MM-DD",
  "YYYY/MM/DD"
], Y2 = "iso", N2 = "YYYY-MM-DDTHH:mm:ss.SSSZ", L2 = {
  title: D2,
  weekdays: A2,
  navMonths: C2,
  hours: M2,
  input: $2,
  inputDateTime: O2,
  inputDateTime24hr: I2,
  inputTime: S2,
  inputTime24hr: T2,
  dayPopover: P2,
  data: E2,
  model: Y2,
  iso: N2
}, R2 = 300, F2 = 60, B2 = 80, j2 = {
  maxSwipeTime: R2,
  minHorizontalSwipeDistance: F2,
  maxVerticalSwipeDistance: B2
}, z2 = {
  componentPrefix: "V",
  color: "blue",
  isDark: !1,
  navVisibility: "click",
  titlePosition: "center",
  transition: "slide-h",
  touch: j2,
  masks: L2,
  locales: _2,
  datePicker: {
    updateOnInput: !0,
    inputDebounce: 1e3,
    popover: {
      visibility: "hover-focus",
      placement: "bottom-start",
      isInteractive: !0
    }
  }
}, ri = ln(z2), H2 = _(() => u_(ri.locales, (e) => (e.masks = Kn(e.masks, ri.masks), e))), vr = (e) => typeof window < "u" && cf(window.__vcalendar__, e) ? Cr(window.__vcalendar__, e) : Cr(ri, e), U2 = 12, W2 = 5;
function K2(e, t) {
  const r = new Intl.DateTimeFormat().resolvedOptions().locale;
  let n;
  Et(e) ? n = e : cf(e, "id") && (n = e.id), n = (n || r).toLowerCase();
  const a = Object.keys(t), o = (c) => a.find((l) => l.toLowerCase() === c);
  n = o(n) || o(n.substring(0, 2)) || r;
  const i = {
    ...t["en-IE"],
    ...t[n],
    id: n,
    monthCacheSize: U2,
    pageCacheSize: W2
  };
  return Vt(e) ? Kn(e, i) : i;
}
class Fa {
  constructor(t = void 0, r) {
    oe(this, "id"), oe(this, "daysInWeek"), oe(this, "firstDayOfWeek"), oe(this, "masks"), oe(this, "timezone"), oe(this, "hourLabels"), oe(this, "dayNames"), oe(this, "dayNamesShort"), oe(this, "dayNamesShorter"), oe(this, "dayNamesNarrow"), oe(this, "monthNames"), oe(this, "monthNamesShort"), oe(this, "relativeTimeNames"), oe(this, "amPm", ["am", "pm"]), oe(this, "monthCache"), oe(this, "pageCache");
    const { id: n, firstDayOfWeek: a, masks: o, monthCacheSize: i, pageCacheSize: s } = K2(t, H2.value);
    this.monthCache = new Xc(
      i,
      pC,
      hC
    ), this.pageCache = new Xc(s, hf, w2), this.id = n, this.daysInWeek = Ve, this.firstDayOfWeek = MA(a, 1, Ve), this.masks = o, this.timezone = r || void 0, this.hourLabels = this.getHourLabels(), this.dayNames = Io("long", this.id), this.dayNamesShort = Io("short", this.id), this.dayNamesShorter = this.dayNamesShort.map((c) => c.substring(0, 2)), this.dayNamesNarrow = Io("narrow", this.id), this.monthNames = ol("long", this.id), this.monthNamesShort = ol("short", this.id), this.relativeTimeNames = bC(this.id);
  }
  formatDate(t, r) {
    return _C(t, r, this);
  }
  parseDate(t, r) {
    return il(t, r, this);
  }
  toDate(t, r = {}) {
    const n = /* @__PURE__ */ new Date(NaN);
    let a = n;
    const { fillDate: o, mask: i, patch: s, rules: c } = r;
    if (Ct(t) ? (r.type = "number", a = /* @__PURE__ */ new Date(+t)) : Et(t) ? (r.type = "string", a = t ? il(t, i || "iso", this) : n) : qr(t) ? (r.type = "date", a = new Date(t.getTime())) : ts(t) && (r.type = "object", a = this.getDateFromParts(t)), a && (s || c)) {
      let l = this.getDateParts(a);
      if (s && o != null) {
        const u = this.getDateParts(this.toDate(o));
        l = this.getDateParts(
          this.toDate({ ...u, ...uf(l, aC[s]) })
        );
      }
      c && (l = kC(l, c)), a = this.getDateFromParts(l);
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
    return Jr.from(t, this);
  }
  ranges(t) {
    return Jr.fromMany(t, this);
  }
  getDateParts(t) {
    return vC(t, this);
  }
  getDateFromParts(t) {
    return Cf(t, this.timezone);
  }
  getDateFromParams(t, r, n, a, o, i, s) {
    return this.getDateFromParts({
      year: t,
      month: r,
      day: n,
      hours: a,
      minutes: o,
      seconds: i,
      milliseconds: s
    });
  }
  getPage(t) {
    const r = this.pageCache.getOrSet(t, this);
    return x2(t, r);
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
    return mC().map((t) => this.formatDate(t, this.masks.hours));
  }
  getDayId(t) {
    return this.formatDate(t, "YYYY-MM-DD");
  }
}
var zr = /* @__PURE__ */ ((e) => (e.Any = "any", e.All = "all", e))(zr || {}), gf = /* @__PURE__ */ ((e) => (e.Days = "days", e.Weeks = "weeks", e.Months = "months", e.Years = "years", e))(gf || {}), mf = /* @__PURE__ */ ((e) => (e.Days = "days", e.Weekdays = "weekdays", e.Weeks = "weeks", e.Months = "months", e.Years = "years", e))(mf || {}), bf = /* @__PURE__ */ ((e) => (e.OrdinalWeekdays = "ordinalWeekdays", e))(bf || {});
class G2 {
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
        return rs(this.from.date, r) % this.interval === 0;
      case "weeks":
        return fC(this.from.date, r) % this.interval === 0;
      case "months":
        return dC(this.from.date, r) % this.interval === 0;
      case "years":
        return Af(this.from.date, r) % this.interval === 0;
      default:
        return !1;
    }
  }
}
class bn {
  constructor(t, r, n, a) {
    oe(this, "components", []), this.type = t, this.validator = n, this.getter = a, this.components = this.normalizeComponents(r);
  }
  static create(t, r) {
    switch (t) {
      case "days":
        return new V2(r);
      case "weekdays":
        return new Q2(r);
      case "weeks":
        return new Z2(r);
      case "months":
        return new q2(r);
      case "years":
        return new J2(r);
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
class V2 extends bn {
  constructor(t) {
    super(
      "days",
      t,
      tC,
      ({ day: r, dayFromEnd: n }) => [r, -n]
    );
  }
}
class Q2 extends bn {
  constructor(t) {
    super(
      "weekdays",
      t,
      ni,
      ({ weekday: r }) => [r]
    );
  }
}
class Z2 extends bn {
  constructor(t) {
    super(
      "weeks",
      t,
      rC,
      ({ week: r, weekFromEnd: n }) => [r, -n]
    );
  }
}
class q2 extends bn {
  constructor(t) {
    super("months", t, nC, ({ month: r }) => [
      r
    ]);
  }
}
class J2 extends bn {
  constructor(t) {
    super("years", t, Ct, ({ year: r }) => [r]);
  }
}
class X2 {
  constructor(t, r) {
    oe(this, "components"), this.type = t, this.components = this.normalizeComponents(r);
  }
  normalizeArrayConfig(t) {
    const r = [];
    return t.forEach((n, a) => {
      if (Ct(n)) {
        if (a === 0)
          return;
        if (!el(t[0])) {
          console.error(
            `Ordinal range for "${this.type}" rule is from -5 to -1 or 1 to 5. This rule will be skipped.`
          );
          return;
        }
        if (!ni(n)) {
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
      if (Ct(n)) {
        if (a === 0)
          return;
        if (!el(t[0])) {
          console.error(
            `Ordinal range for "${this.type}" rule is from -5 to -1 or 1 to 5. This rule will be skipped.`
          );
          return;
        }
        if (!ni(n)) {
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
      ([o, i]) => (o === n || o === -a) && r === i
    );
  }
}
class eC {
  constructor(t) {
    oe(this, "type", "function"), oe(this, "validated", !0), this.fn = t, Nr(t) || (console.error(
      "The function rule requires a valid function. This rule will be skipped."
    ), this.validated = !1);
  }
  passes(t) {
    return this.validated ? this.fn(t) : !0;
  }
}
class Ba {
  constructor(t, r = {}, n) {
    oe(this, "validated", !0), oe(this, "config"), oe(this, "type", zr.Any), oe(this, "from"), oe(this, "until"), oe(this, "rules", []), oe(this, "locale", new Fa()), this.parent = n, r.locale && (this.locale = r.locale), this.config = t, Nr(t) ? (this.type = zr.All, this.rules = [new eC(t)]) : wt(t) ? (this.type = zr.Any, this.rules = t.map((a) => new Ba(a, r, this))) : Vt(t) ? (this.type = zr.All, this.from = t.from ? this.locale.getDateParts(t.from) : n == null ? void 0 : n.from, this.until = t.until ? this.locale.getDateParts(t.until) : n == null ? void 0 : n.until, this.rules = this.getObjectRules(t)) : (console.error("Rule group configuration must be an object or an array."), this.validated = !1);
  }
  getObjectRules(t) {
    const r = [];
    if (t.every && (Et(t.every) && (t.every = [1, `${t.every}s`]), wt(t.every))) {
      const [n = 1, a = gf.Days] = t.every;
      r.push(new G2(a, n, this.from));
    }
    return Object.values(mf).forEach((n) => {
      n in t && r.push(bn.create(n, t[n]));
    }), Object.values(bf).forEach((n) => {
      n in t && r.push(new X2(n, t[n]));
    }), t.on != null && (wt(t.on) || (t.on = [t.on]), r.push(
      new Ba(t.on, { locale: this.locale }, this.parent)
    )), r;
  }
  passes(t) {
    return this.validated ? this.from && t.dayIndex <= this.from.dayIndex || this.until && t.dayIndex >= this.until.dayIndex ? !1 : this.type === zr.Any ? this.rules.some((r) => r.passes(t)) : this.rules.every((r) => r.passes(t)) : !0;
  }
}
function tC(e) {
  return Ct(e) ? e >= 1 && e <= 31 : !1;
}
function ni(e) {
  return Ct(e) ? e >= 1 && e <= 7 : !1;
}
function rC(e) {
  return Ct(e) ? e >= -6 && e <= -1 || e >= 1 && e <= 6 : !1;
}
function nC(e) {
  return Ct(e) ? e >= 1 && e <= 12 : !1;
}
function el(e) {
  return !(!Ct(e) || e < -5 || e > 5 || e === 0);
}
const aC = {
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
}, Ve = 7, oC = 6, yf = 1e3, wf = yf * 60, xf = wf * 60, xa = xf * 24, iC = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], sC = ["L", "iso"], On = {
  milliseconds: [0, 999, 3],
  seconds: [0, 59, 2],
  minutes: [0, 59, 2],
  hours: [0, 23, 2]
}, kf = /d{1,2}|W{1,4}|M{1,4}|YY(?:YY)?|S{1,3}|Do|Z{1,4}|([HhMsDm])\1?|[aA]|"[^"]*"|'[^']*'/g, cC = /\[([^]*?)\]/gm, tl = {
  D(e) {
    return e.day;
  },
  DD(e) {
    return ke(e.day, 2);
  },
  // Do(d: DateParts, l: Locale) {
  //   return l.DoFn(d.day);
  // },
  d(e) {
    return e.weekday - 1;
  },
  dd(e) {
    return ke(e.weekday - 1, 2);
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
    return ke(e.month, 2);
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
    return ke(e.year, 4);
  },
  h(e) {
    return e.hours % 12 || 12;
  },
  hh(e) {
    return ke(e.hours % 12 || 12, 2);
  },
  H(e) {
    return e.hours;
  },
  HH(e) {
    return ke(e.hours, 2);
  },
  m(e) {
    return e.minutes;
  },
  mm(e) {
    return ke(e.minutes, 2);
  },
  s(e) {
    return e.seconds;
  },
  ss(e) {
    return ke(e.seconds, 2);
  },
  S(e) {
    return Math.round(e.milliseconds / 100);
  },
  SS(e) {
    return ke(Math.round(e.milliseconds / 10), 2);
  },
  SSS(e) {
    return ke(e.milliseconds, 3);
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
    return `${t > 0 ? "-" : "+"}${ke(Math.floor(Math.abs(t) / 60), 2)}`;
  },
  ZZZ(e) {
    const t = e.timezoneOffset;
    return `${t > 0 ? "-" : "+"}${ke(
      Math.floor(Math.abs(t) / 60) * 100 + Math.abs(t) % 60,
      4
    )}`;
  },
  ZZZZ(e) {
    const t = e.timezoneOffset;
    return `${t > 0 ? "-" : "+"}${ke(Math.floor(Math.abs(t) / 60), 2)}:${ke(
      Math.abs(t) % 60,
      2
    )}`;
  }
}, rr = /\d\d?/, lC = /\d{3}/, uC = /\d{4}/, An = /[0-9]*['a-z\u00A0-\u05FF\u0700-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]+|[\u0600-\u06FF/]+(\s*?[\u0600-\u06FF]+){1,2}/i, rl = () => {
}, nl = (e) => (t, r, n) => {
  const a = n[e].indexOf(
    r.charAt(0).toUpperCase() + r.substr(1).toLowerCase()
  );
  ~a && (t.month = a);
}, Ae = {
  D: [
    rr,
    (e, t) => {
      e.day = t;
    }
  ],
  Do: [
    new RegExp(rr.source + An.source),
    (e, t) => {
      e.day = parseInt(t, 10);
    }
  ],
  d: [rr, rl],
  W: [An, rl],
  M: [
    rr,
    (e, t) => {
      e.month = t - 1;
    }
  ],
  MMM: [An, nl("monthNamesShort")],
  MMMM: [An, nl("monthNames")],
  YY: [
    rr,
    (e, t) => {
      const n = +(/* @__PURE__ */ new Date()).getFullYear().toString().substr(0, 2);
      e.year = +`${t > 68 ? n - 1 : n}${t}`;
    }
  ],
  YYYY: [
    uC,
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
    lC,
    (e, t) => {
      e.milliseconds = t;
    }
  ],
  h: [
    rr,
    (e, t) => {
      e.hours = t;
    }
  ],
  m: [
    rr,
    (e, t) => {
      e.minutes = t;
    }
  ],
  s: [
    rr,
    (e, t) => {
      e.seconds = t;
    }
  ],
  a: [
    An,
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
Ae.DD = Ae.D;
Ae.dd = Ae.d;
Ae.WWWW = Ae.WWW = Ae.WW = Ae.W;
Ae.MM = Ae.M;
Ae.mm = Ae.m;
Ae.hh = Ae.H = Ae.HH = Ae.h;
Ae.ss = Ae.s;
Ae.A = Ae.a;
Ae.ZZZZ = Ae.ZZZ = Ae.ZZ = Ae.Z;
function _f(e, t) {
  return (zt(e) && e || [
    Et(e) && e || "YYYY-MM-DD"
  ]).map(
    (r) => sC.reduce(
      (n, a) => n.replace(a, t.masks[a] || ""),
      r
    )
  );
}
function ts(e) {
  return Vt(e) && "year" in e && "month" in e && "day" in e;
}
function al(e, t = 1) {
  const r = e.getDay() + 1, n = r >= t ? t - r : -(7 - (t - r));
  return tt(e, n);
}
function Df(e, t, r) {
  const n = Date.UTC(e, t - 1, r);
  return rs(/* @__PURE__ */ new Date(0), new Date(n));
}
function rs(e, t) {
  return Math.round((t.getTime() - e.getTime()) / xa);
}
function fC(e, t) {
  return Math.ceil(rs(al(e), al(t)) / 7);
}
function Af(e, t) {
  return t.getUTCFullYear() - e.getUTCFullYear();
}
function dC(e, t) {
  return Af(e, t) * 12 + (t.getMonth() - e.getMonth());
}
function Cf(e, t = "") {
  const r = /* @__PURE__ */ new Date(), {
    year: n = r.getFullYear(),
    month: a = r.getMonth() + 1,
    day: o = r.getDate(),
    hours: i = 0,
    minutes: s = 0,
    seconds: c = 0,
    milliseconds: l = 0
  } = e;
  if (t) {
    const u = `${ke(n, 4)}-${ke(a, 2)}-${ke(o, 2)}T${ke(
      i,
      2
    )}:${ke(s, 2)}:${ke(c, 2)}.${ke(l, 3)}`;
    return UA(u, { timeZone: t });
  }
  return new Date(n, a - 1, o, i, s, c, l);
}
function vC(e, t) {
  let r = new Date(e.getTime());
  t.timezone && (r = new Date(
    e.toLocaleString("en-US", { timeZone: t.timezone })
  ), r.setMilliseconds(e.getMilliseconds()));
  const n = r.getMilliseconds(), a = r.getSeconds(), o = r.getMinutes(), i = r.getHours(), s = n + a * yf + o * wf + i * xf, c = r.getMonth() + 1, l = r.getFullYear(), u = t.getMonthParts(c, l), f = r.getDate(), d = u.numDays - f + 1, h = r.getDay() + 1, b = Math.floor((f - 1) / 7 + 1), x = Math.floor((u.numDays - f) / 7 + 1), w = Math.ceil(
    (f + Math.abs(u.firstWeekday - u.firstDayOfWeek)) / 7
  ), y = u.numWeeks - w + 1, K = u.weeknumbers[w], F = Df(l, c, f);
  return {
    milliseconds: n,
    seconds: a,
    minutes: o,
    hours: i,
    time: s,
    day: f,
    dayFromEnd: d,
    weekday: h,
    weekdayOrdinal: b,
    weekdayOrdinalFromEnd: x,
    week: w,
    weekFromEnd: y,
    weeknumber: K,
    month: c,
    year: l,
    date: r,
    dateTime: r.getTime(),
    dayIndex: F,
    timezoneOffset: 0,
    isValid: !0
  };
}
function pC(e, t, r) {
  return `${t}-${e}-${r}`;
}
function hC(e, t, r) {
  const n = t % 4 === 0 && t % 100 !== 0 || t % 400 === 0, a = new Date(t, e - 1, 1), o = a.getDay() + 1, i = e === 2 && n ? 29 : iC[e - 1], s = r - 1, c = n2(a, {
    weekStartsOn: s
  }), l = [], u = [];
  for (let f = 0; f < c; f++) {
    const d = tt(a, f * 7);
    l.push(s2(d, { weekStartsOn: s })), u.push(f2(d));
  }
  return {
    firstDayOfWeek: r,
    firstDayOfMonth: a,
    inLeapYear: n,
    firstWeekday: o,
    numDays: i,
    numWeeks: c,
    month: e,
    year: t,
    weeknumbers: l,
    isoWeeknumbers: u
  };
}
function gC() {
  const e = [];
  for (let a = 0; a < Ve; a++)
    e.push(
      Cf({
        year: 2020,
        month: 1,
        day: 5 + a,
        hours: 12
      })
    );
  return e;
}
function Io(e, t = void 0) {
  const r = new Intl.DateTimeFormat(t, {
    weekday: e
  });
  return gC().map((n) => r.format(n));
}
function mC() {
  const e = [];
  for (let t = 0; t <= 24; t++)
    e.push(new Date(2e3, 0, 1, t));
  return e;
}
function bC(e = void 0) {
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
function Mf() {
  const e = [];
  for (let t = 0; t < 12; t++)
    e.push(new Date(2e3, t, 15));
  return e;
}
function ol(e, t = void 0) {
  const r = new Intl.DateTimeFormat(t, {
    month: e,
    timeZone: "UTC"
  });
  return Mf().map((n) => r.format(n));
}
function yC(e, t, r) {
  return Ct(t) ? t === e : wt(t) ? t.includes(e) : Nr(t) ? t(e, r) : !(t.min != null && t.min > e || t.max != null && t.max < e || t.interval != null && e % t.interval !== 0);
}
function In(e, t, r) {
  const n = [], [a, o, i] = t;
  for (let s = a; s <= o; s++)
    (r == null || yC(s, r, e)) && n.push({
      value: s,
      label: ke(s, i)
    });
  return n;
}
function wC(e, t) {
  return {
    milliseconds: In(
      e,
      On.milliseconds,
      t.milliseconds
    ),
    seconds: In(e, On.seconds, t.seconds),
    minutes: In(e, On.minutes, t.minutes),
    hours: In(e, On.hours, t.hours)
  };
}
function xC(e, t, r, n) {
  const o = In(e, t, n).reduce((i, s) => {
    if (s.disabled)
      return i;
    if (isNaN(i))
      return s.value;
    const c = Math.abs(i - r);
    return Math.abs(s.value - r) < c ? s.value : i;
  }, NaN);
  return isNaN(o) ? r : o;
}
function kC(e, t) {
  const r = { ...e };
  return Object.entries(t).forEach(([n, a]) => {
    const o = On[n], i = e[n];
    r[n] = xC(
      e,
      o,
      i,
      a
    );
  }), r;
}
function il(e, t, r) {
  return _f(t, r).map((a) => {
    if (typeof a != "string")
      throw new Error("Invalid mask");
    let o = e;
    if (o.length > 1e3)
      return !1;
    let i = !0;
    const s = {};
    if (a.replace(kf, (u) => {
      if (Ae[u]) {
        const f = Ae[u], d = o.search(f[0]);
        ~d ? o.replace(f[0], (h) => (f[1](s, h, r), o = o.substr(d + h.length), h)) : i = !1;
      }
      return Ae[u] ? "" : u.slice(1, u.length - 1);
    }), !i)
      return !1;
    const c = /* @__PURE__ */ new Date();
    s.hours != null && (s.isPm === !0 && +s.hours != 12 ? s.hours = +s.hours + 12 : s.isPm === !1 && +s.hours == 12 && (s.hours = 0));
    let l;
    return s.timezoneOffset != null ? (s.minutes = +(s.minutes || 0) - +s.timezoneOffset, l = new Date(
      Date.UTC(
        s.year || c.getFullYear(),
        s.month || 0,
        s.day || 1,
        s.hours || 0,
        s.minutes || 0,
        s.seconds || 0,
        s.milliseconds || 0
      )
    )) : l = r.getDateFromParts({
      year: s.year || c.getFullYear(),
      month: (s.month || 0) + 1,
      day: s.day || 1,
      hours: s.hours || 0,
      minutes: s.minutes || 0,
      seconds: s.seconds || 0,
      milliseconds: s.milliseconds || 0
    }), l;
  }).find((a) => a) || new Date(e);
}
function _C(e, t, r) {
  if (e == null)
    return "";
  let n = _f(t, r)[0];
  /Z$/.test(n) && (r.timezone = "utc");
  const a = [];
  n = n.replace(cC, (i, s) => (a.push(s), "??"));
  const o = r.getDateParts(e);
  return n = n.replace(
    kf,
    (i) => i in tl ? tl[i](o, r) : i.slice(1, i.length - 1)
  ), n.replace(/\?\?/g, () => a.shift());
}
let DC = 0;
class $f {
  constructor(t, r, n) {
    oe(this, "key", ""), oe(this, "hashcode", ""), oe(this, "highlight", null), oe(this, "content", null), oe(this, "dot", null), oe(this, "bar", null), oe(this, "event", null), oe(this, "popover", null), oe(this, "customData", null), oe(this, "ranges"), oe(this, "hasRanges", !1), oe(this, "order", 0), oe(this, "pinPage", !1), oe(this, "maxRepeatSpan", 0), oe(this, "locale");
    const { dates: a } = Object.assign(
      this,
      { hashcode: "", order: 0, pinPage: !1 },
      t
    );
    this.key || (this.key = ++DC), this.locale = n, r.normalizeGlyphs(this), this.ranges = n.ranges(a ?? []), this.hasRanges = !!zt(this.ranges), this.maxRepeatSpan = this.ranges.filter((o) => o.hasRepeat).map((o) => o.daySpan).reduce((o, i) => Math.max(o, i), 0);
  }
  intersectsRange({ start: t, end: r }) {
    if (t == null || r == null)
      return !1;
    const n = this.ranges.filter((i) => !i.hasRepeat);
    for (const i of n)
      if (i.intersectsDayRange(t.dayIndex, r.dayIndex))
        return !0;
    const a = this.ranges.filter((i) => i.hasRepeat);
    if (!a.length)
      return !1;
    let o = t;
    for (this.maxRepeatSpan > 1 && (o = this.locale.getDateParts(tt(o.date, -this.maxRepeatSpan))); o.dayIndex <= r.dayIndex; ) {
      for (const i of a)
        if (i.startsOnDay(o))
          return !0;
      o = this.locale.getDateParts(tt(o.date, 1));
    }
    return !1;
  }
}
function ai(e) {
  document && document.dispatchEvent(
    new CustomEvent("show-popover", {
      detail: e
    })
  );
}
function Gn(e) {
  document && document.dispatchEvent(
    new CustomEvent("hide-popover", {
      detail: e
    })
  );
}
function Of(e) {
  document && document.dispatchEvent(
    new CustomEvent("toggle-popover", {
      detail: e
    })
  );
}
function If(e) {
  const { visibility: t } = e, r = t === "click", n = t === "hover", a = t === "hover-focus", o = t === "focus";
  e.autoHide = !r;
  let i = !1, s = !1;
  const c = (b) => {
    r && (Of({
      ...e,
      target: e.target || b.currentTarget
    }), b.stopPropagation());
  }, l = (b) => {
    i || (i = !0, (n || a) && ai({
      ...e,
      target: e.target || b.currentTarget
    }));
  }, u = () => {
    i && (i = !1, (n || a && !s) && Gn(e));
  }, f = (b) => {
    s || (s = !0, (o || a) && ai({
      ...e,
      target: e.target || b.currentTarget
    }));
  }, d = (b) => {
    s && !ya(b.currentTarget, b.relatedTarget) && (s = !1, (o || a && !i) && Gn(e));
  }, h = {};
  switch (e.visibility) {
    case "click":
      h.click = c;
      break;
    case "hover":
      h.mousemove = l, h.mouseleave = u;
      break;
    case "focus":
      h.focusin = f, h.focusout = d;
      break;
    case "hover-focus":
      h.mousemove = l, h.mouseleave = u, h.focusin = f, h.focusout = d;
      break;
  }
  return h;
}
const sl = (e) => {
  const t = Pa(e);
  if (t == null)
    return;
  const r = t.popoverHandlers;
  !r || !r.length || (r.forEach((n) => n()), delete t.popoverHandlers);
}, cl = (e, t) => {
  const r = Pa(e);
  if (r == null)
    return;
  const n = [], a = If(t);
  Object.entries(a).forEach(([o, i]) => {
    n.push(cr(r, o, i));
  }), r.popoverHandlers = n;
}, Sf = {
  mounted(e, t) {
    const { value: r } = t;
    r && cl(e, r);
  },
  updated(e, t) {
    const { oldValue: r, value: n } = t, a = r == null ? void 0 : r.visibility, o = n == null ? void 0 : n.visibility;
    a !== o && (a && (sl(e), o || Gn(r)), o && cl(e, n));
  },
  unmounted(e) {
    sl(e);
  }
}, AC = (e, t, {
  maxSwipeTime: r,
  minHorizontalSwipeDistance: n,
  maxVerticalSwipeDistance: a
}) => {
  if (!e || !e.addEventListener || !Nr(t))
    return null;
  let o = 0, i = 0, s = null, c = !1;
  function l(f) {
    const d = f.changedTouches[0];
    o = d.screenX, i = d.screenY, s = (/* @__PURE__ */ new Date()).getTime(), c = !0;
  }
  function u(f) {
    if (!c || !s)
      return;
    c = !1;
    const d = f.changedTouches[0], h = d.screenX - o, b = d.screenY - i;
    if ((/* @__PURE__ */ new Date()).getTime() - s < r && Math.abs(h) >= n && Math.abs(b) <= a) {
      const w = { toLeft: !1, toRight: !1 };
      h < 0 ? w.toLeft = !0 : w.toRight = !0, t(w);
    }
  }
  return cr(e, "touchstart", l, { passive: !0 }), cr(e, "touchend", u, { passive: !0 }), () => {
    sr(e, "touchstart", l), sr(e, "touchend", u);
  };
}, ka = {}, CC = (e, t = 10) => {
  ka[e] = Date.now() + t;
}, MC = (e, t) => {
  if (e in ka) {
    const r = ka[e];
    if (Date.now() < r)
      return;
    delete ka[e];
  }
  t();
};
function Tf() {
  return typeof window < "u";
}
function $C(e) {
  return Tf() && e in window;
}
function OC(e) {
  const t = pe(!1), r = _(() => t.value ? "dark" : "light");
  let n, a;
  function o(h) {
    t.value = h.matches;
  }
  function i() {
    $C("matchMedia") && (n = window.matchMedia("(prefers-color-scheme: dark)"), n.addEventListener("change", o), t.value = n.matches);
  }
  function s() {
    const { selector: h = ":root", darkClass: b = "dark" } = e.value, x = document.querySelector(h);
    t.value = x.classList.contains(b);
  }
  function c(h) {
    const { selector: b = ":root", darkClass: x = "dark" } = h;
    if (Tf() && b && x) {
      const w = document.querySelector(b);
      w && (a = new MutationObserver(s), a.observe(w, {
        attributes: !0,
        attributeFilter: ["class"]
      }), t.value = w.classList.contains(x));
    }
  }
  function l() {
    f();
    const h = typeof e.value;
    h === "string" && e.value.toLowerCase() === "system" ? i() : h === "object" ? c(e.value) : t.value = !!e.value;
  }
  const u = Be(() => e.value, () => l(), {
    immediate: !0
  });
  function f() {
    n && (n.removeEventListener("change", o), n = void 0), a && (a.disconnect(), a = void 0);
  }
  function d() {
    f(), u();
  }
  return Vn(() => d()), {
    isDark: t,
    displayMode: r,
    cleanup: d
  };
}
const IC = ["base", "start", "end", "startEnd"], SC = [
  "class",
  "wrapperClass",
  "contentClass",
  "style",
  "contentStyle",
  "color",
  "fillMode"
], TC = { base: {}, start: {}, end: {} };
function ns(e, t, r = TC) {
  let n = e, a = {};
  t === !0 || Et(t) ? (n = Et(t) ? t : n, a = { ...r }) : Vt(t) && (zc(t, IC) ? a = { ...t } : a = {
    base: { ...t },
    start: { ...t },
    end: { ...t }
  });
  const o = Kn(
    a,
    { start: a.startEnd, end: a.startEnd },
    r
  );
  return Object.entries(o).forEach(([i, s]) => {
    let c = n;
    s === !0 || Et(s) ? (c = Et(s) ? s : c, o[i] = { color: c }) : Vt(s) && (zc(s, SC) ? o[i] = { ...s } : o[i] = {}), Kn(o[i], { color: c });
  }), o;
}
class PC {
  constructor() {
    oe(this, "type", "highlight");
  }
  normalizeConfig(t, r) {
    return ns(t, r, {
      base: { fillMode: "light" },
      start: { fillMode: "solid" },
      end: { fillMode: "solid" }
    });
  }
  prepareRender(t) {
    t.highlights = [], t.content || (t.content = []);
  }
  render({ data: t, onStart: r, onEnd: n }, a) {
    const { key: o, highlight: i } = t;
    if (!i)
      return;
    const { highlights: s } = a, { base: c, start: l, end: u } = i;
    r && n ? s.push({
      ...l,
      key: o,
      wrapperClass: `vc-day-layer vc-day-box-center-center vc-attr vc-${l.color}`,
      class: [`vc-highlight vc-highlight-bg-${l.fillMode}`, l.class],
      contentClass: [
        `vc-attr vc-highlight-content-${l.fillMode} vc-${l.color}`,
        l.contentClass
      ]
    }) : r ? (s.push({
      ...c,
      key: `${o}-base`,
      wrapperClass: `vc-day-layer vc-day-box-right-center vc-attr vc-${c.color}`,
      class: [
        `vc-highlight vc-highlight-base-start vc-highlight-bg-${c.fillMode}`,
        c.class
      ]
    }), s.push({
      ...l,
      key: o,
      wrapperClass: `vc-day-layer vc-day-box-center-center vc-attr vc-${l.color}`,
      class: [`vc-highlight vc-highlight-bg-${l.fillMode}`, l.class],
      contentClass: [
        `vc-attr vc-highlight-content-${l.fillMode} vc-${l.color}`,
        l.contentClass
      ]
    })) : n ? (s.push({
      ...c,
      key: `${o}-base`,
      wrapperClass: `vc-day-layer vc-day-box-left-center vc-attr vc-${c.color}`,
      class: [
        `vc-highlight vc-highlight-base-end vc-highlight-bg-${c.fillMode}`,
        c.class
      ]
    }), s.push({
      ...u,
      key: o,
      wrapperClass: `vc-day-layer vc-day-box-center-center vc-attr vc-${u.color}`,
      class: [`vc-highlight vc-highlight-bg-${u.fillMode}`, u.class],
      contentClass: [
        `vc-attr vc-highlight-content-${u.fillMode} vc-${u.color}`,
        u.contentClass
      ]
    })) : s.push({
      ...c,
      key: `${o}-middle`,
      wrapperClass: `vc-day-layer vc-day-box-center-center vc-attr vc-${c.color}`,
      class: [
        `vc-highlight vc-highlight-base-middle vc-highlight-bg-${c.fillMode}`,
        c.class
      ],
      contentClass: [
        `vc-attr vc-highlight-content-${c.fillMode} vc-${c.color}`,
        c.contentClass
      ]
    });
  }
}
class as {
  constructor(t, r) {
    oe(this, "type", ""), oe(this, "collectionType", ""), this.type = t, this.collectionType = r;
  }
  normalizeConfig(t, r) {
    return ns(t, r);
  }
  prepareRender(t) {
    t[this.collectionType] = [];
  }
  render({ data: t, onStart: r, onEnd: n }, a) {
    const { key: o } = t, i = t[this.type];
    if (!o || !i)
      return;
    const s = a[this.collectionType], { base: c, start: l, end: u } = i;
    r ? s.push({
      ...l,
      key: o,
      class: [
        `vc-${this.type} vc-${this.type}-start vc-${l.color} vc-attr`,
        l.class
      ]
    }) : n ? s.push({
      ...u,
      key: o,
      class: [
        `vc-${this.type} vc-${this.type}-end vc-${u.color} vc-attr`,
        u.class
      ]
    }) : s.push({
      ...c,
      key: o,
      class: [
        `vc-${this.type} vc-${this.type}-base vc-${c.color} vc-attr`,
        c.class
      ]
    });
  }
}
class EC extends as {
  constructor() {
    super("content", "content");
  }
  normalizeConfig(t, r) {
    return ns("base", r);
  }
}
class YC extends as {
  constructor() {
    super("dot", "dots");
  }
}
class NC extends as {
  constructor() {
    super("bar", "bars");
  }
}
class LC {
  constructor(t) {
    oe(this, "color"), oe(this, "renderers", [
      new EC(),
      new PC(),
      new YC(),
      new NC()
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
const Pf = Symbol("__vc_base_context__"), Ef = {
  color: {
    type: String,
    default: () => vr("color")
  },
  isDark: {
    type: [Boolean, String, Object],
    default: () => vr("isDark")
  },
  firstDayOfWeek: Number,
  masks: Object,
  locale: [String, Object],
  timezone: String,
  minDate: null,
  maxDate: null,
  disabledDates: null
};
function Yf(e) {
  const t = _(() => e.color ?? ""), r = _(() => e.isDark ?? !1), { displayMode: n } = OC(r), a = _(() => new LC(t.value)), o = _(() => {
    if (e.locale instanceof Fa)
      return e.locale;
    const d = Vt(e.locale) ? e.locale : {
      id: e.locale,
      firstDayOfWeek: e.firstDayOfWeek,
      masks: e.masks
    };
    return new Fa(d, e.timezone);
  }), i = _(() => o.value.masks), s = _(() => e.minDate), c = _(() => e.maxDate), l = _(() => {
    const d = e.disabledDates ? [...e.disabledDates] : [];
    return s.value != null && d.push({
      start: null,
      end: tt(o.value.toDate(s.value), -1)
    }), c.value != null && d.push({
      start: tt(o.value.toDate(c.value), 1),
      end: null
    }), o.value.ranges(d);
  }), u = _(() => new $f(
    {
      key: "disabled",
      dates: l.value,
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
    masks: i,
    minDate: s,
    maxDate: c,
    disabledDates: l,
    disabledAttribute: u
  };
  return un(Pf, f), f;
}
function RC(e) {
  return Wt(Pf, () => Yf(e), !0);
}
function Nf(e) {
  return `__vc_slot_${e}__`;
}
function Lf(e, t = {}) {
  Object.keys(e).forEach((r) => {
    un(Nf(t[r] ?? r), e[r]);
  });
}
function Rf(e) {
  return Wt(Nf(e), null);
}
const FC = {
  ...Ef,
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
    default: () => vr("titlePosition")
  },
  navVisibility: {
    type: String,
    default: () => vr("navVisibility")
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
}, BC = [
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
], Ff = Symbol("__vc_calendar_context__");
function jC(e, { slots: t, emit: r }) {
  const n = pe(null), a = pe(null), o = pe((/* @__PURE__ */ new Date()).getDate()), i = pe(!1), s = pe(Symbol()), c = pe(Symbol()), l = pe(e.view), u = pe([]), f = pe("");
  let d = null, h = null;
  Lf(t);
  const {
    theme: b,
    color: x,
    displayMode: w,
    locale: y,
    masks: K,
    minDate: F,
    maxDate: $,
    disabledAttribute: A,
    disabledDates: X
  } = RC(e), U = _(() => e.rows * e.columns), Y = _(() => e.step || U.value), re = _(() => sf(u.value) ?? null), te = _(() => Wr(u.value) ?? null), D = _(
    () => e.minPage || (F.value ? ee(F.value) : null)
  ), m = _(
    () => e.maxPage || ($.value ? ee($.value) : null)
  ), M = _(() => e.navVisibility), J = _(() => !!e.showWeeknumbers), Q = _(() => !!e.showIsoWeeknumbers), T = _(() => l.value === "monthly"), z = _(() => l.value === "weekly"), G = _(() => l.value === "daily"), se = () => {
    i.value = !0, r("transition-start");
  }, N = () => {
    i.value = !1, r("transition-end"), d && (d.resolve(!0), d = null);
  }, ue = (E, p, I = l.value) => pf(E, p, I, y.value), ee = (E) => vf(E, l.value, y.value), Se = (E) => {
    !A.value || !Fe.value || (E.isDisabled = Fe.value.cellExists(
      A.value.key,
      E.dayIndex
    ));
  }, we = (E) => {
    E.isFocusable = E.inMonth && E.day === o.value;
  }, Pe = (E, p) => {
    for (const I of E)
      for (const q of I.days)
        if (p(q) === !1)
          return;
  }, De = _(
    () => u.value.reduce((E, p) => (E.push(...p.viewDays), E), [])
  ), $e = _(() => {
    const E = [];
    return (e.attributes || []).forEach((p, I) => {
      !p || !p.dates || E.push(
        new $f(
          {
            ...p,
            order: p.order || 0
          },
          b.value,
          y.value
        )
      );
    }), A.value && E.push(A.value), E;
  }), Re = _(() => zt($e.value)), Fe = _(() => {
    const E = new k2();
    return $e.value.forEach((p) => {
      p.ranges.forEach((I) => {
        E.render(p, I, De.value);
      });
    }), E;
  }), lt = _(() => De.value.reduce((E, p) => (E[p.dayIndex] = { day: p, cells: [] }, E[p.dayIndex].cells.push(...Fe.value.getCells(p)), E), {})), qe = (E, p) => {
    const I = e.showWeeknumbers || e.showIsoWeeknumbers;
    return I == null ? "" : Kk(I) ? I ? "left" : "" : I.startsWith("right") ? p > 1 ? "right" : I : E > 1 ? "left" : I;
  }, v = () => {
    var E, p;
    if (!Re.value)
      return null;
    const I = $e.value.find((Te) => Te.pinPage) || $e.value[0];
    if (!I || !I.hasRanges)
      return null;
    const [q] = I.ranges, de = ((E = q.start) == null ? void 0 : E.date) || ((p = q.end) == null ? void 0 : p.date);
    return de ? ee(de) : null;
  }, g = () => {
    if (Yt(re.value))
      return re.value;
    const E = v();
    return Yt(E) ? E : ee(/* @__PURE__ */ new Date());
  }, k = (E, p = {}) => {
    const { view: I = l.value, position: q = 1, force: de } = p, Te = q > 0 ? 1 - q : -(U.value + q);
    let Xe = ue(E, Te, I), ut = ue(Xe, U.value - 1, I);
    return de || (ti(Xe, D.value) ? Xe = D.value : Ra(ut, m.value) && (Xe = ue(m.value, 1 - U.value)), ut = ue(Xe, U.value - 1)), { fromPage: Xe, toPage: ut };
  }, O = (E, p, I = "") => {
    if (I === "none" || I === "fade")
      return I;
    if ((E == null ? void 0 : E.view) !== (p == null ? void 0 : p.view))
      return "fade";
    const q = Ra(p, E), de = ti(p, E);
    return !q && !de ? "fade" : I === "slide-v" ? de ? "slide-down" : "slide-up" : de ? "slide-right" : "slide-left";
  }, C = (E = {}) => new Promise((p, I) => {
    const { position: q = 1, force: de = !1, transition: Te } = E, Xe = Yt(E.page) ? E.page : g(), { fromPage: ut } = k(Xe, {
      position: q,
      force: de
    }), Br = [];
    for (let jr = 0; jr < U.value; jr++) {
      const uo = ue(ut, jr), at = jr + 1, fo = Math.ceil(at / e.columns), ea = e.rows - fo + 1, yn = at % e.columns || e.columns, wn = e.columns - yn + 1, ed = qe(yn, wn);
      Br.push(
        y.value.getPage({
          ...uo,
          view: l.value,
          titlePosition: e.titlePosition,
          trimWeeks: e.trimWeeks,
          position: at,
          row: fo,
          rowFromEnd: ea,
          column: yn,
          columnFromEnd: wn,
          showWeeknumbers: J.value,
          showIsoWeeknumbers: Q.value,
          weeknumberPosition: ed
        })
      );
    }
    f.value = O(
      u.value[0],
      Br[0],
      Te
    ), u.value = Br, f.value && f.value !== "none" ? d = {
      resolve: p,
      reject: I
    } : p(!0);
  }), B = (E) => {
    const p = re.value ?? ee(/* @__PURE__ */ new Date());
    return ue(p, E);
  }, W = (E, p = {}) => {
    const I = Yt(E) ? E : ee(E);
    return Object.assign(
      p,
      k(I, {
        ...p,
        force: !0
      })
    ), y2(
      p.fromPage,
      p.toPage,
      l.value,
      y.value
    ).map((de) => m2(de, D.value, m.value)).some((de) => de);
  }, L = (E, p = {}) => W(B(E), p), j = _(() => L(-Y.value)), S = _(() => L(Y.value)), Z = async (E, p = {}) => !p.force && !W(E, p) ? !1 : (p.fromPage && !b2(p.fromPage, re.value) && (Gn({ id: s.value, hideDelay: 0 }), p.view && (CC("view", 10), l.value = p.view), await C({
    ...p,
    page: p.fromPage,
    position: 1,
    force: !0
  }), r("did-move", u.value)), !0), ae = (E, p = {}) => Z(B(E), p), ne = () => ae(-Y.value), ie = () => ae(Y.value), fe = (E) => {
    const p = T.value ? ".in-month" : "", I = `.id-${y.value.getDayId(E)}${p}`, q = `${I}.vc-focusable, ${I} .vc-focusable`, de = n.value;
    if (de) {
      const Te = de.querySelector(q);
      if (Te)
        return Te.focus(), !0;
    }
    return !1;
  }, he = async (E, p = {}) => fe(E) ? !0 : (await Z(E, p), fe(E)), xe = (E, p) => {
    o.value = E.day, r("dayclick", E, p);
  }, Ee = (E, p) => {
    r("daymouseenter", E, p);
  }, We = (E, p) => {
    r("daymouseleave", E, p);
  }, Ot = (E, p) => {
    o.value = E.day, a.value = E, E.isFocused = !0, r("dayfocusin", E, p);
  }, mr = (E, p) => {
    a.value = null, E.isFocused = !1, r("dayfocusout", E, p);
  }, It = (E, p) => {
    r("daykeydown", E, p);
    const I = E.noonDate;
    let q = null;
    switch (p.key) {
      case "ArrowLeft": {
        q = tt(I, -1);
        break;
      }
      case "ArrowRight": {
        q = tt(I, 1);
        break;
      }
      case "ArrowUp": {
        q = tt(I, -7);
        break;
      }
      case "ArrowDown": {
        q = tt(I, 7);
        break;
      }
      case "Home": {
        q = tt(I, -E.weekdayPosition + 1);
        break;
      }
      case "End": {
        q = tt(I, E.weekdayPositionFromEnd);
        break;
      }
      case "PageUp": {
        p.altKey ? q = Jc(I, -1) : q = La(I, -1);
        break;
      }
      case "PageDown": {
        p.altKey ? q = Jc(I, 1) : q = La(I, 1);
        break;
      }
    }
    q && (p.preventDefault(), he(q).catch());
  }, Fr = (E) => {
    const p = a.value;
    p != null && It(p, E);
  }, ze = (E, p) => {
    r("weeknumberclick", E, p);
  };
  C({
    page: e.initialPage,
    position: e.initialPagePosition
  }), pr(() => {
    !e.disablePageSwipe && n.value && (h = AC(
      n.value,
      ({ toLeft: E = !1, toRight: p = !1 }) => {
        E ? ie() : p && ne();
      },
      vr("touch")
    ));
  }), Vn(() => {
    u.value = [], h && h();
  }), Be(
    () => y.value,
    () => {
      C();
    }
  ), Be(
    () => U.value,
    () => C()
  ), Be(
    () => e.view,
    () => l.value = e.view
  ), Be(
    () => l.value,
    () => {
      MC("view", () => {
        C();
      }), r("update:view", l.value);
    }
  ), Be(
    () => o.value,
    () => {
      Pe(u.value, (E) => we(E));
    }
  ), Gl(() => {
    r("update:pages", u.value), Pe(u.value, (E) => {
      Se(E), we(E);
    });
  });
  const Je = {
    emit: r,
    containerRef: n,
    focusedDay: a,
    inTransition: i,
    navPopoverId: s,
    dayPopoverId: c,
    view: l,
    pages: u,
    transitionName: f,
    theme: b,
    color: x,
    displayMode: w,
    locale: y,
    masks: K,
    attributes: $e,
    disabledAttribute: A,
    disabledDates: X,
    attributeContext: Fe,
    days: De,
    dayCells: lt,
    count: U,
    step: Y,
    firstPage: re,
    lastPage: te,
    canMovePrev: j,
    canMoveNext: S,
    minPage: D,
    maxPage: m,
    isMonthly: T,
    isWeekly: z,
    isDaily: G,
    navVisibility: M,
    showWeeknumbers: J,
    showIsoWeeknumbers: Q,
    getDateAddress: ee,
    canMove: W,
    canMoveBy: L,
    move: Z,
    moveBy: ae,
    movePrev: ne,
    moveNext: ie,
    onTransitionBeforeEnter: se,
    onTransitionAfterEnter: N,
    tryFocusDate: fe,
    focusDate: he,
    onKeydown: Fr,
    onDayKeydown: It,
    onDayClick: xe,
    onDayMouseenter: Ee,
    onDayMouseleave: We,
    onDayFocusin: Ot,
    onDayFocusout: mr,
    onWeeknumberClick: ze
  };
  return un(Ff, Je), Je;
}
function Rr() {
  const e = Wt(Ff);
  if (e)
    return e;
  throw new Error(
    "Calendar context missing. Please verify this component is nested within a valid context provider."
  );
}
const zC = /* @__PURE__ */ Ue({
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
    const n = pe();
    let a = null, o = null;
    const i = ln({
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
    function s(N) {
      N && (i.direction = N.split("-")[0]);
    }
    function c({ placement: N, options: ue }) {
      s(N || (ue == null ? void 0 : ue.placement));
    }
    const l = _(() => ({
      placement: i.placement,
      strategy: i.positionFixed ? "fixed" : "absolute",
      boundary: "",
      modifiers: [
        {
          name: "onUpdate",
          enabled: !0,
          phase: "afterWrite",
          fn: c
        },
        ...i.modifiers || []
      ],
      onFirstUpdate: c
    })), u = _(() => {
      const N = i.direction === "left" || i.direction === "right";
      let ue = "";
      if (i.placement) {
        const ee = i.placement.split("-");
        ee.length > 1 && (ue = ee[1]);
      }
      return ["start", "top", "left"].includes(ue) ? N ? "top" : "left" : ["end", "bottom", "right"].includes(ue) ? N ? "bottom" : "right" : N ? "middle" : "center";
    });
    function f() {
      o && (o.destroy(), o = null);
    }
    function d() {
      Ar(() => {
        const N = Pa(i.target);
        !N || !n.value || (o && o.state.elements.reference !== N && f(), o ? o.update() : o = Yh(
          N,
          n.value,
          l.value
        ));
      });
    }
    function h(N) {
      Object.assign(i, lf(N, "force"));
    }
    function b(N, ue) {
      clearTimeout(r), N > 0 ? r = setTimeout(ue, N) : ue();
    }
    function x(N) {
      return !N || !o ? !1 : Pa(N) === o.state.elements.reference;
    }
    async function w(N = {}) {
      i.force || (N.force && (i.force = !0), b(N.showDelay ?? e.showDelay, () => {
        i.isVisible && (i.force = !1), h({
          ...N,
          isVisible: !0
        }), d();
      }));
    }
    function y(N = {}) {
      o && (N.target && !x(N.target) || i.force || (N.force && (i.force = !0), b(N.hideDelay ?? e.hideDelay, () => {
        i.isVisible || (i.force = !1), i.isVisible = !1;
      })));
    }
    function K(N = {}) {
      N.target != null && (i.isVisible && x(N.target) ? y(N) : w(N));
    }
    function F(N) {
      if (!o)
        return;
      const ue = o.state.elements.reference;
      if (!n.value || !ue)
        return;
      const ee = N.target;
      ya(n.value, ee) || ya(ue, ee) || y({ force: !0 });
    }
    function $(N) {
      (N.key === "Esc" || N.key === "Escape") && y();
    }
    function A({ detail: N }) {
      !N.id || N.id !== e.id || w(N);
    }
    function X({ detail: N }) {
      !N.id || N.id !== e.id || y(N);
    }
    function U({ detail: N }) {
      !N.id || N.id !== e.id || K(N);
    }
    function Y() {
      cr(document, "keydown", $), cr(document, "click", F), cr(document, "show-popover", A), cr(document, "hide-popover", X), cr(document, "toggle-popover", U);
    }
    function re() {
      sr(document, "keydown", $), sr(document, "click", F), sr(document, "show-popover", A), sr(document, "hide-popover", X), sr(document, "toggle-popover", U);
    }
    function te(N) {
      t("before-show", N);
    }
    function D(N) {
      i.force = !1, t("after-show", N);
    }
    function m(N) {
      t("before-hide", N);
    }
    function M(N) {
      i.force = !1, f(), t("after-hide", N);
    }
    function J(N) {
      N.stopPropagation();
    }
    function Q() {
      i.isHovered = !0, i.isInteractive && ["hover", "hover-focus"].includes(i.visibility) && w();
    }
    function T() {
      if (i.isHovered = !1, !o)
        return;
      const N = o.state.elements.reference;
      i.autoHide && !i.isFocused && (!N || N !== document.activeElement) && ["hover", "hover-focus"].includes(i.visibility) && y();
    }
    function z() {
      i.isFocused = !0, i.isInteractive && ["focus", "hover-focus"].includes(i.visibility) && w();
    }
    function G(N) {
      ["focus", "hover-focus"].includes(i.visibility) && (!N.relatedTarget || !ya(n.value, N.relatedTarget)) && (i.isFocused = !1, !i.isHovered && i.autoHide && y());
    }
    function se() {
      a != null && (a.disconnect(), a = null);
    }
    return Be(
      () => n.value,
      (N) => {
        se(), N && (a = new ResizeObserver(() => {
          o && o.update();
        }), a.observe(N));
      }
    ), Be(() => i.placement, s, {
      immediate: !0
    }), pr(() => {
      Y();
    }), Vn(() => {
      f(), se(), re();
    }), {
      ...jd(i),
      popoverRef: n,
      alignment: u,
      hide: y,
      setupPopper: d,
      beforeEnter: te,
      afterEnter: D,
      beforeLeave: m,
      afterLeave: M,
      onClick: J,
      onMouseOver: Q,
      onMouseLeave: T,
      onFocusIn: z,
      onFocusOut: G
    };
  }
}), gr = (e, t) => {
  const r = e.__vccOpts || e;
  for (const [n, a] of t)
    r[n] = a;
  return r;
};
function HC(e, t, r, n, a, o) {
  return R(), V("div", {
    class: _e(["vc-popover-content-wrapper", { "is-interactive": e.isInteractive }]),
    ref: "popoverRef",
    onClick: t[0] || (t[0] = (...i) => e.onClick && e.onClick(...i)),
    onMouseover: t[1] || (t[1] = (...i) => e.onMouseOver && e.onMouseOver(...i)),
    onMouseleave: t[2] || (t[2] = (...i) => e.onMouseLeave && e.onMouseLeave(...i)),
    onFocusin: t[3] || (t[3] = (...i) => e.onFocusIn && e.onFocusIn(...i)),
    onFocusout: t[4] || (t[4] = (...i) => e.onFocusOut && e.onFocusOut(...i))
  }, [
    le(to, {
      name: `vc-${e.transition}`,
      appear: "",
      onBeforeEnter: e.beforeEnter,
      onAfterEnter: e.afterEnter,
      onBeforeLeave: e.beforeLeave,
      onAfterLeave: e.afterLeave
    }, {
      default: Ne(() => [
        e.isVisible ? (R(), V("div", Yr({
          key: 0,
          tabindex: "-1",
          class: `vc-popover-content direction-${e.direction}`
        }, e.$attrs), [
          Qn(e.$slots, "default", {
            direction: e.direction,
            alignment: e.alignment,
            data: e.data,
            hide: e.hide
          }, () => [
            Kt(ge(e.data), 1)
          ]),
          H("span", {
            class: _e([
              "vc-popover-caret",
              `direction-${e.direction}`,
              `align-${e.alignment}`
            ])
          }, null, 2)
        ], 16)) : Ce("", !0)
      ]),
      _: 3
    }, 8, ["name", "onBeforeEnter", "onAfterEnter", "onBeforeLeave", "onAfterLeave"])
  ], 34);
}
const os = /* @__PURE__ */ gr(zC, [["render", HC]]), UC = { class: "vc-day-popover-row" }, WC = {
  key: 0,
  class: "vc-day-popover-row-indicator"
}, KC = { class: "vc-day-popover-row-label" }, GC = /* @__PURE__ */ Ue({
  __name: "PopoverRow",
  props: {
    attribute: null
  },
  setup(e) {
    const t = e, r = _(() => {
      const { content: n, highlight: a, dot: o, bar: i, popover: s } = t.attribute;
      return s && s.hideIndicator ? null : n ? {
        class: `vc-bar vc-day-popover-row-bar vc-attr vc-${n.base.color}`
      } : a ? {
        class: `vc-highlight-bg-solid vc-day-popover-row-highlight vc-attr vc-${a.base.color}`
      } : o ? {
        class: `vc-dot vc-attr vc-${o.base.color}`
      } : i ? {
        class: `vc-bar vc-day-popover-row-bar vc-attr vc-${i.base.color}`
      } : null;
    });
    return (n, a) => (R(), V("div", UC, [
      P(r) ? (R(), V("div", WC, [
        H("span", {
          class: _e(P(r).class)
        }, null, 2)
      ])) : Ce("", !0),
      H("div", KC, [
        Qn(n.$slots, "default", {}, () => [
          Kt(ge(e.attribute.popover ? e.attribute.popover.label : "No content provided"), 1)
        ])
      ])
    ]));
  }
}), VC = {
  inheritAttrs: !1
}, gt = /* @__PURE__ */ Ue({
  ...VC,
  __name: "CalendarSlot",
  props: {
    name: null
  },
  setup(e) {
    const r = Rf(e.name);
    return (n, a) => P(r) ? (R(), Ge(Kl(P(r)), Tn(Yr({ key: 0 }, n.$attrs)), null, 16)) : Qn(n.$slots, "default", { key: 1 });
  }
}), QC = { class: "vc-day-popover-container" }, ZC = {
  key: 0,
  class: "vc-day-popover-header"
}, qC = /* @__PURE__ */ Ue({
  __name: "CalendarDayPopover",
  setup(e) {
    const { dayPopoverId: t, displayMode: r, color: n, masks: a, locale: o } = Rr();
    function i(c, l) {
      return o.value.formatDate(c, l);
    }
    function s(c) {
      return o.value.formatDate(c.date, a.value.dayPopover);
    }
    return (c, l) => (R(), Ge(os, {
      id: P(t),
      class: _e([`vc-${P(n)}`, `vc-${P(r)}`])
    }, {
      default: Ne(({ data: { day: u, attributes: f }, hide: d }) => [
        le(gt, {
          name: "day-popover",
          day: u,
          "day-title": s(u),
          attributes: f,
          format: i,
          masks: P(a),
          hide: d
        }, {
          default: Ne(() => [
            H("div", QC, [
              P(a).dayPopover ? (R(), V("div", ZC, ge(s(u)), 1)) : Ce("", !0),
              (R(!0), V(me, null, nt(f, (h) => (R(), Ge(GC, {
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
}), JC = {}, XC = {
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  viewBox: "0 0 24 24"
}, eM = /* @__PURE__ */ H("polyline", { points: "9 18 15 12 9 6" }, null, -1), tM = [
  eM
];
function rM(e, t) {
  return R(), V("svg", XC, tM);
}
const nM = /* @__PURE__ */ gr(JC, [["render", rM]]), aM = {}, oM = {
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  viewBox: "0 0 24 24"
}, iM = /* @__PURE__ */ H("polyline", { points: "15 18 9 12 15 6" }, null, -1), sM = [
  iM
];
function cM(e, t) {
  return R(), V("svg", oM, sM);
}
const lM = /* @__PURE__ */ gr(aM, [["render", cM]]), uM = {}, fM = {
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  viewBox: "0 0 24 24"
}, dM = /* @__PURE__ */ H("polyline", { points: "6 9 12 15 18 9" }, null, -1), vM = [
  dM
];
function pM(e, t) {
  return R(), V("svg", fM, vM);
}
const hM = /* @__PURE__ */ gr(uM, [["render", pM]]), gM = {}, mM = {
  fill: "none",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "stroke-width": "2",
  viewBox: "0 0 24 24"
}, bM = /* @__PURE__ */ H("path", { d: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" }, null, -1), yM = [
  bM
];
function wM(e, t) {
  return R(), V("svg", mM, yM);
}
const xM = /* @__PURE__ */ gr(gM, [["render", wM]]), kM = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  IconChevronDown: hM,
  IconChevronLeft: lM,
  IconChevronRight: nM,
  IconClock: xM
}, Symbol.toStringTag, { value: "Module" })), sn = /* @__PURE__ */ Ue({
  __name: "BaseIcon",
  props: {
    name: { type: String, required: !0 },
    width: { type: String },
    height: { type: String },
    size: { type: String, default: "26" },
    viewBox: { type: String }
  },
  setup(e) {
    const t = e, r = _(() => t.width || t.size), n = _(() => t.height || t.size), a = _(() => kM[`Icon${t.name}`]);
    return (o, i) => (R(), Ge(Kl(P(a)), {
      width: P(r),
      height: P(n),
      class: "vc-base-icon"
    }, null, 8, ["width", "height"]));
  }
}), _M = ["disabled"], DM = {
  key: 1,
  class: "vc-title-wrapper"
}, AM = {
  type: "button",
  class: "vc-title"
}, CM = ["disabled"], Bf = /* @__PURE__ */ Ue({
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
      canMoveNext: i,
      moveNext: s
    } = Rr(), c = _(() => {
      switch (t.page.titlePosition) {
        case "left":
          return "bottom-start";
        case "right":
          return "bottom-end";
        default:
          return "bottom";
      }
    }), l = _(() => {
      const { page: x } = t;
      return {
        id: r.value,
        visibility: n.value,
        placement: c.value,
        modifiers: [{ name: "flip", options: { fallbackPlacements: ["bottom"] } }],
        data: { page: x },
        isInteractive: !0
      };
    }), u = _(() => t.page.titlePosition.includes("left")), f = _(() => t.page.titlePosition.includes("right")), d = _(() => t.layout ? t.layout : u.value ? "tu-pn" : f.value ? "pn-tu" : "p-tu-n;"), h = _(() => ({
      prev: d.value.includes("p") && !t.hideArrows,
      title: d.value.includes("t") && !t.hideTitle,
      next: d.value.includes("n") && !t.hideArrows
    })), b = _(() => ({ gridTemplateColumns: d.value.split("").map((w) => {
      switch (w) {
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
    return (x, w) => (R(), V("div", {
      class: _e(["vc-header", { "is-lg": e.isLg, "is-xl": e.isXl, "is-2xl": e.is2xl }]),
      style: Ht(P(b))
    }, [
      P(h).prev ? (R(), V("button", {
        key: 0,
        type: "button",
        class: "vc-arrow vc-prev vc-focus",
        disabled: !P(a),
        onClick: w[0] || (w[0] = //@ts-ignore
        (...y) => P(o) && P(o)(...y)),
        onKeydown: w[1] || (w[1] = zs(
          //@ts-ignore
          (...y) => P(o) && P(o)(...y),
          ["space", "enter"]
        ))
      }, [
        le(gt, {
          name: "header-prev-button",
          disabled: !P(a)
        }, {
          default: Ne(() => [
            le(sn, {
              name: "ChevronLeft",
              size: "24"
            })
          ]),
          _: 1
        }, 8, ["disabled"])
      ], 40, _M)) : Ce("", !0),
      P(h).title ? (R(), V("div", DM, [
        le(gt, { name: "header-title-wrapper" }, {
          default: Ne(() => [
            Ur((R(), V("button", AM, [
              le(gt, {
                name: "header-title",
                title: e.page.title
              }, {
                default: Ne(() => [
                  H("span", null, ge(e.page.title), 1)
                ]),
                _: 1
              }, 8, ["title"])
            ])), [
              [P(Sf), P(l)]
            ])
          ]),
          _: 1
        })
      ])) : Ce("", !0),
      P(h).next ? (R(), V("button", {
        key: 2,
        type: "button",
        class: "vc-arrow vc-next vc-focus",
        disabled: !P(i),
        onClick: w[2] || (w[2] = //@ts-ignore
        (...y) => P(s) && P(s)(...y)),
        onKeydown: w[3] || (w[3] = zs(
          //@ts-ignore
          (...y) => P(s) && P(s)(...y),
          ["space", "enter"]
        ))
      }, [
        le(gt, {
          name: "header-next-button",
          disabled: !P(i)
        }, {
          default: Ne(() => [
            le(sn, {
              name: "ChevronRight",
              size: "24"
            })
          ]),
          _: 1
        }, 8, ["disabled"])
      ], 40, CM)) : Ce("", !0)
    ], 6));
  }
}), jf = Symbol("__vc_page_context__");
function MM(e) {
  const { locale: t, getDateAddress: r, canMove: n } = Rr();
  function a(s, c) {
    const { month: l, year: u } = r(/* @__PURE__ */ new Date());
    return Mf().map((f, d) => {
      const h = d + 1;
      return {
        month: h,
        year: s,
        id: g2(h, s),
        label: t.value.formatDate(f, c),
        ariaLabel: t.value.formatDate(f, "MMMM"),
        isActive: h === e.value.month && s === e.value.year,
        isCurrent: h === l && s === u,
        isDisabled: !n(
          { month: h, year: s },
          { position: e.value.position }
        )
      };
    });
  }
  function o(s, c) {
    const { year: l } = r(/* @__PURE__ */ new Date()), { position: u } = e.value, f = [];
    for (let d = s; d <= c; d += 1) {
      const h = [...Array(12).keys()].some(
        (b) => n({ month: b + 1, year: d }, { position: u })
      );
      f.push({
        year: d,
        id: d.toString(),
        label: d.toString(),
        ariaLabel: d.toString(),
        isActive: d === e.value.year,
        isCurrent: d === l,
        isDisabled: !h
      });
    }
    return f;
  }
  const i = { page: e, getMonthItems: a, getYearItems: o };
  return un(jf, i), i;
}
function zf() {
  const e = Wt(jf);
  if (e)
    return e;
  throw new Error(
    "Page context missing. Please verify this component is nested within a valid context provider."
  );
}
const $M = { class: "vc-nav-header" }, OM = ["disabled"], IM = ["disabled"], SM = { class: "vc-nav-items" }, TM = ["data-id", "aria-label", "disabled", "onClick", "onKeydown"], PM = /* @__PURE__ */ Ue({
  __name: "CalendarNav",
  setup(e) {
    const { masks: t, move: r } = Rr(), { page: n, getMonthItems: a, getYearItems: o } = zf(), i = pe(!0), s = 12, c = pe(n.value.year), l = pe(d(n.value.year)), u = pe(null);
    function f() {
      setTimeout(() => {
        if (u.value == null)
          return;
        const ee = u.value.querySelector(
          ".vc-nav-item:not(:disabled)"
        );
        ee && ee.focus();
      }, 10);
    }
    function d(ee) {
      return Math.floor(ee / s);
    }
    function h() {
      i.value = !i.value;
    }
    function b(ee) {
      return ee * s;
    }
    function x(ee) {
      return s * (ee + 1) - 1;
    }
    function w() {
      z.value && (i.value && K(), $());
    }
    function y() {
      G.value && (i.value && F(), A());
    }
    function K() {
      c.value--;
    }
    function F() {
      c.value++;
    }
    function $() {
      l.value--;
    }
    function A() {
      l.value++;
    }
    const X = _(
      () => a(c.value, t.value.navMonths).map((ee) => ({
        ...ee,
        click: () => r(
          { month: ee.month, year: ee.year },
          { position: n.value.position }
        )
      }))
    ), U = _(
      () => a(c.value - 1, t.value.navMonths)
    ), Y = _(
      () => U.value.some((ee) => !ee.isDisabled)
    ), re = _(
      () => a(c.value + 1, t.value.navMonths)
    ), te = _(
      () => re.value.some((ee) => !ee.isDisabled)
    ), D = _(
      () => o(
        b(l.value),
        x(l.value)
      ).map((ee) => ({
        ...ee,
        click: () => {
          c.value = ee.year, i.value = !0, f();
        }
      }))
    ), m = _(
      () => o(
        b(l.value - 1),
        x(l.value - 1)
      )
    ), M = _(
      () => m.value.some((ee) => !ee.isDisabled)
    ), J = _(
      () => o(
        b(l.value + 1),
        x(l.value + 1)
      )
    ), Q = _(
      () => J.value.some((ee) => !ee.isDisabled)
    ), T = _(
      () => i.value ? X.value : D.value
    ), z = _(
      () => i.value ? Y.value : M.value
    ), G = _(
      () => i.value ? te.value : Q.value
    ), se = _(() => sf(D.value.map((ee) => ee.year))), N = _(() => Wr(D.value.map((ee) => ee.year))), ue = _(() => i.value ? c.value : `${se.value} - ${N.value}`);
    return Gl(() => {
      c.value = n.value.year, f();
    }), Be(
      () => c.value,
      (ee) => l.value = d(ee)
    ), pr(() => f()), (ee, Se) => (R(), V("div", {
      class: "vc-nav-container",
      ref_key: "navContainer",
      ref: u
    }, [
      H("div", $M, [
        H("button", {
          type: "button",
          class: "vc-nav-arrow is-left vc-focus",
          disabled: !P(z),
          onClick: w,
          onKeydown: Se[0] || (Se[0] = (we) => P(da)(we, w))
        }, [
          le(gt, {
            name: "nav-prev-button",
            move: w,
            disabled: !P(z)
          }, {
            default: Ne(() => [
              le(sn, {
                name: "ChevronLeft",
                width: "22px",
                height: "24px"
              })
            ]),
            _: 1
          }, 8, ["disabled"])
        ], 40, OM),
        H("button", {
          type: "button",
          class: "vc-nav-title vc-focus",
          onClick: h,
          onKeydown: Se[1] || (Se[1] = (we) => P(da)(we, h))
        }, ge(P(ue)), 33),
        H("button", {
          type: "button",
          class: "vc-nav-arrow is-right vc-focus",
          disabled: !P(G),
          onClick: y,
          onKeydown: Se[2] || (Se[2] = (we) => P(da)(we, y))
        }, [
          le(gt, {
            name: "nav-next-button",
            move: y,
            disabled: !P(G)
          }, {
            default: Ne(() => [
              le(sn, {
                name: "ChevronRight",
                width: "22px",
                height: "24px"
              })
            ]),
            _: 1
          }, 8, ["disabled"])
        ], 40, IM)
      ]),
      H("div", SM, [
        (R(!0), V(me, null, nt(P(T), (we) => (R(), V("button", {
          key: we.label,
          type: "button",
          "data-id": we.id,
          "aria-label": we.ariaLabel,
          class: _e(["vc-nav-item vc-focus", [
            we.isActive ? "is-active" : we.isCurrent ? "is-current" : ""
          ]]),
          disabled: we.isDisabled,
          onClick: we.click,
          onKeydown: (Pe) => P(da)(Pe, we.click)
        }, ge(we.label), 43, TM))), 128))
      ])
    ], 512));
  }
}), Hf = /* @__PURE__ */ Ue({
  __name: "CalendarPageProvider",
  props: {
    page: null
  },
  setup(e) {
    return MM(ga(e, "page")), (r, n) => Qn(r.$slots, "default");
  }
}), EM = /* @__PURE__ */ Ue({
  __name: "CalendarNavPopover",
  setup(e) {
    const { navPopoverId: t, color: r, displayMode: n } = Rr();
    return (a, o) => (R(), Ge(os, {
      id: P(t),
      class: _e(["vc-nav-popover-container", `vc-${P(r)}`, `vc-${P(n)}`])
    }, {
      default: Ne(({ data: i }) => [
        le(Hf, {
          page: i.page
        }, {
          default: Ne(() => [
            le(gt, { name: "nav" }, {
              default: Ne(() => [
                le(PM)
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
}), YM = /* @__PURE__ */ Ue({
  directives: { popover: Sf },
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
      onDayMouseenter: i,
      onDayMouseleave: s,
      onDayFocusin: c,
      onDayFocusout: l,
      onDayKeydown: u
    } = Rr(), f = _(() => e.day), d = _(() => n.value.getCells(f.value)), h = _(
      () => d.value.map((Q) => Q.data)
    ), b = _(() => ({
      ...f.value,
      attributes: h.value,
      attributeCells: d.value
    }));
    function x({ data: Q }, { popovers: T }) {
      const { key: z, customData: G, popover: se } = Q;
      if (!se)
        return;
      const N = Ec(
        {
          key: z,
          customData: G,
          attribute: Q
        },
        { ...se },
        {
          visibility: se.label ? "hover" : "click",
          placement: "bottom",
          isInteractive: !se.label
        }
      );
      T.splice(0, 0, N);
    }
    const w = _(() => {
      const Q = {
        ...r.value.prepareRender({}),
        popovers: []
      };
      return d.value.forEach((T) => {
        r.value.render(T, Q), x(T, Q);
      }), Q;
    }), y = _(() => w.value.highlights), K = _(() => !!zt(y.value)), F = _(() => w.value.content), $ = _(() => w.value.dots), A = _(() => !!zt($.value)), X = _(() => w.value.bars), U = _(() => !!zt(X.value)), Y = _(() => w.value.popovers), re = _(
      () => Y.value.map((Q) => Q.attribute)
    ), te = Rf("day-content"), D = _(() => [
      "vc-day",
      ...f.value.classes,
      { "vc-day-box-center-center": !te },
      { "is-not-in-month": !e.day.inMonth }
    ]), m = _(() => {
      let Q;
      f.value.isFocusable ? Q = "0" : Q = "-1";
      const T = [
        "vc-day-content vc-focusable vc-focus vc-attr",
        { "vc-disabled": f.value.isDisabled },
        Cr(Wr(y.value), "contentClass"),
        Cr(Wr(F.value), "class") || ""
      ], z = {
        ...Cr(Wr(y.value), "contentStyle"),
        ...Cr(Wr(F.value), "style")
      };
      return {
        class: T,
        style: z,
        tabindex: Q,
        "aria-label": f.value.ariaLabel,
        "aria-disabled": !!f.value.isDisabled,
        role: "button"
      };
    }), M = _(() => ({
      click(Q) {
        o(b.value, Q);
      },
      mouseenter(Q) {
        i(b.value, Q);
      },
      mouseleave(Q) {
        s(b.value, Q);
      },
      focusin(Q) {
        c(b.value, Q);
      },
      focusout(Q) {
        l(b.value, Q);
      },
      keydown(Q) {
        u(b.value, Q);
      }
    })), J = _(() => zt(Y.value) ? Ec(
      {
        id: a.value,
        data: { day: f, attributes: re.value }
      },
      ...Y.value
    ) : null);
    return {
      attributes: h,
      attributeCells: d,
      bars: X,
      dayClasses: D,
      dayContentProps: m,
      dayContentEvents: M,
      dayPopover: J,
      glyphs: w,
      dots: $,
      hasDots: A,
      hasBars: U,
      highlights: y,
      hasHighlights: K,
      locale: t,
      popovers: Y
    };
  }
}), NM = {
  key: 0,
  class: "vc-highlights vc-day-layer"
}, LM = {
  key: 1,
  class: "vc-day-layer vc-day-box-center-bottom"
}, RM = { class: "vc-dots" }, FM = {
  key: 2,
  class: "vc-day-layer vc-day-box-center-bottom"
}, BM = { class: "vc-bars" };
function jM(e, t, r, n, a, o) {
  const i = Dt("CalendarSlot"), s = tv("popover");
  return R(), V("div", {
    class: _e(e.dayClasses)
  }, [
    e.hasHighlights ? (R(), V("div", NM, [
      (R(!0), V(me, null, nt(e.highlights, ({ key: c, wrapperClass: l, class: u, style: f }) => (R(), V("div", {
        key: c,
        class: _e(l)
      }, [
        H("div", {
          class: _e(u),
          style: Ht(f)
        }, null, 6)
      ], 2))), 128))
    ])) : Ce("", !0),
    le(i, {
      name: "day-content",
      day: e.day,
      attributes: e.attributes,
      "attribute-cells": e.attributeCells,
      dayProps: e.dayContentProps,
      dayEvents: e.dayContentEvents,
      locale: e.locale
    }, {
      default: Ne(() => [
        Ur((R(), V("div", Yr(e.dayContentProps, wv(e.dayContentEvents, !0)), [
          Kt(ge(e.day.label), 1)
        ], 16)), [
          [s, e.dayPopover]
        ])
      ]),
      _: 1
    }, 8, ["day", "attributes", "attribute-cells", "dayProps", "dayEvents", "locale"]),
    e.hasDots ? (R(), V("div", LM, [
      H("div", RM, [
        (R(!0), V(me, null, nt(e.dots, ({ key: c, class: l, style: u }) => (R(), V("span", {
          key: c,
          class: _e(l),
          style: Ht(u)
        }, null, 6))), 128))
      ])
    ])) : Ce("", !0),
    e.hasBars ? (R(), V("div", FM, [
      H("div", BM, [
        (R(!0), V(me, null, nt(e.bars, ({ key: c, class: l, style: u }) => (R(), V("span", {
          key: c,
          class: _e(l),
          style: Ht(u)
        }, null, 6))), 128))
      ])
    ])) : Ce("", !0)
  ], 2);
}
const zM = /* @__PURE__ */ gr(YM, [["render", jM]]), HM = { class: "vc-weekdays" }, UM = ["onClick"], WM = {
  inheritAttrs: !1
}, KM = /* @__PURE__ */ Ue({
  ...WM,
  __name: "CalendarPage",
  setup(e) {
    const { page: t } = zf(), { onWeeknumberClick: r } = Rr();
    return (n, a) => (R(), V("div", {
      class: _e([
        "vc-pane",
        `row-${P(t).row}`,
        `row-from-end-${P(t).rowFromEnd}`,
        `column-${P(t).column}`,
        `column-from-end-${P(t).columnFromEnd}`
      ]),
      ref: "pane"
    }, [
      le(Bf, {
        page: P(t),
        "is-lg": "",
        "hide-arrows": ""
      }, null, 8, ["page"]),
      H("div", {
        class: _e(["vc-weeks", {
          [`vc-show-weeknumbers-${P(t).weeknumberPosition}`]: P(t).weeknumberPosition
        }])
      }, [
        H("div", HM, [
          (R(!0), V(me, null, nt(P(t).weekdays, ({ weekday: o, label: i }, s) => (R(), V("div", {
            key: s,
            class: _e(`vc-weekday vc-weekday-${o}`)
          }, ge(i), 3))), 128))
        ]),
        (R(!0), V(me, null, nt(P(t).viewWeeks, (o) => (R(), V("div", {
          key: `weeknumber-${o.weeknumber}`,
          class: "vc-week"
        }, [
          P(t).weeknumberPosition ? (R(), V("div", {
            key: 0,
            class: _e(["vc-weeknumber", `is-${P(t).weeknumberPosition}`])
          }, [
            H("span", {
              class: _e(["vc-weeknumber-content"]),
              onClick: (i) => P(r)(o, i)
            }, ge(o.weeknumberDisplay), 9, UM)
          ], 2)) : Ce("", !0),
          (R(!0), V(me, null, nt(o.days, (i) => (R(), Ge(zM, {
            key: i.id,
            day: i
          }, null, 8, ["day"]))), 128))
        ]))), 128))
      ], 2)
    ], 2));
  }
}), GM = /* @__PURE__ */ Ue({
  components: {
    CalendarHeader: Bf,
    CalendarPage: KM,
    CalendarNavPopover: EM,
    CalendarDayPopover: qC,
    CalendarPageProvider: Hf,
    CalendarSlot: gt
  },
  props: FC,
  emit: BC,
  setup(e, { emit: t, slots: r }) {
    return jC(e, { emit: t, slots: r });
  }
}), VM = { class: "vc-pane-header-wrapper" };
function QM(e, t, r, n, a, o) {
  const i = Dt("CalendarHeader"), s = Dt("CalendarPage"), c = Dt("CalendarSlot"), l = Dt("CalendarPageProvider"), u = Dt("CalendarDayPopover"), f = Dt("CalendarNavPopover");
  return R(), V(me, null, [
    H("div", Yr({ "data-helptext": "Press the arrow keys to navigate by day, Home and End to navigate to week ends, PageUp and PageDown to navigate by month, Alt+PageUp and Alt+PageDown to navigate by year" }, e.$attrs, {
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
      onMouseup: t[0] || (t[0] = Cp(() => {
      }, ["prevent"])),
      ref: "containerRef"
    }), [
      H("div", {
        class: _e(["vc-pane-container", { "in-transition": e.inTransition }])
      }, [
        H("div", VM, [
          e.firstPage ? (R(), Ge(i, {
            key: 0,
            page: e.firstPage,
            "is-lg": "",
            "hide-title": ""
          }, null, 8, ["page"])) : Ce("", !0)
        ]),
        le(to, {
          name: `vc-${e.transitionName}`,
          onBeforeEnter: e.onTransitionBeforeEnter,
          onAfterEnter: e.onTransitionAfterEnter
        }, {
          default: Ne(() => [
            (R(), V("div", {
              key: e.pages[0].id,
              class: "vc-pane-layout",
              style: Ht({
                gridTemplateColumns: `repeat(${e.columns}, 1fr)`
              })
            }, [
              (R(!0), V(me, null, nt(e.pages, (d) => (R(), Ge(l, {
                key: d.id,
                page: d
              }, {
                default: Ne(() => [
                  le(c, {
                    name: "page",
                    page: d
                  }, {
                    default: Ne(() => [
                      le(s)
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
        le(c, { name: "footer" })
      ], 2)
    ], 16),
    le(u),
    le(f)
  ], 64);
}
const ZM = /* @__PURE__ */ gr(GM, [["render", QM]]), Uf = Symbol("__vc_date_picker_context__"), qM = {
  ...Ef,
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
    default: () => vr("datePicker.updateOnInput")
  },
  inputDebounce: {
    type: Number,
    default: () => vr("datePicker.inputDebounce")
  },
  popover: {
    type: [Boolean, Object],
    default: !0
  },
  dragAttribute: Object,
  selectAttribute: Object,
  attributes: [Object, Array]
}, JM = [
  "update:modelValue",
  "drag",
  "dayclick",
  "daykeydown",
  "popover-will-show",
  "popover-did-show",
  "popover-will-hide",
  "popover-did-hide"
];
function XM(e, { emit: t, slots: r }) {
  Lf(r, { footer: "dp-footer" });
  const n = Yf(e), { locale: a, masks: o, disabledAttribute: i } = n, s = pe(!1), c = pe(Symbol()), l = pe(null), u = pe(null), f = pe(["", ""]), d = pe(null), h = pe(null);
  let b, x, w = !0;
  const y = _(() => e.isRange || e.modelModifiers.range === !0), K = _(
    () => y.value && l.value != null ? l.value.start : null
  ), F = _(
    () => y.value && l.value != null ? l.value.end : null
  ), $ = _(() => e.mode.toLowerCase() === "date"), A = _(
    () => e.mode.toLowerCase() === "datetime"
  ), X = _(() => e.mode.toLowerCase() === "time"), U = _(() => !!u.value), Y = _(() => {
    let p = "date";
    e.modelModifiers.number && (p = "number"), e.modelModifiers.string && (p = "string");
    const I = o.value.modelValue || "iso";
    return Se({ type: p, mask: I });
  }), re = _(
    () => L(u.value ?? l.value)
  ), te = _(() => X.value ? e.is24hr ? o.value.inputTime24hr : o.value.inputTime : A.value ? e.is24hr ? o.value.inputDateTime24hr : o.value.inputDateTime : o.value.input), D = _(() => /[Hh]/g.test(te.value)), m = _(
    () => /[dD]{1,2}|Do|W{1,4}|M{1,4}|YY(?:YY)?/g.test(te.value)
  ), M = _(() => {
    if (D.value && m.value)
      return "dateTime";
    if (m.value)
      return "date";
    if (D.value)
      return "time";
  }), J = _(() => {
    var p;
    const I = ((p = d.value) == null ? void 0 : p.$el.previousElementSibling) ?? void 0;
    return Kn({}, e.popover, vr("datePicker.popover"), {
      target: I
    });
  }), Q = _(
    () => If({
      ...J.value,
      id: c.value
    })
  ), T = _(() => y.value ? {
    start: f.value[0],
    end: f.value[1]
  } : f.value[0]), z = _(() => {
    const p = ["start", "end"].map((I) => ({
      input: C(I),
      change: B(I),
      keyup: W,
      ...e.popover && Q.value
    }));
    return y.value ? {
      start: p[0],
      end: p[1]
    } : p[0];
  }), G = _(() => {
    if (!$e(l.value))
      return null;
    const p = {
      key: "select-drag",
      ...e.selectAttribute,
      dates: l.value,
      pinPage: !0
    }, { dot: I, bar: q, highlight: de, content: Te } = p;
    return !I && !q && !de && !Te && (p.highlight = !0), p;
  }), se = _(() => {
    if (!y.value || !$e(u.value))
      return null;
    const p = {
      key: "select-drag",
      ...e.dragAttribute,
      dates: u.value
    }, { dot: I, bar: q, highlight: de, content: Te } = p;
    return !I && !q && !de && !Te && (p.highlight = {
      startEnd: {
        fillMode: "outline"
      }
    }), p;
  }), N = _(() => {
    const p = wt(e.attributes) ? [...e.attributes] : [];
    return se.value ? p.unshift(se.value) : G.value && p.unshift(G.value), p;
  }), ue = _(() => Se(
    e.rules === "auto" ? ee() : e.rules ?? {}
  ));
  function ee() {
    const p = {
      ms: [0, 999],
      sec: [0, 59],
      min: [0, 59],
      hr: [0, 23]
    }, I = $.value ? 0 : e.timeAccuracy;
    return [0, 1].map((q) => {
      switch (I) {
        case 0:
          return {
            hours: p.hr[q],
            minutes: p.min[q],
            seconds: p.sec[q],
            milliseconds: p.ms[q]
          };
        case 1:
          return {
            minutes: p.min[q],
            seconds: p.sec[q],
            milliseconds: p.ms[q]
          };
        case 3:
          return { milliseconds: p.ms[q] };
        case 4:
          return {};
        default:
          return { seconds: p.sec[q], milliseconds: p.ms[q] };
      }
    });
  }
  function Se(p) {
    return wt(p) ? p.length === 1 ? [p[0], p[0]] : p : [p, p];
  }
  function we(p) {
    return Se(p).map(
      (I, q) => ({
        ...I,
        rules: ue.value[q]
      })
    );
  }
  function Pe(p) {
    return p == null ? !1 : Ct(p) ? !isNaN(p) : qr(p) ? !isNaN(p.getTime()) : Et(p) ? p !== "" : ts(p);
  }
  function De(p) {
    return Vt(p) && "start" in p && "end" in p && Pe(p.start ?? null) && Pe(p.end ?? null);
  }
  function $e(p) {
    return De(p) || Pe(p);
  }
  function Re(p, I) {
    if (p == null && I == null)
      return !0;
    if (p == null || I == null)
      return !1;
    const q = qr(p), de = qr(I);
    return q && de ? p.getTime() === I.getTime() : q || de ? !1 : Re(p.start, I.start) && Re(p.end, I.end);
  }
  function Fe(p) {
    return !$e(p) || !i.value ? !1 : i.value.intersectsRange(a.value.range(p));
  }
  function lt(p, I, q, de) {
    if (!$e(p))
      return null;
    if (De(p)) {
      const Te = a.value.toDate(p.start, {
        ...I[0],
        fillDate: K.value ?? void 0,
        patch: q
      }), Xe = a.value.toDate(p.end, {
        ...I[1],
        fillDate: F.value ?? void 0,
        patch: q
      });
      return mr({ start: Te, end: Xe }, de);
    }
    return a.value.toDateOrNull(p, {
      ...I[0],
      fillDate: l.value,
      patch: q
    });
  }
  function qe(p, I) {
    return De(p) ? {
      start: a.value.fromDate(p.start, I[0]),
      end: a.value.fromDate(p.end, I[1])
    } : y.value ? null : a.value.fromDate(p, I[0]);
  }
  function v(p, I = {}) {
    return clearTimeout(b), new Promise((q) => {
      const { debounce: de = 0, ...Te } = I;
      de > 0 ? b = window.setTimeout(() => {
        q(g(p, Te));
      }, de) : q(g(p, Te));
    });
  }
  function g(p, {
    config: I = Y.value,
    patch: q = "dateTime",
    clearIfEqual: de = !1,
    formatInput: Te = !0,
    hidePopover: Xe = !1,
    dragging: ut = U.value,
    targetPriority: Br,
    moveToValue: jr = !1
  } = {}) {
    const uo = we(I);
    let at = lt(
      p,
      uo,
      q,
      Br
    );
    if (Fe(at)) {
      if (ut)
        return null;
      at = l.value, Xe = !1;
    } else
      at == null && e.isRequired ? at = l.value : (
        // Clear value if same value was passed
        at != null && Re(l.value, at) && de && (at = null)
      );
    const ea = ut ? u : l, yn = !Re(ea.value, at);
    ea.value = at, ut || (u.value = null);
    const wn = qe(
      at,
      Y.value
    );
    return yn && (w = !1, t(ut ? "drag" : "update:modelValue", wn), Ar(() => w = !0)), Xe && !ut && We(), Te && k(), jr && Ar(() => ze(Br ?? "start")), wn;
  }
  function k() {
    Ar(() => {
      const p = we({
        type: "string",
        mask: te.value
      }), I = qe(
        u.value ?? l.value,
        p
      );
      y.value ? f.value = [I && I.start, I && I.end] : f.value = [I, ""];
    });
  }
  function O(p, I, q) {
    f.value.splice(I === "start" ? 0 : 1, 1, p);
    const de = y.value ? {
      start: f.value[0],
      end: f.value[1] || f.value[0]
    } : p, Te = {
      type: "string",
      mask: te.value
    };
    v(de, {
      ...q,
      config: Te,
      patch: M.value,
      targetPriority: I,
      moveToValue: !0
    });
  }
  function C(p) {
    return (I) => {
      e.updateOnInput && O(I.currentTarget.value, p, {
        formatInput: !1,
        hidePopover: !1,
        debounce: e.inputDebounce
      });
    };
  }
  function B(p) {
    return (I) => {
      O(I.currentTarget.value, p, {
        formatInput: !0,
        hidePopover: !1
      });
    };
  }
  function W(p) {
    p.key === "Escape" && v(l.value, {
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
  function j() {
    u.value = null, k();
  }
  function S(p) {
    t("popover-will-show", p);
  }
  function Z(p) {
    t("popover-did-show", p);
  }
  function ae(p) {
    j(), t("popover-will-hide", p);
  }
  function ne(p) {
    t("popover-did-hide", p);
  }
  function ie(p) {
    const I = {
      patch: "date",
      formatInput: !0,
      hidePopover: !0
    };
    if (y.value) {
      const q = !U.value;
      q ? x = { start: p.startDate, end: p.endDate } : x != null && (x.end = p.date), v(x, {
        ...I,
        dragging: q
      });
    } else
      v(p.date, {
        ...I,
        clearIfEqual: !e.isRequired
      });
  }
  function fe(p, I) {
    ie(p), t("dayclick", p, I);
  }
  function he(p, I) {
    switch (I.key) {
      case " ":
      case "Enter": {
        ie(p), I.preventDefault();
        break;
      }
      case "Escape":
        We();
    }
    t("daykeydown", p, I);
  }
  function xe(p, I) {
    !U.value || x == null || (x.end = p.date, v(mr(x), {
      patch: "date",
      formatInput: !0
    }));
  }
  function Ee(p = {}) {
    ai({
      ...J.value,
      ...p,
      isInteractive: !0,
      id: c.value
    });
  }
  function We(p = {}) {
    Gn({
      hideDelay: 10,
      force: !0,
      ...J.value,
      ...p,
      id: c.value
    });
  }
  function Ot(p) {
    Of({
      ...J.value,
      ...p,
      isInteractive: !0,
      id: c.value
    });
  }
  function mr(p, I) {
    const { start: q, end: de } = p;
    if (q > de)
      switch (I) {
        case "start":
          return { start: q, end: q };
        case "end":
          return { start: de, end: de };
        default:
          return { start: de, end: q };
      }
    return { start: q, end: de };
  }
  async function It(p, I = {}) {
    return h.value == null ? !1 : h.value.move(p, I);
  }
  async function Fr(p, I = {}) {
    return h.value == null ? !1 : h.value.moveBy(p, I);
  }
  async function ze(p, I = {}) {
    const q = l.value;
    if (h.value == null || !$e(q))
      return !1;
    const de = p !== "end", Te = de ? 1 : -1, Xe = De(q) ? de ? q.start : q.end : q, ut = vf(Xe, "monthly", a.value);
    return h.value.move(ut, { position: Te, ...I });
  }
  Be(
    () => e.isRange,
    (p) => {
      p && console.warn(
        "The `is-range` prop will be deprecated in future releases. Please use the `range` modifier."
      );
    },
    { immediate: !0 }
  ), Be(
    () => y.value,
    () => {
      g(null, { formatInput: !0 });
    }
  ), Be(
    () => te.value,
    () => k()
  ), Be(
    () => e.modelValue,
    (p) => {
      w && g(p, {
        formatInput: !0,
        hidePopover: !1
      });
    }
  ), Be(
    () => ue.value,
    () => {
      Vt(e.rules) && g(e.modelValue, {
        formatInput: !0,
        hidePopover: !1
      });
    }
  ), Be(
    () => e.timezone,
    () => {
      g(l.value, { formatInput: !0 });
    }
  );
  const Je = Se(Y.value);
  l.value = lt(
    e.modelValue ?? null,
    Je,
    "dateTime"
  ), pr(() => {
    g(e.modelValue, {
      formatInput: !0,
      hidePopover: !1
    });
  }), Ar(() => s.value = !0);
  const E = {
    ...n,
    showCalendar: s,
    datePickerPopoverId: c,
    popoverRef: d,
    popoverEvents: Q,
    calendarRef: h,
    isRange: y,
    isTimeMode: X,
    isDateTimeMode: A,
    is24hr: ga(e, "is24hr"),
    hideTimeHeader: ga(e, "hideTimeHeader"),
    timeAccuracy: ga(e, "timeAccuracy"),
    isDragging: U,
    inputValue: T,
    inputEvents: z,
    dateParts: re,
    attributes: N,
    rules: ue,
    move: It,
    moveBy: Fr,
    moveToValue: ze,
    updateValue: v,
    showPopover: Ee,
    hidePopover: We,
    togglePopover: Ot,
    onDayClick: fe,
    onDayKeydown: he,
    onDayMouseEnter: xe,
    onPopoverBeforeShow: S,
    onPopoverAfterShow: Z,
    onPopoverBeforeHide: ae,
    onPopoverAfterHide: ne
  };
  return un(Uf, E), E;
}
function is() {
  const e = Wt(Uf);
  if (e)
    return e;
  throw new Error(
    "DatePicker context missing. Please verify this component is nested within a valid context provider."
  );
}
const e$ = [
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
], t$ = [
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
function r$(e) {
  const t = is(), {
    locale: r,
    isRange: n,
    isTimeMode: a,
    dateParts: o,
    rules: i,
    is24hr: s,
    hideTimeHeader: c,
    timeAccuracy: l,
    updateValue: u
  } = t;
  function f(m) {
    m = Object.assign(h.value, m);
    let M = null;
    if (n.value) {
      const J = d.value ? m : o.value[0], Q = d.value ? o.value[1] : m;
      M = { start: J, end: Q };
    } else
      M = m;
    u(M, {
      patch: "time",
      targetPriority: d.value ? "start" : "end",
      moveToValue: !0
    });
  }
  const d = _(() => e.position === 0), h = _(
    () => o.value[e.position] || { isValid: !1 }
  ), b = _(() => ts(h.value)), x = _(() => !!h.value.isValid), w = _(() => !c.value && x.value), y = _(() => {
    if (!b.value)
      return null;
    let m = r.value.toDate(h.value);
    return h.value.hours === 24 && (m = new Date(m.getTime() - 1)), m;
  }), K = _({
    get() {
      return h.value.hours;
    },
    set(m) {
      f({ hours: m });
    }
  }), F = _({
    get() {
      return h.value.minutes;
    },
    set(m) {
      f({ minutes: m });
    }
  }), $ = _({
    get() {
      return h.value.seconds;
    },
    set(m) {
      f({ seconds: m });
    }
  }), A = _({
    get() {
      return h.value.milliseconds;
    },
    set(m) {
      f({ milliseconds: m });
    }
  }), X = _({
    get() {
      return h.value.hours < 12;
    },
    set(m) {
      m = String(m).toLowerCase() == "true";
      let M = K.value;
      m && M >= 12 ? M -= 12 : !m && M < 12 && (M += 12), f({ hours: M });
    }
  }), U = _(
    () => wC(h.value, i.value[e.position])
  ), Y = _(() => e$.filter(
    (m) => U.value.hours.some((M) => M.value === m.value)
  )), re = _(() => t$.filter(
    (m) => U.value.hours.some((M) => M.value === m.value)
  )), te = _(() => s.value ? U.value.hours : X.value ? Y.value : re.value), D = _(() => {
    const m = [];
    return zt(Y.value) && m.push({ value: !0, label: "AM" }), zt(re.value) && m.push({ value: !1, label: "PM" }), m;
  });
  return {
    ...t,
    showHeader: w,
    timeAccuracy: l,
    parts: h,
    isValid: x,
    date: y,
    hours: K,
    minutes: F,
    seconds: $,
    milliseconds: A,
    options: U,
    hourOptions: te,
    isAM: X,
    isAMOptions: D,
    is24hr: s
  };
}
const n$ = ["value"], a$ = ["value", "disabled"], o$ = {
  key: 1,
  class: "vc-base-sizer",
  "aria-hidden": "true"
}, i$ = {
  inheritAttrs: !1
}, Cn = /* @__PURE__ */ Ue({
  ...i$,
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
    const t = e, r = _(() => {
      const n = t.options.find((a) => a.value === t.modelValue);
      return n == null ? void 0 : n.label;
    });
    return (n, a) => (R(), V("div", {
      class: _e(["vc-base-select", {
        "vc-fit-content": e.fitContent,
        "vc-has-icon": e.showIcon
      }])
    }, [
      H("select", Yr(n.$attrs, {
        value: e.modelValue,
        class: ["vc-focus", {
          "vc-align-right": e.alignRight,
          "vc-align-left": e.alignLeft
        }],
        onChange: a[0] || (a[0] = (o) => n.$emit("update:modelValue", o.target.value))
      }), [
        (R(!0), V(me, null, nt(e.options, (o) => (R(), V("option", {
          key: o.value,
          value: o.value,
          disabled: o.disabled
        }, ge(o.label), 9, a$))), 128))
      ], 16, n$),
      e.showIcon ? (R(), Ge(sn, {
        key: 0,
        name: "ChevronDown",
        size: "18"
      })) : Ce("", !0),
      e.fitContent ? (R(), V("div", o$, ge(P(r)), 1)) : Ce("", !0)
    ], 2));
  }
}), s$ = {
  key: 0,
  class: "vc-time-header"
}, c$ = { class: "vc-time-weekday" }, l$ = { class: "vc-time-month" }, u$ = { class: "vc-time-day" }, f$ = { class: "vc-time-year" }, d$ = { class: "vc-time-select-group" }, v$ = /* @__PURE__ */ H("span", { class: "vc-time-colon" }, ":", -1), p$ = /* @__PURE__ */ H("span", { class: "vc-time-colon" }, ":", -1), h$ = /* @__PURE__ */ H("span", { class: "vc-time-decimal" }, ".", -1), ll = /* @__PURE__ */ Ue({
  __name: "TimePicker",
  props: {
    position: null
  },
  setup(e, { expose: t }) {
    const n = r$(e);
    t(n);
    const {
      locale: a,
      isValid: o,
      date: i,
      hours: s,
      minutes: c,
      seconds: l,
      milliseconds: u,
      options: f,
      hourOptions: d,
      isTimeMode: h,
      isAM: b,
      isAMOptions: x,
      is24hr: w,
      showHeader: y,
      timeAccuracy: K
    } = n;
    return (F, $) => (R(), V("div", {
      class: _e(["vc-time-picker", [{ "vc-invalid": !P(o), "vc-attached": !P(h) }]])
    }, [
      le(gt, { name: "time-header" }, {
        default: Ne(() => [
          P(y) && P(i) ? (R(), V("div", s$, [
            H("span", c$, ge(P(a).formatDate(P(i), "WWW")), 1),
            H("span", l$, ge(P(a).formatDate(P(i), "MMM")), 1),
            H("span", u$, ge(P(a).formatDate(P(i), "D")), 1),
            H("span", f$, ge(P(a).formatDate(P(i), "YYYY")), 1)
          ])) : Ce("", !0)
        ]),
        _: 1
      }),
      H("div", d$, [
        le(sn, {
          name: "Clock",
          size: "17"
        }),
        le(Cn, {
          modelValue: P(s),
          "onUpdate:modelValue": $[0] || ($[0] = (A) => Ye(s) ? s.value = A : null),
          modelModifiers: { number: !0 },
          options: P(d),
          class: "vc-time-select-hours",
          "align-right": ""
        }, null, 8, ["modelValue", "options"]),
        P(K) > 1 ? (R(), V(me, { key: 0 }, [
          v$,
          le(Cn, {
            modelValue: P(c),
            "onUpdate:modelValue": $[1] || ($[1] = (A) => Ye(c) ? c.value = A : null),
            modelModifiers: { number: !0 },
            options: P(f).minutes,
            class: "vc-time-select-minutes",
            "align-left": P(K) === 2
          }, null, 8, ["modelValue", "options", "align-left"])
        ], 64)) : Ce("", !0),
        P(K) > 2 ? (R(), V(me, { key: 1 }, [
          p$,
          le(Cn, {
            modelValue: P(l),
            "onUpdate:modelValue": $[2] || ($[2] = (A) => Ye(l) ? l.value = A : null),
            modelModifiers: { number: !0 },
            options: P(f).seconds,
            class: "vc-time-select-seconds",
            "align-left": P(K) === 3
          }, null, 8, ["modelValue", "options", "align-left"])
        ], 64)) : Ce("", !0),
        P(K) > 3 ? (R(), V(me, { key: 2 }, [
          h$,
          le(Cn, {
            modelValue: P(u),
            "onUpdate:modelValue": $[3] || ($[3] = (A) => Ye(u) ? u.value = A : null),
            modelModifiers: { number: !0 },
            options: P(f).milliseconds,
            class: "vc-time-select-milliseconds",
            "align-left": ""
          }, null, 8, ["modelValue", "options"])
        ], 64)) : Ce("", !0),
        P(w) ? Ce("", !0) : (R(), Ge(Cn, {
          key: 3,
          modelValue: P(b),
          "onUpdate:modelValue": $[4] || ($[4] = (A) => Ye(b) ? b.value = A : null),
          options: P(x)
        }, null, 8, ["modelValue", "options"]))
      ])
    ], 2));
  }
}), Wf = /* @__PURE__ */ Ue({
  __name: "DatePickerBase",
  setup(e) {
    const {
      attributes: t,
      calendarRef: r,
      color: n,
      displayMode: a,
      isDateTimeMode: o,
      isTimeMode: i,
      isRange: s,
      onDayClick: c,
      onDayMouseEnter: l,
      onDayKeydown: u
    } = is(), f = s.value ? [0, 1] : [0];
    return (d, h) => P(i) ? (R(), V("div", {
      key: 0,
      class: _e(`vc-container vc-bordered vc-${P(n)} vc-${P(a)}`)
    }, [
      (R(!0), V(me, null, nt(P(f), (b) => (R(), Ge(ll, {
        key: b,
        position: b
      }, null, 8, ["position"]))), 128))
    ], 2)) : (R(), Ge(ZM, {
      key: 1,
      attributes: P(t),
      ref_key: "calendarRef",
      ref: r,
      onDayclick: P(c),
      onDaymouseenter: P(l),
      onDaykeydown: P(u)
    }, {
      footer: Ne(() => [
        P(o) ? (R(!0), V(me, { key: 0 }, nt(P(f), (b) => (R(), Ge(ll, {
          key: b,
          position: b
        }, null, 8, ["position"]))), 128)) : Ce("", !0),
        le(gt, { name: "dp-footer" })
      ]),
      _: 1
    }, 8, ["attributes", "onDayclick", "onDaymouseenter", "onDaykeydown"]));
  }
}), g$ = {
  inheritAttrs: !1
}, m$ = /* @__PURE__ */ Ue({
  ...g$,
  __name: "DatePickerPopover",
  setup(e) {
    const {
      datePickerPopoverId: t,
      color: r,
      displayMode: n,
      popoverRef: a,
      onPopoverBeforeShow: o,
      onPopoverAfterShow: i,
      onPopoverBeforeHide: s,
      onPopoverAfterHide: c
    } = is();
    return (l, u) => (R(), Ge(os, {
      id: P(t),
      placement: "bottom-start",
      class: _e(`vc-date-picker-content vc-${P(r)} vc-${P(n)}`),
      ref_key: "popoverRef",
      ref: a,
      onBeforeShow: P(o),
      onAfterShow: P(i),
      onBeforeHide: P(s),
      onAfterHide: P(c)
    }, {
      default: Ne(() => [
        le(Wf, Tn(Oa(l.$attrs)), null, 16)
      ]),
      _: 1
    }, 8, ["id", "class", "onBeforeShow", "onAfterShow", "onBeforeHide", "onAfterHide"]));
  }
}), b$ = /* @__PURE__ */ Ue({
  inheritAttrs: !1,
  emits: JM,
  props: qM,
  components: { DatePickerBase: Wf, DatePickerPopover: m$ },
  setup(e, t) {
    const r = XM(e, t), n = ln(lf(r, "calendarRef", "popoverRef"));
    return { ...r, slotCtx: n };
  }
});
function y$(e, t, r, n, a, o) {
  const i = Dt("DatePickerPopover"), s = Dt("DatePickerBase");
  return e.$slots.default ? (R(), V(me, { key: 0 }, [
    Qn(e.$slots, "default", Tn(Oa(e.slotCtx))),
    le(i, Tn(Oa(e.$attrs)), null, 16)
  ], 64)) : (R(), Ge(s, Tn(Yr({ key: 1 }, e.$attrs)), null, 16));
}
const Kf = /* @__PURE__ */ gr(b$, [["render", y$]]);
function oi(e) {
  "@babel/helpers - typeof";
  return oi = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, oi(e);
}
function w$(e) {
  if (e === null || e === !0 || e === !1)
    return NaN;
  var t = Number(e);
  return isNaN(t) ? t : t < 0 ? Math.ceil(t) : Math.floor(t);
}
function Xn(e, t) {
  if (t.length < e)
    throw new TypeError(e + " argument" + (e > 1 ? "s" : "") + " required, but only " + t.length + " present");
}
function ii(e) {
  Xn(1, arguments);
  var t = Object.prototype.toString.call(e);
  return e instanceof Date || oi(e) === "object" && t === "[object Date]" ? new Date(e.getTime()) : typeof e == "number" || t === "[object Number]" ? new Date(e) : ((typeof e == "string" || t === "[object String]") && typeof console < "u" && (console.warn("Starting with v2.0.0-beta.1 date-fns doesn't accept strings as date arguments. Please use `parseISO` to parse strings. See: https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#string-arguments"), console.warn(new Error().stack)), /* @__PURE__ */ new Date(NaN));
}
function ul(e) {
  var t = new Date(Date.UTC(e.getFullYear(), e.getMonth(), e.getDate(), e.getHours(), e.getMinutes(), e.getSeconds(), e.getMilliseconds()));
  return t.setUTCFullYear(e.getFullYear()), e.getTime() - t.getTime();
}
function fl(e) {
  Xn(1, arguments);
  var t = ii(e);
  return t.setHours(0, 0, 0, 0), t;
}
var x$ = 864e5;
function k$(e, t) {
  Xn(2, arguments);
  var r = fl(e), n = fl(t), a = r.getTime() - ul(r), o = n.getTime() - ul(n);
  return Math.round((a - o) / x$);
}
var Gf = 6e4, Vf = 36e5;
function dl(e, t) {
  var r = e.getFullYear() - t.getFullYear() || e.getMonth() - t.getMonth() || e.getDate() - t.getDate() || e.getHours() - t.getHours() || e.getMinutes() - t.getMinutes() || e.getSeconds() - t.getSeconds() || e.getMilliseconds() - t.getMilliseconds();
  return r < 0 ? -1 : r > 0 ? 1 : r;
}
function _$(e, t) {
  Xn(2, arguments);
  var r = ii(e), n = ii(t), a = dl(r, n), o = Math.abs(k$(r, n));
  r.setDate(r.getDate() - a * o);
  var i = +(dl(r, n) === -a), s = a * (o - i);
  return s === 0 ? 0 : s;
}
function ja(e, t) {
  var r;
  Xn(1, arguments);
  var n = w$((r = t == null ? void 0 : t.additionalDigits) !== null && r !== void 0 ? r : 2);
  if (n !== 2 && n !== 1 && n !== 0)
    throw new RangeError("additionalDigits must be 0, 1 or 2");
  if (!(typeof e == "string" || Object.prototype.toString.call(e) === "[object String]"))
    return /* @__PURE__ */ new Date(NaN);
  var a = M$(e), o;
  if (a.date) {
    var i = $$(a.date, n);
    o = O$(i.restDateString, i.year);
  }
  if (!o || isNaN(o.getTime()))
    return /* @__PURE__ */ new Date(NaN);
  var s = o.getTime(), c = 0, l;
  if (a.time && (c = I$(a.time), isNaN(c)))
    return /* @__PURE__ */ new Date(NaN);
  if (a.timezone) {
    if (l = S$(a.timezone), isNaN(l))
      return /* @__PURE__ */ new Date(NaN);
  } else {
    var u = new Date(s + c), f = /* @__PURE__ */ new Date(0);
    return f.setFullYear(u.getUTCFullYear(), u.getUTCMonth(), u.getUTCDate()), f.setHours(u.getUTCHours(), u.getUTCMinutes(), u.getUTCSeconds(), u.getUTCMilliseconds()), f;
  }
  return new Date(s + c + l);
}
var va = {
  dateTimeDelimiter: /[T ]/,
  timeZoneDelimiter: /[Z ]/i,
  timezone: /([Z+-].*)$/
}, D$ = /^-?(?:(\d{3})|(\d{2})(?:-?(\d{2}))?|W(\d{2})(?:-?(\d{1}))?|)$/, A$ = /^(\d{2}(?:[.,]\d*)?)(?::?(\d{2}(?:[.,]\d*)?))?(?::?(\d{2}(?:[.,]\d*)?))?$/, C$ = /^([+-])(\d{2})(?::?(\d{2}))?$/;
function M$(e) {
  var t = {}, r = e.split(va.dateTimeDelimiter), n;
  if (r.length > 2)
    return t;
  if (/:/.test(r[0]) ? n = r[0] : (t.date = r[0], n = r[1], va.timeZoneDelimiter.test(t.date) && (t.date = e.split(va.timeZoneDelimiter)[0], n = e.substr(t.date.length, e.length))), n) {
    var a = va.timezone.exec(n);
    a ? (t.time = n.replace(a[1], ""), t.timezone = a[1]) : t.time = n;
  }
  return t;
}
function $$(e, t) {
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
function O$(e, t) {
  if (t === null)
    return /* @__PURE__ */ new Date(NaN);
  var r = e.match(D$);
  if (!r)
    return /* @__PURE__ */ new Date(NaN);
  var n = !!r[4], a = Mn(r[1]), o = Mn(r[2]) - 1, i = Mn(r[3]), s = Mn(r[4]), c = Mn(r[5]) - 1;
  if (n)
    return N$(t, s, c) ? T$(t, s, c) : /* @__PURE__ */ new Date(NaN);
  var l = /* @__PURE__ */ new Date(0);
  return !E$(t, o, i) || !Y$(t, a) ? /* @__PURE__ */ new Date(NaN) : (l.setUTCFullYear(t, o, Math.max(a, i)), l);
}
function Mn(e) {
  return e ? parseInt(e) : 1;
}
function I$(e) {
  var t = e.match(A$);
  if (!t)
    return NaN;
  var r = So(t[1]), n = So(t[2]), a = So(t[3]);
  return L$(r, n, a) ? r * Vf + n * Gf + a * 1e3 : NaN;
}
function So(e) {
  return e && parseFloat(e.replace(",", ".")) || 0;
}
function S$(e) {
  if (e === "Z")
    return 0;
  var t = e.match(C$);
  if (!t)
    return 0;
  var r = t[1] === "+" ? -1 : 1, n = parseInt(t[2]), a = t[3] && parseInt(t[3]) || 0;
  return R$(n, a) ? r * (n * Vf + a * Gf) : NaN;
}
function T$(e, t, r) {
  var n = /* @__PURE__ */ new Date(0);
  n.setUTCFullYear(e, 0, 4);
  var a = n.getUTCDay() || 7, o = (t - 1) * 7 + r + 1 - a;
  return n.setUTCDate(n.getUTCDate() + o), n;
}
var P$ = [31, null, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function Qf(e) {
  return e % 400 === 0 || e % 4 === 0 && e % 100 !== 0;
}
function E$(e, t, r) {
  return t >= 0 && t <= 11 && r >= 1 && r <= (P$[t] || (Qf(e) ? 29 : 28));
}
function Y$(e, t) {
  return t >= 1 && t <= (Qf(e) ? 366 : 365);
}
function N$(e, t, r) {
  return t >= 1 && t <= 53 && r >= 0 && r <= 6;
}
function L$(e, t, r) {
  return e === 24 ? t === 0 && r === 0 : r >= 0 && r < 60 && t >= 0 && t < 60 && e >= 0 && e < 25;
}
function R$(e, t) {
  return t >= 0 && t <= 59;
}
const Kr = "https://www.camperfuchs.de", F$ = {
  std: "Standard Saison",
  high: "Hauptsaison",
  low: "Nebensaison",
  pre: "Vorsaison",
  off: "Außersaison"
}, ir = (e) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`, vl = (e) => {
  const t = Number(e);
  return `${Number.isInteger(t) ? t.toLocaleString("de-DE") : t.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
};
function Zf(e) {
  const t = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
  return ((e == null ? void 0 : e.pickupAndReturnTimes) || []).forEach((n, a) => {
    for (const o in n)
      n[o].open || (r.add(a + 1), t.add(a));
  }), { iso: Array.from(t), kalender: Array.from(r) };
}
function Sn(e, t, r) {
  var s;
  const n = { isValid: !1, season: "std", minDays: (s = e == null ? void 0 : e.minDays) == null ? void 0 : s.std, days: 0 };
  if (!t || !r)
    return n;
  let [a, o] = [t, r];
  a > o && ([a, o] = [o, a]);
  const i = _$(o, a);
  return ((e == null ? void 0 : e.seasons) || []).forEach((c) => {
    a >= ja(c.from) && o <= ja(c.to) && (n.season = c.type, n.minDays = e.minDays[c.type]);
  }), n.isValid = i >= n.minDays, n.days = i, n;
}
function qf(e, t, r, n) {
  const a = t ? `&articleLocation=${encodeURIComponent(t)}` : "";
  return `${Kr}/api/V1/articles/${e}/rate?from=${ir(r)}&to=${ir(n)}${a}`;
}
function si(e, t, r) {
  const n = { miete: 0, zuschlaege: [], service: 0, pflicht: [], gesamt: 0 };
  if (!e || !r.isValid)
    return n;
  const a = Number(t == null ? void 0 : t.rate), o = Number.isFinite(a) && a > 0 ? a : r.days * e.rates[r.season], i = [];
  t && (Number(t.surchargeAmount) > 0 && i.push({ name: t.surchargeLabel || "Zuschlag", preis: Number(t.surchargeAmount) }), (t.weekdaySurcharges || []).forEach((f) => {
    Number(f.amount) > 0 && i.push({ name: f.label || "Zuschlag", preis: Number(f.amount) });
  }), Number(t.discountAmount) > 0 && i.push({ name: t.discountLabel || "Rabatt", preis: -Number(t.discountAmount) }));
  const s = Number(e.serviceRate) || 0, c = (e.additions || []).filter((f) => f.mandatory && Number(f.rate) !== 0 && !(e.weekdayReplacedAdditions || []).includes(f.name)).map((f) => ({
    name: f.name || f.title || "Pflichtleistung",
    preis: (Number(f.rate) || 0) * (f.rateType === "daily" ? r.days : 1)
  })), l = (f) => f.reduce((d, h) => d + h.preis, 0), u = Math.max(0, o + l(i) + s + l(c));
  return { miete: o, zuschlaege: i, service: s, pflicht: c, gesamt: u };
}
function ci(e, t, r, n, a) {
  return `${Kr}/checkout/${e}/${t}${a ? "/request" : ""}?from=${r}&to=${n}&quelle=plugin`;
}
const Jf = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQIAAACTCAYAAABlAhcCAAAACXBIWXMAAAsTAAALEwEAmpwYAAABLGlDQ1BQaG90b3Nob3AgSUNDIHByb2ZpbGUAAHjarZCxSsNQFIa/GwdFSlUMTg4XcdAhBce6JW0pBYcaHZKAg7kNQaRpSK5a36AP4CTOzj6Cjg5iQXByEJ9BOok4RAmdRPCbvvMP5xx+MFbtptMyFqGf6MxtO9LzAzn7iMEKFWZYOFR5ane7OwDJIImYRsDkGQHwZNlNp8XfmFdppoEPYL0X5QqEBOIznWoQI8AMj1MN4gows323AeIGqMaF3wLVsPAxUM08PwDxCphx4e+AGXp+AMYcYOpoqAE21Kbcqtfr0u4Nwkjunec66ueyk6gaxT8AVFqNjuW2ndqRUvw3nh/IwiYv311ul1mJOslOf3oXD7/P5Y7rIex+Tt+yLuBSwtJBma3dw/Ib3I2/AGL5TD2MChgLAAAAIGNIUk0AAIcKAACMCgABBbcAAIDmAABSCAABFVgAADavAAAfQIQCtHoAAC88SURBVHja7H1rfNzUte9/8+uX0xaikHcCiRzCs6WReeUJ0QB5kOcYGgIJJTPtKY9Asd32nHvP/WL70723p2Cb8ig9bWfMAVoIicd5QAKBkUMCSYBaobQUSGIFyDshCpye+6la94O2ZiSNNKMZjxMn3su//bM9I21JW3v913+tvfbeICIMlCIkL//rzqsU0Qrntgwk3TtPvI6BJ/9255USgTpFSwg5XSKAYGBKlgGGaAYhAggGKxtYemUKgEIEXbSGEAEEgxcEErDDJd2iRYScLvmGaIKBIf9z6RUpAiVcH2miVYQIIBhMIPD9K1IguEFA/z8v/80ULSNEAMEgkP/x/SskACkC4r6vOkTrCBExgsEAAndcLoMoC6I4iOArmQrqS4hWFSKA4OwCARVADwAl4Gv9/6752Cinvn+94/IEAUtEywoRQHCWyL/ecXkzAVkCJAIQUNrLqu/2y+MgpEDoEq0rpFJhAym1lzF27gLA7ZfLAFIA1CKHmb9Y+/HQ6HVepgDIAsAv1n4yVHTns0sGku4JRnBaQOCyBoB68iBAYSUyG/iXussUImQBSETlsQghQvwiRg36FwAUAK1eAAiyDDYbYAxtUUGAMwGJCCYQ7TwhQgQQnGb5l7rLmonQVMYpLb9Y+4lZ6qCfxy/NgQD/qP3fO0ufJ0SIiBGcXgBQeSxALuM0/d87P6mNAAIJXnfuvF9mPq0V3VjECAQjGCDy8/ilMoBWIopXcHoyQv3NQAHDaBQtL0QAwcAAAAlAQ4CSRnYJfpn5VA/78mdLLpUApIgKsg9bHu36VBNvQIhwDc6w/GzJpQnG0Ory1znli1yF9mjXp7Hw+icpADoD3Az90a49wiUQroFgBGcWACapAEsBkL3vsqwXqwOoC/vyp4snNRChNeArs9h5QoQIIOh/AFCQGw4srfRFAF8HEHts3R7T/0Xj4kkyC0g8cqpiQN1j6/YY4m0IEUBwmuWniydJAFrJO1W4fCrIQYCFgcCiSQ0AmsjtarjBhCH52Lo9Ii4gRADB6ZRGGwAaCKhnfG5ApdrPJcOV2QMCDYsuUQCkAFKc4wOu1da2bm9avBUh/SEiWBgGAosmxQG0gkEO9wIIZXzT0rZ+b7MPACREG3FIt63fmxTd9dwSESwcwNKw6BIZQIpAagldjyoagGTb+r0ev75h4SVx2MFAuSQIbBAgIEQAwekEgeai1jk6KGQAdAHQ2jZ4AcAlBuyEoFmwA4OKAAEhwjU4g65Bw8JLVISnBRuwh+yUEtWYsNcSSLdt2GvUL5yoMLC4S9E5lpC7Xg1AV/uGfZn6hRNlDkIJBwTaN+wTICBcAwEEpwkEwliAAaCFQAYDywYoslvaALS0b9hn1i+YqIKhCf51B4o3swGgpX3jvnT9gokKALV94742oSoCCAQQ9LNwC9wZYOlNrtRt9QsmSgB6wSCFKLIOINm+cZ/Oj02hcCHScrwMDaDk4xt7DaEmAghOpwzKhUnqF0yMg9ADguJbGyQNQk37hpw1bgJCQSANINa+cZ/+yIKJCgG9BMRDlxzhbML5KfjWXrRUBaHnkfk1qlATIYIR9KM8smBiAwNafU9tMNuya67jZAC9IbY8/fjG3iQAPDK/RoF3fYDoFqH418lfvdKbFl1UMALBCKoOAjUpgFp9FjkNUK0bBPhbagpYZhygPAj8ZH6NUmIh0sBi8VLiuNTDt8kJoS5CBCOoJgjMr7H3FfRZ3ccDrO5P5teEsAFkfvVKbx0APDy/RoK9JLlchgmo5NaTT7xqCGYgGIFgBH2Vn8yvSRGQcFlbk4Dax0OoNwH1ARbaJPcCIjZjkINZQ0gpAy9cJfXQPMEMhAgg6JM8fJvcmgMBIhCRSUCMiGcOBmti0O5DjU+80mvyOmXYqcFRlblPeEGg1Kp5E+KiuwoRQFAZCCQANLg0zAQQg72cmBZ0zkPzZAV8nQFXMdz0nAhNFShzxT+8gtSquRMU0WWFCCAoQx6aJ8tEaPUpaIz/nvDEq4YecqoaoMgtzh+r5k2QCZSoSJl9/kdYCY5RQiIg++DcCZLotkIEEESXFLxDeo1PbjJ0AjWhyKKfBJocoMgZ1wHxihS5ULFDSxE/QwJRp+i2QgQQRJBV8yYkCKS6FFl7cpPRtmruhASA3U9uMsxw577ALcg8tWm/6TLkS/qgyJELuYu3fvWB2eNbRdcVIoCgiDw4d4LkdwlAdrSfgCai4rsCUWFi0G6fUqtlK7MfLIqcZvFSgk003D97vCq6rxABBOGS8LkELU9t3m88OGd8AkTa05v3m0XPJlJ8iqw5Xz0wZ7xaSpmtKMpcDpsIl877b71YxAuECCAI1mOq92leOscGImw5HmCVTdd3cillruKDlHIZJCoxhClEyKAEgvtnj1dBkF1WOf30a58Z988eHycCfv3aZ3pJ/fP9/8zrnnPkvipygf8fVqIADaH+x7cIViBEAIFfVvqUpYv/XgJ71aAoonsUOUC5+6LIFIY+lYw+2C5QXHRjIQIIvKK6/jafef2zzH23XiyBKAGiroiuhelW5CB9jarIfR1KDLk/f1kiurGQvso5s2bhfbdeLBORXGDZAZUA/GbL51o0Sg+jGNuvQgyjujER/0pIQoQMakZQuMhIN1feWUTQylCs3e5qfnzLxWoJi1xWiUAmTAI0AmKukiSgLYQ1SD+KXaSIrixEAIGtFIpPSXSXu6CXYbG1MOWNqMhllYAKJRBUELJ8ToP5uze/SINwqohrsVJ0ZSECCGwlHeJTYJN/rhDRqaj1/PbNL3RulR1lVVxKr0UaLqxSvMAGMcom1XEKgSYXLHyWf9ZEUh0nie4sZNDHCMi3COnv3vxC+9HNFynkjRdErSwDvogJAZNdn5s+5c8gUtSe+hJzkGDvu6iWOKYBQPO52EnvvWmszJmdDGACvMO4OoBTsGeT6s9uPWgKtR7EQBCod5TLMDTLPL0LudWMKAcwv8t+of8wNs751wDQTuQBApODQzf/3nFNJrg6ciWiFmdDAICmxKxxmXT3Af0cUf447GHfUu3mtE0TEfCDG8fqAGkA2v/zrUOGUPHBxggoqh0uLb/PfpFJquNMbmmVpDpOSmkHuKsBHTb70HxMQwdQl9IO+Duf5vyRVMcpsP35BFxp0JUMJITsr9C58qaxtR1nqVX8wY1jJIA1AFhJ5Ff+yKxK4aXhnpljNAAdz207lBaqPnhiBAUBPiKSw6L1ESQdYpEdxd7PwcEBgyAQ8EhKO6CntAONKe3AUCIkLSLDojJXNnCeJzj+IBOQvfemsWdVvOCemWOke2aOaSZCLxE1ud9bvkRdAMY7U5OA1IqZY3pXzBiTEOo+CIAggp9dLsNod3W4Ja7Pu/lnOgBYRO0WUaYUCBSgTPeBdEf3wRoQWkAwq5h8pMAGA/ksAYFm2AvFNjnvqaIRmPxMUx9Akm0QQKl7bhzTs3zGaFWo/TnNCAotBREM/r9SNh3oPmAQKM3tcNz1ecaZ9MM/yoDQVel9d2w92MxzBfQqtoNChJ4f3DhGGajva8WMMeqKGWN6+WQwyTdtPEiZS6R0F/wYZMcKWpxiWWQCaFo+XYDBuRsjAOluCr9y1ljZ5UdPqLDSFuL+/L03jU08u/VgmlusjBPA6ug+aPrciLLl2a0HdQC19940ttkJeoXdUBkxEglA9p6ZYxoHko+8fMZoCfa28/GKAzlU9KsMA1peePuwLtR7MLoGhFM+ei0TwayUEXBrbbiU3J200wVgSLUf4dmtB5uJKEZERrDlQ7m+ssR95NSKmWPOeNxg+fTRcRB6QYj3w9wMk4C6P7x9uE6AwGB2DVAwxi9zSwsASh8CaC0cUNQf3DhG5gqb9s1rqJr851uHNAC1CEkpjuInB9DrBBFll88YfUZchbunj5bunj66k4DOUrtCFTKdyOnbJhEtuWvaqOZl00Yllk0bJej/oGQEPh/bGX4igmYrB1XUMZ7detAgonZukZtc9Rv99SDPbTtkPrftUCOAGAh6H/xk9yrKCgjZ5dNHN5zOl3LXtFEqEfUQUbyf5mY4Reb7VzTBXrg2u2zaKFo2dVTPsqmjWpdNHRUX6j4YGAGRblkEpxDRLOdzrsRL+qCYzQToBCRWzLRZAQHt/U23n992SHt++6FaAiWBAOApl17b1rj17umjs3dPHy2fBhBohr1BrBxRmcseFSg+BZxAIIVADQTqvHPqyJN3Th2ZunPqSAEKPjmn9j68Z+aYXqfTEWA+v+3Q0BUzxyiw9yg0n992aGilda+YMUYhUA+A9AvbDyfPEMVO8FiFWiZIBn1sAmj54ztH2qp9n8umjpLB0Al32nf1kqb6YCw8/xqwl65Lr9551DxDxksAQX8AwYqZYzoBHoiypfb57Yf0FTNsgCBQ8oXth9MVB7tmjG4G0ARC7IW3D2tnqp3unj5aJnu3plnw5kiY8K+6nJdZXDEln15qABpffOdIVQJs3NqmGJh0GpS5GmICaFy982haAME5AgTLZ4xuAOBe87/lhe2Hm3MKDGgvbD8c66MS9gDAH94+XHs2UsBl00apsGMdflZR9+KOI5k+gkArIuwJOQDcyMAYEwHJNbuO6YMRCM61zMKMz1dewjlmmvuY6t19TyapIyL5rmmjGs7GBnrxnSMagcyAgKJSaZ1Lp4xUlk4Z2UOEhiptCF1SgcotlquEhBQUAD13XD+iWcQIznJG4LLYiqvT1P7xnSP63dNHp4goAUD74ztH+sQK7po2SiWgE0Dti+8cMcrynb2z6WZxX3U/p9E6/9/gxymwR0OMl3YcrZqlWjplZDaAESQrocdLp4xMcBYm9bc1rKinUkVfZQBKrn33eL/GDoRr0I9AwC212z1I//GdI8m7po2SYOe0SwTUvfhO32jwsmmjEiDUv7jjSEkXgfvNTUBZiU0a7OnMTmdcwvdY6AKQ6UuAa+mUAgpvrN55tKacOr5/wwiJt3NiACpyRRX6VEEHEOt8r//AQABBPwLBMlvhT3qCQYSaF3ccMZfZw1lNfIHS2hd3HOnTS75z6sgUAPOlHUcbSxyTCOh0GmO5dQsM32tQYWcuKvxvA/l1DmQA9byjVgQKS6eMlAH0Ou+eMVa7emd0xnHHDSMU2GP1Sl90r/Ke16eFXsq5ig5CLPN+/4CBAIJ+BII7p46UGJjHUhGo5aUdR5v5947r0FZMgctQqhSA7iBavXTKyGbOBHKWF/YEmLKUd+mUkSrsRTri/H21MMZMmyWQytlD18u7jmUiKLEEe2zfUeLkml3HIrsEt18/ogFAEyscfegPq9xXRe4zneDuWqzr/ROmAIKzBAg4BVe4YmTdrIAINat3HjXvnDpSAZAle/Wi2OqdR7U+AoEEO17Q6Laq/HM3M2lbvbPvwPP9G0YoZDMCFUAH7LkQDlDYoGCv4KyvefeY5lJgCUCc2cAkc5cjuebd0uBhnz9cslkAi58uRS6qr1RpfRWdqHW9fyImgOAsAAKueL0A6lbvPKoFBMTSq3ceTboCXCluoWv7mlCydMpIiYg6AdS9vOuYyRVWdYFR28u7jjVWs63usBU7AaCebOBrWfvuMeOO60eofK+DWVzh5YDYQxeA9Np3j0V67rrrhsd5e0lnwipXQZGrAVxt6/50olEAwcAHgmYATat3HmX8fwV2RqFbcgzACZgRUeblXcfq+qyYTvCM0Ljm3WPmHV4gGLpm1zGzv9rt9utHJABayVlOBwCt873juk+ZJQBK53vHIzOg+LXDJTCkELZA69mlyNFAi4red2xDz5eaAIIBCgQ8gt0LQH9517GY6/OUN1ZgR4Idpbwj/33jml3H2qphpcmOpDuW4yQArH33GDsd7Vd33XCZK+1kHxNwgpKZqFHwJdcOS/BYi9Sfylyk++ncfTERnC05xBXnUMBnNRYfZaC+3qsBoHaj/qUpgGAAAsEdN4xwqH7Lml3Hmn1WujfXme1HTa9591jSpbwp2LPWYmtdPnXl1nm4BHv58Ubkh9di5VjiMylLrh0m87ZUT5NVNrm7spv/Ntb96YRRSUULay9UOSjM4vcv9cN9t2zUv2wWQDAQgeD6EVnuFxco8+3Xj4jDDua5X0Fy7bvH0y7lTQGIEyHmp9R9sM4NvGNnCTAy7x0f8CnJi68Z1gzvKEdV6bXLKmcYWDcAbX3PCb2/nmeBcqHCGdJKRFhKnqInLdS8svukIYBgAAFB3XXDJcac6DwbGhQAq7tueNBYfq1b6fkxcQJqMlVKIolfO7yB/9kKIJ15/3hyIALAotphKoAUY5D7kV5nwPMeNvRUh1qXI/OVoQoI9RwYpMigFizpV3efTAogGFhAkLP4ne8dZ2FgwS2z4nrLJoBY5v08GMSvG94Awkr+edU665JrhyU4GGS63j8xYMBgYe2FMr+veD/4+OBxiQ4A6Y36l8ZAeObbJg+VYGdV1ocBQkSdqNn0gWkIIBggQBC/dngrGBpA0DLvH48VOU6GPYoguaybCTtZRHcpbZx3krpqJpEsvmaYwn1vAKir1A+uEmWWADQwZrsB1Y28EwBoDKx9o/5lZqC6QfO+J5UEhBLMoG3zB2bjuQIEZ/3sQwIpzjJdRXnp+8cNAsXcM+9gL6Od5UoKAOh6/0QGQJIIrYuvGSZV6z7X/emEvu5PJ2qJ0GURZRfWXthwhkAgAb6PQPjCp8U3VylS0iDEXtFPxgYyCADApg9Mc9MHZjMBNQSkK9grIYFzSM56RrD4mmG9jEEmgr7uTydqIxyfcyVcYhIhub7nRMZ3rLTuT9VPLV1Ya1tkIsyCHYXW+t1Hnjw0zt0AuXywLUn/27nf3Ke2mvs9Seb3p3Ar7d/wVA04zYR7vUo7qxJ8TwPztT+f0qNce87VQ1TO2CK3DxHqXv/wVMWAJ1yD6gIBuaxupAoW1Q5LECgV8FXjhp4v206zhY4DkDfq/XPd2yYPVYHAhUj60lFN2KnNHZs+MPU+KL2C/MpJSgFFr17QUgOgkw0S2usfnjJDwEDiC9RGZWvp1z88lRRAMACAYGHthe4HqNnQEy0otbD2QgV25p/k85MzAJLVSho5gz5wxQAQZvn55iHdmz4wy7aCc64eIsEOSjpj/HI1n7fMbqwD0Ajo2PJhIWOY/d0hcQpLqfZeyNzyl6+GCiAYYEBAhORG/ct0GdZY4W6C7LM2BgjJV3af1M42AJj7PUllIQBQwZvWwYf8Nldg+edcPURGfhxf6YMye+l/sKiRn9V7IQN8ZGPLX77KGZFbv3OBAtdU6yL1xd74y1eaAIIzDAS3TR7acx5jTifLbNS/LGvewHxlqARCZ4jipAE09tX3PS0AcLWkgoUwAIpMrw3kJyVpr/35VNnPPfu7QyTYORuRlN8HOgbsDEPdUf4wGh8mt37nAnecYQL/rUac/JQB0P7GX23FvuWqCyR4p2wHNWnLm3/9qlkAwRkGgvmTh3bCNQ5OwNBKFPe2yUObEZBVR0QmgJZNH5htAxEA5lw9xFG6SlwA06f4RqX3cet3h8QBrGTedxF+XSINjO0GoG358FS/M69brrpARX5Wplr8/sggQkv2o6/TN191gQRQbn2LAHXRsh99HRNAcOYZQQO8S5M1vrr7ZEVKy/3qwMgx8UVFNn9gps90O3GrG+d5AHIZvrKj+E7QTO/Lfdz6nQsk2IG1KCm8ugM6Wyqk0tWSm686X4KdUr4ERZKp+DtPah99ralXnh+40hQAU/vo66ECCM4wEMyzo8+9bnq76QOzptJ7mGsnmhRGjvPNZBCo5bU/n0qfAQCQYSfAJBAtTdYkQGNVUnyPdWVY6VEMClX+DgCZN/76lYEBKOqV58suVyYMzDQiSjLGcpOxfHpT0/23/zIEEJxBIODK61+EpGXzB2ZzX+5lztVDFM401CLWtZ0I6dc/PNWvnfzW71wQB2MrC6xXyPr8DtWvpuW9+aoLFGYrS9ytMBTcLmkAHW/+9SsdZ5HMuuLbCaCQZbmkDfnVpd0S6/7bf2kCCM40EFwtqQTK+j6ujZpMUgIQ4kQlE3EyxKPrWz4sP8AWaHW/c4HMQixVwBvLcOXPvPGXr8xqvY/YlecrjAUof3CX0QB0ZD/6Oo2zXGZd8e0EzyeQ/S1OgMHy2+rl3NG3Pv57mwCCMwwEXGGzedqWs0yxatHh2d8d4uy0K5ewyhkAXVSBUvIodRwo7rsWKP9fq6P86pXnSwBUll//sBQAmfw+WrSPvjZwjsmNl3+rGUFzEQobouWtT/7eLIBgAAAB9599k4psMNhSJTDgNF2FvU5gPCzC5KPpGoBuArQ3QxT25qvOjwPMUX6pSIUmeDrvm3/tu+Jx/1iFvaJREOUtCkLaOWD9S8nMy74lo8QMTSJq2/7pfzcKIBgAQJDzpQvnEYCAxjf+8lVbNe/1lqsukOGi7kWGopw/DNtv/ro5ZlveOOyhrADlry7tnnXFtyWu5DJXegWAwhiTynj/Onjgr5LA2NkuMy79ZgLhOzpp2z/975gAggECBNy3ToAQNI/AIDv5o+pW7OarzleJcmP5so8N7IadzirBu+x4KTG44qWJSI5wvOSy6O71/NTyOqeHfWjc/dC2fjz4lN8v0yd9U0Hwxi7a23sEEAwoIODW2tmbUCoI9lButlwm2w9+rXrl+Yr20de6euX5DtUuun6er/0dn7uDA4Gzoo5cgSKX9FsCPs0NNW79+O8ahBTItEnflDgYxF2Np72zVwDBgAMCAIjZ/m/gIpzktbqO1dYBGOUGvWZd8W3VZY2d1YOVMqpwlL+LCDpAcYCFpOdSmSpekurrzrO/JRS/LJl6yTebkc9E1XYIIBiYQOCy0HGUmIdP4ePxZsgpSjG/PoJV5m4D69j68X/pN17+LdVl/cvoSSW/Ml3PsZsDn7HtE6H01ZApE7+Z4MZG27lPAMGABgKX5U4gYk4+Vbg9DxX39zVw2v3Wx38PZB03Xv4tCeRhAmoZFt+t3Pq2T/5uClXtf7lh4j8pANRd+/5fmwCCswAIHLnp8m/LtuWlAt+9Stt2O1a426Hfb33yd0OojBABBAMICAKssOLx6+3lw9x67nYDHCV3W/r9DuUWlliIAIKzFAiECBFAcA6sYixEiBABBEKECBFAIESIECFChAjpsxCRYARChAgRroEQIUIEEAgRIkQAgRAhQgQQCBEiRACBECFCBBAIESLEkW9EPfDh2+Q4GFvC8ltYAwCc2QF8VxgdfGXdX73Sa4rmFeKXf739MhVgaskDC6edaL9Y87F2LrXFv915pTPZQPvfL30UG9BA8NA8uZmvbS+DCrfNdP0vgzEZQBxErQ/fJmcAtDzxqmGI7i8k118IKkBNAFB0jhkFooJ2bjXGWeAarJo7QV01b0IvgZosItkigkUEIoQXi+wCSAQkiNDz0Dy5WXR/IXkgyBsTIsAq1p9yhQbUTL1qtoU1QJ4tkBE8MGd8AwGtQYjlvEZWjMrlz5MANK2aN2EWgLqnNu0X7oJgBHCYJWO5PR+Kewk2ddDORSAYKMSgAAjunz0+RYRE4HpdzKvrLIjmBPM9FUD2wTnjY0+/9pkAg0HOCJyOQ4Tux7r2NA/etgiNh5xZILjv1osTIEqQR6+ZX9nTsJfhMjzxAWezDiIphDEosBcRTQp1GOyMYOAowIAIEtAAAoIf33KxTIRW/zuyiOy/GdIAGn+z5fMwi56+f/b4RgANRFRPgMTcDIGgA2gUqjDYuz4FuZCDmxEMJNfAIkqxsIU8GUv+x5bP06Uqe+b1z0wAzffdenEGhJQFKIz48t0MsSIg4mYlEvh2YL5dZ3UGdD+z5fMMd2EkBKz9/8zrn2kB7o4a4N3ov7bvFw/MGe9s/Km4nlkHUdfTr30W6Js+OHeCc4/ue9ABdD21eX9Rf3bVvAkKXG3N7Lsyntxkj7A8NE+WASQYw2S+QxKYvV5iN4BMX0ZifjK/RkZ+uzU3ezPIXvI886tXekvW/8iCiarvI/Pxjfv0+gUTJQANvH6nTVraN+4zHdeAVYEONCy8xN2GetuGvZFdzsZFl8jIL29vtK7fG7k9GxdPkgHEGd/DwkWYTfD2e7Rrj15OjCBIfh6/1HlH/v7V8cvMp3rU+/2XustUePu2CT7E/++dn5gevfhhbJwMsF4EMTaG5O/e/CJd7ov655svkgBkARiMseR/vFEaBH58y8XNAOodQMrFIbyBSANAkn+W9YcwntnyOQsAgqAWj/FGaYVviXNfBRkCks84oDF7vAKGFPODkMeFIg1A8unXPgvsYKvmTsjt3Oy6WAsIabDCDTdZodKkCdRYTvD14dtkJehZ/TEdZre7BqKWJ141QgHtkfk15DtRI0IjA7JgjoLmVL6mfeM+AwDqF0xsRn5jkJb2jfuaKwSCrOtZYm0b9mqRz110iece2tbvbY5wjsqAplwORHEcMwC0t67b01bsoJ8tmZTLI3i0a0+Mfxa33xOTi5yaAZB8tOvTou//5/FLU7D358y9a1fejwmi5C8zn2aIyGYERKj37QGf63Cp7IF0JS/qt29+YQKojXLsj2zQ6CQi1c9GCJ6ABThLyJJFaf9ip1Qe8q70NJKvHpdbE4e992Dt/bPHJwhIgQKuRZ7RFJWAnvtnj69xACT0fvJ/TgbQAzApjE67njZBQPzBuRNiT2/eX9I6rJo3IUHB+0Hm+Snz3I7KAPWh2+SWJ181ApXEyp3HnA8kMJYFIOWfyWaDj7sYRrWGyvpUD5UFOBIH0ARF8OtZPmbW2rDokpUAkm3r9+rBbVjANlIW2X2SoWiwPg6C/NPFk2KPrdtjhoBMK5Gvf7sCtZxNdf48fmkbgMbzAMCySA3JEzgtPj0RZYmgho4p83Z3xl0te/gpYbn/LzIea1lkF2+9iaBrORezvHkRyn23XJwiohS5ruUu4L9d48ISiDrDOkBAiVsEKXdNp7iu4X5WEElElH1gznilWNs+OHdCMxFSVtB9u3+o8FpE1LRq3oRUGH64c0cAKEQkBVynww8gudJHIHA/R8XnFgGU+gUTJQJlCZTIv2cYIDSCUNO2fi9zCgg1ICSJoLn6kgJClrsxRe+jYdElKSJK8IY1yK5r6GPr9rDH1u1hBAwlQgtZMLlOKEQI7F8/XTxJJkKDq30aH+36lD3a9SkjoloiyriuLeViBAQoeaDLNUz62a0Hzf4GgaQ6rpUIigOxFILgwaOSLBLIk6v3hh3HAurxGjYkWBE+SF5q7fjC6n23XCz/5o3PjajWzMdGEJzL4UH1VBjzemD2+DgRNRXU7fmAaSi+hVviwbkTup/evD9d8AwsOPBFXrcmHRogI5rw0DxZLdVHeFMY7tiIRVS0jarBJgiUAjHF1Uca2zbuDaT7bRv2GrBH1NL1CyeqyG/CKwHorF8wsdaJkwQ0lOr6KA2gsW2D19K32pa/uWHRJRkQepzzGhZdorat97pFFlE8/2pYo9tF4fGLusbFkxIA6lvX7Un+EsB598wco+YsptcC7e5vEFh501jZImoIYSMmEdq4Lx8jQsyy0MY/92ScUQRGUHhs7jo6R/IYEerciO5hI15rZhBRkohivKSDrDb/Wwm1piFshAhpIqpz1Z8k+5pBz6zcd+vFzUFBV4so5b8GZx8Zi1D79Gufsac37489vXn/ULKohixqCWQjFrXy4KzXmuWOg789a57atJ+BEHtyk2EGWkH7J8EtbmgBkCVC1k9zPWykTDfBYSNOCQmqJogQdzG+uvaN+9qi1N++YZ8Guz+Z/L1qUZgJgTJtG/YmiwU+29bv1UFoc3XMlQEIJrl0JPDarev2pFvX7ckZkG94lYe5kxz0/gYCApq8o0m5f3QGxDoKGYm2ctbYdhA6eV4CSgTVPIrnjY3lNiON/V474L5OJqmOyweiCtmIDrDY77JfuM/RfhS7aL8rAOW+KYUHdwr960I2YgJI/vbNLzIBj5H+8S0Xp0LiGisBNPsaNwEGKQAcG3+z5fOCDv3r1z8zADTfP3u8lgvCejNEG9zXsCgkPsLQ6ARJg0ZPcvdTPAGtWHzE31fKHoZzshuLBf0soibXV42/etXIlHON9o379Efm18QASO2v9IYCAdyjDsSS0e6f2vn7QNDImY/3KkBpXT7P7ad6LJrV/4OclkXxADZiEqGuI8Qt6eg+aBBQ52UGjrWjkj5hPl5AIEJdygsCTkdp99Rr5QsRGn/vBQGn46Q9/q9TAtoxxEqDgMYQEAAA/McbnyctIi0gNiL/6OaLFN/9rAyIjWhBIOCWZ17/TMsxA6/FWlnUmnGm9OuQ4daQ+IhhWaRZFmnkL+QtFpHXvfKxkfIMkDc2EhxcJdlpsydeNdoq6d+Pv9KrPx4CAnAYSX6+RfvjftchHGQMF4sIYpy6q3+1PrKgRilVp4cRUGWB1Ypk+YzRskUksUI20v789oNGsXOf3XrQuGfmmLQLFYsaFosCjiFkOrYeCLxOuvtA5t6bxgYNJxrp7oOBLzalHTASs8aZRXztUj6q/vsIIzQ8gNsT8J5UB/l/GLtIIoKSpxo5GyH96OaLsigRJ7F4AMk/WvPPN18k//bNL4wgK8xybKmsZ+/4zZbPKxo+tKhCOsBBpFinIb7/JW+1jn5jxBaBsZxHWBbjsOy5F2qQoj6+cV/mJ/NrdFfsJ/uT+TUtv3qlNxTQvmERmSG0WkE/TvQg8iQLuYdLMtE6AnUBaMj3dVay8/n6zO7SHZb59UEvcU86Imy7HsRcGFhXlOf+ffYLPamOM5BPiHHTd+feFQp2a5QwPswQNvPXAyQy7DHy3DP4gqy7I7z3ao00Vc5ES4AIWZQDUdafOgDK3cJTm0oPAxeAGSvaPknu4jkBy9aHb5NXAmgMyg8576UdR3WHVvvKrH6ND1Dw0NgLbx+O1CAvbD+sUYBbExocKixmic5i+IfCLIt2l/NMYbQ1KFDop74lgMTwugd5K+av3+XSoFiQNcil8QdZLYsk/zUs31TiSIG6Kky/LQiyVtD3EHIPfGgOREBYUliVjGFFrk0eRMLb8IlXDZ0Itb7gt0KE7EPz5CzPXs0DAW8YPaBzxL9/wwi53+IDhR25gqBPwbh3yQb3RLeL120EKUgZ/m/oPbnjIo6yWWXEZIJiI+57C8qvcMdG/KXYWgBuIHEHpsKApJx770sYyn/tShTQCgVqOi1rIFiuEZr+AJEnNxnGk5uMGME16mT/qETUs2ruhNz7/AbvOJr9kgu4RiuAukof9I4bRkgAsGbXMbMYRXRHOZdOGamu3nm0JB27c+pINU9PWckG9x/CIrwkd0pmWb6n6wJUxDXwujU0uYwO5An+cPrfHdy2nmNaylpjwv0c5HXborZ9NSl9IL1H+bMWchPpwtvXdr0Ygzsu0i+s2P5TqwREoj77U5v2pwGkH5w7oQEWNQGQwJgEouyDc8bXAjC+kYuSAw0o7BDx+HXDE5n3jqfLvdHbrx8uO5lPt18/PLb23eNmgcUNfpFLojQMEZYEAUkYjfIfQhEQN+cbs+gdzHOBECApGEGz7zCOCLMzl88YrYYEWU1/27LCa2ae23ZIr04njtb2UeIjFSpRtxOPofLPHeKa+qQHuAY2ENj3qsJO8ukX14D14eRyvaKnN+9ve2D2+DQBWdj5LRLsIe/keQDQ+d5xIygphlPL1JJrhzWUc4/xa4erFqGHiBS7IBu/brgnmv7yrmNGIf0GLKJE3XXDlaJM4/oRsmVRwoqYUBSawFOiwwal35ZD2ckKGz4MTOeV75o2qiHC+28Nio24E0ee23bIIF8cgZematLaoEStct2avrqW3DVSytQhxdX2ZsCzdblcqib0k5TjUgUxokriI3zGbcwdAsjFCOyHR8s/LDLdY+a5QmhdVDssu7D2wqIR8cXXDJMXXzMsRaCsk3fuZNcRUXbJtcMkb4Mj4/epLYJEQCp+bTAY1F03XLGIOgkkFYJI8U5bjr9PnoBZdPDw+OYIzoMv4pu3Lps6KhFU97Kpo6RlU0eleFv6QcTwB1mJ0OH3hYkQv3v66FSxZ7h7+mhl+fTRvcunj04tnz5aLu6je/pIJJ/fHxvpg0HUKBeHybPDUnLvTWMlyyLFaf+UdiCIfaad5wIgJ2aNa6jkHpPqOCWpjlP6JVhYYXwEsJcLIILGKYWUixEAwPqeE8YC5cJGAqWCwqgAVMagLlAu1Dl13w+bVinMnna6xCJSmDs70UurFRCa3PSXQO1kIcFYwdi7AiC75NphaSJ0uYbAllhECQYmFS7zRKXpaPHh4/AYRokstCD/Nz98x8ql1amlU0YugT1+7VgrhUD1Nl11uxS5ulsCnrkNhHpnSrDrSoll00bJILS/uONIzudfNm2UyoCVxFeoYowlACTumjYqDaDlj+8cMfwWibnmhzCK3oHhiY1UJs9uPaj94MYxJqe36j0zx6jPbTsUxdduIj5DkkCBblJKO2CuvGlsC4Amfrut9940Vnt268HIblVi1jiFCFnGICVmjWsB0Jbu9iavWX0cAi3Wej+MXST/Phse2/C6l75VjDfqX6b9GXL+rDx7jJoaCNTK88FbidDEhyaKDUNpBPJ02K73TxgWUcs/LMI/cpYiZ2Uky0IDAVmL7GLPqILkr7/kXAOf9XWhfSTrXixLMGzUIH+tYowgtMSJqJPIzrUH0EoEOWS0QHtxx5ECH/bFd46YBGoMqV8lUOeyqaPIKeD5/O77tuyZlwlC4Sy3kHkVkTqw263pm3vCLbd9z53LZ4wuylhXzBzTYFnU4OqT7WHHdmw92EyA7mLfPT+4cWwkZnDvTWPjFnFWbBVmZVaLEYS1eVIdlyCinjA28sPYRQlHX53Rs4LFS1/dfTI573tSLm8+bDagbVlZ0YCRC3HSG/WTgXnUG3q+bFugXDgZ/vneBdcqYvMJRSPYFjfPrCzE9c8HYOVZuwjHUZG4N4vARnigK3RU56UdR9NLp4ychdB1F4q8t3ymkAl74lcoY6p01KCvYUMCtRAhwYgnzTBkl08fnSagiwHaC28fNpdPHy0BiINhpbPeBX9K7blth9Il3JgYB2JHoVrvmTmmnjMw7blth3IW956ZYyQAccaw0t67IdeGJoC6ju7CVHarj3kUIUwk7qw9wRh6OBtJp7sPGIlZ4yTG0ODMSOVVtBcwAkc2fWA2W0R1FpFZbMw5zPd2B2IsorpXdp8sOplio/5lMihXn4qPg2v+e7JKzD4sKyfAKswJKJ1HEDxOH7HujD3PInKCj24RYi8HDM26ZfXOo0mLqLFY2wbmBNixEZ0INS/tOGpW+qyl4iN9kRe2HzYBxHL91CJYNuh1EnDy7umjiYCTBKSIoLqCrDoRlRwWf27bIZOIYt6+RrK9LgV6V8wYQytm2sW5jkVQXX1WtyyKhbkUfclXCGtzAmlOXhDvL00E6l05aywR6KRF1OTSYS2l2WntoRucvPbnUxki1BChxT3Bx4rQSfmLabGIajZ9YGaiPNiru08myQYfI1QZ7GsZfLpwS9A9lQr8RU8O8iX8RAUPq3QALUSxd1tEtf5JRQFujWkRWixCbO27xUHAkTW7jrXxBSm0wrYtTIQigklAy+qdR2tX7zxqlurElYwaVBot98sf3j6s836acY/UBCdOEYiojYhiL7x9OFLbPb/9sPnC9sMxPlXdKBitCV5AxrCIks9tO1RbbLi2nCBrVBDp6D5oEhAjoC2/oE+gS5mxXGBYdMuz1z88ZcKeetp8y3cuiHOK5Cx6qbgYpAHAIIIOxrq3fHgqU8lL5aCRmXP1kDgCFm5kYN2b/2wDy9zvSRKAWBS6T25qSwgdP/Y1dGMu0JZva6MEeDR6Ap8UfI4VkPHDwLC+54QBILb4mmEK8guMOhTeYMxevLTrvRNmuW279t3jOoBY/LrhMq97MgDZlTtiwp4roK9973imtEWy29TX/kaEDpxGPk/EQBXkxR1HTAB1d04ZKYPxdiNPANpgYN0EZPix5bOPtw+nAaTvmjZKARAnu/0k1+I1JmNsN4DMHyKmyRMoBl8OSBnBwkY4K4UXBlJNAI33zBzTDv9CtfZ8ma7/fMsbWB30K8ufCZmvDM0CUH1xh5aN+pfNonWEnG7JLV4q5HQ3fPFgnRAhp1sEEJwByQ0pCj4mRADBIAaCChKchAgRQHAO+mSFroJAAyECCAaV/MMzDTZoIXUhQgQQDAJGYKeu+gDAEC0j5EwJIxKWSIiQwS7/fwCWWFPGtSp+HgAAAABJRU5ErkJggg==", B$ = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: }.flex{display:flex!important}.h-6{height:1.5rem!important}.h-2{height:.5rem!important}.h-4{height:1rem!important}.h-5{height:1.25rem!important}.w-full{width:100%!important}.w-2{width:.5rem!important}.w-4{width:1rem!important}.w-5{width:1.25rem!important}.w-fit{width:-moz-fit-content!important;width:fit-content!important}.cursor-pointer{cursor:pointer!important}.appearance-none{-webkit-appearance:none!important;-moz-appearance:none!important;appearance:none!important}.flex-col{flex-direction:column!important}.flex-wrap{flex-wrap:wrap!important}.items-end{align-items:flex-end!important}.items-center{align-items:center!important}.justify-center{justify-content:center!important}.justify-between{justify-content:space-between!important}.gap-1{gap:.25rem!important}.gap-2{gap:.5rem!important}.gap-4{gap:1rem!important}.break-words{overflow-wrap:break-word!important}.rounded-full{border-radius:9999px!important}.rounded-lg{border-radius:.5rem!important}.border{border-width:1px!important}.border-solid{border-style:solid!important}.border-none{border-style:none!important}.bg-booked{--tw-bg-opacity: 1 !important;background-color:rgb(150 3 3 / var(--tw-bg-opacity))!important}.bg-primary-blue\\/90{background-color:#0987c5e6!important}.bg-secondary-braun{--tw-bg-opacity: 1 !important;background-color:rgb(216 189 0 / var(--tw-bg-opacity))!important}.bg-white{--tw-bg-opacity: 1 !important;background-color:rgb(255 255 255 / var(--tw-bg-opacity))!important}.object-contain{-o-object-fit:contain!important;object-fit:contain!important}.p-2{padding:.5rem!important}.p-4{padding:1rem!important}.px-2{padding-left:.5rem!important;padding-right:.5rem!important}.text-center{text-align:center!important}.text-sm{font-size:.875rem!important;line-height:1.25rem!important}.text-xs{font-size:.75rem!important;line-height:1rem!important}.font-medium{font-weight:500!important}.font-normal{font-weight:400!important}.font-semibold{font-weight:600!important}.tabular-nums{--tw-numeric-spacing: tabular-nums !important;font-variant-numeric:var(--tw-ordinal) var(--tw-slashed-zero) var(--tw-numeric-figure) var(--tw-numeric-spacing) var(--tw-numeric-fraction)!important}.text-gray-700{--tw-text-opacity: 1 !important;color:rgb(55 65 81 / var(--tw-text-opacity))!important}.text-primary-braun{--tw-text-opacity: 1 !important;color:rgb(107 63 18 / var(--tw-text-opacity))!important}.text-red-500{--tw-text-opacity: 1 !important;color:rgb(239 68 68 / var(--tw-text-opacity))!important}.text-white{--tw-text-opacity: 1 !important;color:rgb(255 255 255 / var(--tw-text-opacity))!important}.no-underline{text-decoration-line:none!important}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1) !important;--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color) !important;box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)!important}.duration-300{transition-duration:.3s!important}.hover\\:bg-primary-blue:hover{--tw-bg-opacity: 1 !important;background-color:rgb(9 135 197 / var(--tw-bg-opacity))!important}.hover\\:bg-secondary-blue\\/40:hover{background-color:#75bce166!important}@media not all and (min-width: 768px){.max-md\\:flex-wrap{flex-wrap:wrap!important}}@media not all and (min-width: 640px){.max-sm\\:flex-wrap{flex-wrap:wrap!important}}.vc-popover-content-wrapper{--popover-horizontal-content-offset: 8px;--popover-vertical-content-offset: 10px;--popover-caret-horizontal-offset: 18px;--popover-caret-vertical-offset: 8px;position:absolute;display:block;outline:none;z-index:10}.vc-popover-content-wrapper:not(.is-interactive){pointer-events:none}.vc-popover-content{position:relative;color:var(--vc-popover-content-color);font-weight:var(--vc-font-medium);background-color:var(--vc-popover-content-bg);border:1px solid;border-color:var(--vc-popover-content-border);border-radius:var(--vc-rounded-lg);padding:4px;outline:none;z-index:10;box-shadow:var(--vc-shadow-lg)}.vc-popover-content.direction-bottom{margin-top:var(--popover-vertical-content-offset)}.vc-popover-content.direction-top{margin-bottom:var(--popover-vertical-content-offset)}.vc-popover-content.direction-left{margin-right:var(--popover-horizontal-content-offset)}.vc-popover-content.direction-right{margin-left:var(--popover-horizontal-content-offset)}.vc-popover-caret{content:"";position:absolute;display:block;width:12px;height:12px;border-top:inherit;border-left:inherit;background-color:inherit;z-index:-1}.vc-popover-caret.direction-bottom{top:0}.vc-popover-caret.direction-bottom.align-left{transform:translateY(-50%) rotate(45deg)}.vc-popover-caret.direction-bottom.align-center{transform:translate(-50%) translateY(-50%) rotate(45deg)}.vc-popover-caret.direction-bottom.align-right{transform:translateY(-50%) rotate(45deg)}.vc-popover-caret.direction-top{top:100%}.vc-popover-caret.direction-top.align-left{transform:translateY(-50%) rotate(-135deg)}.vc-popover-caret.direction-top.align-center{transform:translate(-50%) translateY(-50%) rotate(-135deg)}.vc-popover-caret.direction-top.align-right{transform:translateY(-50%) rotate(-135deg)}.vc-popover-caret.direction-left{left:100%}.vc-popover-caret.direction-left.align-top{transform:translate(-50%) rotate(135deg)}.vc-popover-caret.direction-left.align-middle{transform:translateY(-50%) translate(-50%) rotate(135deg)}.vc-popover-caret.direction-left.align-bottom{transform:translate(-50%) rotate(135deg)}.vc-popover-caret.direction-right{left:0}.vc-popover-caret.direction-right.align-top{transform:translate(-50%) rotate(-45deg)}.vc-popover-caret.direction-right.align-middle{transform:translateY(-50%) translate(-50%) rotate(-45deg)}.vc-popover-caret.direction-right.align-bottom{transform:translate(-50%) rotate(-45deg)}.vc-popover-caret.align-left{left:var(--popover-caret-horizontal-offset)}.vc-popover-caret.align-center{left:50%}.vc-popover-caret.align-right{right:var(--popover-caret-horizontal-offset)}.vc-popover-caret.align-top{top:var(--popover-caret-vertical-offset)}.vc-popover-caret.align-middle{top:50%}.vc-popover-caret.align-bottom{bottom:var(--popover-caret-vertical-offset)}.vc-day-popover-row{display:flex;align-items:center;transition:var(--vc-day-content-transition)}.vc-day-popover-row-indicator{display:flex;justify-content:center;align-items:center;flex-grow:0;width:15px}.vc-day-popover-row-indicator span{transition:var(--vc-day-content-transition)}.vc-day-popover-row-label{display:flex;align-items:center;flex-wrap:none;flex-grow:1;width:-moz-max-content;width:max-content;margin-left:4px;margin-right:4px;font-size:var(--vc-text-xs);line-height:var(--vc-leading-normal)}.vc-day-popover-row-highlight{width:8px;height:5px;border-radius:3px}.vc-day-popover-row-bar{width:10px;height:3px}.vc-base-icon{display:inline-block;stroke:currentColor;stroke-width:2;fill:none}.vc-header{display:grid;grid-gap:4px;align-items:center;height:30px;margin-top:10px;padding-left:10px;padding-right:10px}.vc-header.is-lg{font-size:var(--vc-text-lg)}.vc-header.is-xl{font-size:var(--vc-text-xl)}.vc-header.is-2xl{font-size:var(--vc-text-2xl)}.vc-header .vc-title-wrapper{grid-row:1;grid-column:title}.vc-header .vc-prev{grid-row:1;grid-column:prev}.vc-header .vc-next{grid-row:1;grid-column:next}.vc-header .vc-title,.vc-header .vc-prev,.vc-header .vc-next{display:flex;align-items:center;border:0;border-radius:var(--vc-rounded);pointer-events:auto;-webkit-user-select:none;-moz-user-select:none;user-select:none;cursor:pointer}.vc-header .vc-title{color:var(--vc-header-title-color);font-weight:var(--vc-font-semibold);white-space:nowrap;padding:0 8px;margin:0;line-height:30px}.vc-header .vc-title:hover{opacity:.75}.vc-header .vc-arrow{display:flex;justify-content:center;align-items:center;color:var(--vc-header-arrow-color);width:28px;height:30px;margin:0;padding:0}.vc-header .vc-arrow:hover{background:var(--vc-header-arrow-hover-bg)}.vc-header .vc-arrow:disabled{opacity:.25;pointer-events:none}.vc-nav-header{display:flex;justify-content:space-between}.vc-nav-title,.vc-nav-arrow,.vc-nav-item{font-size:var(--vc-text-sm);margin:0;cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none;border:0;border-radius:var(--vc-rounded);white-space:nowrap}.vc-nav-title:hover,.vc-nav-arrow:hover,.vc-nav-item:hover{background-color:var(--vc-nav-hover-bg)}.vc-nav-title:disabled,.vc-nav-arrow:disabled,.vc-nav-item:disabled{opacity:.25;pointer-events:none}.vc-nav-title{color:var(--vc-nav-title-color);font-weight:var(--vc-font-bold);line-height:var(--vc-leading-snug);height:30px;padding:0 6px}.vc-nav-arrow{display:flex;justify-content:center;align-items:center;color:var(--vc-header-arrow-color);width:26px;height:30px;padding:0}.vc-nav-items{display:grid;grid-template-columns:repeat(3,1fr);grid-row-gap:2px;grid-column-gap:5px;margin-top:2px}.vc-nav-item{width:48px;text-align:center;font-weight:var(--vc-font-semibold);line-height:var(--vc-leading-snug);padding:6px 0}.vc-nav-item.is-active{color:var(--vc-nav-item-active-color);background-color:var(--vc-nav-item-active-bg);font-weight:var(--vc-font-bold)}.vc-nav-item.is-active:not(:focus){box-shadow:var(--vc-nav-item-active-box-shadow)}.vc-nav-item.is-current{color:var(--vc-nav-item-current-color)}.vc-day{position:relative;min-height:32px;z-index:1}.vc-monthly .is-not-in-month *{opacity:0;pointer-events:none}.vc-day-layer{position:absolute;left:0;right:0;top:0;bottom:0;pointer-events:none}.vc-day-box-center-center{display:flex;justify-content:center;align-items:center;transform-origin:50% 50%}.vc-day-box-left-center{display:flex;justify-content:flex-start;align-items:center;transform-origin:0% 50%}.vc-day-box-right-center{display:flex;justify-content:flex-end;align-items:center;transform-origin:100% 50%}.vc-day-box-center-bottom{display:flex;justify-content:center;align-items:flex-end}.vc-day-content{display:flex;justify-content:center;align-items:center;font-size:var(--vc-text-sm);font-weight:var(--vc-font-medium);width:28px;height:28px;line-height:28px;border-radius:var(--vc-rounded-full);-webkit-user-select:none;-moz-user-select:none;user-select:none;cursor:pointer}.vc-day-content:hover{background-color:var(--vc-day-content-hover-bg)}.vc-day-content.vc-disabled{color:var(--vc-day-content-disabled-color)}.vc-content:not(.vc-base){font-weight:var(--vc-font-bold);color:var(--vc-content-color)}.vc-highlights{overflow:hidden;pointer-events:none;z-index:-1}.vc-highlight{width:28px;height:28px}.vc-highlight.vc-highlight-base-start{width:50%!important;border-radius:0!important;border-right-width:0!important}.vc-highlight.vc-highlight-base-end{width:50%!important;border-radius:0!important;border-left-width:0!important}.vc-highlight.vc-highlight-base-middle{width:100%;border-radius:0!important;border-left-width:0!important;border-right-width:0!important;margin:0 -1px}.vc-highlight-bg-outline,.vc-highlight-bg-none{background-color:var(--vc-highlight-outline-bg);border:2px solid;border-color:var(--vc-highlight-outline-border);border-radius:var(--vc-rounded-full)}.vc-highlight-bg-light{background-color:var(--vc-highlight-light-bg);border-radius:var(--vc-rounded-full)}.vc-highlight-bg-solid{background-color:var(--vc-highlight-solid-bg);border-radius:var(--vc-rounded-full)}.vc-highlight-content-outline,.vc-highlight-content-none{font-weight:var(--vc-font-bold);color:var(--vc-highlight-outline-content-color)}.vc-highlight-content-light{font-weight:var(--vc-font-bold);color:var(--vc-highlight-light-content-color)}.vc-highlight-content-solid{font-weight:var(--vc-font-bold);color:var(--vc-highlight-solid-content-color)}.vc-dots{display:flex;justify-content:center;align-items:center}.vc-dot{width:5px;height:5px;border-radius:9999px;transition:var(--vc-day-content-transition)}.vc-dot:not(:last-child){margin-right:3px}.vc-bars{display:flex;justify-content:flex-start;align-items:center;width:75%}.vc-bar{flex-grow:1;height:3px;transition:var(--vc-day-content-transition)}.vc-dot{background-color:var(--vc-dot-bg)}.vc-bar{background-color:var(--vc-bar-bg)}.vc-pane{min-width:250px}.vc-weeknumber{display:flex;justify-content:center;align-items:center;position:absolute}.vc-weeknumber.is-left{left:calc(var(--vc-weeknumber-offset-inside) * -1)}.vc-weeknumber.is-right{right:calc(var(--vc-weeknumber-offset-inside) * -1)}.vc-weeknumber.is-left-outside{left:calc(var(--vc-weeknumber-offset-outside) * -1)}.vc-weeknumber.is-right-outside{right:calc(var(--vc-weeknumber-offset-outside) * -1)}.vc-weeknumber-content{display:flex;justify-content:center;align-items:center;font-size:var(--vc-text-xs);font-weight:var(--vc-font-medium);font-style:italic;width:28px;height:28px;margin-top:2px;color:var(--vc-weeknumber-color);-webkit-user-select:none;-moz-user-select:none;user-select:none}.vc-weeks{position:relative;-webkit-overflow-scrolling:touch;padding:6px;min-width:232px}.vc-weeks.vc-show-weeknumbers-left{margin-left:var(--vc-weeknumber-offset-inside)}.vc-weeks.vc-show-weeknumbers-right{margin-right:var(--vc-weeknumber-offset-inside)}.vc-weekday{text-align:center;color:var(--vc-weekday-color);font-size:var(--vc-text-sm);font-weight:var(--vc-font-bold);line-height:14px;padding-top:4px;padding-bottom:8px;cursor:default;-webkit-user-select:none;-moz-user-select:none;user-select:none}.vc-week,.vc-weekdays{display:grid;grid-template-columns:repeat(7,1fr);position:relative}.vc-pane-container{width:100%;position:relative}.vc-pane-container.in-transition{overflow:hidden}.vc-pane-layout{display:grid}.vc-pane-header-wrapper{position:absolute;top:0;width:100%;pointer-events:none}.vc-day-popover-container{font-size:var(--vc-text-xs);font-weight:var(--vc-font-medium)}.vc-day-popover-header{font-size:var(--vc-text-xs);color:var(--vc-day-popover-header-color);font-weight:var(--vc-font-semibold);text-align:center}.vc-base-select{position:relative;display:flex;justify-content:center;align-items:center;height:30px;font-size:var(--vc-text-base);font-weight:var(--vc-font-medium)}.vc-base-select.vc-has-icon select{padding:0 27px 0 9px}.vc-base-select.vc-has-icon .vc-base-sizer{padding:0 28px 0 10px}.vc-base-select.vc-fit-content select{position:absolute;top:0;left:0;width:100%}.vc-base-select .vc-base-icon{position:absolute;top:6px;right:4px;opacity:.6;pointer-events:none}.vc-base-select .vc-base-sizer{font-size:var(--vc-text-base);font-weight:var(--vc-font-medium);color:transparent;padding:0 8px;margin:0}.vc-base-select select{display:inline-flex;justify-content:center;color:var(--vc-select-color);display:block;-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:var(--vc-select-bg);border-radius:var(--vc-rounded);height:30px;width:-moz-max-content;width:max-content;padding:0 7px;margin:0;line-height:var(--leading-none);text-indent:0px;background-image:none;cursor:pointer;text-align:center}.vc-base-select select:hover{background-color:var(--vc-select-hover-bg)}.vc-base-select select.vc-align-left{text-align:left}.vc-base-select select.vc-align-right{text-align:right}.vc-time-picker{display:flex;flex-direction:column;align-items:center;padding:8px 4px}.vc-time-picker.vc-invalid{pointer-events:none;opacity:.5}.vc-time-picker.vc-attached{border-top:1px solid var(--vc-time-picker-border)}.vc-time-picker>*+*{margin-top:4px}.vc-time-header{display:flex;align-items:center;font-size:var(--vc-text-sm);font-weight:var(--vc-font-semibold);text-transform:uppercase;margin-top:-4px;padding-left:4px;padding-right:4px;line-height:21px}.vc-time-select-group{display:inline-flex;align-items:center;padding:0 4px;background:var(--vc-time-select-group-bg);border-radius:var(--vc-rounded-md);border:1px solid var(--vc-time-select-group-border)}.vc-time-select-group .vc-base-icon{margin-right:4px;color:var(--vc-time-select-group-icon-color)}.vc-time-select-group select{background:transparent;padding:0 4px}.vc-time-weekday{color:var(--vc-time-weekday-color);letter-spacing:var(--tracking-wide)}.vc-time-month{color:var(--vc-time-month-color);margin-left:8px}.vc-time-day{color:var(--vc-time-day-color);margin-left:4px}.vc-time-year{color:var(--vc-time-year-color);margin-left:8px}.vc-time-colon{margin:0 1px 2px 2px}.vc-time-decimal{margin:0 0 0 1px}.vc-none-enter-active,.vc-none-leave-active{transition-duration:0s}.vc-fade-enter-active,.vc-fade-leave-active,.vc-slide-left-enter-active,.vc-slide-left-leave-active,.vc-slide-right-enter-active,.vc-slide-right-leave-active,.vc-slide-up-enter-active,.vc-slide-up-leave-active,.vc-slide-down-enter-active,.vc-slide-down-leave-active,.vc-slide-fade-enter-active,.vc-slide-fade-leave-active{transition:transform var(--vc-slide-duration) var(--vc-slide-timing),opacity var(--vc-slide-duration) var(--vc-slide-timing);backface-visibility:hidden;pointer-events:none}.vc-none-leave-active,.vc-fade-leave-active,.vc-slide-left-leave-active,.vc-slide-right-leave-active,.vc-slide-up-leave-active,.vc-slide-down-leave-active{position:absolute!important;width:100%}.vc-none-enter-from,.vc-none-leave-to,.vc-fade-enter-from,.vc-fade-leave-to,.vc-slide-left-enter-from,.vc-slide-left-leave-to,.vc-slide-right-enter-from,.vc-slide-right-leave-to,.vc-slide-up-enter-from,.vc-slide-up-leave-to,.vc-slide-down-enter-from,.vc-slide-down-leave-to,.vc-slide-fade-enter-from,.vc-slide-fade-leave-to{opacity:0}.vc-slide-left-enter-from,.vc-slide-right-leave-to,.vc-slide-fade-enter-from.direction-left,.vc-slide-fade-leave-to.direction-left{transform:translate(var(--vc-slide-translate))}.vc-slide-right-enter-from,.vc-slide-left-leave-to,.vc-slide-fade-enter-from.direction-right,.vc-slide-fade-leave-to.direction-right{transform:translate(calc(-1 * var(--vc-slide-translate)))}.vc-slide-up-enter-from,.vc-slide-down-leave-to,.vc-slide-fade-enter-from.direction-top,.vc-slide-fade-leave-to.direction-top{transform:translateY(var(--vc-slide-translate))}.vc-slide-down-enter-from,.vc-slide-up-leave-to,.vc-slide-fade-enter-from.direction-bottom,.vc-slide-fade-leave-to.direction-bottom{transform:translateY(calc(-1 * var(--vc-slide-translate)))}:root{--vc-white: #ffffff;--vc-black: #000000;--vc-gray-50: #f8fafc;--vc-gray-100: #f1f5f9;--vc-gray-200: #e2e8f0;--vc-gray-300: #cbd5e1;--vc-gray-400: #94a3b8;--vc-gray-500: #64748b;--vc-gray-600: #475569;--vc-gray-700: #334155;--vc-gray-800: #1e293b;--vc-gray-900: #0f172a;--vc-font-family: BlinkMacSystemFont, -apple-system, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", "Helvetica", "Arial", sans-serif;--vc-font-normal: 400;--vc-font-medium: 500;--vc-font-semibold: 600;--vc-font-bold: 700;--vc-text-2xs: 10px;--vc-text-xs: 12px;--vc-text-sm: 14px;--vc-text-base: 16px;--vc-text-lg: 18px;--vc-text-xl: 20px;--vc-text-2xl: 24px;--vc-leading-none: 1;--vc-leading-tight: 1.25;--vc-leading-snug: 1.375;--vc-leading-normal: 1.5;--vc-rounded: .25rem;--vc-rounded-md: .375rem;--vc-rounded-lg: .5rem;--vc-rounded-full: 9999px;--vc-shadow: 0 1px 3px 0 rgba(0, 0, 0, .1), 0 1px 2px 0 rgba(0, 0, 0, .06);--vc-shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, .1), 0 4px 6px -2px rgba(0, 0, 0, .05);--vc-shadow-inner: inset 0 2px 4px 0 rgba(0, 0, 0, .06);--vc-slide-translate: 22px;--vc-slide-duration: .15s;--vc-slide-timing: ease;--vc-day-content-transition: all .13s ease-in;--vc-weeknumber-offset-inside: 26px;--vc-weeknumber-offset-outside: 34px}.vc-gray{--vc-accent-50: var(--vc-gray-50);--vc-accent-100: var(--vc-gray-100);--vc-accent-200: var(--vc-gray-200);--vc-accent-300: var(--vc-gray-300);--vc-accent-400: var(--vc-gray-400);--vc-accent-500: var(--vc-gray-500);--vc-accent-600: var(--vc-gray-600);--vc-accent-700: var(--vc-gray-700);--vc-accent-800: var(--vc-gray-800);--vc-accent-900: var(--vc-gray-900)}.vc-red{--vc-accent-50: #fef2f2;--vc-accent-100: #fee2e2;--vc-accent-200: #fecaca;--vc-accent-300: #fca5a5;--vc-accent-400: #f87171;--vc-accent-500: #ef4444;--vc-accent-600: #dc2626;--vc-accent-700: #b91c1c;--vc-accent-800: #991b1b;--vc-accent-900: #7f1d1d}.vc-orange{--vc-accent-50: #fff7ed;--vc-accent-100: #ffedd5;--vc-accent-200: #fed7aa;--vc-accent-300: #fdba74;--vc-accent-400: #fb923c;--vc-accent-500: #f97316;--vc-accent-600: #ea580c;--vc-accent-700: #c2410c;--vc-accent-800: #9a3412;--vc-accent-900: #7c2d12}.vc-yellow{--vc-accent-50: #fefce8;--vc-accent-100: #fef9c3;--vc-accent-200: #fef08a;--vc-accent-300: #fde047;--vc-accent-400: #facc15;--vc-accent-500: #eab308;--vc-accent-600: #ca8a04;--vc-accent-700: #a16207;--vc-accent-800: #854d0e;--vc-accent-900: #713f12}.vc-green{--vc-accent-50: #f0fdf4;--vc-accent-100: #dcfce7;--vc-accent-200: #bbf7d0;--vc-accent-300: #86efac;--vc-accent-400: #4ade80;--vc-accent-500: #22c55e;--vc-accent-600: #16a34a;--vc-accent-700: #15803d;--vc-accent-800: #166534;--vc-accent-900: #14532d}.vc-teal{--vc-accent-50: #f0fdfa;--vc-accent-100: #ccfbf1;--vc-accent-200: #99f6e4;--vc-accent-300: #5eead4;--vc-accent-400: #2dd4bf;--vc-accent-500: #14b8a6;--vc-accent-600: #0d9488;--vc-accent-700: #0f766e;--vc-accent-800: #115e59;--vc-accent-900: #134e4a}.vc-blue{--vc-accent-50: #eff6ff;--vc-accent-100: #dbeafe;--vc-accent-200: #bfdbfe;--vc-accent-300: #93c5fd;--vc-accent-400: #60a5fa;--vc-accent-500: #3b82f6;--vc-accent-600: #2563eb;--vc-accent-700: #1d4ed8;--vc-accent-800: #1e40af;--vc-accent-900: #1e3a8a}.vc-indigo{--vc-accent-50: #eef2ff;--vc-accent-100: #e0e7ff;--vc-accent-200: #c7d2fe;--vc-accent-300: #a5b4fc;--vc-accent-400: #818cf8;--vc-accent-500: #6366f1;--vc-accent-600: #4f46e5;--vc-accent-700: #4338ca;--vc-accent-800: #3730a3;--vc-accent-900: #312e81}.vc-purple{--vc-accent-50: #faf5ff;--vc-accent-100: #f3e8ff;--vc-accent-200: #e9d5ff;--vc-accent-300: #d8b4fe;--vc-accent-400: #c084fc;--vc-accent-500: #a855f7;--vc-accent-600: #9333ea;--vc-accent-700: #7e22ce;--vc-accent-800: #6b21a8;--vc-accent-900: #581c87}.vc-pink{--vc-accent-50: #fdf2f8;--vc-accent-100: #fce7f3;--vc-accent-200: #fbcfe8;--vc-accent-300: #f9a8d4;--vc-accent-400: #f472b6;--vc-accent-500: #ec4899;--vc-accent-600: #db2777;--vc-accent-700: #be185d;--vc-accent-800: #9d174d;--vc-accent-900: #831843}.vc-focus:focus-within{outline:0;box-shadow:var(--vc-focus-ring)}.vc-light{--vc-color: var(--vc-gray-900);--vc-bg: var(--vc-white);--vc-border: var(--vc-gray-300);--vc-hover-bg: hsla(211, 25%, 84%, .3);--vc-focus-ring: 0 0 0 2px rgb(59, 131, 246, .4);--vc-header-arrow-color: var(--vc-gray-500);--vc-header-arrow-hover-bg: var(--vc-gray-200);--vc-header-title-color: var(--vc-gray-900);--vc-weekday-color: var(--vc-gray-500);--vc-weeknumber-color: var(--vc-gray-400);--vc-nav-hover-bg: var(--vc-gray-200);--vc-nav-title-color: var(--vc-gray-900);--vc-nav-item-hover-box-shadow: none;--vc-nav-item-active-color: var(--vc-white);--vc-nav-item-active-bg: var(--vc-accent-500);--vc-nav-item-active-box-shadow: var(--vc-shadow);--vc-nav-item-current-color: var(--vc-accent-600);--vc-day-popover-container-color: var(--vc-white);--vc-day-popover-container-bg: var(--vc-gray-800);--vc-day-popover-container-border: var(--vc-gray-700);--vc-day-popover-header-color: var(--vc-gray-700);--vc-popover-content-color: var(--vc-gray-900);--vc-popover-content-bg: var(--vc-gray-50);--vc-popover-content-border: var(--vc-gray-300);--vc-time-picker-border: var(--vc-gray-300);--vc-time-weekday-color: var(--vc-gray-700);--vc-time-month-color: var(--vc-accent-600);--vc-time-day-color: var(--vc-accent-600);--vc-time-year-color: var(--vc-gray-500);--vc-time-select-group-bg: var(--vc-gray-50);--vc-time-select-group-border: var(--vc-gray-300);--vc-time-select-group-icon-color: var(--vc-accent-500);--vc-select-color: var(--vc-gray-900);--vc-select-bg: var(--vc-gray-100);--vc-select-hover-bg: var(--vc-gray-200);--vc-day-content-hover-bg: var(--vc-hover-bg);--vc-day-content-disabled-color: var(--vc-gray-400)}.vc-light.vc-attr,.vc-light .vc-attr{--vc-content-color: var(--vc-accent-600);--vc-highlight-outline-bg: var(--vc-white);--vc-highlight-outline-border: var(--vc-accent-600);--vc-highlight-outline-content-color: var(--vc-accent-700);--vc-highlight-light-bg: var(--vc-accent-200);--vc-highlight-light-content-color: var(--vc-accent-900);--vc-highlight-solid-bg: var(--vc-accent-600);--vc-highlight-solid-content-color: var(--vc-white);--vc-dot-bg: var(--vc-accent-600);--vc-bar-bg: var(--vc-accent-600)}.vc-dark{--vc-color: var(--vc-white);--vc-bg: var(--vc-gray-900);--vc-border: var(--vc-gray-700);--vc-hover-bg: hsla(216, 15%, 52%, .3);--vc-focus-ring: 0 0 0 2px rgb(59 130 246 / .7);--vc-header-arrow-color: var(--vc-gray-300);--vc-header-arrow-hover-bg: var(--vc-gray-800);--vc-header-title-color: var(--vc-gray-100);--vc-weekday-color: var(--vc-accent-200);--vc-weeknumber-color: var(--vc-gray-500);--vc-nav-hover-bg: var(--vc-gray-700);--vc-nav-title-color: var(--vc-gray-100);--vc-nav-item-hover-box-shadow: none;--vc-nav-item-active-color: var(--vc-white);--vc-nav-item-active-bg: var(--vc-accent-500);--vc-nav-item-active-box-shadow: none;--vc-nav-item-current-color: var(--vc-accent-400);--vc-day-popover-container-color: var(--vc-gray-800);--vc-day-popover-container-bg: var(--vc-white);--vc-day-popover-container-border: var(--vc-gray-100);--vc-day-popover-header-color: var(--vc-gray-300);--vc-popover-content-color: var(--vc-white);--vc-popover-content-bg: var(--vc-gray-800);--vc-popover-content-border: var(--vc-gray-700);--vc-time-picker-border: var(--vc-gray-700);--vc-time-weekday-color: var(--vc-gray-400);--vc-time-month-color: var(--vc-accent-400);--vc-time-day-color: var(--vc-accent-400);--vc-time-year-color: var(--vc-gray-500);--vc-time-select-group-bg: var(--vc-gray-700);--vc-time-select-group-border: var(--vc-gray-500);--vc-time-select-group-icon-color: var(--vc-accent-400);--vc-select-color: var(--vc-gray-200);--vc-select-bg: var(--vc-gray-700);--vc-select-hover-bg: var(--vc-gray-600);--vc-day-content-hover-bg: var(--vc-hover-bg);--vc-day-content-disabled-color: var(--vc-gray-600)}.vc-dark.vc-attr,.vc-dark .vc-attr{--vc-content-color: var(--vc-accent-500);--vc-highlight-outline-bg: var(--vc-gray-900);--vc-highlight-outline-border: var(--vc-accent-300);--vc-highlight-outline-content-color: var(--vc-accent-200);--vc-highlight-light-bg: var(--vc-accent-800);--vc-highlight-light-content-color: var(--vc-accent-100);--vc-highlight-solid-bg: var(--vc-accent-500);--vc-highlight-solid-content-color: var(--vc-white);--vc-dot-bg: var(--vc-accent-500);--vc-bar-bg: var(--vc-accent-500)}.vc-container{position:relative;display:inline-flex;width:-moz-max-content;width:max-content;height:-moz-max-content;height:max-content;font-family:var(--vc-font-family);color:var(--vc-color);background-color:var(--vc-bg);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;-webkit-tap-highlight-color:transparent}.vc-container,.vc-container *{box-sizing:border-box}.vc-container:focus,.vc-container *:focus{outline:none}.vc-container .vc-container{border:none}.vc-bordered{border:1px solid;border-color:var(--vc-border);border-radius:var(--vc-rounded-lg)}.vc-expanded{min-width:100%}.vc-transparent{background-color:transparent}.vc-date-picker-content{padding:0;background-color:var(--vc-bg)}.vc-date-picker-content .vc-container{border:0}div.vc-day{border-left:1px solid #e4e7e7!important;border-top:1px solid #e4e7e7!important;padding:0!important}div.vc-day.weekday-position-7{border-right:1px solid #e4e7e7!important}div.vc-weeks>div.vc-week:last-child>div.vc-day{border-bottom:1px solid #e4e7e7!important}div.vc-day-content{width:100%!important;border-radius:0!important;margin:0!important}:host{--cf-aktion: #0a6da8;--cf-aktion-hover: #085a8b;--cf-aktion-gewaehlt: #e8f4fa;--cf-linie: #e7e0d6;--cf-linie-stark: #d3c9bb;--cf-titel: #2e2e30;--cf-text: #3f3b36;--cf-neben: #6b6864;--cf-fehler: #a63232;--cf-belegt: #960303;--cf-zu: #d8bd00;display:block;font-family:CF Source Sans,Source Sans Pro,system-ui,-apple-system,Segoe UI,sans-serif;color:var(--cf-text)}.cf-karte{display:flex;flex-direction:column;gap:12px;background:#fff;border:1px solid var(--cf-linie);border-radius:12px;padding:16px;box-sizing:border-box}.cf-karte .vc-container{font-family:inherit;color:var(--cf-text);--vc-font-family: inherit}.cf-karte .vc-header{margin-bottom:8px}.cf-karte .vc-title{background:none!important;font-family:CF Montserrat,Montserrat,CF Source Sans,sans-serif;font-weight:600;font-size:18px;color:var(--cf-titel);text-transform:none}.cf-karte .vc-arrow{width:40px;height:40px;background:#fff!important;border:1px solid var(--cf-linie-stark);border-radius:8px;color:var(--cf-titel)}.cf-karte .vc-arrow:hover{border-color:var(--cf-aktion);color:var(--cf-aktion)}.cf-karte .vc-weekday{font-size:13px;font-weight:400;color:var(--cf-neben)}.cf-karte .vc-day-content{font-size:15px;font-weight:400;color:var(--cf-text);height:44px}.cf-karte .vc-day-content.vc-disabled{color:#bdb8b2}.cf-karte .vc-highlight.cf-belegt{border-radius:0!important;width:100%!important;height:100%!important}.cf-karte .vc-highlight-content-solid{font-weight:600;color:#fff}.cf-karte .vc-day:has(.cf-belegt) .vc-day-content{color:#fff;font-weight:600}.cf-karte .vc-blue{--vc-accent-50: #e8f4fa;--vc-accent-100: #e8f4fa;--vc-accent-200: #cfe6f3;--vc-accent-300: #9fcde6;--vc-accent-400: #3f8fc0;--vc-accent-500: #0a6da8;--vc-accent-600: #0a6da8;--vc-accent-700: #085a8b;--vc-accent-800: #085a8b;--vc-accent-900: #064a73}.cf-fuss{width:100%}.cf-legende{display:flex;flex-wrap:wrap;gap:8px 20px;padding:12px 4px 0;font-size:15px}.cf-legende-eintrag{display:inline-flex;align-items:center;gap:6px}.cf-punkt{width:14px;height:14px;border-radius:50%;display:inline-block;box-sizing:border-box}.cf-punkt-frei{border:1.5px solid var(--cf-neben);background:#fff}.cf-punkt-belegt{background:var(--cf-belegt)}.cf-punkt-zu{background:var(--cf-zu)}.cf-zusammenfassung{display:flex;flex-direction:column;border-top:1px solid var(--cf-linie);font-size:15px;font-variant-numeric:tabular-nums}.cf-saison{padding:10px 4px 4px;color:var(--cf-neben);font-size:14px}.cf-zeile{display:flex;justify-content:space-between;gap:16px;padding:9px 4px;border-bottom:1px solid var(--cf-linie)}.cf-zeile-laedt{color:var(--cf-neben)}.cf-zeile-preis{font-family:CF Montserrat,Montserrat,sans-serif;font-weight:600;color:var(--cf-titel)}.cf-hinweis,.cf-fehler,.cf-klein{margin:0;text-align:center}.cf-hinweis{font-size:15px;color:var(--cf-neben)}.cf-fehler{font-size:15px;color:var(--cf-fehler)}.cf-klein{font-size:13px;color:var(--cf-neben);margin-top:-4px}.cf-knopf{-webkit-appearance:none;-moz-appearance:none;appearance:none;width:100%;padding:12px 20px;font-family:inherit;font-size:16px;font-weight:600;color:#fff;background:var(--cf-aktion);border:1px solid var(--cf-aktion);border-radius:8px;cursor:pointer;transition:background-color .2s}.cf-knopf:hover{background:var(--cf-aktion-hover);border-color:var(--cf-aktion-hover)}.cf-knopf:focus-visible{outline:2px solid var(--cf-aktion);outline-offset:2px}.cf-knopf-umriss{color:var(--cf-aktion);background:#fff}.cf-knopf-umriss:hover{color:var(--cf-aktion-hover);background:var(--cf-aktion-gewaehlt)}.cf-marke{display:flex;align-items:center;justify-content:center;gap:6px;font-size:13px;color:var(--cf-neben);text-decoration:none}.cf-marke img{height:22px;width:auto;-o-object-fit:contain;object-fit:contain}.dp__theme_light{--dp-background-color: #ffffff;--dp-text-color: #212121;--dp-hover-color: #75bce1;--dp-hover-text-color: #ffffff;--dp-hover-icon-color: #ffffff;--dp-primary-color: #0987ca;--dp-primary-text-color: #ffffff;--dp-secondary-color: #212121;--dp-border-color: #ffffff;--dp-range-between-dates-background-color: var(--dp-hover-color, #75bce1);--dp-range-between-dates-text-color: var(--dp-hover-text-color, #ffffff);--dp-range-between-border-color: var(--dp-hover-color, #ffffff)}', Xf = (e, t) => {
  const r = e.__vccOpts || e;
  for (const [n, a] of t)
    r[n] = a;
  return r;
}, j$ = {
  name: "Calendar",
  components: {
    "v-calendar": Kf
  },
  props: {
    vehicleId: {
      type: String,
      required: !0,
      default: ""
    }
  },
  setup(e) {
    const n = { weekdays: "WW", title: "MMMM YYYY" }, a = `https://www.camperfuchs.de/api/V1/articles/${e.vehicleId}/calendar`, o = `https://www.camperfuchs.de/api/V1/articles/${e.vehicleId}/resolve`, i = pe([
      {
        start: new Date(2e3, 0, 1),
        end: /* @__PURE__ */ new Date()
      }
    ]), s = pe([
      {
        dates: /* @__PURE__ */ new Date()
      }
    ]), c = pe(null), l = pe({
      start: null,
      end: null
    }), u = pe(!1), f = function(T) {
      l.value = T;
    }, d = _(() => {
      var T, z, G;
      return ci(e.vehicleId, (T = c.value) == null ? void 0 : T.relevantStationId, (z = l.value) == null ? void 0 : z.start, (G = l.value) == null ? void 0 : G.end, !1);
    }), h = _(() => {
      var T, z, G;
      return ci(e.vehicleId, (T = c.value) == null ? void 0 : T.relevantStationId, (z = l.value) == null ? void 0 : z.start, (G = l.value) == null ? void 0 : G.end, !0);
    });
    function b(T, z) {
      let G = ja(T), se = ja(z);
      G > se && ([G, se] = [se, G]), s.value.push({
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
          start: G,
          end: se
        }
      }), i.value.push({
        start: G,
        end: se
      });
    }
    const x = pe([]);
    function w(T) {
      const z = Zf(T.value);
      x.value = z.iso, s.value.push({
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
            weekdays: z.kalender
          }
        }
      });
    }
    const y = async () => {
      try {
        const z = await (await fetch(a)).json();
        z.bookedDays.forEach((se) => b(se.from, se.to, "Fahrzeug ist nicht verfügbar", "#960303")), z.daysOff.forEach((se) => s.value.push({
          highlight: {
            color: "black",
            fillMode: "solid",
            style: {
              color: "black",
              backgroundColor: "#d8bd00"
            }
          },
          dates: {
            start: se.from,
            end: se.to
          }
        }));
        const G = await fetch(o);
        c.value = await G.json(), w(c);
      } catch (T) {
        console.error("An error occurred while fetching the data:", T);
      }
    }, K = _(() => {
      var T, z, G;
      return ((T = l.value) == null ? void 0 : T.start) === null || ((z = l.value) == null ? void 0 : z.end) === null || ((G = c.value) == null ? void 0 : G.relevantStationId) === null;
    }), F = _(() => {
      var G, se;
      const T = ((G = l.value) == null ? void 0 : G.start) ?? null, z = ((se = l.value) == null ? void 0 : se.end) ?? null;
      return T !== null && z !== null && (u.value = x.value.includes(T.getDay()) || x.value.includes(z.getDay())), Sn(c.value, T, z);
    }), $ = pe(null), A = pe("leer");
    let X = 0;
    Be(() => {
      var T, z;
      return [(T = l.value) == null ? void 0 : T.start, (z = l.value) == null ? void 0 : z.end, F.value.isValid];
    }, async () => {
      var N;
      const T = ++X;
      if ($.value = null, A.value = F.value.isValid ? "laedt" : "leer", !F.value.isValid || (await new Promise((ue) => setTimeout(ue, 300)), T !== X))
        return;
      let [z, G] = [l.value.start, l.value.end];
      z > G && ([z, G] = [G, z]);
      const se = qf(e.vehicleId, (N = c.value) == null ? void 0 : N.relevantStationId, z, G);
      try {
        const ue = await fetch(se), ee = ue.ok ? await ue.json() : null;
        if (T !== X)
          return;
        ee ? ($.value = { url: se, daten: ee }, A.value = "ok") : A.value = "fehler";
      } catch (ue) {
        console.error("Preis konnte nicht geladen werden:", ue), T === X && (A.value = "fehler");
      }
    });
    const U = _(() => {
      var T;
      return si(c.value, ((T = $.value) == null ? void 0 : T.daten) ?? null, F.value);
    }), Y = _(() => U.value.miete), re = _(() => U.value.zuschlaege), te = _(() => U.value.service), D = _(() => U.value.pflicht), m = _(() => U.value.gesamt), M = F$;
    return pr(() => {
      y();
    }), {
      disabledDates: i,
      isDisabled: K,
      bookingUrl: d,
      requestUrl: h,
      article: c,
      isPickupReturnDaysWrong: u,
      season: M,
      isValidRange: F,
      totalRate: Y,
      preisStatus: A,
      zuschlaege: re,
      serviceRate: te,
      pflichtleistungen: D,
      gesamtpreis: m,
      attributes: s,
      setRange: f,
      range: l,
      navigateToBookingUrl: () => {
        F.value.isValid && !u.value && window.open(d.value, "_blank");
      },
      navigateToRequestUrl: () => {
        F.value.isValid && !u.value && window.open(h.value, "_blank");
      },
      columns: 1,
      expanded: !0,
      masks: n
    };
  }
}, z$ = { class: "cf-karte" }, H$ = /* @__PURE__ */ H("div", { class: "cf-fuss" }, [
  /* @__PURE__ */ H("div", { class: "cf-legende" }, [
    /* @__PURE__ */ H("span", { class: "cf-legende-eintrag" }, [
      /* @__PURE__ */ H("span", { class: "cf-punkt cf-punkt-frei" }),
      /* @__PURE__ */ Kt("frei")
    ]),
    /* @__PURE__ */ H("span", { class: "cf-legende-eintrag" }, [
      /* @__PURE__ */ H("span", { class: "cf-punkt cf-punkt-belegt" }),
      /* @__PURE__ */ Kt("belegt")
    ]),
    /* @__PURE__ */ H("span", { class: "cf-legende-eintrag" }, [
      /* @__PURE__ */ H("span", { class: "cf-punkt cf-punkt-zu" }),
      /* @__PURE__ */ Kt("geschlossen")
    ])
  ])
], -1), U$ = {
  key: 0,
  class: "cf-zusammenfassung"
}, W$ = { class: "cf-saison" }, K$ = { class: "cf-zeile" }, G$ = /* @__PURE__ */ H("span", null, "Nächte", -1), V$ = {
  key: 0,
  class: "cf-zeile cf-zeile-laedt"
}, Q$ = /* @__PURE__ */ H("span", null, "Preis wird berechnet …", -1), Z$ = /* @__PURE__ */ H("span", null, null, -1), q$ = [
  Q$,
  Z$
], J$ = { class: "cf-zeile" }, X$ = /* @__PURE__ */ H("span", null, "Mietpreis", -1), eO = {
  key: 0,
  class: "cf-zeile"
}, tO = /* @__PURE__ */ H("span", null, "Servicepauschale", -1), rO = { class: "cf-zeile cf-zeile-preis" }, nO = /* @__PURE__ */ H("span", null, "Gesamtpreis", -1), aO = { class: "cf-zeile" }, oO = /* @__PURE__ */ H("span", null, "Kaution", -1), iO = { class: "cf-hinweis" }, sO = { class: "cf-fehler" }, cO = /* @__PURE__ */ H("p", { class: "cf-klein" }, "Kostenlos und unverbindlich, noch keine Buchung", -1), lO = /* @__PURE__ */ H("a", {
  href: "https://www.camperfuchs.de/wohnmobil-mieten",
  target: "_blank",
  rel: "noopener",
  class: "cf-marke"
}, [
  /* @__PURE__ */ H("span", null, "powered by"),
  /* @__PURE__ */ H("img", {
    src: Jf,
    alt: "Camperfuchs"
  })
], -1);
function uO(e, t, r, n, a, o) {
  var s, c, l, u;
  const i = Dt("v-calendar");
  return R(), V("div", z$, [
    le(i, {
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
      footer: Ne(() => [
        H$
      ]),
      _: 1
    }, 8, ["columns", "onDrag", "attributes", "disabled-dates", "modelValue", "expanded", "masks"]),
    n.isValidRange.isValid && !n.isPickupReturnDaysWrong ? (R(), V("div", U$, [
      H("span", W$, ge(n.season[n.isValidRange.season]), 1),
      H("span", K$, [
        G$,
        H("span", null, ge(n.isValidRange.days), 1)
      ]),
      n.preisStatus === "laedt" ? (R(), V("span", V$, q$)) : (R(), V(me, { key: 1 }, [
        H("span", J$, [
          X$,
          H("span", null, ge(n.totalRate.toLocaleString("de-DE")) + " €", 1)
        ]),
        (R(!0), V(me, null, nt(n.zuschlaege, (f) => (R(), V("span", {
          key: f.name,
          class: "cf-zeile"
        }, [
          H("span", null, ge(f.name), 1),
          H("span", null, ge(f.preis.toLocaleString("de-DE")) + " €", 1)
        ]))), 128)),
        n.serviceRate > 0 ? (R(), V("span", eO, [
          tO,
          H("span", null, ge(n.serviceRate.toLocaleString("de-DE")) + " €", 1)
        ])) : Ce("", !0),
        (R(!0), V(me, null, nt(n.pflichtleistungen, (f) => (R(), V("span", {
          key: f.name,
          class: "cf-zeile"
        }, [
          H("span", null, ge(f.name), 1),
          H("span", null, ge(f.preis.toLocaleString("de-DE")) + " €", 1)
        ]))), 128)),
        H("span", rO, [
          nO,
          H("span", null, ge(n.gesamtpreis.toLocaleString("de-DE")) + " €", 1)
        ])
      ], 64)),
      H("span", aO, [
        oO,
        H("span", null, ge((c = (s = n.article) == null ? void 0 : s.deposit) == null ? void 0 : c.toLocaleString("de-DE")) + " €", 1)
      ])
    ])) : Ce("", !0),
    Ur(H("p", iO, "Abholtag und Rückgabetag im Kalender anklicken.", 512), [
      [ca, !n.isValidRange.isValid && n.isValidRange.days === 0]
    ]),
    Ur(H("p", { class: "cf-fehler" }, "Mindestmietdauer " + ge(n.isValidRange.minDays) + " Nächte", 513), [
      [ca, !n.isValidRange.isValid && n.isValidRange.days !== 0]
    ]),
    Ur(H("p", sO, "An Tagen, an denen der Standort geschlossen ist, ist keine Abholung oder Rückgabe möglich.", 512), [
      [ca, n.isPickupReturnDaysWrong]
    ]),
    Ur(H("button", {
      onClick: t[1] || (t[1] = (...f) => n.navigateToBookingUrl && n.navigateToBookingUrl(...f)),
      class: "cf-knopf"
    }, "Zur Buchung", 512), [
      [ca, (l = n.article) == null ? void 0 : l.onlineBookable]
    ]),
    H("button", {
      onClick: t[2] || (t[2] = (...f) => n.navigateToRequestUrl && n.navigateToRequestUrl(...f)),
      class: _e((u = n.article) != null && u.onlineBookable ? "cf-knopf cf-knopf-umriss" : "cf-knopf")
    }, "Unverbindlich anfragen", 2),
    cO,
    lO
  ]);
}
const fO = /* @__PURE__ */ Xf(j$, [["render", uO], ["styles", [B$]]]), dO = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: }.flex{display:flex!important}.h-6{height:1.5rem!important}.h-2{height:.5rem!important}.h-4{height:1rem!important}.h-5{height:1.25rem!important}.w-full{width:100%!important}.w-2{width:.5rem!important}.w-4{width:1rem!important}.w-5{width:1.25rem!important}.w-fit{width:-moz-fit-content!important;width:fit-content!important}.cursor-pointer{cursor:pointer!important}.appearance-none{-webkit-appearance:none!important;-moz-appearance:none!important;appearance:none!important}.flex-col{flex-direction:column!important}.flex-wrap{flex-wrap:wrap!important}.items-end{align-items:flex-end!important}.items-center{align-items:center!important}.justify-center{justify-content:center!important}.justify-between{justify-content:space-between!important}.gap-1{gap:.25rem!important}.gap-2{gap:.5rem!important}.gap-4{gap:1rem!important}.break-words{overflow-wrap:break-word!important}.rounded-full{border-radius:9999px!important}.rounded-lg{border-radius:.5rem!important}.border{border-width:1px!important}.border-solid{border-style:solid!important}.border-none{border-style:none!important}.bg-booked{--tw-bg-opacity: 1 !important;background-color:rgb(150 3 3 / var(--tw-bg-opacity))!important}.bg-primary-blue\\/90{background-color:#0987c5e6!important}.bg-secondary-braun{--tw-bg-opacity: 1 !important;background-color:rgb(216 189 0 / var(--tw-bg-opacity))!important}.bg-white{--tw-bg-opacity: 1 !important;background-color:rgb(255 255 255 / var(--tw-bg-opacity))!important}.object-contain{-o-object-fit:contain!important;object-fit:contain!important}.p-2{padding:.5rem!important}.p-4{padding:1rem!important}.px-2{padding-left:.5rem!important;padding-right:.5rem!important}.text-center{text-align:center!important}.text-sm{font-size:.875rem!important;line-height:1.25rem!important}.text-xs{font-size:.75rem!important;line-height:1rem!important}.font-medium{font-weight:500!important}.font-normal{font-weight:400!important}.font-semibold{font-weight:600!important}.tabular-nums{--tw-numeric-spacing: tabular-nums !important;font-variant-numeric:var(--tw-ordinal) var(--tw-slashed-zero) var(--tw-numeric-figure) var(--tw-numeric-spacing) var(--tw-numeric-fraction)!important}.text-gray-700{--tw-text-opacity: 1 !important;color:rgb(55 65 81 / var(--tw-text-opacity))!important}.text-primary-braun{--tw-text-opacity: 1 !important;color:rgb(107 63 18 / var(--tw-text-opacity))!important}.text-red-500{--tw-text-opacity: 1 !important;color:rgb(239 68 68 / var(--tw-text-opacity))!important}.text-white{--tw-text-opacity: 1 !important;color:rgb(255 255 255 / var(--tw-text-opacity))!important}.no-underline{text-decoration-line:none!important}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1) !important;--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color) !important;box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)!important}.duration-300{transition-duration:.3s!important}.hover\\:bg-primary-blue:hover{--tw-bg-opacity: 1 !important;background-color:rgb(9 135 197 / var(--tw-bg-opacity))!important}.hover\\:bg-secondary-blue\\/40:hover{background-color:#75bce166!important}@media not all and (min-width: 768px){.max-md\\:flex-wrap{flex-wrap:wrap!important}}@media not all and (min-width: 640px){.max-sm\\:flex-wrap{flex-wrap:wrap!important}}.vc-popover-content-wrapper{--popover-horizontal-content-offset: 8px;--popover-vertical-content-offset: 10px;--popover-caret-horizontal-offset: 18px;--popover-caret-vertical-offset: 8px;position:absolute;display:block;outline:none;z-index:10}.vc-popover-content-wrapper:not(.is-interactive){pointer-events:none}.vc-popover-content{position:relative;color:var(--vc-popover-content-color);font-weight:var(--vc-font-medium);background-color:var(--vc-popover-content-bg);border:1px solid;border-color:var(--vc-popover-content-border);border-radius:var(--vc-rounded-lg);padding:4px;outline:none;z-index:10;box-shadow:var(--vc-shadow-lg)}.vc-popover-content.direction-bottom{margin-top:var(--popover-vertical-content-offset)}.vc-popover-content.direction-top{margin-bottom:var(--popover-vertical-content-offset)}.vc-popover-content.direction-left{margin-right:var(--popover-horizontal-content-offset)}.vc-popover-content.direction-right{margin-left:var(--popover-horizontal-content-offset)}.vc-popover-caret{content:"";position:absolute;display:block;width:12px;height:12px;border-top:inherit;border-left:inherit;background-color:inherit;z-index:-1}.vc-popover-caret.direction-bottom{top:0}.vc-popover-caret.direction-bottom.align-left{transform:translateY(-50%) rotate(45deg)}.vc-popover-caret.direction-bottom.align-center{transform:translate(-50%) translateY(-50%) rotate(45deg)}.vc-popover-caret.direction-bottom.align-right{transform:translateY(-50%) rotate(45deg)}.vc-popover-caret.direction-top{top:100%}.vc-popover-caret.direction-top.align-left{transform:translateY(-50%) rotate(-135deg)}.vc-popover-caret.direction-top.align-center{transform:translate(-50%) translateY(-50%) rotate(-135deg)}.vc-popover-caret.direction-top.align-right{transform:translateY(-50%) rotate(-135deg)}.vc-popover-caret.direction-left{left:100%}.vc-popover-caret.direction-left.align-top{transform:translate(-50%) rotate(135deg)}.vc-popover-caret.direction-left.align-middle{transform:translateY(-50%) translate(-50%) rotate(135deg)}.vc-popover-caret.direction-left.align-bottom{transform:translate(-50%) rotate(135deg)}.vc-popover-caret.direction-right{left:0}.vc-popover-caret.direction-right.align-top{transform:translate(-50%) rotate(-45deg)}.vc-popover-caret.direction-right.align-middle{transform:translateY(-50%) translate(-50%) rotate(-45deg)}.vc-popover-caret.direction-right.align-bottom{transform:translate(-50%) rotate(-45deg)}.vc-popover-caret.align-left{left:var(--popover-caret-horizontal-offset)}.vc-popover-caret.align-center{left:50%}.vc-popover-caret.align-right{right:var(--popover-caret-horizontal-offset)}.vc-popover-caret.align-top{top:var(--popover-caret-vertical-offset)}.vc-popover-caret.align-middle{top:50%}.vc-popover-caret.align-bottom{bottom:var(--popover-caret-vertical-offset)}.vc-day-popover-row{display:flex;align-items:center;transition:var(--vc-day-content-transition)}.vc-day-popover-row-indicator{display:flex;justify-content:center;align-items:center;flex-grow:0;width:15px}.vc-day-popover-row-indicator span{transition:var(--vc-day-content-transition)}.vc-day-popover-row-label{display:flex;align-items:center;flex-wrap:none;flex-grow:1;width:-moz-max-content;width:max-content;margin-left:4px;margin-right:4px;font-size:var(--vc-text-xs);line-height:var(--vc-leading-normal)}.vc-day-popover-row-highlight{width:8px;height:5px;border-radius:3px}.vc-day-popover-row-bar{width:10px;height:3px}.vc-base-icon{display:inline-block;stroke:currentColor;stroke-width:2;fill:none}.vc-header{display:grid;grid-gap:4px;align-items:center;height:30px;margin-top:10px;padding-left:10px;padding-right:10px}.vc-header.is-lg{font-size:var(--vc-text-lg)}.vc-header.is-xl{font-size:var(--vc-text-xl)}.vc-header.is-2xl{font-size:var(--vc-text-2xl)}.vc-header .vc-title-wrapper{grid-row:1;grid-column:title}.vc-header .vc-prev{grid-row:1;grid-column:prev}.vc-header .vc-next{grid-row:1;grid-column:next}.vc-header .vc-title,.vc-header .vc-prev,.vc-header .vc-next{display:flex;align-items:center;border:0;border-radius:var(--vc-rounded);pointer-events:auto;-webkit-user-select:none;-moz-user-select:none;user-select:none;cursor:pointer}.vc-header .vc-title{color:var(--vc-header-title-color);font-weight:var(--vc-font-semibold);white-space:nowrap;padding:0 8px;margin:0;line-height:30px}.vc-header .vc-title:hover{opacity:.75}.vc-header .vc-arrow{display:flex;justify-content:center;align-items:center;color:var(--vc-header-arrow-color);width:28px;height:30px;margin:0;padding:0}.vc-header .vc-arrow:hover{background:var(--vc-header-arrow-hover-bg)}.vc-header .vc-arrow:disabled{opacity:.25;pointer-events:none}.vc-nav-header{display:flex;justify-content:space-between}.vc-nav-title,.vc-nav-arrow,.vc-nav-item{font-size:var(--vc-text-sm);margin:0;cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none;border:0;border-radius:var(--vc-rounded);white-space:nowrap}.vc-nav-title:hover,.vc-nav-arrow:hover,.vc-nav-item:hover{background-color:var(--vc-nav-hover-bg)}.vc-nav-title:disabled,.vc-nav-arrow:disabled,.vc-nav-item:disabled{opacity:.25;pointer-events:none}.vc-nav-title{color:var(--vc-nav-title-color);font-weight:var(--vc-font-bold);line-height:var(--vc-leading-snug);height:30px;padding:0 6px}.vc-nav-arrow{display:flex;justify-content:center;align-items:center;color:var(--vc-header-arrow-color);width:26px;height:30px;padding:0}.vc-nav-items{display:grid;grid-template-columns:repeat(3,1fr);grid-row-gap:2px;grid-column-gap:5px;margin-top:2px}.vc-nav-item{width:48px;text-align:center;font-weight:var(--vc-font-semibold);line-height:var(--vc-leading-snug);padding:6px 0}.vc-nav-item.is-active{color:var(--vc-nav-item-active-color);background-color:var(--vc-nav-item-active-bg);font-weight:var(--vc-font-bold)}.vc-nav-item.is-active:not(:focus){box-shadow:var(--vc-nav-item-active-box-shadow)}.vc-nav-item.is-current{color:var(--vc-nav-item-current-color)}.vc-day{position:relative;min-height:32px;z-index:1}.vc-monthly .is-not-in-month *{opacity:0;pointer-events:none}.vc-day-layer{position:absolute;left:0;right:0;top:0;bottom:0;pointer-events:none}.vc-day-box-center-center{display:flex;justify-content:center;align-items:center;transform-origin:50% 50%}.vc-day-box-left-center{display:flex;justify-content:flex-start;align-items:center;transform-origin:0% 50%}.vc-day-box-right-center{display:flex;justify-content:flex-end;align-items:center;transform-origin:100% 50%}.vc-day-box-center-bottom{display:flex;justify-content:center;align-items:flex-end}.vc-day-content{display:flex;justify-content:center;align-items:center;font-size:var(--vc-text-sm);font-weight:var(--vc-font-medium);width:28px;height:28px;line-height:28px;border-radius:var(--vc-rounded-full);-webkit-user-select:none;-moz-user-select:none;user-select:none;cursor:pointer}.vc-day-content:hover{background-color:var(--vc-day-content-hover-bg)}.vc-day-content.vc-disabled{color:var(--vc-day-content-disabled-color)}.vc-content:not(.vc-base){font-weight:var(--vc-font-bold);color:var(--vc-content-color)}.vc-highlights{overflow:hidden;pointer-events:none;z-index:-1}.vc-highlight{width:28px;height:28px}.vc-highlight.vc-highlight-base-start{width:50%!important;border-radius:0!important;border-right-width:0!important}.vc-highlight.vc-highlight-base-end{width:50%!important;border-radius:0!important;border-left-width:0!important}.vc-highlight.vc-highlight-base-middle{width:100%;border-radius:0!important;border-left-width:0!important;border-right-width:0!important;margin:0 -1px}.vc-highlight-bg-outline,.vc-highlight-bg-none{background-color:var(--vc-highlight-outline-bg);border:2px solid;border-color:var(--vc-highlight-outline-border);border-radius:var(--vc-rounded-full)}.vc-highlight-bg-light{background-color:var(--vc-highlight-light-bg);border-radius:var(--vc-rounded-full)}.vc-highlight-bg-solid{background-color:var(--vc-highlight-solid-bg);border-radius:var(--vc-rounded-full)}.vc-highlight-content-outline,.vc-highlight-content-none{font-weight:var(--vc-font-bold);color:var(--vc-highlight-outline-content-color)}.vc-highlight-content-light{font-weight:var(--vc-font-bold);color:var(--vc-highlight-light-content-color)}.vc-highlight-content-solid{font-weight:var(--vc-font-bold);color:var(--vc-highlight-solid-content-color)}.vc-dots{display:flex;justify-content:center;align-items:center}.vc-dot{width:5px;height:5px;border-radius:9999px;transition:var(--vc-day-content-transition)}.vc-dot:not(:last-child){margin-right:3px}.vc-bars{display:flex;justify-content:flex-start;align-items:center;width:75%}.vc-bar{flex-grow:1;height:3px;transition:var(--vc-day-content-transition)}.vc-dot{background-color:var(--vc-dot-bg)}.vc-bar{background-color:var(--vc-bar-bg)}.vc-pane{min-width:250px}.vc-weeknumber{display:flex;justify-content:center;align-items:center;position:absolute}.vc-weeknumber.is-left{left:calc(var(--vc-weeknumber-offset-inside) * -1)}.vc-weeknumber.is-right{right:calc(var(--vc-weeknumber-offset-inside) * -1)}.vc-weeknumber.is-left-outside{left:calc(var(--vc-weeknumber-offset-outside) * -1)}.vc-weeknumber.is-right-outside{right:calc(var(--vc-weeknumber-offset-outside) * -1)}.vc-weeknumber-content{display:flex;justify-content:center;align-items:center;font-size:var(--vc-text-xs);font-weight:var(--vc-font-medium);font-style:italic;width:28px;height:28px;margin-top:2px;color:var(--vc-weeknumber-color);-webkit-user-select:none;-moz-user-select:none;user-select:none}.vc-weeks{position:relative;-webkit-overflow-scrolling:touch;padding:6px;min-width:232px}.vc-weeks.vc-show-weeknumbers-left{margin-left:var(--vc-weeknumber-offset-inside)}.vc-weeks.vc-show-weeknumbers-right{margin-right:var(--vc-weeknumber-offset-inside)}.vc-weekday{text-align:center;color:var(--vc-weekday-color);font-size:var(--vc-text-sm);font-weight:var(--vc-font-bold);line-height:14px;padding-top:4px;padding-bottom:8px;cursor:default;-webkit-user-select:none;-moz-user-select:none;user-select:none}.vc-week,.vc-weekdays{display:grid;grid-template-columns:repeat(7,1fr);position:relative}.vc-pane-container{width:100%;position:relative}.vc-pane-container.in-transition{overflow:hidden}.vc-pane-layout{display:grid}.vc-pane-header-wrapper{position:absolute;top:0;width:100%;pointer-events:none}.vc-day-popover-container{font-size:var(--vc-text-xs);font-weight:var(--vc-font-medium)}.vc-day-popover-header{font-size:var(--vc-text-xs);color:var(--vc-day-popover-header-color);font-weight:var(--vc-font-semibold);text-align:center}.vc-base-select{position:relative;display:flex;justify-content:center;align-items:center;height:30px;font-size:var(--vc-text-base);font-weight:var(--vc-font-medium)}.vc-base-select.vc-has-icon select{padding:0 27px 0 9px}.vc-base-select.vc-has-icon .vc-base-sizer{padding:0 28px 0 10px}.vc-base-select.vc-fit-content select{position:absolute;top:0;left:0;width:100%}.vc-base-select .vc-base-icon{position:absolute;top:6px;right:4px;opacity:.6;pointer-events:none}.vc-base-select .vc-base-sizer{font-size:var(--vc-text-base);font-weight:var(--vc-font-medium);color:transparent;padding:0 8px;margin:0}.vc-base-select select{display:inline-flex;justify-content:center;color:var(--vc-select-color);display:block;-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:var(--vc-select-bg);border-radius:var(--vc-rounded);height:30px;width:-moz-max-content;width:max-content;padding:0 7px;margin:0;line-height:var(--leading-none);text-indent:0px;background-image:none;cursor:pointer;text-align:center}.vc-base-select select:hover{background-color:var(--vc-select-hover-bg)}.vc-base-select select.vc-align-left{text-align:left}.vc-base-select select.vc-align-right{text-align:right}.vc-time-picker{display:flex;flex-direction:column;align-items:center;padding:8px 4px}.vc-time-picker.vc-invalid{pointer-events:none;opacity:.5}.vc-time-picker.vc-attached{border-top:1px solid var(--vc-time-picker-border)}.vc-time-picker>*+*{margin-top:4px}.vc-time-header{display:flex;align-items:center;font-size:var(--vc-text-sm);font-weight:var(--vc-font-semibold);text-transform:uppercase;margin-top:-4px;padding-left:4px;padding-right:4px;line-height:21px}.vc-time-select-group{display:inline-flex;align-items:center;padding:0 4px;background:var(--vc-time-select-group-bg);border-radius:var(--vc-rounded-md);border:1px solid var(--vc-time-select-group-border)}.vc-time-select-group .vc-base-icon{margin-right:4px;color:var(--vc-time-select-group-icon-color)}.vc-time-select-group select{background:transparent;padding:0 4px}.vc-time-weekday{color:var(--vc-time-weekday-color);letter-spacing:var(--tracking-wide)}.vc-time-month{color:var(--vc-time-month-color);margin-left:8px}.vc-time-day{color:var(--vc-time-day-color);margin-left:4px}.vc-time-year{color:var(--vc-time-year-color);margin-left:8px}.vc-time-colon{margin:0 1px 2px 2px}.vc-time-decimal{margin:0 0 0 1px}.vc-none-enter-active,.vc-none-leave-active{transition-duration:0s}.vc-fade-enter-active,.vc-fade-leave-active,.vc-slide-left-enter-active,.vc-slide-left-leave-active,.vc-slide-right-enter-active,.vc-slide-right-leave-active,.vc-slide-up-enter-active,.vc-slide-up-leave-active,.vc-slide-down-enter-active,.vc-slide-down-leave-active,.vc-slide-fade-enter-active,.vc-slide-fade-leave-active{transition:transform var(--vc-slide-duration) var(--vc-slide-timing),opacity var(--vc-slide-duration) var(--vc-slide-timing);backface-visibility:hidden;pointer-events:none}.vc-none-leave-active,.vc-fade-leave-active,.vc-slide-left-leave-active,.vc-slide-right-leave-active,.vc-slide-up-leave-active,.vc-slide-down-leave-active{position:absolute!important;width:100%}.vc-none-enter-from,.vc-none-leave-to,.vc-fade-enter-from,.vc-fade-leave-to,.vc-slide-left-enter-from,.vc-slide-left-leave-to,.vc-slide-right-enter-from,.vc-slide-right-leave-to,.vc-slide-up-enter-from,.vc-slide-up-leave-to,.vc-slide-down-enter-from,.vc-slide-down-leave-to,.vc-slide-fade-enter-from,.vc-slide-fade-leave-to{opacity:0}.vc-slide-left-enter-from,.vc-slide-right-leave-to,.vc-slide-fade-enter-from.direction-left,.vc-slide-fade-leave-to.direction-left{transform:translate(var(--vc-slide-translate))}.vc-slide-right-enter-from,.vc-slide-left-leave-to,.vc-slide-fade-enter-from.direction-right,.vc-slide-fade-leave-to.direction-right{transform:translate(calc(-1 * var(--vc-slide-translate)))}.vc-slide-up-enter-from,.vc-slide-down-leave-to,.vc-slide-fade-enter-from.direction-top,.vc-slide-fade-leave-to.direction-top{transform:translateY(var(--vc-slide-translate))}.vc-slide-down-enter-from,.vc-slide-up-leave-to,.vc-slide-fade-enter-from.direction-bottom,.vc-slide-fade-leave-to.direction-bottom{transform:translateY(calc(-1 * var(--vc-slide-translate)))}:root{--vc-white: #ffffff;--vc-black: #000000;--vc-gray-50: #f8fafc;--vc-gray-100: #f1f5f9;--vc-gray-200: #e2e8f0;--vc-gray-300: #cbd5e1;--vc-gray-400: #94a3b8;--vc-gray-500: #64748b;--vc-gray-600: #475569;--vc-gray-700: #334155;--vc-gray-800: #1e293b;--vc-gray-900: #0f172a;--vc-font-family: BlinkMacSystemFont, -apple-system, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", "Helvetica", "Arial", sans-serif;--vc-font-normal: 400;--vc-font-medium: 500;--vc-font-semibold: 600;--vc-font-bold: 700;--vc-text-2xs: 10px;--vc-text-xs: 12px;--vc-text-sm: 14px;--vc-text-base: 16px;--vc-text-lg: 18px;--vc-text-xl: 20px;--vc-text-2xl: 24px;--vc-leading-none: 1;--vc-leading-tight: 1.25;--vc-leading-snug: 1.375;--vc-leading-normal: 1.5;--vc-rounded: .25rem;--vc-rounded-md: .375rem;--vc-rounded-lg: .5rem;--vc-rounded-full: 9999px;--vc-shadow: 0 1px 3px 0 rgba(0, 0, 0, .1), 0 1px 2px 0 rgba(0, 0, 0, .06);--vc-shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, .1), 0 4px 6px -2px rgba(0, 0, 0, .05);--vc-shadow-inner: inset 0 2px 4px 0 rgba(0, 0, 0, .06);--vc-slide-translate: 22px;--vc-slide-duration: .15s;--vc-slide-timing: ease;--vc-day-content-transition: all .13s ease-in;--vc-weeknumber-offset-inside: 26px;--vc-weeknumber-offset-outside: 34px}.vc-gray{--vc-accent-50: var(--vc-gray-50);--vc-accent-100: var(--vc-gray-100);--vc-accent-200: var(--vc-gray-200);--vc-accent-300: var(--vc-gray-300);--vc-accent-400: var(--vc-gray-400);--vc-accent-500: var(--vc-gray-500);--vc-accent-600: var(--vc-gray-600);--vc-accent-700: var(--vc-gray-700);--vc-accent-800: var(--vc-gray-800);--vc-accent-900: var(--vc-gray-900)}.vc-red{--vc-accent-50: #fef2f2;--vc-accent-100: #fee2e2;--vc-accent-200: #fecaca;--vc-accent-300: #fca5a5;--vc-accent-400: #f87171;--vc-accent-500: #ef4444;--vc-accent-600: #dc2626;--vc-accent-700: #b91c1c;--vc-accent-800: #991b1b;--vc-accent-900: #7f1d1d}.vc-orange{--vc-accent-50: #fff7ed;--vc-accent-100: #ffedd5;--vc-accent-200: #fed7aa;--vc-accent-300: #fdba74;--vc-accent-400: #fb923c;--vc-accent-500: #f97316;--vc-accent-600: #ea580c;--vc-accent-700: #c2410c;--vc-accent-800: #9a3412;--vc-accent-900: #7c2d12}.vc-yellow{--vc-accent-50: #fefce8;--vc-accent-100: #fef9c3;--vc-accent-200: #fef08a;--vc-accent-300: #fde047;--vc-accent-400: #facc15;--vc-accent-500: #eab308;--vc-accent-600: #ca8a04;--vc-accent-700: #a16207;--vc-accent-800: #854d0e;--vc-accent-900: #713f12}.vc-green{--vc-accent-50: #f0fdf4;--vc-accent-100: #dcfce7;--vc-accent-200: #bbf7d0;--vc-accent-300: #86efac;--vc-accent-400: #4ade80;--vc-accent-500: #22c55e;--vc-accent-600: #16a34a;--vc-accent-700: #15803d;--vc-accent-800: #166534;--vc-accent-900: #14532d}.vc-teal{--vc-accent-50: #f0fdfa;--vc-accent-100: #ccfbf1;--vc-accent-200: #99f6e4;--vc-accent-300: #5eead4;--vc-accent-400: #2dd4bf;--vc-accent-500: #14b8a6;--vc-accent-600: #0d9488;--vc-accent-700: #0f766e;--vc-accent-800: #115e59;--vc-accent-900: #134e4a}.vc-blue{--vc-accent-50: #eff6ff;--vc-accent-100: #dbeafe;--vc-accent-200: #bfdbfe;--vc-accent-300: #93c5fd;--vc-accent-400: #60a5fa;--vc-accent-500: #3b82f6;--vc-accent-600: #2563eb;--vc-accent-700: #1d4ed8;--vc-accent-800: #1e40af;--vc-accent-900: #1e3a8a}.vc-indigo{--vc-accent-50: #eef2ff;--vc-accent-100: #e0e7ff;--vc-accent-200: #c7d2fe;--vc-accent-300: #a5b4fc;--vc-accent-400: #818cf8;--vc-accent-500: #6366f1;--vc-accent-600: #4f46e5;--vc-accent-700: #4338ca;--vc-accent-800: #3730a3;--vc-accent-900: #312e81}.vc-purple{--vc-accent-50: #faf5ff;--vc-accent-100: #f3e8ff;--vc-accent-200: #e9d5ff;--vc-accent-300: #d8b4fe;--vc-accent-400: #c084fc;--vc-accent-500: #a855f7;--vc-accent-600: #9333ea;--vc-accent-700: #7e22ce;--vc-accent-800: #6b21a8;--vc-accent-900: #581c87}.vc-pink{--vc-accent-50: #fdf2f8;--vc-accent-100: #fce7f3;--vc-accent-200: #fbcfe8;--vc-accent-300: #f9a8d4;--vc-accent-400: #f472b6;--vc-accent-500: #ec4899;--vc-accent-600: #db2777;--vc-accent-700: #be185d;--vc-accent-800: #9d174d;--vc-accent-900: #831843}.vc-focus:focus-within{outline:0;box-shadow:var(--vc-focus-ring)}.vc-light{--vc-color: var(--vc-gray-900);--vc-bg: var(--vc-white);--vc-border: var(--vc-gray-300);--vc-hover-bg: hsla(211, 25%, 84%, .3);--vc-focus-ring: 0 0 0 2px rgb(59, 131, 246, .4);--vc-header-arrow-color: var(--vc-gray-500);--vc-header-arrow-hover-bg: var(--vc-gray-200);--vc-header-title-color: var(--vc-gray-900);--vc-weekday-color: var(--vc-gray-500);--vc-weeknumber-color: var(--vc-gray-400);--vc-nav-hover-bg: var(--vc-gray-200);--vc-nav-title-color: var(--vc-gray-900);--vc-nav-item-hover-box-shadow: none;--vc-nav-item-active-color: var(--vc-white);--vc-nav-item-active-bg: var(--vc-accent-500);--vc-nav-item-active-box-shadow: var(--vc-shadow);--vc-nav-item-current-color: var(--vc-accent-600);--vc-day-popover-container-color: var(--vc-white);--vc-day-popover-container-bg: var(--vc-gray-800);--vc-day-popover-container-border: var(--vc-gray-700);--vc-day-popover-header-color: var(--vc-gray-700);--vc-popover-content-color: var(--vc-gray-900);--vc-popover-content-bg: var(--vc-gray-50);--vc-popover-content-border: var(--vc-gray-300);--vc-time-picker-border: var(--vc-gray-300);--vc-time-weekday-color: var(--vc-gray-700);--vc-time-month-color: var(--vc-accent-600);--vc-time-day-color: var(--vc-accent-600);--vc-time-year-color: var(--vc-gray-500);--vc-time-select-group-bg: var(--vc-gray-50);--vc-time-select-group-border: var(--vc-gray-300);--vc-time-select-group-icon-color: var(--vc-accent-500);--vc-select-color: var(--vc-gray-900);--vc-select-bg: var(--vc-gray-100);--vc-select-hover-bg: var(--vc-gray-200);--vc-day-content-hover-bg: var(--vc-hover-bg);--vc-day-content-disabled-color: var(--vc-gray-400)}.vc-light.vc-attr,.vc-light .vc-attr{--vc-content-color: var(--vc-accent-600);--vc-highlight-outline-bg: var(--vc-white);--vc-highlight-outline-border: var(--vc-accent-600);--vc-highlight-outline-content-color: var(--vc-accent-700);--vc-highlight-light-bg: var(--vc-accent-200);--vc-highlight-light-content-color: var(--vc-accent-900);--vc-highlight-solid-bg: var(--vc-accent-600);--vc-highlight-solid-content-color: var(--vc-white);--vc-dot-bg: var(--vc-accent-600);--vc-bar-bg: var(--vc-accent-600)}.vc-dark{--vc-color: var(--vc-white);--vc-bg: var(--vc-gray-900);--vc-border: var(--vc-gray-700);--vc-hover-bg: hsla(216, 15%, 52%, .3);--vc-focus-ring: 0 0 0 2px rgb(59 130 246 / .7);--vc-header-arrow-color: var(--vc-gray-300);--vc-header-arrow-hover-bg: var(--vc-gray-800);--vc-header-title-color: var(--vc-gray-100);--vc-weekday-color: var(--vc-accent-200);--vc-weeknumber-color: var(--vc-gray-500);--vc-nav-hover-bg: var(--vc-gray-700);--vc-nav-title-color: var(--vc-gray-100);--vc-nav-item-hover-box-shadow: none;--vc-nav-item-active-color: var(--vc-white);--vc-nav-item-active-bg: var(--vc-accent-500);--vc-nav-item-active-box-shadow: none;--vc-nav-item-current-color: var(--vc-accent-400);--vc-day-popover-container-color: var(--vc-gray-800);--vc-day-popover-container-bg: var(--vc-white);--vc-day-popover-container-border: var(--vc-gray-100);--vc-day-popover-header-color: var(--vc-gray-300);--vc-popover-content-color: var(--vc-white);--vc-popover-content-bg: var(--vc-gray-800);--vc-popover-content-border: var(--vc-gray-700);--vc-time-picker-border: var(--vc-gray-700);--vc-time-weekday-color: var(--vc-gray-400);--vc-time-month-color: var(--vc-accent-400);--vc-time-day-color: var(--vc-accent-400);--vc-time-year-color: var(--vc-gray-500);--vc-time-select-group-bg: var(--vc-gray-700);--vc-time-select-group-border: var(--vc-gray-500);--vc-time-select-group-icon-color: var(--vc-accent-400);--vc-select-color: var(--vc-gray-200);--vc-select-bg: var(--vc-gray-700);--vc-select-hover-bg: var(--vc-gray-600);--vc-day-content-hover-bg: var(--vc-hover-bg);--vc-day-content-disabled-color: var(--vc-gray-600)}.vc-dark.vc-attr,.vc-dark .vc-attr{--vc-content-color: var(--vc-accent-500);--vc-highlight-outline-bg: var(--vc-gray-900);--vc-highlight-outline-border: var(--vc-accent-300);--vc-highlight-outline-content-color: var(--vc-accent-200);--vc-highlight-light-bg: var(--vc-accent-800);--vc-highlight-light-content-color: var(--vc-accent-100);--vc-highlight-solid-bg: var(--vc-accent-500);--vc-highlight-solid-content-color: var(--vc-white);--vc-dot-bg: var(--vc-accent-500);--vc-bar-bg: var(--vc-accent-500)}.vc-container{position:relative;display:inline-flex;width:-moz-max-content;width:max-content;height:-moz-max-content;height:max-content;font-family:var(--vc-font-family);color:var(--vc-color);background-color:var(--vc-bg);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;-webkit-tap-highlight-color:transparent}.vc-container,.vc-container *{box-sizing:border-box}.vc-container:focus,.vc-container *:focus{outline:none}.vc-container .vc-container{border:none}.vc-bordered{border:1px solid;border-color:var(--vc-border);border-radius:var(--vc-rounded-lg)}.vc-expanded{min-width:100%}.vc-transparent{background-color:transparent}.vc-date-picker-content{padding:0;background-color:var(--vc-bg)}.vc-date-picker-content .vc-container{border:0}div.vc-day{border-left:1px solid #e4e7e7!important;border-top:1px solid #e4e7e7!important;padding:0!important}div.vc-day.weekday-position-7{border-right:1px solid #e4e7e7!important}div.vc-weeks>div.vc-week:last-child>div.vc-day{border-bottom:1px solid #e4e7e7!important}div.vc-day-content{width:100%!important;border-radius:0!important;margin:0!important}:host{--cf-aktion: #0a6da8;--cf-aktion-hover: #085a8b;--cf-aktion-gewaehlt: #e8f4fa;--cf-linie: #e7e0d6;--cf-linie-stark: #d3c9bb;--cf-titel: #2e2e30;--cf-text: #3f3b36;--cf-neben: #6b6864;--cf-fehler: #a63232;--cf-belegt: #960303;--cf-zu: #d8bd00;display:block;font-family:CF Source Sans,Source Sans Pro,system-ui,-apple-system,Segoe UI,sans-serif;color:var(--cf-text)}.cf-karte{display:flex;flex-direction:column;gap:12px;background:#fff;border:1px solid var(--cf-linie);border-radius:12px;padding:16px;box-sizing:border-box}.cf-karte .vc-container{font-family:inherit;color:var(--cf-text);--vc-font-family: inherit}.cf-karte .vc-header{margin-bottom:8px}.cf-karte .vc-title{background:none!important;font-family:CF Montserrat,Montserrat,CF Source Sans,sans-serif;font-weight:600;font-size:18px;color:var(--cf-titel);text-transform:none}.cf-karte .vc-arrow{width:40px;height:40px;background:#fff!important;border:1px solid var(--cf-linie-stark);border-radius:8px;color:var(--cf-titel)}.cf-karte .vc-arrow:hover{border-color:var(--cf-aktion);color:var(--cf-aktion)}.cf-karte .vc-weekday{font-size:13px;font-weight:400;color:var(--cf-neben)}.cf-karte .vc-day-content{font-size:15px;font-weight:400;color:var(--cf-text);height:44px}.cf-karte .vc-day-content.vc-disabled{color:#bdb8b2}.cf-karte .vc-highlight.cf-belegt{border-radius:0!important;width:100%!important;height:100%!important}.cf-karte .vc-highlight-content-solid{font-weight:600;color:#fff}.cf-karte .vc-day:has(.cf-belegt) .vc-day-content{color:#fff;font-weight:600}.cf-karte .vc-blue{--vc-accent-50: #e8f4fa;--vc-accent-100: #e8f4fa;--vc-accent-200: #cfe6f3;--vc-accent-300: #9fcde6;--vc-accent-400: #3f8fc0;--vc-accent-500: #0a6da8;--vc-accent-600: #0a6da8;--vc-accent-700: #085a8b;--vc-accent-800: #085a8b;--vc-accent-900: #064a73}.cf-fuss{width:100%}.cf-legende{display:flex;flex-wrap:wrap;gap:8px 20px;padding:12px 4px 0;font-size:15px}.cf-legende-eintrag{display:inline-flex;align-items:center;gap:6px}.cf-punkt{width:14px;height:14px;border-radius:50%;display:inline-block;box-sizing:border-box}.cf-punkt-frei{border:1.5px solid var(--cf-neben);background:#fff}.cf-punkt-belegt{background:var(--cf-belegt)}.cf-punkt-zu{background:var(--cf-zu)}.cf-zusammenfassung{display:flex;flex-direction:column;border-top:1px solid var(--cf-linie);font-size:15px;font-variant-numeric:tabular-nums}.cf-saison{padding:10px 4px 4px;color:var(--cf-neben);font-size:14px}.cf-zeile{display:flex;justify-content:space-between;gap:16px;padding:9px 4px;border-bottom:1px solid var(--cf-linie)}.cf-zeile-laedt{color:var(--cf-neben)}.cf-zeile-preis{font-family:CF Montserrat,Montserrat,sans-serif;font-weight:600;color:var(--cf-titel)}.cf-hinweis,.cf-fehler,.cf-klein{margin:0;text-align:center}.cf-hinweis{font-size:15px;color:var(--cf-neben)}.cf-fehler{font-size:15px;color:var(--cf-fehler)}.cf-klein{font-size:13px;color:var(--cf-neben);margin-top:-4px}.cf-knopf{-webkit-appearance:none;-moz-appearance:none;appearance:none;width:100%;padding:12px 20px;font-family:inherit;font-size:16px;font-weight:600;color:#fff;background:var(--cf-aktion);border:1px solid var(--cf-aktion);border-radius:8px;cursor:pointer;transition:background-color .2s}.cf-knopf:hover{background:var(--cf-aktion-hover);border-color:var(--cf-aktion-hover)}.cf-knopf:focus-visible{outline:2px solid var(--cf-aktion);outline-offset:2px}.cf-knopf-umriss{color:var(--cf-aktion);background:#fff}.cf-knopf-umriss:hover{color:var(--cf-aktion-hover);background:var(--cf-aktion-gewaehlt)}.cf-marke{display:flex;align-items:center;justify-content:center;gap:6px;font-size:13px;color:var(--cf-neben);text-decoration:none}.cf-marke img{height:22px;width:auto;-o-object-fit:contain;object-fit:contain}.cf-titel{margin:0;font-family:CF Montserrat,Montserrat,CF Source Sans,sans-serif;font-weight:600;font-size:20px;color:var(--cf-titel)}.cf-ergebnis{margin:0;padding-top:12px;border-top:1px solid var(--cf-linie);font-size:16px;font-weight:600;color:var(--cf-titel)}.cf-ergebnis .cf-neben{font-weight:400}.cf-neben{font-size:14px;color:var(--cf-neben)}.cf-links{text-align:left;margin:0}.cf-liste{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px}.cf-treffer{display:flex;gap:12px;padding:12px;border:1px solid var(--cf-linie);border-radius:10px}.cf-bild{width:120px;height:90px;-o-object-fit:cover;object-fit:cover;border-radius:8px;flex-shrink:0;background:var(--cf-linie)}.cf-treffer-text{display:flex;flex-direction:column;gap:4px;min-width:0;flex:1}.cf-name{font-weight:600;font-size:16px;color:var(--cf-titel)}.cf-preis{font-family:CF Montserrat,Montserrat,sans-serif;font-weight:600;font-size:18px;color:var(--cf-titel);font-variant-numeric:tabular-nums}.cf-preis-zusatz{display:block;font-family:CF Source Sans,Source Sans Pro,system-ui,sans-serif;font-weight:400;font-size:13px}.cf-knoepfe{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}.cf-knoepfe .cf-knopf{width:auto;flex:1 1 160px;padding:10px 16px;font-size:15px}@media (max-width: 480px){.cf-treffer{flex-direction:column}.cf-bild{width:100%;height:160px}}', vO = {
  name: "FleetSearch",
  components: { "v-calendar": Kf },
  props: {
    stationId: { type: String, required: !0, default: "" }
  },
  setup(e) {
    const t = { weekdays: "WW", title: "MMMM YYYY" }, r = /* @__PURE__ */ new Date();
    r.setHours(0, 0, 0, 0);
    const n = { month: r.getMonth() + 1, year: r.getFullYear() }, a = pe({ start: null, end: null }), o = pe([]), i = pe({}), s = pe([]);
    let c = null;
    const l = pe({}), u = pe("leer");
    let f = 0;
    const d = (D, m) => `${Kr}/api/V1/articles/${encodeURIComponent(e.stationId)}?size=50` + (D ? `&from=${ir(D)}&to=${ir(m)}` : ""), h = (D) => D.filter((m) => !m.type || m.type === "caravan"), b = async () => {
      try {
        const D = await fetch(d());
        if (!D.ok)
          throw new Error(`HTTP ${D.status}`);
        const m = h((await D.json()).content || []), M = await Promise.all(m.map(async (J) => {
          try {
            const Q = await fetch(`${Kr}/api/V1/articles/${J.id}/resolve`);
            return [J.id, Q.ok ? await Q.json() : null];
          } catch {
            return [J.id, null];
          }
        }));
        return i.value = Object.fromEntries(M), o.value = m, !0;
      } catch (D) {
        return console.error("Fahrzeuge der Station konnten nicht geladen werden:", D), c = null, !1;
      }
    }, x = () => (c || (c = b()), c), w = _(() => {
      var M, J;
      let [D, m] = [(M = a.value) == null ? void 0 : M.start, (J = a.value) == null ? void 0 : J.end];
      return !D || !m ? null : (D > m && ([D, m] = [m, D]), { von: D, bis: m });
    }), y = _(() => !!w.value && w.value.von.getTime() !== w.value.bis.getTime()), K = _(() => {
      if (!w.value)
        return "";
      const D = (M) => M.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" }), m = Math.round((w.value.bis - w.value.von) / 864e5);
      return `${D(w.value.von)} bis ${D(w.value.bis)}, ${m} ${m === 1 ? "Nacht" : "Nächte"}`;
    }), F = async (D, m) => {
      var z;
      const M = ((z = i.value[D.id]) == null ? void 0 : z.relevantStationId) || D.articleLocation, J = await fetch(`${Kr}/api/V1/articles/${D.id}/${M}/available?booking-request=true&from=${ir(m.von)}&to=${ir(m.bis)}`);
      if (J.ok)
        return { frei: (await J.text()).trim() === "true", hinweis: "" };
      if (J.status >= 500)
        throw new Error(`HTTP ${J.status}`);
      const Q = await J.json().catch(() => ({})), T = String(Q.error || "");
      if (T === "UnavailableArticleException" || T === "UnbookableArticleException")
        return { frei: !1, hinweis: "" };
      if (T === "MinLeadDaysException") {
        const G = String(Q.message || "").match(/earliest pickup is (\d{4})-(\d{2})-(\d{2})/);
        return { frei: !0, hinweis: G ? `Abholung frühestens am ${G[3]}.${G[2]}.${G[1]} möglich.` : "So kurzfristig ist keine Abholung möglich." };
      }
      return T === "WrongPickupReturnDatesException" ? { frei: !0, hinweis: "An diesem Abhol- oder Rückgabetag ist keine Übergabe möglich." } : { frei: !0, hinweis: "In diesem Zeitraum nicht anfragbar, bitte andere Tage wählen." };
    }, $ = async (D, m, M, J) => {
      try {
        const Q = await fetch(qf(m, M.relevantStationId, J.von, J.bis)), T = Q.ok ? await Q.json() : null;
        if (D !== f)
          return;
        l.value = { ...l.value, [m]: si(M, T, Sn(M, J.von, J.bis)) };
      } catch {
        D === f && (l.value = { ...l.value, [m]: si(M, null, Sn(M, J.von, J.bis)) });
      }
    };
    Be(() => {
      var D, m, M, J;
      return [(m = (D = w.value) == null ? void 0 : D.von) == null ? void 0 : m.getTime(), (J = (M = w.value) == null ? void 0 : M.bis) == null ? void 0 : J.getTime()];
    }, async () => {
      const D = ++f;
      if (l.value = {}, s.value = [], !y.value) {
        u.value = "leer";
        return;
      }
      if (u.value = "laedt", await new Promise((M) => setTimeout(M, 300)), D !== f)
        return;
      const m = w.value;
      try {
        if (!await x())
          throw new Error("Fahrzeuge der Station nicht geladen");
        if (D !== f)
          return;
        const M = await fetch(d(m.von, m.bis));
        if (!M.ok)
          throw new Error(`HTTP ${M.status}`);
        const J = h((await M.json()).content || []), Q = await Promise.all(J.map(async (T) => {
          try {
            return { a: T, pruefung: await F(T, m) };
          } catch {
            return { a: T, pruefung: { frei: !0, hinweis: "Konnte gerade nicht geprüft werden, bitte gleich noch einmal versuchen." }, fehler: !0 };
          }
        }));
        if (D !== f)
          return;
        if (Q.length && Q.every((T) => T.fehler))
          throw new Error("Pruefung fuer alle Fahrzeuge fehlgeschlagen");
        s.value = Q, u.value = "ok", Q.filter((T) => T.pruefung.frei && !T.pruefung.hinweis).forEach(({ a: T }) => {
          const z = i.value[T.id];
          z && Sn(z, m.von, m.bis).isValid && $(D, T.id, z, m);
        });
      } catch (M) {
        console.error("Suche fehlgeschlagen:", M), D === f && (u.value = "fehler");
      }
    });
    const A = (D) => [
      D.maxBeds ? `${D.maxBeds} Schlafplätze` : null,
      D.lengthCm ? `${(D.lengthCm / 100).toLocaleString("de-DE", { minimumFractionDigits: 2 })} m` : null,
      D.transmission === "automatic" ? "Automatik" : D.transmission ? "Schaltung" : null
    ].filter(Boolean).join(" · "), X = (D, m) => {
      if (!D)
        return "Details konnten nicht geladen werden.";
      const M = Sn(D, m.von, m.bis);
      if (!M.isValid)
        return `Mindestmietdauer in diesem Zeitraum: ${M.minDays} Nächte`;
      const J = Zf(D).iso;
      return J.includes(m.von.getDay()) || J.includes(m.bis.getDay()) ? "An diesem Abhol- oder Rückgabetag ist der Standort geschlossen." : "";
    }, U = _(() => w.value ? s.value.filter((D) => D.pruefung.frei).map(({ a: D, pruefung: m }) => {
      const M = i.value[D.id];
      return {
        id: D.id,
        titel: D.title || D.vehicleName,
        eckdaten: A(D),
        bild: `${Kr}/api/V1/articles/${D.id}/thumbnail`,
        onlineBookable: !!(M != null && M.onlineBookable),
        standort: (M == null ? void 0 : M.relevantStationId) || D.articleLocation,
        hinweis: X(M, w.value) || m.hinweis,
        preis: l.value[D.id] || null
      };
    }) : []), Y = _(() => {
      const D = new Set(U.value.map((m) => m.id));
      return o.value.filter((m) => !D.has(m.id)).map((m) => m.title || m.vehicleName);
    }), re = (D) => [
      { name: "Miete", preis: D.miete },
      ...D.zuschlaege,
      ...D.service > 0 ? [{ name: "Servicepauschale", preis: D.service }] : [],
      ...D.pflicht
    ].map((m) => `${m.name} ${vl(m.preis)}`).join(" · "), te = (D, m) => {
      D.hinweis || !w.value || window.open(ci(D.id, D.standort, ir(w.value.von), ir(w.value.bis), m), "_blank");
    };
    return pr(x), { masks: t, heute: r, startSeite: n, range: a, flotte: o, status: u, zeitraumGewaehlt: y, zeitraumText: K, treffer: U, belegt: Y, oeffne: te, euro: vl, preisZeilen: re };
  }
}, pO = { class: "cf-karte" }, hO = /* @__PURE__ */ H("h3", { class: "cf-titel" }, "Freie Wohnmobile finden", -1), gO = {
  key: 0,
  class: "cf-hinweis"
}, mO = {
  key: 1,
  class: "cf-hinweis"
}, bO = {
  key: 2,
  class: "cf-fehler"
}, yO = { class: "cf-ergebnis" }, wO = /* @__PURE__ */ H("br", null, null, -1), xO = { class: "cf-neben" }, kO = {
  key: 0,
  class: "cf-hinweis"
}, _O = { class: "cf-liste" }, DO = ["src", "alt"], AO = { class: "cf-treffer-text" }, CO = { class: "cf-name" }, MO = { class: "cf-neben" }, $O = {
  key: 0,
  class: "cf-fehler cf-links"
}, OO = {
  key: 0,
  class: "cf-neben"
}, IO = {
  key: 1,
  class: "cf-preis"
}, SO = /* @__PURE__ */ H("span", { class: "cf-preis-zusatz" }, "Gesamtpreis", -1), TO = { class: "cf-neben cf-preis-zusatz" }, PO = { class: "cf-knoepfe" }, EO = ["onClick"], YO = ["onClick"], NO = {
  key: 1,
  class: "cf-neben cf-links"
}, LO = {
  key: 2,
  class: "cf-klein"
}, RO = /* @__PURE__ */ H("a", {
  href: "https://www.camperfuchs.de/wohnmobil-mieten",
  target: "_blank",
  rel: "noopener",
  class: "cf-marke"
}, [
  /* @__PURE__ */ H("span", null, "powered by"),
  /* @__PURE__ */ H("img", {
    src: Jf,
    alt: "Camperfuchs"
  })
], -1);
function FO(e, t, r, n, a, o) {
  const i = Dt("v-calendar");
  return R(), V("div", pO, [
    hO,
    le(i, {
      class: "w-full",
      modelValue: n.range,
      "onUpdate:modelValue": t[0] || (t[0] = (s) => n.range = s),
      modelModifiers: { range: !0 },
      "min-date": n.heute,
      "initial-page": n.startSeite,
      columns: 1,
      expanded: "",
      borderless: "",
      locale: "de",
      masks: n.masks
    }, null, 8, ["modelValue", "min-date", "initial-page", "masks"]),
    n.zeitraumGewaehlt ? n.status === "laedt" ? (R(), V("p", mO, "Freie Fahrzeuge werden gesucht …")) : n.status === "fehler" ? (R(), V("p", bO, "Die Suche hat gerade nicht geklappt. Bitte gleich noch einmal versuchen.")) : n.status === "ok" ? (R(), V(me, { key: 3 }, [
      H("p", yO, [
        Kt(ge(n.treffer.length) + " von " + ge(n.flotte.length) + " Wohnmobilen frei", 1),
        wO,
        H("span", xO, ge(n.zeitraumText), 1)
      ]),
      n.treffer.length === 0 ? (R(), V("p", kO, "In diesem Zeitraum ist leider kein Wohnmobil frei. Bitte einen anderen Zeitraum wählen.")) : Ce("", !0),
      H("ul", _O, [
        (R(!0), V(me, null, nt(n.treffer, (s) => (R(), V("li", {
          key: s.id,
          class: "cf-treffer"
        }, [
          H("img", {
            src: s.bild,
            alt: s.titel,
            loading: "lazy",
            class: "cf-bild"
          }, null, 8, DO),
          H("div", AO, [
            H("span", CO, ge(s.titel), 1),
            H("span", MO, ge(s.eckdaten), 1),
            s.hinweis ? (R(), V("span", $O, ge(s.hinweis), 1)) : (R(), V(me, { key: 1 }, [
              s.preis ? (R(), V("span", IO, [
                Kt(ge(n.euro(s.preis.gesamt)) + " ", 1),
                SO,
                H("span", TO, ge(n.preisZeilen(s.preis)), 1)
              ])) : (R(), V("span", OO, "Preis wird berechnet …")),
              H("div", PO, [
                s.onlineBookable ? (R(), V("button", {
                  key: 0,
                  onClick: (c) => n.oeffne(s, !1),
                  class: "cf-knopf"
                }, "Zur Buchung", 8, EO)) : Ce("", !0),
                H("button", {
                  onClick: (c) => n.oeffne(s, !0),
                  class: _e(s.onlineBookable ? "cf-knopf cf-knopf-umriss" : "cf-knopf")
                }, "Unverbindlich anfragen", 10, YO)
              ])
            ], 64))
          ])
        ]))), 128))
      ]),
      n.belegt.length ? (R(), V("p", NO, "Nicht frei in diesem Zeitraum: " + ge(n.belegt.join(", ")), 1)) : Ce("", !0),
      n.treffer.some((s) => !s.hinweis) ? (R(), V("p", LO, "Anfragen ist kostenlos und unverbindlich, noch keine Buchung")) : Ce("", !0)
    ], 64)) : Ce("", !0) : (R(), V("p", gO, "Abholtag und Rückgabetag im Kalender anklicken.")),
    RO
  ]);
}
const BO = /* @__PURE__ */ Xf(vO, [["render", FO], ["styles", [dO]]]), jO = /* @__PURE__ */ hu(fO);
customElements.define("booking-calendar", jO);
customElements.define("fleet-search", /* @__PURE__ */ hu(BO));
