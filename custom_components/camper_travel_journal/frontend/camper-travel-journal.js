const ci = globalThis, $n = ci.ShadowRoot && (ci.ShadyCSS === void 0 || ci.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, kn = /* @__PURE__ */ Symbol(), Ws = /* @__PURE__ */ new WeakMap();
let br = class {
  constructor(e, s, a) {
    if (this._$cssResult$ = !0, a !== kn) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = s;
  }
  get styleSheet() {
    let e = this.o;
    const s = this.t;
    if ($n && e === void 0) {
      const a = s !== void 0 && s.length === 1;
      a && (e = Ws.get(s)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), a && Ws.set(s, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const xr = (h) => new br(typeof h == "string" ? h : h + "", void 0, kn), ht = (h, ...e) => {
  const s = h.length === 1 ? h[0] : e.reduce((a, o, c) => a + ((p) => {
    if (p._$cssResult$ === !0) return p.cssText;
    if (typeof p == "number") return p;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + p + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(o) + h[c + 1], h[0]);
  return new br(s, h, kn);
}, go = (h, e) => {
  if ($n) h.adoptedStyleSheets = e.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  else for (const s of e) {
    const a = document.createElement("style"), o = ci.litNonce;
    o !== void 0 && a.setAttribute("nonce", o), a.textContent = s.cssText, h.appendChild(a);
  }
}, js = $n ? (h) => h : (h) => h instanceof CSSStyleSheet ? ((e) => {
  let s = "";
  for (const a of e.cssRules) s += a.cssText;
  return xr(s);
})(h) : h;
const { is: vo, defineProperty: _o, getOwnPropertyDescriptor: yo, getOwnPropertyNames: bo, getOwnPropertySymbols: xo, getPrototypeOf: wo } = Object, yi = globalThis, Hs = yi.trustedTypes, $o = Hs ? Hs.emptyScript : "", ko = yi.reactiveElementPolyfillSupport, ze = (h, e) => h, _n = { toAttribute(h, e) {
  switch (e) {
    case Boolean:
      h = h ? $o : null;
      break;
    case Object:
    case Array:
      h = h == null ? h : JSON.stringify(h);
  }
  return h;
}, fromAttribute(h, e) {
  let s = h;
  switch (e) {
    case Boolean:
      s = h !== null;
      break;
    case Number:
      s = h === null ? null : Number(h);
      break;
    case Object:
    case Array:
      try {
        s = JSON.parse(h);
      } catch {
        s = null;
      }
  }
  return s;
} }, wr = (h, e) => !vo(h, e), Gs = { attribute: !0, type: String, converter: _n, reflect: !1, useDefault: !1, hasChanged: wr };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), yi.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let he = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, s = Gs) {
    if (s.state && (s.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((s = Object.create(s)).wrapped = !0), this.elementProperties.set(e, s), !s.noAccessor) {
      const a = /* @__PURE__ */ Symbol(), o = this.getPropertyDescriptor(e, a, s);
      o !== void 0 && _o(this.prototype, e, o);
    }
  }
  static getPropertyDescriptor(e, s, a) {
    const { get: o, set: c } = yo(this.prototype, e) ?? { get() {
      return this[s];
    }, set(p) {
      this[s] = p;
    } };
    return { get: o, set(p) {
      const g = o?.call(this);
      c?.call(this, p), this.requestUpdate(e, g, a);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Gs;
  }
  static _$Ei() {
    if (this.hasOwnProperty(ze("elementProperties"))) return;
    const e = wo(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(ze("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(ze("properties"))) {
      const s = this.properties, a = [...bo(s), ...xo(s)];
      for (const o of a) this.createProperty(o, s[o]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const s = litPropertyMetadata.get(e);
      if (s !== void 0) for (const [a, o] of s) this.elementProperties.set(a, o);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [s, a] of this.elementProperties) {
      const o = this._$Eu(s, a);
      o !== void 0 && this._$Eh.set(o, s);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const s = [];
    if (Array.isArray(e)) {
      const a = new Set(e.flat(1 / 0).reverse());
      for (const o of a) s.unshift(js(o));
    } else e !== void 0 && s.push(js(e));
    return s;
  }
  static _$Eu(e, s) {
    const a = s.attribute;
    return a === !1 ? void 0 : typeof a == "string" ? a : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
  }
  addController(e) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
  }
  removeController(e) {
    this._$EO?.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), s = this.constructor.elementProperties;
    for (const a of s.keys()) this.hasOwnProperty(a) && (e.set(a, this[a]), delete this[a]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return go(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, s, a) {
    this._$AK(e, a);
  }
  _$ET(e, s) {
    const a = this.constructor.elementProperties.get(e), o = this.constructor._$Eu(e, a);
    if (o !== void 0 && a.reflect === !0) {
      const c = (a.converter?.toAttribute !== void 0 ? a.converter : _n).toAttribute(s, a.type);
      this._$Em = e, c == null ? this.removeAttribute(o) : this.setAttribute(o, c), this._$Em = null;
    }
  }
  _$AK(e, s) {
    const a = this.constructor, o = a._$Eh.get(e);
    if (o !== void 0 && this._$Em !== o) {
      const c = a.getPropertyOptions(o), p = typeof c.converter == "function" ? { fromAttribute: c.converter } : c.converter?.fromAttribute !== void 0 ? c.converter : _n;
      this._$Em = o;
      const g = p.fromAttribute(s, c.type);
      this[o] = g ?? this._$Ej?.get(o) ?? g, this._$Em = null;
    }
  }
  requestUpdate(e, s, a, o = !1, c) {
    if (e !== void 0) {
      const p = this.constructor;
      if (o === !1 && (c = this[e]), a ??= p.getPropertyOptions(e), !((a.hasChanged ?? wr)(c, s) || a.useDefault && a.reflect && c === this._$Ej?.get(e) && !this.hasAttribute(p._$Eu(e, a)))) return;
      this.C(e, s, a);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, s, { useDefault: a, reflect: o, wrapped: c }, p) {
    a && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, p ?? s ?? this[e]), c !== !0 || p !== void 0) || (this._$AL.has(e) || (this.hasUpdated || a || (s = void 0), this._$AL.set(e, s)), o === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (s) {
      Promise.reject(s);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [o, c] of this._$Ep) this[o] = c;
        this._$Ep = void 0;
      }
      const a = this.constructor.elementProperties;
      if (a.size > 0) for (const [o, c] of a) {
        const { wrapped: p } = c, g = this[o];
        p !== !0 || this._$AL.has(o) || g === void 0 || this.C(o, void 0, c, g);
      }
    }
    let e = !1;
    const s = this._$AL;
    try {
      e = this.shouldUpdate(s), e ? (this.willUpdate(s), this._$EO?.forEach((a) => a.hostUpdate?.()), this.update(s)) : this._$EM();
    } catch (a) {
      throw e = !1, this._$EM(), a;
    }
    e && this._$AE(s);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    this._$EO?.forEach((s) => s.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq &&= this._$Eq.forEach((s) => this._$ET(s, this[s])), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
he.elementStyles = [], he.shadowRootOptions = { mode: "open" }, he[ze("elementProperties")] = /* @__PURE__ */ new Map(), he[ze("finalized")] = /* @__PURE__ */ new Map(), ko?.({ ReactiveElement: he }), (yi.reactiveElementVersions ??= []).push("2.1.2");
const Tn = globalThis, Vs = (h) => h, gi = Tn.trustedTypes, Ks = gi ? gi.createPolicy("lit-html", { createHTML: (h) => h }) : void 0, $r = "$lit$", Bt = `lit$${Math.random().toFixed(9).slice(2)}$`, kr = "?" + Bt, To = `<${kr}>`, Xt = document, Ne = () => Xt.createComment(""), Be = (h) => h === null || typeof h != "object" && typeof h != "function", En = Array.isArray, Eo = (h) => En(h) || typeof h?.[Symbol.iterator] == "function", on = `[ \t
\f\r]`, Ie = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Ys = /-->/g, Js = />/g, Vt = RegExp(`>|${on}(?:([^\\s"'>=/]+)(${on}*=${on}*(?:[^ \t
\f\r"'\`<>=]|("|')|))|$)`, "g"), Xs = /'/g, Qs = /"/g, Tr = /^(?:script|style|textarea|title)$/i, So = (h) => (e, ...s) => ({ _$litType$: h, strings: e, values: s }), f = So(1), _t = /* @__PURE__ */ Symbol.for("lit-noChange"), C = /* @__PURE__ */ Symbol.for("lit-nothing"), tr = /* @__PURE__ */ new WeakMap(), Jt = Xt.createTreeWalker(Xt, 129);
function Er(h, e) {
  if (!En(h) || !h.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ks !== void 0 ? Ks.createHTML(e) : e;
}
const Po = (h, e) => {
  const s = h.length - 1, a = [];
  let o, c = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", p = Ie;
  for (let g = 0; g < s; g++) {
    const u = h[g];
    let _, T, b = -1, S = 0;
    for (; S < u.length && (p.lastIndex = S, T = p.exec(u), T !== null); ) S = p.lastIndex, p === Ie ? T[1] === "!--" ? p = Ys : T[1] !== void 0 ? p = Js : T[2] !== void 0 ? (Tr.test(T[2]) && (o = RegExp("</" + T[2], "g")), p = Vt) : T[3] !== void 0 && (p = Vt) : p === Vt ? T[0] === ">" ? (p = o ?? Ie, b = -1) : T[1] === void 0 ? b = -2 : (b = p.lastIndex - T[2].length, _ = T[1], p = T[3] === void 0 ? Vt : T[3] === '"' ? Qs : Xs) : p === Qs || p === Xs ? p = Vt : p === Ys || p === Js ? p = Ie : (p = Vt, o = void 0);
    const P = p === Vt && h[g + 1].startsWith("/>") ? " " : "";
    c += p === Ie ? u + To : b >= 0 ? (a.push(_), u.slice(0, b) + $r + u.slice(b) + Bt + P) : u + Bt + (b === -2 ? g : P);
  }
  return [Er(h, c + (h[s] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), a];
};
class Fe {
  constructor({ strings: e, _$litType$: s }, a) {
    let o;
    this.parts = [];
    let c = 0, p = 0;
    const g = e.length - 1, u = this.parts, [_, T] = Po(e, s);
    if (this.el = Fe.createElement(_, a), Jt.currentNode = this.el.content, s === 2 || s === 3) {
      const b = this.el.content.firstChild;
      b.replaceWith(...b.childNodes);
    }
    for (; (o = Jt.nextNode()) !== null && u.length < g; ) {
      if (o.nodeType === 1) {
        if (o.hasAttributes()) for (const b of o.getAttributeNames()) if (b.endsWith($r)) {
          const S = T[p++], P = o.getAttribute(b).split(Bt), A = /([.?@])?(.*)/.exec(S);
          u.push({ type: 1, index: c, name: A[2], strings: P, ctor: A[1] === "." ? Ao : A[1] === "?" ? Io : A[1] === "@" ? Co : bi }), o.removeAttribute(b);
        } else b.startsWith(Bt) && (u.push({ type: 6, index: c }), o.removeAttribute(b));
        if (Tr.test(o.tagName)) {
          const b = o.textContent.split(Bt), S = b.length - 1;
          if (S > 0) {
            o.textContent = gi ? gi.emptyScript : "";
            for (let P = 0; P < S; P++) o.append(b[P], Ne()), Jt.nextNode(), u.push({ type: 2, index: ++c });
            o.append(b[S], Ne());
          }
        }
      } else if (o.nodeType === 8) if (o.data === kr) u.push({ type: 2, index: c });
      else {
        let b = -1;
        for (; (b = o.data.indexOf(Bt, b + 1)) !== -1; ) u.push({ type: 7, index: c }), b += Bt.length - 1;
      }
      c++;
    }
  }
  static createElement(e, s) {
    const a = Xt.createElement("template");
    return a.innerHTML = e, a;
  }
}
function fe(h, e, s = h, a) {
  if (e === _t) return e;
  let o = a !== void 0 ? s._$Co?.[a] : s._$Cl;
  const c = Be(e) ? void 0 : e._$litDirective$;
  return o?.constructor !== c && (o?._$AO?.(!1), c === void 0 ? o = void 0 : (o = new c(h), o._$AT(h, s, a)), a !== void 0 ? (s._$Co ??= [])[a] = o : s._$Cl = o), o !== void 0 && (e = fe(h, o._$AS(h, e.values), o, a)), e;
}
class Do {
  constructor(e, s) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = s;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: s }, parts: a } = this._$AD, o = (e?.creationScope ?? Xt).importNode(s, !0);
    Jt.currentNode = o;
    let c = Jt.nextNode(), p = 0, g = 0, u = a[0];
    for (; u !== void 0; ) {
      if (p === u.index) {
        let _;
        u.type === 2 ? _ = new me(c, c.nextSibling, this, e) : u.type === 1 ? _ = new u.ctor(c, u.name, u.strings, this, e) : u.type === 6 && (_ = new Lo(c, this, e)), this._$AV.push(_), u = a[++g];
      }
      p !== u?.index && (c = Jt.nextNode(), p++);
    }
    return Jt.currentNode = Xt, o;
  }
  p(e) {
    let s = 0;
    for (const a of this._$AV) a !== void 0 && (a.strings !== void 0 ? (a._$AI(e, a, s), s += a.strings.length - 2) : a._$AI(e[s])), s++;
  }
}
class me {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, s, a, o) {
    this.type = 2, this._$AH = C, this._$AN = void 0, this._$AA = e, this._$AB = s, this._$AM = a, this.options = o, this._$Cv = o?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const s = this._$AM;
    return s !== void 0 && e?.nodeType === 11 && (e = s.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, s = this) {
    e = fe(this, e, s), Be(e) ? e === C || e == null || e === "" ? (this._$AH !== C && this._$AR(), this._$AH = C) : e !== this._$AH && e !== _t && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Eo(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== C && Be(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Xt.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: s, _$litType$: a } = e, o = typeof a == "number" ? this._$AC(e) : (a.el === void 0 && (a.el = Fe.createElement(Er(a.h, a.h[0]), this.options)), a);
    if (this._$AH?._$AD === o) this._$AH.p(s);
    else {
      const c = new Do(o, this), p = c.u(this.options);
      c.p(s), this.T(p), this._$AH = c;
    }
  }
  _$AC(e) {
    let s = tr.get(e.strings);
    return s === void 0 && tr.set(e.strings, s = new Fe(e)), s;
  }
  k(e) {
    En(this._$AH) || (this._$AH = [], this._$AR());
    const s = this._$AH;
    let a, o = 0;
    for (const c of e) o === s.length ? s.push(a = new me(this.O(Ne()), this.O(Ne()), this, this.options)) : a = s[o], a._$AI(c), o++;
    o < s.length && (this._$AR(a && a._$AB.nextSibling, o), s.length = o);
  }
  _$AR(e = this._$AA.nextSibling, s) {
    for (this._$AP?.(!1, !0, s); e !== this._$AB; ) {
      const a = Vs(e).nextSibling;
      Vs(e).remove(), e = a;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class bi {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, s, a, o, c) {
    this.type = 1, this._$AH = C, this._$AN = void 0, this.element = e, this.name = s, this._$AM = o, this.options = c, a.length > 2 || a[0] !== "" || a[1] !== "" ? (this._$AH = Array(a.length - 1).fill(new String()), this.strings = a) : this._$AH = C;
  }
  _$AI(e, s = this, a, o) {
    const c = this.strings;
    let p = !1;
    if (c === void 0) e = fe(this, e, s, 0), p = !Be(e) || e !== this._$AH && e !== _t, p && (this._$AH = e);
    else {
      const g = e;
      let u, _;
      for (e = c[0], u = 0; u < c.length - 1; u++) _ = fe(this, g[a + u], s, u), _ === _t && (_ = this._$AH[u]), p ||= !Be(_) || _ !== this._$AH[u], _ === C ? e = C : e !== C && (e += (_ ?? "") + c[u + 1]), this._$AH[u] = _;
    }
    p && !o && this.j(e);
  }
  j(e) {
    e === C ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Ao extends bi {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === C ? void 0 : e;
  }
}
let Io = class extends bi {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== C);
  }
};
class Co extends bi {
  constructor(e, s, a, o, c) {
    super(e, s, a, o, c), this.type = 5;
  }
  _$AI(e, s = this) {
    if ((e = fe(this, e, s, 0) ?? C) === _t) return;
    const a = this._$AH, o = e === C && a !== C || e.capture !== a.capture || e.once !== a.once || e.passive !== a.passive, c = e !== C && (a === C || o);
    o && this.element.removeEventListener(this.name, this, a), c && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Lo {
  constructor(e, s, a) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = s, this.options = a;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    fe(this, e);
  }
}
const Mo = { I: me }, zo = Tn.litHtmlPolyfillSupport;
zo?.(Fe, me), (Tn.litHtmlVersions ??= []).push("3.3.3");
const Oo = (h, e, s) => {
  const a = s?.renderBefore ?? e;
  let o = a._$litPart$;
  if (o === void 0) {
    const c = s?.renderBefore ?? null;
    a._$litPart$ = o = new me(e.insertBefore(Ne(), c), c, void 0, s ?? {});
  }
  return o._$AI(h), o;
};
const Sn = globalThis;
let Ft = class extends he {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const s = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Oo(s, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return _t;
  }
};
Ft._$litElement$ = !0, Ft.finalized = !0, Sn.litElementHydrateSupport?.({ LitElement: Ft });
const Ro = Sn.litElementPolyfillSupport;
Ro?.({ LitElement: Ft });
(Sn.litElementVersions ??= []).push("4.2.2");
const Yt = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, Sr = (h) => (...e) => ({ _$litDirective$: h, values: e });
let Pr = class {
  constructor(e) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(e, s, a) {
    this._$Ct = e, this._$AM = s, this._$Ci = a;
  }
  _$AS(e, s) {
    return this.update(e, s);
  }
  update(e, s) {
    return this.render(...s);
  }
};
const { I: No } = Mo, er = (h) => h, Bo = (h) => h.strings === void 0, ir = () => document.createComment(""), Ce = (h, e, s) => {
  const a = h._$AA.parentNode, o = e === void 0 ? h._$AB : e._$AA;
  if (s === void 0) {
    const c = a.insertBefore(ir(), o), p = a.insertBefore(ir(), o);
    s = new No(c, p, h, h.options);
  } else {
    const c = s._$AB.nextSibling, p = s._$AM, g = p !== h;
    if (g) {
      let u;
      s._$AQ?.(h), s._$AM = h, s._$AP !== void 0 && (u = h._$AU) !== p._$AU && s._$AP(u);
    }
    if (c !== o || g) {
      let u = s._$AA;
      for (; u !== c; ) {
        const _ = er(u).nextSibling;
        er(a).insertBefore(u, o), u = _;
      }
    }
  }
  return s;
}, Kt = (h, e, s = h) => (h._$AI(e, s), h), Fo = {}, Dr = (h, e = Fo) => h._$AH = e, Zo = (h) => h._$AH, ln = (h) => {
  h._$AR(), h._$AA.remove();
};
const nr = (h, e, s) => {
  const a = /* @__PURE__ */ new Map();
  for (let o = e; o <= s; o++) a.set(h[o], o);
  return a;
}, ui = Sr(class extends Pr {
  constructor(h) {
    if (super(h), h.type !== Yt.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(h, e, s) {
    let a;
    s === void 0 ? s = e : e !== void 0 && (a = e);
    const o = [], c = [];
    let p = 0;
    for (const g of h) o[p] = a ? a(g, p) : p, c[p] = s(g, p), p++;
    return { values: c, keys: o };
  }
  render(h, e, s) {
    return this.dt(h, e, s).values;
  }
  update(h, [e, s, a]) {
    const o = Zo(h), { values: c, keys: p } = this.dt(e, s, a);
    if (!Array.isArray(o)) return this.ut = p, c;
    const g = this.ut ??= [], u = [];
    let _, T, b = 0, S = o.length - 1, P = 0, A = c.length - 1;
    for (; b <= S && P <= A; ) if (o[b] === null) b++;
    else if (o[S] === null) S--;
    else if (g[b] === p[P]) u[P] = Kt(o[b], c[P]), b++, P++;
    else if (g[S] === p[A]) u[A] = Kt(o[S], c[A]), S--, A--;
    else if (g[b] === p[A]) u[A] = Kt(o[b], c[A]), Ce(h, u[A + 1], o[b]), b++, A--;
    else if (g[S] === p[P]) u[P] = Kt(o[S], c[P]), Ce(h, o[b], o[S]), S--, P++;
    else if (_ === void 0 && (_ = nr(p, P, A), T = nr(g, b, S)), _.has(g[b])) if (_.has(g[S])) {
      const w = T.get(p[P]), $ = w !== void 0 ? o[w] : null;
      if ($ === null) {
        const N = Ce(h, o[b]);
        Kt(N, c[P]), u[P] = N;
      } else u[P] = Kt($, c[P]), Ce(h, o[b], $), o[w] = null;
      P++;
    } else ln(o[S]), S--;
    else ln(o[b]), b++;
    for (; P <= A; ) {
      const w = Ce(h, u[A + 1]);
      Kt(w, c[P]), u[P++] = w;
    }
    for (; b <= S; ) {
      const w = o[b++];
      w !== null && ln(w);
    }
    return this.ut = p, Dr(h, u), _t;
  }
}), Ar = ["camping", "fuel", "toll", "parking", "food", "activities", "water_waste", "other"], Uo = ["electricity", "fresh_water", "grey_water", "toilet_cassette", "shower"], hi = Ar, qo = {
  staySince: "Seit",
  stayOngoing: "Aufenthalt läuft",
  title: "Reisetagebuch",
  noDestination: "Kein Reiseziel",
  loading: "Reisedaten werden geladen …",
  noTrip: "Noch keine Reise angelegt.",
  summaryTrip: "Reise",
  summaryChooseTrip: "Reise auswählen",
  journalEntry: "Reise auswählen oder neu anlegen",
  journalEntryHint: "Öffne eine Reise, um ihre Fahrten, Orte, Karte und Exporte zu sehen.",
  journalSelect: "Reise auswählen",
  journalChoose: "Bitte auswählen …",
  journalOpen: "Reise öffnen",
  journalOpenTrip: "Geöffnete Reise",
  journalClose: "Reise wechseln",
  journalOverview: "Reiseübersicht",
  journalDrives: "Fahrten und Unterbrechungen",
  journalStopsHint: "Bestätigte Zwischenstopps dieser Reise.",
  journalOvernightHint: "Übernachtungsplätze und ihre Bewertungen werden im Ortsbereich verwaltet.",
  noInterruptions: "Keine Unterbrechungen zwischen Fahrten.",
  notAvailable: "Nicht verfügbar",
  unsavedTripChange: "Ungespeicherte Änderungen verwerfen?",
  migrationTitle: "WICHTIG: DIE LOVELACE-KARTEN HABEN SICH GEÄNDERT!",
  migrationText: "Ab Version 0.3.0 werden neue Dashboards mit der zentralen Karte Camper Travel Journal – Reisetagebuch eingerichtet. Diese bisherige Karte bleibt aus Kompatibilitätsgründen funktionsfähig, wird aber nicht mehr für neue Dashboards empfohlen.",
  migrationLink: "Migrationsanleitung",
  tripActions: "Reiseaktionen",
  tripReactivate: "Reise wieder aktivieren",
  tripDeleteTitle: "Reise löschen?",
  tripDeleteDrives: "Zugeordnete Fahrten bleiben erhalten.",
  tripDeleteLinkedData: "Kosten und Orte bleiben erhalten, verlieren aber ihre Reisezuordnung.",
  loadError: "Reisedaten konnten nicht geladen werden.",
  statusError: "Reisestatus konnte nicht geändert werden.",
  distance: "Strecke",
  drives: "Fahrten",
  stops: "Zwischenstopps",
  costs: "Kosten",
  start: "Reise starten",
  resume: "Reise fortsetzen",
  pause: "Pausieren",
  complete: "Reise beenden",
  manager: "Reiseverwaltung",
  newTrip: "Neue Reise",
  tripName: "Reisename",
  destination: "Reiseziel",
  create: "Anlegen",
  trips: "Reisen",
  edit: "Bearbeiten",
  remove: "Löschen",
  details: "Details",
  close: "Schließen",
  assignedDrives: "Fahrten dieser Reise",
  freeDrives: "Freie Fahrten",
  assign: "Zuordnen",
  unassign: "Zuordnung lösen",
  expenses: "Kosten",
  amount: "Betrag",
  category: "Kategorie",
  save: "Speichern",
  deleteCost: "Kosten löschen?",
  tripDeleteConfirm: "Die Reise wird gelöscht. Dieser Vorgang kann nicht rückgängig gemacht werden.",
  expenseDeleteConfirm: "Kosten löschen?",
  tripCreateError: "Reise konnte nicht gespeichert werden.",
  tripEditError: "Reise konnte nicht bearbeitet werden.",
  tripDeleteError: "Reise konnte nicht gelöscht werden.",
  expenseCreateError: "Ausgabe konnte nicht gespeichert werden.",
  expenseEditError: "Kosten konnten nicht bearbeitet werden.",
  expenseDeleteError: "Kosten konnten nicht gelöscht werden.",
  driveAssignError: "Fahrt konnte nicht zugeordnet werden.",
  savedRefreshError: "Gespeichert. Die Ansicht konnte anschließend nicht aktualisiert werden. Bitte später erneut laden.",
  categories: { camping: "Stellplatz/Campingplatz", fuel: "Kraftstoff", toll: "Maut", parking: "Parkgebühren", food: "Verpflegung", activities: "Aktivitäten", other: "Sonstiges" },
  statuses: { planned: "geplant", active: "aktiv", paused: "pausiert", completed: "Reise beendet" },
  amountInvalid: "Bitte einen gültigen Betrag mit höchstens zwei Nachkommastellen eingeben.",
  categoryInvalid: "Bitte eine gültige Kostenkategorie auswählen.",
  mixedCurrency: "Mehrere Währungen",
  cancel: "Abbrechen",
  saving: "Speichern …",
  total: "Gesamt",
  expenseDate: "Tatsächliches Ausgabendatum",
  expenseDateUnknown: "Ausgabendatum unbekannt",
  expenseTime: "Uhrzeit erfassen",
  time: "Uhrzeit",
  fuelLiters: "Getankte Liter (l)",
  fuelPrice: "Literpreis (€/l)",
  pdfExportTitle: "PDF-Reisebericht",
  pdfExportTrip: "Reise für PDF auswählen",
  pdfExport: "PDF exportieren",
  pdfExporting: "PDF wird erstellt …",
  pdfExportError: "PDF-Reisebericht konnte nicht erstellt werden.",
  editorVehicle: "Wohnmobil",
  editorChooseVehicle: "Wohnmobil auswählen",
  editorLoading: "Wohnmobile werden geladen …",
  editorNoVehicle: "Kein eingerichtetes Wohnmobil gefunden.",
  editorLoadError: "Wohnmobile konnten nicht geladen werden.",
  confirmDelete: "Nochmals zum Bestätigen klicken",
  startDate: "Beginn",
  endDate: "Ende",
  period: "Reisezeitraum",
  noDrives: "Noch keine Fahrten erfasst.",
  driveStart: "Start",
  driveEnd: "Ende",
  duration: "Dauer",
  sourceGps: "GPS-erkannt",
  sourceManual: "Manuell",
  startLocation: "Startort",
  endLocation: "Zielort",
  distanceKm: "Kilometer",
  durationMinutes: "Dauer in Minuten",
  manualDrive: "Manuelle Fahrt",
  createDrive: "Fahrt anlegen",
  driveCreateError: "Fahrt konnte nicht gespeichert werden.",
  driveEditError: "Manuelle Fahrt konnte nicht bearbeitet werden.",
  driveDeleteError: "Manuelle Fahrt konnte nicht gelöscht werden.",
  dateInvalid: "Bitte gültige Daten eingeben.",
  gpxImport: "GPX importieren",
  gpxPrivacy: "Die Datei wird lokal analysiert; erst die Bestätigung schreibt Daten.",
  gpxAnalyzeError: "GPX-Datei konnte nicht analysiert werden.",
  gpxImportError: "GPX-Import konnte nicht abgeschlossen werden.",
  gpxConfirm: "GPX-Fahrten importieren",
  gpxDuplicate: "Diese Datei wurde bereits importiert.",
  gpxSections: "Fahrtabschnitte",
  gpxPoints: "GPS-Punkte",
  gpxWarnings: "Hinweise",
  gpxVehicle: "Fahrzeug",
  gpxVehicleFixed: "durch diese Karte festgelegt",
  gpxTargetTrip: "Zielreise",
  gpxNoTrip: "Keine Reise – freie Fahrten",
  gpxSelectTrip: "Reise auswählen …",
  gpxSummary: "Zusammenfassung",
  gpxSelectedDrives: "ausgewählte Fahrten",
  gpxDistance: "Kilometer",
  gpxPeriod: "GPX-Zeitraum",
  gpxPeriodWarning: "Der GPX-Zeitraum liegt teilweise außerhalb des Reisezeitraums.",
  gpxGapBoundary: "Mögliche neue Fahrt nach längerer GPS-Lücke",
  mapTitle: "Camper Travel Journal – Karte",
  mapDriveSegments: "Fahrtabschnitte",
  mapStart: "Start",
  mapEnd: "Ende",
  mapGap: "GPS-Lücke",
  mapTruncated: "Route gekürzt",
  mapNoPoints: "Keine zugeordneten GPS-Punkte für diese Reise.",
  mapRouteImageAlt: "GPS-Routenkarte",
  mapAttribution: "© OpenStreetMap-Mitwirkende · GPS-Route, keine Straßenberechnung"
}, Wo = {
  staySince: "Since",
  stayOngoing: "Stay ongoing",
  title: "Travel journal",
  noDestination: "No destination",
  loading: "Loading travel data …",
  noTrip: "No trip created yet.",
  summaryTrip: "Trip",
  summaryChooseTrip: "Select trip",
  journalEntry: "Select or create a trip",
  journalEntryHint: "Open a trip to see its drives, places, map and exports.",
  journalSelect: "Select trip",
  journalChoose: "Choose …",
  journalOpen: "Open trip",
  journalOpenTrip: "Open trip",
  journalClose: "Switch trip",
  journalOverview: "Trip overview",
  journalDrives: "Drives and interruptions",
  journalStopsHint: "Confirmed stops belonging to this trip.",
  journalOvernightHint: "Overnight places and their ratings are managed in the places area.",
  noInterruptions: "No gaps between drives.",
  notAvailable: "Not available",
  unsavedTripChange: "Discard unsaved changes?",
  migrationTitle: "IMPORTANT: THE LOVELACE CARDS HAVE CHANGED!",
  migrationText: "From version 0.3.0, new dashboards should use the central Camper Travel Journal card. This legacy card remains functional for compatibility, but is no longer recommended for new dashboards.",
  migrationLink: "Migration guide",
  tripActions: "Trip actions",
  tripReactivate: "Reactivate trip",
  tripDeleteTitle: "Delete trip?",
  tripDeleteDrives: "Assigned drives will be kept.",
  tripDeleteLinkedData: "Costs and places will be kept but lose their trip assignment.",
  loadError: "Travel data could not be loaded.",
  statusError: "Trip status could not be changed.",
  distance: "Distance",
  drives: "Drives",
  stops: "Stops",
  costs: "Costs",
  start: "Start trip",
  resume: "Resume trip",
  pause: "Pause",
  complete: "End trip",
  manager: "Trip management",
  newTrip: "New trip",
  tripName: "Trip name",
  destination: "Destination",
  create: "Create",
  trips: "Trips",
  edit: "Edit",
  remove: "Delete",
  details: "Details",
  close: "Close",
  assignedDrives: "Drives in this trip",
  freeDrives: "Unassigned drives",
  assign: "Assign",
  unassign: "Unassign",
  expenses: "Costs",
  amount: "Amount",
  category: "Category",
  save: "Save",
  deleteCost: "Delete cost?",
  tripDeleteConfirm: "The trip will be deleted. This cannot be undone.",
  expenseDeleteConfirm: "Delete cost?",
  tripCreateError: "Trip could not be saved.",
  tripEditError: "Trip could not be edited.",
  tripDeleteError: "Trip could not be deleted.",
  expenseCreateError: "Cost could not be saved.",
  expenseEditError: "Cost could not be edited.",
  expenseDeleteError: "Cost could not be deleted.",
  driveAssignError: "Drive could not be assigned.",
  savedRefreshError: "Saved, but the view could not be refreshed. Please reload later.",
  categories: { camping: "Camping site", fuel: "Fuel", toll: "Toll", parking: "Parking fees", food: "Food", activities: "Activities", other: "Other" },
  statuses: { planned: "planned", active: "active", paused: "paused", completed: "Trip ended" },
  amountInvalid: "Enter a valid amount with no more than two decimal places.",
  categoryInvalid: "Select a valid cost category.",
  mixedCurrency: "Multiple currencies",
  cancel: "Cancel",
  saving: "Saving …",
  total: "Total",
  expenseDate: "Actual expense date",
  expenseDateUnknown: "Expense date unknown",
  expenseTime: "Record time",
  time: "Time",
  fuelLiters: "Fuel quantity (l)",
  fuelPrice: "Price per liter (€/l)",
  pdfExportTitle: "PDF travel report",
  pdfExportTrip: "Select trip for PDF",
  pdfExport: "Export PDF",
  pdfExporting: "Creating PDF …",
  pdfExportError: "The PDF travel report could not be created.",
  editorVehicle: "Camper",
  editorChooseVehicle: "Select camper",
  editorLoading: "Loading campers …",
  editorNoVehicle: "No configured camper found.",
  editorLoadError: "Configured campers could not be loaded.",
  confirmDelete: "Click again to confirm",
  startDate: "Start",
  endDate: "End",
  period: "Travel period",
  noDrives: "No drives recorded yet.",
  driveStart: "Start",
  driveEnd: "End",
  duration: "Duration",
  sourceGps: "GPS detected",
  sourceManual: "Manual",
  startLocation: "Start location",
  endLocation: "Destination",
  distanceKm: "Distance in km",
  durationMinutes: "Duration",
  manualDrive: "Manual drive",
  createDrive: "Create drive",
  driveCreateError: "Drive could not be saved.",
  driveEditError: "Manual drive could not be edited.",
  driveDeleteError: "Drive could not be deleted.",
  dateInvalid: "Enter valid dates.",
  gpxImport: "Import GPX",
  gpxPrivacy: "The file is analyzed locally; data is written only after confirmation.",
  gpxAnalyzeError: "The GPX file could not be analyzed.",
  gpxImportError: "The GPX import could not be completed.",
  gpxConfirm: "Import GPX drives",
  gpxDuplicate: "This file was already imported.",
  gpxSections: "drive sections",
  gpxPoints: "GPS points",
  gpxWarnings: "Notes",
  gpxVehicle: "Camper",
  gpxVehicleFixed: "fixed by this card",
  gpxTargetTrip: "Target trip",
  gpxNoTrip: "No trip – unassigned drives",
  gpxSelectTrip: "Select trip …",
  gpxSummary: "Summary",
  gpxSelectedDrives: "selected drives",
  gpxDistance: "kilometers",
  gpxPeriod: "GPX period",
  gpxPeriodWarning: "The GPX period is partly outside the trip period.",
  gpxGapBoundary: "Possible new drive after a long GPS gap",
  mapTitle: "Camper Travel Journal – Map",
  mapDriveSegments: "Drive segments",
  mapStart: "Start",
  mapEnd: "End",
  mapGap: "GPS gap",
  mapTruncated: "Route truncated",
  mapNoPoints: "No associated GPS points for this trip.",
  mapRouteImageAlt: "GPS route map",
  mapAttribution: "© OpenStreetMap contributors · GPS track, no road routing"
}, sr = {
  de: {
    editorModules: "Journal-Module",
    editorModulesHint: "Sichtbare Bereiche auswählen und ihre Reihenfolge festlegen.",
    moduleMoveUp: "Nach oben",
    moduleMoveDown: "Nach unten",
    modulePosition: "Position",
    moduleOf: "von",
    modulePlanned: "geplant",
    modulePlannedHint: "Dieses Modul ist für eine spätere Version vorgemerkt. In dieser Beta werden keine Tankdaten und keine Providerabfragen verwendet.",
    module_overview: "Reiseübersicht",
    module_drives: "Fahrten",
    module_stays: "Orte & Aufenthalte",
    module_expenses: "Kosten",
    module_map: "Reisekarte",
    module_gpx: "GPX",
    module_pdf: "PDF-Export",
    module_tankbook: "Tankbuch",
    categories: { camping: "Stellplatz/Campingplatz", fuel: "Kraftstoff", toll: "Maut", parking: "Parkgebühren", food: "Verpflegung", activities: "Aktivitäten", water_waste: "Ver- & Entsorgung", other: "Sonstiges" },
    services: "Leistungen (optional)",
    mapNoValidPoints: "Für diese Reise sind keine gültigen GPS-Punkte verfügbar.",
    mapNoRouteWithPlaces: "Keine gültige GPS-Route verfügbar; gespeicherte Orte werden angezeigt.",
    mapTitle: "Reisekarte",
    mapVehicle: "Fahrzeug",
    mapTrip: "Reise",
    mapTotalDistance: "Kilometer",
    mapSelectedDrives: "Fahrtabschnitte",
    mapTripPeriod: "Reisezeitraum",
    mapPlaces: "Orte anzeigen",
    mapExpandSegments: "Fahrtabschnitte aufklappen",
    overnights: "Übernachtungen",
    overnightPlaces: "Übernachtungsplätze",
    gpsSuggestions: "GPS-Stoppvorschläge",
    generateSuggestions: "Vorschläge aktualisieren",
    accept: "Übernehmen",
    dismiss: "Verwerfen",
    noSuggestions: "Keine offenen Vorschläge.",
    places: "Orte und Zwischenstopps",
    placesAndStays: "Orte & Aufenthalte",
    unassignedInterruptions: "Nicht zugeordnete Fahrtunterbrechungen",
    noPlaces: "Keine Orte gespeichert.",
    placeName: "Name",
    placeCategory: "Kategorie",
    placeArrived: "Ankunft",
    placeDeparted: "Abfahrt",
    placeAddress: "Adresse",
    placeWebsite: "Webseite (optional)",
    placeWebsiteOpen: "Webseite öffnen",
    placeDescription: "Beschreibung und Notizen",
    placeOther: "Sonstiger Ort",
    placeRestaurant: "Restaurant",
    placeFuel: "Tankpause",
    placeAttraction: "Sehenswürdigkeit",
    placeFerry: "Fähre",
    placeCampsite: "Campingplatz",
    placeRvSite: "Wohnmobilstellplatz",
    placeWildCamp: "Freistehplatz",
    ratingAdd: "Bewerten",
    ratingEdit: "Bewertung bearbeiten",
    ratingOverall: "Gesamtbewertung",
    ratingAccess: "Anfahrt",
    ratingSpace: "Platzgröße",
    ratingFacilities: "Ausstattung",
    ratingSurroundings: "Umgebung",
    ratingComment: "Kommentar",
    placeSaveError: "Ort konnte nicht gespeichert werden.",
    placeDeleteError: "Ort konnte nicht gelöscht werden.",
    ratingInvalid: "Bewertung muss zwischen 1 und 5 liegen.",
    ratingSaveError: "Bewertung konnte nicht gespeichert werden.",
    mapCollapseSegments: "Fahrtabschnitte zuklappen",
    mapSelectAll: "Alle auswählen",
    mapSelectNone: "Alle abwählen",
    sourceGpx: "GPX-importiert",
    mapAddPlace: "Ort hinzufügen",
    mapCancelPlace: "Ortserfassung abbrechen",
    mapPlaceHint: "Kartenpunkt auswählen; erst nach ausdrücklichem Speichern wird ein Ort angelegt.",
    interruption: "Unterbrechung zwischen Fahrten",
    interruptionUnconfirmed: "Nicht als Aufenthalt nachgewiesen",
    recordInterruption: "Als Aufenthalt erfassen",
    suggestedPosition: "Vorgeschlagene Position",
    expenseNote: "Bemerkung (optional)",
    expenseNoteHint: "Bis zu 2.000 Zeichen, Zeilenumbrüche sind möglich."
  },
  en: {
    editorModules: "Journal modules",
    editorModulesHint: "Choose visible sections and arrange their order.",
    moduleMoveUp: "Move up",
    moduleMoveDown: "Move down",
    modulePosition: "Position",
    moduleOf: "of",
    modulePlanned: "planned",
    modulePlannedHint: "This module is reserved for a future release. No tank data or provider request is used in this beta.",
    module_overview: "Trip overview",
    module_drives: "Drives",
    module_stays: "Places & stays",
    module_expenses: "Costs",
    module_map: "Travel map",
    module_gpx: "GPX",
    module_pdf: "PDF export",
    module_tankbook: "Fuel log",
    categories: { camping: "Camping site", fuel: "Fuel", toll: "Toll", parking: "Parking fees", food: "Food", activities: "Activities", water_waste: "Water & waste services", other: "Other" },
    services: "Services (optional)",
    mapNoValidPoints: "No valid GPS points are available for this trip.",
    mapNoRouteWithPlaces: "No valid GPS route is available; saved places are shown.",
    mapTitle: "Travel map",
    mapVehicle: "Camper",
    mapTrip: "Trip",
    mapTotalDistance: "Kilometers",
    mapSelectedDrives: "Drive sections",
    mapTripPeriod: "Trip period",
    mapPlaces: "Show places",
    mapExpandSegments: "Expand drive sections",
    overnights: "Overnights",
    overnightPlaces: "Overnight places",
    gpsSuggestions: "GPS stop suggestions",
    generateSuggestions: "Refresh suggestions",
    accept: "Accept",
    dismiss: "Dismiss",
    noSuggestions: "No open suggestions.",
    places: "Places and stops",
    placesAndStays: "Places & stays",
    unassignedInterruptions: "Unassigned drive interruptions",
    noPlaces: "No places saved.",
    placeName: "Name",
    placeCategory: "Category",
    placeArrived: "Arrival",
    placeDeparted: "Departure",
    placeAddress: "Address",
    placeWebsite: "Website (optional)",
    placeWebsiteOpen: "Open website",
    placeDescription: "Description and notes",
    placeOther: "Other place",
    placeRestaurant: "Restaurant",
    placeFuel: "Fuel stop",
    placeAttraction: "Attraction",
    placeFerry: "Ferry",
    placeCampsite: "Campsite",
    placeRvSite: "RV site",
    placeWildCamp: "Wild camping",
    ratingAdd: "Rate",
    ratingEdit: "Edit rating",
    ratingOverall: "Overall rating",
    ratingAccess: "Access",
    ratingSpace: "Space",
    ratingFacilities: "Facilities",
    ratingSurroundings: "Surroundings",
    ratingComment: "Comment",
    placeSaveError: "Place could not be saved.",
    placeDeleteError: "Place could not be deleted.",
    ratingInvalid: "Rating must be between 1 and 5.",
    ratingSaveError: "Rating could not be saved.",
    mapCollapseSegments: "Collapse drive sections",
    mapSelectAll: "Select all",
    mapSelectNone: "Select none",
    sourceGpx: "GPX imported",
    mapAddPlace: "Add place",
    mapCancelPlace: "Cancel place capture",
    mapPlaceHint: "Select a map point; a place is created only after explicit saving.",
    interruption: "Gap between drives",
    interruptionUnconfirmed: "Not proven to be a stay",
    recordInterruption: "Record as stay",
    suggestedPosition: "Suggested position",
    expenseNote: "Note (optional)",
    expenseNoteHint: "Up to 2,000 characters; line breaks are supported."
  }
};
function k(h) {
  const e = h?.locale?.language?.toLowerCase() ?? "de";
  return { ...e.startsWith("de") ? qo : Wo, ...e.startsWith("de") ? sr.de : sr.en };
}
function rr(h) {
  return (h?.locale?.language ?? "").toLowerCase().startsWith("en") ? {
    dateTime: "Date and time",
    fuel: "Fuel",
    liters: "Liters",
    fill: "Fill level",
    full: "Full refill",
    partial: "Partial refill",
    unknown: "Unknown",
    other: "Other",
    odometer: "Odometer",
    price: "Price per liter",
    amount: "Total paid (€)",
    station: "Station",
    note: "Note",
    importCost: "Import from expenses",
    imported: "Imported from expenses",
    add: "Add fill-up",
    edit: "Update fill-up",
    confirmAmount: "Keep entered amount and save",
    dateError: "Enter a valid date and time.",
    litersError: "Enter a quantity greater than zero.",
    priceError: "Enter a valid price per liter.",
    amountError: "Enter a valid amount with at most two decimal places.",
    odometerError: "Enter a valid odometer reading.",
    difference: (s, a) => `Quantity × price per liter gives ${s}. You entered ${a}. Check the values or confirm the amount you paid.`,
    saved: "Fill-up saved.",
    refresh: "Refresh fuel log",
    refreshing: "Refreshing fuel log…",
    refreshError: "The fill-up was saved. The fuel log and consumption could not be refreshed.",
    errors: {
      disconnected: "The connection to Home Assistant is unavailable. Reconnect and try again.",
      permission_denied: "You do not have permission to save this fill-up.",
      unauthorized: "You do not have permission to save this fill-up.",
      tankbook_duplicate: "A fill-up with these details already exists.",
      tankbook_not_found: "This fill-up no longer exists.",
      tankbook_expense_already_linked: "This expense is already linked to a fill-up.",
      tankbook_expense_not_fuel: "The selected expense is not a fuel expense.",
      expense_not_found: "The selected expense no longer exists.",
      vehicle_mismatch: "The selected expense or trip belongs to another vehicle.",
      vehicle_not_found: "The selected vehicle no longer exists.",
      vehicle_not_loaded: "The selected vehicle is unavailable.",
      trip_not_found: "The selected trip no longer exists.",
      tankbook_fuel_type_invalid: "Select a valid fuel.",
      tankbook_fill_level_invalid: "Select a valid fill level."
    },
    saveError: "The fill-up could not be saved. Check the connection and try again."
  } : {
    dateTime: "Datum und Uhrzeit",
    fuel: "Betriebsstoff",
    liters: "Liter",
    fill: "Füllstand",
    full: "Volltankung",
    partial: "Teilbetankung",
    unknown: "Unbekannt",
    other: "Sonstiges",
    odometer: "Kilometerstand",
    price: "Preis/Liter",
    amount: "Gesamtbetrag €",
    station: "Tankstelle",
    note: "Bemerkung",
    importCost: "Aus Kosten übernehmen",
    imported: "Aus Kosten übernommen",
    add: "Tankvorgang hinzufügen",
    edit: "Tankvorgang aktualisieren",
    confirmAmount: "Eingegebenen Betrag übernehmen und speichern",
    dateError: "Bitte ein gültiges Datum und eine Uhrzeit eingeben.",
    litersError: "Bitte eine Menge größer als null eingeben.",
    priceError: "Bitte einen gültigen Literpreis eingeben.",
    amountError: "Bitte einen gültigen Betrag mit höchstens zwei Nachkommastellen eingeben.",
    odometerError: "Bitte einen gültigen Kilometerstand eingeben.",
    difference: (s, a) => `Liter × Literpreis ergeben ${s}. Eingegeben sind ${a}. Bitte prüfe die Angaben oder bestätige den tatsächlich bezahlten Betrag.`,
    saved: "Tankvorgang gespeichert.",
    refresh: "Tankbuch neu laden",
    refreshing: "Tankbuch wird aktualisiert …",
    refreshError: "Der Tankvorgang wurde gespeichert. Tankbuch und Verbrauch konnten nicht aktualisiert werden.",
    errors: {
      disconnected: "Die Verbindung zu Home Assistant fehlt. Bitte nach dem Wiederverbinden erneut versuchen.",
      permission_denied: "Die Berechtigung zum Speichern des Tankvorgangs fehlt.",
      unauthorized: "Die Berechtigung zum Speichern des Tankvorgangs fehlt.",
      tankbook_duplicate: "Ein Tankvorgang mit diesen Daten ist bereits vorhanden.",
      tankbook_not_found: "Dieser Tankvorgang existiert nicht mehr.",
      tankbook_expense_already_linked: "Diese Ausgabe ist bereits mit einem Tankvorgang verknüpft.",
      tankbook_expense_not_fuel: "Die gewählte Ausgabe ist keine Kraftstoffausgabe.",
      expense_not_found: "Die gewählte Ausgabe existiert nicht mehr.",
      vehicle_mismatch: "Die gewählte Ausgabe oder Reise gehört zu einem anderen Fahrzeug.",
      vehicle_not_found: "Das gewählte Fahrzeug existiert nicht mehr.",
      vehicle_not_loaded: "Das gewählte Fahrzeug ist nicht verfügbar.",
      trip_not_found: "Die gewählte Reise existiert nicht mehr.",
      tankbook_fuel_type_invalid: "Bitte einen gültigen Betriebsstoff auswählen.",
      tankbook_fill_level_invalid: "Bitte einen gültigen Füllstand auswählen."
    },
    saveError: "Der Tankvorgang konnte nicht gespeichert werden. Bitte prüfe die Verbindung und versuche es erneut."
  };
}
function jo(h, e, s = !1) {
  if (!h) return;
  const a = (e?.locale?.language ?? "").toLowerCase().startsWith("de"), [o, c = ""] = h.split(":", 2), p = c.split(",").filter(Boolean).map((u) => ({
    start_boundary: a ? "am Intervallbeginn" : "at the interval start",
    end_boundary: a ? "am Intervallende" : "at the interval end",
    drive_boundary: a ? "bei einer Grenzfahrt" : "on a boundary-crossing drive"
  })[u] ?? (a ? "in einem Teilbereich" : "in part of the interval")), g = a ? {
    gps_distance_is_estimated: "Fahrstrecke anhand von GPS-Daten geschätzt",
    gps_coverage_incomplete: p.length ? `GPS-Daten unvollständig (${p.join(", ")})` : "GPS-Daten unvollständig",
    distance_missing: "Keine geeigneten GPS-Fahrten vorhanden",
    odometer_invalid: "Unplausible Kilometerstände"
  } : {
    gps_distance_is_estimated: "Distance estimated from GPS data",
    gps_coverage_incomplete: p.length ? `GPS data incomplete (${p.join(", ")})` : "GPS data incomplete",
    distance_missing: "No suitable GPS drives available",
    odometer_invalid: "Odometer readings are implausible"
  };
  return { prefix: s && o === "gps_distance_is_estimated" ? a ? "Hinweis" : "Note" : a ? "Grund" : "Reason", text: g[o] ?? (a ? "Verbrauch nicht zuverlässig bestimmbar" : "Consumption cannot be determined reliably") };
}
function Ho(h) {
  return (h?.locale?.language ?? "").toLowerCase().startsWith("de") ? { label: "Fahrt löschen", title: "Fahrt löschen?", question: "Möchtest du diese Fahrt wirklich löschen?", confirm: "Fahrt löschen", effects: "Die Fahrt wird entfernt. GPS-Rohpunkte, Kosten, Aufenthalte und Reisen bleiben erhalten; dieselbe Fahrt wird nicht automatisch neu erzeugt.", date: "Datum / Uhrzeit" } : { label: "Delete drive", title: "Delete drive?", question: "Do you really want to delete this drive?", confirm: "Delete drive", effects: "The drive is removed. Raw GPS points, costs, stays, and trips remain; the same drive will not be recreated automatically.", date: "Date / time" };
}
function vi(h) {
  return (h?.locale?.language ?? "").toLowerCase().startsWith("de") ? "de-DE" : "en-US";
}
function de(h, e) {
  const s = /^(\d{4})-(\d{2})-(\d{2})$/.exec(h);
  if (s) {
    const [, a, o, c] = s;
    return vi(e).startsWith("de") ? `${c}.${o}.${a}` : `${o}/${c}/${a}`;
  }
  return new Date(h).toLocaleDateString(vi(e));
}
function W(h, e) {
  return new Date(h).toLocaleString(vi(e), { dateStyle: "short", timeStyle: "short" });
}
function _i(h, e) {
  return new Date(h).toLocaleTimeString(vi(e), { hour: "2-digit", minute: "2-digit" });
}
function kt(h, e) {
  const s = Math.max(0, Math.round((h ?? 0) / 60));
  return s < 60 ? `${s} min` : `${Math.floor(s / 60)} h ${s % 60} min`;
}
function Mt(h, e) {
  return h.start_date || h.end_date ? [h.start_date, h.end_date].filter(Boolean).map((s) => de(s, e)).join(" – ") || "" : h.started_at ? `${de(h.started_at, e)}${h.ended_at ? ` – ${de(h.ended_at, e)}` : ""}` : "";
}
function Go(h, e) {
  const s = h.start_date || h.started_at, a = h.end_date || h.ended_at;
  if (!s && !a) return "";
  const o = (_) => {
    const T = /^(\d{4})-(\d{2})-(\d{2})$/.exec(_);
    return T ? new Date(Number(T[1]), Number(T[2]) - 1, Number(T[3])) : new Date(_);
  }, c = o(s || a || ""), p = o(a || s || "");
  if (Number.isNaN(c.getTime()) || Number.isNaN(p.getTime())) return Mt(h, e);
  if (!(e?.locale?.language ?? "").toLowerCase().startsWith("de")) {
    const _ = new Intl.DateTimeFormat("en-US", { month: "short" }), T = (S) => S.getDate(), b = (S) => S.getFullYear();
    return b(c) === b(p) && c.getMonth() === p.getMonth() ? `${_.format(c)} ${T(c)}–${T(p)}, ${b(c)}` : b(c) === b(p) ? `${_.format(c)} ${T(c)}–${_.format(p)} ${T(p)}, ${b(c)}` : `${_.format(c)} ${T(c)}, ${b(c)}–${_.format(p)} ${T(p)}, ${b(p)}`;
  }
  const u = (_) => `${String(_.getDate()).padStart(2, "0")}.${String(_.getMonth() + 1).padStart(2, "0")}.${String(_.getFullYear()).slice(-2)}`;
  return c.getFullYear() === p.getFullYear() && c.getMonth() === p.getMonth() ? `${String(c.getDate()).padStart(2, "0")}.–${u(p).slice(0, 2)}.${String(p.getMonth() + 1).padStart(2, "0")}.${String(p.getFullYear()).slice(-2)}` : `${u(c)}–${u(p)}`;
}
function ce(h, e) {
  return k(e).statuses[h] ?? h;
}
function hn(h, e) {
  return k(e).categories[h] ?? h;
}
function ar(h, e) {
  return ((e?.locale?.language ?? "").toLowerCase().startsWith("de") ? { electricity: "Strom / Landstrom", fresh_water: "Frischwasser auffüllen", grey_water: "Grauwasser entsorgen", toilet_cassette: "Toilettenkassette entsorgen", shower: "Dusche" } : { electricity: "Electricity / shore power", fresh_water: "Refill fresh water", grey_water: "Dispose of grey water", toilet_cassette: "Dispose of toilet cassette", shower: "Shower" })[h] ?? h;
}
const Vo = {
  "Stellplatz/Campingplatz": "camping",
  Campingplatz: "camping",
  "Camping site": "camping",
  camping: "camping",
  Kraftstoff: "fuel",
  Fuel: "fuel",
  fuel: "fuel",
  Maut: "toll",
  Toll: "toll",
  toll: "toll",
  Parkplatz: "parking",
  Parkgebühren: "parking",
  Parking: "parking",
  "Parking fees": "parking",
  parking: "parking",
  Essen: "food",
  Verpflegung: "food",
  Food: "food",
  food: "food",
  Aktivitäten: "activities",
  Activities: "activities",
  activities: "activities",
  Sonstiges: "other",
  Other: "other",
  other: "other"
};
function Ko(h) {
  const e = (h ?? "").trim();
  return Vo[e] ?? e;
}
function Oe(h, e) {
  const s = k(e), a = {
    other: s.placeOther,
    restaurant: s.placeRestaurant,
    fuel_stop: le(e) === "de" ? "Tanken" : "Refuel",
    attraction: s.placeAttraction,
    ferry: s.placeFerry,
    campsite: s.placeCampsite,
    rv_site: s.placeRvSite,
    wild_camp: s.placeWildCamp,
    parking: le(e) === "de" ? "Parkplatz" : "Parking",
    overnight: le(e) === "de" ? "Übernachten" : "Overnight",
    destination: le(e) === "de" ? "Reiseziel" : "Destination",
    disposal_stop: le(e) === "de" ? "Entsorgungsstopp" : "Waste disposal stop",
    break_stop: le(e) === "de" ? "Pausenstopp" : "Break"
  };
  return h && a[h] || s.placeOther || h || "—";
}
function le(h) {
  return (h?.locale?.language ?? "").toLowerCase().startsWith("de") ? "de" : "en";
}
function Yo(h) {
  return Ar.includes(h);
}
function ft(h, e, s) {
  const a = (s?.locale?.language ?? "").toLowerCase().startsWith("de") ? "de-DE" : "en-US";
  return new Intl.NumberFormat(a, { style: "currency", currency: e, minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(h / 100);
}
function Lt(h, e, s) {
  const a = (s?.locale?.language ?? "").toLowerCase().startsWith("de") ? "de-DE" : "en-US";
  return new Intl.NumberFormat(a, { minimumFractionDigits: e, maximumFractionDigits: e }).format(h);
}
function di(h) {
  const e = h.trim().replace(/\s/g, "");
  if (!e) return null;
  const s = e.lastIndexOf(","), a = e.lastIndexOf(".");
  let o = e;
  if (s >= 0 && a >= 0) {
    const p = s > a ? "," : ".", g = p === "," ? "." : ",";
    o = e.replaceAll(g, "").replace(p, ".");
  } else s >= 0 && (o = e.replace(",", "."));
  if (!/^\d+(?:\.\d+)?$/.test(o)) return null;
  const c = Number(o);
  return Number.isFinite(c) ? c : null;
}
function or(h) {
  const e = h.trim().replace(",", ".");
  if (!/^\d+(?:\.\d{1,2})?$/.test(e)) return null;
  const [s, a = ""] = e.split("."), o = Number(s) * 100 + Number((a + "00").slice(0, 2));
  return Number.isSafeInteger(o) ? o : null;
}
const lr = ["break", "overnight", "destination", "fuel", "disposal", "other"], Jo = {
  de: ["Pausenstopps", "Zwischenübernachtungen", "Reiseziele", "Tankstopps", "Entsorgungsstopps", "Weitere Stopps"],
  en: ["Breaks", "Overnight stays", "Destinations", "Fuel stops", "Waste disposal stops", "Other stops"]
}, Xo = /* @__PURE__ */ new Set(["campsite", "rv_site", "wild_camp", "overnight"]);
function Qo(h) {
  const e = h.place_kind || h.place_type || h.stop_type;
  return Xo.has(e) ? "overnight" : e === "destination" ? "destination" : e === "disposal_stop" ? "disposal" : e === "fuel_stop" ? "fuel" : e === "break_stop" || e === "pause" ? "break" : "other";
}
function hr(h) {
  const e = Date.parse(h.arrived_at || h.occurred_at);
  return Number.isFinite(e) ? e : 1 / 0;
}
function yn(h, e) {
  const s = Jo[e?.locale?.language?.startsWith("de") ? "de" : "en"], a = lr.map((o, c) => ({ kind: o, title: s[c], items: [] }));
  for (const o of h)
    o.confirmed !== !1 && a[lr.indexOf(Qo(o))].items.push(o);
  for (const o of a)
    o.items.sort((c, p) => hr(c) - hr(p) || c.id.localeCompare(p.id));
  return a.filter((o, c) => c < 3 || o.items.length);
}
function Ir(h, e) {
  return f`<div class="stop-overview">
    ${ui(yn(h, e), (s) => s.kind, (s) => f`
      <details open data-kind=${s.kind}>
        <summary><strong>${s.title}</strong><span>${s.items.length}</span></summary>
        ${s.items.length ? f`<ol>${s.items.map((a, o) => f`
          <li><span class="stop-index">${o + 1}</span><div>
            <b>${a.name === "GPS-Stopp" && a.address ? a.address.split(",")[0] : a.name}</b>
            <time datetime=${a.arrived_at || a.occurred_at}>${W(a.arrived_at || a.occurred_at, e)}</time>
          </div></li>`)}</ol>` : ""}
      </details>`)}
  </div>`;
}
const Cr = ht`
  .stop-overview { display:grid; gap:8px; margin-block:12px; min-width:0 }
  .stop-overview details { border:1px solid var(--divider-color,#8884); border-radius:10px; min-width:0; padding:0 12px }
  .stop-overview summary { cursor:pointer; padding:12px 0; overflow-wrap:anywhere; line-height:1.35 }
  .stop-overview summary span { float:right; margin-inline-start:6px; font-variant-numeric:tabular-nums }
  .stop-overview ol { padding:0; margin:0; list-style:none }
  .stop-overview li { display:flex; gap:10px; align-items:center; padding:9px 0; border-top:1px solid var(--divider-color,#8884) }
  .stop-overview li div { flex:1; min-width:0; overflow-wrap:anywhere; display:flex; flex-wrap:wrap; gap:3px 12px; align-items:baseline; justify-content:space-between }
  .stop-overview b { font-weight:500 }
  .stop-overview time { font-size:.86em; color:var(--secondary-text-color) }
  .stop-index { display:grid; place-items:center; min-width:1.8em; min-height:1.8em; border-radius:50%; font-weight:600; background:var(--secondary-background-color,#8882) }
`;
class Ut extends Ft {
  _hass;
  config = {};
  static styles = ht`
    :host { display:block; color:var(--primary-text-color); } ha-card { padding:16px; background:var(--ha-card-background,var(--card-background-color)); }
    h2,h3 { margin:0 0 12px; } .muted { color:var(--secondary-text-color); } .error { color:var(--error-color); }
    button { min-height:40px; border:0; border-radius:8px; padding:8px 12px; cursor:pointer; color:var(--text-primary-color,#fff); background:var(--primary-color); }
    button.secondary { color:var(--primary-text-color); background:var(--secondary-background-color); } .actions { display:flex; gap:8px; flex-wrap:wrap; margin-top:12px; }
    .grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(130px,1fr)); gap:10px; } .metric { padding:10px; border-radius:8px; background:var(--secondary-background-color); }
    .value { display:block; font-size:1.25rem; font-weight:600; } input { min-height:38px; box-sizing:border-box; border:1px solid var(--divider-color); border-radius:6px; padding:8px; background:var(--card-background-color); color:var(--primary-text-color); } .migration-notice { margin:0 0 12px; padding:12px; border:1px solid var(--warning-color,#f57c00); border-inline-start:5px solid var(--warning-color,#f57c00); border-radius:8px; background:color-mix(in srgb,var(--warning-color,#f57c00) 12%,var(--card-background-color)); } .migration-notice strong { display:block; color:var(--primary-text-color); } .migration-notice p { margin:6px 0; color:var(--primary-text-color); } .migration-notice a { color:var(--primary-color); }
    @media (max-width:500px) { ha-card { padding:12px; } }
  `;
  get hass() {
    return this._hass;
  }
  set hass(e) {
    const s = this._hass?.connection !== e?.connection;
    this._hass = e, s && this.onHassConnectionChanged(), this.requestUpdate();
  }
  setConfig(e) {
    this.config.vehicle_id === e.vehicle_id && this.config.trip_id === e.trip_id && this.config.journal_section === e.journal_section && JSON.stringify(this.config.modules ?? null) === JSON.stringify(e.modules ?? null) && JSON.stringify(this.config.module_order ?? null) === JSON.stringify(e.module_order ?? null) || (this.config = { ...e }, this.onConfigChanged(), this.requestUpdate());
  }
  onHassConnectionChanged() {
  }
  onConfigChanged() {
  }
  updated() {
    if (this.tagName.toLowerCase().includes("journal-card") || this.config.journal_section || this.config.trip_id || this.shadowRoot?.querySelector(".migration-notice")) return;
    const e = this.shadowRoot?.querySelector("ha-card");
    if (!e) return;
    const s = k(this.hass), a = document.createElement("aside");
    a.className = "migration-notice", a.setAttribute("role", "note");
    const o = document.createElement("strong");
    o.textContent = s.migrationTitle ?? "IMPORTANT: THE LOVELACE CARDS HAVE CHANGED!";
    const c = document.createElement("p");
    c.textContent = s.migrationText ?? "Use the central journal card for new dashboards.";
    const p = document.createElement("a");
    p.href = "https://github.com/balronu/ha-camper-travel-journal/blob/main/README.md#migration", p.target = "_blank", p.rel = "noreferrer", p.textContent = s.migrationLink ?? "Migration guide", a.append(o, c, p), e.prepend(a);
  }
  static getConfigElement() {
    return document.createElement("camper-travel-journal-card-editor");
  }
  static getStubConfig() {
    return { vehicle_id: "" };
  }
  get vehicleId() {
    return this.config.vehicle_id ?? "";
  }
  migrationNotice() {
    const e = k(this.hass);
    return f`<aside class="migration-notice" role="note"><strong>${e.migrationTitle}</strong><p>${e.migrationText}</p><a href="https://github.com/balronu/ha-camper-travel-journal/blob/main/README.md#migration" target="_blank" rel="noreferrer">${e.migrationLink}</a></aside>`;
  }
}
function Ue(h, e) {
  customElements.get(h) || customElements.define(h, e);
}
async function R(h, e, s, a = {}) {
  return h.connection.sendMessagePromise({ type: e, vehicle_id: s, ...a });
}
const zt = (h, e, s, a = !0) => R(h, "camper_travel_journal/list", e, {
  ...s ? { trip_id: s } : {},
  ...a ? {} : { include_drive_pool: !1 }
}), Lr = (h, e, s) => h.connection.subscribeMessage?.(s, { type: "camper_travel_journal/subscribe_drives", vehicle_id: e }), tl = (h, e, s) => R(h, "camper_travel_journal/drive_history", e, s), el = (h, e, s, a = 0, o = 0) => R(h, "camper_travel_journal/trip_suggestions", e, {
  trip_id: s,
  drive_offset: a,
  stay_offset: o
}), dr = (h, e, s, a, o = !1) => R(h, "camper_travel_journal/assign_selected_drives", e, {
  trip_id: s,
  drive_ids: a,
  transfer_classified: o
}), il = (h, e, s, a) => R(h, "camper_travel_journal/create_trip_from_drives", e, { ...a, drive_ids: s }), nl = (h, e, s, a, o) => a ? R(h, "camper_travel_journal/update_drive_operation", e, { ...s, operation_id: a }) : R(h, "camper_travel_journal/create_drive_operation", e, { ...s, drive_ids: o }), sl = (h, e, s) => R(h, "camper_travel_journal/clear_drive_operation", e, { operation_id: s }), rl = (h, e, s, a, o, c) => R(h, "camper_travel_journal/review_trip_stay", e, { trip_id: s, suggestion_id: a, action: o, name: c }), al = (h, e, s, a, o = 5e3) => R(h, "camper_travel_journal/route", e, { trip_id: s, drive_ids: a, max_points: o }), Mr = (h, e, s, a) => R(h, "camper_travel_journal/transition_trip", e, { trip_id: s, status: a }), ol = (h, e, s, a = "", o = "", c = "", p = "", g = "") => R(h, "camper_travel_journal/create_trip", e, { title: s, start_date: a || void 0, end_date: o || void 0, destination: c, route_start: p, route_end: g }), cr = (h, e, s, a) => R(h, "camper_travel_journal/update_trip", e, { trip_id: s, ...a }), ll = (h, e, s) => R(h, "camper_travel_journal/delete_trip", e, { trip_id: s }), hl = (h, e, s, a) => R(h, "camper_travel_journal/unlink_drive", e, { trip_id: s, drive_id: a }), dl = (h, e, s, a) => R(h, "camper_travel_journal/link_drives", e, { trip_id: s, drive_ids: a }), cl = (h, e, s) => R(h, "camper_travel_journal/create_manual_drive", e, s), ul = (h, e, s, a) => R(h, "camper_travel_journal/update_manual_drive", e, { drive_id: s, ...a }), zr = (h, e, s) => R(h, "camper_travel_journal/delete_drive", e, { drive_id: s }), pl = (h, e, s, a) => R(h, "camper_travel_journal/create_expense", e, { trip_id: s, ...a }), fl = (h, e, s, a) => R(h, "camper_travel_journal/update_expense", e, { expense_id: s, ...a }), Or = (h, e, s, a) => R(h, "camper_travel_journal/create_stop", e, { trip_id: s, ...a }), ur = (h, e, s, a) => R(h, "camper_travel_journal/update_stop", e, { stop_id: s, ...a }), ml = (h, e, s) => R(h, "camper_travel_journal/delete_stop", e, { stop_id: s }), bn = (h, e, s, a, o, c) => R(h, "camper_travel_journal/assign_interruption", e, { trip_id: s, interruption_id: a, status: o, stop_id: c }), Rr = (h, e, s, a, o) => R(h, "camper_travel_journal/create_stop_from_interruption", e, { trip_id: s, interruption_id: a, ...o }), gl = (h, e, s, a) => R(h, "camper_travel_journal/update_overnight", e, { place_id: s, ...a }), vl = (h, e, s, a) => R(h, "camper_travel_journal/update_rating", e, { place_id: s, ...a }), _l = (h, e, s) => R(h, "camper_travel_journal/delete_rating", e, { place_id: s }), yl = (h, e, s) => R(h, "camper_travel_journal/generate_stop_suggestions", e, { trip_id: s, historical_only: !0 }), bl = (h, e, s, a, o, c) => R(h, "camper_travel_journal/accept_stop_suggestion", e, { suggestion_id: s, trip_id: a, name: o, place_type: c }), xl = (h, e, s) => R(h, "camper_travel_journal/dismiss_stop_suggestion", e, { suggestion_id: s }), wl = (h, e, s) => R(h, "camper_travel_journal/delete_expense", e, { expense_id: s }), $l = (h, e, s) => R(h, "camper_travel_journal/export_pdf", e, { trip_id: s }), xi = async (h) => (await h.connection.sendMessagePromise({ type: "camper_travel_journal/list_vehicles" })).vehicles ?? [], kl = (h, e, s) => R(h, "camper_travel_journal/analyze_gpx", e, { content_base64: s }), Tl = (h, e, s, a, o, c) => R(h, "camper_travel_journal/import_gpx", e, { content_base64: s, file_hash: a, drive_keys: o, trip_id: c }), El = (h, e) => R(h, "camper_travel_journal/list_tankbook", e), Sl = async (h, e) => (await R(h, "camper_travel_journal/list_fuel_expenses", e)).expenses, Pl = (h, e, s) => R(h, "camper_travel_journal/create_tank_event", e, s), Dl = (h, e, s, a) => R(h, "camper_travel_journal/update_tank_event", e, { event_id: s, ...a }), Al = (h, e, s) => R(h, "camper_travel_journal/delete_tank_event", e, { event_id: s }), Il = (h, e, s) => R(h, "camper_travel_journal/unlink_tank_event", e, { event_id: s, confirmed: !0 }), xn = "camper-travel-journal-expenses-changed", Ze = "camper-travel-journal-data-changed";
function dn(h) {
  window.dispatchEvent(new CustomEvent(xn, { detail: h }));
}
function Y(h) {
  window.dispatchEvent(new CustomEvent(Ze, { detail: h }));
}
const Tt = "camper-travel-journal-active-trip-changed";
function Pn(h) {
  return `camper-travel-journal:${typeof window < "u" && window.location.pathname || "/"}:${h}`;
}
function wi(h) {
  if (!h || typeof window > "u") return "";
  try {
    return window.sessionStorage.getItem(Pn(h)) ?? "";
  } catch {
    return "";
  }
}
function Zt(h) {
  if (!(!h.vehicleId || !h.tripId || typeof window > "u")) {
    try {
      window.sessionStorage.setItem(Pn(h.vehicleId), h.tripId);
    } catch {
    }
    window.dispatchEvent(new CustomEvent(Tt, { detail: h }));
  }
}
function pr(h, e = "journal") {
  if (!(!h || typeof window > "u")) {
    try {
      window.sessionStorage.removeItem(Pn(h));
    } catch {
    }
    window.dispatchEvent(new CustomEvent(Tt, { detail: { vehicleId: h, tripId: "", source: e } }));
  }
}
class Nr extends Ut {
  snapshot;
  trips = [];
  selectedTripId = "";
  loading = !1;
  loadError = "";
  actionError = "";
  onDataChanged = (e) => {
    e.detail?.vehicleId === this.vehicleId && this.refresh();
  };
  onActiveTripChanged = (e) => {
    const s = e.detail;
    s?.vehicleId !== this.vehicleId || s.tripId === this.selectedTripId || (this.selectedTripId = s.tripId, this.refresh());
  };
  connectedCallback() {
    super.connectedCallback(), window.addEventListener(xn, this.onDataChanged), window.addEventListener(Ze, this.onDataChanged), window.addEventListener(Tt, this.onActiveTripChanged), this.refresh();
  }
  disconnectedCallback() {
    window.removeEventListener(xn, this.onDataChanged), window.removeEventListener(Ze, this.onDataChanged), window.removeEventListener(Tt, this.onActiveTripChanged), super.disconnectedCallback();
  }
  onHassConnectionChanged() {
    this.refresh();
  }
  onConfigChanged() {
    this.refresh();
  }
  chooseDefaultTrip(e) {
    const s = (a, o) => (o.started_at || "").localeCompare(a.started_at || "") || o.id.localeCompare(a.id);
    return e.filter((a) => a.status === "active").sort(s)[0] ?? [...e].sort(s)[0];
  }
  async refresh() {
    if (!this.hass || !this.vehicleId) return !1;
    this.loading = !0, this.requestUpdate();
    try {
      const e = await zt(this.hass, this.vehicleId);
      this.trips = e.trips;
      const s = wi(this.vehicleId), o = e.trips.find((p) => p.id === (s || this.selectedTripId)) ?? this.chooseDefaultTrip(e.trips);
      this.selectedTripId = o?.id ?? "", o && Zt({ vehicleId: this.vehicleId, tripId: o.id, source: "summary" });
      const c = o ? await zt(this.hass, this.vehicleId, o.id) : e;
      return this.snapshot = o ? { ...c, trips: [o] } : c, this.loadError = "", !0;
    } catch {
      return this.loadError = k(this.hass).loadError, !1;
    } finally {
      this.loading = !1, this.requestUpdate();
    }
  }
  async setStatus(e) {
    const s = this.snapshot?.trips[0];
    if (!(!this.hass || !s))
      try {
        await Mr(this.hass, this.vehicleId, s.id, e), this.actionError = "", await this.refresh();
      } catch {
        this.actionError = k(this.hass).statusError, this.requestUpdate();
      }
  }
  async selectTrip(e) {
    !this.hass || this.loading || !this.trips.some((s) => s.id === e) || (this.selectedTripId = e, Zt({ vehicleId: this.vehicleId, tripId: e, source: "summary" }), await this.refresh());
  }
  render() {
    const e = k(this.hass), s = this.snapshot?.trips[0], a = this.trips, o = (this.snapshot?.drives ?? []).reduce((_, T) => _ + T.distance_m, 0) / 1e3, c = this.snapshot?.expense_summary, p = c?.mixed_currency ? e.mixedCurrency : c?.total_minor !== void 0 && c.currency ? ft(c.total_minor, c.currency, this.hass) : ft(0, "EUR", this.hass), g = this.loadError || this.actionError, u = s ? Mt(s, this.hass) : "";
    return f`<ha-card><h2>${s?.title ?? e.title}</h2>${a.length ? f`<label class="trip-selector">${e.summaryChooseTrip}<select aria-label=${e.summaryTrip} @change=${(_) => {
      this.selectTrip(_.currentTarget.value);
    }} ?disabled=${this.loading}>${a.map((_) => f`<option value=${_.id} ?selected=${_.id === this.selectedTripId}>${_.title} · ${ce(_.status, this.hass)} · ${Mt(_, this.hass)}</option>`)}</select></label>` : ""}${g ? f`<p class="error" role="alert">${g}</p>` : s ? f`<p class="muted">${s.destination || e.noDestination} · ${ce(s.status, this.hass)} · ${u}</p><div class="grid"><div class="metric"><span class="muted">${e.distance}</span><span class="value">${Lt(o, 1, this.hass)} km</span></div><div class="metric"><span class="muted">${e.drives}</span><span class="value">${this.snapshot?.drives.length ?? 0}</span></div><div class="metric"><span class="muted">${e.costs}</span><span class="value">${p}</span></div></div>${Ir(this.snapshot?.stops ?? [], this.hass)}<div class="actions">${s.status === "planned" ? f`<button @click=${() => this.setStatus("active")}>${e.start}</button>` : s.status === "paused" ? f`<button @click=${() => this.setStatus("active")}>${e.resume}</button>` : ""}${s.status === "active" ? f`<button class="secondary" @click=${() => this.setStatus("paused")}>${e.pause}</button><button @click=${() => this.setStatus("completed")}>${e.complete}</button>` : ""}</div>` : f`<p class="muted">${e.noTrip}</p>`}${this.loading ? f`<p class="muted">${e.loading}</p>` : ""}</ha-card>`;
  }
}
Nr.styles = [Ut.styles, Cr, ht`.trip-selector{display:grid;gap:4px;margin:12px 0;font-size:.9em}.trip-selector select{min-width:0;width:100%;box-sizing:border-box;padding:6px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:8px}.metric{min-width:0;min-height:3.7rem;padding:10px;border-radius:9px;background:var(--secondary-background-color);display:flex;flex-direction:column;justify-content:center}.metric .muted{min-width:0;overflow-wrap:anywhere;word-break:normal;line-height:1.2}.metric .value{margin-top:3px;white-space:nowrap}@media(max-width:420px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.metric{padding:8px;font-size:.9em}}`];
Ue("camper-travel-journal-summary-card", Nr);
const Le = Sr(class extends Pr {
  constructor(h) {
    if (super(h), h.type !== Yt.PROPERTY && h.type !== Yt.ATTRIBUTE && h.type !== Yt.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!Bo(h)) throw Error("`live` bindings can only contain a single expression");
  }
  render(h) {
    return h;
  }
  update(h, [e]) {
    if (e === _t || e === C) return e;
    const s = h.element, a = h.name;
    if (h.type === Yt.PROPERTY) {
      if (e === s[a]) return _t;
    } else if (h.type === Yt.BOOLEAN_ATTRIBUTE) {
      if (!!e === s.hasAttribute(a)) return _t;
    } else if (h.type === Yt.ATTRIBUTE && s.getAttribute(a) === e + "") return _t;
    return Dr(h), e;
  }
}), Cl = {
  break_stop: "Break",
  fuel_stop: "Refuel",
  disposal_stop: "Waste disposal stop",
  history: "Drive history",
  unassigned: "Unassigned drives",
  close: "Close",
  vehicle: "Vehicle",
  start: "Start date",
  end: "End date",
  sort: "Sort by date",
  newest: "Newest first",
  oldest: "Oldest first",
  filter: "Show",
  all: "All drives",
  trip: "Assigned to trips",
  classified: "Classified drives",
  workshop: "Workshop drive",
  maintenance: "Maintenance / test drive",
  supply: "Fuel / supplies drive",
  other: "Other drive",
  from: "Departure",
  to: "Arrival",
  unknown: "Unknown",
  overnight: "Overnight place",
  possibleOvernight: "Possible overnight",
  possibleOvernights: "possible overnights",
  possibleOvernightOne: "possible overnight",
  overnightGap: "GPS detected a stop. The next recorded drive began nearby the following day.",
  place: "Place / stop",
  pause: "Drive interruption",
  dismiss: "Skip this suggestion",
  arrival: "Arrival",
  departure: "Departure",
  estimated: "Estimated",
  relatedDrive: "Related drive",
  ongoing: "Departure unknown",
  stays: "Possible stays",
  overnights: "Possible overnights on this page",
  drives: "matching drives",
  driveOne: "matching drive",
  stayCount: "possible stays",
  stayOne: "possible stay",
  future: "This trip is in the future. Matching drives and stays will be suggested as soon as GPS data is available.",
  currentEmpty: "No matching drives have been detected for this trip yet.",
  pastEmpty: "No matching unassigned drives were found for this trip period.",
  recordingOff: "GPS recording is inactive.",
  noGps: "There is no journal GPS data for this period.",
  noDetected: "GPS data is available. The journal detected no drives in this period.",
  elsewhere: "Matching drives are already assigned or classified elsewhere.",
  accepted: "Matching drives have already been added to this trip.",
  noFurther: "There are no further unassigned entries.",
  review: "Review and accept suggestions",
  reviewStay: "Review stay",
  noHistory: "No drives match these filters.",
  noFree: "No unassigned drives",
  selectVisible: "Select visible drives",
  clearSelection: "Clear selection",
  selected: "Selected",
  selectDrive: "Select drive",
  newTrip: "Create a new trip",
  createOperation: "Classify as a drive activity",
  assign: "Assign to an existing trip",
  assignSelected: "Add selected drives",
  transfer: "Move the selected classified drives into this trip",
  chooseTrip: "Choose a trip",
  category: "Category",
  title: "Name",
  destination: "Destination",
  description: "Description",
  note: "Note",
  activity: "Drive activity",
  editOperation: "Edit classification",
  clearOperation: "Clear classification",
  confirmClear: "Release all drives in this activity?",
  save: "Save",
  cancel: "Cancel",
  prev: "Previous",
  next: "Next",
  range: "Entries",
  crosses: "Overlaps the trip boundary",
  midnight: "Crosses midnight",
  loading: "Loading…",
  loadError: "The drives or suggestions could not be loaded.",
  saveError: "The changes could not be saved.",
  selectionLimit: "Select up to 200 drives in one action.",
  drive_outside_trip: "At least one drive falls outside the selected trip period.",
  drive_already_assigned: "At least one selected drive already belongs to a trip.",
  drive_already_classified: "At least one selected drive is already classified.",
  vehicle_mismatch: "The selected entries belong to different vehicles.",
  trip_date_range_invalid: "Check the start and end dates.",
  suggestion_not_pending: "This suggestion has already been processed or no longer matches the trip.",
  interruption_not_found: "A drive interruption requires both adjacent drives in this trip.",
  interruption_already_assigned: "This drive interruption already has a decision."
}, Ll = {
  history: "Fahrtenhistorie",
  unassigned: "Nicht zugeordnete Fahrten",
  close: "Schließen",
  vehicle: "Fahrzeug",
  start: "Startdatum",
  end: "Enddatum",
  sort: "Nach Datum sortieren",
  newest: "Neueste zuerst",
  oldest: "Älteste zuerst",
  filter: "Anzeigen",
  all: "Alle Fahrten",
  trip: "Reisen zugeordnet",
  classified: "Klassifizierte Fahrten",
  workshop: "Werkstattfahrt",
  maintenance: "Wartungs-/Probefahrt",
  supply: "Tank-/Versorgungsfahrt",
  other: "Sonstige Fahrt",
  from: "Abfahrt",
  to: "Ankunft",
  unknown: "Unbekannt",
  break_stop: "Pausenstopp",
  fuel_stop: "Tanken",
  disposal_stop: "Entsorgungsstopp",
  overnight: "Übernachtungsplatz",
  possibleOvernight: "Mögliche Übernachtung",
  possibleOvernights: "mögliche Übernachtungen",
  possibleOvernightOne: "mögliche Übernachtung",
  overnightGap: "GPS hat einen Stillstand erkannt. Die nächste erkannte Fahrt begann am Folgetag in der Nähe.",
  place: "Ort/Zwischenstopp",
  pause: "Fahrtunterbrechung",
  dismiss: "Nicht übernehmen",
  arrival: "Ankunft",
  departure: "Abfahrt",
  estimated: "Geschätzt",
  relatedDrive: "Zugehörige Fahrt",
  ongoing: "Abfahrt unbekannt",
  stays: "Mögliche Aufenthalte",
  overnights: "Mögliche Übernachtungen auf dieser Seite",
  drives: "passende Fahrten",
  driveOne: "passende Fahrt",
  stayCount: "mögliche Aufenthalte",
  stayOne: "möglicher Aufenthalt",
  future: "Diese Reise liegt in der Zukunft. Passende Fahrten und Aufenthalte werden automatisch vorgeschlagen, sobald GPS-Daten vorliegen.",
  currentEmpty: "Für diese Reise wurden bisher keine passenden Fahrten erkannt.",
  pastEmpty: "Für diesen Reisezeitraum wurden keine passenden freien Fahrten gefunden.",
  recordingOff: "Die GPS-Aufzeichnung ist inaktiv.",
  noGps: "Für diesen Zeitraum liegen keine GPS-Daten im Journal vor.",
  noDetected: "GPS-Daten liegen vor. Das Journal hat im Zeitraum keine Fahrten erkannt.",
  elsewhere: "Passende Fahrten sind bereits zugeordnet oder anderweitig klassifiziert.",
  accepted: "Passende Fahrten wurden bereits in diese Reise übernommen.",
  noFurther: "Es sind keine weiteren freien Einträge vorhanden.",
  review: "Vorschläge prüfen und übernehmen",
  reviewStay: "Aufenthalt prüfen",
  noHistory: "Keine Fahrten entsprechen diesen Filtern.",
  noFree: "Keine nicht zugeordneten Fahrten",
  selectVisible: "Alle sichtbaren Fahrten auswählen",
  clearSelection: "Auswahl aufheben",
  selected: "Ausgewählt",
  selectDrive: "Fahrt auswählen",
  newTrip: "Neue Reise erstellen",
  createOperation: "Als Fahrtvorgang klassifizieren",
  assign: "Bestehender Reise zuordnen",
  assignSelected: "Ausgewählte Fahrten übernehmen",
  transfer: "Ausgewählte klassifizierte Fahrten in diese Reise verschieben",
  chooseTrip: "Reise auswählen",
  category: "Kategorie",
  title: "Name",
  destination: "Reiseziel",
  description: "Beschreibung",
  note: "Bemerkung",
  activity: "Fahrtvorgang",
  editOperation: "Klassifizierung bearbeiten",
  clearOperation: "Klassifizierung aufheben",
  confirmClear: "Alle Fahrten dieses Vorgangs wieder freigeben?",
  save: "Speichern",
  cancel: "Abbrechen",
  prev: "Zurück",
  next: "Weiter",
  range: "Einträge",
  crosses: "Überschneidet die Reisegrenze",
  midnight: "Über Mitternacht",
  loading: "Wird geladen …",
  loadError: "Die Fahrten oder Vorschläge konnten nicht geladen werden.",
  saveError: "Die Änderungen konnten nicht gespeichert werden.",
  selectionLimit: "Pro Aktion können bis zu 200 Fahrten ausgewählt werden.",
  drive_outside_trip: "Mindestens eine Fahrt liegt außerhalb des ausgewählten Reisezeitraums.",
  drive_already_assigned: "Mindestens eine ausgewählte Fahrt ist bereits einer Reise zugeordnet.",
  drive_already_classified: "Mindestens eine ausgewählte Fahrt ist bereits klassifiziert.",
  vehicle_mismatch: "Die ausgewählten Einträge gehören zu unterschiedlichen Fahrzeugen.",
  trip_date_range_invalid: "Bitte Start- und Enddatum prüfen.",
  suggestion_not_pending: "Dieser Vorschlag wurde bereits bearbeitet oder passt nicht mehr zur Reise.",
  interruption_not_found: "Für eine Fahrtunterbrechung müssen beide benachbarten Fahrten in der Reise liegen.",
  interruption_already_assigned: "Für diese Fahrtunterbrechung gibt es bereits eine Zuordnung."
}, Dn = (h) => h?.locale?.language?.startsWith("de") ? Ll : Cl;
function ue(h) {
  const e = h.trim().replace(",", ".");
  if (!e) return null;
  const s = Number(e);
  return Number.isFinite(s) && s >= 0 ? s : null;
}
function cn(h, e, s, a) {
  const o = { ...h, [e]: s };
  a.add(e);
  const c = ue(o.amount), p = ue(o.liters), g = ue(o.price);
  return c !== null && p !== null && p > 0 && !a.has("price") ? o.price = (c / p).toFixed(3) : c !== null && g !== null && g > 0 && !a.has("liters") ? o.liters = (c / g).toFixed(3) : p !== null && g !== null && p > 0 && g > 0 && !a.has("amount") && (o.amount = (Math.round(p * g * 100) / 100).toFixed(2)), o;
}
function fr(h) {
  const e = ue(h.amount), s = ue(h.liters), a = ue(h.price);
  return {
    ...e === null ? {} : { amount_minor: Math.round(e * 100) },
    fuel_liters: s,
    fuel_price_per_liter: a
  };
}
class Et extends Ut {
  routeStart = "";
  routeEnd = "";
  expensePlace = "";
  fixedPlace = !1;
  matchExpensePlace() {
    if (this.fixedPlace) return;
    const e = (this.snapshot?.stops ?? []).filter((s) => {
      const a = this.placeLocalDateTime(s.arrived_at || s.occurred_at).slice(0, 10), o = s.departed_at ? this.placeLocalDateTime(s.departed_at).slice(0, 10) : this.todayLocalDate();
      if (a > this.expenseDate || o < this.expenseDate) return !1;
      const c = s.place_kind || s.place_type || s.stop_type;
      return this.category === "water_waste" ? c === "disposal_stop" : this.category === "fuel" ? c === "fuel_stop" : this.category === "camping" ? ["overnight", "rv_site", "campsite", "wild_camp"].includes(c) : this.category === "activities" && c === "destination";
    });
    this.expensePlace = e.length === 1 ? e[0].id : "";
  }
  get de() {
    return this.hass?.locale?.language?.startsWith("de");
  }
  get home() {
    return this.de ? "Zuhause" : "Home";
  }
  defaultTitle() {
    const e = this.tripStartDate || this.todayLocalDate();
    return this.de ? "Reise ab " + e.split("-").reverse().join(".") : "Trip from " + e;
  }
  routeFields() {
    return f`<details><summary>${this.routeStart || this.home} → ${this.routeEnd || this.home}</summary>
      <label>Start<input placeholder=${this.home} .value=${this.routeStart} @input=${(e) => {
      this.routeStart = e.target.value, this.markEditorDirty();
    }}></label>
      <label>${this.de ? "Reiseende" : "End"}<input placeholder=${this.home} .value=${this.routeEnd} @input=${(e) => {
      this.routeEnd = e.target.value, this.markEditorDirty();
    }}></label>
      <small>${this.de ? "Leeres Feld für Zuhause. Abweichenden Start oder Abschluss manuell auslösen." : "Leave blank for home. Use manual controls for custom endpoints."}</small>
    </details>`;
  }
  placeLabels = /* @__PURE__ */ new Map();
  placeLabel(e) {
    return [
      this.placeLabels.get(e.id),
      e.name,
      W(e.arrived_at || e.occurred_at, this.hass),
      e.address
    ].filter(Boolean).join(" · ");
  }
  async setKind(e, s, a) {
    if (!(!this.hass || this.placeSaving)) {
      this.placeSaving = !0, this.requestUpdate();
      try {
        await ur(this.hass, this.vehicleId, e.id, { place_type: s }), await this.refreshAfterWrite(() => Y({ vehicleId: this.vehicleId, tripId: a }));
      } catch {
        this.fail(k(this.hass).loadError);
      } finally {
        this.placeSaving = !1, this.requestUpdate();
      }
    }
  }
  placeOptions(e) {
    const s = ["fuel_stop", "disposal_stop", "overnight", "destination", "break_stop"];
    return e && !s.includes(e) && s.push(e), s.map((a) => f`<option value=${a} ?selected=${a === e}>${Oe(a, this.hass)}</option>`);
  }
  editorKind = "";
  editorTripId = "";
  editorDirty = !1;
  discardPrompt = !1;
  tripSaving = !1;
  ratingSaving = !1;
  snapshot;
  loadError = "";
  actionError = "";
  tripTitle = "";
  destination = "";
  tripStartDate = "";
  tripEndDate = "";
  editingTripId = "";
  editingTripTitle = "";
  editingDestination = "";
  editingStartDate = "";
  editingEndDate = "";
  confirmingTripId = "";
  deletingTrip;
  confirmingExpenseId = "";
  amount = "";
  category = hi[0];
  expenseDate = "";
  expenseTime = "";
  expenseTimeEnabled = !1;
  activeTripId = "";
  selected = "";
  editingExpenseId = "";
  editingAmount = "";
  editingCategory = "other";
  expenseNote = "";
  editingExpenseNote = "";
  editingExpenseDate = "";
  editingExpenseTime = "";
  editingExpenseTimeEnabled = !1;
  expenseSavingId = "";
  expenseServices = [];
  editingExpenseServices = [];
  fuel = { amount: "", liters: "", price: "" };
  editingFuel = { amount: "", liters: "", price: "" };
  fuelManual = /* @__PURE__ */ new Set();
  editingFuelManual = /* @__PURE__ */ new Set();
  manualOccurredAt = "";
  manualStartLocation = "";
  manualEndLocation = "";
  manualDistanceKm = "";
  manualDurationMinutes = "";
  manualSaving = !1;
  editingDriveId = "";
  editingDriveOccurredAt = "";
  editingDriveStartLocation = "";
  editingDriveEndLocation = "";
  editingDriveDistanceKm = "";
  editingDriveDurationMinutes = "";
  driveSavingId = "";
  deletingDrive;
  deletingDriveTripId = "";
  gpxContent = "";
  gpxName = "";
  gpxPreview;
  gpxSelected = /* @__PURE__ */ new Set();
  gpxTripId = "";
  gpxBusy = !1;
  gpxError = "";
  pdfBusyTripId = "";
  vehicleName = "";
  placeName = "";
  placeType = "other";
  placeArrived = "";
  placeDeparted = "";
  placeLatitude = "";
  placeLongitude = "";
  placeDescription = "";
  placeAddress = "";
  placeWebsite = "";
  placeSaving = !1;
  editingPlaceId = "";
  confirmingPlaceId = "";
  ratingPlaceId = "";
  ratingOverall = "";
  ratingAccess = "";
  ratingSpace = "";
  ratingFacilities = "";
  ratingSurroundings = "";
  ratingText = "";
  interruptionDriveId = "";
  interruptionId = "";
  suggestionEditingId = "";
  suggestionName = "GPS-Stopp";
  suggestionType = "other";
  suggestionsBusy = !1;
  suggestionStatus = "";
  embeddedTripId() {
    return this.config.trip_id ?? "";
  }
  embeddedSection() {
    return this.config.journal_section ?? "all";
  }
  onActiveTripChanged = (e) => {
    const s = e.detail;
    s?.vehicleId !== this.vehicleId || s.tripId === this.activeTripId || (this.activeTripId = s.tripId, this.selected = "", this.refresh());
  };
  async refreshSuggestions(e) {
    if (!(!this.hass || this.suggestionsBusy)) {
      this.suggestionsBusy = !0, this.suggestionStatus = "", this.actionError = "", this.requestUpdate();
      try {
        const s = await yl(this.hass, this.vehicleId, e);
        if (await this.refreshAfterWrite()) {
          const a = this.snapshot?.stop_suggestions?.length ?? s.suggestions.length;
          this.suggestionStatus = a ? `Vorschläge aktualisiert: ${a}` : "Keine neuen offenen Vorschläge";
        }
      } catch {
        this.fail(k(this.hass).loadError);
      } finally {
        this.suggestionsBusy = !1, this.requestUpdate();
      }
    }
  }
  async acceptSuggestion(e, s) {
    if (this.hass) {
      if (this.suggestionEditingId !== e.id) {
        this.suggestionEditingId = e.id, this.suggestionName = "GPS-Stopp", this.suggestionType = "break_stop", this.requestUpdate();
        return;
      }
      try {
        await bl(this.hass, this.vehicleId, e.id, s, this.suggestionName, this.suggestionType), this.suggestionEditingId = "", await this.refreshAfterWrite(() => Y({ vehicleId: this.vehicleId, tripId: s }));
      } catch {
        this.fail(k(this.hass).loadError);
      }
    }
  }
  async dismissSuggestion(e, s) {
    if (this.hass)
      try {
        await xl(this.hass, this.vehicleId, e.id), await this.refreshAfterWrite(() => Y({ vehicleId: this.vehicleId, tripId: s }));
      } catch {
        this.fail(k(this.hass).loadError);
      }
  }
  resetPlaceForm() {
    this.placeName = "", this.placeType = "break_stop", this.placeArrived = "", this.placeDeparted = "", this.placeLatitude = "", this.placeLongitude = "", this.placeDescription = "", this.placeAddress = "", this.placeWebsite = "", this.editingPlaceId = "", this.interruptionDriveId = "", this.interruptionId = "";
  }
  nowLocalDateTime() {
    const e = /* @__PURE__ */ new Date(), s = (a) => String(a).padStart(2, "0");
    return `${e.getFullYear()}-${s(e.getMonth() + 1)}-${s(e.getDate())}T${s(e.getHours())}:${s(e.getMinutes())}`;
  }
  todayLocalDate() {
    return this.nowLocalDateTime().slice(0, 10);
  }
  openEditor(e, s) {
    this.editorKind = e, this.editorTripId = s, this.editorDirty = !1, this.discardPrompt = !1, this.actionError = "", this.requestUpdate();
  }
  markEditorDirty() {
    this.editorDirty = !0, this.discardPrompt = !1;
  }
  closeEditor(e = !1) {
    if (!e && this.editorDirty) {
      this.discardPrompt = !0, this.requestUpdate();
      return;
    }
    this.editorKind = "", this.editorTripId = "", this.editorDirty = !1, this.discardPrompt = !1, this.actionError = "", this.requestUpdate();
  }
  async onEditorUpdated() {
    const e = this.renderRoot.querySelector("dialog.editor-dialog");
    e && !e.open && e.showModal();
  }
  updated() {
    this.onEditorUpdated(), this.syncTripDeleteDialog(), this.syncDriveDeleteDialog();
  }
  syncDriveDeleteDialog() {
    const e = this.renderRoot.querySelector("dialog.drive-delete-dialog");
    e && (this.deletingDrive && !e.open && e.showModal(), !this.deletingDrive && e.open && e.close());
  }
  syncTripDeleteDialog() {
    const e = this.renderRoot.querySelector("dialog.trip-delete-dialog");
    e && (this.deletingTrip && !e.open && e.showModal(), !this.deletingTrip && e.open && e.close());
  }
  placePayload() {
    const e = (s) => s.trim() ? Number(s.replace(",", ".")) : void 0;
    return { name: this.placeName.trim(), place_type: this.placeType, category: this.placeType, drive_id: this.interruptionDriveId || void 0, occurred_at: new Date(this.placeArrived).toISOString(), arrived_at: new Date(this.placeArrived).toISOString(), departed_at: this.placeDeparted ? new Date(this.placeDeparted).toISOString() : void 0, latitude: e(this.placeLatitude), longitude: e(this.placeLongitude), address: this.placeAddress, description: this.placeDescription };
  }
  editPlace(e) {
    this.editingPlaceId = e.id, this.placeName = e.name, this.placeType = e.place_type || e.stop_type, this.placeArrived = e.arrived_at ? this.placeLocalDateTime(e.arrived_at) : this.placeLocalDateTime(e.occurred_at), this.placeDeparted = e.departed_at ? this.placeLocalDateTime(e.departed_at) : "", this.placeLatitude = e.latitude == null ? "" : String(e.latitude), this.placeLongitude = e.longitude == null ? "" : String(e.longitude), this.placeDescription = e.description || "", this.placeAddress = e.address || "", this.placeWebsite = e.website_url || "", this.openEditor("place-edit", this.activeTripId);
  }
  placeLocalDateTime(e) {
    const s = new Date(e), a = (o) => String(o).padStart(2, "0");
    return `${s.getFullYear()}-${a(s.getMonth() + 1)}-${a(s.getDate())}T${a(s.getHours())}:${a(s.getMinutes())}`;
  }
  async assignExistingInterruption(e, s = e.existing_place_id || "") {
    if (!(!this.hass || !s || this.placeSaving)) {
      this.placeSaving = !0;
      try {
        const a = (this.snapshot?.stops ?? []).find((g) => g.id === s), o = a?.place_kind || a?.place_type || a?.stop_type, c = e.existing_places?.find((g) => g.id === s), p = c?.place_kind || c?.place_type || c?.stop_type;
        await bn(this.hass, this.vehicleId, this.activeTripId, e.id, ["campsite", "rv_site", "wild_camp", "overnight"].includes(o || p || "") ? "overnight" : "stop", s), await this.refreshAfterWrite(() => Y({ vehicleId: this.vehicleId, tripId: this.activeTripId }));
      } catch {
        this.fail(k(this.hass).placeSaveError ?? k(this.hass).loadError);
      } finally {
        this.placeSaving = !1, this.requestUpdate();
      }
    }
  }
  startInterruption(e) {
    this.editingPlaceId = "", this.interruptionId = e.id, this.interruptionDriveId = e.previous_drive_id, this.placeName = "", this.placeType = "break_stop", this.placeArrived = this.placeLocalDateTime(e.started_at), this.placeDeparted = this.placeLocalDateTime(e.ended_at);
    const s = e.previous_end_point;
    this.placeLatitude = s ? String(s.latitude) : "", this.placeLongitude = s ? String(s.longitude) : "", this.placeDescription = "", this.placeAddress = "", this.placeWebsite = "", this.selected = this.activeTripId, this.openEditor("place-create", this.activeTripId);
  }
  async savePlace(e) {
    if (!this.hass || this.placeSaving || !this.placeArrived) return this.fail(k(this.hass).placeSaveError ?? k(this.hass).dateInvalid);
    this.placeSaving = !0, this.placeName.trim() || (this.placeName = Oe(this.placeType, this.hass));
    try {
      const s = this.placePayload();
      let a = this.editingPlaceId;
      a ? await ur(this.hass, this.vehicleId, a, s) : this.interruptionId ? a = (await Rr(this.hass, this.vehicleId, e, this.interruptionId, { name: this.placeName.trim(), place_type: this.placeType, overnight: ["campsite", "rv_site", "wild_camp", "overnight"].includes(this.placeType), address: this.placeAddress.trim(), description: this.placeDescription.trim(), website_url: this.placeWebsite.trim() || void 0 })).stop_id : a = (await Or(this.hass, this.vehicleId, e, s)).stop_id, !this.interruptionId && ["campsite", "rv_site", "wild_camp", "overnight"].includes(this.placeType) && await gl(this.hass, this.vehicleId, a, { place_kind: this.placeType, website_url: this.placeWebsite }), this.resetPlaceForm(), this.closeEditor(!0), await this.refreshAfterWrite(() => Y({ vehicleId: this.vehicleId, tripId: e }));
    } catch {
      this.fail(k(this.hass).placeSaveError ?? k(this.hass).loadError);
    } finally {
      this.placeSaving = !1, this.requestUpdate();
    }
  }
  async removePlace(e, s) {
    if (!(!this.hass || this.placeSaving)) {
      if (this.confirmingPlaceId !== e.id) {
        this.confirmingPlaceId = e.id, this.requestUpdate();
        return;
      }
      this.placeSaving = !0;
      try {
        await ml(this.hass, this.vehicleId, e.id), this.confirmingPlaceId = "", await this.refreshAfterWrite(() => Y({ vehicleId: this.vehicleId, tripId: s }));
      } catch {
        this.fail(k(this.hass).placeDeleteError ?? k(this.hass).loadError);
      } finally {
        this.placeSaving = !1, this.requestUpdate();
      }
    }
  }
  async saveRating(e, s) {
    if (!this.hass || this.ratingSaving) return;
    const a = [this.ratingOverall, this.ratingAccess, this.ratingSpace, this.ratingFacilities, this.ratingSurroundings];
    if (!this.ratingOverall && !this.ratingText.trim()) {
      await this.removeRating(e, s), this.closeEditor(!0);
      return;
    }
    if (a.slice(1).some((o) => o && (!/^\d$/.test(o) || Number(o) < 1 || Number(o) > 5))) return this.fail(k(this.hass).ratingInvalid ?? k(this.hass).dateInvalid);
    this.ratingSaving = !0;
    try {
      await vl(this.hass, this.vehicleId, e, { overall: this.ratingOverall ? Number(this.ratingOverall) : null, large_rv_access: this.ratingAccess ? Number(this.ratingAccess) : void 0, space_maneuvering: this.ratingSpace ? Number(this.ratingSpace) : void 0, facilities: this.ratingFacilities ? Number(this.ratingFacilities) : void 0, surroundings: this.ratingSurroundings ? Number(this.ratingSurroundings) : void 0, review_text: this.ratingText }), this.ratingPlaceId = "", this.closeEditor(!0), await this.refreshAfterWrite(() => Y({ vehicleId: this.vehicleId, tripId: s }));
    } catch {
      this.fail(k(this.hass).ratingSaveError ?? k(this.hass).loadError);
    } finally {
      this.ratingSaving = !1, this.requestUpdate();
    }
  }
  async removeRating(e, s) {
    if (!(!this.hass || this.ratingSaving)) {
      this.ratingSaving = !0;
      try {
        await _l(this.hass, this.vehicleId, e), this.ratingPlaceId = "", await this.refreshAfterWrite(() => Y({ vehicleId: this.vehicleId, tripId: s }));
      } catch {
        this.fail(k(this.hass).ratingSaveError ?? k(this.hass).loadError);
      } finally {
        this.ratingSaving = !1, this.requestUpdate();
      }
    }
  }
  startRating(e) {
    this.ratingPlaceId = e.id, this.ratingOverall = e.rating_overall ? String(e.rating_overall) : "", this.ratingAccess = e.large_rv_access ? String(e.large_rv_access) : "", this.ratingSpace = e.space_maneuvering ? String(e.space_maneuvering) : "", this.ratingFacilities = e.facilities ? String(e.facilities) : "", this.ratingSurroundings = e.surroundings ? String(e.surroundings) : "", this.ratingText = e.review_text || "", this.openEditor("rating-edit", this.activeTripId);
  }
  connectedCallback() {
    super.connectedCallback(), window.addEventListener(Tt, this.onActiveTripChanged), this.refresh();
  }
  disconnectedCallback() {
    window.removeEventListener(Tt, this.onActiveTripChanged), super.disconnectedCallback();
  }
  onHassConnectionChanged() {
    this.refresh();
  }
  onConfigChanged() {
    this.refresh();
  }
  async refresh() {
    if (!this.hass || !this.vehicleId) return !1;
    try {
      const e = this.embeddedTripId() || wi(this.vehicleId);
      this.activeTripId || (this.activeTripId = e);
      const s = !this.config.journal_section;
      let a = await zt(this.hass, this.vehicleId, this.activeTripId || void 0, s);
      const o = a.trips.find((c) => c.id === this.activeTripId) ?? a.trips.find((c) => c.status === "active") ?? a.trips[0];
      o && this.activeTripId !== o.id ? (this.activeTripId = o.id, this.embeddedTripId() || Zt({ vehicleId: this.vehicleId, tripId: this.activeTripId, source: "manager" }), a = await zt(this.hass, this.vehicleId, this.activeTripId, s)) : o && !this.embeddedTripId() && Zt({ vehicleId: this.vehicleId, tripId: o.id, source: "manager" }), this.snapshot = a, this.placeLabels.clear();
      for (const c of yn(a.stops ?? [], this.hass))
        c.items.forEach((p, g) => this.placeLabels.set(p.id, c.title + " · " + (g + 1)));
      try {
        const c = await xi(this.hass);
        this.vehicleName = c.find((p) => p.vehicle_id === this.vehicleId)?.name || "";
      } catch {
        this.vehicleName = "";
      }
      return this.loadError = "", this.actionError = "", this.requestUpdate(), !0;
    } catch {
      return this.loadError = k(this.hass).loadError, this.requestUpdate(), !1;
    }
  }
  fail(e) {
    this.actionError = e, this.requestUpdate();
  }
  async refreshAfterWrite(e) {
    return await this.refresh() ? (e?.(), !0) : (this.actionError = k(this.hass).savedRefreshError, this.requestUpdate(), !1);
  }
  async readGPX(e) {
    const s = e.currentTarget.files?.[0];
    if (!(!s || !this.hass)) {
      this.gpxBusy = !0, this.gpxError = "", this.gpxPreview = void 0, this.gpxName = s.name;
      try {
        const a = new Uint8Array(await s.arrayBuffer());
        let o = "";
        a.forEach((c) => {
          o += String.fromCharCode(c);
        }), this.gpxContent = btoa(o), this.gpxPreview = await kl(this.hass, this.vehicleId, this.gpxContent), this.gpxSelected = new Set(this.gpxPreview.drives.map((c) => c.key)), this.gpxTripId = this.activeTripId;
      } catch {
        this.gpxError = k(this.hass).gpxAnalyzeError;
      } finally {
        this.gpxBusy = !1, this.requestUpdate();
      }
    }
  }
  async confirmGPX() {
    if (!(!this.hass || !this.gpxPreview || this.gpxBusy || this.gpxPreview.conflicts.duplicate_file)) {
      this.gpxBusy = !0, this.gpxError = "";
      try {
        const e = this.gpxTripId || void 0;
        await Tl(this.hass, this.vehicleId, this.gpxContent, this.gpxPreview.file_hash, [...this.gpxSelected], e), this.gpxPreview = void 0, this.gpxContent = "", this.gpxSelected.clear(), this.gpxTripId = "", this.actionError = "", await this.refreshAfterWrite(() => Y({ vehicleId: this.vehicleId, tripId: e ?? "" }));
      } catch {
        this.gpxError = k(this.hass).gpxImportError;
      } finally {
        this.gpxBusy = !1, this.requestUpdate();
      }
    }
  }
  setExpenseAmount(e) {
    this.amount = e, this.fuel = cn(this.fuel, "amount", e, this.fuelManual), this.requestUpdate();
  }
  setEditingExpenseAmount(e) {
    this.editingAmount = e, this.requestUpdate();
  }
  setExpenseCategory(e) {
    if (!Yo(e)) return this.fail(k(this.hass).categoryInvalid);
    this.category = e, this.matchExpensePlace(), e !== "fuel" && (this.fuel = { amount: this.amount, liters: "", price: "" }), this.requestUpdate();
  }
  setEditingExpenseCategory(e) {
    if (!e.trim()) return this.fail(k(this.hass).categoryInvalid);
    this.editingCategory = e, e !== "fuel" && (this.editingFuel = { amount: this.editingAmount, liters: "", price: "" }), this.requestUpdate();
  }
  setFuel(e, s, a) {
    a ? this.editingFuel = cn(this.editingFuel, e, s, this.editingFuelManual) : (this.fuel = cn(this.fuel, e, s, this.fuelManual), this.amount = this.fuel.amount), this.markEditorDirty();
  }
  gpxPeriod() {
    const e = (this.gpxPreview?.points ?? []).map((s) => s.recorded_at).sort();
    return e.length ? { start: e[0], end: e[e.length - 1] } : void 0;
  }
  gpxSelectedDistanceKm() {
    return (this.gpxPreview?.drives ?? []).filter((e) => this.gpxSelected.has(e.key)).reduce((e, s) => e + s.distance_m, 0) / 1e3;
  }
  gpxTripPeriodWarning(e) {
    const s = this.gpxPeriod();
    if (!s || !e || !e.start_date && !e.end_date) return !1;
    const a = s.start.slice(0, 10), o = s.end.slice(0, 10);
    return !!(e.start_date && a < e.start_date || e.end_date && o > e.end_date);
  }
  async addTrip() {
    if (this.hass) {
      if (this.tripStartDate && this.tripEndDate && this.tripEndDate < this.tripStartDate) return this.fail(k(this.hass).dateInvalid);
      if (!this.tripSaving) {
        this.tripSaving = !0, this.requestUpdate();
        try {
          const s = (await ol(this.hass, this.vehicleId, this.tripTitle.trim() || this.defaultTitle(), this.tripStartDate, this.tripEndDate, this.destination, this.routeStart.trim(), this.routeEnd.trim())).trip_id;
          this.actionError = "", this.tripTitle = "", this.destination = "", this.tripStartDate = "", this.tripEndDate = "", this.closeEditor(!0), await this.refreshAfterWrite(() => {
            Y({ vehicleId: this.vehicleId, tripId: s ?? this.activeTripId }), this.dispatchEvent(new CustomEvent("trip-created", { detail: { tripId: s }, bubbles: !0, composed: !0 }));
          });
        } catch {
          this.fail(k(this.hass).tripCreateError);
        } finally {
          this.tripSaving = !1, this.requestUpdate();
        }
      }
    }
  }
  startTripCreate() {
    this.routeStart = this.routeEnd = "", this.tripTitle = "", this.destination = "", this.tripStartDate = "", this.tripEndDate = "", this.openEditor("trip-create", this.activeTripId);
  }
  openTripCreate() {
    this.startTripCreate();
  }
  startTripEdit(e) {
    this.routeStart = e.route_start || "", this.routeEnd = e.route_end || "", this.editingTripId = e.id, this.editingTripTitle = e.title, this.editingDestination = e.destination || "", this.editingStartDate = e.start_date || "", this.editingEndDate = e.end_date || "", this.openEditor("trip-edit", e.id);
  }
  cancelTripEdit() {
    this.editingTripId = "", this.closeEditor();
  }
  async saveTrip(e) {
    if (!this.hass || this.tripSaving || !this.editingTripTitle.trim()) return this.fail(k(this.hass).tripEditError);
    if (this.editingStartDate && this.editingEndDate && this.editingEndDate < this.editingStartDate) return this.fail(k(this.hass).dateInvalid);
    this.tripSaving = !0, this.requestUpdate();
    try {
      await cr(this.hass, this.vehicleId, e.id, { route_start: this.routeStart.trim(), route_end: this.routeEnd.trim(), title: this.editingTripTitle, destination: this.editingDestination, start_date: this.editingStartDate, end_date: this.editingEndDate }), this.actionError = "", this.editingTripId = "", this.closeEditor(!0), await this.refreshAfterWrite(() => Y({ vehicleId: this.vehicleId, tripId: e.id }));
    } catch {
      this.fail(k(this.hass).tripEditError);
    } finally {
      this.tripSaving = !1, this.requestUpdate();
    }
  }
  removeTrip(e) {
    const s = this.snapshot?.trips.find((a) => a.id === e);
    s && (this.deletingTrip = s, this.requestUpdate());
  }
  cancelTripDelete() {
    this.deletingTrip = void 0, this.requestUpdate();
  }
  async confirmTripDelete() {
    if (!this.hass || !this.deletingTrip) return;
    const e = this.deletingTrip.id;
    try {
      await ll(this.hass, this.vehicleId, e), this.deletingTrip = void 0, this.selected === e && (this.selected = ""), this.activeTripId === e && (this.activeTripId = ""), await this.refreshAfterWrite(() => Y({ vehicleId: this.vehicleId, tripId: e }));
    } catch {
      this.fail(k(this.hass).tripDeleteError);
    }
  }
  async changeStatus(e, s) {
    if (this.hass)
      try {
        await Mr(this.hass, this.vehicleId, e, s), this.actionError = "", await this.refreshAfterWrite(() => Y({ vehicleId: this.vehicleId, tripId: e }));
      } catch {
        this.fail(k(this.hass).statusError);
      }
  }
  async setJournalComplete(e) {
    if (!(!this.hass || this.tripSaving || e.status !== "completed")) {
      this.tripSaving = !0, this.requestUpdate();
      try {
        await cr(this.hass, this.vehicleId, e.id, { journal_complete: !e.journal_completed_at }), this.actionError = "", await this.refreshAfterWrite(() => Y({ vehicleId: this.vehicleId, tripId: e.id }));
      } catch {
        this.fail(k(this.hass).statusError);
      } finally {
        this.tripSaving = !1, this.requestUpdate();
      }
    }
  }
  switchTrip() {
    this.dispatchEvent(new CustomEvent("trip-switch", { bubbles: !0, composed: !0 }));
  }
  renderTripActions(e, s) {
    return f`<section class="trip-actions" aria-label=${e.tripActions ?? "Reiseaktionen"}><div class="trip-actions-grid">
      ${s.status === "planned" ? f`<button type="button" class="trip-action trip-action-primary" data-trip-action="start" @click=${() => this.changeStatus(s.id, "active")}>${e.start}</button>` : ""}
      ${s.status === "active" ? f`<button type="button" class="trip-action trip-action-secondary" data-trip-action="pause" @click=${() => this.changeStatus(s.id, "paused")}>${e.pause}</button><button type="button" class="trip-action trip-action-secondary" data-trip-action="complete" @click=${() => this.changeStatus(s.id, "completed")}>${e.complete}</button>` : ""}
      ${s.status === "paused" ? f`<button type="button" class="trip-action trip-action-primary" data-trip-action="resume" @click=${() => this.changeStatus(s.id, "active")}>${e.resume}</button><button type="button" class="trip-action trip-action-secondary" data-trip-action="complete" @click=${() => this.changeStatus(s.id, "completed")}>${e.complete}</button>` : ""}
      ${s.status === "completed" ? f`<button type="button" class="trip-action trip-action-primary" data-trip-action="journal" ?disabled=${this.tripSaving} @click=${() => this.setJournalComplete(s)}>${s.journal_completed_at ? this.de ? "Einträge wieder öffnen" : "Reopen entries" : this.de ? "Einträge vollständig" : "Mark entries complete"}</button>
      <button type="button" class="trip-action trip-action-secondary" data-trip-action="reactivate" @click=${() => this.changeStatus(s.id, "active")}>${e.tripReactivate ?? e.resume}</button>` : ""}
      <button type="button" class="trip-action trip-action-secondary" data-trip-action="edit" @click=${() => this.startTripEdit(s)}>${e.edit}</button>
      <button type="button" class="trip-action trip-action-secondary" data-trip-action="switch" @click=${() => this.switchTrip()}>${e.journalClose ?? "Reise wechseln"}</button>
    </div><div class="trip-delete-action"><button type="button" class="trip-action danger" data-trip-action="delete" @click=${() => this.removeTrip(s.id)}>${e.remove}</button></div></section>${this.renderTripDeleteDialog(e)}`;
  }
  renderTripDeleteDialog(e) {
    return this.deletingTrip ? f`<dialog class="trip-delete-dialog" aria-labelledby="trip-delete-title" @cancel=${(s) => {
      s.preventDefault(), this.cancelTripDelete();
    }}><form method="dialog" @submit=${(s) => {
      s.preventDefault(), this.confirmTripDelete();
    }}><h3 id="trip-delete-title">${e.tripDeleteTitle ?? "Reise löschen?"}</h3><p>${e.tripDeleteConfirm ?? "Die Reise wird gelöscht."}</p><ul><li>${e.tripDeleteDrives ?? "Zugeordnete Fahrten bleiben erhalten."}</li><li>${e.tripDeleteLinkedData ?? "Kosten und Orte bleiben erhalten, verlieren aber ihre Reisezuordnung."}</li></ul><div class="dialog-actions"><button type="button" class="secondary" @click=${() => this.cancelTripDelete()}>${e.cancel}</button><button type="submit" class="danger">${e.remove}</button></div></form></dialog>` : "";
  }
  async assignDrive(e, s) {
    if (this.hass)
      try {
        await dl(this.hass, this.vehicleId, e, [s]), this.actionError = "", await this.refreshAfterWrite(() => Y({ vehicleId: this.vehicleId, tripId: e }));
      } catch {
        this.fail(k(this.hass).driveAssignError);
      }
  }
  async unassignDrive(e, s) {
    if (this.hass)
      try {
        await hl(this.hass, this.vehicleId, e, s), this.actionError = "", await this.refreshAfterWrite(() => Y({ vehicleId: this.vehicleId, tripId: e }));
      } catch {
        this.fail(k(this.hass).driveAssignError);
      }
  }
  toggleTripDetails(e) {
    this.selected = this.selected === e ? "" : e, this.selected ? (this.activeTripId = e, Zt({ vehicleId: this.vehicleId, tripId: e, source: "manager" }), this.refresh()) : this.requestUpdate();
  }
  async addManualDrive(e) {
    if (!this.hass || this.manualSaving) return;
    const s = Number(this.manualDistanceKm.replace(",", ".")), a = this.manualDurationMinutes ? Number(this.manualDurationMinutes) : void 0;
    if (!this.manualOccurredAt || !this.manualStartLocation.trim() || !this.manualEndLocation.trim() || !Number.isFinite(s) || s < 0 || a !== void 0 && (!Number.isInteger(a) || a < 0)) return this.fail(k(this.hass).dateInvalid);
    this.manualSaving = !0;
    try {
      await cl(this.hass, this.vehicleId, { trip_id: e, occurred_at: new Date(this.manualOccurredAt).toISOString(), start_location: this.manualStartLocation, end_location: this.manualEndLocation, distance_km: s, ...a === void 0 ? {} : { duration_minutes: a } }), this.actionError = "", this.manualStartLocation = "", this.manualEndLocation = "", this.manualDistanceKm = "", this.manualDurationMinutes = "", this.closeEditor(!0), await this.refreshAfterWrite(() => Y({ vehicleId: this.vehicleId, tripId: e }));
    } catch {
      this.fail(k(this.hass).driveCreateError);
    } finally {
      this.manualSaving = !1, this.requestUpdate();
    }
  }
  localDateTime(e) {
    const s = new Date(e), a = (o) => String(o).padStart(2, "0");
    return `${s.getFullYear()}-${a(s.getMonth() + 1)}-${a(s.getDate())}T${a(s.getHours())}:${a(s.getMinutes())}`;
  }
  startManualDriveCreate(e) {
    this.manualOccurredAt = this.nowLocalDateTime(), this.manualStartLocation = "", this.manualEndLocation = "", this.manualDistanceKm = "", this.manualDurationMinutes = "", this.openEditor("drive-create", e);
  }
  startManualDriveEdit(e) {
    this.editingDriveId = e.id, this.editingDriveOccurredAt = this.localDateTime(e.started_at), this.editingDriveStartLocation = e.start_label || "", this.editingDriveEndLocation = e.end_label || "", this.editingDriveDistanceKm = (e.distance_m / 1e3).toFixed(1), this.editingDriveDurationMinutes = e.duration_seconds ? String(Math.round(e.duration_seconds / 60)) : "", this.openEditor("drive-edit", e.trip_id || this.activeTripId);
  }
  cancelManualDriveEdit() {
    this.editingDriveId = "", this.closeEditor();
  }
  async saveManualDrive(e, s) {
    if (!this.hass || this.driveSavingId) return;
    const a = Number(this.editingDriveDistanceKm.replace(",", ".")), o = this.editingDriveDurationMinutes ? Number(this.editingDriveDurationMinutes) : void 0;
    if (!this.editingDriveOccurredAt || !this.editingDriveStartLocation.trim() || !this.editingDriveEndLocation.trim() || !Number.isFinite(a) || a < 0 || o !== void 0 && (!Number.isInteger(o) || o < 0)) return this.fail(k(this.hass).dateInvalid);
    this.driveSavingId = e.id;
    try {
      await ul(this.hass, this.vehicleId, e.id, { occurred_at: new Date(this.editingDriveOccurredAt).toISOString(), start_location: this.editingDriveStartLocation, end_location: this.editingDriveEndLocation, distance_km: a, ...o === void 0 ? {} : { duration_minutes: o } }), this.actionError = "", this.editingDriveId = "", this.closeEditor(!0), await this.refreshAfterWrite(() => Y({ vehicleId: this.vehicleId, tripId: s }));
    } catch {
      this.fail(k(this.hass).driveEditError);
    } finally {
      this.driveSavingId = "", this.requestUpdate();
    }
  }
  async removeManualDrive(e, s) {
    const a = (this.snapshot?.drives ?? []).find((o) => o.id === s) ?? (this.snapshot?.available_drives ?? []).find((o) => o.id === s);
    a && this.openDriveDeleteDialog(a, e);
  }
  openDriveDeleteDialog(e, s) {
    this.deletingDrive = e, this.deletingDriveTripId = s, this.requestUpdate();
  }
  closeDriveDeleteDialog() {
    this.deletingDrive = void 0, this.deletingDriveTripId = "", this.requestUpdate();
  }
  async confirmDriveDelete() {
    if (!this.hass || !this.deletingDrive || this.driveSavingId) return;
    const e = this.deletingDrive, s = this.deletingDriveTripId;
    this.driveSavingId = e.id;
    try {
      await zr(this.hass, this.vehicleId, e.id), this.closeDriveDeleteDialog(), this.actionError = "", await this.refreshAfterWrite(() => Y({ vehicleId: this.vehicleId, tripId: s }));
    } catch {
      this.fail(k(this.hass).driveDeleteError ?? k(this.hass).loadError);
    } finally {
      this.driveSavingId = "", this.requestUpdate();
    }
  }
  async addExpense(e) {
    if (!this.hass || this.expenseSavingId) return;
    const s = k(this.hass), a = this.category === "fuel" ? fr(this.fuel) : { amount_minor: or(this.amount) };
    if (a.amount_minor === void 0) return this.fail(s.amountInvalid);
    const o = this.expenseDate || this.todayLocalDate();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(o)) return this.fail(s.dateInvalid);
    this.expenseSavingId = "__create__";
    try {
      await pl(this.hass, this.vehicleId, e, { place_id: this.expensePlace || void 0, occurred_on: o, ...this.expenseTimeEnabled && this.expenseTime ? { occurred_time: this.expenseTime } : {}, category: this.category, services: this.category === "water_waste" ? this.expenseServices : [], currency: "EUR", note: this.expenseNote.trim() || void 0, ...a }), this.actionError = "", this.amount = "", this.expenseNote = "", this.closeEditor(!0), await this.refreshAfterWrite(() => dn({ vehicleId: this.vehicleId, tripId: e }));
    } catch {
      this.fail(s.expenseCreateError);
    } finally {
      this.expenseSavingId = "", this.requestUpdate();
    }
  }
  startExpenseCreate(e, s) {
    if (this.fixedPlace = !!s, this.expensePlace = s?.id || "", this.amount = "", this.expenseNote = "", this.expenseServices = [], this.fuel = { amount: "", liters: "", price: "" }, this.fuelManual = /* @__PURE__ */ new Set(), this.category = hi[0], this.expenseDate = this.todayLocalDate(), this.expenseTime = "", this.expenseTimeEnabled = !1, s) {
      this.expenseDate = this.placeLocalDateTime(s.arrived_at || s.occurred_at).slice(0, 10);
      const a = s.place_kind || s.place_type || s.stop_type;
      this.category = a === "disposal_stop" ? "water_waste" : a === "fuel_stop" ? "fuel" : ["overnight", "campsite", "rv_site", "wild_camp"].includes(a) ? "camping" : a === "destination" ? "activities" : "other";
    }
    this.matchExpensePlace(), this.openEditor("expense-create", e);
  }
  startExpenseEdit(e) {
    this.expensePlace = e.place_id || e.stay_id || "", this.editingExpenseId = e.id, this.editingAmount = (e.amount_minor / 100).toFixed(2), this.editingCategory = Ko(e.category), this.editingExpenseServices = [...e.services ?? []], this.editingExpenseNote = e.note ?? "", this.editingFuel = { amount: this.editingAmount, liters: e.fuel_liters == null ? "" : String(e.fuel_liters), price: e.fuel_price_per_liter == null ? "" : String(e.fuel_price_per_liter) }, this.editingFuelManual = /* @__PURE__ */ new Set(["amount", ...e.fuel_liters == null ? [] : ["liters"], ...e.fuel_price_per_liter == null ? [] : ["price"]]), this.editingExpenseDate = e.occurred_on ?? "", this.editingExpenseTime = e.occurred_time ?? "", this.editingExpenseTimeEnabled = !!e.occurred_time, this.openEditor("expense-edit", e.trip_id ?? this.activeTripId);
  }
  cancelExpenseEdit() {
    this.editingExpenseId = "", this.editingAmount = "", this.editingCategory = "other", this.editingExpenseServices = [], this.editingExpenseNote = "", this.editingExpenseDate = "", this.editingExpenseTime = "", this.editingExpenseTimeEnabled = !1, this.closeEditor();
  }
  async saveExpense(e) {
    if (!this.hass || this.expenseSavingId) return;
    const s = k(this.hass), a = this.editingCategory === "fuel" ? fr(this.editingFuel) : { amount_minor: or(this.editingAmount) };
    if (a.amount_minor === void 0) return this.fail(s.amountInvalid);
    if (!this.editingCategory.trim()) return this.fail(s.categoryInvalid);
    if (this.editingExpenseDate && !/^\d{4}-\d{2}-\d{2}$/.test(this.editingExpenseDate)) return this.fail(s.dateInvalid);
    this.expenseSavingId = e.id;
    try {
      await fl(this.hass, this.vehicleId, e.id, { place_id: this.expensePlace || null, category: this.editingCategory, services: this.editingCategory === "water_waste" ? this.editingExpenseServices : [], note: this.editingExpenseNote.trim() || null, ...this.editingExpenseDate ? { occurred_on: this.editingExpenseDate } : {}, occurred_time: this.editingExpenseTimeEnabled && this.editingExpenseTime ? this.editingExpenseTime : null, ...a }), this.actionError = "", this.editingExpenseId = "", this.closeEditor(!0), await this.refreshAfterWrite(() => dn({ vehicleId: this.vehicleId, tripId: e.trip_id ?? this.activeTripId }));
    } catch {
      this.fail(s.expenseEditError);
    } finally {
      this.expenseSavingId = "", this.requestUpdate();
    }
  }
  async removeExpense(e) {
    if (!(!this.hass || this.expenseSavingId)) {
      if (this.confirmingExpenseId !== e) {
        this.confirmingExpenseId = e, this.requestUpdate();
        return;
      }
      this.expenseSavingId = e;
      try {
        await wl(this.hass, this.vehicleId, e), this.confirmingExpenseId = "", this.actionError = "", await this.refreshAfterWrite(() => dn({ vehicleId: this.vehicleId, tripId: this.activeTripId }));
      } catch {
        this.fail(k(this.hass).expenseDeleteError);
      } finally {
        this.expenseSavingId = "", this.requestUpdate();
      }
    }
  }
  categoryOptions(e) {
    const s = [...hi];
    return e && !s.includes(e) && s.unshift(e), s;
  }
  async downloadPdf(e) {
    if (!(!this.hass || this.pdfBusyTripId)) {
      this.pdfBusyTripId = e.id, this.actionError = "", this.requestUpdate();
      try {
        const s = await $l(this.hass, this.vehicleId, e.id), a = atob(s.pdf_base64), o = Uint8Array.from(a, (g) => g.charCodeAt(0)), c = URL.createObjectURL(new Blob([o], { type: s.content_type })), p = document.createElement("a");
        p.href = c, p.download = s.filename, p.click(), window.setTimeout(() => URL.revokeObjectURL(c), 1e3);
      } catch {
        this.fail(k(this.hass).pdfExportError);
      } finally {
        this.pdfBusyTripId = "", this.requestUpdate();
      }
    }
  }
  renderExpense(e, s) {
    const a = e.occurred_on ? `${de(e.occurred_on, this.hass)}${e.occurred_time ? ` ${e.occurred_time}` : ""}` : s.expenseDateUnknown ?? "Ausgabendatum unbekannt";
    return f`<div class="expense-row"><div class="expense-info"><span class="expense-date">${a}</span>${(this.snapshot?.stops ?? []).filter((o) => o.id === (e.place_id || e.stay_id)).map((o) => f`<span class="muted">${this.placeLabel(o)}</span>`)}<strong>${hn(e.category, this.hass)}</strong><span class="expense-amount">${ft(e.amount_minor, e.currency, this.hass)}</span>${e.tank_event_id ? f`<span class="linked-label">Mit Tankbuch verknüpft</span>` : ""}${e.category === "water_waste" && e.services?.length ? f`<span class="expense-services">${e.services.map((o) => ar(o, this.hass)).join(" · ")}</span>` : ""}${e.category === "fuel" && (e.fuel_liters != null || e.fuel_price_per_liter != null) ? f`<span class="fuel-details">${e.fuel_liters == null ? "" : `${e.fuel_liters.toFixed(3)} l`}${e.fuel_liters != null && e.fuel_price_per_liter != null ? " · " : ""}${e.fuel_price_per_liter == null ? "" : `${e.fuel_price_per_liter.toFixed(3)} €/l`}</span>` : ""}${e.note ? f`<span class="expense-note">${e.note}</span>` : ""}</div><span class="actions expense-actions"><button type="button" class="link" @click=${() => this.startExpenseEdit(e)} ?disabled=${!!this.expenseSavingId}>${s.edit}</button><button type="button" class="link" @click=${() => this.removeExpense(e.id)}>${this.confirmingExpenseId === e.id ? s.confirmDelete : s.remove}</button></span></div>`;
  }
  renderDrive(e, s, a) {
    const o = e.source === "manual" ? a.sourceManual : e.source === "gpx" ? a.sourceGpx ?? a.sourceGps : a.sourceGps, c = `${a.driveStart}: ${W(e.started_at, this.hass)} · ${a.driveEnd}: ${e.ended_at ? W(e.ended_at, this.hass) : "–"}`, p = e.trip_id === s ? f`<button type="button" class="link" @click=${() => this.unassignDrive(s, e.id)}>${a.unassign}</button>` : f`<button type="button" class="link" @click=${() => this.assignDrive(s, e.id)}>${a.assign}</button>`, g = f`${e.source === "manual" ? f`<button type="button" class="link" @click=${() => this.startManualDriveEdit(e)} ?disabled=${!!this.driveSavingId}>${a.edit}</button>` : ""}<button type="button" class="link danger-link" @click=${() => this.openDriveDeleteDialog(e, s)} ?disabled=${!!this.driveSavingId}>${a.driveDelete ?? a.remove}</button>`;
    return f`<div class="drive-row"><div><strong>${o}</strong> · ${c}${e.start_label || e.end_label ? f`<br><span class="muted">${e.start_label || "–"} → ${e.end_label || "–"}</span>` : ""}<br><span class="muted">${(e.distance_m / 1e3).toFixed(1)} km · ${e.duration_seconds ? kt(e.duration_seconds, this.hass) : "–"} · ${e.assignment_status === "assigned" ? a.assignedDrives : a.freeDrives}</span></div><span class="actions">${g}${p}</span></div>`;
  }
  renderDriveDeleteDialog(e) {
    const s = this.deletingDrive, o = (this.hass?.locale?.language ?? "").toLowerCase().startsWith("de") ? { title: "Fahrt löschen?", question: "Möchtest du diese Fahrt wirklich löschen?", date: "Datum", distance: "Entfernung", effects: "Die Fahrt wird entfernt. GPS-Rohpunkte, Kosten, Aufenthalte und Reisen bleiben erhalten; dieselbe Fahrt wird nicht automatisch neu erzeugt.", confirm: "Fahrt löschen" } : { title: "Delete drive?", question: "Do you really want to delete this drive?", date: "Date", distance: "Distance", effects: "The drive is removed. Raw GPS points, costs, stays, and trips remain; the same drive will not be recreated automatically.", confirm: "Delete drive" };
    return f`<dialog class="drive-delete-dialog" @cancel=${(c) => {
      c.preventDefault(), this.closeDriveDeleteDialog();
    }}><form method="dialog" @submit=${(c) => {
      c.preventDefault(), this.confirmDriveDelete();
    }}><h3>${o.title}</h3>${s ? f`<p>${o.question}</p><dl><dt>${o.date}</dt><dd>${W(s.started_at, this.hass)}</dd><dt>${e.driveStart ?? "Start"}</dt><dd>${W(s.started_at, this.hass)}</dd><dt>${e.driveEnd ?? "Ende"}</dt><dd>${s.ended_at ? W(s.ended_at, this.hass) : "–"}</dd><dt>${o.distance}</dt><dd>${(s.distance_m / 1e3).toFixed(1)} km</dd></dl><p class="muted">${o.effects}</p>` : ""}<div class="dialog-actions"><button type="button" class="secondary" @click=${() => this.closeDriveDeleteDialog()}>${e.cancel}</button><button type="submit" class="danger" ?disabled=${!!this.driveSavingId}>${this.driveSavingId ? e.saving : o.confirm}</button></div></form></dialog>`;
  }
  renderInterruptions(e, s) {
    const a = (this.snapshot?.interruptions ?? []).filter((o) => o.status === "unassigned");
    return f`<section class="place-section"><details open><summary><strong>${e.unassignedInterruptions ?? "Nicht zugeordnete Fahrtunterbrechungen"}</strong><span>${a.length}</span></summary>${a.length ? a.map((o) => f`<article class="interruption-row"><div class="interruption-copy"><strong>${W(o.started_at, this.hass)} → ${W(o.ended_at, this.hass)}</strong><span class="muted">${kt(o.duration_seconds, this.hass)} · ${e.interruptionUnconfirmed ?? "Nicht als Aufenthalt nachgewiesen"}</span>${o.existing_places?.length ? f`<span class="candidate-label">Vorhandener Aufenthalt: ${o.existing_places.map((c) => c.name).join(", ")}</span>` : ""}</div><div class="actions compact-actions">${o.existing_places?.map((c) => f`<button type="button" class="link" @click=${() => {
      this.assignExistingInterruption(o, c.id);
    }} ?disabled=${this.placeSaving}>${e.assign ?? "Zuordnen"}: ${c.name}</button>`)}<button type="button" @click=${() => this.startInterruption(o)}>${e.recordInterruption ?? "Neuen Aufenthalt erfassen"}</button></div></article>`) : f`<p class="muted">${e.noPlaces ?? "Keine Unterbrechungen zwischen Fahrten."}</p>`}</details></section>`;
  }
  renderGpx(e, s, a) {
    const o = !!this.embeddedTripId(), c = s.find((u) => u.id === this.gpxTripId), p = this.gpxPeriod(), g = this.gpxTripPeriodWarning(c);
    return f`<section class="gpx-import gpx-explicit"><h3>${e.gpxImport}</h3><p class="muted"><strong>${o ? e.gpxTargetTrip ?? "Reise" : e.gpxVehicle}:</strong> ${o ? c?.title || "" : this.vehicleName || e.editorVehicle}</p>${o ? "" : f`<label>${e.gpxTargetTrip}<select aria-label=${e.gpxTargetTrip} .value=${this.gpxTripId} @change=${(u) => {
      this.gpxTripId = u.currentTarget.value, this.requestUpdate();
    }}><option value="">${e.gpxNoTrip}</option>${s.map((u) => f`<option value=${u.id}>${u.title} · ${ce(u.status, this.hass)} · ${Mt(u, this.hass) || e.period}</option>`)}</select></label>`}<input type="file" accept=".gpx,application/gpx+xml,application/xml" @change=${(u) => this.readGPX(u)} ?disabled=${this.gpxBusy}><p class="muted">${this.gpxName || e.gpxPrivacy}</p>${this.gpxError ? f`<p class="error" role="alert">${this.gpxError}</p>` : ""}${a ? f`<div class="gpx-preview"><strong>${a.drives.length} ${e.gpxSections}, ${a.points.length} ${e.gpxPoints}</strong>${p ? f`<p class="muted">${e.gpxPeriod}: ${W(p.start, this.hass)} – ${W(p.end, this.hass)}</p>` : ""}${g ? f`<p class="warning" role="alert">${e.gpxPeriodWarning}</p>` : ""}<h3>${e.gpxSummary}</h3><p class="muted">${a.points.length} ${e.gpxPoints}, ${this.gpxSelected.size} ${e.gpxSelectedDrives}, ${this.gpxSelectedDistanceKm().toFixed(1)} ${e.gpxDistance}, ${c?.title || e.gpxNoTrip}</p><div class="gpx-drive-list">${a.drives.map((u) => f`<label><input type="checkbox" .checked=${this.gpxSelected.has(u.key)} @change=${(_) => {
      _.currentTarget.checked ? this.gpxSelected.add(u.key) : this.gpxSelected.delete(u.key), this.requestUpdate();
    }}> ${W(u.started_at, this.hass)} – ${W(u.ended_at, this.hass)} · ${(u.distance_m / 1e3).toFixed(1)} km · ${kt(u.duration_seconds, this.hass)}</label>`)}</div>${a.warnings.length ? f`<p class="muted">${e.gpxWarnings}: ${a.warnings.map((u) => u === "gpx_gap_possible_drive_boundary" ? e.gpxGapBoundary : u).join(", ")}</p>` : ""}${a.conflicts.duplicate_file ? f`<p class="error" role="alert">${e.gpxDuplicate}</p>` : f`<button type="button" @click=${() => this.confirmGPX()} ?disabled=${this.gpxBusy || this.gpxSelected.size === 0}>${this.gpxBusy ? e.saving : e.gpxConfirm}</button>`}</div>` : ""}</section>`;
  }
  renderPdfExport(e, s) {
    if (!s.length) return "";
    const a = s.some((c) => c.id === this.activeTripId) ? this.activeTripId : s[0].id, o = s.find((c) => c.id === a) ?? s[0];
    return f`<section class="pdf-export"><h3>${e.pdfExportTitle}</h3><p class="muted">${o.title} · ${Mt(o, this.hass)}</p><div class="pdf-export-row"><button type="button" @click=${() => {
      this.downloadPdf(o);
    }} ?disabled=${!!this.pdfBusyTripId}>${this.pdfBusyTripId ? e.pdfExporting : e.pdfExport}</button></div></section>`;
  }
  renderSuggestions(e, s) {
    const a = this.snapshot?.stop_suggestions ?? [], o = this.actionError || this.loadError, c = (p) => p.departed_at ? `${W(p.arrived_at, this.hass)} – ${W(p.departed_at, this.hass)}` : `${e.staySince ?? "Seit"} ${_i(p.arrived_at, this.hass)} · ${e.stayOngoing ?? "Aufenthalt läuft"}`;
    return f`<section class="place-section"><h3>${e.gpsSuggestions ?? "GPS-Stoppvorschläge"}</h3><button type="button" ?disabled=${this.suggestionsBusy} aria-busy=${this.suggestionsBusy ? "true" : "false"} @click=${() => {
      this.refreshSuggestions(s);
    }}>${this.suggestionsBusy ? "Vorschläge werden aktualisiert …" : e.generateSuggestions ?? "Vorschläge aktualisieren"}</button>${this.suggestionStatus ? f`<p class="muted" role="status">${this.suggestionStatus}</p>` : ""}${o ? f`<p class="error" role="alert">${o}</p>` : ""}${a.length ? f`<ul>${a.map((p) => f`<li>${c(p)}${this.suggestionEditingId === p.id ? f`<div class="form-grid"><input aria-label=${e.placeName ?? "Name"} .value=${this.suggestionName} @input=${(g) => this.suggestionName = g.currentTarget.value}><select aria-label=${e.placeCategory ?? "Kategorie"} .value=${this.suggestionType} @change=${(g) => this.suggestionType = g.currentTarget.value}>${this.placeOptions(this.suggestionType)}</select></div>` : ""} <button type="button" @click=${() => {
      this.acceptSuggestion(p, s);
    }}>${this.suggestionEditingId === p.id ? e.save ?? "Speichern" : e.accept ?? "Übernehmen"}</button><button type="button" class="secondary" @click=${() => {
      this.dismissSuggestion(p, s);
    }}>${e.dismiss ?? "Verwerfen"}</button></li>`)}</ul>` : f`<p class="muted">${e.noSuggestions ?? "Keine offenen Vorschläge."}</p>`}</section>`;
  }
  starPicker(e, s, a) {
    return f`<fieldset class="star-picker"><legend>${e}</legend><div role="radiogroup" aria-label=${e}>${[1, 2, 3, 4, 5].map((o) => f`<button type="button" class="star-button" role="radio" aria-label=${`${o}/5`} aria-checked=${s === String(o)} ?data-selected=${s === String(o)} @click=${() => {
      a(String(o)), this.requestUpdate();
    }} @keydown=${(c) => {
      (c.key === "ArrowRight" || c.key === "ArrowUp") && (c.preventDefault(), a(String(Math.min(5, o + 1))), this.requestUpdate()), (c.key === "ArrowLeft" || c.key === "ArrowDown") && (c.preventDefault(), a(String(Math.max(1, o - 1))), this.requestUpdate());
    }}>${s && Number(s) >= o ? "★" : "☆"}</button>`)}</div></fieldset>`;
  }
  scorePicker() {
    const e = Number(this.ratingOverall);
    return f`<fieldset class="score" style="min-width:0;grid-column:1/-1" aria-label=${k(this.hass).ratingOverall}><legend>${this.de ? "Bewertung" : "Rating"} · ${e ? e.toLocaleString(this.de ? "de" : "en") + " / 5" : "—"}</legend>
      <div style="display:flex;max-width:290px">${[1, 2, 3, 4, 5].map((s) => f`<span style="display:flex;position:relative;flex:1">
        <span aria-hidden="true" style="position:absolute;inset:0;text-align:center;line-height:44px;font-size:34px;color:var(--secondary-text-color)">☆</span>
        <span aria-hidden="true" style="position:absolute;inset:0;text-align:center;line-height:44px;font-size:34px;color:var(--accent-color,#e99c18);clip-path:inset(0 ${e >= s ? 0 : e === s - 0.5 ? 50 : 100}% 0 0)">★</span>
        ${[s - 0.5, s].map((a) => f`<button type="button" aria-label=${a + "/5"} aria-pressed=${e === a}
          style="position:relative;flex:1;min-width:0;height:44px;background:transparent;padding:0;border:none"
          @click=${() => {
      this.ratingOverall = e === a ? "" : String(a), this.markEditorDirty(), this.requestUpdate();
    }}></button>`)}
      </span>`)}</div>
      <small>${this.de ? "Linke Hälfte für einen halben Stern. Erneut antippen zum Löschen." : "Left half for half a star. Tap again to clear."}</small>
    </fieldset>`;
  }
  renderPlaces(e, s) {
    const a = this.snapshot?.stops ?? [], o = yn(a, this.hass), c = (g, u) => {
      const _ = Dn(this.hass), T = g.departure_estimated ? " · " + _.departure + " (" + _.estimated + ")" : "", b = g.departed_at == null ? `${e.staySince ?? "Seit"} ${_i(g.arrived_at || g.occurred_at, this.hass)} · ${e.stayOngoing ?? "Aufenthalt läuft"}` : `${W(g.arrived_at || g.occurred_at, this.hass)}${g.duration_seconds ? ` · ${kt(g.duration_seconds, this.hass)}` : ""}`;
      return f`<article class="place-row"><div><strong>${u + 1}. ${g.name}</strong>
      <select aria-label=${(e.placeCategory ?? "Art") + " · " + g.name} ?disabled=${this.placeSaving}
        .value=${Le(g.place_kind || g.place_type || g.stop_type)}
        @change=${(S) => {
        this.setKind(g, S.target.value, s);
      }}>
        ${this.placeOptions(g.place_kind || g.place_type || g.stop_type)}
      </select>
      <span class="muted">${b}${T}</span>${g.address ? f`<span class="muted">${g.address}</span>` : ""}${g.local_info ? f`<details><summary>${this.de ? "Ortsinfos" : "Place details"}</summary>${g.local_info} · © OpenStreetMap contributors</details>` : ""}${g.description ? f`<span>${g.description}</span>` : ""}${g.website_url ? f`<a href=${g.website_url} target="_blank" rel="noopener noreferrer">${e.placeWebsiteOpen ?? "Webseite öffnen"}</a>` : ""}</div><div class="actions compact-actions"><button type="button" class="link" @click=${() => this.startExpenseCreate(s, g)}>+ ${e.costs}</button><button type="button" class="link" @click=${() => this.editPlace(g)}>${e.edit}</button><button type="button" class="link" @click=${() => {
        this.removePlace(g, s);
      }}>${this.confirmingPlaceId === g.id ? e.confirmDelete : e.remove}</button><button type="button" class="link" @click=${() => this.startRating(g)}>${g.rating_overall || g.review_text ? e.ratingEdit ?? "Bewertung" : e.ratingAdd ?? "Bewerten"}</button></div></article>`;
    }, p = (g, u) => u.length ? f`<details class="stay-group" open><summary><strong>${g}</strong><span>${u.length}</span></summary>${u.length ? f`<div class="place-list">${u.map(c)}</div>` : f`<p class="muted">${e.noPlaces ?? "Keine Orte gespeichert."}</p>`}</details>` : "";
    return f`<section class="place-section stay-management"><div class="actions compact-actions"><button type="button" @click=${() => {
      this.resetPlaceForm(), this.placeArrived = this.nowLocalDateTime(), this.openEditor("place-create", s);
    }}>${e.create ?? "Hinzufügen"}</button></div>${o.map((g) => p(g.title, g.items))}${this.config.modules?.includes("drives") ? "" : this.renderInterruptions(e, s)}${this.config.modules ? "" : this.renderSuggestions(e, s)}</section>`;
  }
  renderEditorDialog(e, s) {
    if (!this.editorKind) return "";
    const a = this.editorKind === "trip-edit", o = this.editorKind === "drive-edit", c = this.editorKind === "place-edit", p = this.editorKind === "expense-edit", g = this.editorKind === "rating-edit", u = a ? e.edit : this.editorKind === "trip-create" ? e.newTrip : o ? e.edit : this.editorKind === "drive-create" ? e.manualDrive : c ? e.edit : this.editorKind === "place-create" ? e.places ?? "Ort hinzufügen" : p ? e.edit : this.editorKind === "expense-create" ? e.expenses : e.ratingEdit ?? "Bewertung", _ = this.actionError || this.loadError, T = () => this.closeEditor();
    return f`<dialog class="editor-dialog" aria-labelledby="editor-dialog-title" @cancel=${(b) => {
      b.preventDefault(), T();
    }}>
      <form @submit=${(b) => {
      if (b.preventDefault(), this.editorKind === "trip-create") this.addTrip();
      else if (a) {
        const S = this.snapshot?.trips.find((P) => P.id === this.editingTripId);
        S && this.saveTrip(S);
      } else if (this.editorKind === "drive-create") this.addManualDrive(s);
      else if (o) {
        const S = [...this.snapshot?.drives ?? [], ...this.snapshot?.available_drives ?? []].find((P) => P.id === this.editingDriveId);
        S && this.saveManualDrive(S, s);
      } else if (this.editorKind === "place-create" || c) this.savePlace(s);
      else if (this.editorKind === "expense-create") this.addExpense(s);
      else if (p) {
        const S = (this.snapshot?.expenses ?? []).find((P) => P.id === this.editingExpenseId);
        S && this.saveExpense(S);
      } else g && this.ratingPlaceId && this.saveRating(this.ratingPlaceId, s);
    }}>
        <h3 id="editor-dialog-title">${u}</h3>
        ${this.discardPrompt ? f`<div class="warning" role="alert"><strong>${e.unsavedTripChange ?? "Ungespeicherte Änderungen verwerfen?"}</strong><div class="actions"><button type="button" @click=${() => {
      this.discardPrompt = !1, this.requestUpdate();
    }}>${e.cancel}</button><button type="button" class="secondary" @click=${() => {
      this.editingTripId = "", this.editingDriveId = "", this.editingExpenseId = "", this.resetPlaceForm(), this.ratingPlaceId = "", this.closeEditor(!0);
    }}>${e.confirmDelete ?? "Verwerfen"}</button></div></div>` : f`
          ${_ ? f`<p class="error" role="alert">${_}</p>` : ""}
          ${this.editorKind === "trip-create" ? f`<label>${e.tripName}<input name="trip-title" placeholder=${this.defaultTitle()} .value=${this.tripTitle} @input=${(b) => {
      this.tripTitle = b.currentTarget.value, this.markEditorDirty();
    }}></label><label>${e.destination}<input .value=${this.destination} @input=${(b) => {
      this.destination = b.currentTarget.value, this.markEditorDirty();
    }}></label><label>${e.startDate}<input type="date" .value=${this.tripStartDate} @input=${(b) => {
      this.tripStartDate = b.currentTarget.value, this.requestUpdate(), this.markEditorDirty();
    }}></label><label>${e.endDate}<input type="date" .value=${this.tripEndDate} @input=${(b) => {
      this.tripEndDate = b.currentTarget.value, this.markEditorDirty();
    }}></label>` : ""}
          ${a ? f`<label>${e.tripName}<input name="trip-title" required .value=${this.editingTripTitle} @input=${(b) => {
      this.editingTripTitle = b.currentTarget.value, this.markEditorDirty();
    }}></label><label>${e.destination}<input .value=${this.editingDestination} @input=${(b) => {
      this.editingDestination = b.currentTarget.value, this.markEditorDirty();
    }}></label><label>${e.startDate}<input type="date" .value=${this.editingStartDate} @input=${(b) => {
      this.editingStartDate = b.currentTarget.value, this.markEditorDirty();
    }}></label><label>${e.endDate}<input type="date" .value=${this.editingEndDate} @input=${(b) => {
      this.editingEndDate = b.currentTarget.value, this.markEditorDirty();
    }}></label>` : ""}
          ${a || this.editorKind === "trip-create" ? this.routeFields() : ""}
          ${this.editorKind === "drive-create" ? this.renderDriveEditorFields(e, !1) : o ? this.renderDriveEditorFields(e, !0) : ""}
          ${this.editorKind === "place-create" || c ? this.renderPlaceEditorFields(e) : ""}
          ${this.editorKind === "expense-create" ? this.renderExpenseEditorFields(e, !1) : p ? this.renderExpenseEditorFields(e, !0) : ""}
          ${g ? f`${this.scorePicker()}<details><summary>${this.de ? "Einzelbewertungen" : "Details"}</summary>${this.starPicker(e.ratingAccess ?? "Anfahrt", this.ratingAccess, (b) => {
      this.ratingAccess = b, this.markEditorDirty();
    })}${this.starPicker(e.ratingSpace ?? "Platzgröße", this.ratingSpace, (b) => {
      this.ratingSpace = b, this.markEditorDirty();
    })}${this.starPicker(e.ratingFacilities ?? "Ausstattung", this.ratingFacilities, (b) => {
      this.ratingFacilities = b, this.markEditorDirty();
    })}${this.starPicker(e.ratingSurroundings ?? "Umgebung", this.ratingSurroundings, (b) => {
      this.ratingSurroundings = b, this.markEditorDirty();
    })}</details><label>${e.ratingComment ?? "Kommentar"}<textarea .value=${this.ratingText} @input=${(b) => {
      this.ratingText = b.currentTarget.value, this.markEditorDirty();
    }}></textarea></label>` : ""}
          <div class="dialog-actions"><button type="button" class="secondary" @click=${T}>${e.cancel}</button><button type="submit" ?disabled=${this.ratingSaving || this.placeSaving || this.manualSaving || this.tripSaving || !!this.driveSavingId || !!this.expenseSavingId}>${this.tripSaving ? e.saving : e.save}</button></div>
        `}
      </form>
    </dialog>`;
  }
  renderDriveEditorFields(e, s) {
    const a = s ? this.editingDriveOccurredAt : this.manualOccurredAt;
    return f`<label>${e.driveStart}<input type="datetime-local" required .value=${a} @input=${(o) => {
      s ? this.editingDriveOccurredAt = o.currentTarget.value : this.manualOccurredAt = o.currentTarget.value, this.markEditorDirty();
    }}></label><label>${e.startLocation}<input required .value=${s ? this.editingDriveStartLocation : this.manualStartLocation} @input=${(o) => {
      s ? this.editingDriveStartLocation = o.currentTarget.value : this.manualStartLocation = o.currentTarget.value, this.markEditorDirty();
    }}></label><label>${e.endLocation}<input required .value=${s ? this.editingDriveEndLocation : this.manualEndLocation} @input=${(o) => {
      s ? this.editingDriveEndLocation = o.currentTarget.value : this.manualEndLocation = o.currentTarget.value, this.markEditorDirty();
    }}></label><label>${e.distanceKm}<input required type="number" min="0" step="0.1" inputmode="decimal" .value=${s ? this.editingDriveDistanceKm : this.manualDistanceKm} @input=${(o) => {
      s ? this.editingDriveDistanceKm = o.currentTarget.value : this.manualDistanceKm = o.currentTarget.value, this.markEditorDirty();
    }}></label><label>${e.durationMinutes}<input type="number" min="0" step="1" .value=${s ? this.editingDriveDurationMinutes : this.manualDurationMinutes} @input=${(o) => {
      s ? this.editingDriveDurationMinutes = o.currentTarget.value : this.manualDurationMinutes = o.currentTarget.value, this.markEditorDirty();
    }}></label>`;
  }
  renderPlaceEditorFields(e) {
    const s = this.placeOptions(this.placeType);
    return f`<label>${e.placeName ?? "Name"}<input name="place-name" placeholder=${Oe(this.placeType, this.hass)} .value=${this.placeName} @input=${(a) => {
      this.placeName = a.currentTarget.value, this.markEditorDirty();
    }}></label><label>${e.placeCategory ?? "Kategorie"}<select .value=${this.placeType} @change=${(a) => {
      this.placeType = a.currentTarget.value, this.markEditorDirty(), this.requestUpdate();
    }}>${s}</select></label><label>${e.placeArrived ?? "Ankunft"}<input required type="datetime-local" .value=${this.placeArrived} @input=${(a) => {
      this.placeArrived = a.currentTarget.value, this.markEditorDirty();
    }}></label><label>${e.placeDeparted ?? "Abfahrt"}<input type="datetime-local" .value=${this.placeDeparted} @input=${(a) => {
      this.placeDeparted = a.currentTarget.value, this.markEditorDirty();
    }}></label><label>${e.placeWebsite ?? "Webseite"}<input type="url" .value=${this.placeWebsite} @input=${(a) => {
      this.placeWebsite = a.currentTarget.value, this.markEditorDirty();
    }}></label><label>${e.placeAddress ?? "Adresse"}<input .value=${this.placeAddress} @input=${(a) => {
      this.placeAddress = a.currentTarget.value, this.markEditorDirty();
    }}></label><details><summary>GPS</summary><label>Latitude<input inputmode="decimal" .value=${this.placeLatitude} @input=${(a) => {
      this.placeLatitude = a.currentTarget.value, this.markEditorDirty();
    }}></label><label>Longitude<input inputmode="decimal" .value=${this.placeLongitude} @input=${(a) => {
      this.placeLongitude = a.currentTarget.value, this.markEditorDirty();
    }}></label></details><label>${e.placeDescription ?? "Notizen"}<textarea .value=${this.placeDescription} @input=${(a) => {
      this.placeDescription = a.currentTarget.value, this.markEditorDirty();
    }}></textarea></label>`;
  }
  renderExpenseEditorFields(e, s) {
    const a = s ? this.editingExpenseDate : this.expenseDate, o = s ? this.editingExpenseTime : this.expenseTime, c = s ? this.editingExpenseTimeEnabled : this.expenseTimeEnabled, p = s ? this.editingCategory : this.category, g = s ? this.editingFuel : this.fuel, u = p === "fuel", _ = s ? this.editingExpenseServices : this.expenseServices, T = p === "water_waste", b = s ? this.editingExpenseNote : this.expenseNote, S = (w, $) => {
      const N = $ ? [.../* @__PURE__ */ new Set([..._, w])] : _.filter((yt) => yt !== w);
      s ? this.editingExpenseServices = N : this.expenseServices = N, this.markEditorDirty(), this.requestUpdate();
    }, P = this.snapshot?.stops ?? [], A = P.find((w) => w.id === this.expensePlace);
    return f`<label>${e.amount}<input ${u ? "" : "required"} type="number" min="0" step="0.01" inputmode="decimal" .value=${g.amount} @input=${(w) => {
      u ? this.setFuel("amount", w.currentTarget.value, s) : s ? (this.editingAmount = w.currentTarget.value, this.markEditorDirty()) : this.setExpenseAmount(w.currentTarget.value);
    }}></label>${u ? f`<label>${e.fuelLiters ?? "Getankte Liter (l)"}<input type="text" inputmode="decimal" .value=${g.liters} @input=${(w) => this.setFuel("liters", w.currentTarget.value, s)}></label><label>${e.fuelPrice ?? "Literpreis (€/l)"}<input type="text" inputmode="decimal" .value=${g.price} @input=${(w) => this.setFuel("price", w.currentTarget.value, s)}></label>` : ""}<label>${e.category}<select .value=${p} @change=${(w) => {
      const $ = w.currentTarget.value;
      s ? this.setEditingExpenseCategory($) : this.setExpenseCategory($), this.markEditorDirty();
    }}>${this.categoryOptions(p).map((w) => f`<option value=${w} ?selected=${w === p}>${hn(w, this.hass)}</option>`)}</select></label><label style="grid-column:1/-1;min-width:0">${this.de ? "Zuordnung" : "Assign to"}
      <select name="expense-place" style="min-width:0;width:100%;max-width:100%" @change=${(w) => {
      this.fixedPlace = !0, this.expensePlace = w.target.value, this.markEditorDirty(), this.requestUpdate();
    }}>
        <option value="" ?selected=${!this.expensePlace}>${this.de ? "Gesamte Reise" : "Whole trip"}</option>
        ${P.map((w) => f`<option value=${w.id} ?selected=${w.id === this.expensePlace}>${this.placeLabel(w)}</option>`)}
      </select>
      ${A ? f`<small style="white-space:normal;overflow-wrap:anywhere">${this.placeLabel(A)}</small>` : ""}
    </label>${T ? f`<fieldset class="expense-services"><legend>${e.services ?? "Leistungen (optional)"}</legend>${Uo.map((w) => f`<label class="inline-check"><input type="checkbox" .checked=${_.includes(w)} @change=${($) => S(w, $.currentTarget.checked)}> ${ar(w, this.hass)}</label>`)}</fieldset>` : ""}<label>${e.expenseNote ?? "Bemerkung (optional)"}<textarea rows="4" maxlength="2000" aria-describedby="expense-note-hint" .value=${b} @input=${(w) => {
      s ? this.editingExpenseNote = w.currentTarget.value : this.expenseNote = w.currentTarget.value, this.markEditorDirty();
    }}></textarea><small id="expense-note-hint" class="muted">${e.expenseNoteHint ?? "Bis zu 2.000 Zeichen, Zeilenumbrüche sind möglich."}</small></label><label>${e.expenseDate ?? "Tatsächliches Ausgabendatum"}<input type="date" ?required=${!s || !!a} .value=${a} @input=${(w) => {
      s ? this.editingExpenseDate = w.currentTarget.value : (this.expenseDate = w.currentTarget.value, this.matchExpensePlace(), this.requestUpdate()), this.markEditorDirty();
    }}></label><label class="inline-check"><input type="checkbox" .checked=${c} @change=${(w) => {
      const $ = w.currentTarget.checked;
      s ? this.editingExpenseTimeEnabled = $ : this.expenseTimeEnabled = $, this.markEditorDirty();
    }}> ${e.expenseTime ?? "Uhrzeit erfassen"}</label>${c ? f`<label>${e.time ?? "Uhrzeit"}<input type="time" .value=${o} @input=${(w) => {
      s ? this.editingExpenseTime = w.currentTarget.value : this.expenseTime = w.currentTarget.value, this.markEditorDirty();
    }}></label>` : ""}`;
  }
  render() {
    const e = k(this.hass), s = this.snapshot?.trips ?? [];
    if (this.embeddedSection() === "trip-create") return f`${this.renderEditorDialog(e, "")}`;
    if (!this.embeddedTripId()) return f`${this.renderGpx(e, s, this.gpxPreview)}${this.renderPdfExport(e, s)}${this.activeTripId ? this.renderPlaces(e, this.activeTripId) : ""}${this.renderLegacy()}${this.renderEditorDialog(e, this.activeTripId)}${this.renderTripDeleteDialog(e)}`;
    const a = this.embeddedSection(), o = s.find((c) => c.id === this.embeddedTripId());
    return f`${a === "trip-actions" && o ? this.renderTripActions(e, o) : ""}${a === "gpx" ? this.renderGpx(e, s, this.gpxPreview) : ""}${a === "pdf" ? this.renderPdfExport(e, s) : ""}${a === "places" ? f`${this.activeTripId ? this.renderPlaces(e, this.activeTripId) : ""}` : ""}${a === "expenses" ? this.renderEmbeddedExpenses(e) : ""}${this.renderEditorDialog(e, this.embeddedTripId())}`;
  }
  renderEmbeddedExpenses(e) {
    const s = this.snapshot?.expenses ?? [], a = this.snapshot?.expense_summary?.total_minor !== void 0 && this.snapshot.expense_summary.currency ? ft(this.snapshot.expense_summary.total_minor, this.snapshot.expense_summary.currency, this.hass) : ft(0, "EUR", this.hass);
    return f`<div class="embedded-expenses"><div class="actions compact-actions"><button type="button" @click=${() => this.startExpenseCreate(this.embeddedTripId())}>${e.create ?? "Hinzufügen"}</button></div>${s.map((o) => this.renderExpense(o, e))}<p class="total"><strong>${e.total}: ${a}</strong></p></div>`;
  }
  renderLegacySource() {
    const e = k(this.hass), s = this.snapshot?.trips ?? [], a = this.snapshot?.expenses ?? [], o = this.snapshot?.expense_summary, c = o?.mixed_currency ? e.mixedCurrency : o?.total_minor !== void 0 && o.currency ? ft(o.total_minor, o.currency, this.hass) : ft(0, "EUR", this.hass), p = this.actionError || this.loadError, g = this.gpxPreview;
    return f`<ha-card><h2>${e.manager}</h2>${p ? f`<p class="error" role="alert">${p}</p>` : ""}<section class="gpx-import"><h3>${e.gpxImport}</h3><input type="file" accept=".gpx,application/gpx+xml,application/xml" @change=${(u) => this.readGPX(u)} ?disabled=${this.gpxBusy}><p class="muted">${this.gpxName || e.gpxPrivacy}</p>${this.gpxError ? f`<p class="error" role="alert">${this.gpxError}</p>` : ""}${g ? f`<div class="gpx-preview"><strong>${g.drives.length} ${e.gpxSections}, ${g.points.length} ${e.gpxPoints}</strong><ul>${g.drives.map((u) => f`<li><label><input type="checkbox" .checked=${this.gpxSelected.has(u.key)} @change=${(_) => {
      _.currentTarget.checked ? this.gpxSelected.add(u.key) : this.gpxSelected.delete(u.key), this.requestUpdate();
    }}> ${W(u.started_at, this.hass)} – ${W(u.ended_at, this.hass)} · ${(u.distance_m / 1e3).toFixed(1)} km · ${kt(u.duration_seconds, this.hass)}</label></li>`)}</ul>${g.warnings.length ? f`<p class="muted">${e.gpxWarnings}: ${g.warnings.join(", ")}</p>` : ""}${g.conflicts.duplicate_file ? f`<p class="error" role="alert">${e.gpxDuplicate}</p>` : f`<button type="button" @click=${() => this.confirmGPX()} ?disabled=${this.gpxBusy || this.gpxSelected.size === 0}>${this.gpxBusy ? e.saving : e.gpxConfirm}</button>`}</div>` : ""}</section><section><h3>${e.newTrip}</h3><div class="form-grid"><input aria-label=${e.tripName} placeholder=${e.tripName} .value=${this.tripTitle} @input=${(u) => this.tripTitle = u.target.value}><input aria-label=${e.destination} placeholder=${e.destination} .value=${this.destination} @input=${(u) => this.destination = u.target.value}><label>${e.startDate}<input type="date" .value=${this.tripStartDate} @input=${(u) => this.tripStartDate = u.currentTarget.value}></label><label>${e.endDate}<input type="date" .value=${this.tripEndDate} @input=${(u) => this.tripEndDate = u.currentTarget.value}></label><button type="button" @click=${() => this.addTrip()}>${e.create}</button></div></section><section><h3>${e.trips}</h3>${s.length ? s.map((u) => f`<article class="trip"><div class="row"><strong>${u.title}</strong><span class="muted">${u.destination || ""} · ${ce(u.status, this.hass)} · ${Mt(u, this.hass) || e.period}</span></div>${this.editingTripId === u.id ? f`<form class="form-grid" @submit=${(_) => {
      _.preventDefault(), this.saveTrip(u);
    }}><input aria-label=${e.tripName} .value=${this.editingTripTitle} @input=${(_) => this.editingTripTitle = _.currentTarget.value}><input aria-label=${e.destination} .value=${this.editingDestination} @input=${(_) => this.editingDestination = _.currentTarget.value}><label>${e.startDate}<input type="date" .value=${this.editingStartDate} @input=${(_) => this.editingStartDate = _.currentTarget.value}></label><label>${e.endDate}<input type="date" .value=${this.editingEndDate} @input=${(_) => this.editingEndDate = _.currentTarget.value}></label><button type="submit">${e.save}</button><button type="button" class="secondary" @click=${() => this.cancelTripEdit()}>${e.cancel}</button></form>` : f`<div class="actions"><button type="button" class="secondary" @click=${() => this.startTripEdit(u)}>${e.edit}</button><button type="button" class="secondary" @click=${() => this.removeTrip(u.id)}>${this.confirmingTripId === u.id ? e.confirmDelete : e.remove}</button>${u.status === "planned" || u.status === "paused" ? f`<button type="button" @click=${() => this.changeStatus(u.id, "active")}>${e.resume}</button>` : ""}${u.status === "active" ? f`<button type="button" class="secondary" @click=${() => this.changeStatus(u.id, "paused")}>${e.pause}</button><button type="button" @click=${() => this.changeStatus(u.id, "completed")}>${e.complete}</button>` : ""}<button type="button" class="secondary" @click=${() => this.toggleTripDetails(u.id)}>${this.selected === u.id ? e.close : e.details}</button></div>`}${this.selected === u.id ? f`<div class="details"><h4>${e.assignedDrives}</h4>${(this.snapshot?.drives ?? []).length ? (this.snapshot?.drives ?? []).map((_) => this.renderDrive(_, u.id, e)) : f`<p class="muted">${e.noDrives}</p>`}<h4>${e.freeDrives}</h4>${(this.snapshot?.available_drives ?? []).length ? (this.snapshot?.available_drives ?? []).map((_) => this.renderDrive(_, u.id, e)) : f`<p class="muted">${e.noDrives}</p>`}<h4>${e.manualDrive}</h4><div class="form-grid"><label>${e.driveStart}<input type="datetime-local" .value=${this.manualOccurredAt} @input=${(_) => this.manualOccurredAt = _.currentTarget.value}></label><input aria-label=${e.startLocation} placeholder=${e.startLocation} .value=${this.manualStartLocation} @input=${(_) => this.manualStartLocation = _.currentTarget.value}><input aria-label=${e.endLocation} placeholder=${e.endLocation} .value=${this.manualEndLocation} @input=${(_) => this.manualEndLocation = _.currentTarget.value}><input aria-label=${e.distanceKm} type="number" min="0" step="0.1" inputmode="decimal" placeholder=${e.distanceKm} .value=${this.manualDistanceKm} @input=${(_) => this.manualDistanceKm = _.currentTarget.value}><input aria-label=${e.durationMinutes} type="number" min="0" step="1" placeholder=${e.durationMinutes} .value=${this.manualDurationMinutes} @input=${(_) => this.manualDurationMinutes = _.currentTarget.value}><button type="button" @click=${() => this.addManualDrive(u.id)} ?disabled=${this.manualSaving}>${this.manualSaving ? e.saving : e.createDrive}</button></div><h4>${e.expenses}</h4><div class="expense-form create-form"><input aria-label=${e.amount} type="number" min="0" step="0.01" inputmode="decimal" placeholder="EUR" .value=${this.amount} @input=${(_) => this.setExpenseAmount(_.currentTarget.value)}><select aria-label=${e.category} .value=${this.category} @change=${(_) => this.setExpenseCategory(_.currentTarget.value)}>${hi.map((_) => f`<option value=${_}>${hn(_, this.hass)}</option>`)}</select><button type="button" @click=${() => this.addExpense(u.id)}>${e.save}</button></div>${a.map((_) => this.renderExpense(_, e))}<p class="total"><strong>${e.total}: ${c}</strong></p></div>` : ""}</article>`) : f`<p class="muted">${e.noTrip}</p>`}</section></ha-card>`;
  }
  renderLegacyOld() {
    const e = k(this.hass), s = this.snapshot?.trips ?? [];
    return f`<ha-card><h2>${e.manager}</h2>${this.actionError || this.loadError ? f`<p class="error" role="alert">${this.actionError || this.loadError}</p>` : ""}<section><h3>${e.trips}</h3>${s.length ? s.map((a) => f`<article class="trip"><div class="row"><strong>${a.title}</strong><span class="muted">${a.destination || ""} · ${ce(a.status, this.hass)} · ${Mt(a, this.hass) || e.period}</span></div><div class="actions compact-actions"><button type="button" class="secondary" @click=${() => this.startTripEdit(a)}>${e.edit}</button><button type="button" class="secondary" @click=${() => this.removeTrip(a.id)}>${this.confirmingTripId === a.id ? e.confirmDelete : e.remove}</button><button type="button" class="secondary" @click=${() => this.toggleTripDetails(a.id)}>${this.selected === a.id ? e.close : e.details}</button></div>${this.selected === a.id ? f`<div class="details"><h4>${e.assignedDrives}</h4>${(this.snapshot?.drives ?? []).map((o) => this.renderDrive(o, a.id, e))}<h4>${e.expenses}</h4>${(this.snapshot?.expenses ?? []).map((o) => this.renderExpense(o, e))}<p class="total"><strong>${e.total}: ${ft(this.snapshot?.expense_summary?.total_minor ?? 0, this.snapshot?.expense_summary?.currency ?? "EUR", this.hass)}</strong></p></div>` : ""}</article>`) : f`<p class="muted">${e.noTrip}</p>`}</section></ha-card>`;
  }
  renderLegacy() {
    const e = k(this.hass);
    return f`<div class="manager-shell"><div class="editor-toolbar"><button type="button" @click=${() => this.startTripCreate()}>${e.newTrip ?? "Reise hinzufügen"}</button>${this.activeTripId ? f`<button type="button" class="secondary" @click=${() => this.startManualDriveCreate(this.activeTripId)}>${e.createDrive ?? "Fahrt hinzufügen"}</button><button type="button" class="secondary" @click=${() => this.startExpenseCreate(this.activeTripId)}>${e.expenses ?? "Kosten hinzufügen"}</button>` : ""}</div>${this.renderLegacyOld()}${this.renderDriveDeleteDialog(e)}</div>`;
  }
}
Et.styles = [Ut.styles, ht`section{margin-top:16px}.gpx-preview{padding:8px;background:var(--secondary-background-color)}.trip{display:grid;gap:8px;padding:12px 0;border-bottom:1px solid var(--divider-color)}.row,.drive-row{display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap}.expense-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:center;padding:10px 0;border-bottom:1px solid var(--divider-color);min-width:0}.expense-info{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:8px;align-items:baseline;min-width:0;overflow-wrap:anywhere}.expense-date{color:var(--secondary-text-color);font-size:.88em}.expense-amount{white-space:nowrap}.expense-actions{margin-top:0;justify-content:flex-end}.details{padding:8px;background:var(--secondary-background-color)}h4{margin:12px 0 4px}.link{min-height:30px;padding:4px 8px;font-size:.9em}.form-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:8px;align-items:end}.form-grid input,.form-grid select{min-width:0;width:100%;box-sizing:border-box}.form-grid label{display:grid;gap:4px;font-size:.9em}.inline-check{display:flex!important;align-items:center;gap:6px;min-height:40px}.inline-check input{width:1.1rem!important;min-height:1.1rem!important;flex:0 0 auto}.expense-form{display:grid;grid-template-columns:minmax(0,1fr) minmax(7rem,10rem) auto;gap:8px;align-items:center;width:100%}.expense-form input,.expense-form select{min-width:0;width:100%;box-sizing:border-box}.create-form{grid-template-columns:minmax(7rem,10rem) minmax(0,1fr) auto}.total{margin:12px 0 0;text-align:right}.editor-toolbar,.compact-actions{display:flex;flex-wrap:wrap;gap:8px}.editor-dialog{width:min(36rem,calc(100vw - 2rem));max-height:calc(100dvh - 2rem);overflow:hidden;padding:0;border:0;border-radius:12px;color:var(--primary-text-color);background:var(--card-background-color)}.editor-dialog::backdrop{background:rgb(0 0 0 / .5)}.editor-dialog form{display:grid;gap:12px;padding:18px;max-height:calc(100dvh - 2rem);overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable}.editor-dialog label{display:grid;gap:5px}.editor-dialog input,.editor-dialog select,.editor-dialog textarea{box-sizing:border-box;width:100%;min-height:40px;padding:8px;color:var(--primary-text-color);background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:7px;font:inherit}.editor-dialog textarea{min-height:5rem}.dialog-actions{display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap}.editor-dialog button:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}@media(max-width:650px){.editor-toolbar button,.dialog-actions button{flex:1 1 100%}.editor-dialog{width:calc(100vw - 1rem);max-height:calc(100dvh - 1rem)}.editor-dialog form{padding:14px;max-height:calc(100dvh - 1rem)}.expense-row{grid-template-columns:1fr;gap:6px}.expense-info{grid-template-columns:minmax(0,1fr) auto}.expense-date{grid-column:1 / -1}.expense-actions{justify-content:flex-start}.total{text-align:left}}`];
Et.styles = [...Et.styles, ht`.gpx-import:not(.gpx-explicit){display:none}.gpx-import.gpx-explicit label{display:grid;gap:4px}.gpx-import.gpx-explicit select{min-width:0;max-width:100%;padding:6px}.gpx-drive-list{display:grid;gap:6px;margin:8px 0}.pdf-export{margin-top:16px;padding-top:12px;border-top:1px solid var(--divider-color)}.pdf-export-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.interruption-row{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid var(--divider-color)}.interruption-row>div{display:grid;gap:4px;min-width:0}.interruption-copy{overflow-wrap:anywhere}.interruption-row>.actions{margin-top:0;justify-content:flex-end}.candidate-label{font-size:.9em}.stay-management{display:grid;gap:10px}.stay-group{border:1px solid var(--divider-color);border-radius:8px;padding:8px}.stay-group>summary,.place-section details>summary{cursor:pointer;display:flex;justify-content:space-between;gap:10px;align-items:baseline}.place-list{display:grid;gap:8px}.place-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:start;padding:10px 0;border-bottom:1px solid var(--divider-color);min-width:0}.place-row>div:first-child{display:grid;gap:4px;min-width:0;overflow-wrap:anywhere}.place-row strong,.place-row span,.place-row a{overflow-wrap:anywhere}.place-row .actions{margin-top:0;align-items:start;justify-content:flex-end}.warning{padding:8px;background:var(--warning-color,#ff9800);color:var(--primary-text-color)}.star-picker{border:0;padding:0;margin:0;min-width:0}.star-picker legend{font-size:.9em;color:var(--secondary-text-color)}.star-picker [role=radiogroup]{display:flex;gap:2px}.star-button{min-height:38px;min-width:38px;padding:2px;background:transparent;color:var(--secondary-text-color);font-size:1.6rem;line-height:1}.star-button[data-selected]{color:var(--primary-color)}.star-button:hover{color:var(--primary-color)}@media(max-width:500px){.form-grid{grid-template-columns:1fr}.form-grid textarea{min-height:5rem}.place-section .form-grid{gap:10px}.place-section .actions{display:grid;grid-template-columns:1fr}.place-section .actions button{width:100%}.stay-management>.compact-actions,.stay-management .place-row .compact-actions{display:flex;grid-template-columns:none}.stay-management>.compact-actions button,.stay-management .place-row .compact-actions button{width:auto;min-height:38px}.place-row{grid-template-columns:1fr;gap:8px}.place-row .actions{justify-content:flex-start;flex-wrap:wrap}.interruption-row{align-items:stretch;flex-direction:column}.interruption-row>.actions{justify-content:flex-start}.interruption-row button{width:auto;min-height:38px}.pdf-export-row button{width:100%}}`];
Et.styles = [...Et.styles, ht`.trip-management{margin-top:12px}.trip-actions{margin-top:0}.trip-actions-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:0}.trip-action{box-sizing:border-box;width:100%;min-width:0;min-height:44px;padding:10px 12px;border-radius:8px;font:inherit;font-size:.95rem;line-height:1.2;overflow-wrap:anywhere;white-space:normal}.trip-action-primary{color:var(--text-primary-color,#fff);background:var(--primary-color)}.trip-action-secondary{color:var(--primary-text-color);background:var(--secondary-background-color);border:1px solid var(--divider-color)}.trip-delete-action{margin-top:10px;padding-top:10px;border-top:1px solid var(--divider-color)}.trip-delete-action .trip-action{color:var(--text-primary-color,#fff)!important;background:var(--error-color,#c62828)!important;border-color:transparent}.trip-delete-dialog{width:min(34rem,calc(100vw - 2rem));max-width:calc(100vw - 2rem);padding:0;border:0;border-radius:12px;color:var(--primary-text-color);background:var(--card-background-color)}.trip-delete-dialog::backdrop{background:rgb(0 0 0 / .5)}.trip-delete-dialog form{display:grid;gap:12px;padding:18px}.trip-delete-dialog ul{margin:0;padding-inline-start:1.2rem}.trip-delete-dialog .dialog-actions{margin-top:4px}@media(max-width:420px){.trip-actions-grid{grid-template-columns:1fr}}@media(max-width:650px){.trip-delete-dialog{width:calc(100vw - 1rem);max-width:calc(100vw - 1rem)}}`];
Et.styles = [...Et.styles, ht`.drive-delete-dialog{width:min(34rem,calc(100vw - 2rem));max-width:calc(100vw - 2rem);padding:0;border:0;border-radius:12px;color:var(--primary-text-color);background:var(--card-background-color)}.drive-delete-dialog::backdrop{background:rgb(0 0 0 / .5)}.drive-delete-dialog form{display:grid;gap:12px;padding:18px}.drive-delete-dialog dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 12px;margin:0}.drive-delete-dialog dt{color:var(--secondary-text-color)}.drive-delete-dialog dd{margin:0}.danger-link{color:var(--error-color,#c62828)}.danger{color:var(--text-primary-color,#fff);background:var(--error-color,#c62828)}@media(max-width:650px){.drive-delete-dialog{width:calc(100vw - 1rem);max-width:calc(100vw - 1rem)}}`];
Et.styles = [...Et.styles || [], ht`.expense-note{grid-column:1 / -1;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--primary-text-color);line-height:1.35}`];
Ue("camper-travel-journal-manager-card", Et);
const Ml = 1e4;
function un() {
  return typeof performance < "u" ? performance.now() : Date.now();
}
function pn(h) {
  return h.length <= 8 ? "••••" : `${h.slice(0, 4)}…${h.slice(-4)}`;
}
function mr(h) {
  return h?.connection ? h.connection.connected === !0 ? "available" : h.connection.connected === !1 ? "unavailable" : "unknown" : "unavailable";
}
function zl(h) {
  const e = h, s = typeof e?.code == "string" ? e.code.replace(/[^a-zA-Z0-9_.-]/g, "_").slice(0, 80) : "promise_rejected", a = typeof e?.message == "string" ? e.message.replace(/bearer\s+[^\s]+/gi, "Bearer [maskiert]").replace(/(token|cookie|authorization|password)\s*[:=]\s*[^\s,;]+/gi, "$1=[maskiert]").slice(0, 240) : "Die Anfrage wurde abgelehnt.";
  return { errorCode: s, errorMessage: a };
}
function Ol(h, e) {
  return new Promise((s, a) => {
    const o = setTimeout(() => a(Object.assign(new Error("Zeitüberschreitung"), { code: "timeout" })), e);
    h.then((c) => {
      clearTimeout(o), s(c);
    }, (c) => {
      clearTimeout(o), a(c);
    });
  });
}
async function fn(h, e, s, a) {
  const o = un();
  try {
    const c = await Ol(h.connection.sendMessagePromise(e), a);
    return { ...s(c), durationMs: Math.round(un() - o), value: c };
  } catch (c) {
    return { state: "failed", durationMs: Math.round(un() - o), ...zl(c) };
  }
}
function Rl(h) {
  return h && typeof h == "object" ? { state: "success", structure: "ok" } : { state: "failed", structure: "invalid" };
}
function Nl(h) {
  const e = h?.vehicles;
  return Array.isArray(e) && e.every((s) => s && typeof s == "object" && typeof s.vehicle_id == "string") ? { state: "success", structure: "ok", count: e.length } : { state: "failed", structure: "invalid", errorCode: "invalid_response", errorMessage: "Fahrzeugantwort hat eine ungültige Struktur." };
}
function Bl(h) {
  const e = h;
  return Array.isArray(e?.trips) && Array.isArray(e?.drives) && Array.isArray(e?.stops) ? { state: "success", structure: "ok", count: e.trips.length, drivesCount: e.drives.length, stopsCount: e.stops.length } : { state: "failed", structure: "invalid", errorCode: "invalid_response", errorMessage: "Reisedatenantwort hat eine ungültige Struktur." };
}
async function Fl(h, e, s = Ml) {
  const a = { state: "not_run", durationMs: null };
  if (!h?.connection) return { version: "0.6.3", connectionBefore: "unavailable", connectionAfter: "unavailable", authentication: a, vehicles: a, trips: a, vehicleId: pn(e) };
  const o = mr(h), c = await fn(h, { type: "auth/current_user" }, Rl, s), p = await fn(h, { type: "camper_travel_journal/list_vehicles" }, Nl, s), g = p.value?.vehicles?.filter((N) => typeof N.vehicle_id == "string") ?? [], u = g.length === 1 ? g[0].vehicle_id : void 0, T = await fn(h, { type: "camper_travel_journal/list", vehicle_id: u ?? e }, Bl, s), { value: b, ...S } = c, { value: P, ...A } = p, { value: w, ...$ } = T;
  return {
    version: "0.6.3",
    connectionBefore: o,
    connectionAfter: mr(h),
    authentication: S,
    vehicles: A,
    trips: $,
    vehicleId: pn(e),
    ...u ? { resolvedVehicleId: pn(u) } : {}
  };
}
function mn(h) {
  return JSON.stringify(h, null, 2);
}
function gn(h) {
  return h.state === "success" ? "erfolgreich" : h.state === "failed" ? "fehlgeschlagen" : "nicht geprüft";
}
const gr = "01M4XW0KD3GQ0KASAYHQ29840P";
class Zl extends Ft {
  static styles = ht`
    :host { display: block; color: var(--primary-text-color); }
    ha-card { padding: 16px; }
    h2 { margin: 0 0 12px; }
    dl { display: grid; grid-template-columns: minmax(10rem, 1fr) auto; gap: 8px; margin: 0 0 16px; }
    dt { color: var(--secondary-text-color); } dd { margin: 0; text-align: right; }
    .actions { display: flex; gap: 8px; flex-wrap: wrap; }
    button { min-height: 40px; border: 0; border-radius: 8px; padding: 8px 12px; cursor: pointer; color: var(--text-primary-color, #fff); background: var(--primary-color); }
    button.secondary { color: var(--primary-text-color); background: var(--secondary-background-color); }
    .error { color: var(--error-color); } .muted { color: var(--secondary-text-color); }
    .migration-notice { margin:0 0 12px; padding:12px; border:1px solid var(--warning-color,#f57c00); border-inline-start:5px solid var(--warning-color,#f57c00); border-radius:8px; background:color-mix(in srgb,var(--warning-color,#f57c00) 12%,var(--card-background-color)); }
    .migration-notice strong { display:block; } .migration-notice p { margin:6px 0; } .migration-notice a { color:var(--primary-color); }
    pre, textarea { max-height: 16rem; width: 100%; box-sizing: border-box; overflow: auto; white-space: pre-wrap; font-size: .78rem; background: var(--secondary-background-color); padding: 8px; }
  `;
  _hass;
  report;
  running = !1;
  error = "";
  manualCopy = !1;
  config = { vehicle_id: gr };
  set hass(e) {
    this._hass = e, this.requestUpdate();
  }
  get hass() {
    return this._hass;
  }
  setConfig(e) {
    this.config = { vehicle_id: e.vehicle_id || gr };
  }
  async start() {
    if (!this._hass || this.running) {
      this.error = "Keine aktive Home-Assistant-Verbindung verfügbar.", this.requestUpdate();
      return;
    }
    this.running = !0, this.error = "", this.manualCopy = !1, this.requestUpdate();
    try {
      this.report = await Fl(this._hass, this.config.vehicle_id);
    } catch {
      this.error = "Diagnose konnte nicht gestartet werden.";
    } finally {
      this.running = !1, this.requestUpdate();
    }
  }
  async copyReport() {
    if (!this.report) return;
    const e = mn(this.report);
    if (!navigator.clipboard?.writeText) {
      this.manualCopy = !0, this.error = "Bitte den eingeblendeten Bericht manuell auswählen und kopieren.", this.requestUpdate();
      return;
    }
    try {
      await navigator.clipboard.writeText(e), this.manualCopy = !1, this.error = "";
    } catch {
      this.manualCopy = !0, this.error = "Automatisches Kopieren ist in diesem Browser nicht verfügbar. Bitte den Bericht manuell auswählen und kopieren.";
    }
    this.requestUpdate();
  }
  selectReport() {
    this.shadowRoot?.querySelector('textarea[aria-label="Diagnosebericht zum manuellen Kopieren"]')?.select();
  }
  updated() {
    if (this.shadowRoot?.querySelector(".migration-notice")) return;
    const e = this.shadowRoot?.querySelector("ha-card");
    if (!e) return;
    const s = document.createElement("aside");
    s.className = "migration-notice", s.setAttribute("role", "note");
    const a = document.createElement("strong");
    a.textContent = "IMPORTANT: THE LOVELACE CARDS HAVE CHANGED!";
    const o = document.createElement("p");
    o.textContent = "Use the central Camper Travel Journal card for new dashboards. This legacy card remains supported for compatibility.";
    const c = document.createElement("a");
    c.href = "https://github.com/balronu/ha-camper-travel-journal/blob/main/README.md#migration", c.target = "_blank", c.rel = "noreferrer", c.textContent = "Migration guide", s.append(a, o, c), e.prepend(s);
  }
  render() {
    const e = this.report;
    return f`<ha-card><h2>Camper Travel Journal – Diagnose</h2>
      ${this.error ? f`<p class="error" role="alert">${this.error}</p>` : ""}
      ${this.running ? f`<p class="muted" aria-live="polite">Diagnose läuft …</p>` : ""}
      ${e ? f`<dl>
        <dt>Version</dt><dd>${e.version}</dd>
        <dt>Verbindung vorher</dt><dd>${e.connectionBefore}</dd>
        <dt>Verbindung nachher</dt><dd>${e.connectionAfter}</dd>
        <dt>Authentifizierung</dt><dd>${gn(e.authentication)}</dd>
        <dt>Fahrzeugabfrage</dt><dd>${gn(e.vehicles)}${e.vehicles.durationMs === null ? "" : ` (${e.vehicles.durationMs} ms)`}</dd>
        <dt>Reisedatenabfrage</dt><dd>${gn(e.trips)}${e.trips.durationMs === null ? "" : ` (${e.trips.durationMs} ms)`}${e.trips.state === "success" ? ` · ${e.trips.count ?? 0} Reisen / ${e.trips.drivesCount ?? 0} Fahrten / ${e.trips.stopsCount ?? 0} Stopps` : ""}</dd>
        <dt>Strukturprüfung</dt><dd>${e.vehicles.structure === "ok" && e.trips.structure === "ok" ? "ok" : "siehe Bericht"}</dd>
      </dl><pre aria-label="Diagnosebericht">${mn(e)}</pre>${this.manualCopy ? f`<textarea aria-label="Diagnosebericht zum manuellen Kopieren" readonly rows="8" @click=${() => this.selectReport()}>${mn(e)}</textarea>` : ""}` : ""}
      <div class="actions"><button @click=${() => this.start()} ?disabled=${this.running}>${e ? "Diagnose wiederholen" : "Diagnose starten"}</button>${e ? f`<button class="secondary" @click=${() => this.copyReport()}>Bericht kopieren</button>${this.manualCopy ? f`<button class="secondary" @click=${() => this.selectReport()}>Bericht auswählen</button>` : ""}` : ""}</div>
    </ha-card>`;
  }
}
typeof customElements < "u" && !customElements.get("camper-travel-journal-diagnostics-card") && customElements.define("camper-travel-journal-diagnostics-card", Zl);
var Me = { exports: {} };
var Ul = Me.exports, vr;
function ql() {
  return vr || (vr = 1, (function(h, e) {
    (function(s, a) {
      a(e);
    })(Ul, (function(s) {
      var a = "1.9.4";
      function o(t) {
        var i, n, r, l;
        for (n = 1, r = arguments.length; n < r; n++) {
          l = arguments[n];
          for (i in l)
            t[i] = l[i];
        }
        return t;
      }
      var c = Object.create || /* @__PURE__ */ (function() {
        function t() {
        }
        return function(i) {
          return t.prototype = i, new t();
        };
      })();
      function p(t, i) {
        var n = Array.prototype.slice;
        if (t.bind)
          return t.bind.apply(t, n.call(arguments, 1));
        var r = n.call(arguments, 2);
        return function() {
          return t.apply(i, r.length ? r.concat(n.call(arguments)) : arguments);
        };
      }
      var g = 0;
      function u(t) {
        return "_leaflet_id" in t || (t._leaflet_id = ++g), t._leaflet_id;
      }
      function _(t, i, n) {
        var r, l, d, m;
        return m = function() {
          r = !1, l && (d.apply(n, l), l = !1);
        }, d = function() {
          r ? l = arguments : (t.apply(n, arguments), setTimeout(m, i), r = !0);
        }, d;
      }
      function T(t, i, n) {
        var r = i[1], l = i[0], d = r - l;
        return t === r && n ? t : ((t - l) % d + d) % d + l;
      }
      function b() {
        return !1;
      }
      function S(t, i) {
        if (i === !1)
          return t;
        var n = Math.pow(10, i === void 0 ? 6 : i);
        return Math.round(t * n) / n;
      }
      function P(t) {
        return t.trim ? t.trim() : t.replace(/^\s+|\s+$/g, "");
      }
      function A(t) {
        return P(t).split(/\s+/);
      }
      function w(t, i) {
        Object.prototype.hasOwnProperty.call(t, "options") || (t.options = t.options ? c(t.options) : {});
        for (var n in i)
          t.options[n] = i[n];
        return t.options;
      }
      function $(t, i, n) {
        var r = [];
        for (var l in t)
          r.push(encodeURIComponent(n ? l.toUpperCase() : l) + "=" + encodeURIComponent(t[l]));
        return (!i || i.indexOf("?") === -1 ? "?" : "&") + r.join("&");
      }
      var N = /\{ *([\w_ -]+) *\}/g;
      function yt(t, i) {
        return t.replace(N, function(n, r) {
          var l = i[r];
          if (l === void 0)
            throw new Error("No value provided for variable " + n);
          return typeof l == "function" && (l = l(i)), l;
        });
      }
      var tt = Array.isArray || function(t) {
        return Object.prototype.toString.call(t) === "[object Array]";
      };
      function $i(t, i) {
        for (var n = 0; n < t.length; n++)
          if (t[n] === i)
            return n;
        return -1;
      }
      var qe = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";
      function ki(t) {
        return window["webkit" + t] || window["moz" + t] || window["ms" + t];
      }
      var An = 0;
      function In(t) {
        var i = +/* @__PURE__ */ new Date(), n = Math.max(0, 16 - (i - An));
        return An = i + n, window.setTimeout(t, n);
      }
      var Ti = window.requestAnimationFrame || ki("RequestAnimationFrame") || In, Cn = window.cancelAnimationFrame || ki("CancelAnimationFrame") || ki("CancelRequestAnimationFrame") || function(t) {
        window.clearTimeout(t);
      };
      function st(t, i, n) {
        if (n && Ti === In)
          t.call(i);
        else
          return Ti.call(window, p(t, i));
      }
      function dt(t) {
        t && Cn.call(window, t);
      }
      var qr = {
        __proto__: null,
        extend: o,
        create: c,
        bind: p,
        get lastId() {
          return g;
        },
        stamp: u,
        throttle: _,
        wrapNum: T,
        falseFn: b,
        formatNum: S,
        trim: P,
        splitWords: A,
        setOptions: w,
        getParamString: $,
        template: yt,
        isArray: tt,
        indexOf: $i,
        emptyImageUrl: qe,
        requestFn: Ti,
        cancelFn: Cn,
        requestAnimFrame: st,
        cancelAnimFrame: dt
      };
      function St() {
      }
      St.extend = function(t) {
        var i = function() {
          w(this), this.initialize && this.initialize.apply(this, arguments), this.callInitHooks();
        }, n = i.__super__ = this.prototype, r = c(n);
        r.constructor = i, i.prototype = r;
        for (var l in this)
          Object.prototype.hasOwnProperty.call(this, l) && l !== "prototype" && l !== "__super__" && (i[l] = this[l]);
        return t.statics && o(i, t.statics), t.includes && (Wr(t.includes), o.apply(null, [r].concat(t.includes))), o(r, t), delete r.statics, delete r.includes, r.options && (r.options = n.options ? c(n.options) : {}, o(r.options, t.options)), r._initHooks = [], r.callInitHooks = function() {
          if (!this._initHooksCalled) {
            n.callInitHooks && n.callInitHooks.call(this), this._initHooksCalled = !0;
            for (var d = 0, m = r._initHooks.length; d < m; d++)
              r._initHooks[d].call(this);
          }
        }, i;
      }, St.include = function(t) {
        var i = this.prototype.options;
        return o(this.prototype, t), t.options && (this.prototype.options = i, this.mergeOptions(t.options)), this;
      }, St.mergeOptions = function(t) {
        return o(this.prototype.options, t), this;
      }, St.addInitHook = function(t) {
        var i = Array.prototype.slice.call(arguments, 1), n = typeof t == "function" ? t : function() {
          this[t].apply(this, i);
        };
        return this.prototype._initHooks = this.prototype._initHooks || [], this.prototype._initHooks.push(n), this;
      };
      function Wr(t) {
        if (!(typeof L > "u" || !L || !L.Mixin)) {
          t = tt(t) ? t : [t];
          for (var i = 0; i < t.length; i++)
            t[i] === L.Mixin.Events && console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.", new Error().stack);
        }
      }
      var lt = {
        /* @method on(type: String, fn: Function, context?: Object): this
         * Adds a listener function (`fn`) to a particular event type of the object. You can optionally specify the context of the listener (object the this keyword will point to). You can also pass several space-separated types (e.g. `'click dblclick'`).
         *
         * @alternative
         * @method on(eventMap: Object): this
         * Adds a set of type/listener pairs, e.g. `{click: onClick, mousemove: onMouseMove}`
         */
        on: function(t, i, n) {
          if (typeof t == "object")
            for (var r in t)
              this._on(r, t[r], i);
          else {
            t = A(t);
            for (var l = 0, d = t.length; l < d; l++)
              this._on(t[l], i, n);
          }
          return this;
        },
        /* @method off(type: String, fn?: Function, context?: Object): this
         * Removes a previously added listener function. If no function is specified, it will remove all the listeners of that particular event from the object. Note that if you passed a custom context to `on`, you must pass the same context to `off` in order to remove the listener.
         *
         * @alternative
         * @method off(eventMap: Object): this
         * Removes a set of type/listener pairs.
         *
         * @alternative
         * @method off: this
         * Removes all listeners to all events on the object. This includes implicitly attached events.
         */
        off: function(t, i, n) {
          if (!arguments.length)
            delete this._events;
          else if (typeof t == "object")
            for (var r in t)
              this._off(r, t[r], i);
          else {
            t = A(t);
            for (var l = arguments.length === 1, d = 0, m = t.length; d < m; d++)
              l ? this._off(t[d]) : this._off(t[d], i, n);
          }
          return this;
        },
        // attach listener (without syntactic sugar now)
        _on: function(t, i, n, r) {
          if (typeof i != "function") {
            console.warn("wrong listener type: " + typeof i);
            return;
          }
          if (this._listens(t, i, n) === !1) {
            n === this && (n = void 0);
            var l = { fn: i, ctx: n };
            r && (l.once = !0), this._events = this._events || {}, this._events[t] = this._events[t] || [], this._events[t].push(l);
          }
        },
        _off: function(t, i, n) {
          var r, l, d;
          if (this._events && (r = this._events[t], !!r)) {
            if (arguments.length === 1) {
              if (this._firingCount)
                for (l = 0, d = r.length; l < d; l++)
                  r[l].fn = b;
              delete this._events[t];
              return;
            }
            if (typeof i != "function") {
              console.warn("wrong listener type: " + typeof i);
              return;
            }
            var m = this._listens(t, i, n);
            if (m !== !1) {
              var v = r[m];
              this._firingCount && (v.fn = b, this._events[t] = r = r.slice()), r.splice(m, 1);
            }
          }
        },
        // @method fire(type: String, data?: Object, propagate?: Boolean): this
        // Fires an event of the specified type. You can optionally provide a data
        // object — the first argument of the listener function will contain its
        // properties. The event can optionally be propagated to event parents.
        fire: function(t, i, n) {
          if (!this.listens(t, n))
            return this;
          var r = o({}, i, {
            type: t,
            target: this,
            sourceTarget: i && i.sourceTarget || this
          });
          if (this._events) {
            var l = this._events[t];
            if (l) {
              this._firingCount = this._firingCount + 1 || 1;
              for (var d = 0, m = l.length; d < m; d++) {
                var v = l[d], y = v.fn;
                v.once && this.off(t, y, v.ctx), y.call(v.ctx || this, r);
              }
              this._firingCount--;
            }
          }
          return n && this._propagateEvent(r), this;
        },
        // @method listens(type: String, propagate?: Boolean): Boolean
        // @method listens(type: String, fn: Function, context?: Object, propagate?: Boolean): Boolean
        // Returns `true` if a particular event type has any listeners attached to it.
        // The verification can optionally be propagated, it will return `true` if parents have the listener attached to it.
        listens: function(t, i, n, r) {
          typeof t != "string" && console.warn('"string" type argument expected');
          var l = i;
          typeof i != "function" && (r = !!i, l = void 0, n = void 0);
          var d = this._events && this._events[t];
          if (d && d.length && this._listens(t, l, n) !== !1)
            return !0;
          if (r) {
            for (var m in this._eventParents)
              if (this._eventParents[m].listens(t, i, n, r))
                return !0;
          }
          return !1;
        },
        // returns the index (number) or false
        _listens: function(t, i, n) {
          if (!this._events)
            return !1;
          var r = this._events[t] || [];
          if (!i)
            return !!r.length;
          n === this && (n = void 0);
          for (var l = 0, d = r.length; l < d; l++)
            if (r[l].fn === i && r[l].ctx === n)
              return l;
          return !1;
        },
        // @method once(…): this
        // Behaves as [`on(…)`](#evented-on), except the listener will only get fired once and then removed.
        once: function(t, i, n) {
          if (typeof t == "object")
            for (var r in t)
              this._on(r, t[r], i, !0);
          else {
            t = A(t);
            for (var l = 0, d = t.length; l < d; l++)
              this._on(t[l], i, n, !0);
          }
          return this;
        },
        // @method addEventParent(obj: Evented): this
        // Adds an event parent - an `Evented` that will receive propagated events
        addEventParent: function(t) {
          return this._eventParents = this._eventParents || {}, this._eventParents[u(t)] = t, this;
        },
        // @method removeEventParent(obj: Evented): this
        // Removes an event parent, so it will stop receiving propagated events
        removeEventParent: function(t) {
          return this._eventParents && delete this._eventParents[u(t)], this;
        },
        _propagateEvent: function(t) {
          for (var i in this._eventParents)
            this._eventParents[i].fire(t.type, o({
              layer: t.target,
              propagatedFrom: t.target
            }, t), !0);
        }
      };
      lt.addEventListener = lt.on, lt.removeEventListener = lt.clearAllEventListeners = lt.off, lt.addOneTimeEventListener = lt.once, lt.fireEvent = lt.fire, lt.hasEventListeners = lt.listens;
      var ge = St.extend(lt);
      function z(t, i, n) {
        this.x = n ? Math.round(t) : t, this.y = n ? Math.round(i) : i;
      }
      var Ln = Math.trunc || function(t) {
        return t > 0 ? Math.floor(t) : Math.ceil(t);
      };
      z.prototype = {
        // @method clone(): Point
        // Returns a copy of the current point.
        clone: function() {
          return new z(this.x, this.y);
        },
        // @method add(otherPoint: Point): Point
        // Returns the result of addition of the current and the given points.
        add: function(t) {
          return this.clone()._add(M(t));
        },
        _add: function(t) {
          return this.x += t.x, this.y += t.y, this;
        },
        // @method subtract(otherPoint: Point): Point
        // Returns the result of subtraction of the given point from the current.
        subtract: function(t) {
          return this.clone()._subtract(M(t));
        },
        _subtract: function(t) {
          return this.x -= t.x, this.y -= t.y, this;
        },
        // @method divideBy(num: Number): Point
        // Returns the result of division of the current point by the given number.
        divideBy: function(t) {
          return this.clone()._divideBy(t);
        },
        _divideBy: function(t) {
          return this.x /= t, this.y /= t, this;
        },
        // @method multiplyBy(num: Number): Point
        // Returns the result of multiplication of the current point by the given number.
        multiplyBy: function(t) {
          return this.clone()._multiplyBy(t);
        },
        _multiplyBy: function(t) {
          return this.x *= t, this.y *= t, this;
        },
        // @method scaleBy(scale: Point): Point
        // Multiply each coordinate of the current point by each coordinate of
        // `scale`. In linear algebra terms, multiply the point by the
        // [scaling matrix](https://en.wikipedia.org/wiki/Scaling_%28geometry%29#Matrix_representation)
        // defined by `scale`.
        scaleBy: function(t) {
          return new z(this.x * t.x, this.y * t.y);
        },
        // @method unscaleBy(scale: Point): Point
        // Inverse of `scaleBy`. Divide each coordinate of the current point by
        // each coordinate of `scale`.
        unscaleBy: function(t) {
          return new z(this.x / t.x, this.y / t.y);
        },
        // @method round(): Point
        // Returns a copy of the current point with rounded coordinates.
        round: function() {
          return this.clone()._round();
        },
        _round: function() {
          return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
        },
        // @method floor(): Point
        // Returns a copy of the current point with floored coordinates (rounded down).
        floor: function() {
          return this.clone()._floor();
        },
        _floor: function() {
          return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
        },
        // @method ceil(): Point
        // Returns a copy of the current point with ceiled coordinates (rounded up).
        ceil: function() {
          return this.clone()._ceil();
        },
        _ceil: function() {
          return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
        },
        // @method trunc(): Point
        // Returns a copy of the current point with truncated coordinates (rounded towards zero).
        trunc: function() {
          return this.clone()._trunc();
        },
        _trunc: function() {
          return this.x = Ln(this.x), this.y = Ln(this.y), this;
        },
        // @method distanceTo(otherPoint: Point): Number
        // Returns the cartesian distance between the current and the given points.
        distanceTo: function(t) {
          t = M(t);
          var i = t.x - this.x, n = t.y - this.y;
          return Math.sqrt(i * i + n * n);
        },
        // @method equals(otherPoint: Point): Boolean
        // Returns `true` if the given point has the same coordinates.
        equals: function(t) {
          return t = M(t), t.x === this.x && t.y === this.y;
        },
        // @method contains(otherPoint: Point): Boolean
        // Returns `true` if both coordinates of the given point are less than the corresponding current point coordinates (in absolute values).
        contains: function(t) {
          return t = M(t), Math.abs(t.x) <= Math.abs(this.x) && Math.abs(t.y) <= Math.abs(this.y);
        },
        // @method toString(): String
        // Returns a string representation of the point for debugging purposes.
        toString: function() {
          return "Point(" + S(this.x) + ", " + S(this.y) + ")";
        }
      };
      function M(t, i, n) {
        return t instanceof z ? t : tt(t) ? new z(t[0], t[1]) : t == null ? t : typeof t == "object" && "x" in t && "y" in t ? new z(t.x, t.y) : new z(t, i, n);
      }
      function G(t, i) {
        if (t)
          for (var n = i ? [t, i] : t, r = 0, l = n.length; r < l; r++)
            this.extend(n[r]);
      }
      G.prototype = {
        // @method extend(point: Point): this
        // Extends the bounds to contain the given point.
        // @alternative
        // @method extend(otherBounds: Bounds): this
        // Extend the bounds to contain the given bounds
        extend: function(t) {
          var i, n;
          if (!t)
            return this;
          if (t instanceof z || typeof t[0] == "number" || "x" in t)
            i = n = M(t);
          else if (t = rt(t), i = t.min, n = t.max, !i || !n)
            return this;
          return !this.min && !this.max ? (this.min = i.clone(), this.max = n.clone()) : (this.min.x = Math.min(i.x, this.min.x), this.max.x = Math.max(n.x, this.max.x), this.min.y = Math.min(i.y, this.min.y), this.max.y = Math.max(n.y, this.max.y)), this;
        },
        // @method getCenter(round?: Boolean): Point
        // Returns the center point of the bounds.
        getCenter: function(t) {
          return M(
            (this.min.x + this.max.x) / 2,
            (this.min.y + this.max.y) / 2,
            t
          );
        },
        // @method getBottomLeft(): Point
        // Returns the bottom-left point of the bounds.
        getBottomLeft: function() {
          return M(this.min.x, this.max.y);
        },
        // @method getTopRight(): Point
        // Returns the top-right point of the bounds.
        getTopRight: function() {
          return M(this.max.x, this.min.y);
        },
        // @method getTopLeft(): Point
        // Returns the top-left point of the bounds (i.e. [`this.min`](#bounds-min)).
        getTopLeft: function() {
          return this.min;
        },
        // @method getBottomRight(): Point
        // Returns the bottom-right point of the bounds (i.e. [`this.max`](#bounds-max)).
        getBottomRight: function() {
          return this.max;
        },
        // @method getSize(): Point
        // Returns the size of the given bounds
        getSize: function() {
          return this.max.subtract(this.min);
        },
        // @method contains(otherBounds: Bounds): Boolean
        // Returns `true` if the rectangle contains the given one.
        // @alternative
        // @method contains(point: Point): Boolean
        // Returns `true` if the rectangle contains the given point.
        contains: function(t) {
          var i, n;
          return typeof t[0] == "number" || t instanceof z ? t = M(t) : t = rt(t), t instanceof G ? (i = t.min, n = t.max) : i = n = t, i.x >= this.min.x && n.x <= this.max.x && i.y >= this.min.y && n.y <= this.max.y;
        },
        // @method intersects(otherBounds: Bounds): Boolean
        // Returns `true` if the rectangle intersects the given bounds. Two bounds
        // intersect if they have at least one point in common.
        intersects: function(t) {
          t = rt(t);
          var i = this.min, n = this.max, r = t.min, l = t.max, d = l.x >= i.x && r.x <= n.x, m = l.y >= i.y && r.y <= n.y;
          return d && m;
        },
        // @method overlaps(otherBounds: Bounds): Boolean
        // Returns `true` if the rectangle overlaps the given bounds. Two bounds
        // overlap if their intersection is an area.
        overlaps: function(t) {
          t = rt(t);
          var i = this.min, n = this.max, r = t.min, l = t.max, d = l.x > i.x && r.x < n.x, m = l.y > i.y && r.y < n.y;
          return d && m;
        },
        // @method isValid(): Boolean
        // Returns `true` if the bounds are properly initialized.
        isValid: function() {
          return !!(this.min && this.max);
        },
        // @method pad(bufferRatio: Number): Bounds
        // Returns bounds created by extending or retracting the current bounds by a given ratio in each direction.
        // For example, a ratio of 0.5 extends the bounds by 50% in each direction.
        // Negative values will retract the bounds.
        pad: function(t) {
          var i = this.min, n = this.max, r = Math.abs(i.x - n.x) * t, l = Math.abs(i.y - n.y) * t;
          return rt(
            M(i.x - r, i.y - l),
            M(n.x + r, n.y + l)
          );
        },
        // @method equals(otherBounds: Bounds): Boolean
        // Returns `true` if the rectangle is equivalent to the given bounds.
        equals: function(t) {
          return t ? (t = rt(t), this.min.equals(t.getTopLeft()) && this.max.equals(t.getBottomRight())) : !1;
        }
      };
      function rt(t, i) {
        return !t || t instanceof G ? t : new G(t, i);
      }
      function at(t, i) {
        if (t)
          for (var n = i ? [t, i] : t, r = 0, l = n.length; r < l; r++)
            this.extend(n[r]);
      }
      at.prototype = {
        // @method extend(latlng: LatLng): this
        // Extend the bounds to contain the given point
        // @alternative
        // @method extend(otherBounds: LatLngBounds): this
        // Extend the bounds to contain the given bounds
        extend: function(t) {
          var i = this._southWest, n = this._northEast, r, l;
          if (t instanceof j)
            r = t, l = t;
          else if (t instanceof at) {
            if (r = t._southWest, l = t._northEast, !r || !l)
              return this;
          } else
            return t ? this.extend(Z(t) || J(t)) : this;
          return !i && !n ? (this._southWest = new j(r.lat, r.lng), this._northEast = new j(l.lat, l.lng)) : (i.lat = Math.min(r.lat, i.lat), i.lng = Math.min(r.lng, i.lng), n.lat = Math.max(l.lat, n.lat), n.lng = Math.max(l.lng, n.lng)), this;
        },
        // @method pad(bufferRatio: Number): LatLngBounds
        // Returns bounds created by extending or retracting the current bounds by a given ratio in each direction.
        // For example, a ratio of 0.5 extends the bounds by 50% in each direction.
        // Negative values will retract the bounds.
        pad: function(t) {
          var i = this._southWest, n = this._northEast, r = Math.abs(i.lat - n.lat) * t, l = Math.abs(i.lng - n.lng) * t;
          return new at(
            new j(i.lat - r, i.lng - l),
            new j(n.lat + r, n.lng + l)
          );
        },
        // @method getCenter(): LatLng
        // Returns the center point of the bounds.
        getCenter: function() {
          return new j(
            (this._southWest.lat + this._northEast.lat) / 2,
            (this._southWest.lng + this._northEast.lng) / 2
          );
        },
        // @method getSouthWest(): LatLng
        // Returns the south-west point of the bounds.
        getSouthWest: function() {
          return this._southWest;
        },
        // @method getNorthEast(): LatLng
        // Returns the north-east point of the bounds.
        getNorthEast: function() {
          return this._northEast;
        },
        // @method getNorthWest(): LatLng
        // Returns the north-west point of the bounds.
        getNorthWest: function() {
          return new j(this.getNorth(), this.getWest());
        },
        // @method getSouthEast(): LatLng
        // Returns the south-east point of the bounds.
        getSouthEast: function() {
          return new j(this.getSouth(), this.getEast());
        },
        // @method getWest(): Number
        // Returns the west longitude of the bounds
        getWest: function() {
          return this._southWest.lng;
        },
        // @method getSouth(): Number
        // Returns the south latitude of the bounds
        getSouth: function() {
          return this._southWest.lat;
        },
        // @method getEast(): Number
        // Returns the east longitude of the bounds
        getEast: function() {
          return this._northEast.lng;
        },
        // @method getNorth(): Number
        // Returns the north latitude of the bounds
        getNorth: function() {
          return this._northEast.lat;
        },
        // @method contains(otherBounds: LatLngBounds): Boolean
        // Returns `true` if the rectangle contains the given one.
        // @alternative
        // @method contains (latlng: LatLng): Boolean
        // Returns `true` if the rectangle contains the given point.
        contains: function(t) {
          typeof t[0] == "number" || t instanceof j || "lat" in t ? t = Z(t) : t = J(t);
          var i = this._southWest, n = this._northEast, r, l;
          return t instanceof at ? (r = t.getSouthWest(), l = t.getNorthEast()) : r = l = t, r.lat >= i.lat && l.lat <= n.lat && r.lng >= i.lng && l.lng <= n.lng;
        },
        // @method intersects(otherBounds: LatLngBounds): Boolean
        // Returns `true` if the rectangle intersects the given bounds. Two bounds intersect if they have at least one point in common.
        intersects: function(t) {
          t = J(t);
          var i = this._southWest, n = this._northEast, r = t.getSouthWest(), l = t.getNorthEast(), d = l.lat >= i.lat && r.lat <= n.lat, m = l.lng >= i.lng && r.lng <= n.lng;
          return d && m;
        },
        // @method overlaps(otherBounds: LatLngBounds): Boolean
        // Returns `true` if the rectangle overlaps the given bounds. Two bounds overlap if their intersection is an area.
        overlaps: function(t) {
          t = J(t);
          var i = this._southWest, n = this._northEast, r = t.getSouthWest(), l = t.getNorthEast(), d = l.lat > i.lat && r.lat < n.lat, m = l.lng > i.lng && r.lng < n.lng;
          return d && m;
        },
        // @method toBBoxString(): String
        // Returns a string with bounding box coordinates in a 'southwest_lng,southwest_lat,northeast_lng,northeast_lat' format. Useful for sending requests to web services that return geo data.
        toBBoxString: function() {
          return [this.getWest(), this.getSouth(), this.getEast(), this.getNorth()].join(",");
        },
        // @method equals(otherBounds: LatLngBounds, maxMargin?: Number): Boolean
        // Returns `true` if the rectangle is equivalent (within a small margin of error) to the given bounds. The margin of error can be overridden by setting `maxMargin` to a small number.
        equals: function(t, i) {
          return t ? (t = J(t), this._southWest.equals(t.getSouthWest(), i) && this._northEast.equals(t.getNorthEast(), i)) : !1;
        },
        // @method isValid(): Boolean
        // Returns `true` if the bounds are properly initialized.
        isValid: function() {
          return !!(this._southWest && this._northEast);
        }
      };
      function J(t, i) {
        return t instanceof at ? t : new at(t, i);
      }
      function j(t, i, n) {
        if (isNaN(t) || isNaN(i))
          throw new Error("Invalid LatLng object: (" + t + ", " + i + ")");
        this.lat = +t, this.lng = +i, n !== void 0 && (this.alt = +n);
      }
      j.prototype = {
        // @method equals(otherLatLng: LatLng, maxMargin?: Number): Boolean
        // Returns `true` if the given `LatLng` point is at the same position (within a small margin of error). The margin of error can be overridden by setting `maxMargin` to a small number.
        equals: function(t, i) {
          if (!t)
            return !1;
          t = Z(t);
          var n = Math.max(
            Math.abs(this.lat - t.lat),
            Math.abs(this.lng - t.lng)
          );
          return n <= (i === void 0 ? 1e-9 : i);
        },
        // @method toString(): String
        // Returns a string representation of the point (for debugging purposes).
        toString: function(t) {
          return "LatLng(" + S(this.lat, t) + ", " + S(this.lng, t) + ")";
        },
        // @method distanceTo(otherLatLng: LatLng): Number
        // Returns the distance (in meters) to the given `LatLng` calculated using the [Spherical Law of Cosines](https://en.wikipedia.org/wiki/Spherical_law_of_cosines).
        distanceTo: function(t) {
          return Ot.distance(this, Z(t));
        },
        // @method wrap(): LatLng
        // Returns a new `LatLng` object with the longitude wrapped so it's always between -180 and +180 degrees.
        wrap: function() {
          return Ot.wrapLatLng(this);
        },
        // @method toBounds(sizeInMeters: Number): LatLngBounds
        // Returns a new `LatLngBounds` object in which each boundary is `sizeInMeters/2` meters apart from the `LatLng`.
        toBounds: function(t) {
          var i = 180 * t / 40075017, n = i / Math.cos(Math.PI / 180 * this.lat);
          return J(
            [this.lat - i, this.lng - n],
            [this.lat + i, this.lng + n]
          );
        },
        clone: function() {
          return new j(this.lat, this.lng, this.alt);
        }
      };
      function Z(t, i, n) {
        return t instanceof j ? t : tt(t) && typeof t[0] != "object" ? t.length === 3 ? new j(t[0], t[1], t[2]) : t.length === 2 ? new j(t[0], t[1]) : null : t == null ? t : typeof t == "object" && "lat" in t ? new j(t.lat, "lng" in t ? t.lng : t.lon, t.alt) : i === void 0 ? null : new j(t, i, n);
      }
      var Pt = {
        // @method latLngToPoint(latlng: LatLng, zoom: Number): Point
        // Projects geographical coordinates into pixel coordinates for a given zoom.
        latLngToPoint: function(t, i) {
          var n = this.projection.project(t), r = this.scale(i);
          return this.transformation._transform(n, r);
        },
        // @method pointToLatLng(point: Point, zoom: Number): LatLng
        // The inverse of `latLngToPoint`. Projects pixel coordinates on a given
        // zoom into geographical coordinates.
        pointToLatLng: function(t, i) {
          var n = this.scale(i), r = this.transformation.untransform(t, n);
          return this.projection.unproject(r);
        },
        // @method project(latlng: LatLng): Point
        // Projects geographical coordinates into coordinates in units accepted for
        // this CRS (e.g. meters for EPSG:3857, for passing it to WMS services).
        project: function(t) {
          return this.projection.project(t);
        },
        // @method unproject(point: Point): LatLng
        // Given a projected coordinate returns the corresponding LatLng.
        // The inverse of `project`.
        unproject: function(t) {
          return this.projection.unproject(t);
        },
        // @method scale(zoom: Number): Number
        // Returns the scale used when transforming projected coordinates into
        // pixel coordinates for a particular zoom. For example, it returns
        // `256 * 2^zoom` for Mercator-based CRS.
        scale: function(t) {
          return 256 * Math.pow(2, t);
        },
        // @method zoom(scale: Number): Number
        // Inverse of `scale()`, returns the zoom level corresponding to a scale
        // factor of `scale`.
        zoom: function(t) {
          return Math.log(t / 256) / Math.LN2;
        },
        // @method getProjectedBounds(zoom: Number): Bounds
        // Returns the projection's bounds scaled and transformed for the provided `zoom`.
        getProjectedBounds: function(t) {
          if (this.infinite)
            return null;
          var i = this.projection.bounds, n = this.scale(t), r = this.transformation.transform(i.min, n), l = this.transformation.transform(i.max, n);
          return new G(r, l);
        },
        // @method distance(latlng1: LatLng, latlng2: LatLng): Number
        // Returns the distance between two geographical coordinates.
        // @property code: String
        // Standard code name of the CRS passed into WMS services (e.g. `'EPSG:3857'`)
        //
        // @property wrapLng: Number[]
        // An array of two numbers defining whether the longitude (horizontal) coordinate
        // axis wraps around a given range and how. Defaults to `[-180, 180]` in most
        // geographical CRSs. If `undefined`, the longitude axis does not wrap around.
        //
        // @property wrapLat: Number[]
        // Like `wrapLng`, but for the latitude (vertical) axis.
        // wrapLng: [min, max],
        // wrapLat: [min, max],
        // @property infinite: Boolean
        // If true, the coordinate space will be unbounded (infinite in both axes)
        infinite: !1,
        // @method wrapLatLng(latlng: LatLng): LatLng
        // Returns a `LatLng` where lat and lng has been wrapped according to the
        // CRS's `wrapLat` and `wrapLng` properties, if they are outside the CRS's bounds.
        wrapLatLng: function(t) {
          var i = this.wrapLng ? T(t.lng, this.wrapLng, !0) : t.lng, n = this.wrapLat ? T(t.lat, this.wrapLat, !0) : t.lat, r = t.alt;
          return new j(n, i, r);
        },
        // @method wrapLatLngBounds(bounds: LatLngBounds): LatLngBounds
        // Returns a `LatLngBounds` with the same size as the given one, ensuring
        // that its center is within the CRS's bounds.
        // Only accepts actual `L.LatLngBounds` instances, not arrays.
        wrapLatLngBounds: function(t) {
          var i = t.getCenter(), n = this.wrapLatLng(i), r = i.lat - n.lat, l = i.lng - n.lng;
          if (r === 0 && l === 0)
            return t;
          var d = t.getSouthWest(), m = t.getNorthEast(), v = new j(d.lat - r, d.lng - l), y = new j(m.lat - r, m.lng - l);
          return new at(v, y);
        }
      }, Ot = o({}, Pt, {
        wrapLng: [-180, 180],
        // Mean Earth Radius, as recommended for use by
        // the International Union of Geodesy and Geophysics,
        // see https://rosettacode.org/wiki/Haversine_formula
        R: 6371e3,
        // distance between two geographical points using spherical law of cosines approximation
        distance: function(t, i) {
          var n = Math.PI / 180, r = t.lat * n, l = i.lat * n, d = Math.sin((i.lat - t.lat) * n / 2), m = Math.sin((i.lng - t.lng) * n / 2), v = d * d + Math.cos(r) * Math.cos(l) * m * m, y = 2 * Math.atan2(Math.sqrt(v), Math.sqrt(1 - v));
          return this.R * y;
        }
      }), Mn = 6378137, Ei = {
        R: Mn,
        MAX_LATITUDE: 85.0511287798,
        project: function(t) {
          var i = Math.PI / 180, n = this.MAX_LATITUDE, r = Math.max(Math.min(n, t.lat), -n), l = Math.sin(r * i);
          return new z(
            this.R * t.lng * i,
            this.R * Math.log((1 + l) / (1 - l)) / 2
          );
        },
        unproject: function(t) {
          var i = 180 / Math.PI;
          return new j(
            (2 * Math.atan(Math.exp(t.y / this.R)) - Math.PI / 2) * i,
            t.x * i / this.R
          );
        },
        bounds: (function() {
          var t = Mn * Math.PI;
          return new G([-t, -t], [t, t]);
        })()
      };
      function Si(t, i, n, r) {
        if (tt(t)) {
          this._a = t[0], this._b = t[1], this._c = t[2], this._d = t[3];
          return;
        }
        this._a = t, this._b = i, this._c = n, this._d = r;
      }
      Si.prototype = {
        // @method transform(point: Point, scale?: Number): Point
        // Returns a transformed point, optionally multiplied by the given scale.
        // Only accepts actual `L.Point` instances, not arrays.
        transform: function(t, i) {
          return this._transform(t.clone(), i);
        },
        // destructive transform (faster)
        _transform: function(t, i) {
          return i = i || 1, t.x = i * (this._a * t.x + this._b), t.y = i * (this._c * t.y + this._d), t;
        },
        // @method untransform(point: Point, scale?: Number): Point
        // Returns the reverse transformation of the given point, optionally divided
        // by the given scale. Only accepts actual `L.Point` instances, not arrays.
        untransform: function(t, i) {
          return i = i || 1, new z(
            (t.x / i - this._b) / this._a,
            (t.y / i - this._d) / this._c
          );
        }
      };
      function ve(t, i, n, r) {
        return new Si(t, i, n, r);
      }
      var Pi = o({}, Ot, {
        code: "EPSG:3857",
        projection: Ei,
        transformation: (function() {
          var t = 0.5 / (Math.PI * Ei.R);
          return ve(t, 0.5, -t, 0.5);
        })()
      }), jr = o({}, Pi, {
        code: "EPSG:900913"
      });
      function zn(t) {
        return document.createElementNS("http://www.w3.org/2000/svg", t);
      }
      function On(t, i) {
        var n = "", r, l, d, m, v, y;
        for (r = 0, d = t.length; r < d; r++) {
          for (v = t[r], l = 0, m = v.length; l < m; l++)
            y = v[l], n += (l ? "L" : "M") + y.x + " " + y.y;
          n += i ? D.svg ? "z" : "x" : "";
        }
        return n || "M0 0";
      }
      var Di = document.documentElement.style, We = "ActiveXObject" in window, Hr = We && !document.addEventListener, Rn = "msLaunchUri" in navigator && !("documentMode" in document), Ai = bt("webkit"), Nn = bt("android"), Bn = bt("android 2") || bt("android 3"), Gr = parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1], 10), Vr = Nn && bt("Google") && Gr < 537 && !("AudioNode" in window), Ii = !!window.opera, Fn = !Rn && bt("chrome"), Zn = bt("gecko") && !Ai && !Ii && !We, Kr = !Fn && bt("safari"), Un = bt("phantom"), qn = "OTransition" in Di, Yr = navigator.platform.indexOf("Win") === 0, Wn = We && "transition" in Di, Ci = "WebKitCSSMatrix" in window && "m11" in new window.WebKitCSSMatrix() && !Bn, jn = "MozPerspective" in Di, Jr = !window.L_DISABLE_3D && (Wn || Ci || jn) && !qn && !Un, _e = typeof orientation < "u" || bt("mobile"), Xr = _e && Ai, Qr = _e && Ci, Hn = !window.PointerEvent && window.MSPointerEvent, Gn = !!(window.PointerEvent || Hn), Vn = "ontouchstart" in window || !!window.TouchEvent, ta = !window.L_NO_TOUCH && (Vn || Gn), ea = _e && Ii, ia = _e && Zn, na = (window.devicePixelRatio || window.screen.deviceXDPI / window.screen.logicalXDPI) > 1, sa = (function() {
        var t = !1;
        try {
          var i = Object.defineProperty({}, "passive", {
            get: function() {
              t = !0;
            }
          });
          window.addEventListener("testPassiveEventSupport", b, i), window.removeEventListener("testPassiveEventSupport", b, i);
        } catch {
        }
        return t;
      })(), ra = (function() {
        return !!document.createElement("canvas").getContext;
      })(), Li = !!(document.createElementNS && zn("svg").createSVGRect), aa = !!Li && (function() {
        var t = document.createElement("div");
        return t.innerHTML = "<svg/>", (t.firstChild && t.firstChild.namespaceURI) === "http://www.w3.org/2000/svg";
      })(), oa = !Li && (function() {
        try {
          var t = document.createElement("div");
          t.innerHTML = '<v:shape adj="1"/>';
          var i = t.firstChild;
          return i.style.behavior = "url(#default#VML)", i && typeof i.adj == "object";
        } catch {
          return !1;
        }
      })(), la = navigator.platform.indexOf("Mac") === 0, ha = navigator.platform.indexOf("Linux") === 0;
      function bt(t) {
        return navigator.userAgent.toLowerCase().indexOf(t) >= 0;
      }
      var D = {
        ie: We,
        ielt9: Hr,
        edge: Rn,
        webkit: Ai,
        android: Nn,
        android23: Bn,
        androidStock: Vr,
        opera: Ii,
        chrome: Fn,
        gecko: Zn,
        safari: Kr,
        phantom: Un,
        opera12: qn,
        win: Yr,
        ie3d: Wn,
        webkit3d: Ci,
        gecko3d: jn,
        any3d: Jr,
        mobile: _e,
        mobileWebkit: Xr,
        mobileWebkit3d: Qr,
        msPointer: Hn,
        pointer: Gn,
        touch: ta,
        touchNative: Vn,
        mobileOpera: ea,
        mobileGecko: ia,
        retina: na,
        passiveEvents: sa,
        canvas: ra,
        svg: Li,
        vml: oa,
        inlineSvg: aa,
        mac: la,
        linux: ha
      }, Kn = D.msPointer ? "MSPointerDown" : "pointerdown", Yn = D.msPointer ? "MSPointerMove" : "pointermove", Jn = D.msPointer ? "MSPointerUp" : "pointerup", Xn = D.msPointer ? "MSPointerCancel" : "pointercancel", Mi = {
        touchstart: Kn,
        touchmove: Yn,
        touchend: Jn,
        touchcancel: Xn
      }, Qn = {
        touchstart: ma,
        touchmove: je,
        touchend: je,
        touchcancel: je
      }, Qt = {}, ts = !1;
      function da(t, i, n) {
        return i === "touchstart" && fa(), Qn[i] ? (n = Qn[i].bind(this, n), t.addEventListener(Mi[i], n, !1), n) : (console.warn("wrong event specified:", i), b);
      }
      function ca(t, i, n) {
        if (!Mi[i]) {
          console.warn("wrong event specified:", i);
          return;
        }
        t.removeEventListener(Mi[i], n, !1);
      }
      function ua(t) {
        Qt[t.pointerId] = t;
      }
      function pa(t) {
        Qt[t.pointerId] && (Qt[t.pointerId] = t);
      }
      function es(t) {
        delete Qt[t.pointerId];
      }
      function fa() {
        ts || (document.addEventListener(Kn, ua, !0), document.addEventListener(Yn, pa, !0), document.addEventListener(Jn, es, !0), document.addEventListener(Xn, es, !0), ts = !0);
      }
      function je(t, i) {
        if (i.pointerType !== (i.MSPOINTER_TYPE_MOUSE || "mouse")) {
          i.touches = [];
          for (var n in Qt)
            i.touches.push(Qt[n]);
          i.changedTouches = [i], t(i);
        }
      }
      function ma(t, i) {
        i.MSPOINTER_TYPE_TOUCH && i.pointerType === i.MSPOINTER_TYPE_TOUCH && it(i), je(t, i);
      }
      function ga(t) {
        var i = {}, n, r;
        for (r in t)
          n = t[r], i[r] = n && n.bind ? n.bind(t) : n;
        return t = i, i.type = "dblclick", i.detail = 2, i.isTrusted = !1, i._simulated = !0, i;
      }
      var va = 200;
      function _a(t, i) {
        t.addEventListener("dblclick", i);
        var n = 0, r;
        function l(d) {
          if (d.detail !== 1) {
            r = d.detail;
            return;
          }
          if (!(d.pointerType === "mouse" || d.sourceCapabilities && !d.sourceCapabilities.firesTouchEvents)) {
            var m = as(d);
            if (!(m.some(function(y) {
              return y instanceof HTMLLabelElement && y.attributes.for;
            }) && !m.some(function(y) {
              return y instanceof HTMLInputElement || y instanceof HTMLSelectElement;
            }))) {
              var v = Date.now();
              v - n <= va ? (r++, r === 2 && i(ga(d))) : r = 1, n = v;
            }
          }
        }
        return t.addEventListener("click", l), {
          dblclick: i,
          simDblclick: l
        };
      }
      function ya(t, i) {
        t.removeEventListener("dblclick", i.dblclick), t.removeEventListener("click", i.simDblclick);
      }
      var zi = Ve(
        ["transform", "webkitTransform", "OTransform", "MozTransform", "msTransform"]
      ), ye = Ve(
        ["webkitTransition", "transition", "OTransition", "MozTransition", "msTransition"]
      ), is = ye === "webkitTransition" || ye === "OTransition" ? ye + "End" : "transitionend";
      function ns(t) {
        return typeof t == "string" ? document.getElementById(t) : t;
      }
      function be(t, i) {
        var n = t.style[i] || t.currentStyle && t.currentStyle[i];
        if ((!n || n === "auto") && document.defaultView) {
          var r = document.defaultView.getComputedStyle(t, null);
          n = r ? r[i] : null;
        }
        return n === "auto" ? null : n;
      }
      function q(t, i, n) {
        var r = document.createElement(t);
        return r.className = i || "", n && n.appendChild(r), r;
      }
      function V(t) {
        var i = t.parentNode;
        i && i.removeChild(t);
      }
      function He(t) {
        for (; t.firstChild; )
          t.removeChild(t.firstChild);
      }
      function te(t) {
        var i = t.parentNode;
        i && i.lastChild !== t && i.appendChild(t);
      }
      function ee(t) {
        var i = t.parentNode;
        i && i.firstChild !== t && i.insertBefore(t, i.firstChild);
      }
      function Oi(t, i) {
        if (t.classList !== void 0)
          return t.classList.contains(i);
        var n = Ge(t);
        return n.length > 0 && new RegExp("(^|\\s)" + i + "(\\s|$)").test(n);
      }
      function B(t, i) {
        if (t.classList !== void 0)
          for (var n = A(i), r = 0, l = n.length; r < l; r++)
            t.classList.add(n[r]);
        else if (!Oi(t, i)) {
          var d = Ge(t);
          Ri(t, (d ? d + " " : "") + i);
        }
      }
      function K(t, i) {
        t.classList !== void 0 ? t.classList.remove(i) : Ri(t, P((" " + Ge(t) + " ").replace(" " + i + " ", " ")));
      }
      function Ri(t, i) {
        t.className.baseVal === void 0 ? t.className = i : t.className.baseVal = i;
      }
      function Ge(t) {
        return t.correspondingElement && (t = t.correspondingElement), t.className.baseVal === void 0 ? t.className : t.className.baseVal;
      }
      function ct(t, i) {
        "opacity" in t.style ? t.style.opacity = i : "filter" in t.style && ba(t, i);
      }
      function ba(t, i) {
        var n = !1, r = "DXImageTransform.Microsoft.Alpha";
        try {
          n = t.filters.item(r);
        } catch {
          if (i === 1)
            return;
        }
        i = Math.round(i * 100), n ? (n.Enabled = i !== 100, n.Opacity = i) : t.style.filter += " progid:" + r + "(opacity=" + i + ")";
      }
      function Ve(t) {
        for (var i = document.documentElement.style, n = 0; n < t.length; n++)
          if (t[n] in i)
            return t[n];
        return !1;
      }
      function qt(t, i, n) {
        var r = i || new z(0, 0);
        t.style[zi] = (D.ie3d ? "translate(" + r.x + "px," + r.y + "px)" : "translate3d(" + r.x + "px," + r.y + "px,0)") + (n ? " scale(" + n + ")" : "");
      }
      function X(t, i) {
        t._leaflet_pos = i, D.any3d ? qt(t, i) : (t.style.left = i.x + "px", t.style.top = i.y + "px");
      }
      function Wt(t) {
        return t._leaflet_pos || new z(0, 0);
      }
      var xe, we, Ni;
      if ("onselectstart" in document)
        xe = function() {
          O(window, "selectstart", it);
        }, we = function() {
          H(window, "selectstart", it);
        };
      else {
        var $e = Ve(
          ["userSelect", "WebkitUserSelect", "OUserSelect", "MozUserSelect", "msUserSelect"]
        );
        xe = function() {
          if ($e) {
            var t = document.documentElement.style;
            Ni = t[$e], t[$e] = "none";
          }
        }, we = function() {
          $e && (document.documentElement.style[$e] = Ni, Ni = void 0);
        };
      }
      function Bi() {
        O(window, "dragstart", it);
      }
      function Fi() {
        H(window, "dragstart", it);
      }
      var Ke, Zi;
      function Ui(t) {
        for (; t.tabIndex === -1; )
          t = t.parentNode;
        t.style && (Ye(), Ke = t, Zi = t.style.outlineStyle, t.style.outlineStyle = "none", O(window, "keydown", Ye));
      }
      function Ye() {
        Ke && (Ke.style.outlineStyle = Zi, Ke = void 0, Zi = void 0, H(window, "keydown", Ye));
      }
      function ss(t) {
        do
          t = t.parentNode;
        while ((!t.offsetWidth || !t.offsetHeight) && t !== document.body);
        return t;
      }
      function qi(t) {
        var i = t.getBoundingClientRect();
        return {
          x: i.width / t.offsetWidth || 1,
          y: i.height / t.offsetHeight || 1,
          boundingClientRect: i
        };
      }
      var xa = {
        __proto__: null,
        TRANSFORM: zi,
        TRANSITION: ye,
        TRANSITION_END: is,
        get: ns,
        getStyle: be,
        create: q,
        remove: V,
        empty: He,
        toFront: te,
        toBack: ee,
        hasClass: Oi,
        addClass: B,
        removeClass: K,
        setClass: Ri,
        getClass: Ge,
        setOpacity: ct,
        testProp: Ve,
        setTransform: qt,
        setPosition: X,
        getPosition: Wt,
        get disableTextSelection() {
          return xe;
        },
        get enableTextSelection() {
          return we;
        },
        disableImageDrag: Bi,
        enableImageDrag: Fi,
        preventOutline: Ui,
        restoreOutline: Ye,
        getSizedParentNode: ss,
        getScale: qi
      };
      function O(t, i, n, r) {
        if (i && typeof i == "object")
          for (var l in i)
            ji(t, l, i[l], n);
        else {
          i = A(i);
          for (var d = 0, m = i.length; d < m; d++)
            ji(t, i[d], n, r);
        }
        return this;
      }
      var xt = "_leaflet_events";
      function H(t, i, n, r) {
        if (arguments.length === 1)
          rs(t), delete t[xt];
        else if (i && typeof i == "object")
          for (var l in i)
            Hi(t, l, i[l], n);
        else if (i = A(i), arguments.length === 2)
          rs(t, function(v) {
            return $i(i, v) !== -1;
          });
        else
          for (var d = 0, m = i.length; d < m; d++)
            Hi(t, i[d], n, r);
        return this;
      }
      function rs(t, i) {
        for (var n in t[xt]) {
          var r = n.split(/\d/)[0];
          (!i || i(r)) && Hi(t, r, null, null, n);
        }
      }
      var Wi = {
        mouseenter: "mouseover",
        mouseleave: "mouseout",
        wheel: !("onwheel" in window) && "mousewheel"
      };
      function ji(t, i, n, r) {
        var l = i + u(n) + (r ? "_" + u(r) : "");
        if (t[xt] && t[xt][l])
          return this;
        var d = function(v) {
          return n.call(r || t, v || window.event);
        }, m = d;
        !D.touchNative && D.pointer && i.indexOf("touch") === 0 ? d = da(t, i, d) : D.touch && i === "dblclick" ? d = _a(t, d) : "addEventListener" in t ? i === "touchstart" || i === "touchmove" || i === "wheel" || i === "mousewheel" ? t.addEventListener(Wi[i] || i, d, D.passiveEvents ? { passive: !1 } : !1) : i === "mouseenter" || i === "mouseleave" ? (d = function(v) {
          v = v || window.event, Vi(t, v) && m(v);
        }, t.addEventListener(Wi[i], d, !1)) : t.addEventListener(i, m, !1) : t.attachEvent("on" + i, d), t[xt] = t[xt] || {}, t[xt][l] = d;
      }
      function Hi(t, i, n, r, l) {
        l = l || i + u(n) + (r ? "_" + u(r) : "");
        var d = t[xt] && t[xt][l];
        if (!d)
          return this;
        !D.touchNative && D.pointer && i.indexOf("touch") === 0 ? ca(t, i, d) : D.touch && i === "dblclick" ? ya(t, d) : "removeEventListener" in t ? t.removeEventListener(Wi[i] || i, d, !1) : t.detachEvent("on" + i, d), t[xt][l] = null;
      }
      function jt(t) {
        return t.stopPropagation ? t.stopPropagation() : t.originalEvent ? t.originalEvent._stopped = !0 : t.cancelBubble = !0, this;
      }
      function Gi(t) {
        return ji(t, "wheel", jt), this;
      }
      function ke(t) {
        return O(t, "mousedown touchstart dblclick contextmenu", jt), t._leaflet_disable_click = !0, this;
      }
      function it(t) {
        return t.preventDefault ? t.preventDefault() : t.returnValue = !1, this;
      }
      function Ht(t) {
        return it(t), jt(t), this;
      }
      function as(t) {
        if (t.composedPath)
          return t.composedPath();
        for (var i = [], n = t.target; n; )
          i.push(n), n = n.parentNode;
        return i;
      }
      function os(t, i) {
        if (!i)
          return new z(t.clientX, t.clientY);
        var n = qi(i), r = n.boundingClientRect;
        return new z(
          // offset.left/top values are in page scale (like clientX/Y),
          // whereas clientLeft/Top (border width) values are the original values (before CSS scale applies).
          (t.clientX - r.left) / n.x - i.clientLeft,
          (t.clientY - r.top) / n.y - i.clientTop
        );
      }
      var wa = D.linux && D.chrome ? window.devicePixelRatio : D.mac ? window.devicePixelRatio * 3 : window.devicePixelRatio > 0 ? 2 * window.devicePixelRatio : 1;
      function ls(t) {
        return D.edge ? t.wheelDeltaY / 2 : (
          // Don't trust window-geometry-based delta
          t.deltaY && t.deltaMode === 0 ? -t.deltaY / wa : (
            // Pixels
            t.deltaY && t.deltaMode === 1 ? -t.deltaY * 20 : (
              // Lines
              t.deltaY && t.deltaMode === 2 ? -t.deltaY * 60 : (
                // Pages
                t.deltaX || t.deltaZ ? 0 : (
                  // Skip horizontal/depth wheel events
                  t.wheelDelta ? (t.wheelDeltaY || t.wheelDelta) / 2 : (
                    // Legacy IE pixels
                    t.detail && Math.abs(t.detail) < 32765 ? -t.detail * 20 : (
                      // Legacy Moz lines
                      t.detail ? t.detail / -32765 * 60 : (
                        // Legacy Moz pages
                        0
                      )
                    )
                  )
                )
              )
            )
          )
        );
      }
      function Vi(t, i) {
        var n = i.relatedTarget;
        if (!n)
          return !0;
        try {
          for (; n && n !== t; )
            n = n.parentNode;
        } catch {
          return !1;
        }
        return n !== t;
      }
      var $a = {
        __proto__: null,
        on: O,
        off: H,
        stopPropagation: jt,
        disableScrollPropagation: Gi,
        disableClickPropagation: ke,
        preventDefault: it,
        stop: Ht,
        getPropagationPath: as,
        getMousePosition: os,
        getWheelDelta: ls,
        isExternalTarget: Vi,
        addListener: O,
        removeListener: H
      }, hs = ge.extend({
        // @method run(el: HTMLElement, newPos: Point, duration?: Number, easeLinearity?: Number)
        // Run an animation of a given element to a new position, optionally setting
        // duration in seconds (`0.25` by default) and easing linearity factor (3rd
        // argument of the [cubic bezier curve](https://cubic-bezier.com/#0,0,.5,1),
        // `0.5` by default).
        run: function(t, i, n, r) {
          this.stop(), this._el = t, this._inProgress = !0, this._duration = n || 0.25, this._easeOutPower = 1 / Math.max(r || 0.5, 0.2), this._startPos = Wt(t), this._offset = i.subtract(this._startPos), this._startTime = +/* @__PURE__ */ new Date(), this.fire("start"), this._animate();
        },
        // @method stop()
        // Stops the animation (if currently running).
        stop: function() {
          this._inProgress && (this._step(!0), this._complete());
        },
        _animate: function() {
          this._animId = st(this._animate, this), this._step();
        },
        _step: function(t) {
          var i = +/* @__PURE__ */ new Date() - this._startTime, n = this._duration * 1e3;
          i < n ? this._runFrame(this._easeOut(i / n), t) : (this._runFrame(1), this._complete());
        },
        _runFrame: function(t, i) {
          var n = this._startPos.add(this._offset.multiplyBy(t));
          i && n._round(), X(this._el, n), this.fire("step");
        },
        _complete: function() {
          dt(this._animId), this._inProgress = !1, this.fire("end");
        },
        _easeOut: function(t) {
          return 1 - Math.pow(1 - t, this._easeOutPower);
        }
      }), U = ge.extend({
        options: {
          // @section Map State Options
          // @option crs: CRS = L.CRS.EPSG3857
          // The [Coordinate Reference System](#crs) to use. Don't change this if you're not
          // sure what it means.
          crs: Pi,
          // @option center: LatLng = undefined
          // Initial geographic center of the map
          center: void 0,
          // @option zoom: Number = undefined
          // Initial map zoom level
          zoom: void 0,
          // @option minZoom: Number = *
          // Minimum zoom level of the map.
          // If not specified and at least one `GridLayer` or `TileLayer` is in the map,
          // the lowest of their `minZoom` options will be used instead.
          minZoom: void 0,
          // @option maxZoom: Number = *
          // Maximum zoom level of the map.
          // If not specified and at least one `GridLayer` or `TileLayer` is in the map,
          // the highest of their `maxZoom` options will be used instead.
          maxZoom: void 0,
          // @option layers: Layer[] = []
          // Array of layers that will be added to the map initially
          layers: [],
          // @option maxBounds: LatLngBounds = null
          // When this option is set, the map restricts the view to the given
          // geographical bounds, bouncing the user back if the user tries to pan
          // outside the view. To set the restriction dynamically, use
          // [`setMaxBounds`](#map-setmaxbounds) method.
          maxBounds: void 0,
          // @option renderer: Renderer = *
          // The default method for drawing vector layers on the map. `L.SVG`
          // or `L.Canvas` by default depending on browser support.
          renderer: void 0,
          // @section Animation Options
          // @option zoomAnimation: Boolean = true
          // Whether the map zoom animation is enabled. By default it's enabled
          // in all browsers that support CSS3 Transitions except Android.
          zoomAnimation: !0,
          // @option zoomAnimationThreshold: Number = 4
          // Won't animate zoom if the zoom difference exceeds this value.
          zoomAnimationThreshold: 4,
          // @option fadeAnimation: Boolean = true
          // Whether the tile fade animation is enabled. By default it's enabled
          // in all browsers that support CSS3 Transitions except Android.
          fadeAnimation: !0,
          // @option markerZoomAnimation: Boolean = true
          // Whether markers animate their zoom with the zoom animation, if disabled
          // they will disappear for the length of the animation. By default it's
          // enabled in all browsers that support CSS3 Transitions except Android.
          markerZoomAnimation: !0,
          // @option transform3DLimit: Number = 2^23
          // Defines the maximum size of a CSS translation transform. The default
          // value should not be changed unless a web browser positions layers in
          // the wrong place after doing a large `panBy`.
          transform3DLimit: 8388608,
          // Precision limit of a 32-bit float
          // @section Interaction Options
          // @option zoomSnap: Number = 1
          // Forces the map's zoom level to always be a multiple of this, particularly
          // right after a [`fitBounds()`](#map-fitbounds) or a pinch-zoom.
          // By default, the zoom level snaps to the nearest integer; lower values
          // (e.g. `0.5` or `0.1`) allow for greater granularity. A value of `0`
          // means the zoom level will not be snapped after `fitBounds` or a pinch-zoom.
          zoomSnap: 1,
          // @option zoomDelta: Number = 1
          // Controls how much the map's zoom level will change after a
          // [`zoomIn()`](#map-zoomin), [`zoomOut()`](#map-zoomout), pressing `+`
          // or `-` on the keyboard, or using the [zoom controls](#control-zoom).
          // Values smaller than `1` (e.g. `0.5`) allow for greater granularity.
          zoomDelta: 1,
          // @option trackResize: Boolean = true
          // Whether the map automatically handles browser window resize to update itself.
          trackResize: !0
        },
        initialize: function(t, i) {
          i = w(this, i), this._handlers = [], this._layers = {}, this._zoomBoundLayers = {}, this._sizeChanged = !0, this._initContainer(t), this._initLayout(), this._onResize = p(this._onResize, this), this._initEvents(), i.maxBounds && this.setMaxBounds(i.maxBounds), i.zoom !== void 0 && (this._zoom = this._limitZoom(i.zoom)), i.center && i.zoom !== void 0 && this.setView(Z(i.center), i.zoom, { reset: !0 }), this.callInitHooks(), this._zoomAnimated = ye && D.any3d && !D.mobileOpera && this.options.zoomAnimation, this._zoomAnimated && (this._createAnimProxy(), O(this._proxy, is, this._catchTransitionEnd, this)), this._addLayers(this.options.layers);
        },
        // @section Methods for modifying map state
        // @method setView(center: LatLng, zoom: Number, options?: Zoom/pan options): this
        // Sets the view of the map (geographical center and zoom) with the given
        // animation options.
        setView: function(t, i, n) {
          if (i = i === void 0 ? this._zoom : this._limitZoom(i), t = this._limitCenter(Z(t), i, this.options.maxBounds), n = n || {}, this._stop(), this._loaded && !n.reset && n !== !0) {
            n.animate !== void 0 && (n.zoom = o({ animate: n.animate }, n.zoom), n.pan = o({ animate: n.animate, duration: n.duration }, n.pan));
            var r = this._zoom !== i ? this._tryAnimatedZoom && this._tryAnimatedZoom(t, i, n.zoom) : this._tryAnimatedPan(t, n.pan);
            if (r)
              return clearTimeout(this._sizeTimer), this;
          }
          return this._resetView(t, i, n.pan && n.pan.noMoveStart), this;
        },
        // @method setZoom(zoom: Number, options?: Zoom/pan options): this
        // Sets the zoom of the map.
        setZoom: function(t, i) {
          return this._loaded ? this.setView(this.getCenter(), t, { zoom: i }) : (this._zoom = t, this);
        },
        // @method zoomIn(delta?: Number, options?: Zoom options): this
        // Increases the zoom of the map by `delta` ([`zoomDelta`](#map-zoomdelta) by default).
        zoomIn: function(t, i) {
          return t = t || (D.any3d ? this.options.zoomDelta : 1), this.setZoom(this._zoom + t, i);
        },
        // @method zoomOut(delta?: Number, options?: Zoom options): this
        // Decreases the zoom of the map by `delta` ([`zoomDelta`](#map-zoomdelta) by default).
        zoomOut: function(t, i) {
          return t = t || (D.any3d ? this.options.zoomDelta : 1), this.setZoom(this._zoom - t, i);
        },
        // @method setZoomAround(latlng: LatLng, zoom: Number, options: Zoom options): this
        // Zooms the map while keeping a specified geographical point on the map
        // stationary (e.g. used internally for scroll zoom and double-click zoom).
        // @alternative
        // @method setZoomAround(offset: Point, zoom: Number, options: Zoom options): this
        // Zooms the map while keeping a specified pixel on the map (relative to the top-left corner) stationary.
        setZoomAround: function(t, i, n) {
          var r = this.getZoomScale(i), l = this.getSize().divideBy(2), d = t instanceof z ? t : this.latLngToContainerPoint(t), m = d.subtract(l).multiplyBy(1 - 1 / r), v = this.containerPointToLatLng(l.add(m));
          return this.setView(v, i, { zoom: n });
        },
        _getBoundsCenterZoom: function(t, i) {
          i = i || {}, t = t.getBounds ? t.getBounds() : J(t);
          var n = M(i.paddingTopLeft || i.padding || [0, 0]), r = M(i.paddingBottomRight || i.padding || [0, 0]), l = this.getBoundsZoom(t, !1, n.add(r));
          if (l = typeof i.maxZoom == "number" ? Math.min(i.maxZoom, l) : l, l === 1 / 0)
            return {
              center: t.getCenter(),
              zoom: l
            };
          var d = r.subtract(n).divideBy(2), m = this.project(t.getSouthWest(), l), v = this.project(t.getNorthEast(), l), y = this.unproject(m.add(v).divideBy(2).add(d), l);
          return {
            center: y,
            zoom: l
          };
        },
        // @method fitBounds(bounds: LatLngBounds, options?: fitBounds options): this
        // Sets a map view that contains the given geographical bounds with the
        // maximum zoom level possible.
        fitBounds: function(t, i) {
          if (t = J(t), !t.isValid())
            throw new Error("Bounds are not valid.");
          var n = this._getBoundsCenterZoom(t, i);
          return this.setView(n.center, n.zoom, i);
        },
        // @method fitWorld(options?: fitBounds options): this
        // Sets a map view that mostly contains the whole world with the maximum
        // zoom level possible.
        fitWorld: function(t) {
          return this.fitBounds([[-90, -180], [90, 180]], t);
        },
        // @method panTo(latlng: LatLng, options?: Pan options): this
        // Pans the map to a given center.
        panTo: function(t, i) {
          return this.setView(t, this._zoom, { pan: i });
        },
        // @method panBy(offset: Point, options?: Pan options): this
        // Pans the map by a given number of pixels (animated).
        panBy: function(t, i) {
          if (t = M(t).round(), i = i || {}, !t.x && !t.y)
            return this.fire("moveend");
          if (i.animate !== !0 && !this.getSize().contains(t))
            return this._resetView(this.unproject(this.project(this.getCenter()).add(t)), this.getZoom()), this;
          if (this._panAnim || (this._panAnim = new hs(), this._panAnim.on({
            step: this._onPanTransitionStep,
            end: this._onPanTransitionEnd
          }, this)), i.noMoveStart || this.fire("movestart"), i.animate !== !1) {
            B(this._mapPane, "leaflet-pan-anim");
            var n = this._getMapPanePos().subtract(t).round();
            this._panAnim.run(this._mapPane, n, i.duration || 0.25, i.easeLinearity);
          } else
            this._rawPanBy(t), this.fire("move").fire("moveend");
          return this;
        },
        // @method flyTo(latlng: LatLng, zoom?: Number, options?: Zoom/pan options): this
        // Sets the view of the map (geographical center and zoom) performing a smooth
        // pan-zoom animation.
        flyTo: function(t, i, n) {
          if (n = n || {}, n.animate === !1 || !D.any3d)
            return this.setView(t, i, n);
          this._stop();
          var r = this.project(this.getCenter()), l = this.project(t), d = this.getSize(), m = this._zoom;
          t = Z(t), i = i === void 0 ? m : i;
          var v = Math.max(d.x, d.y), y = v * this.getZoomScale(m, i), x = l.distanceTo(r) || 1, E = 1.42, I = E * E;
          function F(Q) {
            var li = Q ? -1 : 1, uo = Q ? y : v, po = y * y - v * v + li * I * I * x * x, fo = 2 * uo * I * x, an = po / fo, qs = Math.sqrt(an * an + 1) - an, mo = qs < 1e-9 ? -18 : Math.log(qs);
            return mo;
          }
          function nt(Q) {
            return (Math.exp(Q) - Math.exp(-Q)) / 2;
          }
          function et(Q) {
            return (Math.exp(Q) + Math.exp(-Q)) / 2;
          }
          function pt(Q) {
            return nt(Q) / et(Q);
          }
          var ot = F(0);
          function oe(Q) {
            return v * (et(ot) / et(ot + E * Q));
          }
          function oo(Q) {
            return v * (et(ot) * pt(ot + E * Q) - nt(ot)) / I;
          }
          function lo(Q) {
            return 1 - Math.pow(1 - Q, 1.5);
          }
          var ho = Date.now(), Zs = (F(1) - ot) / E, co = n.duration ? 1e3 * n.duration : 1e3 * Zs * 0.8;
          function Us() {
            var Q = (Date.now() - ho) / co, li = lo(Q) * Zs;
            Q <= 1 ? (this._flyToFrame = st(Us, this), this._move(
              this.unproject(r.add(l.subtract(r).multiplyBy(oo(li) / x)), m),
              this.getScaleZoom(v / oe(li), m),
              { flyTo: !0 }
            )) : this._move(t, i)._moveEnd(!0);
          }
          return this._moveStart(!0, n.noMoveStart), Us.call(this), this;
        },
        // @method flyToBounds(bounds: LatLngBounds, options?: fitBounds options): this
        // Sets the view of the map with a smooth animation like [`flyTo`](#map-flyto),
        // but takes a bounds parameter like [`fitBounds`](#map-fitbounds).
        flyToBounds: function(t, i) {
          var n = this._getBoundsCenterZoom(t, i);
          return this.flyTo(n.center, n.zoom, i);
        },
        // @method setMaxBounds(bounds: LatLngBounds): this
        // Restricts the map view to the given bounds (see the [maxBounds](#map-maxbounds) option).
        setMaxBounds: function(t) {
          return t = J(t), this.listens("moveend", this._panInsideMaxBounds) && this.off("moveend", this._panInsideMaxBounds), t.isValid() ? (this.options.maxBounds = t, this._loaded && this._panInsideMaxBounds(), this.on("moveend", this._panInsideMaxBounds)) : (this.options.maxBounds = null, this);
        },
        // @method setMinZoom(zoom: Number): this
        // Sets the lower limit for the available zoom levels (see the [minZoom](#map-minzoom) option).
        setMinZoom: function(t) {
          var i = this.options.minZoom;
          return this.options.minZoom = t, this._loaded && i !== t && (this.fire("zoomlevelschange"), this.getZoom() < this.options.minZoom) ? this.setZoom(t) : this;
        },
        // @method setMaxZoom(zoom: Number): this
        // Sets the upper limit for the available zoom levels (see the [maxZoom](#map-maxzoom) option).
        setMaxZoom: function(t) {
          var i = this.options.maxZoom;
          return this.options.maxZoom = t, this._loaded && i !== t && (this.fire("zoomlevelschange"), this.getZoom() > this.options.maxZoom) ? this.setZoom(t) : this;
        },
        // @method panInsideBounds(bounds: LatLngBounds, options?: Pan options): this
        // Pans the map to the closest view that would lie inside the given bounds (if it's not already), controlling the animation using the options specific, if any.
        panInsideBounds: function(t, i) {
          this._enforcingBounds = !0;
          var n = this.getCenter(), r = this._limitCenter(n, this._zoom, J(t));
          return n.equals(r) || this.panTo(r, i), this._enforcingBounds = !1, this;
        },
        // @method panInside(latlng: LatLng, options?: padding options): this
        // Pans the map the minimum amount to make the `latlng` visible. Use
        // padding options to fit the display to more restricted bounds.
        // If `latlng` is already within the (optionally padded) display bounds,
        // the map will not be panned.
        panInside: function(t, i) {
          i = i || {};
          var n = M(i.paddingTopLeft || i.padding || [0, 0]), r = M(i.paddingBottomRight || i.padding || [0, 0]), l = this.project(this.getCenter()), d = this.project(t), m = this.getPixelBounds(), v = rt([m.min.add(n), m.max.subtract(r)]), y = v.getSize();
          if (!v.contains(d)) {
            this._enforcingBounds = !0;
            var x = d.subtract(v.getCenter()), E = v.extend(d).getSize().subtract(y);
            l.x += x.x < 0 ? -E.x : E.x, l.y += x.y < 0 ? -E.y : E.y, this.panTo(this.unproject(l), i), this._enforcingBounds = !1;
          }
          return this;
        },
        // @method invalidateSize(options: Zoom/pan options): this
        // Checks if the map container size changed and updates the map if so —
        // call it after you've changed the map size dynamically, also animating
        // pan by default. If `options.pan` is `false`, panning will not occur.
        // If `options.debounceMoveend` is `true`, it will delay `moveend` event so
        // that it doesn't happen often even if the method is called many
        // times in a row.
        // @alternative
        // @method invalidateSize(animate: Boolean): this
        // Checks if the map container size changed and updates the map if so —
        // call it after you've changed the map size dynamically, also animating
        // pan by default.
        invalidateSize: function(t) {
          if (!this._loaded)
            return this;
          t = o({
            animate: !1,
            pan: !0
          }, t === !0 ? { animate: !0 } : t);
          var i = this.getSize();
          this._sizeChanged = !0, this._lastCenter = null;
          var n = this.getSize(), r = i.divideBy(2).round(), l = n.divideBy(2).round(), d = r.subtract(l);
          return !d.x && !d.y ? this : (t.animate && t.pan ? this.panBy(d) : (t.pan && this._rawPanBy(d), this.fire("move"), t.debounceMoveend ? (clearTimeout(this._sizeTimer), this._sizeTimer = setTimeout(p(this.fire, this, "moveend"), 200)) : this.fire("moveend")), this.fire("resize", {
            oldSize: i,
            newSize: n
          }));
        },
        // @section Methods for modifying map state
        // @method stop(): this
        // Stops the currently running `panTo` or `flyTo` animation, if any.
        stop: function() {
          return this.setZoom(this._limitZoom(this._zoom)), this.options.zoomSnap || this.fire("viewreset"), this._stop();
        },
        // @section Geolocation methods
        // @method locate(options?: Locate options): this
        // Tries to locate the user using the Geolocation API, firing a [`locationfound`](#map-locationfound)
        // event with location data on success or a [`locationerror`](#map-locationerror) event on failure,
        // and optionally sets the map view to the user's location with respect to
        // detection accuracy (or to the world view if geolocation failed).
        // Note that, if your page doesn't use HTTPS, this method will fail in
        // modern browsers ([Chrome 50 and newer](https://sites.google.com/a/chromium.org/dev/Home/chromium-security/deprecating-powerful-features-on-insecure-origins))
        // See `Locate options` for more details.
        locate: function(t) {
          if (t = this._locateOptions = o({
            timeout: 1e4,
            watch: !1
            // setView: false
            // maxZoom: <Number>
            // maximumAge: 0
            // enableHighAccuracy: false
          }, t), !("geolocation" in navigator))
            return this._handleGeolocationError({
              code: 0,
              message: "Geolocation not supported."
            }), this;
          var i = p(this._handleGeolocationResponse, this), n = p(this._handleGeolocationError, this);
          return t.watch ? this._locationWatchId = navigator.geolocation.watchPosition(i, n, t) : navigator.geolocation.getCurrentPosition(i, n, t), this;
        },
        // @method stopLocate(): this
        // Stops watching location previously initiated by `map.locate({watch: true})`
        // and aborts resetting the map view if map.locate was called with
        // `{setView: true}`.
        stopLocate: function() {
          return navigator.geolocation && navigator.geolocation.clearWatch && navigator.geolocation.clearWatch(this._locationWatchId), this._locateOptions && (this._locateOptions.setView = !1), this;
        },
        _handleGeolocationError: function(t) {
          if (this._container._leaflet_id) {
            var i = t.code, n = t.message || (i === 1 ? "permission denied" : i === 2 ? "position unavailable" : "timeout");
            this._locateOptions.setView && !this._loaded && this.fitWorld(), this.fire("locationerror", {
              code: i,
              message: "Geolocation error: " + n + "."
            });
          }
        },
        _handleGeolocationResponse: function(t) {
          if (this._container._leaflet_id) {
            var i = t.coords.latitude, n = t.coords.longitude, r = new j(i, n), l = r.toBounds(t.coords.accuracy * 2), d = this._locateOptions;
            if (d.setView) {
              var m = this.getBoundsZoom(l);
              this.setView(r, d.maxZoom ? Math.min(m, d.maxZoom) : m);
            }
            var v = {
              latlng: r,
              bounds: l,
              timestamp: t.timestamp
            };
            for (var y in t.coords)
              typeof t.coords[y] == "number" && (v[y] = t.coords[y]);
            this.fire("locationfound", v);
          }
        },
        // TODO Appropriate docs section?
        // @section Other Methods
        // @method addHandler(name: String, HandlerClass: Function): this
        // Adds a new `Handler` to the map, given its name and constructor function.
        addHandler: function(t, i) {
          if (!i)
            return this;
          var n = this[t] = new i(this);
          return this._handlers.push(n), this.options[t] && n.enable(), this;
        },
        // @method remove(): this
        // Destroys the map and clears all related event listeners.
        remove: function() {
          if (this._initEvents(!0), this.options.maxBounds && this.off("moveend", this._panInsideMaxBounds), this._containerId !== this._container._leaflet_id)
            throw new Error("Map container is being reused by another instance");
          try {
            delete this._container._leaflet_id, delete this._containerId;
          } catch {
            this._container._leaflet_id = void 0, this._containerId = void 0;
          }
          this._locationWatchId !== void 0 && this.stopLocate(), this._stop(), V(this._mapPane), this._clearControlPos && this._clearControlPos(), this._resizeRequest && (dt(this._resizeRequest), this._resizeRequest = null), this._clearHandlers(), this._loaded && this.fire("unload");
          var t;
          for (t in this._layers)
            this._layers[t].remove();
          for (t in this._panes)
            V(this._panes[t]);
          return this._layers = [], this._panes = [], delete this._mapPane, delete this._renderer, this;
        },
        // @section Other Methods
        // @method createPane(name: String, container?: HTMLElement): HTMLElement
        // Creates a new [map pane](#map-pane) with the given name if it doesn't exist already,
        // then returns it. The pane is created as a child of `container`, or
        // as a child of the main map pane if not set.
        createPane: function(t, i) {
          var n = "leaflet-pane" + (t ? " leaflet-" + t.replace("Pane", "") + "-pane" : ""), r = q("div", n, i || this._mapPane);
          return t && (this._panes[t] = r), r;
        },
        // @section Methods for Getting Map State
        // @method getCenter(): LatLng
        // Returns the geographical center of the map view
        getCenter: function() {
          return this._checkIfLoaded(), this._lastCenter && !this._moved() ? this._lastCenter.clone() : this.layerPointToLatLng(this._getCenterLayerPoint());
        },
        // @method getZoom(): Number
        // Returns the current zoom level of the map view
        getZoom: function() {
          return this._zoom;
        },
        // @method getBounds(): LatLngBounds
        // Returns the geographical bounds visible in the current map view
        getBounds: function() {
          var t = this.getPixelBounds(), i = this.unproject(t.getBottomLeft()), n = this.unproject(t.getTopRight());
          return new at(i, n);
        },
        // @method getMinZoom(): Number
        // Returns the minimum zoom level of the map (if set in the `minZoom` option of the map or of any layers), or `0` by default.
        getMinZoom: function() {
          return this.options.minZoom === void 0 ? this._layersMinZoom || 0 : this.options.minZoom;
        },
        // @method getMaxZoom(): Number
        // Returns the maximum zoom level of the map (if set in the `maxZoom` option of the map or of any layers).
        getMaxZoom: function() {
          return this.options.maxZoom === void 0 ? this._layersMaxZoom === void 0 ? 1 / 0 : this._layersMaxZoom : this.options.maxZoom;
        },
        // @method getBoundsZoom(bounds: LatLngBounds, inside?: Boolean, padding?: Point): Number
        // Returns the maximum zoom level on which the given bounds fit to the map
        // view in its entirety. If `inside` (optional) is set to `true`, the method
        // instead returns the minimum zoom level on which the map view fits into
        // the given bounds in its entirety.
        getBoundsZoom: function(t, i, n) {
          t = J(t), n = M(n || [0, 0]);
          var r = this.getZoom() || 0, l = this.getMinZoom(), d = this.getMaxZoom(), m = t.getNorthWest(), v = t.getSouthEast(), y = this.getSize().subtract(n), x = rt(this.project(v, r), this.project(m, r)).getSize(), E = D.any3d ? this.options.zoomSnap : 1, I = y.x / x.x, F = y.y / x.y, nt = i ? Math.max(I, F) : Math.min(I, F);
          return r = this.getScaleZoom(nt, r), E && (r = Math.round(r / (E / 100)) * (E / 100), r = i ? Math.ceil(r / E) * E : Math.floor(r / E) * E), Math.max(l, Math.min(d, r));
        },
        // @method getSize(): Point
        // Returns the current size of the map container (in pixels).
        getSize: function() {
          return (!this._size || this._sizeChanged) && (this._size = new z(
            this._container.clientWidth || 0,
            this._container.clientHeight || 0
          ), this._sizeChanged = !1), this._size.clone();
        },
        // @method getPixelBounds(): Bounds
        // Returns the bounds of the current map view in projected pixel
        // coordinates (sometimes useful in layer and overlay implementations).
        getPixelBounds: function(t, i) {
          var n = this._getTopLeftPoint(t, i);
          return new G(n, n.add(this.getSize()));
        },
        // TODO: Check semantics - isn't the pixel origin the 0,0 coord relative to
        // the map pane? "left point of the map layer" can be confusing, specially
        // since there can be negative offsets.
        // @method getPixelOrigin(): Point
        // Returns the projected pixel coordinates of the top left point of
        // the map layer (useful in custom layer and overlay implementations).
        getPixelOrigin: function() {
          return this._checkIfLoaded(), this._pixelOrigin;
        },
        // @method getPixelWorldBounds(zoom?: Number): Bounds
        // Returns the world's bounds in pixel coordinates for zoom level `zoom`.
        // If `zoom` is omitted, the map's current zoom level is used.
        getPixelWorldBounds: function(t) {
          return this.options.crs.getProjectedBounds(t === void 0 ? this.getZoom() : t);
        },
        // @section Other Methods
        // @method getPane(pane: String|HTMLElement): HTMLElement
        // Returns a [map pane](#map-pane), given its name or its HTML element (its identity).
        getPane: function(t) {
          return typeof t == "string" ? this._panes[t] : t;
        },
        // @method getPanes(): Object
        // Returns a plain object containing the names of all [panes](#map-pane) as keys and
        // the panes as values.
        getPanes: function() {
          return this._panes;
        },
        // @method getContainer: HTMLElement
        // Returns the HTML element that contains the map.
        getContainer: function() {
          return this._container;
        },
        // @section Conversion Methods
        // @method getZoomScale(toZoom: Number, fromZoom: Number): Number
        // Returns the scale factor to be applied to a map transition from zoom level
        // `fromZoom` to `toZoom`. Used internally to help with zoom animations.
        getZoomScale: function(t, i) {
          var n = this.options.crs;
          return i = i === void 0 ? this._zoom : i, n.scale(t) / n.scale(i);
        },
        // @method getScaleZoom(scale: Number, fromZoom: Number): Number
        // Returns the zoom level that the map would end up at, if it is at `fromZoom`
        // level and everything is scaled by a factor of `scale`. Inverse of
        // [`getZoomScale`](#map-getZoomScale).
        getScaleZoom: function(t, i) {
          var n = this.options.crs;
          i = i === void 0 ? this._zoom : i;
          var r = n.zoom(t * n.scale(i));
          return isNaN(r) ? 1 / 0 : r;
        },
        // @method project(latlng: LatLng, zoom: Number): Point
        // Projects a geographical coordinate `LatLng` according to the projection
        // of the map's CRS, then scales it according to `zoom` and the CRS's
        // `Transformation`. The result is pixel coordinate relative to
        // the CRS origin.
        project: function(t, i) {
          return i = i === void 0 ? this._zoom : i, this.options.crs.latLngToPoint(Z(t), i);
        },
        // @method unproject(point: Point, zoom: Number): LatLng
        // Inverse of [`project`](#map-project).
        unproject: function(t, i) {
          return i = i === void 0 ? this._zoom : i, this.options.crs.pointToLatLng(M(t), i);
        },
        // @method layerPointToLatLng(point: Point): LatLng
        // Given a pixel coordinate relative to the [origin pixel](#map-getpixelorigin),
        // returns the corresponding geographical coordinate (for the current zoom level).
        layerPointToLatLng: function(t) {
          var i = M(t).add(this.getPixelOrigin());
          return this.unproject(i);
        },
        // @method latLngToLayerPoint(latlng: LatLng): Point
        // Given a geographical coordinate, returns the corresponding pixel coordinate
        // relative to the [origin pixel](#map-getpixelorigin).
        latLngToLayerPoint: function(t) {
          var i = this.project(Z(t))._round();
          return i._subtract(this.getPixelOrigin());
        },
        // @method wrapLatLng(latlng: LatLng): LatLng
        // Returns a `LatLng` where `lat` and `lng` has been wrapped according to the
        // map's CRS's `wrapLat` and `wrapLng` properties, if they are outside the
        // CRS's bounds.
        // By default this means longitude is wrapped around the dateline so its
        // value is between -180 and +180 degrees.
        wrapLatLng: function(t) {
          return this.options.crs.wrapLatLng(Z(t));
        },
        // @method wrapLatLngBounds(bounds: LatLngBounds): LatLngBounds
        // Returns a `LatLngBounds` with the same size as the given one, ensuring that
        // its center is within the CRS's bounds.
        // By default this means the center longitude is wrapped around the dateline so its
        // value is between -180 and +180 degrees, and the majority of the bounds
        // overlaps the CRS's bounds.
        wrapLatLngBounds: function(t) {
          return this.options.crs.wrapLatLngBounds(J(t));
        },
        // @method distance(latlng1: LatLng, latlng2: LatLng): Number
        // Returns the distance between two geographical coordinates according to
        // the map's CRS. By default this measures distance in meters.
        distance: function(t, i) {
          return this.options.crs.distance(Z(t), Z(i));
        },
        // @method containerPointToLayerPoint(point: Point): Point
        // Given a pixel coordinate relative to the map container, returns the corresponding
        // pixel coordinate relative to the [origin pixel](#map-getpixelorigin).
        containerPointToLayerPoint: function(t) {
          return M(t).subtract(this._getMapPanePos());
        },
        // @method layerPointToContainerPoint(point: Point): Point
        // Given a pixel coordinate relative to the [origin pixel](#map-getpixelorigin),
        // returns the corresponding pixel coordinate relative to the map container.
        layerPointToContainerPoint: function(t) {
          return M(t).add(this._getMapPanePos());
        },
        // @method containerPointToLatLng(point: Point): LatLng
        // Given a pixel coordinate relative to the map container, returns
        // the corresponding geographical coordinate (for the current zoom level).
        containerPointToLatLng: function(t) {
          var i = this.containerPointToLayerPoint(M(t));
          return this.layerPointToLatLng(i);
        },
        // @method latLngToContainerPoint(latlng: LatLng): Point
        // Given a geographical coordinate, returns the corresponding pixel coordinate
        // relative to the map container.
        latLngToContainerPoint: function(t) {
          return this.layerPointToContainerPoint(this.latLngToLayerPoint(Z(t)));
        },
        // @method mouseEventToContainerPoint(ev: MouseEvent): Point
        // Given a MouseEvent object, returns the pixel coordinate relative to the
        // map container where the event took place.
        mouseEventToContainerPoint: function(t) {
          return os(t, this._container);
        },
        // @method mouseEventToLayerPoint(ev: MouseEvent): Point
        // Given a MouseEvent object, returns the pixel coordinate relative to
        // the [origin pixel](#map-getpixelorigin) where the event took place.
        mouseEventToLayerPoint: function(t) {
          return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(t));
        },
        // @method mouseEventToLatLng(ev: MouseEvent): LatLng
        // Given a MouseEvent object, returns geographical coordinate where the
        // event took place.
        mouseEventToLatLng: function(t) {
          return this.layerPointToLatLng(this.mouseEventToLayerPoint(t));
        },
        // map initialization methods
        _initContainer: function(t) {
          var i = this._container = ns(t);
          if (i) {
            if (i._leaflet_id)
              throw new Error("Map container is already initialized.");
          } else throw new Error("Map container not found.");
          O(i, "scroll", this._onScroll, this), this._containerId = u(i);
        },
        _initLayout: function() {
          var t = this._container;
          this._fadeAnimated = this.options.fadeAnimation && D.any3d, B(t, "leaflet-container" + (D.touch ? " leaflet-touch" : "") + (D.retina ? " leaflet-retina" : "") + (D.ielt9 ? " leaflet-oldie" : "") + (D.safari ? " leaflet-safari" : "") + (this._fadeAnimated ? " leaflet-fade-anim" : ""));
          var i = be(t, "position");
          i !== "absolute" && i !== "relative" && i !== "fixed" && i !== "sticky" && (t.style.position = "relative"), this._initPanes(), this._initControlPos && this._initControlPos();
        },
        _initPanes: function() {
          var t = this._panes = {};
          this._paneRenderers = {}, this._mapPane = this.createPane("mapPane", this._container), X(this._mapPane, new z(0, 0)), this.createPane("tilePane"), this.createPane("overlayPane"), this.createPane("shadowPane"), this.createPane("markerPane"), this.createPane("tooltipPane"), this.createPane("popupPane"), this.options.markerZoomAnimation || (B(t.markerPane, "leaflet-zoom-hide"), B(t.shadowPane, "leaflet-zoom-hide"));
        },
        // private methods that modify map state
        // @section Map state change events
        _resetView: function(t, i, n) {
          X(this._mapPane, new z(0, 0));
          var r = !this._loaded;
          this._loaded = !0, i = this._limitZoom(i), this.fire("viewprereset");
          var l = this._zoom !== i;
          this._moveStart(l, n)._move(t, i)._moveEnd(l), this.fire("viewreset"), r && this.fire("load");
        },
        _moveStart: function(t, i) {
          return t && this.fire("zoomstart"), i || this.fire("movestart"), this;
        },
        _move: function(t, i, n, r) {
          i === void 0 && (i = this._zoom);
          var l = this._zoom !== i;
          return this._zoom = i, this._lastCenter = t, this._pixelOrigin = this._getNewPixelOrigin(t), r ? n && n.pinch && this.fire("zoom", n) : ((l || n && n.pinch) && this.fire("zoom", n), this.fire("move", n)), this;
        },
        _moveEnd: function(t) {
          return t && this.fire("zoomend"), this.fire("moveend");
        },
        _stop: function() {
          return dt(this._flyToFrame), this._panAnim && this._panAnim.stop(), this;
        },
        _rawPanBy: function(t) {
          X(this._mapPane, this._getMapPanePos().subtract(t));
        },
        _getZoomSpan: function() {
          return this.getMaxZoom() - this.getMinZoom();
        },
        _panInsideMaxBounds: function() {
          this._enforcingBounds || this.panInsideBounds(this.options.maxBounds);
        },
        _checkIfLoaded: function() {
          if (!this._loaded)
            throw new Error("Set map center and zoom first.");
        },
        // DOM event handling
        // @section Interaction events
        _initEvents: function(t) {
          this._targets = {}, this._targets[u(this._container)] = this;
          var i = t ? H : O;
          i(this._container, "click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup", this._handleDOMEvent, this), this.options.trackResize && i(window, "resize", this._onResize, this), D.any3d && this.options.transform3DLimit && (t ? this.off : this.on).call(this, "moveend", this._onMoveEnd);
        },
        _onResize: function() {
          dt(this._resizeRequest), this._resizeRequest = st(
            function() {
              this.invalidateSize({ debounceMoveend: !0 });
            },
            this
          );
        },
        _onScroll: function() {
          this._container.scrollTop = 0, this._container.scrollLeft = 0;
        },
        _onMoveEnd: function() {
          var t = this._getMapPanePos();
          Math.max(Math.abs(t.x), Math.abs(t.y)) >= this.options.transform3DLimit && this._resetView(this.getCenter(), this.getZoom());
        },
        _findEventTargets: function(t, i) {
          for (var n = [], r, l = i === "mouseout" || i === "mouseover", d = t.target || t.srcElement, m = !1; d; ) {
            if (r = this._targets[u(d)], r && (i === "click" || i === "preclick") && this._draggableMoved(r)) {
              m = !0;
              break;
            }
            if (r && r.listens(i, !0) && (l && !Vi(d, t) || (n.push(r), l)) || d === this._container)
              break;
            d = d.parentNode;
          }
          return !n.length && !m && !l && this.listens(i, !0) && (n = [this]), n;
        },
        _isClickDisabled: function(t) {
          for (; t && t !== this._container; ) {
            if (t._leaflet_disable_click)
              return !0;
            t = t.parentNode;
          }
        },
        _handleDOMEvent: function(t) {
          var i = t.target || t.srcElement;
          if (!(!this._loaded || i._leaflet_disable_events || t.type === "click" && this._isClickDisabled(i))) {
            var n = t.type;
            n === "mousedown" && Ui(i), this._fireDOMEvent(t, n);
          }
        },
        _mouseEvents: ["click", "dblclick", "mouseover", "mouseout", "contextmenu"],
        _fireDOMEvent: function(t, i, n) {
          if (t.type === "click") {
            var r = o({}, t);
            r.type = "preclick", this._fireDOMEvent(r, r.type, n);
          }
          var l = this._findEventTargets(t, i);
          if (n) {
            for (var d = [], m = 0; m < n.length; m++)
              n[m].listens(i, !0) && d.push(n[m]);
            l = d.concat(l);
          }
          if (l.length) {
            i === "contextmenu" && it(t);
            var v = l[0], y = {
              originalEvent: t
            };
            if (t.type !== "keypress" && t.type !== "keydown" && t.type !== "keyup") {
              var x = v.getLatLng && (!v._radius || v._radius <= 10);
              y.containerPoint = x ? this.latLngToContainerPoint(v.getLatLng()) : this.mouseEventToContainerPoint(t), y.layerPoint = this.containerPointToLayerPoint(y.containerPoint), y.latlng = x ? v.getLatLng() : this.layerPointToLatLng(y.layerPoint);
            }
            for (m = 0; m < l.length; m++)
              if (l[m].fire(i, y, !0), y.originalEvent._stopped || l[m].options.bubblingMouseEvents === !1 && $i(this._mouseEvents, i) !== -1)
                return;
          }
        },
        _draggableMoved: function(t) {
          return t = t.dragging && t.dragging.enabled() ? t : this, t.dragging && t.dragging.moved() || this.boxZoom && this.boxZoom.moved();
        },
        _clearHandlers: function() {
          for (var t = 0, i = this._handlers.length; t < i; t++)
            this._handlers[t].disable();
        },
        // @section Other Methods
        // @method whenReady(fn: Function, context?: Object): this
        // Runs the given function `fn` when the map gets initialized with
        // a view (center and zoom) and at least one layer, or immediately
        // if it's already initialized, optionally passing a function context.
        whenReady: function(t, i) {
          return this._loaded ? t.call(i || this, { target: this }) : this.on("load", t, i), this;
        },
        // private methods for getting map state
        _getMapPanePos: function() {
          return Wt(this._mapPane) || new z(0, 0);
        },
        _moved: function() {
          var t = this._getMapPanePos();
          return t && !t.equals([0, 0]);
        },
        _getTopLeftPoint: function(t, i) {
          var n = t && i !== void 0 ? this._getNewPixelOrigin(t, i) : this.getPixelOrigin();
          return n.subtract(this._getMapPanePos());
        },
        _getNewPixelOrigin: function(t, i) {
          var n = this.getSize()._divideBy(2);
          return this.project(t, i)._subtract(n)._add(this._getMapPanePos())._round();
        },
        _latLngToNewLayerPoint: function(t, i, n) {
          var r = this._getNewPixelOrigin(n, i);
          return this.project(t, i)._subtract(r);
        },
        _latLngBoundsToNewLayerBounds: function(t, i, n) {
          var r = this._getNewPixelOrigin(n, i);
          return rt([
            this.project(t.getSouthWest(), i)._subtract(r),
            this.project(t.getNorthWest(), i)._subtract(r),
            this.project(t.getSouthEast(), i)._subtract(r),
            this.project(t.getNorthEast(), i)._subtract(r)
          ]);
        },
        // layer point of the current center
        _getCenterLayerPoint: function() {
          return this.containerPointToLayerPoint(this.getSize()._divideBy(2));
        },
        // offset of the specified place to the current center in pixels
        _getCenterOffset: function(t) {
          return this.latLngToLayerPoint(t).subtract(this._getCenterLayerPoint());
        },
        // adjust center for view to get inside bounds
        _limitCenter: function(t, i, n) {
          if (!n)
            return t;
          var r = this.project(t, i), l = this.getSize().divideBy(2), d = new G(r.subtract(l), r.add(l)), m = this._getBoundsOffset(d, n, i);
          return Math.abs(m.x) <= 1 && Math.abs(m.y) <= 1 ? t : this.unproject(r.add(m), i);
        },
        // adjust offset for view to get inside bounds
        _limitOffset: function(t, i) {
          if (!i)
            return t;
          var n = this.getPixelBounds(), r = new G(n.min.add(t), n.max.add(t));
          return t.add(this._getBoundsOffset(r, i));
        },
        // returns offset needed for pxBounds to get inside maxBounds at a specified zoom
        _getBoundsOffset: function(t, i, n) {
          var r = rt(
            this.project(i.getNorthEast(), n),
            this.project(i.getSouthWest(), n)
          ), l = r.min.subtract(t.min), d = r.max.subtract(t.max), m = this._rebound(l.x, -d.x), v = this._rebound(l.y, -d.y);
          return new z(m, v);
        },
        _rebound: function(t, i) {
          return t + i > 0 ? Math.round(t - i) / 2 : Math.max(0, Math.ceil(t)) - Math.max(0, Math.floor(i));
        },
        _limitZoom: function(t) {
          var i = this.getMinZoom(), n = this.getMaxZoom(), r = D.any3d ? this.options.zoomSnap : 1;
          return r && (t = Math.round(t / r) * r), Math.max(i, Math.min(n, t));
        },
        _onPanTransitionStep: function() {
          this.fire("move");
        },
        _onPanTransitionEnd: function() {
          K(this._mapPane, "leaflet-pan-anim"), this.fire("moveend");
        },
        _tryAnimatedPan: function(t, i) {
          var n = this._getCenterOffset(t)._trunc();
          return (i && i.animate) !== !0 && !this.getSize().contains(n) ? !1 : (this.panBy(n, i), !0);
        },
        _createAnimProxy: function() {
          var t = this._proxy = q("div", "leaflet-proxy leaflet-zoom-animated");
          this._panes.mapPane.appendChild(t), this.on("zoomanim", function(i) {
            var n = zi, r = this._proxy.style[n];
            qt(this._proxy, this.project(i.center, i.zoom), this.getZoomScale(i.zoom, 1)), r === this._proxy.style[n] && this._animatingZoom && this._onZoomTransitionEnd();
          }, this), this.on("load moveend", this._animMoveEnd, this), this._on("unload", this._destroyAnimProxy, this);
        },
        _destroyAnimProxy: function() {
          V(this._proxy), this.off("load moveend", this._animMoveEnd, this), delete this._proxy;
        },
        _animMoveEnd: function() {
          var t = this.getCenter(), i = this.getZoom();
          qt(this._proxy, this.project(t, i), this.getZoomScale(i, 1));
        },
        _catchTransitionEnd: function(t) {
          this._animatingZoom && t.propertyName.indexOf("transform") >= 0 && this._onZoomTransitionEnd();
        },
        _nothingToAnimate: function() {
          return !this._container.getElementsByClassName("leaflet-zoom-animated").length;
        },
        _tryAnimatedZoom: function(t, i, n) {
          if (this._animatingZoom)
            return !0;
          if (n = n || {}, !this._zoomAnimated || n.animate === !1 || this._nothingToAnimate() || Math.abs(i - this._zoom) > this.options.zoomAnimationThreshold)
            return !1;
          var r = this.getZoomScale(i), l = this._getCenterOffset(t)._divideBy(1 - 1 / r);
          return n.animate !== !0 && !this.getSize().contains(l) ? !1 : (st(function() {
            this._moveStart(!0, n.noMoveStart || !1)._animateZoom(t, i, !0);
          }, this), !0);
        },
        _animateZoom: function(t, i, n, r) {
          this._mapPane && (n && (this._animatingZoom = !0, this._animateToCenter = t, this._animateToZoom = i, B(this._mapPane, "leaflet-zoom-anim")), this.fire("zoomanim", {
            center: t,
            zoom: i,
            noUpdate: r
          }), this._tempFireZoomEvent || (this._tempFireZoomEvent = this._zoom !== this._animateToZoom), this._move(this._animateToCenter, this._animateToZoom, void 0, !0), setTimeout(p(this._onZoomTransitionEnd, this), 250));
        },
        _onZoomTransitionEnd: function() {
          this._animatingZoom && (this._mapPane && K(this._mapPane, "leaflet-zoom-anim"), this._animatingZoom = !1, this._move(this._animateToCenter, this._animateToZoom, void 0, !0), this._tempFireZoomEvent && this.fire("zoom"), delete this._tempFireZoomEvent, this.fire("move"), this._moveEnd(!0));
        }
      });
      function ka(t, i) {
        return new U(t, i);
      }
      var mt = St.extend({
        // @section
        // @aka Control Options
        options: {
          // @option position: String = 'topright'
          // The position of the control (one of the map corners). Possible values are `'topleft'`,
          // `'topright'`, `'bottomleft'` or `'bottomright'`
          position: "topright"
        },
        initialize: function(t) {
          w(this, t);
        },
        /* @section
         * Classes extending L.Control will inherit the following methods:
         *
         * @method getPosition: string
         * Returns the position of the control.
         */
        getPosition: function() {
          return this.options.position;
        },
        // @method setPosition(position: string): this
        // Sets the position of the control.
        setPosition: function(t) {
          var i = this._map;
          return i && i.removeControl(this), this.options.position = t, i && i.addControl(this), this;
        },
        // @method getContainer: HTMLElement
        // Returns the HTMLElement that contains the control.
        getContainer: function() {
          return this._container;
        },
        // @method addTo(map: Map): this
        // Adds the control to the given map.
        addTo: function(t) {
          this.remove(), this._map = t;
          var i = this._container = this.onAdd(t), n = this.getPosition(), r = t._controlCorners[n];
          return B(i, "leaflet-control"), n.indexOf("bottom") !== -1 ? r.insertBefore(i, r.firstChild) : r.appendChild(i), this._map.on("unload", this.remove, this), this;
        },
        // @method remove: this
        // Removes the control from the map it is currently active on.
        remove: function() {
          return this._map ? (V(this._container), this.onRemove && this.onRemove(this._map), this._map.off("unload", this.remove, this), this._map = null, this) : this;
        },
        _refocusOnMap: function(t) {
          this._map && t && t.screenX > 0 && t.screenY > 0 && this._map.getContainer().focus();
        }
      }), Te = function(t) {
        return new mt(t);
      };
      U.include({
        // @method addControl(control: Control): this
        // Adds the given control to the map
        addControl: function(t) {
          return t.addTo(this), this;
        },
        // @method removeControl(control: Control): this
        // Removes the given control from the map
        removeControl: function(t) {
          return t.remove(), this;
        },
        _initControlPos: function() {
          var t = this._controlCorners = {}, i = "leaflet-", n = this._controlContainer = q("div", i + "control-container", this._container);
          function r(l, d) {
            var m = i + l + " " + i + d;
            t[l + d] = q("div", m, n);
          }
          r("top", "left"), r("top", "right"), r("bottom", "left"), r("bottom", "right");
        },
        _clearControlPos: function() {
          for (var t in this._controlCorners)
            V(this._controlCorners[t]);
          V(this._controlContainer), delete this._controlCorners, delete this._controlContainer;
        }
      });
      var ds = mt.extend({
        // @section
        // @aka Control.Layers options
        options: {
          // @option collapsed: Boolean = true
          // If `true`, the control will be collapsed into an icon and expanded on mouse hover, touch, or keyboard activation.
          collapsed: !0,
          position: "topright",
          // @option autoZIndex: Boolean = true
          // If `true`, the control will assign zIndexes in increasing order to all of its layers so that the order is preserved when switching them on/off.
          autoZIndex: !0,
          // @option hideSingleBase: Boolean = false
          // If `true`, the base layers in the control will be hidden when there is only one.
          hideSingleBase: !1,
          // @option sortLayers: Boolean = false
          // Whether to sort the layers. When `false`, layers will keep the order
          // in which they were added to the control.
          sortLayers: !1,
          // @option sortFunction: Function = *
          // A [compare function](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)
          // that will be used for sorting the layers, when `sortLayers` is `true`.
          // The function receives both the `L.Layer` instances and their names, as in
          // `sortFunction(layerA, layerB, nameA, nameB)`.
          // By default, it sorts layers alphabetically by their name.
          sortFunction: function(t, i, n, r) {
            return n < r ? -1 : r < n ? 1 : 0;
          }
        },
        initialize: function(t, i, n) {
          w(this, n), this._layerControlInputs = [], this._layers = [], this._lastZIndex = 0, this._handlingClick = !1, this._preventClick = !1;
          for (var r in t)
            this._addLayer(t[r], r);
          for (r in i)
            this._addLayer(i[r], r, !0);
        },
        onAdd: function(t) {
          this._initLayout(), this._update(), this._map = t, t.on("zoomend", this._checkDisabledLayers, this);
          for (var i = 0; i < this._layers.length; i++)
            this._layers[i].layer.on("add remove", this._onLayerChange, this);
          return this._container;
        },
        addTo: function(t) {
          return mt.prototype.addTo.call(this, t), this._expandIfNotCollapsed();
        },
        onRemove: function() {
          this._map.off("zoomend", this._checkDisabledLayers, this);
          for (var t = 0; t < this._layers.length; t++)
            this._layers[t].layer.off("add remove", this._onLayerChange, this);
        },
        // @method addBaseLayer(layer: Layer, name: String): this
        // Adds a base layer (radio button entry) with the given name to the control.
        addBaseLayer: function(t, i) {
          return this._addLayer(t, i), this._map ? this._update() : this;
        },
        // @method addOverlay(layer: Layer, name: String): this
        // Adds an overlay (checkbox entry) with the given name to the control.
        addOverlay: function(t, i) {
          return this._addLayer(t, i, !0), this._map ? this._update() : this;
        },
        // @method removeLayer(layer: Layer): this
        // Remove the given layer from the control.
        removeLayer: function(t) {
          t.off("add remove", this._onLayerChange, this);
          var i = this._getLayer(u(t));
          return i && this._layers.splice(this._layers.indexOf(i), 1), this._map ? this._update() : this;
        },
        // @method expand(): this
        // Expand the control container if collapsed.
        expand: function() {
          B(this._container, "leaflet-control-layers-expanded"), this._section.style.height = null;
          var t = this._map.getSize().y - (this._container.offsetTop + 50);
          return t < this._section.clientHeight ? (B(this._section, "leaflet-control-layers-scrollbar"), this._section.style.height = t + "px") : K(this._section, "leaflet-control-layers-scrollbar"), this._checkDisabledLayers(), this;
        },
        // @method collapse(): this
        // Collapse the control container if expanded.
        collapse: function() {
          return K(this._container, "leaflet-control-layers-expanded"), this;
        },
        _initLayout: function() {
          var t = "leaflet-control-layers", i = this._container = q("div", t), n = this.options.collapsed;
          i.setAttribute("aria-haspopup", !0), ke(i), Gi(i);
          var r = this._section = q("section", t + "-list");
          n && (this._map.on("click", this.collapse, this), O(i, {
            mouseenter: this._expandSafely,
            mouseleave: this.collapse
          }, this));
          var l = this._layersLink = q("a", t + "-toggle", i);
          l.href = "#", l.title = "Layers", l.setAttribute("role", "button"), O(l, {
            keydown: function(d) {
              d.keyCode === 13 && this._expandSafely();
            },
            // Certain screen readers intercept the key event and instead send a click event
            click: function(d) {
              it(d), this._expandSafely();
            }
          }, this), n || this.expand(), this._baseLayersList = q("div", t + "-base", r), this._separator = q("div", t + "-separator", r), this._overlaysList = q("div", t + "-overlays", r), i.appendChild(r);
        },
        _getLayer: function(t) {
          for (var i = 0; i < this._layers.length; i++)
            if (this._layers[i] && u(this._layers[i].layer) === t)
              return this._layers[i];
        },
        _addLayer: function(t, i, n) {
          this._map && t.on("add remove", this._onLayerChange, this), this._layers.push({
            layer: t,
            name: i,
            overlay: n
          }), this.options.sortLayers && this._layers.sort(p(function(r, l) {
            return this.options.sortFunction(r.layer, l.layer, r.name, l.name);
          }, this)), this.options.autoZIndex && t.setZIndex && (this._lastZIndex++, t.setZIndex(this._lastZIndex)), this._expandIfNotCollapsed();
        },
        _update: function() {
          if (!this._container)
            return this;
          He(this._baseLayersList), He(this._overlaysList), this._layerControlInputs = [];
          var t, i, n, r, l = 0;
          for (n = 0; n < this._layers.length; n++)
            r = this._layers[n], this._addItem(r), i = i || r.overlay, t = t || !r.overlay, l += r.overlay ? 0 : 1;
          return this.options.hideSingleBase && (t = t && l > 1, this._baseLayersList.style.display = t ? "" : "none"), this._separator.style.display = i && t ? "" : "none", this;
        },
        _onLayerChange: function(t) {
          this._handlingClick || this._update();
          var i = this._getLayer(u(t.target)), n = i.overlay ? t.type === "add" ? "overlayadd" : "overlayremove" : t.type === "add" ? "baselayerchange" : null;
          n && this._map.fire(n, i);
        },
        // IE7 bugs out if you create a radio dynamically, so you have to do it this hacky way (see https://stackoverflow.com/a/119079)
        _createRadioElement: function(t, i) {
          var n = '<input type="radio" class="leaflet-control-layers-selector" name="' + t + '"' + (i ? ' checked="checked"' : "") + "/>", r = document.createElement("div");
          return r.innerHTML = n, r.firstChild;
        },
        _addItem: function(t) {
          var i = document.createElement("label"), n = this._map.hasLayer(t.layer), r;
          t.overlay ? (r = document.createElement("input"), r.type = "checkbox", r.className = "leaflet-control-layers-selector", r.defaultChecked = n) : r = this._createRadioElement("leaflet-base-layers_" + u(this), n), this._layerControlInputs.push(r), r.layerId = u(t.layer), O(r, "click", this._onInputClick, this);
          var l = document.createElement("span");
          l.innerHTML = " " + t.name;
          var d = document.createElement("span");
          i.appendChild(d), d.appendChild(r), d.appendChild(l);
          var m = t.overlay ? this._overlaysList : this._baseLayersList;
          return m.appendChild(i), this._checkDisabledLayers(), i;
        },
        _onInputClick: function() {
          if (!this._preventClick) {
            var t = this._layerControlInputs, i, n, r = [], l = [];
            this._handlingClick = !0;
            for (var d = t.length - 1; d >= 0; d--)
              i = t[d], n = this._getLayer(i.layerId).layer, i.checked ? r.push(n) : i.checked || l.push(n);
            for (d = 0; d < l.length; d++)
              this._map.hasLayer(l[d]) && this._map.removeLayer(l[d]);
            for (d = 0; d < r.length; d++)
              this._map.hasLayer(r[d]) || this._map.addLayer(r[d]);
            this._handlingClick = !1, this._refocusOnMap();
          }
        },
        _checkDisabledLayers: function() {
          for (var t = this._layerControlInputs, i, n, r = this._map.getZoom(), l = t.length - 1; l >= 0; l--)
            i = t[l], n = this._getLayer(i.layerId).layer, i.disabled = n.options.minZoom !== void 0 && r < n.options.minZoom || n.options.maxZoom !== void 0 && r > n.options.maxZoom;
        },
        _expandIfNotCollapsed: function() {
          return this._map && !this.options.collapsed && this.expand(), this;
        },
        _expandSafely: function() {
          var t = this._section;
          this._preventClick = !0, O(t, "click", it), this.expand();
          var i = this;
          setTimeout(function() {
            H(t, "click", it), i._preventClick = !1;
          });
        }
      }), Ta = function(t, i, n) {
        return new ds(t, i, n);
      }, Ki = mt.extend({
        // @section
        // @aka Control.Zoom options
        options: {
          position: "topleft",
          // @option zoomInText: String = '<span aria-hidden="true">+</span>'
          // The text set on the 'zoom in' button.
          zoomInText: '<span aria-hidden="true">+</span>',
          // @option zoomInTitle: String = 'Zoom in'
          // The title set on the 'zoom in' button.
          zoomInTitle: "Zoom in",
          // @option zoomOutText: String = '<span aria-hidden="true">&#x2212;</span>'
          // The text set on the 'zoom out' button.
          zoomOutText: '<span aria-hidden="true">&#x2212;</span>',
          // @option zoomOutTitle: String = 'Zoom out'
          // The title set on the 'zoom out' button.
          zoomOutTitle: "Zoom out"
        },
        onAdd: function(t) {
          var i = "leaflet-control-zoom", n = q("div", i + " leaflet-bar"), r = this.options;
          return this._zoomInButton = this._createButton(
            r.zoomInText,
            r.zoomInTitle,
            i + "-in",
            n,
            this._zoomIn
          ), this._zoomOutButton = this._createButton(
            r.zoomOutText,
            r.zoomOutTitle,
            i + "-out",
            n,
            this._zoomOut
          ), this._updateDisabled(), t.on("zoomend zoomlevelschange", this._updateDisabled, this), n;
        },
        onRemove: function(t) {
          t.off("zoomend zoomlevelschange", this._updateDisabled, this);
        },
        disable: function() {
          return this._disabled = !0, this._updateDisabled(), this;
        },
        enable: function() {
          return this._disabled = !1, this._updateDisabled(), this;
        },
        _zoomIn: function(t) {
          !this._disabled && this._map._zoom < this._map.getMaxZoom() && this._map.zoomIn(this._map.options.zoomDelta * (t.shiftKey ? 3 : 1));
        },
        _zoomOut: function(t) {
          !this._disabled && this._map._zoom > this._map.getMinZoom() && this._map.zoomOut(this._map.options.zoomDelta * (t.shiftKey ? 3 : 1));
        },
        _createButton: function(t, i, n, r, l) {
          var d = q("a", n, r);
          return d.innerHTML = t, d.href = "#", d.title = i, d.setAttribute("role", "button"), d.setAttribute("aria-label", i), ke(d), O(d, "click", Ht), O(d, "click", l, this), O(d, "click", this._refocusOnMap, this), d;
        },
        _updateDisabled: function() {
          var t = this._map, i = "leaflet-disabled";
          K(this._zoomInButton, i), K(this._zoomOutButton, i), this._zoomInButton.setAttribute("aria-disabled", "false"), this._zoomOutButton.setAttribute("aria-disabled", "false"), (this._disabled || t._zoom === t.getMinZoom()) && (B(this._zoomOutButton, i), this._zoomOutButton.setAttribute("aria-disabled", "true")), (this._disabled || t._zoom === t.getMaxZoom()) && (B(this._zoomInButton, i), this._zoomInButton.setAttribute("aria-disabled", "true"));
        }
      });
      U.mergeOptions({
        zoomControl: !0
      }), U.addInitHook(function() {
        this.options.zoomControl && (this.zoomControl = new Ki(), this.addControl(this.zoomControl));
      });
      var Ea = function(t) {
        return new Ki(t);
      }, cs = mt.extend({
        // @section
        // @aka Control.Scale options
        options: {
          position: "bottomleft",
          // @option maxWidth: Number = 100
          // Maximum width of the control in pixels. The width is set dynamically to show round values (e.g. 100, 200, 500).
          maxWidth: 100,
          // @option metric: Boolean = True
          // Whether to show the metric scale line (m/km).
          metric: !0,
          // @option imperial: Boolean = True
          // Whether to show the imperial scale line (mi/ft).
          imperial: !0
          // @option updateWhenIdle: Boolean = false
          // If `true`, the control is updated on [`moveend`](#map-moveend), otherwise it's always up-to-date (updated on [`move`](#map-move)).
        },
        onAdd: function(t) {
          var i = "leaflet-control-scale", n = q("div", i), r = this.options;
          return this._addScales(r, i + "-line", n), t.on(r.updateWhenIdle ? "moveend" : "move", this._update, this), t.whenReady(this._update, this), n;
        },
        onRemove: function(t) {
          t.off(this.options.updateWhenIdle ? "moveend" : "move", this._update, this);
        },
        _addScales: function(t, i, n) {
          t.metric && (this._mScale = q("div", i, n)), t.imperial && (this._iScale = q("div", i, n));
        },
        _update: function() {
          var t = this._map, i = t.getSize().y / 2, n = t.distance(
            t.containerPointToLatLng([0, i]),
            t.containerPointToLatLng([this.options.maxWidth, i])
          );
          this._updateScales(n);
        },
        _updateScales: function(t) {
          this.options.metric && t && this._updateMetric(t), this.options.imperial && t && this._updateImperial(t);
        },
        _updateMetric: function(t) {
          var i = this._getRoundNum(t), n = i < 1e3 ? i + " m" : i / 1e3 + " km";
          this._updateScale(this._mScale, n, i / t);
        },
        _updateImperial: function(t) {
          var i = t * 3.2808399, n, r, l;
          i > 5280 ? (n = i / 5280, r = this._getRoundNum(n), this._updateScale(this._iScale, r + " mi", r / n)) : (l = this._getRoundNum(i), this._updateScale(this._iScale, l + " ft", l / i));
        },
        _updateScale: function(t, i, n) {
          t.style.width = Math.round(this.options.maxWidth * n) + "px", t.innerHTML = i;
        },
        _getRoundNum: function(t) {
          var i = Math.pow(10, (Math.floor(t) + "").length - 1), n = t / i;
          return n = n >= 10 ? 10 : n >= 5 ? 5 : n >= 3 ? 3 : n >= 2 ? 2 : 1, i * n;
        }
      }), Sa = function(t) {
        return new cs(t);
      }, Pa = '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>', Yi = mt.extend({
        // @section
        // @aka Control.Attribution options
        options: {
          position: "bottomright",
          // @option prefix: String|false = 'Leaflet'
          // The HTML text shown before the attributions. Pass `false` to disable.
          prefix: '<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">' + (D.inlineSvg ? Pa + " " : "") + "Leaflet</a>"
        },
        initialize: function(t) {
          w(this, t), this._attributions = {};
        },
        onAdd: function(t) {
          t.attributionControl = this, this._container = q("div", "leaflet-control-attribution"), ke(this._container);
          for (var i in t._layers)
            t._layers[i].getAttribution && this.addAttribution(t._layers[i].getAttribution());
          return this._update(), t.on("layeradd", this._addAttribution, this), this._container;
        },
        onRemove: function(t) {
          t.off("layeradd", this._addAttribution, this);
        },
        _addAttribution: function(t) {
          t.layer.getAttribution && (this.addAttribution(t.layer.getAttribution()), t.layer.once("remove", function() {
            this.removeAttribution(t.layer.getAttribution());
          }, this));
        },
        // @method setPrefix(prefix: String|false): this
        // The HTML text shown before the attributions. Pass `false` to disable.
        setPrefix: function(t) {
          return this.options.prefix = t, this._update(), this;
        },
        // @method addAttribution(text: String): this
        // Adds an attribution text (e.g. `'&copy; OpenStreetMap contributors'`).
        addAttribution: function(t) {
          return t ? (this._attributions[t] || (this._attributions[t] = 0), this._attributions[t]++, this._update(), this) : this;
        },
        // @method removeAttribution(text: String): this
        // Removes an attribution text.
        removeAttribution: function(t) {
          return t ? (this._attributions[t] && (this._attributions[t]--, this._update()), this) : this;
        },
        _update: function() {
          if (this._map) {
            var t = [];
            for (var i in this._attributions)
              this._attributions[i] && t.push(i);
            var n = [];
            this.options.prefix && n.push(this.options.prefix), t.length && n.push(t.join(", ")), this._container.innerHTML = n.join(' <span aria-hidden="true">|</span> ');
          }
        }
      });
      U.mergeOptions({
        attributionControl: !0
      }), U.addInitHook(function() {
        this.options.attributionControl && new Yi().addTo(this);
      });
      var Da = function(t) {
        return new Yi(t);
      };
      mt.Layers = ds, mt.Zoom = Ki, mt.Scale = cs, mt.Attribution = Yi, Te.layers = Ta, Te.zoom = Ea, Te.scale = Sa, Te.attribution = Da;
      var wt = St.extend({
        initialize: function(t) {
          this._map = t;
        },
        // @method enable(): this
        // Enables the handler
        enable: function() {
          return this._enabled ? this : (this._enabled = !0, this.addHooks(), this);
        },
        // @method disable(): this
        // Disables the handler
        disable: function() {
          return this._enabled ? (this._enabled = !1, this.removeHooks(), this) : this;
        },
        // @method enabled(): Boolean
        // Returns `true` if the handler is enabled
        enabled: function() {
          return !!this._enabled;
        }
        // @section Extension methods
        // Classes inheriting from `Handler` must implement the two following methods:
        // @method addHooks()
        // Called when the handler is enabled, should add event hooks.
        // @method removeHooks()
        // Called when the handler is disabled, should remove the event hooks added previously.
      });
      wt.addTo = function(t, i) {
        return t.addHandler(i, this), this;
      };
      var Aa = { Events: lt }, us = D.touch ? "touchstart mousedown" : "mousedown", Rt = ge.extend({
        options: {
          // @section
          // @aka Draggable options
          // @option clickTolerance: Number = 3
          // The max number of pixels a user can shift the mouse pointer during a click
          // for it to be considered a valid click (as opposed to a mouse drag).
          clickTolerance: 3
        },
        // @constructor L.Draggable(el: HTMLElement, dragHandle?: HTMLElement, preventOutline?: Boolean, options?: Draggable options)
        // Creates a `Draggable` object for moving `el` when you start dragging the `dragHandle` element (equals `el` itself by default).
        initialize: function(t, i, n, r) {
          w(this, r), this._element = t, this._dragStartTarget = i || t, this._preventOutline = n;
        },
        // @method enable()
        // Enables the dragging ability
        enable: function() {
          this._enabled || (O(this._dragStartTarget, us, this._onDown, this), this._enabled = !0);
        },
        // @method disable()
        // Disables the dragging ability
        disable: function() {
          this._enabled && (Rt._dragging === this && this.finishDrag(!0), H(this._dragStartTarget, us, this._onDown, this), this._enabled = !1, this._moved = !1);
        },
        _onDown: function(t) {
          if (this._enabled && (this._moved = !1, !Oi(this._element, "leaflet-zoom-anim"))) {
            if (t.touches && t.touches.length !== 1) {
              Rt._dragging === this && this.finishDrag();
              return;
            }
            if (!(Rt._dragging || t.shiftKey || t.which !== 1 && t.button !== 1 && !t.touches) && (Rt._dragging = this, this._preventOutline && Ui(this._element), Bi(), xe(), !this._moving)) {
              this.fire("down");
              var i = t.touches ? t.touches[0] : t, n = ss(this._element);
              this._startPoint = new z(i.clientX, i.clientY), this._startPos = Wt(this._element), this._parentScale = qi(n);
              var r = t.type === "mousedown";
              O(document, r ? "mousemove" : "touchmove", this._onMove, this), O(document, r ? "mouseup" : "touchend touchcancel", this._onUp, this);
            }
          }
        },
        _onMove: function(t) {
          if (this._enabled) {
            if (t.touches && t.touches.length > 1) {
              this._moved = !0;
              return;
            }
            var i = t.touches && t.touches.length === 1 ? t.touches[0] : t, n = new z(i.clientX, i.clientY)._subtract(this._startPoint);
            !n.x && !n.y || Math.abs(n.x) + Math.abs(n.y) < this.options.clickTolerance || (n.x /= this._parentScale.x, n.y /= this._parentScale.y, it(t), this._moved || (this.fire("dragstart"), this._moved = !0, B(document.body, "leaflet-dragging"), this._lastTarget = t.target || t.srcElement, window.SVGElementInstance && this._lastTarget instanceof window.SVGElementInstance && (this._lastTarget = this._lastTarget.correspondingUseElement), B(this._lastTarget, "leaflet-drag-target")), this._newPos = this._startPos.add(n), this._moving = !0, this._lastEvent = t, this._updatePosition());
          }
        },
        _updatePosition: function() {
          var t = { originalEvent: this._lastEvent };
          this.fire("predrag", t), X(this._element, this._newPos), this.fire("drag", t);
        },
        _onUp: function() {
          this._enabled && this.finishDrag();
        },
        finishDrag: function(t) {
          K(document.body, "leaflet-dragging"), this._lastTarget && (K(this._lastTarget, "leaflet-drag-target"), this._lastTarget = null), H(document, "mousemove touchmove", this._onMove, this), H(document, "mouseup touchend touchcancel", this._onUp, this), Fi(), we();
          var i = this._moved && this._moving;
          this._moving = !1, Rt._dragging = !1, i && this.fire("dragend", {
            noInertia: t,
            distance: this._newPos.distanceTo(this._startPos)
          });
        }
      });
      function ps(t, i, n) {
        var r, l = [1, 4, 2, 8], d, m, v, y, x, E, I, F;
        for (d = 0, E = t.length; d < E; d++)
          t[d]._code = Gt(t[d], i);
        for (v = 0; v < 4; v++) {
          for (I = l[v], r = [], d = 0, E = t.length, m = E - 1; d < E; m = d++)
            y = t[d], x = t[m], y._code & I ? x._code & I || (F = Je(x, y, I, i, n), F._code = Gt(F, i), r.push(F)) : (x._code & I && (F = Je(x, y, I, i, n), F._code = Gt(F, i), r.push(F)), r.push(y));
          t = r;
        }
        return t;
      }
      function fs(t, i) {
        var n, r, l, d, m, v, y, x, E;
        if (!t || t.length === 0)
          throw new Error("latlngs not passed");
        ut(t) || (console.warn("latlngs are not flat! Only the first ring will be used"), t = t[0]);
        var I = Z([0, 0]), F = J(t), nt = F.getNorthWest().distanceTo(F.getSouthWest()) * F.getNorthEast().distanceTo(F.getNorthWest());
        nt < 1700 && (I = Ji(t));
        var et = t.length, pt = [];
        for (n = 0; n < et; n++) {
          var ot = Z(t[n]);
          pt.push(i.project(Z([ot.lat - I.lat, ot.lng - I.lng])));
        }
        for (v = y = x = 0, n = 0, r = et - 1; n < et; r = n++)
          l = pt[n], d = pt[r], m = l.y * d.x - d.y * l.x, y += (l.x + d.x) * m, x += (l.y + d.y) * m, v += m * 3;
        v === 0 ? E = pt[0] : E = [y / v, x / v];
        var oe = i.unproject(M(E));
        return Z([oe.lat + I.lat, oe.lng + I.lng]);
      }
      function Ji(t) {
        for (var i = 0, n = 0, r = 0, l = 0; l < t.length; l++) {
          var d = Z(t[l]);
          i += d.lat, n += d.lng, r++;
        }
        return Z([i / r, n / r]);
      }
      var Ia = {
        __proto__: null,
        clipPolygon: ps,
        polygonCenter: fs,
        centroid: Ji
      };
      function ms(t, i) {
        if (!i || !t.length)
          return t.slice();
        var n = i * i;
        return t = Ma(t, n), t = La(t, n), t;
      }
      function gs(t, i, n) {
        return Math.sqrt(Ee(t, i, n, !0));
      }
      function Ca(t, i, n) {
        return Ee(t, i, n);
      }
      function La(t, i) {
        var n = t.length, r = typeof Uint8Array < "u" ? Uint8Array : Array, l = new r(n);
        l[0] = l[n - 1] = 1, Xi(t, l, i, 0, n - 1);
        var d, m = [];
        for (d = 0; d < n; d++)
          l[d] && m.push(t[d]);
        return m;
      }
      function Xi(t, i, n, r, l) {
        var d = 0, m, v, y;
        for (v = r + 1; v <= l - 1; v++)
          y = Ee(t[v], t[r], t[l], !0), y > d && (m = v, d = y);
        d > n && (i[m] = 1, Xi(t, i, n, r, m), Xi(t, i, n, m, l));
      }
      function Ma(t, i) {
        for (var n = [t[0]], r = 1, l = 0, d = t.length; r < d; r++)
          za(t[r], t[l]) > i && (n.push(t[r]), l = r);
        return l < d - 1 && n.push(t[d - 1]), n;
      }
      var vs;
      function _s(t, i, n, r, l) {
        var d = r ? vs : Gt(t, n), m = Gt(i, n), v, y, x;
        for (vs = m; ; ) {
          if (!(d | m))
            return [t, i];
          if (d & m)
            return !1;
          v = d || m, y = Je(t, i, v, n, l), x = Gt(y, n), v === d ? (t = y, d = x) : (i = y, m = x);
        }
      }
      function Je(t, i, n, r, l) {
        var d = i.x - t.x, m = i.y - t.y, v = r.min, y = r.max, x, E;
        return n & 8 ? (x = t.x + d * (y.y - t.y) / m, E = y.y) : n & 4 ? (x = t.x + d * (v.y - t.y) / m, E = v.y) : n & 2 ? (x = y.x, E = t.y + m * (y.x - t.x) / d) : n & 1 && (x = v.x, E = t.y + m * (v.x - t.x) / d), new z(x, E, l);
      }
      function Gt(t, i) {
        var n = 0;
        return t.x < i.min.x ? n |= 1 : t.x > i.max.x && (n |= 2), t.y < i.min.y ? n |= 4 : t.y > i.max.y && (n |= 8), n;
      }
      function za(t, i) {
        var n = i.x - t.x, r = i.y - t.y;
        return n * n + r * r;
      }
      function Ee(t, i, n, r) {
        var l = i.x, d = i.y, m = n.x - l, v = n.y - d, y = m * m + v * v, x;
        return y > 0 && (x = ((t.x - l) * m + (t.y - d) * v) / y, x > 1 ? (l = n.x, d = n.y) : x > 0 && (l += m * x, d += v * x)), m = t.x - l, v = t.y - d, r ? m * m + v * v : new z(l, d);
      }
      function ut(t) {
        return !tt(t[0]) || typeof t[0][0] != "object" && typeof t[0][0] < "u";
      }
      function ys(t) {
        return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."), ut(t);
      }
      function bs(t, i) {
        var n, r, l, d, m, v, y, x;
        if (!t || t.length === 0)
          throw new Error("latlngs not passed");
        ut(t) || (console.warn("latlngs are not flat! Only the first ring will be used"), t = t[0]);
        var E = Z([0, 0]), I = J(t), F = I.getNorthWest().distanceTo(I.getSouthWest()) * I.getNorthEast().distanceTo(I.getNorthWest());
        F < 1700 && (E = Ji(t));
        var nt = t.length, et = [];
        for (n = 0; n < nt; n++) {
          var pt = Z(t[n]);
          et.push(i.project(Z([pt.lat - E.lat, pt.lng - E.lng])));
        }
        for (n = 0, r = 0; n < nt - 1; n++)
          r += et[n].distanceTo(et[n + 1]) / 2;
        if (r === 0)
          x = et[0];
        else
          for (n = 0, d = 0; n < nt - 1; n++)
            if (m = et[n], v = et[n + 1], l = m.distanceTo(v), d += l, d > r) {
              y = (d - r) / l, x = [
                v.x - y * (v.x - m.x),
                v.y - y * (v.y - m.y)
              ];
              break;
            }
        var ot = i.unproject(M(x));
        return Z([ot.lat + E.lat, ot.lng + E.lng]);
      }
      var Oa = {
        __proto__: null,
        simplify: ms,
        pointToSegmentDistance: gs,
        closestPointOnSegment: Ca,
        clipSegment: _s,
        _getEdgeIntersection: Je,
        _getBitCode: Gt,
        _sqClosestPointOnSegment: Ee,
        isFlat: ut,
        _flat: ys,
        polylineCenter: bs
      }, Qi = {
        project: function(t) {
          return new z(t.lng, t.lat);
        },
        unproject: function(t) {
          return new j(t.y, t.x);
        },
        bounds: new G([-180, -90], [180, 90])
      }, tn = {
        R: 6378137,
        R_MINOR: 6356752314245179e-9,
        bounds: new G([-2003750834279e-5, -1549657073972e-5], [2003750834279e-5, 1876465623138e-5]),
        project: function(t) {
          var i = Math.PI / 180, n = this.R, r = t.lat * i, l = this.R_MINOR / n, d = Math.sqrt(1 - l * l), m = d * Math.sin(r), v = Math.tan(Math.PI / 4 - r / 2) / Math.pow((1 - m) / (1 + m), d / 2);
          return r = -n * Math.log(Math.max(v, 1e-10)), new z(t.lng * i * n, r);
        },
        unproject: function(t) {
          for (var i = 180 / Math.PI, n = this.R, r = this.R_MINOR / n, l = Math.sqrt(1 - r * r), d = Math.exp(-t.y / n), m = Math.PI / 2 - 2 * Math.atan(d), v = 0, y = 0.1, x; v < 15 && Math.abs(y) > 1e-7; v++)
            x = l * Math.sin(m), x = Math.pow((1 - x) / (1 + x), l / 2), y = Math.PI / 2 - 2 * Math.atan(d * x) - m, m += y;
          return new j(m * i, t.x * i / n);
        }
      }, Ra = {
        __proto__: null,
        LonLat: Qi,
        Mercator: tn,
        SphericalMercator: Ei
      }, Na = o({}, Ot, {
        code: "EPSG:3395",
        projection: tn,
        transformation: (function() {
          var t = 0.5 / (Math.PI * tn.R);
          return ve(t, 0.5, -t, 0.5);
        })()
      }), xs = o({}, Ot, {
        code: "EPSG:4326",
        projection: Qi,
        transformation: ve(1 / 180, 1, -1 / 180, 0.5)
      }), Ba = o({}, Pt, {
        projection: Qi,
        transformation: ve(1, 0, -1, 0),
        scale: function(t) {
          return Math.pow(2, t);
        },
        zoom: function(t) {
          return Math.log(t) / Math.LN2;
        },
        distance: function(t, i) {
          var n = i.lng - t.lng, r = i.lat - t.lat;
          return Math.sqrt(n * n + r * r);
        },
        infinite: !0
      });
      Pt.Earth = Ot, Pt.EPSG3395 = Na, Pt.EPSG3857 = Pi, Pt.EPSG900913 = jr, Pt.EPSG4326 = xs, Pt.Simple = Ba;
      var gt = ge.extend({
        // Classes extending `L.Layer` will inherit the following options:
        options: {
          // @option pane: String = 'overlayPane'
          // By default the layer will be added to the map's [overlay pane](#map-overlaypane). Overriding this option will cause the layer to be placed on another pane by default.
          pane: "overlayPane",
          // @option attribution: String = null
          // String to be shown in the attribution control, e.g. "© OpenStreetMap contributors". It describes the layer data and is often a legal obligation towards copyright holders and tile providers.
          attribution: null,
          bubblingMouseEvents: !0
        },
        /* @section
         * Classes extending `L.Layer` will inherit the following methods:
         *
         * @method addTo(map: Map|LayerGroup): this
         * Adds the layer to the given map or layer group.
         */
        addTo: function(t) {
          return t.addLayer(this), this;
        },
        // @method remove: this
        // Removes the layer from the map it is currently active on.
        remove: function() {
          return this.removeFrom(this._map || this._mapToAdd);
        },
        // @method removeFrom(map: Map): this
        // Removes the layer from the given map
        //
        // @alternative
        // @method removeFrom(group: LayerGroup): this
        // Removes the layer from the given `LayerGroup`
        removeFrom: function(t) {
          return t && t.removeLayer(this), this;
        },
        // @method getPane(name? : String): HTMLElement
        // Returns the `HTMLElement` representing the named pane on the map. If `name` is omitted, returns the pane for this layer.
        getPane: function(t) {
          return this._map.getPane(t ? this.options[t] || t : this.options.pane);
        },
        addInteractiveTarget: function(t) {
          return this._map._targets[u(t)] = this, this;
        },
        removeInteractiveTarget: function(t) {
          return delete this._map._targets[u(t)], this;
        },
        // @method getAttribution: String
        // Used by the `attribution control`, returns the [attribution option](#gridlayer-attribution).
        getAttribution: function() {
          return this.options.attribution;
        },
        _layerAdd: function(t) {
          var i = t.target;
          if (i.hasLayer(this)) {
            if (this._map = i, this._zoomAnimated = i._zoomAnimated, this.getEvents) {
              var n = this.getEvents();
              i.on(n, this), this.once("remove", function() {
                i.off(n, this);
              }, this);
            }
            this.onAdd(i), this.fire("add"), i.fire("layeradd", { layer: this });
          }
        }
      });
      U.include({
        // @method addLayer(layer: Layer): this
        // Adds the given layer to the map
        addLayer: function(t) {
          if (!t._layerAdd)
            throw new Error("The provided object is not a Layer.");
          var i = u(t);
          return this._layers[i] ? this : (this._layers[i] = t, t._mapToAdd = this, t.beforeAdd && t.beforeAdd(this), this.whenReady(t._layerAdd, t), this);
        },
        // @method removeLayer(layer: Layer): this
        // Removes the given layer from the map.
        removeLayer: function(t) {
          var i = u(t);
          return this._layers[i] ? (this._loaded && t.onRemove(this), delete this._layers[i], this._loaded && (this.fire("layerremove", { layer: t }), t.fire("remove")), t._map = t._mapToAdd = null, this) : this;
        },
        // @method hasLayer(layer: Layer): Boolean
        // Returns `true` if the given layer is currently added to the map
        hasLayer: function(t) {
          return u(t) in this._layers;
        },
        /* @method eachLayer(fn: Function, context?: Object): this
         * Iterates over the layers of the map, optionally specifying context of the iterator function.
         * ```
         * map.eachLayer(function(layer){
         *     layer.bindPopup('Hello');
         * });
         * ```
         */
        eachLayer: function(t, i) {
          for (var n in this._layers)
            t.call(i, this._layers[n]);
          return this;
        },
        _addLayers: function(t) {
          t = t ? tt(t) ? t : [t] : [];
          for (var i = 0, n = t.length; i < n; i++)
            this.addLayer(t[i]);
        },
        _addZoomLimit: function(t) {
          (!isNaN(t.options.maxZoom) || !isNaN(t.options.minZoom)) && (this._zoomBoundLayers[u(t)] = t, this._updateZoomLevels());
        },
        _removeZoomLimit: function(t) {
          var i = u(t);
          this._zoomBoundLayers[i] && (delete this._zoomBoundLayers[i], this._updateZoomLevels());
        },
        _updateZoomLevels: function() {
          var t = 1 / 0, i = -1 / 0, n = this._getZoomSpan();
          for (var r in this._zoomBoundLayers) {
            var l = this._zoomBoundLayers[r].options;
            t = l.minZoom === void 0 ? t : Math.min(t, l.minZoom), i = l.maxZoom === void 0 ? i : Math.max(i, l.maxZoom);
          }
          this._layersMaxZoom = i === -1 / 0 ? void 0 : i, this._layersMinZoom = t === 1 / 0 ? void 0 : t, n !== this._getZoomSpan() && this.fire("zoomlevelschange"), this.options.maxZoom === void 0 && this._layersMaxZoom && this.getZoom() > this._layersMaxZoom && this.setZoom(this._layersMaxZoom), this.options.minZoom === void 0 && this._layersMinZoom && this.getZoom() < this._layersMinZoom && this.setZoom(this._layersMinZoom);
        }
      });
      var ie = gt.extend({
        initialize: function(t, i) {
          w(this, i), this._layers = {};
          var n, r;
          if (t)
            for (n = 0, r = t.length; n < r; n++)
              this.addLayer(t[n]);
        },
        // @method addLayer(layer: Layer): this
        // Adds the given layer to the group.
        addLayer: function(t) {
          var i = this.getLayerId(t);
          return this._layers[i] = t, this._map && this._map.addLayer(t), this;
        },
        // @method removeLayer(layer: Layer): this
        // Removes the given layer from the group.
        // @alternative
        // @method removeLayer(id: Number): this
        // Removes the layer with the given internal ID from the group.
        removeLayer: function(t) {
          var i = t in this._layers ? t : this.getLayerId(t);
          return this._map && this._layers[i] && this._map.removeLayer(this._layers[i]), delete this._layers[i], this;
        },
        // @method hasLayer(layer: Layer): Boolean
        // Returns `true` if the given layer is currently added to the group.
        // @alternative
        // @method hasLayer(id: Number): Boolean
        // Returns `true` if the given internal ID is currently added to the group.
        hasLayer: function(t) {
          var i = typeof t == "number" ? t : this.getLayerId(t);
          return i in this._layers;
        },
        // @method clearLayers(): this
        // Removes all the layers from the group.
        clearLayers: function() {
          return this.eachLayer(this.removeLayer, this);
        },
        // @method invoke(methodName: String, …): this
        // Calls `methodName` on every layer contained in this group, passing any
        // additional parameters. Has no effect if the layers contained do not
        // implement `methodName`.
        invoke: function(t) {
          var i = Array.prototype.slice.call(arguments, 1), n, r;
          for (n in this._layers)
            r = this._layers[n], r[t] && r[t].apply(r, i);
          return this;
        },
        onAdd: function(t) {
          this.eachLayer(t.addLayer, t);
        },
        onRemove: function(t) {
          this.eachLayer(t.removeLayer, t);
        },
        // @method eachLayer(fn: Function, context?: Object): this
        // Iterates over the layers of the group, optionally specifying context of the iterator function.
        // ```js
        // group.eachLayer(function (layer) {
        // 	layer.bindPopup('Hello');
        // });
        // ```
        eachLayer: function(t, i) {
          for (var n in this._layers)
            t.call(i, this._layers[n]);
          return this;
        },
        // @method getLayer(id: Number): Layer
        // Returns the layer with the given internal ID.
        getLayer: function(t) {
          return this._layers[t];
        },
        // @method getLayers(): Layer[]
        // Returns an array of all the layers added to the group.
        getLayers: function() {
          var t = [];
          return this.eachLayer(t.push, t), t;
        },
        // @method setZIndex(zIndex: Number): this
        // Calls `setZIndex` on every layer contained in this group, passing the z-index.
        setZIndex: function(t) {
          return this.invoke("setZIndex", t);
        },
        // @method getLayerId(layer: Layer): Number
        // Returns the internal ID for a layer
        getLayerId: function(t) {
          return u(t);
        }
      }), Fa = function(t, i) {
        return new ie(t, i);
      }, Dt = ie.extend({
        addLayer: function(t) {
          return this.hasLayer(t) ? this : (t.addEventParent(this), ie.prototype.addLayer.call(this, t), this.fire("layeradd", { layer: t }));
        },
        removeLayer: function(t) {
          return this.hasLayer(t) ? (t in this._layers && (t = this._layers[t]), t.removeEventParent(this), ie.prototype.removeLayer.call(this, t), this.fire("layerremove", { layer: t })) : this;
        },
        // @method setStyle(style: Path options): this
        // Sets the given path options to each layer of the group that has a `setStyle` method.
        setStyle: function(t) {
          return this.invoke("setStyle", t);
        },
        // @method bringToFront(): this
        // Brings the layer group to the top of all other layers
        bringToFront: function() {
          return this.invoke("bringToFront");
        },
        // @method bringToBack(): this
        // Brings the layer group to the back of all other layers
        bringToBack: function() {
          return this.invoke("bringToBack");
        },
        // @method getBounds(): LatLngBounds
        // Returns the LatLngBounds of the Feature Group (created from bounds and coordinates of its children).
        getBounds: function() {
          var t = new at();
          for (var i in this._layers) {
            var n = this._layers[i];
            t.extend(n.getBounds ? n.getBounds() : n.getLatLng());
          }
          return t;
        }
      }), Za = function(t, i) {
        return new Dt(t, i);
      }, ne = St.extend({
        /* @section
         * @aka Icon options
         *
         * @option iconUrl: String = null
         * **(required)** The URL to the icon image (absolute or relative to your script path).
         *
         * @option iconRetinaUrl: String = null
         * The URL to a retina sized version of the icon image (absolute or relative to your
         * script path). Used for Retina screen devices.
         *
         * @option iconSize: Point = null
         * Size of the icon image in pixels.
         *
         * @option iconAnchor: Point = null
         * The coordinates of the "tip" of the icon (relative to its top left corner). The icon
         * will be aligned so that this point is at the marker's geographical location. Centered
         * by default if size is specified, also can be set in CSS with negative margins.
         *
         * @option popupAnchor: Point = [0, 0]
         * The coordinates of the point from which popups will "open", relative to the icon anchor.
         *
         * @option tooltipAnchor: Point = [0, 0]
         * The coordinates of the point from which tooltips will "open", relative to the icon anchor.
         *
         * @option shadowUrl: String = null
         * The URL to the icon shadow image. If not specified, no shadow image will be created.
         *
         * @option shadowRetinaUrl: String = null
         *
         * @option shadowSize: Point = null
         * Size of the shadow image in pixels.
         *
         * @option shadowAnchor: Point = null
         * The coordinates of the "tip" of the shadow (relative to its top left corner) (the same
         * as iconAnchor if not specified).
         *
         * @option className: String = ''
         * A custom class name to assign to both icon and shadow images. Empty by default.
         */
        options: {
          popupAnchor: [0, 0],
          tooltipAnchor: [0, 0],
          // @option crossOrigin: Boolean|String = false
          // Whether the crossOrigin attribute will be added to the tiles.
          // If a String is provided, all tiles will have their crossOrigin attribute set to the String provided. This is needed if you want to access tile pixel data.
          // Refer to [CORS Settings](https://developer.mozilla.org/en-US/docs/Web/HTML/CORS_settings_attributes) for valid String values.
          crossOrigin: !1
        },
        initialize: function(t) {
          w(this, t);
        },
        // @method createIcon(oldIcon?: HTMLElement): HTMLElement
        // Called internally when the icon has to be shown, returns a `<img>` HTML element
        // styled according to the options.
        createIcon: function(t) {
          return this._createIcon("icon", t);
        },
        // @method createShadow(oldIcon?: HTMLElement): HTMLElement
        // As `createIcon`, but for the shadow beneath it.
        createShadow: function(t) {
          return this._createIcon("shadow", t);
        },
        _createIcon: function(t, i) {
          var n = this._getIconUrl(t);
          if (!n) {
            if (t === "icon")
              throw new Error("iconUrl not set in Icon options (see the docs).");
            return null;
          }
          var r = this._createImg(n, i && i.tagName === "IMG" ? i : null);
          return this._setIconStyles(r, t), (this.options.crossOrigin || this.options.crossOrigin === "") && (r.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), r;
        },
        _setIconStyles: function(t, i) {
          var n = this.options, r = n[i + "Size"];
          typeof r == "number" && (r = [r, r]);
          var l = M(r), d = M(i === "shadow" && n.shadowAnchor || n.iconAnchor || l && l.divideBy(2, !0));
          t.className = "leaflet-marker-" + i + " " + (n.className || ""), d && (t.style.marginLeft = -d.x + "px", t.style.marginTop = -d.y + "px"), l && (t.style.width = l.x + "px", t.style.height = l.y + "px");
        },
        _createImg: function(t, i) {
          return i = i || document.createElement("img"), i.src = t, i;
        },
        _getIconUrl: function(t) {
          return D.retina && this.options[t + "RetinaUrl"] || this.options[t + "Url"];
        }
      });
      function Ua(t) {
        return new ne(t);
      }
      var Se = ne.extend({
        options: {
          iconUrl: "marker-icon.png",
          iconRetinaUrl: "marker-icon-2x.png",
          shadowUrl: "marker-shadow.png",
          iconSize: [25, 41],
          iconAnchor: [12, 41],
          popupAnchor: [1, -34],
          tooltipAnchor: [16, -28],
          shadowSize: [41, 41]
        },
        _getIconUrl: function(t) {
          return typeof Se.imagePath != "string" && (Se.imagePath = this._detectIconPath()), (this.options.imagePath || Se.imagePath) + ne.prototype._getIconUrl.call(this, t);
        },
        _stripUrl: function(t) {
          var i = function(n, r, l) {
            var d = r.exec(n);
            return d && d[l];
          };
          return t = i(t, /^url\((['"])?(.+)\1\)$/, 2), t && i(t, /^(.*)marker-icon\.png$/, 1);
        },
        _detectIconPath: function() {
          var t = q("div", "leaflet-default-icon-path", document.body), i = be(t, "background-image") || be(t, "backgroundImage");
          if (document.body.removeChild(t), i = this._stripUrl(i), i)
            return i;
          var n = document.querySelector('link[href$="leaflet.css"]');
          return n ? n.href.substring(0, n.href.length - 11 - 1) : "";
        }
      }), ws = wt.extend({
        initialize: function(t) {
          this._marker = t;
        },
        addHooks: function() {
          var t = this._marker._icon;
          this._draggable || (this._draggable = new Rt(t, t, !0)), this._draggable.on({
            dragstart: this._onDragStart,
            predrag: this._onPreDrag,
            drag: this._onDrag,
            dragend: this._onDragEnd
          }, this).enable(), B(t, "leaflet-marker-draggable");
        },
        removeHooks: function() {
          this._draggable.off({
            dragstart: this._onDragStart,
            predrag: this._onPreDrag,
            drag: this._onDrag,
            dragend: this._onDragEnd
          }, this).disable(), this._marker._icon && K(this._marker._icon, "leaflet-marker-draggable");
        },
        moved: function() {
          return this._draggable && this._draggable._moved;
        },
        _adjustPan: function(t) {
          var i = this._marker, n = i._map, r = this._marker.options.autoPanSpeed, l = this._marker.options.autoPanPadding, d = Wt(i._icon), m = n.getPixelBounds(), v = n.getPixelOrigin(), y = rt(
            m.min._subtract(v).add(l),
            m.max._subtract(v).subtract(l)
          );
          if (!y.contains(d)) {
            var x = M(
              (Math.max(y.max.x, d.x) - y.max.x) / (m.max.x - y.max.x) - (Math.min(y.min.x, d.x) - y.min.x) / (m.min.x - y.min.x),
              (Math.max(y.max.y, d.y) - y.max.y) / (m.max.y - y.max.y) - (Math.min(y.min.y, d.y) - y.min.y) / (m.min.y - y.min.y)
            ).multiplyBy(r);
            n.panBy(x, { animate: !1 }), this._draggable._newPos._add(x), this._draggable._startPos._add(x), X(i._icon, this._draggable._newPos), this._onDrag(t), this._panRequest = st(this._adjustPan.bind(this, t));
          }
        },
        _onDragStart: function() {
          this._oldLatLng = this._marker.getLatLng(), this._marker.closePopup && this._marker.closePopup(), this._marker.fire("movestart").fire("dragstart");
        },
        _onPreDrag: function(t) {
          this._marker.options.autoPan && (dt(this._panRequest), this._panRequest = st(this._adjustPan.bind(this, t)));
        },
        _onDrag: function(t) {
          var i = this._marker, n = i._shadow, r = Wt(i._icon), l = i._map.layerPointToLatLng(r);
          n && X(n, r), i._latlng = l, t.latlng = l, t.oldLatLng = this._oldLatLng, i.fire("move", t).fire("drag", t);
        },
        _onDragEnd: function(t) {
          dt(this._panRequest), delete this._oldLatLng, this._marker.fire("moveend").fire("dragend", t);
        }
      }), Xe = gt.extend({
        // @section
        // @aka Marker options
        options: {
          // @option icon: Icon = *
          // Icon instance to use for rendering the marker.
          // See [Icon documentation](#L.Icon) for details on how to customize the marker icon.
          // If not specified, a common instance of `L.Icon.Default` is used.
          icon: new Se(),
          // Option inherited from "Interactive layer" abstract class
          interactive: !0,
          // @option keyboard: Boolean = true
          // Whether the marker can be tabbed to with a keyboard and clicked by pressing enter.
          keyboard: !0,
          // @option title: String = ''
          // Text for the browser tooltip that appear on marker hover (no tooltip by default).
          // [Useful for accessibility](https://leafletjs.com/examples/accessibility/#markers-must-be-labelled).
          title: "",
          // @option alt: String = 'Marker'
          // Text for the `alt` attribute of the icon image.
          // [Useful for accessibility](https://leafletjs.com/examples/accessibility/#markers-must-be-labelled).
          alt: "Marker",
          // @option zIndexOffset: Number = 0
          // By default, marker images zIndex is set automatically based on its latitude. Use this option if you want to put the marker on top of all others (or below), specifying a high value like `1000` (or high negative value, respectively).
          zIndexOffset: 0,
          // @option opacity: Number = 1.0
          // The opacity of the marker.
          opacity: 1,
          // @option riseOnHover: Boolean = false
          // If `true`, the marker will get on top of others when you hover the mouse over it.
          riseOnHover: !1,
          // @option riseOffset: Number = 250
          // The z-index offset used for the `riseOnHover` feature.
          riseOffset: 250,
          // @option pane: String = 'markerPane'
          // `Map pane` where the markers icon will be added.
          pane: "markerPane",
          // @option shadowPane: String = 'shadowPane'
          // `Map pane` where the markers shadow will be added.
          shadowPane: "shadowPane",
          // @option bubblingMouseEvents: Boolean = false
          // When `true`, a mouse event on this marker will trigger the same event on the map
          // (unless [`L.DomEvent.stopPropagation`](#domevent-stoppropagation) is used).
          bubblingMouseEvents: !1,
          // @option autoPanOnFocus: Boolean = true
          // When `true`, the map will pan whenever the marker is focused (via
          // e.g. pressing `tab` on the keyboard) to ensure the marker is
          // visible within the map's bounds
          autoPanOnFocus: !0,
          // @section Draggable marker options
          // @option draggable: Boolean = false
          // Whether the marker is draggable with mouse/touch or not.
          draggable: !1,
          // @option autoPan: Boolean = false
          // Whether to pan the map when dragging this marker near its edge or not.
          autoPan: !1,
          // @option autoPanPadding: Point = Point(50, 50)
          // Distance (in pixels to the left/right and to the top/bottom) of the
          // map edge to start panning the map.
          autoPanPadding: [50, 50],
          // @option autoPanSpeed: Number = 10
          // Number of pixels the map should pan by.
          autoPanSpeed: 10
        },
        /* @section
         *
         * In addition to [shared layer methods](#Layer) like `addTo()` and `remove()` and [popup methods](#Popup) like bindPopup() you can also use the following methods:
         */
        initialize: function(t, i) {
          w(this, i), this._latlng = Z(t);
        },
        onAdd: function(t) {
          this._zoomAnimated = this._zoomAnimated && t.options.markerZoomAnimation, this._zoomAnimated && t.on("zoomanim", this._animateZoom, this), this._initIcon(), this.update();
        },
        onRemove: function(t) {
          this.dragging && this.dragging.enabled() && (this.options.draggable = !0, this.dragging.removeHooks()), delete this.dragging, this._zoomAnimated && t.off("zoomanim", this._animateZoom, this), this._removeIcon(), this._removeShadow();
        },
        getEvents: function() {
          return {
            zoom: this.update,
            viewreset: this.update
          };
        },
        // @method getLatLng: LatLng
        // Returns the current geographical position of the marker.
        getLatLng: function() {
          return this._latlng;
        },
        // @method setLatLng(latlng: LatLng): this
        // Changes the marker position to the given point.
        setLatLng: function(t) {
          var i = this._latlng;
          return this._latlng = Z(t), this.update(), this.fire("move", { oldLatLng: i, latlng: this._latlng });
        },
        // @method setZIndexOffset(offset: Number): this
        // Changes the [zIndex offset](#marker-zindexoffset) of the marker.
        setZIndexOffset: function(t) {
          return this.options.zIndexOffset = t, this.update();
        },
        // @method getIcon: Icon
        // Returns the current icon used by the marker
        getIcon: function() {
          return this.options.icon;
        },
        // @method setIcon(icon: Icon): this
        // Changes the marker icon.
        setIcon: function(t) {
          return this.options.icon = t, this._map && (this._initIcon(), this.update()), this._popup && this.bindPopup(this._popup, this._popup.options), this;
        },
        getElement: function() {
          return this._icon;
        },
        update: function() {
          if (this._icon && this._map) {
            var t = this._map.latLngToLayerPoint(this._latlng).round();
            this._setPos(t);
          }
          return this;
        },
        _initIcon: function() {
          var t = this.options, i = "leaflet-zoom-" + (this._zoomAnimated ? "animated" : "hide"), n = t.icon.createIcon(this._icon), r = !1;
          n !== this._icon && (this._icon && this._removeIcon(), r = !0, t.title && (n.title = t.title), n.tagName === "IMG" && (n.alt = t.alt || "")), B(n, i), t.keyboard && (n.tabIndex = "0", n.setAttribute("role", "button")), this._icon = n, t.riseOnHover && this.on({
            mouseover: this._bringToFront,
            mouseout: this._resetZIndex
          }), this.options.autoPanOnFocus && O(n, "focus", this._panOnFocus, this);
          var l = t.icon.createShadow(this._shadow), d = !1;
          l !== this._shadow && (this._removeShadow(), d = !0), l && (B(l, i), l.alt = ""), this._shadow = l, t.opacity < 1 && this._updateOpacity(), r && this.getPane().appendChild(this._icon), this._initInteraction(), l && d && this.getPane(t.shadowPane).appendChild(this._shadow);
        },
        _removeIcon: function() {
          this.options.riseOnHover && this.off({
            mouseover: this._bringToFront,
            mouseout: this._resetZIndex
          }), this.options.autoPanOnFocus && H(this._icon, "focus", this._panOnFocus, this), V(this._icon), this.removeInteractiveTarget(this._icon), this._icon = null;
        },
        _removeShadow: function() {
          this._shadow && V(this._shadow), this._shadow = null;
        },
        _setPos: function(t) {
          this._icon && X(this._icon, t), this._shadow && X(this._shadow, t), this._zIndex = t.y + this.options.zIndexOffset, this._resetZIndex();
        },
        _updateZIndex: function(t) {
          this._icon && (this._icon.style.zIndex = this._zIndex + t);
        },
        _animateZoom: function(t) {
          var i = this._map._latLngToNewLayerPoint(this._latlng, t.zoom, t.center).round();
          this._setPos(i);
        },
        _initInteraction: function() {
          if (this.options.interactive && (B(this._icon, "leaflet-interactive"), this.addInteractiveTarget(this._icon), ws)) {
            var t = this.options.draggable;
            this.dragging && (t = this.dragging.enabled(), this.dragging.disable()), this.dragging = new ws(this), t && this.dragging.enable();
          }
        },
        // @method setOpacity(opacity: Number): this
        // Changes the opacity of the marker.
        setOpacity: function(t) {
          return this.options.opacity = t, this._map && this._updateOpacity(), this;
        },
        _updateOpacity: function() {
          var t = this.options.opacity;
          this._icon && ct(this._icon, t), this._shadow && ct(this._shadow, t);
        },
        _bringToFront: function() {
          this._updateZIndex(this.options.riseOffset);
        },
        _resetZIndex: function() {
          this._updateZIndex(0);
        },
        _panOnFocus: function() {
          var t = this._map;
          if (t) {
            var i = this.options.icon.options, n = i.iconSize ? M(i.iconSize) : M(0, 0), r = i.iconAnchor ? M(i.iconAnchor) : M(0, 0);
            t.panInside(this._latlng, {
              paddingTopLeft: r,
              paddingBottomRight: n.subtract(r)
            });
          }
        },
        _getPopupAnchor: function() {
          return this.options.icon.options.popupAnchor;
        },
        _getTooltipAnchor: function() {
          return this.options.icon.options.tooltipAnchor;
        }
      });
      function qa(t, i) {
        return new Xe(t, i);
      }
      var Nt = gt.extend({
        // @section
        // @aka Path options
        options: {
          // @option stroke: Boolean = true
          // Whether to draw stroke along the path. Set it to `false` to disable borders on polygons or circles.
          stroke: !0,
          // @option color: String = '#3388ff'
          // Stroke color
          color: "#3388ff",
          // @option weight: Number = 3
          // Stroke width in pixels
          weight: 3,
          // @option opacity: Number = 1.0
          // Stroke opacity
          opacity: 1,
          // @option lineCap: String= 'round'
          // A string that defines [shape to be used at the end](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-linecap) of the stroke.
          lineCap: "round",
          // @option lineJoin: String = 'round'
          // A string that defines [shape to be used at the corners](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-linejoin) of the stroke.
          lineJoin: "round",
          // @option dashArray: String = null
          // A string that defines the stroke [dash pattern](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-dasharray). Doesn't work on `Canvas`-powered layers in [some old browsers](https://developer.mozilla.org/docs/Web/API/CanvasRenderingContext2D/setLineDash#Browser_compatibility).
          dashArray: null,
          // @option dashOffset: String = null
          // A string that defines the [distance into the dash pattern to start the dash](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-dashoffset). Doesn't work on `Canvas`-powered layers in [some old browsers](https://developer.mozilla.org/docs/Web/API/CanvasRenderingContext2D/setLineDash#Browser_compatibility).
          dashOffset: null,
          // @option fill: Boolean = depends
          // Whether to fill the path with color. Set it to `false` to disable filling on polygons or circles.
          fill: !1,
          // @option fillColor: String = *
          // Fill color. Defaults to the value of the [`color`](#path-color) option
          fillColor: null,
          // @option fillOpacity: Number = 0.2
          // Fill opacity.
          fillOpacity: 0.2,
          // @option fillRule: String = 'evenodd'
          // A string that defines [how the inside of a shape](https://developer.mozilla.org/docs/Web/SVG/Attribute/fill-rule) is determined.
          fillRule: "evenodd",
          // className: '',
          // Option inherited from "Interactive layer" abstract class
          interactive: !0,
          // @option bubblingMouseEvents: Boolean = true
          // When `true`, a mouse event on this path will trigger the same event on the map
          // (unless [`L.DomEvent.stopPropagation`](#domevent-stoppropagation) is used).
          bubblingMouseEvents: !0
        },
        beforeAdd: function(t) {
          this._renderer = t.getRenderer(this);
        },
        onAdd: function() {
          this._renderer._initPath(this), this._reset(), this._renderer._addPath(this);
        },
        onRemove: function() {
          this._renderer._removePath(this);
        },
        // @method redraw(): this
        // Redraws the layer. Sometimes useful after you changed the coordinates that the path uses.
        redraw: function() {
          return this._map && this._renderer._updatePath(this), this;
        },
        // @method setStyle(style: Path options): this
        // Changes the appearance of a Path based on the options in the `Path options` object.
        setStyle: function(t) {
          return w(this, t), this._renderer && (this._renderer._updateStyle(this), this.options.stroke && t && Object.prototype.hasOwnProperty.call(t, "weight") && this._updateBounds()), this;
        },
        // @method bringToFront(): this
        // Brings the layer to the top of all path layers.
        bringToFront: function() {
          return this._renderer && this._renderer._bringToFront(this), this;
        },
        // @method bringToBack(): this
        // Brings the layer to the bottom of all path layers.
        bringToBack: function() {
          return this._renderer && this._renderer._bringToBack(this), this;
        },
        getElement: function() {
          return this._path;
        },
        _reset: function() {
          this._project(), this._update();
        },
        _clickTolerance: function() {
          return (this.options.stroke ? this.options.weight / 2 : 0) + (this._renderer.options.tolerance || 0);
        }
      }), Qe = Nt.extend({
        // @section
        // @aka CircleMarker options
        options: {
          fill: !0,
          // @option radius: Number = 10
          // Radius of the circle marker, in pixels
          radius: 10
        },
        initialize: function(t, i) {
          w(this, i), this._latlng = Z(t), this._radius = this.options.radius;
        },
        // @method setLatLng(latLng: LatLng): this
        // Sets the position of a circle marker to a new location.
        setLatLng: function(t) {
          var i = this._latlng;
          return this._latlng = Z(t), this.redraw(), this.fire("move", { oldLatLng: i, latlng: this._latlng });
        },
        // @method getLatLng(): LatLng
        // Returns the current geographical position of the circle marker
        getLatLng: function() {
          return this._latlng;
        },
        // @method setRadius(radius: Number): this
        // Sets the radius of a circle marker. Units are in pixels.
        setRadius: function(t) {
          return this.options.radius = this._radius = t, this.redraw();
        },
        // @method getRadius(): Number
        // Returns the current radius of the circle
        getRadius: function() {
          return this._radius;
        },
        setStyle: function(t) {
          var i = t && t.radius || this._radius;
          return Nt.prototype.setStyle.call(this, t), this.setRadius(i), this;
        },
        _project: function() {
          this._point = this._map.latLngToLayerPoint(this._latlng), this._updateBounds();
        },
        _updateBounds: function() {
          var t = this._radius, i = this._radiusY || t, n = this._clickTolerance(), r = [t + n, i + n];
          this._pxBounds = new G(this._point.subtract(r), this._point.add(r));
        },
        _update: function() {
          this._map && this._updatePath();
        },
        _updatePath: function() {
          this._renderer._updateCircle(this);
        },
        _empty: function() {
          return this._radius && !this._renderer._bounds.intersects(this._pxBounds);
        },
        // Needed by the `Canvas` renderer for interactivity
        _containsPoint: function(t) {
          return t.distanceTo(this._point) <= this._radius + this._clickTolerance();
        }
      });
      function Wa(t, i) {
        return new Qe(t, i);
      }
      var en = Qe.extend({
        initialize: function(t, i, n) {
          if (typeof i == "number" && (i = o({}, n, { radius: i })), w(this, i), this._latlng = Z(t), isNaN(this.options.radius))
            throw new Error("Circle radius cannot be NaN");
          this._mRadius = this.options.radius;
        },
        // @method setRadius(radius: Number): this
        // Sets the radius of a circle. Units are in meters.
        setRadius: function(t) {
          return this._mRadius = t, this.redraw();
        },
        // @method getRadius(): Number
        // Returns the current radius of a circle. Units are in meters.
        getRadius: function() {
          return this._mRadius;
        },
        // @method getBounds(): LatLngBounds
        // Returns the `LatLngBounds` of the path.
        getBounds: function() {
          var t = [this._radius, this._radiusY || this._radius];
          return new at(
            this._map.layerPointToLatLng(this._point.subtract(t)),
            this._map.layerPointToLatLng(this._point.add(t))
          );
        },
        setStyle: Nt.prototype.setStyle,
        _project: function() {
          var t = this._latlng.lng, i = this._latlng.lat, n = this._map, r = n.options.crs;
          if (r.distance === Ot.distance) {
            var l = Math.PI / 180, d = this._mRadius / Ot.R / l, m = n.project([i + d, t]), v = n.project([i - d, t]), y = m.add(v).divideBy(2), x = n.unproject(y).lat, E = Math.acos((Math.cos(d * l) - Math.sin(i * l) * Math.sin(x * l)) / (Math.cos(i * l) * Math.cos(x * l))) / l;
            (isNaN(E) || E === 0) && (E = d / Math.cos(Math.PI / 180 * i)), this._point = y.subtract(n.getPixelOrigin()), this._radius = isNaN(E) ? 0 : y.x - n.project([x, t - E]).x, this._radiusY = y.y - m.y;
          } else {
            var I = r.unproject(r.project(this._latlng).subtract([this._mRadius, 0]));
            this._point = n.latLngToLayerPoint(this._latlng), this._radius = this._point.x - n.latLngToLayerPoint(I).x;
          }
          this._updateBounds();
        }
      });
      function ja(t, i, n) {
        return new en(t, i, n);
      }
      var At = Nt.extend({
        // @section
        // @aka Polyline options
        options: {
          // @option smoothFactor: Number = 1.0
          // How much to simplify the polyline on each zoom level. More means
          // better performance and smoother look, and less means more accurate representation.
          smoothFactor: 1,
          // @option noClip: Boolean = false
          // Disable polyline clipping.
          noClip: !1
        },
        initialize: function(t, i) {
          w(this, i), this._setLatLngs(t);
        },
        // @method getLatLngs(): LatLng[]
        // Returns an array of the points in the path, or nested arrays of points in case of multi-polyline.
        getLatLngs: function() {
          return this._latlngs;
        },
        // @method setLatLngs(latlngs: LatLng[]): this
        // Replaces all the points in the polyline with the given array of geographical points.
        setLatLngs: function(t) {
          return this._setLatLngs(t), this.redraw();
        },
        // @method isEmpty(): Boolean
        // Returns `true` if the Polyline has no LatLngs.
        isEmpty: function() {
          return !this._latlngs.length;
        },
        // @method closestLayerPoint(p: Point): Point
        // Returns the point closest to `p` on the Polyline.
        closestLayerPoint: function(t) {
          for (var i = 1 / 0, n = null, r = Ee, l, d, m = 0, v = this._parts.length; m < v; m++)
            for (var y = this._parts[m], x = 1, E = y.length; x < E; x++) {
              l = y[x - 1], d = y[x];
              var I = r(t, l, d, !0);
              I < i && (i = I, n = r(t, l, d));
            }
          return n && (n.distance = Math.sqrt(i)), n;
        },
        // @method getCenter(): LatLng
        // Returns the center ([centroid](https://en.wikipedia.org/wiki/Centroid)) of the polyline.
        getCenter: function() {
          if (!this._map)
            throw new Error("Must add layer to map before using getCenter()");
          return bs(this._defaultShape(), this._map.options.crs);
        },
        // @method getBounds(): LatLngBounds
        // Returns the `LatLngBounds` of the path.
        getBounds: function() {
          return this._bounds;
        },
        // @method addLatLng(latlng: LatLng, latlngs?: LatLng[]): this
        // Adds a given point to the polyline. By default, adds to the first ring of
        // the polyline in case of a multi-polyline, but can be overridden by passing
        // a specific ring as a LatLng array (that you can earlier access with [`getLatLngs`](#polyline-getlatlngs)).
        addLatLng: function(t, i) {
          return i = i || this._defaultShape(), t = Z(t), i.push(t), this._bounds.extend(t), this.redraw();
        },
        _setLatLngs: function(t) {
          this._bounds = new at(), this._latlngs = this._convertLatLngs(t);
        },
        _defaultShape: function() {
          return ut(this._latlngs) ? this._latlngs : this._latlngs[0];
        },
        // recursively convert latlngs input into actual LatLng instances; calculate bounds along the way
        _convertLatLngs: function(t) {
          for (var i = [], n = ut(t), r = 0, l = t.length; r < l; r++)
            n ? (i[r] = Z(t[r]), this._bounds.extend(i[r])) : i[r] = this._convertLatLngs(t[r]);
          return i;
        },
        _project: function() {
          var t = new G();
          this._rings = [], this._projectLatlngs(this._latlngs, this._rings, t), this._bounds.isValid() && t.isValid() && (this._rawPxBounds = t, this._updateBounds());
        },
        _updateBounds: function() {
          var t = this._clickTolerance(), i = new z(t, t);
          this._rawPxBounds && (this._pxBounds = new G([
            this._rawPxBounds.min.subtract(i),
            this._rawPxBounds.max.add(i)
          ]));
        },
        // recursively turns latlngs into a set of rings with projected coordinates
        _projectLatlngs: function(t, i, n) {
          var r = t[0] instanceof j, l = t.length, d, m;
          if (r) {
            for (m = [], d = 0; d < l; d++)
              m[d] = this._map.latLngToLayerPoint(t[d]), n.extend(m[d]);
            i.push(m);
          } else
            for (d = 0; d < l; d++)
              this._projectLatlngs(t[d], i, n);
        },
        // clip polyline by renderer bounds so that we have less to render for performance
        _clipPoints: function() {
          var t = this._renderer._bounds;
          if (this._parts = [], !(!this._pxBounds || !this._pxBounds.intersects(t))) {
            if (this.options.noClip) {
              this._parts = this._rings;
              return;
            }
            var i = this._parts, n, r, l, d, m, v, y;
            for (n = 0, l = 0, d = this._rings.length; n < d; n++)
              for (y = this._rings[n], r = 0, m = y.length; r < m - 1; r++)
                v = _s(y[r], y[r + 1], t, r, !0), v && (i[l] = i[l] || [], i[l].push(v[0]), (v[1] !== y[r + 1] || r === m - 2) && (i[l].push(v[1]), l++));
          }
        },
        // simplify each clipped part of the polyline for performance
        _simplifyPoints: function() {
          for (var t = this._parts, i = this.options.smoothFactor, n = 0, r = t.length; n < r; n++)
            t[n] = ms(t[n], i);
        },
        _update: function() {
          this._map && (this._clipPoints(), this._simplifyPoints(), this._updatePath());
        },
        _updatePath: function() {
          this._renderer._updatePoly(this);
        },
        // Needed by the `Canvas` renderer for interactivity
        _containsPoint: function(t, i) {
          var n, r, l, d, m, v, y = this._clickTolerance();
          if (!this._pxBounds || !this._pxBounds.contains(t))
            return !1;
          for (n = 0, d = this._parts.length; n < d; n++)
            for (v = this._parts[n], r = 0, m = v.length, l = m - 1; r < m; l = r++)
              if (!(!i && r === 0) && gs(t, v[l], v[r]) <= y)
                return !0;
          return !1;
        }
      });
      function Ha(t, i) {
        return new At(t, i);
      }
      At._flat = ys;
      var se = At.extend({
        options: {
          fill: !0
        },
        isEmpty: function() {
          return !this._latlngs.length || !this._latlngs[0].length;
        },
        // @method getCenter(): LatLng
        // Returns the center ([centroid](http://en.wikipedia.org/wiki/Centroid)) of the Polygon.
        getCenter: function() {
          if (!this._map)
            throw new Error("Must add layer to map before using getCenter()");
          return fs(this._defaultShape(), this._map.options.crs);
        },
        _convertLatLngs: function(t) {
          var i = At.prototype._convertLatLngs.call(this, t), n = i.length;
          return n >= 2 && i[0] instanceof j && i[0].equals(i[n - 1]) && i.pop(), i;
        },
        _setLatLngs: function(t) {
          At.prototype._setLatLngs.call(this, t), ut(this._latlngs) && (this._latlngs = [this._latlngs]);
        },
        _defaultShape: function() {
          return ut(this._latlngs[0]) ? this._latlngs[0] : this._latlngs[0][0];
        },
        _clipPoints: function() {
          var t = this._renderer._bounds, i = this.options.weight, n = new z(i, i);
          if (t = new G(t.min.subtract(n), t.max.add(n)), this._parts = [], !(!this._pxBounds || !this._pxBounds.intersects(t))) {
            if (this.options.noClip) {
              this._parts = this._rings;
              return;
            }
            for (var r = 0, l = this._rings.length, d; r < l; r++)
              d = ps(this._rings[r], t, !0), d.length && this._parts.push(d);
          }
        },
        _updatePath: function() {
          this._renderer._updatePoly(this, !0);
        },
        // Needed by the `Canvas` renderer for interactivity
        _containsPoint: function(t) {
          var i = !1, n, r, l, d, m, v, y, x;
          if (!this._pxBounds || !this._pxBounds.contains(t))
            return !1;
          for (d = 0, y = this._parts.length; d < y; d++)
            for (n = this._parts[d], m = 0, x = n.length, v = x - 1; m < x; v = m++)
              r = n[m], l = n[v], r.y > t.y != l.y > t.y && t.x < (l.x - r.x) * (t.y - r.y) / (l.y - r.y) + r.x && (i = !i);
          return i || At.prototype._containsPoint.call(this, t, !0);
        }
      });
      function Ga(t, i) {
        return new se(t, i);
      }
      var It = Dt.extend({
        /* @section
         * @aka GeoJSON options
         *
         * @option pointToLayer: Function = *
         * A `Function` defining how GeoJSON points spawn Leaflet layers. It is internally
         * called when data is added, passing the GeoJSON point feature and its `LatLng`.
         * The default is to spawn a default `Marker`:
         * ```js
         * function(geoJsonPoint, latlng) {
         * 	return L.marker(latlng);
         * }
         * ```
         *
         * @option style: Function = *
         * A `Function` defining the `Path options` for styling GeoJSON lines and polygons,
         * called internally when data is added.
         * The default value is to not override any defaults:
         * ```js
         * function (geoJsonFeature) {
         * 	return {}
         * }
         * ```
         *
         * @option onEachFeature: Function = *
         * A `Function` that will be called once for each created `Feature`, after it has
         * been created and styled. Useful for attaching events and popups to features.
         * The default is to do nothing with the newly created layers:
         * ```js
         * function (feature, layer) {}
         * ```
         *
         * @option filter: Function = *
         * A `Function` that will be used to decide whether to include a feature or not.
         * The default is to include all features:
         * ```js
         * function (geoJsonFeature) {
         * 	return true;
         * }
         * ```
         * Note: dynamically changing the `filter` option will have effect only on newly
         * added data. It will _not_ re-evaluate already included features.
         *
         * @option coordsToLatLng: Function = *
         * A `Function` that will be used for converting GeoJSON coordinates to `LatLng`s.
         * The default is the `coordsToLatLng` static method.
         *
         * @option markersInheritOptions: Boolean = false
         * Whether default Markers for "Point" type Features inherit from group options.
         */
        initialize: function(t, i) {
          w(this, i), this._layers = {}, t && this.addData(t);
        },
        // @method addData( <GeoJSON> data ): this
        // Adds a GeoJSON object to the layer.
        addData: function(t) {
          var i = tt(t) ? t : t.features, n, r, l;
          if (i) {
            for (n = 0, r = i.length; n < r; n++)
              l = i[n], (l.geometries || l.geometry || l.features || l.coordinates) && this.addData(l);
            return this;
          }
          var d = this.options;
          if (d.filter && !d.filter(t))
            return this;
          var m = ti(t, d);
          return m ? (m.feature = ni(t), m.defaultOptions = m.options, this.resetStyle(m), d.onEachFeature && d.onEachFeature(t, m), this.addLayer(m)) : this;
        },
        // @method resetStyle( <Path> layer? ): this
        // Resets the given vector layer's style to the original GeoJSON style, useful for resetting style after hover events.
        // If `layer` is omitted, the style of all features in the current layer is reset.
        resetStyle: function(t) {
          return t === void 0 ? this.eachLayer(this.resetStyle, this) : (t.options = o({}, t.defaultOptions), this._setLayerStyle(t, this.options.style), this);
        },
        // @method setStyle( <Function> style ): this
        // Changes styles of GeoJSON vector layers with the given style function.
        setStyle: function(t) {
          return this.eachLayer(function(i) {
            this._setLayerStyle(i, t);
          }, this);
        },
        _setLayerStyle: function(t, i) {
          t.setStyle && (typeof i == "function" && (i = i(t.feature)), t.setStyle(i));
        }
      });
      function ti(t, i) {
        var n = t.type === "Feature" ? t.geometry : t, r = n ? n.coordinates : null, l = [], d = i && i.pointToLayer, m = i && i.coordsToLatLng || nn, v, y, x, E;
        if (!r && !n)
          return null;
        switch (n.type) {
          case "Point":
            return v = m(r), $s(d, t, v, i);
          case "MultiPoint":
            for (x = 0, E = r.length; x < E; x++)
              v = m(r[x]), l.push($s(d, t, v, i));
            return new Dt(l);
          case "LineString":
          case "MultiLineString":
            return y = ei(r, n.type === "LineString" ? 0 : 1, m), new At(y, i);
          case "Polygon":
          case "MultiPolygon":
            return y = ei(r, n.type === "Polygon" ? 1 : 2, m), new se(y, i);
          case "GeometryCollection":
            for (x = 0, E = n.geometries.length; x < E; x++) {
              var I = ti({
                geometry: n.geometries[x],
                type: "Feature",
                properties: t.properties
              }, i);
              I && l.push(I);
            }
            return new Dt(l);
          case "FeatureCollection":
            for (x = 0, E = n.features.length; x < E; x++) {
              var F = ti(n.features[x], i);
              F && l.push(F);
            }
            return new Dt(l);
          default:
            throw new Error("Invalid GeoJSON object.");
        }
      }
      function $s(t, i, n, r) {
        return t ? t(i, n) : new Xe(n, r && r.markersInheritOptions && r);
      }
      function nn(t) {
        return new j(t[1], t[0], t[2]);
      }
      function ei(t, i, n) {
        for (var r = [], l = 0, d = t.length, m; l < d; l++)
          m = i ? ei(t[l], i - 1, n) : (n || nn)(t[l]), r.push(m);
        return r;
      }
      function sn(t, i) {
        return t = Z(t), t.alt !== void 0 ? [S(t.lng, i), S(t.lat, i), S(t.alt, i)] : [S(t.lng, i), S(t.lat, i)];
      }
      function ii(t, i, n, r) {
        for (var l = [], d = 0, m = t.length; d < m; d++)
          l.push(i ? ii(t[d], ut(t[d]) ? 0 : i - 1, n, r) : sn(t[d], r));
        return !i && n && l.length > 0 && l.push(l[0].slice()), l;
      }
      function re(t, i) {
        return t.feature ? o({}, t.feature, { geometry: i }) : ni(i);
      }
      function ni(t) {
        return t.type === "Feature" || t.type === "FeatureCollection" ? t : {
          type: "Feature",
          properties: {},
          geometry: t
        };
      }
      var rn = {
        toGeoJSON: function(t) {
          return re(this, {
            type: "Point",
            coordinates: sn(this.getLatLng(), t)
          });
        }
      };
      Xe.include(rn), en.include(rn), Qe.include(rn), At.include({
        toGeoJSON: function(t) {
          var i = !ut(this._latlngs), n = ii(this._latlngs, i ? 1 : 0, !1, t);
          return re(this, {
            type: (i ? "Multi" : "") + "LineString",
            coordinates: n
          });
        }
      }), se.include({
        toGeoJSON: function(t) {
          var i = !ut(this._latlngs), n = i && !ut(this._latlngs[0]), r = ii(this._latlngs, n ? 2 : i ? 1 : 0, !0, t);
          return i || (r = [r]), re(this, {
            type: (n ? "Multi" : "") + "Polygon",
            coordinates: r
          });
        }
      }), ie.include({
        toMultiPoint: function(t) {
          var i = [];
          return this.eachLayer(function(n) {
            i.push(n.toGeoJSON(t).geometry.coordinates);
          }), re(this, {
            type: "MultiPoint",
            coordinates: i
          });
        },
        // @method toGeoJSON(precision?: Number|false): Object
        // Coordinates values are rounded with [`formatNum`](#util-formatnum) function with given `precision`.
        // Returns a [`GeoJSON`](https://en.wikipedia.org/wiki/GeoJSON) representation of the layer group (as a GeoJSON `FeatureCollection`, `GeometryCollection`, or `MultiPoint`).
        toGeoJSON: function(t) {
          var i = this.feature && this.feature.geometry && this.feature.geometry.type;
          if (i === "MultiPoint")
            return this.toMultiPoint(t);
          var n = i === "GeometryCollection", r = [];
          return this.eachLayer(function(l) {
            if (l.toGeoJSON) {
              var d = l.toGeoJSON(t);
              if (n)
                r.push(d.geometry);
              else {
                var m = ni(d);
                m.type === "FeatureCollection" ? r.push.apply(r, m.features) : r.push(m);
              }
            }
          }), n ? re(this, {
            geometries: r,
            type: "GeometryCollection"
          }) : {
            type: "FeatureCollection",
            features: r
          };
        }
      });
      function ks(t, i) {
        return new It(t, i);
      }
      var Va = ks, si = gt.extend({
        // @section
        // @aka ImageOverlay options
        options: {
          // @option opacity: Number = 1.0
          // The opacity of the image overlay.
          opacity: 1,
          // @option alt: String = ''
          // Text for the `alt` attribute of the image (useful for accessibility).
          alt: "",
          // @option interactive: Boolean = false
          // If `true`, the image overlay will emit [mouse events](#interactive-layer) when clicked or hovered.
          interactive: !1,
          // @option crossOrigin: Boolean|String = false
          // Whether the crossOrigin attribute will be added to the image.
          // If a String is provided, the image will have its crossOrigin attribute set to the String provided. This is needed if you want to access image pixel data.
          // Refer to [CORS Settings](https://developer.mozilla.org/en-US/docs/Web/HTML/CORS_settings_attributes) for valid String values.
          crossOrigin: !1,
          // @option errorOverlayUrl: String = ''
          // URL to the overlay image to show in place of the overlay that failed to load.
          errorOverlayUrl: "",
          // @option zIndex: Number = 1
          // The explicit [zIndex](https://developer.mozilla.org/docs/Web/CSS/CSS_Positioning/Understanding_z_index) of the overlay layer.
          zIndex: 1,
          // @option className: String = ''
          // A custom class name to assign to the image. Empty by default.
          className: ""
        },
        initialize: function(t, i, n) {
          this._url = t, this._bounds = J(i), w(this, n);
        },
        onAdd: function() {
          this._image || (this._initImage(), this.options.opacity < 1 && this._updateOpacity()), this.options.interactive && (B(this._image, "leaflet-interactive"), this.addInteractiveTarget(this._image)), this.getPane().appendChild(this._image), this._reset();
        },
        onRemove: function() {
          V(this._image), this.options.interactive && this.removeInteractiveTarget(this._image);
        },
        // @method setOpacity(opacity: Number): this
        // Sets the opacity of the overlay.
        setOpacity: function(t) {
          return this.options.opacity = t, this._image && this._updateOpacity(), this;
        },
        setStyle: function(t) {
          return t.opacity && this.setOpacity(t.opacity), this;
        },
        // @method bringToFront(): this
        // Brings the layer to the top of all overlays.
        bringToFront: function() {
          return this._map && te(this._image), this;
        },
        // @method bringToBack(): this
        // Brings the layer to the bottom of all overlays.
        bringToBack: function() {
          return this._map && ee(this._image), this;
        },
        // @method setUrl(url: String): this
        // Changes the URL of the image.
        setUrl: function(t) {
          return this._url = t, this._image && (this._image.src = t), this;
        },
        // @method setBounds(bounds: LatLngBounds): this
        // Update the bounds that this ImageOverlay covers
        setBounds: function(t) {
          return this._bounds = J(t), this._map && this._reset(), this;
        },
        getEvents: function() {
          var t = {
            zoom: this._reset,
            viewreset: this._reset
          };
          return this._zoomAnimated && (t.zoomanim = this._animateZoom), t;
        },
        // @method setZIndex(value: Number): this
        // Changes the [zIndex](#imageoverlay-zindex) of the image overlay.
        setZIndex: function(t) {
          return this.options.zIndex = t, this._updateZIndex(), this;
        },
        // @method getBounds(): LatLngBounds
        // Get the bounds that this ImageOverlay covers
        getBounds: function() {
          return this._bounds;
        },
        // @method getElement(): HTMLElement
        // Returns the instance of [`HTMLImageElement`](https://developer.mozilla.org/docs/Web/API/HTMLImageElement)
        // used by this overlay.
        getElement: function() {
          return this._image;
        },
        _initImage: function() {
          var t = this._url.tagName === "IMG", i = this._image = t ? this._url : q("img");
          if (B(i, "leaflet-image-layer"), this._zoomAnimated && B(i, "leaflet-zoom-animated"), this.options.className && B(i, this.options.className), i.onselectstart = b, i.onmousemove = b, i.onload = p(this.fire, this, "load"), i.onerror = p(this._overlayOnError, this, "error"), (this.options.crossOrigin || this.options.crossOrigin === "") && (i.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), this.options.zIndex && this._updateZIndex(), t) {
            this._url = i.src;
            return;
          }
          i.src = this._url, i.alt = this.options.alt;
        },
        _animateZoom: function(t) {
          var i = this._map.getZoomScale(t.zoom), n = this._map._latLngBoundsToNewLayerBounds(this._bounds, t.zoom, t.center).min;
          qt(this._image, n, i);
        },
        _reset: function() {
          var t = this._image, i = new G(
            this._map.latLngToLayerPoint(this._bounds.getNorthWest()),
            this._map.latLngToLayerPoint(this._bounds.getSouthEast())
          ), n = i.getSize();
          X(t, i.min), t.style.width = n.x + "px", t.style.height = n.y + "px";
        },
        _updateOpacity: function() {
          ct(this._image, this.options.opacity);
        },
        _updateZIndex: function() {
          this._image && this.options.zIndex !== void 0 && this.options.zIndex !== null && (this._image.style.zIndex = this.options.zIndex);
        },
        _overlayOnError: function() {
          this.fire("error");
          var t = this.options.errorOverlayUrl;
          t && this._url !== t && (this._url = t, this._image.src = t);
        },
        // @method getCenter(): LatLng
        // Returns the center of the ImageOverlay.
        getCenter: function() {
          return this._bounds.getCenter();
        }
      }), Ka = function(t, i, n) {
        return new si(t, i, n);
      }, Ts = si.extend({
        // @section
        // @aka VideoOverlay options
        options: {
          // @option autoplay: Boolean = true
          // Whether the video starts playing automatically when loaded.
          // On some browsers autoplay will only work with `muted: true`
          autoplay: !0,
          // @option loop: Boolean = true
          // Whether the video will loop back to the beginning when played.
          loop: !0,
          // @option keepAspectRatio: Boolean = true
          // Whether the video will save aspect ratio after the projection.
          // Relevant for supported browsers. See [browser compatibility](https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit)
          keepAspectRatio: !0,
          // @option muted: Boolean = false
          // Whether the video starts on mute when loaded.
          muted: !1,
          // @option playsInline: Boolean = true
          // Mobile browsers will play the video right where it is instead of open it up in fullscreen mode.
          playsInline: !0
        },
        _initImage: function() {
          var t = this._url.tagName === "VIDEO", i = this._image = t ? this._url : q("video");
          if (B(i, "leaflet-image-layer"), this._zoomAnimated && B(i, "leaflet-zoom-animated"), this.options.className && B(i, this.options.className), i.onselectstart = b, i.onmousemove = b, i.onloadeddata = p(this.fire, this, "load"), t) {
            for (var n = i.getElementsByTagName("source"), r = [], l = 0; l < n.length; l++)
              r.push(n[l].src);
            this._url = n.length > 0 ? r : [i.src];
            return;
          }
          tt(this._url) || (this._url = [this._url]), !this.options.keepAspectRatio && Object.prototype.hasOwnProperty.call(i.style, "objectFit") && (i.style.objectFit = "fill"), i.autoplay = !!this.options.autoplay, i.loop = !!this.options.loop, i.muted = !!this.options.muted, i.playsInline = !!this.options.playsInline;
          for (var d = 0; d < this._url.length; d++) {
            var m = q("source");
            m.src = this._url[d], i.appendChild(m);
          }
        }
        // @method getElement(): HTMLVideoElement
        // Returns the instance of [`HTMLVideoElement`](https://developer.mozilla.org/docs/Web/API/HTMLVideoElement)
        // used by this overlay.
      });
      function Ya(t, i, n) {
        return new Ts(t, i, n);
      }
      var Es = si.extend({
        _initImage: function() {
          var t = this._image = this._url;
          B(t, "leaflet-image-layer"), this._zoomAnimated && B(t, "leaflet-zoom-animated"), this.options.className && B(t, this.options.className), t.onselectstart = b, t.onmousemove = b;
        }
        // @method getElement(): SVGElement
        // Returns the instance of [`SVGElement`](https://developer.mozilla.org/docs/Web/API/SVGElement)
        // used by this overlay.
      });
      function Ja(t, i, n) {
        return new Es(t, i, n);
      }
      var $t = gt.extend({
        // @section
        // @aka DivOverlay options
        options: {
          // @option interactive: Boolean = false
          // If true, the popup/tooltip will listen to the mouse events.
          interactive: !1,
          // @option offset: Point = Point(0, 0)
          // The offset of the overlay position.
          offset: [0, 0],
          // @option className: String = ''
          // A custom CSS class name to assign to the overlay.
          className: "",
          // @option pane: String = undefined
          // `Map pane` where the overlay will be added.
          pane: void 0,
          // @option content: String|HTMLElement|Function = ''
          // Sets the HTML content of the overlay while initializing. If a function is passed the source layer will be
          // passed to the function. The function should return a `String` or `HTMLElement` to be used in the overlay.
          content: ""
        },
        initialize: function(t, i) {
          t && (t instanceof j || tt(t)) ? (this._latlng = Z(t), w(this, i)) : (w(this, t), this._source = i), this.options.content && (this._content = this.options.content);
        },
        // @method openOn(map: Map): this
        // Adds the overlay to the map.
        // Alternative to `map.openPopup(popup)`/`.openTooltip(tooltip)`.
        openOn: function(t) {
          return t = arguments.length ? t : this._source._map, t.hasLayer(this) || t.addLayer(this), this;
        },
        // @method close(): this
        // Closes the overlay.
        // Alternative to `map.closePopup(popup)`/`.closeTooltip(tooltip)`
        // and `layer.closePopup()`/`.closeTooltip()`.
        close: function() {
          return this._map && this._map.removeLayer(this), this;
        },
        // @method toggle(layer?: Layer): this
        // Opens or closes the overlay bound to layer depending on its current state.
        // Argument may be omitted only for overlay bound to layer.
        // Alternative to `layer.togglePopup()`/`.toggleTooltip()`.
        toggle: function(t) {
          return this._map ? this.close() : (arguments.length ? this._source = t : t = this._source, this._prepareOpen(), this.openOn(t._map)), this;
        },
        onAdd: function(t) {
          this._zoomAnimated = t._zoomAnimated, this._container || this._initLayout(), t._fadeAnimated && ct(this._container, 0), clearTimeout(this._removeTimeout), this.getPane().appendChild(this._container), this.update(), t._fadeAnimated && ct(this._container, 1), this.bringToFront(), this.options.interactive && (B(this._container, "leaflet-interactive"), this.addInteractiveTarget(this._container));
        },
        onRemove: function(t) {
          t._fadeAnimated ? (ct(this._container, 0), this._removeTimeout = setTimeout(p(V, void 0, this._container), 200)) : V(this._container), this.options.interactive && (K(this._container, "leaflet-interactive"), this.removeInteractiveTarget(this._container));
        },
        // @namespace DivOverlay
        // @method getLatLng: LatLng
        // Returns the geographical point of the overlay.
        getLatLng: function() {
          return this._latlng;
        },
        // @method setLatLng(latlng: LatLng): this
        // Sets the geographical point where the overlay will open.
        setLatLng: function(t) {
          return this._latlng = Z(t), this._map && (this._updatePosition(), this._adjustPan()), this;
        },
        // @method getContent: String|HTMLElement
        // Returns the content of the overlay.
        getContent: function() {
          return this._content;
        },
        // @method setContent(htmlContent: String|HTMLElement|Function): this
        // Sets the HTML content of the overlay. If a function is passed the source layer will be passed to the function.
        // The function should return a `String` or `HTMLElement` to be used in the overlay.
        setContent: function(t) {
          return this._content = t, this.update(), this;
        },
        // @method getElement: String|HTMLElement
        // Returns the HTML container of the overlay.
        getElement: function() {
          return this._container;
        },
        // @method update: null
        // Updates the overlay content, layout and position. Useful for updating the overlay after something inside changed, e.g. image loaded.
        update: function() {
          this._map && (this._container.style.visibility = "hidden", this._updateContent(), this._updateLayout(), this._updatePosition(), this._container.style.visibility = "", this._adjustPan());
        },
        getEvents: function() {
          var t = {
            zoom: this._updatePosition,
            viewreset: this._updatePosition
          };
          return this._zoomAnimated && (t.zoomanim = this._animateZoom), t;
        },
        // @method isOpen: Boolean
        // Returns `true` when the overlay is visible on the map.
        isOpen: function() {
          return !!this._map && this._map.hasLayer(this);
        },
        // @method bringToFront: this
        // Brings this overlay in front of other overlays (in the same map pane).
        bringToFront: function() {
          return this._map && te(this._container), this;
        },
        // @method bringToBack: this
        // Brings this overlay to the back of other overlays (in the same map pane).
        bringToBack: function() {
          return this._map && ee(this._container), this;
        },
        // prepare bound overlay to open: update latlng pos / content source (for FeatureGroup)
        _prepareOpen: function(t) {
          var i = this._source;
          if (!i._map)
            return !1;
          if (i instanceof Dt) {
            i = null;
            var n = this._source._layers;
            for (var r in n)
              if (n[r]._map) {
                i = n[r];
                break;
              }
            if (!i)
              return !1;
            this._source = i;
          }
          if (!t)
            if (i.getCenter)
              t = i.getCenter();
            else if (i.getLatLng)
              t = i.getLatLng();
            else if (i.getBounds)
              t = i.getBounds().getCenter();
            else
              throw new Error("Unable to get source layer LatLng.");
          return this.setLatLng(t), this._map && this.update(), !0;
        },
        _updateContent: function() {
          if (this._content) {
            var t = this._contentNode, i = typeof this._content == "function" ? this._content(this._source || this) : this._content;
            if (typeof i == "string")
              t.innerHTML = i;
            else {
              for (; t.hasChildNodes(); )
                t.removeChild(t.firstChild);
              t.appendChild(i);
            }
            this.fire("contentupdate");
          }
        },
        _updatePosition: function() {
          if (this._map) {
            var t = this._map.latLngToLayerPoint(this._latlng), i = M(this.options.offset), n = this._getAnchor();
            this._zoomAnimated ? X(this._container, t.add(n)) : i = i.add(t).add(n);
            var r = this._containerBottom = -i.y, l = this._containerLeft = -Math.round(this._containerWidth / 2) + i.x;
            this._container.style.bottom = r + "px", this._container.style.left = l + "px";
          }
        },
        _getAnchor: function() {
          return [0, 0];
        }
      });
      U.include({
        _initOverlay: function(t, i, n, r) {
          var l = i;
          return l instanceof t || (l = new t(r).setContent(i)), n && l.setLatLng(n), l;
        }
      }), gt.include({
        _initOverlay: function(t, i, n, r) {
          var l = n;
          return l instanceof t ? (w(l, r), l._source = this) : (l = i && !r ? i : new t(r, this), l.setContent(n)), l;
        }
      });
      var ri = $t.extend({
        // @section
        // @aka Popup options
        options: {
          // @option pane: String = 'popupPane'
          // `Map pane` where the popup will be added.
          pane: "popupPane",
          // @option offset: Point = Point(0, 7)
          // The offset of the popup position.
          offset: [0, 7],
          // @option maxWidth: Number = 300
          // Max width of the popup, in pixels.
          maxWidth: 300,
          // @option minWidth: Number = 50
          // Min width of the popup, in pixels.
          minWidth: 50,
          // @option maxHeight: Number = null
          // If set, creates a scrollable container of the given height
          // inside a popup if its content exceeds it.
          // The scrollable container can be styled using the
          // `leaflet-popup-scrolled` CSS class selector.
          maxHeight: null,
          // @option autoPan: Boolean = true
          // Set it to `false` if you don't want the map to do panning animation
          // to fit the opened popup.
          autoPan: !0,
          // @option autoPanPaddingTopLeft: Point = null
          // The margin between the popup and the top left corner of the map
          // view after autopanning was performed.
          autoPanPaddingTopLeft: null,
          // @option autoPanPaddingBottomRight: Point = null
          // The margin between the popup and the bottom right corner of the map
          // view after autopanning was performed.
          autoPanPaddingBottomRight: null,
          // @option autoPanPadding: Point = Point(5, 5)
          // Equivalent of setting both top left and bottom right autopan padding to the same value.
          autoPanPadding: [5, 5],
          // @option keepInView: Boolean = false
          // Set it to `true` if you want to prevent users from panning the popup
          // off of the screen while it is open.
          keepInView: !1,
          // @option closeButton: Boolean = true
          // Controls the presence of a close button in the popup.
          closeButton: !0,
          // @option autoClose: Boolean = true
          // Set it to `false` if you want to override the default behavior of
          // the popup closing when another popup is opened.
          autoClose: !0,
          // @option closeOnEscapeKey: Boolean = true
          // Set it to `false` if you want to override the default behavior of
          // the ESC key for closing of the popup.
          closeOnEscapeKey: !0,
          // @option closeOnClick: Boolean = *
          // Set it if you want to override the default behavior of the popup closing when user clicks
          // on the map. Defaults to the map's [`closePopupOnClick`](#map-closepopuponclick) option.
          // @option className: String = ''
          // A custom CSS class name to assign to the popup.
          className: ""
        },
        // @namespace Popup
        // @method openOn(map: Map): this
        // Alternative to `map.openPopup(popup)`.
        // Adds the popup to the map and closes the previous one.
        openOn: function(t) {
          return t = arguments.length ? t : this._source._map, !t.hasLayer(this) && t._popup && t._popup.options.autoClose && t.removeLayer(t._popup), t._popup = this, $t.prototype.openOn.call(this, t);
        },
        onAdd: function(t) {
          $t.prototype.onAdd.call(this, t), t.fire("popupopen", { popup: this }), this._source && (this._source.fire("popupopen", { popup: this }, !0), this._source instanceof Nt || this._source.on("preclick", jt));
        },
        onRemove: function(t) {
          $t.prototype.onRemove.call(this, t), t.fire("popupclose", { popup: this }), this._source && (this._source.fire("popupclose", { popup: this }, !0), this._source instanceof Nt || this._source.off("preclick", jt));
        },
        getEvents: function() {
          var t = $t.prototype.getEvents.call(this);
          return (this.options.closeOnClick !== void 0 ? this.options.closeOnClick : this._map.options.closePopupOnClick) && (t.preclick = this.close), this.options.keepInView && (t.moveend = this._adjustPan), t;
        },
        _initLayout: function() {
          var t = "leaflet-popup", i = this._container = q(
            "div",
            t + " " + (this.options.className || "") + " leaflet-zoom-animated"
          ), n = this._wrapper = q("div", t + "-content-wrapper", i);
          if (this._contentNode = q("div", t + "-content", n), ke(i), Gi(this._contentNode), O(i, "contextmenu", jt), this._tipContainer = q("div", t + "-tip-container", i), this._tip = q("div", t + "-tip", this._tipContainer), this.options.closeButton) {
            var r = this._closeButton = q("a", t + "-close-button", i);
            r.setAttribute("role", "button"), r.setAttribute("aria-label", "Close popup"), r.href = "#close", r.innerHTML = '<span aria-hidden="true">&#215;</span>', O(r, "click", function(l) {
              it(l), this.close();
            }, this);
          }
        },
        _updateLayout: function() {
          var t = this._contentNode, i = t.style;
          i.width = "", i.whiteSpace = "nowrap";
          var n = t.offsetWidth;
          n = Math.min(n, this.options.maxWidth), n = Math.max(n, this.options.minWidth), i.width = n + 1 + "px", i.whiteSpace = "", i.height = "";
          var r = t.offsetHeight, l = this.options.maxHeight, d = "leaflet-popup-scrolled";
          l && r > l ? (i.height = l + "px", B(t, d)) : K(t, d), this._containerWidth = this._container.offsetWidth;
        },
        _animateZoom: function(t) {
          var i = this._map._latLngToNewLayerPoint(this._latlng, t.zoom, t.center), n = this._getAnchor();
          X(this._container, i.add(n));
        },
        _adjustPan: function() {
          if (this.options.autoPan) {
            if (this._map._panAnim && this._map._panAnim.stop(), this._autopanning) {
              this._autopanning = !1;
              return;
            }
            var t = this._map, i = parseInt(be(this._container, "marginBottom"), 10) || 0, n = this._container.offsetHeight + i, r = this._containerWidth, l = new z(this._containerLeft, -n - this._containerBottom);
            l._add(Wt(this._container));
            var d = t.layerPointToContainerPoint(l), m = M(this.options.autoPanPadding), v = M(this.options.autoPanPaddingTopLeft || m), y = M(this.options.autoPanPaddingBottomRight || m), x = t.getSize(), E = 0, I = 0;
            d.x + r + y.x > x.x && (E = d.x + r - x.x + y.x), d.x - E - v.x < 0 && (E = d.x - v.x), d.y + n + y.y > x.y && (I = d.y + n - x.y + y.y), d.y - I - v.y < 0 && (I = d.y - v.y), (E || I) && (this.options.keepInView && (this._autopanning = !0), t.fire("autopanstart").panBy([E, I]));
          }
        },
        _getAnchor: function() {
          return M(this._source && this._source._getPopupAnchor ? this._source._getPopupAnchor() : [0, 0]);
        }
      }), Xa = function(t, i) {
        return new ri(t, i);
      };
      U.mergeOptions({
        closePopupOnClick: !0
      }), U.include({
        // @method openPopup(popup: Popup): this
        // Opens the specified popup while closing the previously opened (to make sure only one is opened at one time for usability).
        // @alternative
        // @method openPopup(content: String|HTMLElement, latlng: LatLng, options?: Popup options): this
        // Creates a popup with the specified content and options and opens it in the given point on a map.
        openPopup: function(t, i, n) {
          return this._initOverlay(ri, t, i, n).openOn(this), this;
        },
        // @method closePopup(popup?: Popup): this
        // Closes the popup previously opened with [openPopup](#map-openpopup) (or the given one).
        closePopup: function(t) {
          return t = arguments.length ? t : this._popup, t && t.close(), this;
        }
      }), gt.include({
        // @method bindPopup(content: String|HTMLElement|Function|Popup, options?: Popup options): this
        // Binds a popup to the layer with the passed `content` and sets up the
        // necessary event listeners. If a `Function` is passed it will receive
        // the layer as the first argument and should return a `String` or `HTMLElement`.
        bindPopup: function(t, i) {
          return this._popup = this._initOverlay(ri, this._popup, t, i), this._popupHandlersAdded || (this.on({
            click: this._openPopup,
            keypress: this._onKeyPress,
            remove: this.closePopup,
            move: this._movePopup
          }), this._popupHandlersAdded = !0), this;
        },
        // @method unbindPopup(): this
        // Removes the popup previously bound with `bindPopup`.
        unbindPopup: function() {
          return this._popup && (this.off({
            click: this._openPopup,
            keypress: this._onKeyPress,
            remove: this.closePopup,
            move: this._movePopup
          }), this._popupHandlersAdded = !1, this._popup = null), this;
        },
        // @method openPopup(latlng?: LatLng): this
        // Opens the bound popup at the specified `latlng` or at the default popup anchor if no `latlng` is passed.
        openPopup: function(t) {
          return this._popup && (this instanceof Dt || (this._popup._source = this), this._popup._prepareOpen(t || this._latlng) && this._popup.openOn(this._map)), this;
        },
        // @method closePopup(): this
        // Closes the popup bound to this layer if it is open.
        closePopup: function() {
          return this._popup && this._popup.close(), this;
        },
        // @method togglePopup(): this
        // Opens or closes the popup bound to this layer depending on its current state.
        togglePopup: function() {
          return this._popup && this._popup.toggle(this), this;
        },
        // @method isPopupOpen(): boolean
        // Returns `true` if the popup bound to this layer is currently open.
        isPopupOpen: function() {
          return this._popup ? this._popup.isOpen() : !1;
        },
        // @method setPopupContent(content: String|HTMLElement|Popup): this
        // Sets the content of the popup bound to this layer.
        setPopupContent: function(t) {
          return this._popup && this._popup.setContent(t), this;
        },
        // @method getPopup(): Popup
        // Returns the popup bound to this layer.
        getPopup: function() {
          return this._popup;
        },
        _openPopup: function(t) {
          if (!(!this._popup || !this._map)) {
            Ht(t);
            var i = t.layer || t.target;
            if (this._popup._source === i && !(i instanceof Nt)) {
              this._map.hasLayer(this._popup) ? this.closePopup() : this.openPopup(t.latlng);
              return;
            }
            this._popup._source = i, this.openPopup(t.latlng);
          }
        },
        _movePopup: function(t) {
          this._popup.setLatLng(t.latlng);
        },
        _onKeyPress: function(t) {
          t.originalEvent.keyCode === 13 && this._openPopup(t);
        }
      });
      var ai = $t.extend({
        // @section
        // @aka Tooltip options
        options: {
          // @option pane: String = 'tooltipPane'
          // `Map pane` where the tooltip will be added.
          pane: "tooltipPane",
          // @option offset: Point = Point(0, 0)
          // Optional offset of the tooltip position.
          offset: [0, 0],
          // @option direction: String = 'auto'
          // Direction where to open the tooltip. Possible values are: `right`, `left`,
          // `top`, `bottom`, `center`, `auto`.
          // `auto` will dynamically switch between `right` and `left` according to the tooltip
          // position on the map.
          direction: "auto",
          // @option permanent: Boolean = false
          // Whether to open the tooltip permanently or only on mouseover.
          permanent: !1,
          // @option sticky: Boolean = false
          // If true, the tooltip will follow the mouse instead of being fixed at the feature center.
          sticky: !1,
          // @option opacity: Number = 0.9
          // Tooltip container opacity.
          opacity: 0.9
        },
        onAdd: function(t) {
          $t.prototype.onAdd.call(this, t), this.setOpacity(this.options.opacity), t.fire("tooltipopen", { tooltip: this }), this._source && (this.addEventParent(this._source), this._source.fire("tooltipopen", { tooltip: this }, !0));
        },
        onRemove: function(t) {
          $t.prototype.onRemove.call(this, t), t.fire("tooltipclose", { tooltip: this }), this._source && (this.removeEventParent(this._source), this._source.fire("tooltipclose", { tooltip: this }, !0));
        },
        getEvents: function() {
          var t = $t.prototype.getEvents.call(this);
          return this.options.permanent || (t.preclick = this.close), t;
        },
        _initLayout: function() {
          var t = "leaflet-tooltip", i = t + " " + (this.options.className || "") + " leaflet-zoom-" + (this._zoomAnimated ? "animated" : "hide");
          this._contentNode = this._container = q("div", i), this._container.setAttribute("role", "tooltip"), this._container.setAttribute("id", "leaflet-tooltip-" + u(this));
        },
        _updateLayout: function() {
        },
        _adjustPan: function() {
        },
        _setPosition: function(t) {
          var i, n, r = this._map, l = this._container, d = r.latLngToContainerPoint(r.getCenter()), m = r.layerPointToContainerPoint(t), v = this.options.direction, y = l.offsetWidth, x = l.offsetHeight, E = M(this.options.offset), I = this._getAnchor();
          v === "top" ? (i = y / 2, n = x) : v === "bottom" ? (i = y / 2, n = 0) : v === "center" ? (i = y / 2, n = x / 2) : v === "right" ? (i = 0, n = x / 2) : v === "left" ? (i = y, n = x / 2) : m.x < d.x ? (v = "right", i = 0, n = x / 2) : (v = "left", i = y + (E.x + I.x) * 2, n = x / 2), t = t.subtract(M(i, n, !0)).add(E).add(I), K(l, "leaflet-tooltip-right"), K(l, "leaflet-tooltip-left"), K(l, "leaflet-tooltip-top"), K(l, "leaflet-tooltip-bottom"), B(l, "leaflet-tooltip-" + v), X(l, t);
        },
        _updatePosition: function() {
          var t = this._map.latLngToLayerPoint(this._latlng);
          this._setPosition(t);
        },
        setOpacity: function(t) {
          this.options.opacity = t, this._container && ct(this._container, t);
        },
        _animateZoom: function(t) {
          var i = this._map._latLngToNewLayerPoint(this._latlng, t.zoom, t.center);
          this._setPosition(i);
        },
        _getAnchor: function() {
          return M(this._source && this._source._getTooltipAnchor && !this.options.sticky ? this._source._getTooltipAnchor() : [0, 0]);
        }
      }), Qa = function(t, i) {
        return new ai(t, i);
      };
      U.include({
        // @method openTooltip(tooltip: Tooltip): this
        // Opens the specified tooltip.
        // @alternative
        // @method openTooltip(content: String|HTMLElement, latlng: LatLng, options?: Tooltip options): this
        // Creates a tooltip with the specified content and options and open it.
        openTooltip: function(t, i, n) {
          return this._initOverlay(ai, t, i, n).openOn(this), this;
        },
        // @method closeTooltip(tooltip: Tooltip): this
        // Closes the tooltip given as parameter.
        closeTooltip: function(t) {
          return t.close(), this;
        }
      }), gt.include({
        // @method bindTooltip(content: String|HTMLElement|Function|Tooltip, options?: Tooltip options): this
        // Binds a tooltip to the layer with the passed `content` and sets up the
        // necessary event listeners. If a `Function` is passed it will receive
        // the layer as the first argument and should return a `String` or `HTMLElement`.
        bindTooltip: function(t, i) {
          return this._tooltip && this.isTooltipOpen() && this.unbindTooltip(), this._tooltip = this._initOverlay(ai, this._tooltip, t, i), this._initTooltipInteractions(), this._tooltip.options.permanent && this._map && this._map.hasLayer(this) && this.openTooltip(), this;
        },
        // @method unbindTooltip(): this
        // Removes the tooltip previously bound with `bindTooltip`.
        unbindTooltip: function() {
          return this._tooltip && (this._initTooltipInteractions(!0), this.closeTooltip(), this._tooltip = null), this;
        },
        _initTooltipInteractions: function(t) {
          if (!(!t && this._tooltipHandlersAdded)) {
            var i = t ? "off" : "on", n = {
              remove: this.closeTooltip,
              move: this._moveTooltip
            };
            this._tooltip.options.permanent ? n.add = this._openTooltip : (n.mouseover = this._openTooltip, n.mouseout = this.closeTooltip, n.click = this._openTooltip, this._map ? this._addFocusListeners() : n.add = this._addFocusListeners), this._tooltip.options.sticky && (n.mousemove = this._moveTooltip), this[i](n), this._tooltipHandlersAdded = !t;
          }
        },
        // @method openTooltip(latlng?: LatLng): this
        // Opens the bound tooltip at the specified `latlng` or at the default tooltip anchor if no `latlng` is passed.
        openTooltip: function(t) {
          return this._tooltip && (this instanceof Dt || (this._tooltip._source = this), this._tooltip._prepareOpen(t) && (this._tooltip.openOn(this._map), this.getElement ? this._setAriaDescribedByOnLayer(this) : this.eachLayer && this.eachLayer(this._setAriaDescribedByOnLayer, this))), this;
        },
        // @method closeTooltip(): this
        // Closes the tooltip bound to this layer if it is open.
        closeTooltip: function() {
          if (this._tooltip)
            return this._tooltip.close();
        },
        // @method toggleTooltip(): this
        // Opens or closes the tooltip bound to this layer depending on its current state.
        toggleTooltip: function() {
          return this._tooltip && this._tooltip.toggle(this), this;
        },
        // @method isTooltipOpen(): boolean
        // Returns `true` if the tooltip bound to this layer is currently open.
        isTooltipOpen: function() {
          return this._tooltip.isOpen();
        },
        // @method setTooltipContent(content: String|HTMLElement|Tooltip): this
        // Sets the content of the tooltip bound to this layer.
        setTooltipContent: function(t) {
          return this._tooltip && this._tooltip.setContent(t), this;
        },
        // @method getTooltip(): Tooltip
        // Returns the tooltip bound to this layer.
        getTooltip: function() {
          return this._tooltip;
        },
        _addFocusListeners: function() {
          this.getElement ? this._addFocusListenersOnLayer(this) : this.eachLayer && this.eachLayer(this._addFocusListenersOnLayer, this);
        },
        _addFocusListenersOnLayer: function(t) {
          var i = typeof t.getElement == "function" && t.getElement();
          i && (O(i, "focus", function() {
            this._tooltip._source = t, this.openTooltip();
          }, this), O(i, "blur", this.closeTooltip, this));
        },
        _setAriaDescribedByOnLayer: function(t) {
          var i = typeof t.getElement == "function" && t.getElement();
          i && i.setAttribute("aria-describedby", this._tooltip._container.id);
        },
        _openTooltip: function(t) {
          if (!(!this._tooltip || !this._map)) {
            if (this._map.dragging && this._map.dragging.moving() && !this._openOnceFlag) {
              this._openOnceFlag = !0;
              var i = this;
              this._map.once("moveend", function() {
                i._openOnceFlag = !1, i._openTooltip(t);
              });
              return;
            }
            this._tooltip._source = t.layer || t.target, this.openTooltip(this._tooltip.options.sticky ? t.latlng : void 0);
          }
        },
        _moveTooltip: function(t) {
          var i = t.latlng, n, r;
          this._tooltip.options.sticky && t.originalEvent && (n = this._map.mouseEventToContainerPoint(t.originalEvent), r = this._map.containerPointToLayerPoint(n), i = this._map.layerPointToLatLng(r)), this._tooltip.setLatLng(i);
        }
      });
      var Ss = ne.extend({
        options: {
          // @section
          // @aka DivIcon options
          iconSize: [12, 12],
          // also can be set through CSS
          // iconAnchor: (Point),
          // popupAnchor: (Point),
          // @option html: String|HTMLElement = ''
          // Custom HTML code to put inside the div element, empty by default. Alternatively,
          // an instance of `HTMLElement`.
          html: !1,
          // @option bgPos: Point = [0, 0]
          // Optional relative position of the background, in pixels
          bgPos: null,
          className: "leaflet-div-icon"
        },
        createIcon: function(t) {
          var i = t && t.tagName === "DIV" ? t : document.createElement("div"), n = this.options;
          if (n.html instanceof Element ? (He(i), i.appendChild(n.html)) : i.innerHTML = n.html !== !1 ? n.html : "", n.bgPos) {
            var r = M(n.bgPos);
            i.style.backgroundPosition = -r.x + "px " + -r.y + "px";
          }
          return this._setIconStyles(i, "icon"), i;
        },
        createShadow: function() {
          return null;
        }
      });
      function to(t) {
        return new Ss(t);
      }
      ne.Default = Se;
      var Pe = gt.extend({
        // @section
        // @aka GridLayer options
        options: {
          // @option tileSize: Number|Point = 256
          // Width and height of tiles in the grid. Use a number if width and height are equal, or `L.point(width, height)` otherwise.
          tileSize: 256,
          // @option opacity: Number = 1.0
          // Opacity of the tiles. Can be used in the `createTile()` function.
          opacity: 1,
          // @option updateWhenIdle: Boolean = (depends)
          // Load new tiles only when panning ends.
          // `true` by default on mobile browsers, in order to avoid too many requests and keep smooth navigation.
          // `false` otherwise in order to display new tiles _during_ panning, since it is easy to pan outside the
          // [`keepBuffer`](#gridlayer-keepbuffer) option in desktop browsers.
          updateWhenIdle: D.mobile,
          // @option updateWhenZooming: Boolean = true
          // By default, a smooth zoom animation (during a [touch zoom](#map-touchzoom) or a [`flyTo()`](#map-flyto)) will update grid layers every integer zoom level. Setting this option to `false` will update the grid layer only when the smooth animation ends.
          updateWhenZooming: !0,
          // @option updateInterval: Number = 200
          // Tiles will not update more than once every `updateInterval` milliseconds when panning.
          updateInterval: 200,
          // @option zIndex: Number = 1
          // The explicit zIndex of the tile layer.
          zIndex: 1,
          // @option bounds: LatLngBounds = undefined
          // If set, tiles will only be loaded inside the set `LatLngBounds`.
          bounds: null,
          // @option minZoom: Number = 0
          // The minimum zoom level down to which this layer will be displayed (inclusive).
          minZoom: 0,
          // @option maxZoom: Number = undefined
          // The maximum zoom level up to which this layer will be displayed (inclusive).
          maxZoom: void 0,
          // @option maxNativeZoom: Number = undefined
          // Maximum zoom number the tile source has available. If it is specified,
          // the tiles on all zoom levels higher than `maxNativeZoom` will be loaded
          // from `maxNativeZoom` level and auto-scaled.
          maxNativeZoom: void 0,
          // @option minNativeZoom: Number = undefined
          // Minimum zoom number the tile source has available. If it is specified,
          // the tiles on all zoom levels lower than `minNativeZoom` will be loaded
          // from `minNativeZoom` level and auto-scaled.
          minNativeZoom: void 0,
          // @option noWrap: Boolean = false
          // Whether the layer is wrapped around the antimeridian. If `true`, the
          // GridLayer will only be displayed once at low zoom levels. Has no
          // effect when the [map CRS](#map-crs) doesn't wrap around. Can be used
          // in combination with [`bounds`](#gridlayer-bounds) to prevent requesting
          // tiles outside the CRS limits.
          noWrap: !1,
          // @option pane: String = 'tilePane'
          // `Map pane` where the grid layer will be added.
          pane: "tilePane",
          // @option className: String = ''
          // A custom class name to assign to the tile layer. Empty by default.
          className: "",
          // @option keepBuffer: Number = 2
          // When panning the map, keep this many rows and columns of tiles before unloading them.
          keepBuffer: 2
        },
        initialize: function(t) {
          w(this, t);
        },
        onAdd: function() {
          this._initContainer(), this._levels = {}, this._tiles = {}, this._resetView();
        },
        beforeAdd: function(t) {
          t._addZoomLimit(this);
        },
        onRemove: function(t) {
          this._removeAllTiles(), V(this._container), t._removeZoomLimit(this), this._container = null, this._tileZoom = void 0;
        },
        // @method bringToFront: this
        // Brings the tile layer to the top of all tile layers.
        bringToFront: function() {
          return this._map && (te(this._container), this._setAutoZIndex(Math.max)), this;
        },
        // @method bringToBack: this
        // Brings the tile layer to the bottom of all tile layers.
        bringToBack: function() {
          return this._map && (ee(this._container), this._setAutoZIndex(Math.min)), this;
        },
        // @method getContainer: HTMLElement
        // Returns the HTML element that contains the tiles for this layer.
        getContainer: function() {
          return this._container;
        },
        // @method setOpacity(opacity: Number): this
        // Changes the [opacity](#gridlayer-opacity) of the grid layer.
        setOpacity: function(t) {
          return this.options.opacity = t, this._updateOpacity(), this;
        },
        // @method setZIndex(zIndex: Number): this
        // Changes the [zIndex](#gridlayer-zindex) of the grid layer.
        setZIndex: function(t) {
          return this.options.zIndex = t, this._updateZIndex(), this;
        },
        // @method isLoading: Boolean
        // Returns `true` if any tile in the grid layer has not finished loading.
        isLoading: function() {
          return this._loading;
        },
        // @method redraw: this
        // Causes the layer to clear all the tiles and request them again.
        redraw: function() {
          if (this._map) {
            this._removeAllTiles();
            var t = this._clampZoom(this._map.getZoom());
            t !== this._tileZoom && (this._tileZoom = t, this._updateLevels()), this._update();
          }
          return this;
        },
        getEvents: function() {
          var t = {
            viewprereset: this._invalidateAll,
            viewreset: this._resetView,
            zoom: this._resetView,
            moveend: this._onMoveEnd
          };
          return this.options.updateWhenIdle || (this._onMove || (this._onMove = _(this._onMoveEnd, this.options.updateInterval, this)), t.move = this._onMove), this._zoomAnimated && (t.zoomanim = this._animateZoom), t;
        },
        // @section Extension methods
        // Layers extending `GridLayer` shall reimplement the following method.
        // @method createTile(coords: Object, done?: Function): HTMLElement
        // Called only internally, must be overridden by classes extending `GridLayer`.
        // Returns the `HTMLElement` corresponding to the given `coords`. If the `done` callback
        // is specified, it must be called when the tile has finished loading and drawing.
        createTile: function() {
          return document.createElement("div");
        },
        // @section
        // @method getTileSize: Point
        // Normalizes the [tileSize option](#gridlayer-tilesize) into a point. Used by the `createTile()` method.
        getTileSize: function() {
          var t = this.options.tileSize;
          return t instanceof z ? t : new z(t, t);
        },
        _updateZIndex: function() {
          this._container && this.options.zIndex !== void 0 && this.options.zIndex !== null && (this._container.style.zIndex = this.options.zIndex);
        },
        _setAutoZIndex: function(t) {
          for (var i = this.getPane().children, n = -t(-1 / 0, 1 / 0), r = 0, l = i.length, d; r < l; r++)
            d = i[r].style.zIndex, i[r] !== this._container && d && (n = t(n, +d));
          isFinite(n) && (this.options.zIndex = n + t(-1, 1), this._updateZIndex());
        },
        _updateOpacity: function() {
          if (this._map && !D.ielt9) {
            ct(this._container, this.options.opacity);
            var t = +/* @__PURE__ */ new Date(), i = !1, n = !1;
            for (var r in this._tiles) {
              var l = this._tiles[r];
              if (!(!l.current || !l.loaded)) {
                var d = Math.min(1, (t - l.loaded) / 200);
                ct(l.el, d), d < 1 ? i = !0 : (l.active ? n = !0 : this._onOpaqueTile(l), l.active = !0);
              }
            }
            n && !this._noPrune && this._pruneTiles(), i && (dt(this._fadeFrame), this._fadeFrame = st(this._updateOpacity, this));
          }
        },
        _onOpaqueTile: b,
        _initContainer: function() {
          this._container || (this._container = q("div", "leaflet-layer " + (this.options.className || "")), this._updateZIndex(), this.options.opacity < 1 && this._updateOpacity(), this.getPane().appendChild(this._container));
        },
        _updateLevels: function() {
          var t = this._tileZoom, i = this.options.maxZoom;
          if (t !== void 0) {
            for (var n in this._levels)
              n = Number(n), this._levels[n].el.children.length || n === t ? (this._levels[n].el.style.zIndex = i - Math.abs(t - n), this._onUpdateLevel(n)) : (V(this._levels[n].el), this._removeTilesAtZoom(n), this._onRemoveLevel(n), delete this._levels[n]);
            var r = this._levels[t], l = this._map;
            return r || (r = this._levels[t] = {}, r.el = q("div", "leaflet-tile-container leaflet-zoom-animated", this._container), r.el.style.zIndex = i, r.origin = l.project(l.unproject(l.getPixelOrigin()), t).round(), r.zoom = t, this._setZoomTransform(r, l.getCenter(), l.getZoom()), b(r.el.offsetWidth), this._onCreateLevel(r)), this._level = r, r;
          }
        },
        _onUpdateLevel: b,
        _onRemoveLevel: b,
        _onCreateLevel: b,
        _pruneTiles: function() {
          if (this._map) {
            var t, i, n = this._map.getZoom();
            if (n > this.options.maxZoom || n < this.options.minZoom) {
              this._removeAllTiles();
              return;
            }
            for (t in this._tiles)
              i = this._tiles[t], i.retain = i.current;
            for (t in this._tiles)
              if (i = this._tiles[t], i.current && !i.active) {
                var r = i.coords;
                this._retainParent(r.x, r.y, r.z, r.z - 5) || this._retainChildren(r.x, r.y, r.z, r.z + 2);
              }
            for (t in this._tiles)
              this._tiles[t].retain || this._removeTile(t);
          }
        },
        _removeTilesAtZoom: function(t) {
          for (var i in this._tiles)
            this._tiles[i].coords.z === t && this._removeTile(i);
        },
        _removeAllTiles: function() {
          for (var t in this._tiles)
            this._removeTile(t);
        },
        _invalidateAll: function() {
          for (var t in this._levels)
            V(this._levels[t].el), this._onRemoveLevel(Number(t)), delete this._levels[t];
          this._removeAllTiles(), this._tileZoom = void 0;
        },
        _retainParent: function(t, i, n, r) {
          var l = Math.floor(t / 2), d = Math.floor(i / 2), m = n - 1, v = new z(+l, +d);
          v.z = +m;
          var y = this._tileCoordsToKey(v), x = this._tiles[y];
          return x && x.active ? (x.retain = !0, !0) : (x && x.loaded && (x.retain = !0), m > r ? this._retainParent(l, d, m, r) : !1);
        },
        _retainChildren: function(t, i, n, r) {
          for (var l = 2 * t; l < 2 * t + 2; l++)
            for (var d = 2 * i; d < 2 * i + 2; d++) {
              var m = new z(l, d);
              m.z = n + 1;
              var v = this._tileCoordsToKey(m), y = this._tiles[v];
              if (y && y.active) {
                y.retain = !0;
                continue;
              } else y && y.loaded && (y.retain = !0);
              n + 1 < r && this._retainChildren(l, d, n + 1, r);
            }
        },
        _resetView: function(t) {
          var i = t && (t.pinch || t.flyTo);
          this._setView(this._map.getCenter(), this._map.getZoom(), i, i);
        },
        _animateZoom: function(t) {
          this._setView(t.center, t.zoom, !0, t.noUpdate);
        },
        _clampZoom: function(t) {
          var i = this.options;
          return i.minNativeZoom !== void 0 && t < i.minNativeZoom ? i.minNativeZoom : i.maxNativeZoom !== void 0 && i.maxNativeZoom < t ? i.maxNativeZoom : t;
        },
        _setView: function(t, i, n, r) {
          var l = Math.round(i);
          this.options.maxZoom !== void 0 && l > this.options.maxZoom || this.options.minZoom !== void 0 && l < this.options.minZoom ? l = void 0 : l = this._clampZoom(l);
          var d = this.options.updateWhenZooming && l !== this._tileZoom;
          (!r || d) && (this._tileZoom = l, this._abortLoading && this._abortLoading(), this._updateLevels(), this._resetGrid(), l !== void 0 && this._update(t), n || this._pruneTiles(), this._noPrune = !!n), this._setZoomTransforms(t, i);
        },
        _setZoomTransforms: function(t, i) {
          for (var n in this._levels)
            this._setZoomTransform(this._levels[n], t, i);
        },
        _setZoomTransform: function(t, i, n) {
          var r = this._map.getZoomScale(n, t.zoom), l = t.origin.multiplyBy(r).subtract(this._map._getNewPixelOrigin(i, n)).round();
          D.any3d ? qt(t.el, l, r) : X(t.el, l);
        },
        _resetGrid: function() {
          var t = this._map, i = t.options.crs, n = this._tileSize = this.getTileSize(), r = this._tileZoom, l = this._map.getPixelWorldBounds(this._tileZoom);
          l && (this._globalTileRange = this._pxBoundsToTileRange(l)), this._wrapX = i.wrapLng && !this.options.noWrap && [
            Math.floor(t.project([0, i.wrapLng[0]], r).x / n.x),
            Math.ceil(t.project([0, i.wrapLng[1]], r).x / n.y)
          ], this._wrapY = i.wrapLat && !this.options.noWrap && [
            Math.floor(t.project([i.wrapLat[0], 0], r).y / n.x),
            Math.ceil(t.project([i.wrapLat[1], 0], r).y / n.y)
          ];
        },
        _onMoveEnd: function() {
          !this._map || this._map._animatingZoom || this._update();
        },
        _getTiledPixelBounds: function(t) {
          var i = this._map, n = i._animatingZoom ? Math.max(i._animateToZoom, i.getZoom()) : i.getZoom(), r = i.getZoomScale(n, this._tileZoom), l = i.project(t, this._tileZoom).floor(), d = i.getSize().divideBy(r * 2);
          return new G(l.subtract(d), l.add(d));
        },
        // Private method to load tiles in the grid's active zoom level according to map bounds
        _update: function(t) {
          var i = this._map;
          if (i) {
            var n = this._clampZoom(i.getZoom());
            if (t === void 0 && (t = i.getCenter()), this._tileZoom !== void 0) {
              var r = this._getTiledPixelBounds(t), l = this._pxBoundsToTileRange(r), d = l.getCenter(), m = [], v = this.options.keepBuffer, y = new G(
                l.getBottomLeft().subtract([v, -v]),
                l.getTopRight().add([v, -v])
              );
              if (!(isFinite(l.min.x) && isFinite(l.min.y) && isFinite(l.max.x) && isFinite(l.max.y)))
                throw new Error("Attempted to load an infinite number of tiles");
              for (var x in this._tiles) {
                var E = this._tiles[x].coords;
                (E.z !== this._tileZoom || !y.contains(new z(E.x, E.y))) && (this._tiles[x].current = !1);
              }
              if (Math.abs(n - this._tileZoom) > 1) {
                this._setView(t, n);
                return;
              }
              for (var I = l.min.y; I <= l.max.y; I++)
                for (var F = l.min.x; F <= l.max.x; F++) {
                  var nt = new z(F, I);
                  if (nt.z = this._tileZoom, !!this._isValidTile(nt)) {
                    var et = this._tiles[this._tileCoordsToKey(nt)];
                    et ? et.current = !0 : m.push(nt);
                  }
                }
              if (m.sort(function(ot, oe) {
                return ot.distanceTo(d) - oe.distanceTo(d);
              }), m.length !== 0) {
                this._loading || (this._loading = !0, this.fire("loading"));
                var pt = document.createDocumentFragment();
                for (F = 0; F < m.length; F++)
                  this._addTile(m[F], pt);
                this._level.el.appendChild(pt);
              }
            }
          }
        },
        _isValidTile: function(t) {
          var i = this._map.options.crs;
          if (!i.infinite) {
            var n = this._globalTileRange;
            if (!i.wrapLng && (t.x < n.min.x || t.x > n.max.x) || !i.wrapLat && (t.y < n.min.y || t.y > n.max.y))
              return !1;
          }
          if (!this.options.bounds)
            return !0;
          var r = this._tileCoordsToBounds(t);
          return J(this.options.bounds).overlaps(r);
        },
        _keyToBounds: function(t) {
          return this._tileCoordsToBounds(this._keyToTileCoords(t));
        },
        _tileCoordsToNwSe: function(t) {
          var i = this._map, n = this.getTileSize(), r = t.scaleBy(n), l = r.add(n), d = i.unproject(r, t.z), m = i.unproject(l, t.z);
          return [d, m];
        },
        // converts tile coordinates to its geographical bounds
        _tileCoordsToBounds: function(t) {
          var i = this._tileCoordsToNwSe(t), n = new at(i[0], i[1]);
          return this.options.noWrap || (n = this._map.wrapLatLngBounds(n)), n;
        },
        // converts tile coordinates to key for the tile cache
        _tileCoordsToKey: function(t) {
          return t.x + ":" + t.y + ":" + t.z;
        },
        // converts tile cache key to coordinates
        _keyToTileCoords: function(t) {
          var i = t.split(":"), n = new z(+i[0], +i[1]);
          return n.z = +i[2], n;
        },
        _removeTile: function(t) {
          var i = this._tiles[t];
          i && (V(i.el), delete this._tiles[t], this.fire("tileunload", {
            tile: i.el,
            coords: this._keyToTileCoords(t)
          }));
        },
        _initTile: function(t) {
          B(t, "leaflet-tile");
          var i = this.getTileSize();
          t.style.width = i.x + "px", t.style.height = i.y + "px", t.onselectstart = b, t.onmousemove = b, D.ielt9 && this.options.opacity < 1 && ct(t, this.options.opacity);
        },
        _addTile: function(t, i) {
          var n = this._getTilePos(t), r = this._tileCoordsToKey(t), l = this.createTile(this._wrapCoords(t), p(this._tileReady, this, t));
          this._initTile(l), this.createTile.length < 2 && st(p(this._tileReady, this, t, null, l)), X(l, n), this._tiles[r] = {
            el: l,
            coords: t,
            current: !0
          }, i.appendChild(l), this.fire("tileloadstart", {
            tile: l,
            coords: t
          });
        },
        _tileReady: function(t, i, n) {
          i && this.fire("tileerror", {
            error: i,
            tile: n,
            coords: t
          });
          var r = this._tileCoordsToKey(t);
          n = this._tiles[r], n && (n.loaded = +/* @__PURE__ */ new Date(), this._map._fadeAnimated ? (ct(n.el, 0), dt(this._fadeFrame), this._fadeFrame = st(this._updateOpacity, this)) : (n.active = !0, this._pruneTiles()), i || (B(n.el, "leaflet-tile-loaded"), this.fire("tileload", {
            tile: n.el,
            coords: t
          })), this._noTilesToLoad() && (this._loading = !1, this.fire("load"), D.ielt9 || !this._map._fadeAnimated ? st(this._pruneTiles, this) : setTimeout(p(this._pruneTiles, this), 250)));
        },
        _getTilePos: function(t) {
          return t.scaleBy(this.getTileSize()).subtract(this._level.origin);
        },
        _wrapCoords: function(t) {
          var i = new z(
            this._wrapX ? T(t.x, this._wrapX) : t.x,
            this._wrapY ? T(t.y, this._wrapY) : t.y
          );
          return i.z = t.z, i;
        },
        _pxBoundsToTileRange: function(t) {
          var i = this.getTileSize();
          return new G(
            t.min.unscaleBy(i).floor(),
            t.max.unscaleBy(i).ceil().subtract([1, 1])
          );
        },
        _noTilesToLoad: function() {
          for (var t in this._tiles)
            if (!this._tiles[t].loaded)
              return !1;
          return !0;
        }
      });
      function eo(t) {
        return new Pe(t);
      }
      var ae = Pe.extend({
        // @section
        // @aka TileLayer options
        options: {
          // @option minZoom: Number = 0
          // The minimum zoom level down to which this layer will be displayed (inclusive).
          minZoom: 0,
          // @option maxZoom: Number = 18
          // The maximum zoom level up to which this layer will be displayed (inclusive).
          maxZoom: 18,
          // @option subdomains: String|String[] = 'abc'
          // Subdomains of the tile service. Can be passed in the form of one string (where each letter is a subdomain name) or an array of strings.
          subdomains: "abc",
          // @option errorTileUrl: String = ''
          // URL to the tile image to show in place of the tile that failed to load.
          errorTileUrl: "",
          // @option zoomOffset: Number = 0
          // The zoom number used in tile URLs will be offset with this value.
          zoomOffset: 0,
          // @option tms: Boolean = false
          // If `true`, inverses Y axis numbering for tiles (turn this on for [TMS](https://en.wikipedia.org/wiki/Tile_Map_Service) services).
          tms: !1,
          // @option zoomReverse: Boolean = false
          // If set to true, the zoom number used in tile URLs will be reversed (`maxZoom - zoom` instead of `zoom`)
          zoomReverse: !1,
          // @option detectRetina: Boolean = false
          // If `true` and user is on a retina display, it will request four tiles of half the specified size and a bigger zoom level in place of one to utilize the high resolution.
          detectRetina: !1,
          // @option crossOrigin: Boolean|String = false
          // Whether the crossOrigin attribute will be added to the tiles.
          // If a String is provided, all tiles will have their crossOrigin attribute set to the String provided. This is needed if you want to access tile pixel data.
          // Refer to [CORS Settings](https://developer.mozilla.org/en-US/docs/Web/HTML/CORS_settings_attributes) for valid String values.
          crossOrigin: !1,
          // @option referrerPolicy: Boolean|String = false
          // Whether the referrerPolicy attribute will be added to the tiles.
          // If a String is provided, all tiles will have their referrerPolicy attribute set to the String provided.
          // This may be needed if your map's rendering context has a strict default but your tile provider expects a valid referrer
          // (e.g. to validate an API token).
          // Refer to [HTMLImageElement.referrerPolicy](https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/referrerPolicy) for valid String values.
          referrerPolicy: !1
        },
        initialize: function(t, i) {
          this._url = t, i = w(this, i), i.detectRetina && D.retina && i.maxZoom > 0 ? (i.tileSize = Math.floor(i.tileSize / 2), i.zoomReverse ? (i.zoomOffset--, i.minZoom = Math.min(i.maxZoom, i.minZoom + 1)) : (i.zoomOffset++, i.maxZoom = Math.max(i.minZoom, i.maxZoom - 1)), i.minZoom = Math.max(0, i.minZoom)) : i.zoomReverse ? i.minZoom = Math.min(i.maxZoom, i.minZoom) : i.maxZoom = Math.max(i.minZoom, i.maxZoom), typeof i.subdomains == "string" && (i.subdomains = i.subdomains.split("")), this.on("tileunload", this._onTileRemove);
        },
        // @method setUrl(url: String, noRedraw?: Boolean): this
        // Updates the layer's URL template and redraws it (unless `noRedraw` is set to `true`).
        // If the URL does not change, the layer will not be redrawn unless
        // the noRedraw parameter is set to false.
        setUrl: function(t, i) {
          return this._url === t && i === void 0 && (i = !0), this._url = t, i || this.redraw(), this;
        },
        // @method createTile(coords: Object, done?: Function): HTMLElement
        // Called only internally, overrides GridLayer's [`createTile()`](#gridlayer-createtile)
        // to return an `<img>` HTML element with the appropriate image URL given `coords`. The `done`
        // callback is called when the tile has been loaded.
        createTile: function(t, i) {
          var n = document.createElement("img");
          return O(n, "load", p(this._tileOnLoad, this, i, n)), O(n, "error", p(this._tileOnError, this, i, n)), (this.options.crossOrigin || this.options.crossOrigin === "") && (n.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), typeof this.options.referrerPolicy == "string" && (n.referrerPolicy = this.options.referrerPolicy), n.alt = "", n.src = this.getTileUrl(t), n;
        },
        // @section Extension methods
        // @uninheritable
        // Layers extending `TileLayer` might reimplement the following method.
        // @method getTileUrl(coords: Object): String
        // Called only internally, returns the URL for a tile given its coordinates.
        // Classes extending `TileLayer` can override this function to provide custom tile URL naming schemes.
        getTileUrl: function(t) {
          var i = {
            r: D.retina ? "@2x" : "",
            s: this._getSubdomain(t),
            x: t.x,
            y: t.y,
            z: this._getZoomForUrl()
          };
          if (this._map && !this._map.options.crs.infinite) {
            var n = this._globalTileRange.max.y - t.y;
            this.options.tms && (i.y = n), i["-y"] = n;
          }
          return yt(this._url, o(i, this.options));
        },
        _tileOnLoad: function(t, i) {
          D.ielt9 ? setTimeout(p(t, this, null, i), 0) : t(null, i);
        },
        _tileOnError: function(t, i, n) {
          var r = this.options.errorTileUrl;
          r && i.getAttribute("src") !== r && (i.src = r), t(n, i);
        },
        _onTileRemove: function(t) {
          t.tile.onload = null;
        },
        _getZoomForUrl: function() {
          var t = this._tileZoom, i = this.options.maxZoom, n = this.options.zoomReverse, r = this.options.zoomOffset;
          return n && (t = i - t), t + r;
        },
        _getSubdomain: function(t) {
          var i = Math.abs(t.x + t.y) % this.options.subdomains.length;
          return this.options.subdomains[i];
        },
        // stops loading all tiles in the background layer
        _abortLoading: function() {
          var t, i;
          for (t in this._tiles)
            if (this._tiles[t].coords.z !== this._tileZoom && (i = this._tiles[t].el, i.onload = b, i.onerror = b, !i.complete)) {
              i.src = qe;
              var n = this._tiles[t].coords;
              V(i), delete this._tiles[t], this.fire("tileabort", {
                tile: i,
                coords: n
              });
            }
        },
        _removeTile: function(t) {
          var i = this._tiles[t];
          if (i)
            return i.el.setAttribute("src", qe), Pe.prototype._removeTile.call(this, t);
        },
        _tileReady: function(t, i, n) {
          if (!(!this._map || n && n.getAttribute("src") === qe))
            return Pe.prototype._tileReady.call(this, t, i, n);
        }
      });
      function Ps(t, i) {
        return new ae(t, i);
      }
      var Ds = ae.extend({
        // @section
        // @aka TileLayer.WMS options
        // If any custom options not documented here are used, they will be sent to the
        // WMS server as extra parameters in each request URL. This can be useful for
        // [non-standard vendor WMS parameters](https://docs.geoserver.org/stable/en/user/services/wms/vendor.html).
        defaultWmsParams: {
          service: "WMS",
          request: "GetMap",
          // @option layers: String = ''
          // **(required)** Comma-separated list of WMS layers to show.
          layers: "",
          // @option styles: String = ''
          // Comma-separated list of WMS styles.
          styles: "",
          // @option format: String = 'image/jpeg'
          // WMS image format (use `'image/png'` for layers with transparency).
          format: "image/jpeg",
          // @option transparent: Boolean = false
          // If `true`, the WMS service will return images with transparency.
          transparent: !1,
          // @option version: String = '1.1.1'
          // Version of the WMS service to use
          version: "1.1.1"
        },
        options: {
          // @option crs: CRS = null
          // Coordinate Reference System to use for the WMS requests, defaults to
          // map CRS. Don't change this if you're not sure what it means.
          crs: null,
          // @option uppercase: Boolean = false
          // If `true`, WMS request parameter keys will be uppercase.
          uppercase: !1
        },
        initialize: function(t, i) {
          this._url = t;
          var n = o({}, this.defaultWmsParams);
          for (var r in i)
            r in this.options || (n[r] = i[r]);
          i = w(this, i);
          var l = i.detectRetina && D.retina ? 2 : 1, d = this.getTileSize();
          n.width = d.x * l, n.height = d.y * l, this.wmsParams = n;
        },
        onAdd: function(t) {
          this._crs = this.options.crs || t.options.crs, this._wmsVersion = parseFloat(this.wmsParams.version);
          var i = this._wmsVersion >= 1.3 ? "crs" : "srs";
          this.wmsParams[i] = this._crs.code, ae.prototype.onAdd.call(this, t);
        },
        getTileUrl: function(t) {
          var i = this._tileCoordsToNwSe(t), n = this._crs, r = rt(n.project(i[0]), n.project(i[1])), l = r.min, d = r.max, m = (this._wmsVersion >= 1.3 && this._crs === xs ? [l.y, l.x, d.y, d.x] : [l.x, l.y, d.x, d.y]).join(","), v = ae.prototype.getTileUrl.call(this, t);
          return v + $(this.wmsParams, v, this.options.uppercase) + (this.options.uppercase ? "&BBOX=" : "&bbox=") + m;
        },
        // @method setParams(params: Object, noRedraw?: Boolean): this
        // Merges an object with the new parameters and re-requests tiles on the current screen (unless `noRedraw` was set to true).
        setParams: function(t, i) {
          return o(this.wmsParams, t), i || this.redraw(), this;
        }
      });
      function io(t, i) {
        return new Ds(t, i);
      }
      ae.WMS = Ds, Ps.wms = io;
      var Ct = gt.extend({
        // @section
        // @aka Renderer options
        options: {
          // @option padding: Number = 0.1
          // How much to extend the clip area around the map view (relative to its size)
          // e.g. 0.1 would be 10% of map view in each direction
          padding: 0.1
        },
        initialize: function(t) {
          w(this, t), u(this), this._layers = this._layers || {};
        },
        onAdd: function() {
          this._container || (this._initContainer(), B(this._container, "leaflet-zoom-animated")), this.getPane().appendChild(this._container), this._update(), this.on("update", this._updatePaths, this);
        },
        onRemove: function() {
          this.off("update", this._updatePaths, this), this._destroyContainer();
        },
        getEvents: function() {
          var t = {
            viewreset: this._reset,
            zoom: this._onZoom,
            moveend: this._update,
            zoomend: this._onZoomEnd
          };
          return this._zoomAnimated && (t.zoomanim = this._onAnimZoom), t;
        },
        _onAnimZoom: function(t) {
          this._updateTransform(t.center, t.zoom);
        },
        _onZoom: function() {
          this._updateTransform(this._map.getCenter(), this._map.getZoom());
        },
        _updateTransform: function(t, i) {
          var n = this._map.getZoomScale(i, this._zoom), r = this._map.getSize().multiplyBy(0.5 + this.options.padding), l = this._map.project(this._center, i), d = r.multiplyBy(-n).add(l).subtract(this._map._getNewPixelOrigin(t, i));
          D.any3d ? qt(this._container, d, n) : X(this._container, d);
        },
        _reset: function() {
          this._update(), this._updateTransform(this._center, this._zoom);
          for (var t in this._layers)
            this._layers[t]._reset();
        },
        _onZoomEnd: function() {
          for (var t in this._layers)
            this._layers[t]._project();
        },
        _updatePaths: function() {
          for (var t in this._layers)
            this._layers[t]._update();
        },
        _update: function() {
          var t = this.options.padding, i = this._map.getSize(), n = this._map.containerPointToLayerPoint(i.multiplyBy(-t)).round();
          this._bounds = new G(n, n.add(i.multiplyBy(1 + t * 2)).round()), this._center = this._map.getCenter(), this._zoom = this._map.getZoom();
        }
      }), As = Ct.extend({
        // @section
        // @aka Canvas options
        options: {
          // @option tolerance: Number = 0
          // How much to extend the click tolerance around a path/object on the map.
          tolerance: 0
        },
        getEvents: function() {
          var t = Ct.prototype.getEvents.call(this);
          return t.viewprereset = this._onViewPreReset, t;
        },
        _onViewPreReset: function() {
          this._postponeUpdatePaths = !0;
        },
        onAdd: function() {
          Ct.prototype.onAdd.call(this), this._draw();
        },
        _initContainer: function() {
          var t = this._container = document.createElement("canvas");
          O(t, "mousemove", this._onMouseMove, this), O(t, "click dblclick mousedown mouseup contextmenu", this._onClick, this), O(t, "mouseout", this._handleMouseOut, this), t._leaflet_disable_events = !0, this._ctx = t.getContext("2d");
        },
        _destroyContainer: function() {
          dt(this._redrawRequest), delete this._ctx, V(this._container), H(this._container), delete this._container;
        },
        _updatePaths: function() {
          if (!this._postponeUpdatePaths) {
            var t;
            this._redrawBounds = null;
            for (var i in this._layers)
              t = this._layers[i], t._update();
            this._redraw();
          }
        },
        _update: function() {
          if (!(this._map._animatingZoom && this._bounds)) {
            Ct.prototype._update.call(this);
            var t = this._bounds, i = this._container, n = t.getSize(), r = D.retina ? 2 : 1;
            X(i, t.min), i.width = r * n.x, i.height = r * n.y, i.style.width = n.x + "px", i.style.height = n.y + "px", D.retina && this._ctx.scale(2, 2), this._ctx.translate(-t.min.x, -t.min.y), this.fire("update");
          }
        },
        _reset: function() {
          Ct.prototype._reset.call(this), this._postponeUpdatePaths && (this._postponeUpdatePaths = !1, this._updatePaths());
        },
        _initPath: function(t) {
          this._updateDashArray(t), this._layers[u(t)] = t;
          var i = t._order = {
            layer: t,
            prev: this._drawLast,
            next: null
          };
          this._drawLast && (this._drawLast.next = i), this._drawLast = i, this._drawFirst = this._drawFirst || this._drawLast;
        },
        _addPath: function(t) {
          this._requestRedraw(t);
        },
        _removePath: function(t) {
          var i = t._order, n = i.next, r = i.prev;
          n ? n.prev = r : this._drawLast = r, r ? r.next = n : this._drawFirst = n, delete t._order, delete this._layers[u(t)], this._requestRedraw(t);
        },
        _updatePath: function(t) {
          this._extendRedrawBounds(t), t._project(), t._update(), this._requestRedraw(t);
        },
        _updateStyle: function(t) {
          this._updateDashArray(t), this._requestRedraw(t);
        },
        _updateDashArray: function(t) {
          if (typeof t.options.dashArray == "string") {
            var i = t.options.dashArray.split(/[, ]+/), n = [], r, l;
            for (l = 0; l < i.length; l++) {
              if (r = Number(i[l]), isNaN(r))
                return;
              n.push(r);
            }
            t.options._dashArray = n;
          } else
            t.options._dashArray = t.options.dashArray;
        },
        _requestRedraw: function(t) {
          this._map && (this._extendRedrawBounds(t), this._redrawRequest = this._redrawRequest || st(this._redraw, this));
        },
        _extendRedrawBounds: function(t) {
          if (t._pxBounds) {
            var i = (t.options.weight || 0) + 1;
            this._redrawBounds = this._redrawBounds || new G(), this._redrawBounds.extend(t._pxBounds.min.subtract([i, i])), this._redrawBounds.extend(t._pxBounds.max.add([i, i]));
          }
        },
        _redraw: function() {
          this._redrawRequest = null, this._redrawBounds && (this._redrawBounds.min._floor(), this._redrawBounds.max._ceil()), this._clear(), this._draw(), this._redrawBounds = null;
        },
        _clear: function() {
          var t = this._redrawBounds;
          if (t) {
            var i = t.getSize();
            this._ctx.clearRect(t.min.x, t.min.y, i.x, i.y);
          } else
            this._ctx.save(), this._ctx.setTransform(1, 0, 0, 1, 0, 0), this._ctx.clearRect(0, 0, this._container.width, this._container.height), this._ctx.restore();
        },
        _draw: function() {
          var t, i = this._redrawBounds;
          if (this._ctx.save(), i) {
            var n = i.getSize();
            this._ctx.beginPath(), this._ctx.rect(i.min.x, i.min.y, n.x, n.y), this._ctx.clip();
          }
          this._drawing = !0;
          for (var r = this._drawFirst; r; r = r.next)
            t = r.layer, (!i || t._pxBounds && t._pxBounds.intersects(i)) && t._updatePath();
          this._drawing = !1, this._ctx.restore();
        },
        _updatePoly: function(t, i) {
          if (this._drawing) {
            var n, r, l, d, m = t._parts, v = m.length, y = this._ctx;
            if (v) {
              for (y.beginPath(), n = 0; n < v; n++) {
                for (r = 0, l = m[n].length; r < l; r++)
                  d = m[n][r], y[r ? "lineTo" : "moveTo"](d.x, d.y);
                i && y.closePath();
              }
              this._fillStroke(y, t);
            }
          }
        },
        _updateCircle: function(t) {
          if (!(!this._drawing || t._empty())) {
            var i = t._point, n = this._ctx, r = Math.max(Math.round(t._radius), 1), l = (Math.max(Math.round(t._radiusY), 1) || r) / r;
            l !== 1 && (n.save(), n.scale(1, l)), n.beginPath(), n.arc(i.x, i.y / l, r, 0, Math.PI * 2, !1), l !== 1 && n.restore(), this._fillStroke(n, t);
          }
        },
        _fillStroke: function(t, i) {
          var n = i.options;
          n.fill && (t.globalAlpha = n.fillOpacity, t.fillStyle = n.fillColor || n.color, t.fill(n.fillRule || "evenodd")), n.stroke && n.weight !== 0 && (t.setLineDash && t.setLineDash(i.options && i.options._dashArray || []), t.globalAlpha = n.opacity, t.lineWidth = n.weight, t.strokeStyle = n.color, t.lineCap = n.lineCap, t.lineJoin = n.lineJoin, t.stroke());
        },
        // Canvas obviously doesn't have mouse events for individual drawn objects,
        // so we emulate that by calculating what's under the mouse on mousemove/click manually
        _onClick: function(t) {
          for (var i = this._map.mouseEventToLayerPoint(t), n, r, l = this._drawFirst; l; l = l.next)
            n = l.layer, n.options.interactive && n._containsPoint(i) && (!(t.type === "click" || t.type === "preclick") || !this._map._draggableMoved(n)) && (r = n);
          this._fireEvent(r ? [r] : !1, t);
        },
        _onMouseMove: function(t) {
          if (!(!this._map || this._map.dragging.moving() || this._map._animatingZoom)) {
            var i = this._map.mouseEventToLayerPoint(t);
            this._handleMouseHover(t, i);
          }
        },
        _handleMouseOut: function(t) {
          var i = this._hoveredLayer;
          i && (K(this._container, "leaflet-interactive"), this._fireEvent([i], t, "mouseout"), this._hoveredLayer = null, this._mouseHoverThrottled = !1);
        },
        _handleMouseHover: function(t, i) {
          if (!this._mouseHoverThrottled) {
            for (var n, r, l = this._drawFirst; l; l = l.next)
              n = l.layer, n.options.interactive && n._containsPoint(i) && (r = n);
            r !== this._hoveredLayer && (this._handleMouseOut(t), r && (B(this._container, "leaflet-interactive"), this._fireEvent([r], t, "mouseover"), this._hoveredLayer = r)), this._fireEvent(this._hoveredLayer ? [this._hoveredLayer] : !1, t), this._mouseHoverThrottled = !0, setTimeout(p(function() {
              this._mouseHoverThrottled = !1;
            }, this), 32);
          }
        },
        _fireEvent: function(t, i, n) {
          this._map._fireDOMEvent(i, n || i.type, t);
        },
        _bringToFront: function(t) {
          var i = t._order;
          if (i) {
            var n = i.next, r = i.prev;
            if (n)
              n.prev = r;
            else
              return;
            r ? r.next = n : n && (this._drawFirst = n), i.prev = this._drawLast, this._drawLast.next = i, i.next = null, this._drawLast = i, this._requestRedraw(t);
          }
        },
        _bringToBack: function(t) {
          var i = t._order;
          if (i) {
            var n = i.next, r = i.prev;
            if (r)
              r.next = n;
            else
              return;
            n ? n.prev = r : r && (this._drawLast = r), i.prev = null, i.next = this._drawFirst, this._drawFirst.prev = i, this._drawFirst = i, this._requestRedraw(t);
          }
        }
      });
      function Is(t) {
        return D.canvas ? new As(t) : null;
      }
      var De = (function() {
        try {
          return document.namespaces.add("lvml", "urn:schemas-microsoft-com:vml"), function(t) {
            return document.createElement("<lvml:" + t + ' class="lvml">');
          };
        } catch {
        }
        return function(t) {
          return document.createElement("<" + t + ' xmlns="urn:schemas-microsoft.com:vml" class="lvml">');
        };
      })(), no = {
        _initContainer: function() {
          this._container = q("div", "leaflet-vml-container");
        },
        _update: function() {
          this._map._animatingZoom || (Ct.prototype._update.call(this), this.fire("update"));
        },
        _initPath: function(t) {
          var i = t._container = De("shape");
          B(i, "leaflet-vml-shape " + (this.options.className || "")), i.coordsize = "1 1", t._path = De("path"), i.appendChild(t._path), this._updateStyle(t), this._layers[u(t)] = t;
        },
        _addPath: function(t) {
          var i = t._container;
          this._container.appendChild(i), t.options.interactive && t.addInteractiveTarget(i);
        },
        _removePath: function(t) {
          var i = t._container;
          V(i), t.removeInteractiveTarget(i), delete this._layers[u(t)];
        },
        _updateStyle: function(t) {
          var i = t._stroke, n = t._fill, r = t.options, l = t._container;
          l.stroked = !!r.stroke, l.filled = !!r.fill, r.stroke ? (i || (i = t._stroke = De("stroke")), l.appendChild(i), i.weight = r.weight + "px", i.color = r.color, i.opacity = r.opacity, r.dashArray ? i.dashStyle = tt(r.dashArray) ? r.dashArray.join(" ") : r.dashArray.replace(/( *, *)/g, " ") : i.dashStyle = "", i.endcap = r.lineCap.replace("butt", "flat"), i.joinstyle = r.lineJoin) : i && (l.removeChild(i), t._stroke = null), r.fill ? (n || (n = t._fill = De("fill")), l.appendChild(n), n.color = r.fillColor || r.color, n.opacity = r.fillOpacity) : n && (l.removeChild(n), t._fill = null);
        },
        _updateCircle: function(t) {
          var i = t._point.round(), n = Math.round(t._radius), r = Math.round(t._radiusY || n);
          this._setPath(t, t._empty() ? "M0 0" : "AL " + i.x + "," + i.y + " " + n + "," + r + " 0," + 65535 * 360);
        },
        _setPath: function(t, i) {
          t._path.v = i;
        },
        _bringToFront: function(t) {
          te(t._container);
        },
        _bringToBack: function(t) {
          ee(t._container);
        }
      }, oi = D.vml ? De : zn, Ae = Ct.extend({
        _initContainer: function() {
          this._container = oi("svg"), this._container.setAttribute("pointer-events", "none"), this._rootGroup = oi("g"), this._container.appendChild(this._rootGroup);
        },
        _destroyContainer: function() {
          V(this._container), H(this._container), delete this._container, delete this._rootGroup, delete this._svgSize;
        },
        _update: function() {
          if (!(this._map._animatingZoom && this._bounds)) {
            Ct.prototype._update.call(this);
            var t = this._bounds, i = t.getSize(), n = this._container;
            (!this._svgSize || !this._svgSize.equals(i)) && (this._svgSize = i, n.setAttribute("width", i.x), n.setAttribute("height", i.y)), X(n, t.min), n.setAttribute("viewBox", [t.min.x, t.min.y, i.x, i.y].join(" ")), this.fire("update");
          }
        },
        // methods below are called by vector layers implementations
        _initPath: function(t) {
          var i = t._path = oi("path");
          t.options.className && B(i, t.options.className), t.options.interactive && B(i, "leaflet-interactive"), this._updateStyle(t), this._layers[u(t)] = t;
        },
        _addPath: function(t) {
          this._rootGroup || this._initContainer(), this._rootGroup.appendChild(t._path), t.addInteractiveTarget(t._path);
        },
        _removePath: function(t) {
          V(t._path), t.removeInteractiveTarget(t._path), delete this._layers[u(t)];
        },
        _updatePath: function(t) {
          t._project(), t._update();
        },
        _updateStyle: function(t) {
          var i = t._path, n = t.options;
          i && (n.stroke ? (i.setAttribute("stroke", n.color), i.setAttribute("stroke-opacity", n.opacity), i.setAttribute("stroke-width", n.weight), i.setAttribute("stroke-linecap", n.lineCap), i.setAttribute("stroke-linejoin", n.lineJoin), n.dashArray ? i.setAttribute("stroke-dasharray", n.dashArray) : i.removeAttribute("stroke-dasharray"), n.dashOffset ? i.setAttribute("stroke-dashoffset", n.dashOffset) : i.removeAttribute("stroke-dashoffset")) : i.setAttribute("stroke", "none"), n.fill ? (i.setAttribute("fill", n.fillColor || n.color), i.setAttribute("fill-opacity", n.fillOpacity), i.setAttribute("fill-rule", n.fillRule || "evenodd")) : i.setAttribute("fill", "none"));
        },
        _updatePoly: function(t, i) {
          this._setPath(t, On(t._parts, i));
        },
        _updateCircle: function(t) {
          var i = t._point, n = Math.max(Math.round(t._radius), 1), r = Math.max(Math.round(t._radiusY), 1) || n, l = "a" + n + "," + r + " 0 1,0 ", d = t._empty() ? "M0 0" : "M" + (i.x - n) + "," + i.y + l + n * 2 + ",0 " + l + -n * 2 + ",0 ";
          this._setPath(t, d);
        },
        _setPath: function(t, i) {
          t._path.setAttribute("d", i);
        },
        // SVG does not have the concept of zIndex so we resort to changing the DOM order of elements
        _bringToFront: function(t) {
          te(t._path);
        },
        _bringToBack: function(t) {
          ee(t._path);
        }
      });
      D.vml && Ae.include(no);
      function Cs(t) {
        return D.svg || D.vml ? new Ae(t) : null;
      }
      U.include({
        // @namespace Map; @method getRenderer(layer: Path): Renderer
        // Returns the instance of `Renderer` that should be used to render the given
        // `Path`. It will ensure that the `renderer` options of the map and paths
        // are respected, and that the renderers do exist on the map.
        getRenderer: function(t) {
          var i = t.options.renderer || this._getPaneRenderer(t.options.pane) || this.options.renderer || this._renderer;
          return i || (i = this._renderer = this._createRenderer()), this.hasLayer(i) || this.addLayer(i), i;
        },
        _getPaneRenderer: function(t) {
          if (t === "overlayPane" || t === void 0)
            return !1;
          var i = this._paneRenderers[t];
          return i === void 0 && (i = this._createRenderer({ pane: t }), this._paneRenderers[t] = i), i;
        },
        _createRenderer: function(t) {
          return this.options.preferCanvas && Is(t) || Cs(t);
        }
      });
      var Ls = se.extend({
        initialize: function(t, i) {
          se.prototype.initialize.call(this, this._boundsToLatLngs(t), i);
        },
        // @method setBounds(latLngBounds: LatLngBounds): this
        // Redraws the rectangle with the passed bounds.
        setBounds: function(t) {
          return this.setLatLngs(this._boundsToLatLngs(t));
        },
        _boundsToLatLngs: function(t) {
          return t = J(t), [
            t.getSouthWest(),
            t.getNorthWest(),
            t.getNorthEast(),
            t.getSouthEast()
          ];
        }
      });
      function so(t, i) {
        return new Ls(t, i);
      }
      Ae.create = oi, Ae.pointsToPath = On, It.geometryToLayer = ti, It.coordsToLatLng = nn, It.coordsToLatLngs = ei, It.latLngToCoords = sn, It.latLngsToCoords = ii, It.getFeature = re, It.asFeature = ni, U.mergeOptions({
        // @option boxZoom: Boolean = true
        // Whether the map can be zoomed to a rectangular area specified by
        // dragging the mouse while pressing the shift key.
        boxZoom: !0
      });
      var Ms = wt.extend({
        initialize: function(t) {
          this._map = t, this._container = t._container, this._pane = t._panes.overlayPane, this._resetStateTimeout = 0, t.on("unload", this._destroy, this);
        },
        addHooks: function() {
          O(this._container, "mousedown", this._onMouseDown, this);
        },
        removeHooks: function() {
          H(this._container, "mousedown", this._onMouseDown, this);
        },
        moved: function() {
          return this._moved;
        },
        _destroy: function() {
          V(this._pane), delete this._pane;
        },
        _resetState: function() {
          this._resetStateTimeout = 0, this._moved = !1;
        },
        _clearDeferredResetState: function() {
          this._resetStateTimeout !== 0 && (clearTimeout(this._resetStateTimeout), this._resetStateTimeout = 0);
        },
        _onMouseDown: function(t) {
          if (!t.shiftKey || t.which !== 1 && t.button !== 1)
            return !1;
          this._clearDeferredResetState(), this._resetState(), xe(), Bi(), this._startPoint = this._map.mouseEventToContainerPoint(t), O(document, {
            contextmenu: Ht,
            mousemove: this._onMouseMove,
            mouseup: this._onMouseUp,
            keydown: this._onKeyDown
          }, this);
        },
        _onMouseMove: function(t) {
          this._moved || (this._moved = !0, this._box = q("div", "leaflet-zoom-box", this._container), B(this._container, "leaflet-crosshair"), this._map.fire("boxzoomstart")), this._point = this._map.mouseEventToContainerPoint(t);
          var i = new G(this._point, this._startPoint), n = i.getSize();
          X(this._box, i.min), this._box.style.width = n.x + "px", this._box.style.height = n.y + "px";
        },
        _finish: function() {
          this._moved && (V(this._box), K(this._container, "leaflet-crosshair")), we(), Fi(), H(document, {
            contextmenu: Ht,
            mousemove: this._onMouseMove,
            mouseup: this._onMouseUp,
            keydown: this._onKeyDown
          }, this);
        },
        _onMouseUp: function(t) {
          if (!(t.which !== 1 && t.button !== 1) && (this._finish(), !!this._moved)) {
            this._clearDeferredResetState(), this._resetStateTimeout = setTimeout(p(this._resetState, this), 0);
            var i = new at(
              this._map.containerPointToLatLng(this._startPoint),
              this._map.containerPointToLatLng(this._point)
            );
            this._map.fitBounds(i).fire("boxzoomend", { boxZoomBounds: i });
          }
        },
        _onKeyDown: function(t) {
          t.keyCode === 27 && (this._finish(), this._clearDeferredResetState(), this._resetState());
        }
      });
      U.addInitHook("addHandler", "boxZoom", Ms), U.mergeOptions({
        // @option doubleClickZoom: Boolean|String = true
        // Whether the map can be zoomed in by double clicking on it and
        // zoomed out by double clicking while holding shift. If passed
        // `'center'`, double-click zoom will zoom to the center of the
        //  view regardless of where the mouse was.
        doubleClickZoom: !0
      });
      var zs = wt.extend({
        addHooks: function() {
          this._map.on("dblclick", this._onDoubleClick, this);
        },
        removeHooks: function() {
          this._map.off("dblclick", this._onDoubleClick, this);
        },
        _onDoubleClick: function(t) {
          var i = this._map, n = i.getZoom(), r = i.options.zoomDelta, l = t.originalEvent.shiftKey ? n - r : n + r;
          i.options.doubleClickZoom === "center" ? i.setZoom(l) : i.setZoomAround(t.containerPoint, l);
        }
      });
      U.addInitHook("addHandler", "doubleClickZoom", zs), U.mergeOptions({
        // @option dragging: Boolean = true
        // Whether the map is draggable with mouse/touch or not.
        dragging: !0,
        // @section Panning Inertia Options
        // @option inertia: Boolean = *
        // If enabled, panning of the map will have an inertia effect where
        // the map builds momentum while dragging and continues moving in
        // the same direction for some time. Feels especially nice on touch
        // devices. Enabled by default.
        inertia: !0,
        // @option inertiaDeceleration: Number = 3000
        // The rate with which the inertial movement slows down, in pixels/second².
        inertiaDeceleration: 3400,
        // px/s^2
        // @option inertiaMaxSpeed: Number = Infinity
        // Max speed of the inertial movement, in pixels/second.
        inertiaMaxSpeed: 1 / 0,
        // px/s
        // @option easeLinearity: Number = 0.2
        easeLinearity: 0.2,
        // TODO refactor, move to CRS
        // @option worldCopyJump: Boolean = false
        // With this option enabled, the map tracks when you pan to another "copy"
        // of the world and seamlessly jumps to the original one so that all overlays
        // like markers and vector layers are still visible.
        worldCopyJump: !1,
        // @option maxBoundsViscosity: Number = 0.0
        // If `maxBounds` is set, this option will control how solid the bounds
        // are when dragging the map around. The default value of `0.0` allows the
        // user to drag outside the bounds at normal speed, higher values will
        // slow down map dragging outside bounds, and `1.0` makes the bounds fully
        // solid, preventing the user from dragging outside the bounds.
        maxBoundsViscosity: 0
      });
      var Os = wt.extend({
        addHooks: function() {
          if (!this._draggable) {
            var t = this._map;
            this._draggable = new Rt(t._mapPane, t._container), this._draggable.on({
              dragstart: this._onDragStart,
              drag: this._onDrag,
              dragend: this._onDragEnd
            }, this), this._draggable.on("predrag", this._onPreDragLimit, this), t.options.worldCopyJump && (this._draggable.on("predrag", this._onPreDragWrap, this), t.on("zoomend", this._onZoomEnd, this), t.whenReady(this._onZoomEnd, this));
          }
          B(this._map._container, "leaflet-grab leaflet-touch-drag"), this._draggable.enable(), this._positions = [], this._times = [];
        },
        removeHooks: function() {
          K(this._map._container, "leaflet-grab"), K(this._map._container, "leaflet-touch-drag"), this._draggable.disable();
        },
        moved: function() {
          return this._draggable && this._draggable._moved;
        },
        moving: function() {
          return this._draggable && this._draggable._moving;
        },
        _onDragStart: function() {
          var t = this._map;
          if (t._stop(), this._map.options.maxBounds && this._map.options.maxBoundsViscosity) {
            var i = J(this._map.options.maxBounds);
            this._offsetLimit = rt(
              this._map.latLngToContainerPoint(i.getNorthWest()).multiplyBy(-1),
              this._map.latLngToContainerPoint(i.getSouthEast()).multiplyBy(-1).add(this._map.getSize())
            ), this._viscosity = Math.min(1, Math.max(0, this._map.options.maxBoundsViscosity));
          } else
            this._offsetLimit = null;
          t.fire("movestart").fire("dragstart"), t.options.inertia && (this._positions = [], this._times = []);
        },
        _onDrag: function(t) {
          if (this._map.options.inertia) {
            var i = this._lastTime = +/* @__PURE__ */ new Date(), n = this._lastPos = this._draggable._absPos || this._draggable._newPos;
            this._positions.push(n), this._times.push(i), this._prunePositions(i);
          }
          this._map.fire("move", t).fire("drag", t);
        },
        _prunePositions: function(t) {
          for (; this._positions.length > 1 && t - this._times[0] > 50; )
            this._positions.shift(), this._times.shift();
        },
        _onZoomEnd: function() {
          var t = this._map.getSize().divideBy(2), i = this._map.latLngToLayerPoint([0, 0]);
          this._initialWorldOffset = i.subtract(t).x, this._worldWidth = this._map.getPixelWorldBounds().getSize().x;
        },
        _viscousLimit: function(t, i) {
          return t - (t - i) * this._viscosity;
        },
        _onPreDragLimit: function() {
          if (!(!this._viscosity || !this._offsetLimit)) {
            var t = this._draggable._newPos.subtract(this._draggable._startPos), i = this._offsetLimit;
            t.x < i.min.x && (t.x = this._viscousLimit(t.x, i.min.x)), t.y < i.min.y && (t.y = this._viscousLimit(t.y, i.min.y)), t.x > i.max.x && (t.x = this._viscousLimit(t.x, i.max.x)), t.y > i.max.y && (t.y = this._viscousLimit(t.y, i.max.y)), this._draggable._newPos = this._draggable._startPos.add(t);
          }
        },
        _onPreDragWrap: function() {
          var t = this._worldWidth, i = Math.round(t / 2), n = this._initialWorldOffset, r = this._draggable._newPos.x, l = (r - i + n) % t + i - n, d = (r + i + n) % t - i - n, m = Math.abs(l + n) < Math.abs(d + n) ? l : d;
          this._draggable._absPos = this._draggable._newPos.clone(), this._draggable._newPos.x = m;
        },
        _onDragEnd: function(t) {
          var i = this._map, n = i.options, r = !n.inertia || t.noInertia || this._times.length < 2;
          if (i.fire("dragend", t), r)
            i.fire("moveend");
          else {
            this._prunePositions(+/* @__PURE__ */ new Date());
            var l = this._lastPos.subtract(this._positions[0]), d = (this._lastTime - this._times[0]) / 1e3, m = n.easeLinearity, v = l.multiplyBy(m / d), y = v.distanceTo([0, 0]), x = Math.min(n.inertiaMaxSpeed, y), E = v.multiplyBy(x / y), I = x / (n.inertiaDeceleration * m), F = E.multiplyBy(-I / 2).round();
            !F.x && !F.y ? i.fire("moveend") : (F = i._limitOffset(F, i.options.maxBounds), st(function() {
              i.panBy(F, {
                duration: I,
                easeLinearity: m,
                noMoveStart: !0,
                animate: !0
              });
            }));
          }
        }
      });
      U.addInitHook("addHandler", "dragging", Os), U.mergeOptions({
        // @option keyboard: Boolean = true
        // Makes the map focusable and allows users to navigate the map with keyboard
        // arrows and `+`/`-` keys.
        keyboard: !0,
        // @option keyboardPanDelta: Number = 80
        // Amount of pixels to pan when pressing an arrow key.
        keyboardPanDelta: 80
      });
      var Rs = wt.extend({
        keyCodes: {
          left: [37],
          right: [39],
          down: [40],
          up: [38],
          zoomIn: [187, 107, 61, 171],
          zoomOut: [189, 109, 54, 173]
        },
        initialize: function(t) {
          this._map = t, this._setPanDelta(t.options.keyboardPanDelta), this._setZoomDelta(t.options.zoomDelta);
        },
        addHooks: function() {
          var t = this._map._container;
          t.tabIndex <= 0 && (t.tabIndex = "0"), O(t, {
            focus: this._onFocus,
            blur: this._onBlur,
            mousedown: this._onMouseDown
          }, this), this._map.on({
            focus: this._addHooks,
            blur: this._removeHooks
          }, this);
        },
        removeHooks: function() {
          this._removeHooks(), H(this._map._container, {
            focus: this._onFocus,
            blur: this._onBlur,
            mousedown: this._onMouseDown
          }, this), this._map.off({
            focus: this._addHooks,
            blur: this._removeHooks
          }, this);
        },
        _onMouseDown: function() {
          if (!this._focused) {
            var t = document.body, i = document.documentElement, n = t.scrollTop || i.scrollTop, r = t.scrollLeft || i.scrollLeft;
            this._map._container.focus(), window.scrollTo(r, n);
          }
        },
        _onFocus: function() {
          this._focused = !0, this._map.fire("focus");
        },
        _onBlur: function() {
          this._focused = !1, this._map.fire("blur");
        },
        _setPanDelta: function(t) {
          var i = this._panKeys = {}, n = this.keyCodes, r, l;
          for (r = 0, l = n.left.length; r < l; r++)
            i[n.left[r]] = [-1 * t, 0];
          for (r = 0, l = n.right.length; r < l; r++)
            i[n.right[r]] = [t, 0];
          for (r = 0, l = n.down.length; r < l; r++)
            i[n.down[r]] = [0, t];
          for (r = 0, l = n.up.length; r < l; r++)
            i[n.up[r]] = [0, -1 * t];
        },
        _setZoomDelta: function(t) {
          var i = this._zoomKeys = {}, n = this.keyCodes, r, l;
          for (r = 0, l = n.zoomIn.length; r < l; r++)
            i[n.zoomIn[r]] = t;
          for (r = 0, l = n.zoomOut.length; r < l; r++)
            i[n.zoomOut[r]] = -t;
        },
        _addHooks: function() {
          O(document, "keydown", this._onKeyDown, this);
        },
        _removeHooks: function() {
          H(document, "keydown", this._onKeyDown, this);
        },
        _onKeyDown: function(t) {
          if (!(t.altKey || t.ctrlKey || t.metaKey)) {
            var i = t.keyCode, n = this._map, r;
            if (i in this._panKeys) {
              if (!n._panAnim || !n._panAnim._inProgress)
                if (r = this._panKeys[i], t.shiftKey && (r = M(r).multiplyBy(3)), n.options.maxBounds && (r = n._limitOffset(M(r), n.options.maxBounds)), n.options.worldCopyJump) {
                  var l = n.wrapLatLng(n.unproject(n.project(n.getCenter()).add(r)));
                  n.panTo(l);
                } else
                  n.panBy(r);
            } else if (i in this._zoomKeys)
              n.setZoom(n.getZoom() + (t.shiftKey ? 3 : 1) * this._zoomKeys[i]);
            else if (i === 27 && n._popup && n._popup.options.closeOnEscapeKey)
              n.closePopup();
            else
              return;
            Ht(t);
          }
        }
      });
      U.addInitHook("addHandler", "keyboard", Rs), U.mergeOptions({
        // @section Mouse wheel options
        // @option scrollWheelZoom: Boolean|String = true
        // Whether the map can be zoomed by using the mouse wheel. If passed `'center'`,
        // it will zoom to the center of the view regardless of where the mouse was.
        scrollWheelZoom: !0,
        // @option wheelDebounceTime: Number = 40
        // Limits the rate at which a wheel can fire (in milliseconds). By default
        // user can't zoom via wheel more often than once per 40 ms.
        wheelDebounceTime: 40,
        // @option wheelPxPerZoomLevel: Number = 60
        // How many scroll pixels (as reported by [L.DomEvent.getWheelDelta](#domevent-getwheeldelta))
        // mean a change of one full zoom level. Smaller values will make wheel-zooming
        // faster (and vice versa).
        wheelPxPerZoomLevel: 60
      });
      var Ns = wt.extend({
        addHooks: function() {
          O(this._map._container, "wheel", this._onWheelScroll, this), this._delta = 0;
        },
        removeHooks: function() {
          H(this._map._container, "wheel", this._onWheelScroll, this);
        },
        _onWheelScroll: function(t) {
          var i = ls(t), n = this._map.options.wheelDebounceTime;
          this._delta += i, this._lastMousePos = this._map.mouseEventToContainerPoint(t), this._startTime || (this._startTime = +/* @__PURE__ */ new Date());
          var r = Math.max(n - (+/* @__PURE__ */ new Date() - this._startTime), 0);
          clearTimeout(this._timer), this._timer = setTimeout(p(this._performZoom, this), r), Ht(t);
        },
        _performZoom: function() {
          var t = this._map, i = t.getZoom(), n = this._map.options.zoomSnap || 0;
          t._stop();
          var r = this._delta / (this._map.options.wheelPxPerZoomLevel * 4), l = 4 * Math.log(2 / (1 + Math.exp(-Math.abs(r)))) / Math.LN2, d = n ? Math.ceil(l / n) * n : l, m = t._limitZoom(i + (this._delta > 0 ? d : -d)) - i;
          this._delta = 0, this._startTime = null, m && (t.options.scrollWheelZoom === "center" ? t.setZoom(i + m) : t.setZoomAround(this._lastMousePos, i + m));
        }
      });
      U.addInitHook("addHandler", "scrollWheelZoom", Ns);
      var ro = 600;
      U.mergeOptions({
        // @section Touch interaction options
        // @option tapHold: Boolean
        // Enables simulation of `contextmenu` event, default is `true` for mobile Safari.
        tapHold: D.touchNative && D.safari && D.mobile,
        // @option tapTolerance: Number = 15
        // The max number of pixels a user can shift his finger during touch
        // for it to be considered a valid tap.
        tapTolerance: 15
      });
      var Bs = wt.extend({
        addHooks: function() {
          O(this._map._container, "touchstart", this._onDown, this);
        },
        removeHooks: function() {
          H(this._map._container, "touchstart", this._onDown, this);
        },
        _onDown: function(t) {
          if (clearTimeout(this._holdTimeout), t.touches.length === 1) {
            var i = t.touches[0];
            this._startPos = this._newPos = new z(i.clientX, i.clientY), this._holdTimeout = setTimeout(p(function() {
              this._cancel(), this._isTapValid() && (O(document, "touchend", it), O(document, "touchend touchcancel", this._cancelClickPrevent), this._simulateEvent("contextmenu", i));
            }, this), ro), O(document, "touchend touchcancel contextmenu", this._cancel, this), O(document, "touchmove", this._onMove, this);
          }
        },
        _cancelClickPrevent: function t() {
          H(document, "touchend", it), H(document, "touchend touchcancel", t);
        },
        _cancel: function() {
          clearTimeout(this._holdTimeout), H(document, "touchend touchcancel contextmenu", this._cancel, this), H(document, "touchmove", this._onMove, this);
        },
        _onMove: function(t) {
          var i = t.touches[0];
          this._newPos = new z(i.clientX, i.clientY);
        },
        _isTapValid: function() {
          return this._newPos.distanceTo(this._startPos) <= this._map.options.tapTolerance;
        },
        _simulateEvent: function(t, i) {
          var n = new MouseEvent(t, {
            bubbles: !0,
            cancelable: !0,
            view: window,
            // detail: 1,
            screenX: i.screenX,
            screenY: i.screenY,
            clientX: i.clientX,
            clientY: i.clientY
            // button: 2,
            // buttons: 2
          });
          n._simulated = !0, i.target.dispatchEvent(n);
        }
      });
      U.addInitHook("addHandler", "tapHold", Bs), U.mergeOptions({
        // @section Touch interaction options
        // @option touchZoom: Boolean|String = *
        // Whether the map can be zoomed by touch-dragging with two fingers. If
        // passed `'center'`, it will zoom to the center of the view regardless of
        // where the touch events (fingers) were. Enabled for touch-capable web
        // browsers.
        touchZoom: D.touch,
        // @option bounceAtZoomLimits: Boolean = true
        // Set it to false if you don't want the map to zoom beyond min/max zoom
        // and then bounce back when pinch-zooming.
        bounceAtZoomLimits: !0
      });
      var Fs = wt.extend({
        addHooks: function() {
          B(this._map._container, "leaflet-touch-zoom"), O(this._map._container, "touchstart", this._onTouchStart, this);
        },
        removeHooks: function() {
          K(this._map._container, "leaflet-touch-zoom"), H(this._map._container, "touchstart", this._onTouchStart, this);
        },
        _onTouchStart: function(t) {
          var i = this._map;
          if (!(!t.touches || t.touches.length !== 2 || i._animatingZoom || this._zooming)) {
            var n = i.mouseEventToContainerPoint(t.touches[0]), r = i.mouseEventToContainerPoint(t.touches[1]);
            this._centerPoint = i.getSize()._divideBy(2), this._startLatLng = i.containerPointToLatLng(this._centerPoint), i.options.touchZoom !== "center" && (this._pinchStartLatLng = i.containerPointToLatLng(n.add(r)._divideBy(2))), this._startDist = n.distanceTo(r), this._startZoom = i.getZoom(), this._moved = !1, this._zooming = !0, i._stop(), O(document, "touchmove", this._onTouchMove, this), O(document, "touchend touchcancel", this._onTouchEnd, this), it(t);
          }
        },
        _onTouchMove: function(t) {
          if (!(!t.touches || t.touches.length !== 2 || !this._zooming)) {
            var i = this._map, n = i.mouseEventToContainerPoint(t.touches[0]), r = i.mouseEventToContainerPoint(t.touches[1]), l = n.distanceTo(r) / this._startDist;
            if (this._zoom = i.getScaleZoom(l, this._startZoom), !i.options.bounceAtZoomLimits && (this._zoom < i.getMinZoom() && l < 1 || this._zoom > i.getMaxZoom() && l > 1) && (this._zoom = i._limitZoom(this._zoom)), i.options.touchZoom === "center") {
              if (this._center = this._startLatLng, l === 1)
                return;
            } else {
              var d = n._add(r)._divideBy(2)._subtract(this._centerPoint);
              if (l === 1 && d.x === 0 && d.y === 0)
                return;
              this._center = i.unproject(i.project(this._pinchStartLatLng, this._zoom).subtract(d), this._zoom);
            }
            this._moved || (i._moveStart(!0, !1), this._moved = !0), dt(this._animRequest);
            var m = p(i._move, i, this._center, this._zoom, { pinch: !0, round: !1 }, void 0);
            this._animRequest = st(m, this, !0), it(t);
          }
        },
        _onTouchEnd: function() {
          if (!this._moved || !this._zooming) {
            this._zooming = !1;
            return;
          }
          this._zooming = !1, dt(this._animRequest), H(document, "touchmove", this._onTouchMove, this), H(document, "touchend touchcancel", this._onTouchEnd, this), this._map.options.zoomAnimation ? this._map._animateZoom(this._center, this._map._limitZoom(this._zoom), !0, this._map.options.zoomSnap) : this._map._resetView(this._center, this._map._limitZoom(this._zoom));
        }
      });
      U.addInitHook("addHandler", "touchZoom", Fs), U.BoxZoom = Ms, U.DoubleClickZoom = zs, U.Drag = Os, U.Keyboard = Rs, U.ScrollWheelZoom = Ns, U.TapHold = Bs, U.TouchZoom = Fs, s.Bounds = G, s.Browser = D, s.CRS = Pt, s.Canvas = As, s.Circle = en, s.CircleMarker = Qe, s.Class = St, s.Control = mt, s.DivIcon = Ss, s.DivOverlay = $t, s.DomEvent = $a, s.DomUtil = xa, s.Draggable = Rt, s.Evented = ge, s.FeatureGroup = Dt, s.GeoJSON = It, s.GridLayer = Pe, s.Handler = wt, s.Icon = ne, s.ImageOverlay = si, s.LatLng = j, s.LatLngBounds = at, s.Layer = gt, s.LayerGroup = ie, s.LineUtil = Oa, s.Map = U, s.Marker = Xe, s.Mixin = Aa, s.Path = Nt, s.Point = z, s.PolyUtil = Ia, s.Polygon = se, s.Polyline = At, s.Popup = ri, s.PosAnimation = hs, s.Projection = Ra, s.Rectangle = Ls, s.Renderer = Ct, s.SVG = Ae, s.SVGOverlay = Es, s.TileLayer = ae, s.Tooltip = ai, s.Transformation = Si, s.Util = qr, s.VideoOverlay = Ts, s.bind = p, s.bounds = rt, s.canvas = Is, s.circle = ja, s.circleMarker = Wa, s.control = Te, s.divIcon = to, s.extend = o, s.featureGroup = Za, s.geoJSON = ks, s.geoJson = Va, s.gridLayer = eo, s.icon = Ua, s.imageOverlay = Ka, s.latLng = Z, s.latLngBounds = J, s.layerGroup = Fa, s.map = ka, s.marker = qa, s.point = M, s.polygon = Ga, s.polyline = Ha, s.popup = Xa, s.rectangle = so, s.setOptions = w, s.stamp = u, s.svg = Cs, s.svgOverlay = Ja, s.tileLayer = Ps, s.tooltip = Qa, s.transformation = ve, s.version = a, s.videoOverlay = Ya;
      var ao = window.L;
      s.noConflict = function() {
        return window.L = ao, this;
      }, window.L = s;
    }));
  })(Me, Me.exports)), Me.exports;
}
var vt = ql();
const Wl = '.leaflet-pane,.leaflet-tile,.leaflet-marker-icon,.leaflet-marker-shadow,.leaflet-tile-container,.leaflet-pane>svg,.leaflet-pane>canvas,.leaflet-zoom-box,.leaflet-image-layer,.leaflet-layer{position:absolute;left:0;top:0}.leaflet-container{overflow:hidden}.leaflet-tile,.leaflet-marker-icon,.leaflet-marker-shadow{-webkit-user-select:none;-moz-user-select:none;user-select:none;-webkit-user-drag:none}.leaflet-tile::selection{background:transparent}.leaflet-safari .leaflet-tile{image-rendering:-webkit-optimize-contrast}.leaflet-safari .leaflet-tile-container{width:1600px;height:1600px;-webkit-transform-origin:0 0}.leaflet-marker-icon,.leaflet-marker-shadow{display:block}.leaflet-container .leaflet-overlay-pane svg{max-width:none!important;max-height:none!important}.leaflet-container .leaflet-marker-pane img,.leaflet-container .leaflet-shadow-pane img,.leaflet-container .leaflet-tile-pane img,.leaflet-container img.leaflet-image-layer,.leaflet-container .leaflet-tile{max-width:none!important;max-height:none!important;width:auto;padding:0}.leaflet-container img.leaflet-tile{mix-blend-mode:plus-lighter}.leaflet-container.leaflet-touch-zoom{-ms-touch-action:pan-x pan-y;touch-action:pan-x pan-y}.leaflet-container.leaflet-touch-drag{-ms-touch-action:pinch-zoom;touch-action:none;touch-action:pinch-zoom}.leaflet-container.leaflet-touch-drag.leaflet-touch-zoom{-ms-touch-action:none;touch-action:none}.leaflet-container{-webkit-tap-highlight-color:transparent}.leaflet-container a{-webkit-tap-highlight-color:rgba(51,181,229,.4)}.leaflet-tile{filter:inherit;visibility:hidden}.leaflet-tile-loaded{visibility:inherit}.leaflet-zoom-box{width:0;height:0;-moz-box-sizing:border-box;box-sizing:border-box;z-index:800}.leaflet-overlay-pane svg{-moz-user-select:none}.leaflet-pane{z-index:400}.leaflet-tile-pane{z-index:200}.leaflet-overlay-pane{z-index:400}.leaflet-shadow-pane{z-index:500}.leaflet-marker-pane{z-index:600}.leaflet-tooltip-pane{z-index:650}.leaflet-popup-pane{z-index:700}.leaflet-map-pane canvas{z-index:100}.leaflet-map-pane svg{z-index:200}.leaflet-vml-shape{width:1px;height:1px}.lvml{behavior:url(#default#VML);display:inline-block;position:absolute}.leaflet-control{position:relative;z-index:800;pointer-events:visiblePainted;pointer-events:auto}.leaflet-top,.leaflet-bottom{position:absolute;z-index:1000;pointer-events:none}.leaflet-top{top:0}.leaflet-right{right:0}.leaflet-bottom{bottom:0}.leaflet-left{left:0}.leaflet-control{float:left;clear:both}.leaflet-right .leaflet-control{float:right}.leaflet-top .leaflet-control{margin-top:10px}.leaflet-bottom .leaflet-control{margin-bottom:10px}.leaflet-left .leaflet-control{margin-left:10px}.leaflet-right .leaflet-control{margin-right:10px}.leaflet-fade-anim .leaflet-popup{opacity:0;-webkit-transition:opacity .2s linear;-moz-transition:opacity .2s linear;transition:opacity .2s linear}.leaflet-fade-anim .leaflet-map-pane .leaflet-popup{opacity:1}.leaflet-zoom-animated{-webkit-transform-origin:0 0;-ms-transform-origin:0 0;transform-origin:0 0}svg.leaflet-zoom-animated{will-change:transform}.leaflet-zoom-anim .leaflet-zoom-animated{-webkit-transition:-webkit-transform .25s cubic-bezier(0,0,.25,1);-moz-transition:-moz-transform .25s cubic-bezier(0,0,.25,1);transition:transform .25s cubic-bezier(0,0,.25,1)}.leaflet-zoom-anim .leaflet-tile,.leaflet-pan-anim .leaflet-tile{-webkit-transition:none;-moz-transition:none;transition:none}.leaflet-zoom-anim .leaflet-zoom-hide{visibility:hidden}.leaflet-interactive{cursor:pointer}.leaflet-grab{cursor:-webkit-grab;cursor:-moz-grab;cursor:grab}.leaflet-crosshair,.leaflet-crosshair .leaflet-interactive{cursor:crosshair}.leaflet-popup-pane,.leaflet-control{cursor:auto}.leaflet-dragging .leaflet-grab,.leaflet-dragging .leaflet-grab .leaflet-interactive,.leaflet-dragging .leaflet-marker-draggable{cursor:move;cursor:-webkit-grabbing;cursor:-moz-grabbing;cursor:grabbing}.leaflet-marker-icon,.leaflet-marker-shadow,.leaflet-image-layer,.leaflet-pane>svg path,.leaflet-tile-container{pointer-events:none}.leaflet-marker-icon.leaflet-interactive,.leaflet-image-layer.leaflet-interactive,.leaflet-pane>svg path.leaflet-interactive,svg.leaflet-image-layer.leaflet-interactive path{pointer-events:visiblePainted;pointer-events:auto}.leaflet-container{background:#ddd;outline-offset:1px}.leaflet-container a{color:#0078a8}.leaflet-zoom-box{border:2px dotted #38f;background:#ffffff80}.leaflet-container{font-family:Helvetica Neue,Arial,Helvetica,sans-serif;font-size:12px;font-size:.75rem;line-height:1.5}.leaflet-bar{box-shadow:0 1px 5px #000000a6;border-radius:4px}.leaflet-bar a{background-color:#fff;border-bottom:1px solid #ccc;width:26px;height:26px;line-height:26px;display:block;text-align:center;text-decoration:none;color:#000}.leaflet-bar a,.leaflet-control-layers-toggle{background-position:50% 50%;background-repeat:no-repeat;display:block}.leaflet-bar a:hover,.leaflet-bar a:focus{background-color:#f4f4f4}.leaflet-bar a:first-child{border-top-left-radius:4px;border-top-right-radius:4px}.leaflet-bar a:last-child{border-bottom-left-radius:4px;border-bottom-right-radius:4px;border-bottom:none}.leaflet-bar a.leaflet-disabled{cursor:default;background-color:#f4f4f4;color:#bbb}.leaflet-touch .leaflet-bar a{width:30px;height:30px;line-height:30px}.leaflet-touch .leaflet-bar a:first-child{border-top-left-radius:2px;border-top-right-radius:2px}.leaflet-touch .leaflet-bar a:last-child{border-bottom-left-radius:2px;border-bottom-right-radius:2px}.leaflet-control-zoom-in,.leaflet-control-zoom-out{font:700 18px Lucida Console,Monaco,monospace;text-indent:1px}.leaflet-touch .leaflet-control-zoom-in,.leaflet-touch .leaflet-control-zoom-out{font-size:22px}.leaflet-control-layers{box-shadow:0 1px 5px #0006;background:#fff;border-radius:5px}.leaflet-control-layers-toggle{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAQAAAADQ4RFAAACf0lEQVR4AY1UM3gkARTePdvdoTxXKc+qTl3aU5U6b2Kbkz3Gtq3Zw6ziLGNPzrYx7946Tr6/ee/XeCQ4D3ykPtL5tHno4n0d/h3+xfuWHGLX81cn7r0iTNzjr7LrlxCqPtkbTQEHeqOrTy4Yyt3VCi/IOB0v7rVC7q45Q3Gr5K6jt+3Gl5nCoDD4MtO+j96Wu8atmhGqcNGHObuf8OM/x3AMx38+4Z2sPqzCxRFK2aF2e5Jol56XTLyggAMTL56XOMoS1W4pOyjUcGGQdZxU6qRh7B9Zp+PfpOFlqt0zyDZckPi1ttmIp03jX8gyJ8a/PG2yutpS/Vol7peZIbZcKBAEEheEIAgFbDkz5H6Zrkm2hVWGiXKiF4Ycw0RWKdtC16Q7qe3X4iOMxruonzegJzWaXFrU9utOSsLUmrc0YjeWYjCW4PDMADElpJSSQ0vQvA1Tm6/JlKnqFs1EGyZiFCqnRZTEJJJiKRYzVYzJck2Rm6P4iH+cmSY0YzimYa8l0EtTODFWhcMIMVqdsI2uiTvKmTisIDHJ3od5GILVhBCarCfVRmo4uTjkhrhzkiBV7SsaqS+TzrzM1qpGGUFt28pIySQHR6h7F6KSwGWm97ay+Z+ZqMcEjEWebE7wxCSQwpkhJqoZA5ivCdZDjJepuJ9IQjGGUmuXJdBFUygxVqVsxFsLMbDe8ZbDYVCGKxs+W080max1hFCarCfV+C1KATwcnvE9gRRuMP2prdbWGowm1KB1y+zwMMENkM755cJ2yPDtqhTI6ED1M/82yIDtC/4j4BijjeObflpO9I9MwXTCsSX8jWAFeHr05WoLTJ5G8IQVS/7vwR6ohirYM7f6HzYpogfS3R2OAAAAAElFTkSuQmCC);width:36px;height:36px}.leaflet-retina .leaflet-control-layers-toggle{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADQAAAA0CAQAAABvcdNgAAAEsklEQVR4AWL4TydIhpZK1kpWOlg0w3ZXP6D2soBtG42jeI6ZmQTHzAxiTbSJsYLjO9HhP+WOmcuhciVnmHVQcJnp7DFvScowZorad/+V/fVzMdMT2g9Cv9guXGv/7pYOrXh2U+RRR3dSd9JRx6bIFc/ekqHI29JC6pJ5ZEh1yWkhkbcFeSjxgx3L2m1cb1C7bceyxA+CNjT/Ifff+/kDk2u/w/33/IeCMOSaWZ4glosqT3DNnNZQ7Cs58/3Ce5HL78iZH/vKVIaYlqzfdLu8Vi7dnvUbEza5Idt36tquZFldl6N5Z/POLof0XLK61mZCmJSWjVF9tEjUluu74IUXvgttuVIHE7YxSkaYhJZam7yiM9Pv82JYfl9nptxZaxMJE4YSPty+vF0+Y2up9d3wwijfjZbabqm/3bZ9ecKHsiGmRflnn1MW4pjHf9oLufyn2z3y1D6n8g8TZhxyzipLNPnAUpsOiuWimg52psrTZYnOWYNDTMuWBWa0tJb4rgq1UvmutpaYEbZlwU3CLJm/ayYjHW5/h7xWLn9Hh1vepDkyf7dE7MtT5LR4e7yYpHrkhOUpEfssBLq2pPhAqoSWKUkk7EDqkmK6RrCEzqDjhNDWNE+XSMvkJRDWlZTmCW0l0PHQGRZY5t1L83kT0Y3l2SItk5JAWHl2dCOBm+fPu3fo5/3v61RMCO9Jx2EEYYhb0rmNQMX/vm7gqOEJLcXTGw3CAuRNeyaPWwjR8PRqKQ1PDA/dpv+on9Shox52WFnx0KY8onHayrJzm87i5h9xGw/tfkev0jGsQizqezUKjk12hBMKJ4kbCqGPVNXudyyrShovGw5CgxsRICxF6aRmSjlBnHRzg7Gx8fKqEubI2rahQYdR1YgDIRQO7JvQyD52hoIQx0mxa0ODtW2Iozn1le2iIRdzwWewedyZzewidueOGqlsn1MvcnQpuVwLGG3/IR1hIKxCjelIDZ8ldqWz25jWAsnldEnK0Zxro19TGVb2ffIZEsIO89EIEDvKMPrzmBOQcKQ+rroye6NgRRxqR4U8EAkz0CL6uSGOm6KQCdWjvjRiSP1BPalCRS5iQYiEIvxuBMJEWgzSoHADcVMuN7IuqqTeyUPq22qFimFtxDyBBJEwNyt6TM88blFHao/6tWWhuuOM4SAK4EI4QmFHA+SEyWlp4EQoJ13cYGzMu7yszEIBOm2rVmHUNqwAIQabISNMRstmdhNWcFLsSm+0tjJH1MdRxO5Nx0WDMhCtgD6OKgZeljJqJKc9po8juskR9XN0Y1lZ3mWjLR9JCO1jRDMd0fpYC2VnvjBSEFg7wBENc0R9HFlb0xvF1+TBEpF68d+DHR6IOWVv2BECtxo46hOFUBd/APU57WIoEwJhIi2CdpyZX0m93BZicktMj1AS9dClteUFAUNUIEygRZCtik5zSxI9MubTBH1GOiHsiLJ3OCoSZkILa9PxiN0EbvhsAo8tdAf9Seepd36lGWHmtNANTv5Jd0z4QYyeo/UEJqxKRpg5LZx6btLPsOaEmdMyxYdlc8LMaJnikDlhclqmPiQnTEpLUIZEwkRagjYkEibQErwhkTAKCLQEbUgkzJQWc/0PstHHcfEdQ+UAAAAASUVORK5CYII=);background-size:26px 26px}.leaflet-touch .leaflet-control-layers-toggle{width:44px;height:44px}.leaflet-control-layers .leaflet-control-layers-list,.leaflet-control-layers-expanded .leaflet-control-layers-toggle{display:none}.leaflet-control-layers-expanded .leaflet-control-layers-list{display:block;position:relative}.leaflet-control-layers-expanded{padding:6px 10px 6px 6px;color:#333;background:#fff}.leaflet-control-layers-scrollbar{overflow-y:scroll;overflow-x:hidden;padding-right:5px}.leaflet-control-layers-selector{margin-top:2px;position:relative;top:1px}.leaflet-control-layers label{display:block;font-size:13px;font-size:1.08333em}.leaflet-control-layers-separator{height:0;border-top:1px solid #ddd;margin:5px -10px 5px -6px}.leaflet-default-icon-path{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAApCAYAAADAk4LOAAAFgUlEQVR4Aa1XA5BjWRTN2oW17d3YaZtr2962HUzbDNpjszW24mRt28p47v7zq/bXZtrp/lWnXr337j3nPCe85NcypgSFdugCpW5YoDAMRaIMqRi6aKq5E3YqDQO3qAwjVWrD8Ncq/RBpykd8oZUb/kaJutow8r1aP9II0WmLKLIsJyv1w/kqw9Ch2MYdB++12Onxee/QMwvf4/Dk/Lfp/i4nxTXtOoQ4pW5Aj7wpici1A9erdAN2OH64x8OSP9j3Ft3b7aWkTg/Fm91siTra0f9on5sQr9INejH6CUUUpavjFNq1B+Oadhxmnfa8RfEmN8VNAsQhPqF55xHkMzz3jSmChWU6f7/XZKNH+9+hBLOHYozuKQPxyMPUKkrX/K0uWnfFaJGS1QPRtZsOPtr3NsW0uyh6NNCOkU3Yz+bXbT3I8G3xE5EXLXtCXbbqwCO9zPQYPRTZ5vIDXD7U+w7rFDEoUUf7ibHIR4y6bLVPXrz8JVZEql13trxwue/uDivd3fkWRbS6/IA2bID4uk0UpF1N8qLlbBlXs4Ee7HLTfV1j54APvODnSfOWBqtKVvjgLKzF5YdEk5ewRkGlK0i33Eofffc7HT56jD7/6U+qH3Cx7SBLNntH5YIPvODnyfIXZYRVDPqgHtLs5ABHD3YzLuespb7t79FY34DjMwrVrcTuwlT55YMPvOBnRrJ4VXTdNnYug5ucHLBjEpt30701A3Ts+HEa73u6dT3FNWwflY86eMHPk+Yu+i6pzUpRrW7SNDg5JHR4KapmM5Wv2E8Tfcb1HoqqHMHU+uWDD7zg54mz5/2BSnizi9T1Dg4QQXLToGNCkb6tb1NU+QAlGr1++eADrzhn/u8Q2YZhQVlZ5+CAOtqfbhmaUCS1ezNFVm2imDbPmPng5wmz+gwh+oHDce0eUtQ6OGDIyR0uUhUsoO3vfDmmgOezH0mZN59x7MBi++WDL1g/eEiU3avlidO671bkLfwbw5XV2P8Pzo0ydy4t2/0eu33xYSOMOD8hTf4CrBtGMSoXfPLchX+J0ruSePw3LZeK0juPJbYzrhkH0io7B3k164hiGvawhOKMLkrQLyVpZg8rHFW7E2uHOL888IBPlNZ1FPzstSJM694fWr6RwpvcJK60+0HCILTBzZLFNdtAzJaohze60T8qBzyh5ZuOg5e7uwQppofEmf2++DYvmySqGBuKaicF1blQjhuHdvCIMvp8whTTfZzI7RldpwtSzL+F1+wkdZ2TBOW2gIF88PBTzD/gpeREAMEbxnJcaJHNHrpzji0gQCS6hdkEeYt9DF/2qPcEC8RM28Hwmr3sdNyht00byAut2k3gufWNtgtOEOFGUwcXWNDbdNbpgBGxEvKkOQsxivJx33iow0Vw5S6SVTrpVq11ysA2Rp7gTfPfktc6zhtXBBC+adRLshf6sG2RfHPZ5EAc4sVZ83yCN00Fk/4kggu40ZTvIEm5g24qtU4KjBrx/BTTH8ifVASAG7gKrnWxJDcU7x8X6Ecczhm3o6YicvsLXWfh3Ch1W0k8x0nXF+0fFxgt4phz8QvypiwCCFKMqXCnqXExjq10beH+UUA7+nG6mdG/Pu0f3LgFcGrl2s0kNNjpmoJ9o4B29CMO8dMT4Q5ox8uitF6fqsrJOr8qnwNbRzv6hSnG5wP+64C7h9lp30hKNtKdWjtdkbuPA19nJ7Tz3zR/ibgARbhb4AlhavcBebmTHcFl2fvYEnW0ox9xMxKBS8btJ+KiEbq9zA4RthQXDhPa0T9TEe69gWupwc6uBUphquXgf+/FrIjweHQS4/pduMe5ERUMHUd9xv8ZR98CxkS4F2n3EUrUZ10EYNw7BWm9x1GiPssi3GgiGRDKWRYZfXlON+dfNbM+GgIwYdwAAAAASUVORK5CYII=)}.leaflet-container .leaflet-control-attribution{background:#fff;background:#fffc;margin:0}.leaflet-control-attribution,.leaflet-control-scale-line{padding:0 5px;color:#333;line-height:1.4}.leaflet-control-attribution a{text-decoration:none}.leaflet-control-attribution a:hover,.leaflet-control-attribution a:focus{text-decoration:underline}.leaflet-attribution-flag{display:inline!important;vertical-align:baseline!important;width:1em;height:.6669em}.leaflet-left .leaflet-control-scale{margin-left:5px}.leaflet-bottom .leaflet-control-scale{margin-bottom:5px}.leaflet-control-scale-line{border:2px solid #777;border-top:none;line-height:1.1;padding:2px 5px 1px;white-space:nowrap;-moz-box-sizing:border-box;box-sizing:border-box;background:#fffc;text-shadow:1px 1px #fff}.leaflet-control-scale-line:not(:first-child){border-top:2px solid #777;border-bottom:none;margin-top:-2px}.leaflet-control-scale-line:not(:first-child):not(:last-child){border-bottom:2px solid #777}.leaflet-touch .leaflet-control-attribution,.leaflet-touch .leaflet-control-layers,.leaflet-touch .leaflet-bar{box-shadow:none}.leaflet-touch .leaflet-control-layers,.leaflet-touch .leaflet-bar{border:2px solid rgba(0,0,0,.2);background-clip:padding-box}.leaflet-popup{position:absolute;text-align:center;margin-bottom:20px}.leaflet-popup-content-wrapper{padding:1px;text-align:left;border-radius:12px}.leaflet-popup-content{margin:13px 24px 13px 20px;line-height:1.3;font-size:13px;font-size:1.08333em;min-height:1px}.leaflet-popup-content p{margin:1.3em 0}.leaflet-popup-tip-container{width:40px;height:20px;position:absolute;left:50%;margin-top:-1px;margin-left:-20px;overflow:hidden;pointer-events:none}.leaflet-popup-tip{width:17px;height:17px;padding:1px;margin:-10px auto 0;pointer-events:auto;-webkit-transform:rotate(45deg);-moz-transform:rotate(45deg);-ms-transform:rotate(45deg);transform:rotate(45deg)}.leaflet-popup-content-wrapper,.leaflet-popup-tip{background:#fff;color:#333;box-shadow:0 3px 14px #0006}.leaflet-container a.leaflet-popup-close-button{position:absolute;top:0;right:0;border:none;text-align:center;width:24px;height:24px;font:16px/24px Tahoma,Verdana,sans-serif;color:#757575;text-decoration:none;background:transparent}.leaflet-container a.leaflet-popup-close-button:hover,.leaflet-container a.leaflet-popup-close-button:focus{color:#585858}.leaflet-popup-scrolled{overflow:auto}.leaflet-oldie .leaflet-popup-content-wrapper{-ms-zoom:1}.leaflet-oldie .leaflet-popup-tip{width:24px;margin:0 auto;-ms-filter:"progid:DXImageTransform.Microsoft.Matrix(M11=0.70710678, M12=0.70710678, M21=-0.70710678, M22=0.70710678)";filter:progid:DXImageTransform.Microsoft.Matrix(M11=.70710678,M12=.70710678,M21=-.70710678,M22=.70710678)}.leaflet-oldie .leaflet-control-zoom,.leaflet-oldie .leaflet-control-layers,.leaflet-oldie .leaflet-popup-content-wrapper,.leaflet-oldie .leaflet-popup-tip{border:1px solid #999}.leaflet-div-icon{background:#fff;border:1px solid #666}.leaflet-tooltip{position:absolute;padding:6px;background-color:#fff;border:1px solid #fff;border-radius:3px;color:#222;white-space:nowrap;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;pointer-events:none;box-shadow:0 1px 3px #0006}.leaflet-tooltip.leaflet-interactive{cursor:pointer;pointer-events:auto}.leaflet-tooltip-top:before,.leaflet-tooltip-bottom:before,.leaflet-tooltip-left:before,.leaflet-tooltip-right:before{position:absolute;pointer-events:none;border:6px solid transparent;background:transparent;content:""}.leaflet-tooltip-bottom{margin-top:6px}.leaflet-tooltip-top{margin-top:-6px}.leaflet-tooltip-bottom:before,.leaflet-tooltip-top:before{left:50%;margin-left:-6px}.leaflet-tooltip-top:before{bottom:0;margin-bottom:-12px;border-top-color:#fff}.leaflet-tooltip-bottom:before{top:0;margin-top:-12px;margin-left:-6px;border-bottom-color:#fff}.leaflet-tooltip-left{margin-left:-6px}.leaflet-tooltip-right{margin-left:6px}.leaflet-tooltip-left:before,.leaflet-tooltip-right:before{top:50%;margin-top:-6px}.leaflet-tooltip-left:before{right:0;margin-right:-12px;border-left-color:#fff}.leaflet-tooltip-right:before{left:0;margin-left:-12px;border-right-color:#fff}@media print{.leaflet-control{-webkit-print-color-adjust:exact;print-color-adjust:exact}}';
function jl(h) {
  return [...h].sort((e, s) => {
    const a = e.started_at ? Date.parse(e.started_at) : Number.POSITIVE_INFINITY, o = s.started_at ? Date.parse(s.started_at) : Number.POSITIVE_INFINITY;
    return a !== o ? a - o : e.id.localeCompare(s.id);
  });
}
const _r = ["#1976d2", "#d32f2f", "#388e3c", "#7b1fa2", "#f57c00", "#00796b"], Hl = Wl.replace(/\s+/g, " ").trim();
function pi(h, e) {
  return typeof h == "number" && typeof e == "number" && Number.isFinite(h) && Number.isFinite(e) && h >= -90 && h <= 90 && e >= -180 && e <= 180;
}
function vn(h) {
  return pi(h?.latitude, h?.longitude);
}
class Br extends Ut {
  trips = [];
  selectedTripId = "";
  drives = [];
  places = [];
  selectedDriveIds = [];
  driveSelectionInitialized = !1;
  data;
  map;
  layers = [];
  loading = !1;
  error = "";
  tileError = !1;
  tileLayer;
  renderQueued = !1;
  mapConfig;
  vehicleName = "";
  driveSectionsOpen = !1;
  fitMapPending = !0;
  showPlaces = !0;
  addPlaceMode = !1;
  draftPoint;
  draftName = "";
  draftType = "other";
  draftArrived = "";
  draftDescription = "";
  draftSaving = !1;
  onActiveTripChanged = (e) => {
    const s = e.detail;
    s?.vehicleId !== this.vehicleId || s.tripId === this.selectedTripId || (this.selectedTripId = s.tripId, this.selectedDriveIds = [], this.driveSelectionInitialized = !1, this.refresh(!0));
  };
  connectedCallback() {
    super.connectedCallback(), window.addEventListener(Tt, this.onActiveTripChanged), this.driveSectionsOpen = typeof window < "u" && window.matchMedia("(min-width: 700px)").matches, this.refresh(!0);
  }
  disconnectedCallback() {
    this.map?.remove(), this.map = void 0, this.tileLayer = void 0, window.removeEventListener(Tt, this.onActiveTripChanged), super.disconnectedCallback();
  }
  onHassConnectionChanged() {
    this.refresh(!0);
  }
  onConfigChanged() {
    this.tileLayer?.remove(), this.tileLayer = void 0, this.tileError = !1, this.fitMapPending = !0, this.refresh(!0);
  }
  async refresh(e = !1) {
    if (!(!this.hass || !this.vehicleId)) {
      this.fitMapPending ||= e, this.loading = !0, this.error = "", this.requestUpdate();
      try {
        const s = await xi(this.hass);
        this.vehicleName = s.find((u) => u.vehicle_id === this.vehicleId)?.name ?? "";
        const a = this.config.trip_id ?? "", o = await zt(this.hass, this.vehicleId, void 0, !a);
        this.mapConfig = o.map_config, this.trips = o.trips;
        const c = wi(this.vehicleId);
        a && this.trips.some((u) => u.id === a) ? this.selectedTripId = a : c && this.trips.some((u) => u.id === c) && (this.selectedTripId = c), (!this.selectedTripId || !this.trips.some((u) => u.id === this.selectedTripId)) && (this.selectedTripId = this.trips.find((u) => u.status === "active")?.id ?? this.trips[0]?.id ?? ""), this.selectedTripId && !a && Zt({ vehicleId: this.vehicleId, tripId: this.selectedTripId, source: "map" });
        const p = this.selectedTripId ? await zt(this.hass, this.vehicleId, this.selectedTripId, !a) : o;
        this.mapConfig = p.map_config ?? this.mapConfig, this.drives = jl(p.drives), this.places = p.stops ?? [];
        const g = new Set(this.drives.map((u) => u.id));
        this.selectedDriveIds = this.selectedDriveIds.filter((u) => g.has(u)), this.driveSelectionInitialized || (this.selectedDriveIds = this.drives.map((u) => u.id), this.driveSelectionInitialized = !0), this.data = await al(this.hass, this.vehicleId, this.selectedTripId || void 0, this.selectedDriveIds);
      } catch {
        this.error = k(this.hass).loadError, this.data = void 0;
      } finally {
        this.loading = !1, this.requestUpdate(), this.queueMapRender();
      }
    }
  }
  queueMapRender() {
    this.renderQueued || (this.renderQueued = !0, this.updateComplete.then(() => {
      this.renderQueued = !1, this.renderMap();
    }));
  }
  renderMap() {
    const e = this.shadowRoot?.querySelector(".map");
    if (!e) return;
    this.map || (this.map = vt.map(e, { zoomControl: !0, attributionControl: !0 }), this.map.setView([51, 10], 5)), this.map.off("click", this.onMapClick), this.addPlaceMode && this.map.on("click", this.onMapClick);
    const s = this.config, a = s.tile_url ?? this.mapConfig?.tile_url ?? void 0, o = s.tile_attribution ?? this.mapConfig?.tile_attribution ?? void 0;
    if (a && !this.tileError && !this.tileLayer) {
      const g = o || (a.includes("openstreetmap.org") ? "© OpenStreetMap contributors" : "");
      this.tileLayer = vt.tileLayer(a, { maxZoom: 19, attribution: g }).on("tileerror", () => {
        this.tileError = !0, this.tileLayer?.remove(), this.tileLayer = void 0, this.requestUpdate();
      }).addTo(this.map);
    }
    for (const g of this.layers) g.remove();
    this.layers = [];
    const c = vt.latLngBounds([]), p = k(this.hass);
    for (const [g, u] of (this.data?.segments ?? []).entries()) {
      const _ = [];
      let T = [];
      for (const P of u.points)
        vn(P) ? T.push(P) : T.length && (_.push(T), T = []);
      if (T.length && _.push(T), !_.length) continue;
      const b = this.drives.findIndex((P) => P.id === u.drive_id), S = this.driveColor(b >= 0 ? b : g);
      for (const P of _) {
        const A = P.map((N) => vt.latLng(N.latitude, N.longitude));
        A.length > 1 && this.layers.push(vt.polyline(A, { color: S, weight: 4, opacity: 0.85 }).addTo(this.map)), A.forEach((N) => c.extend(N));
        const w = vt.circleMarker(A[0], { radius: 6, color: S, fillOpacity: 1 }).bindTooltip(p.mapStart).bindPopup(this.endpointPopup(p.mapStart, P[0])).addTo(this.map), $ = vt.circleMarker(A[A.length - 1], { radius: 6, color: "#111", fillColor: S, fillOpacity: 1 }).bindTooltip(p.mapEnd).bindPopup(this.endpointPopup(p.mapEnd, P[P.length - 1])).addTo(this.map);
        this.layers.push(w, $);
      }
      for (const P of u.gaps) {
        const A = _.find((N) => N.length);
        if (!A) continue;
        const w = vt.latLng(A[Math.max(0, Math.floor(A.length / 2))].latitude, A[Math.max(0, Math.floor(A.length / 2))].longitude), $ = vt.circleMarker(w, { radius: 8, color: "#f57c00", fillOpacity: 0.9 }).bindTooltip(`${p.mapGap}: ${P.seconds}s`).addTo(this.map);
        this.layers.push($);
      }
    }
    for (const g of this.places) {
      if (!this.showPlaces || g.confirmed === !1 || !pi(g.latitude, g.longitude)) continue;
      const u = g.latitude, _ = g.longitude, T = ["campsite", "rv_site", "wild_camp", "overnight"].includes(g.place_kind || g.place_type || g.stop_type), b = vt.circleMarker([u, _], { radius: T ? 9 : 7, color: T ? "#7b1fa2" : "#455a64", fillColor: T ? "#ce93d8" : "#90a4ae", fillOpacity: 0.95, weight: 2 }), S = g.rating_overall ? ` · ${g.rating_overall}/5` : "", P = document.createElement("div"), A = document.createElement("strong");
      A.textContent = g.name || "Ort", P.append(A, document.createElement("br")), P.append(document.createTextNode(`${g.place_type || g.stop_type}${S}`), document.createElement("br")), P.append(document.createTextNode(g.description || "")), b.bindPopup(P), b.addTo(this.map), this.layers.push(b), c.extend([u, _]);
    }
    if (this.draftPoint && pi(this.draftPoint.latitude, this.draftPoint.longitude)) {
      const g = this.draftPoint.latitude, u = this.draftPoint.longitude, _ = vt.circleMarker([g, u], { radius: 10, color: "#f57c00", fillColor: "#ffcc80", fillOpacity: 0.9, weight: 3 }).bindTooltip(p.mapAddPlace ?? "Ort hinzufügen").addTo(this.map);
      this.layers.push(_), c.extend([g, u]);
    }
    if (this.fitMapPending && c.isValid()) {
      const g = this.map;
      setTimeout(() => {
        !this.map || this.map !== g || !c.isValid() || (this.map.invalidateSize({ pan: !1 }), this.fitMapPending && (this.map.fitBounds(c.pad(0.08), { animate: !1, maxZoom: 15 }), this.fitMapPending = !1));
      }, 0);
    } else
      setTimeout(() => this.map?.invalidateSize({ pan: !1 }), 0);
  }
  onMapClick = (e) => {
    if (!this.addPlaceMode) return;
    const s = this.nearestRoutePoint(e.latlng.lat, e.latlng.lng);
    this.draftPoint = { latitude: e.latlng.lat, longitude: e.latlng.lng, recorded_at: s?.recorded_at }, !this.draftArrived && s?.recorded_at && (this.draftArrived = this.localDateTime(s.recorded_at)), this.requestUpdate(), this.queueMapRender();
  };
  endpointPopup(e, s) {
    const a = document.createElement("div");
    a.append(document.createTextNode(`${e}: ${W(s.recorded_at, this.hass)}`), document.createElement("br"));
    const o = document.createElement("button");
    return o.type = "button", o.textContent = k(this.hass).mapAddPlace ?? "Ort hinzufügen", o.addEventListener("click", () => this.startMapPlace(s.latitude, s.longitude, s.recorded_at)), a.append(o), a;
  }
  startMapPlace(e, s, a) {
    this.addPlaceMode = !0, this.draftPoint = { latitude: e, longitude: s, recorded_at: a }, !this.draftArrived && a && (this.draftArrived = this.localDateTime(a)), this.requestUpdate(), this.queueMapRender();
  }
  nearestRoutePoint(e, s) {
    return (this.data?.segments ?? []).flatMap((o) => o.points).filter(vn).reduce((o, c) => {
      if (!o) return c;
      const p = (c.latitude - e) ** 2 + (c.longitude - s) ** 2, g = (o.latitude - e) ** 2 + (o.longitude - s) ** 2;
      return p < g ? c : o;
    }, void 0);
  }
  localDateTime(e) {
    const s = new Date(e), a = (o) => String(o).padStart(2, "0");
    return `${s.getFullYear()}-${a(s.getMonth() + 1)}-${a(s.getDate())}T${a(s.getHours())}:${a(s.getMinutes())}`;
  }
  toggleAddPlace() {
    this.addPlaceMode = !this.addPlaceMode, this.addPlaceMode || (this.draftPoint = void 0, this.draftName = "", this.draftArrived = "", this.draftDescription = ""), this.requestUpdate(), this.queueMapRender();
  }
  async saveDraftPlace() {
    if (!(!this.hass || !this.selectedTripId || !this.draftPoint || !this.draftName.trim() || !this.draftArrived || this.draftSaving)) {
      this.draftSaving = !0;
      try {
        await Or(this.hass, this.vehicleId, this.selectedTripId, {
          name: this.draftName.trim(),
          place_type: this.draftType,
          category: this.draftType,
          occurred_at: new Date(this.draftArrived).toISOString(),
          arrived_at: new Date(this.draftArrived).toISOString(),
          latitude: this.draftPoint.latitude,
          longitude: this.draftPoint.longitude,
          description: this.draftDescription
        }), this.toggleAddPlace(), await this.refresh(!0);
      } catch {
        this.error = k(this.hass).placeSaveError ?? k(this.hass).loadError;
      } finally {
        this.draftSaving = !1, this.requestUpdate();
      }
    }
  }
  driveColor(e) {
    return _r[e % _r.length];
  }
  selectedTrip() {
    return this.trips.find((e) => e.id === this.selectedTripId);
  }
  selectedDrives() {
    return this.drives.filter((e) => this.selectedDriveIds.includes(e.id));
  }
  async selectTrip(e) {
    this.selectedTripId = e.currentTarget.value, Zt({ vehicleId: this.vehicleId, tripId: this.selectedTripId, source: "map" }), this.selectedDriveIds = [], this.driveSelectionInitialized = !1, await this.refresh(!0);
  }
  async toggleDrive(e) {
    const s = e.currentTarget;
    this.selectedDriveIds = s.checked ? [.../* @__PURE__ */ new Set([...this.selectedDriveIds, s.value])] : this.selectedDriveIds.filter((a) => a !== s.value), await this.refresh(!0);
  }
  async selectAllDrives() {
    this.selectedDriveIds = this.drives.map((e) => e.id), await this.refresh(!0);
  }
  async selectNoDrives() {
    this.selectedDriveIds = [], await this.refresh(!0);
  }
  onDriveSectionsToggle(e) {
    this.driveSectionsOpen = e.currentTarget.open;
  }
  driveRow(e, s) {
    const a = k(this.hass), o = e.source === "manual" ? a.sourceManual : e.source === "gpx" ? a.sourceGpx ?? a.sourceGps : a.sourceGps;
    return f`<label class="drive-row" style=${`--drive-color:${this.driveColor(s)}`}>
      <input type="checkbox" value=${e.id} .checked=${this.selectedDriveIds.includes(e.id)} @change=${(c) => {
      this.toggleDrive(c);
    }}>
      <span class="drive-info"><strong>${de(e.started_at, this.hass)} · ${_i(e.started_at, this.hass)} → ${e.ended_at ? `${de(e.ended_at, this.hass)} · ${_i(e.ended_at, this.hass)}` : "–"}</strong><span>${Lt(e.distance_m / 1e3, 1, this.hass)} km · ${e.duration_seconds ? kt(e.duration_seconds, this.hass) : "–"} · ${o}</span></span>
    </label>`;
  }
  renderPlaceCapture(e, s) {
    return s ? this.addPlaceMode ? this.draftPoint ? f`<section class="map-place-capture"><button type="button" @click=${() => this.toggleAddPlace()}>${e.mapCancelPlace ?? "Ortserfassung abbrechen"}</button><p class="muted">${e.mapPlaceHint}</p><form class="form-grid" @submit=${(a) => {
      a.preventDefault(), this.saveDraftPlace();
    }}><input aria-label=${e.placeName ?? "Name"} placeholder=${e.placeName ?? "Name"} .value=${this.draftName} @input=${(a) => this.draftName = a.currentTarget.value} required><select aria-label=${e.placeCategory ?? "Kategorie"} .value=${this.draftType} @change=${(a) => this.draftType = a.currentTarget.value}><option value="other">${e.placeOther ?? "Sonstiger Ort"}</option><option value="fuel_stop">${e.placeFuel ?? "Tankpause"}</option><option value="restaurant">${e.placeRestaurant ?? "Restaurant"}</option><option value="attraction">${e.placeAttraction ?? "Sehenswürdigkeit"}</option><option value="ferry">${e.placeFerry ?? "Fähre"}</option><option value="campsite">${e.placeCampsite ?? "Campingplatz"}</option><option value="rv_site">${e.placeRvSite ?? "Wohnmobilstellplatz"}</option><option value="wild_camp">${e.placeWildCamp ?? "Freistehplatz"}</option></select><label>${e.placeArrived ?? "Ankunft"}<input type="datetime-local" .value=${this.draftArrived} @input=${(a) => this.draftArrived = a.currentTarget.value} required></label><textarea aria-label=${e.placeDescription ?? "Beschreibung"} placeholder=${e.placeDescription ?? "Beschreibung"} .value=${this.draftDescription} @input=${(a) => this.draftDescription = a.currentTarget.value}></textarea><button type="submit" ?disabled=${this.draftSaving}>${this.draftSaving ? e.saving : e.save}</button></form></section>` : f`<section class="map-place-capture"><button type="button" @click=${() => this.toggleAddPlace()}>${e.mapCancelPlace ?? "Ortserfassung abbrechen"}</button><p class="muted">${e.mapPlaceHint}</p></section>` : f`<section class="map-place-capture"><button type="button" @click=${() => this.toggleAddPlace()}>${e.mapAddPlace ?? "Ort hinzufügen"}</button></section>` : "";
  }
  render() {
    const e = k(this.hass), s = this.config, a = this.selectedTrip(), o = this.selectedDrives(), c = o.reduce((_, T) => _ + T.distance_m, 0) / 1e3, p = s.tile_attribution ?? this.mapConfig?.tile_attribution ?? void 0, g = (this.data?.segments ?? []).some((_) => _.points.some(vn)), u = this.showPlaces && this.places.some((_) => _.confirmed !== !1 && pi(_.latitude, _.longitude));
    return f`<ha-card>
      <header class="map-header">
        <div><h2>${e.mapTitle}</h2><p class="vehicle-context">${this.vehicleName || e.mapVehicle}</p></div>
        ${this.trips.length && !s.trip_id ? f`<label class="trip-picker"><span>${e.mapTrip}</span><select @change=${(_) => {
      this.selectTrip(_);
    }} .value=${this.selectedTripId}>${this.trips.map((_) => f`<option value=${_.id}>${_.title}</option>`)}</select></label>` : ""}
      </header>
      ${a ? f`<div class="metrics" aria-label=${e.mapTrip}>
        <div class="metric"><span>${e.mapTotalDistance}</span><strong>${Lt(c, 1, this.hass)} km</strong></div>
        <div class="metric"><span>${e.mapSelectedDrives}</span><strong>${o.length} / ${this.drives.length}</strong></div>
        <div class="metric"><span>${e.mapTripPeriod}</span><strong>${Go(a, this.hass) || "–"}</strong></div>
      </div>` : ""}
      ${this.drives.length ? f`<details class="drive-details" .open=${this.driveSectionsOpen} @toggle=${(_) => this.onDriveSectionsToggle(_)}>
        <summary><span>${e.mapDriveSegments}</span><span class="summary-count">${o.length} / ${this.drives.length}</span></summary>
        <div class="drive-actions"><button class="secondary" type="button" @click=${() => {
      this.selectAllDrives();
    }}>${e.mapSelectAll}</button><button class="secondary" type="button" @click=${() => {
      this.selectNoDrives();
    }}>${e.mapSelectNone}</button></div>
        <div class="drive-list">${this.drives.map((_, T) => this.driveRow(_, T))}</div>
      </details>` : ""}
      <label class="place-filter"><input type="checkbox" .checked=${this.showPlaces} @change=${(_) => {
      this.showPlaces = _.currentTarget.checked, this.queueMapRender(), this.requestUpdate();
    }}> ${e.mapPlaces ?? "Orte anzeigen"}</label>
      ${this.renderPlaceCapture(e, a)}
      ${this.error ? f`<p class="error" role="alert">${this.error}</p>` : ""}
      ${this.tileError ? f`<p class="error" role="alert">${k(this.hass).mapTilesUnavailable ?? (this.hass?.locale?.language?.toLowerCase().startsWith("de") ? "Die Hintergrundkarte konnte nicht geladen werden. Die GPS-Route bleibt sichtbar." : "The background map could not be loaded. The GPS route remains visible.")}</p>` : !s.tile_url && !this.mapConfig?.tile_url ? f`<p class="muted" role="status">${k(this.hass).mapTilesNotConfigured ?? (this.hass?.locale?.language?.toLowerCase().startsWith("de") ? "Keine Hintergrundkarte konfiguriert. Die GPS-Route bleibt sichtbar." : "No background map is configured. The GPS route remains visible.")}</p>` : ""}
      ${this.data?.truncated ? f`<p class="muted">${e.mapTruncated}: ${this.data.returned_points} / ${this.data.total_points}</p>` : ""}
      ${!this.loading && !g ? f`<p class="muted" role="status">${u ? e.mapNoRouteWithPlaces ?? "No valid GPS route is available; saved places are shown." : e.mapNoValidPoints ?? "No valid GPS points are available for this trip."}</p>` : ""}
      <div class="map" role="img" aria-label=${e.mapRouteImageAlt}></div>
      ${p ? f`<p class="attribution">${p}</p>` : ""}
      ${this.loading ? f`<p class="muted">${e.loading}</p>` : ""}
    </ha-card>`;
  }
}
Br.styles = [Ut.styles, xr(Hl), ht`
  :host { min-width: 0; }
  ha-card { overflow: hidden; }
  .map-header { display: flex; align-items: end; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
  h2 { margin: 0 0 3px; font-size: 1.25rem; }
  .vehicle-context { margin: 0; color: var(--secondary-text-color); font-size: .86rem; }
  .trip-picker { display: grid; gap: 3px; min-width: min(260px, 50%); font-size: .78rem; color: var(--secondary-text-color); }
  select { min-height: 38px; max-width: 100%; border: 1px solid var(--divider-color); border-radius: 8px; padding: 7px 9px; background: var(--card-background-color); color: var(--primary-text-color); font: inherit; }
  .metrics { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; margin-bottom: 10px; }
  .metric { min-width: 0; padding: 8px 9px; border-radius: 9px; background: var(--secondary-background-color); }
  .metric span, .metric strong { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .metric span { color: var(--secondary-text-color); font-size: .72rem; }
  .metric strong { margin-top: 3px; font-size: .95rem; }
  .drive-details { margin: 0 0 10px; border-block: 1px solid var(--divider-color); }
  summary { display: flex; justify-content: space-between; gap: 8px; cursor: pointer; padding: 10px 2px; font-weight: 600; list-style-position: inside; }
  .summary-count { color: var(--secondary-text-color); font-size: .85rem; font-weight: 400; }
  .drive-actions { display: flex; gap: 7px; flex-wrap: wrap; padding: 0 0 8px 20px; }
  .drive-actions button { min-height: 34px; padding: 6px 10px; font-size: .82rem; }
  .drive-list { display: grid; gap: 5px; padding: 0 0 8px 20px; }
  .drive-row { display: flex; align-items: center; gap: 8px; min-height: 38px; padding: 5px 7px; border-inline-start: 4px solid var(--drive-color); border-radius: 4px; background: var(--secondary-background-color); cursor: pointer; }
  .drive-row input { flex: 0 0 auto; min-height: 20px; width: 20px; accent-color: var(--drive-color); }
  .drive-info { display: grid; gap: 2px; min-width: 0; font-size: .83rem; }
  .drive-info span { color: var(--secondary-text-color); font-size: .76rem; }
  .map { height: clamp(300px, 58vh, 620px); min-height: 280px; border-radius: 9px; overflow: hidden; background: var(--secondary-background-color); }
  .map-place-capture { display: grid; gap: 8px; margin: 10px 0; padding: 10px; border: 1px solid var(--divider-color); border-radius: 8px; }
  .map-place-capture .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr)); gap: 8px; }
  .map-place-capture input, .map-place-capture select, .map-place-capture textarea { box-sizing: border-box; min-width: 0; width: 100%; }
  .map-place-capture textarea { min-height: 4rem; }
  .attribution { margin: 6px 0 0; color: var(--secondary-text-color); font-size: .72rem; }
  button:focus-visible, input:focus-visible, select:focus-visible, summary:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
  @media (max-width: 600px) {
    .map-header { align-items: stretch; flex-direction: column; }
    .trip-picker { min-width: 0; }
    .metrics { gap: 5px; }
    .metric { padding: 7px; }
    .metric strong { font-size: .85rem; }
    .map { height: clamp(300px, 62vh, 560px); }
  }
`];
Ue("camper-travel-journal-map-card", Br);
const Fr = [
  "overview",
  "drives",
  "stays",
  "expenses",
  "map",
  "gpx",
  "pdf",
  "tankbook"
], Gl = [
  "overview",
  "drives",
  "stays",
  "expenses",
  "map",
  "gpx",
  "pdf"
];
function wn(h) {
  return Array.isArray(h) ? [...new Set(h.filter(
    (e) => typeof e == "string" && Fr.includes(e)
  ))] : [];
}
function pe(h, e) {
  const s = wn(h), a = wn(e), o = s.length ? s : a;
  return [...o, ...Fr.filter((c) => !o.includes(c))];
}
function fi(h) {
  return Array.isArray(h) ? wn(h) : [...Gl];
}
function Re(h, e) {
  const s = new Set(fi(h));
  return pe(e, h).filter((a) => s.has(a));
}
function Vl(h, e, s, a) {
  const o = pe(h, s), c = pe(e, a);
  return o.length === c.length && o.every((p, g) => p === c[g]);
}
function Kl(h, e, s, a) {
  const o = Re(h, s), c = Re(e, a);
  return o.length === c.length && o.every((p, g) => p === c[g]);
}
const Zr = ["workshop", "maintenance", "supply", "other"], Yl = ["all", "unassigned", "trip", "classified", ...Zr], Jl = ["fuel_stop", "disposal_stop", "overnight", "destination", "break_stop", "place", "dismiss"];
class Xl extends Ft {
  static properties = {
    hass: {},
    vehicleId: {},
    vehicles: {},
    trip: {},
    mode: {},
    revision: {}
  };
  filterVehicle = "";
  kind = "unassigned";
  startDate = "";
  endDate = "";
  descending = !0;
  offset = 0;
  stayOffset = 0;
  request = 0;
  loading = !1;
  saving = !1;
  loadError = !1;
  error = "";
  history;
  proposals;
  targetTrips = [];
  targetVehicle = "";
  selected = /* @__PURE__ */ new Map();
  reviewing = !1;
  reviewedStay;
  editor;
  editingOperation;
  subscription = 0;
  unsubscribe;
  constructor() {
    super(), this.vehicleId = "", this.vehicles = [], this.mode = "history", this.revision = 0;
  }
  get currentVehicle() {
    return this.mode === "history" ? this.filterVehicle || this.vehicleId : this.vehicleId;
  }
  get copy() {
    return Dn(this.hass);
  }
  get zone() {
    return this.history?.time_zone || this.proposals?.time_zone || "UTC";
  }
  get shownDrives() {
    return this.mode === "history" ? this.history?.drives ?? [] : this.proposals?.drives ?? [];
  }
  disconnectedCallback() {
    this.request++, this.subscription++, this.unsubscribe?.(), this.unsubscribe = void 0, super.disconnectedCallback();
  }
  connectedCallback() {
    super.connectedCallback(), this.requestUpdate("vehicleId");
  }
  updated(e) {
    const s = e.get("hass"), a = e.has("hass") && s?.connection !== this.hass?.connection, o = e.get("trip"), c = e.has("trip") && (o?.id !== this.trip?.id || o?.status !== this.trip?.status || o?.start_date !== this.trip?.start_date || o?.end_date !== this.trip?.end_date || o?.started_at !== this.trip?.started_at || o?.ended_at !== this.trip?.ended_at);
    (e.has("vehicleId") || e.has("mode") || o && c) && (this.clearSelection(), this.offset = this.stayOffset = 0), (e.has("vehicleId") || e.has("mode") || a) && this.subscribe(), (e.has("vehicleId") || e.has("mode") || e.has("revision") || a || c) && this.refresh();
  }
  subscribe() {
    const e = ++this.subscription;
    this.unsubscribe?.(), this.unsubscribe = void 0, !(!this.hass || !this.currentVehicle) && Lr(this.hass, this.currentVehicle, () => {
      this.refresh();
    })?.then((s) => {
      e !== this.subscription || !this.isConnected ? s() : this.unsubscribe = s;
    }).catch(() => {
    });
  }
  async refresh() {
    if (!this.hass || !this.currentVehicle || !this.isConnected) return;
    const e = ++this.request, s = this.currentVehicle;
    this.loading = !0, this.loadError = !1, this.requestUpdate();
    try {
      if (this.mode === "history") {
        const a = await tl(this.hass, s, {
          kind: this.kind,
          descending: this.descending,
          offset: this.offset,
          ...this.startDate ? { start_date: this.startDate } : {},
          ...this.endDate ? { end_date: this.endDate } : {}
        });
        if (e !== this.request) return;
        if (!Array.isArray(a.drives)) throw new Error("invalid_response");
        if (a.offset && a.offset >= a.total) {
          this.offset = Math.max(0, Math.floor((a.total - 1) / a.limit) * a.limit), this.refresh();
          return;
        }
        this.history = a;
      } else if (this.trip) {
        const a = await el(this.hass, s, this.trip.id, this.offset, this.stayOffset);
        if (e !== this.request) return;
        if (!Array.isArray(a.stays)) throw new Error("invalid_response");
        if (this.offset && this.offset >= a.free_count || this.stayOffset && this.stayOffset >= a.stay_count) {
          this.offset = Math.min(this.offset, Math.max(0, Math.floor((a.free_count - 1) / a.limit) * a.limit)), this.stayOffset = Math.min(this.stayOffset, Math.max(0, Math.floor((a.stay_count - 1) / a.limit) * a.limit)), this.refresh();
          return;
        }
        this.proposals = a;
      }
    } catch {
      e === this.request && (this.loadError = !0);
    } finally {
      e === this.request && (this.loading = !1, this.requestUpdate());
    }
  }
  clearSelection() {
    this.selected.clear(), this.editor = void 0, this.editingOperation = void 0, this.error = "", this.requestUpdate();
  }
  select(e) {
    const s = new Map(this.selected);
    for (const a of e) s.set(a.id, a);
    s.size > 200 ? this.error = this.copy.selectionLimit : (this.selected = s, this.error = ""), this.requestUpdate();
  }
  changeVehicle(e) {
    this.filterVehicle = e, this.history = void 0, this.clearSelection(), this.offset = 0, this.subscribe(), this.refresh();
  }
  refilter() {
    this.offset = 0, this.refresh();
  }
  dateTime(e) {
    return e ? new Intl.DateTimeFormat(this.hass?.locale?.language, {
      timeZone: this.zone,
      dateStyle: "short",
      timeStyle: "short"
    }).format(new Date(e)) : this.copy.unknown;
  }
  localDate(e) {
    const s = new Intl.DateTimeFormat("en", {
      timeZone: this.zone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(new Date(e));
    return ["year", "month", "day"].map((a) => s.find((o) => o.type === a)?.value).join("-");
  }
  distance(e) {
    return Lt(e / 1e3, 1, this.hass) + " km";
  }
  vehicleName() {
    return this.vehicles.find((e) => e.vehicle_id === this.currentVehicle)?.name || this.copy.vehicle;
  }
  selectedDrives() {
    return [...this.selected.values()];
  }
  selectedDistance() {
    return this.selectedDrives().reduce((e, s) => e + s.distance_m, 0);
  }
  async startEditor(e, s) {
    this.editor = e, this.error = "", this.editingOperation = s;
    const a = this.currentVehicle;
    if (e === "assign" && this.hass && this.targetVehicle !== a) {
      this.targetTrips = [];
      const o = await zt(this.hass, a, void 0, !1).catch(() => {
      });
      if (a !== this.currentVehicle || this.editor !== e) return;
      o ? (this.targetVehicle = a, this.targetTrips = o.trips) : this.error = this.copy.loadError;
    }
    this.requestUpdate();
  }
  async write(e, s = "", a = !0) {
    if (this.saving) return !1;
    const o = this.currentVehicle;
    this.saving = !0, this.error = "", this.requestUpdate();
    try {
      return await e(), a && this.clearSelection(), this.reviewedStay = void 0, await this.refresh(), Y({ vehicleId: o, tripId: s }), !0;
    } catch (c) {
      const p = typeof c == "object" && c && "code" in c ? String(c.code) : "";
      return this.error = Object.hasOwn(this.copy, p) ? this.copy[p] : this.copy.saveError, !1;
    } finally {
      this.saving = !1, this.requestUpdate();
    }
  }
  submitSelected(e) {
    if (e.preventDefault(), !this.hass) return;
    const s = this.hass, a = this.currentVehicle, o = new FormData(e.currentTarget), c = (g) => String(o.get(g) ?? ""), p = [...this.selected.keys()];
    if (this.editor === "trip") {
      const g = Object.fromEntries(["title", "destination", "description", "start_date", "end_date"].map((_) => [_, c(_)]));
      g.title.trim() || (g.title = this.hass.locale?.language?.startsWith("de") ? "Reise ab " + g.start_date.split("-").reverse().join(".") : "Trip from " + g.start_date);
      let u = "";
      this.write(async () => {
        u = (await il(s, a, p, g)).trip_id;
      }).then((_) => {
        _ && this.dispatchEvent(new CustomEvent("drive-trip-created", { bubbles: !0, composed: !0, detail: { tripId: u, vehicleId: a } }));
      });
    } else if (this.editor === "operation") {
      const g = this.editingOperation?.operation_id || "", u = { category: c("category"), title: c("title"), note: c("note") };
      this.write(() => nl(s, a, u, g, p));
    } else {
      const g = this.trip?.id || c("trip_id");
      this.write(() => dr(s, a, g, p, o.has("transfer")), g);
    }
  }
  submitStay(e, s) {
    if (e.preventDefault(), !this.hass || !this.trip) return;
    const a = this.hass, o = this.trip, c = new FormData(e.currentTarget), p = String(c.get("action")), g = String(c.get("name") ?? "").trim() || this.copy[p];
    this.write(() => rl(a, this.currentVehicle, o.id, s.id, p, g), o.id, !1);
  }
  renderPagination(e, s, a, o) {
    return e <= s ? C : f`<div class="actions pagination">
      <button type="button" ?disabled=${!a || this.loading} @click=${() => o(Math.max(0, a - s))}>${this.copy.prev}</button>
      <span>${this.copy.range} ${a + 1}–${Math.min(a + s, e)} / ${e}</span>
      <button type="button" ?disabled=${a + s >= e || this.loading} @click=${() => o(a + s)}>${this.copy.next}</button>
    </div>`;
  }
  renderDrive(e, s) {
    const a = this.selected.has(e.id), o = e.ended_at && this.localDate(e.started_at) !== this.localDate(e.ended_at), c = () => {
      a ? (this.selected.delete(e.id), this.requestUpdate()) : this.select([e]);
    }, p = e.operation_id ? this.history?.operations?.[e.operation_id] : void 0;
    return f`<article class="drive">
      <header>
        ${e.trip_id ? f`<strong>${this.dateTime(e.started_at)} · ${this.copy.trip}</strong>` : f`<label class="drive-check"><input type="checkbox" aria-label=${this.copy.selectDrive + " " + this.dateTime(e.started_at)} .checked=${a} ?disabled=${this.saving || this.loading} @change=${c}><strong>${this.dateTime(e.started_at)}</strong></label>`}
        <span>${this.distance(e.distance_m)} · ${kt(e.duration_seconds ?? 0, this.hass)}</span>
      </header>
      <div>${this.copy.from} ${e.start_label || this.copy.unknown}</div>
      <div>${this.copy.to} ${this.dateTime(e.ended_at)} · ${e.end_label || this.copy.unknown}</div>
      <div class="muted">${this.vehicleName()}${o ? " · " + this.copy.midnight : ""}${e.crosses_trip_boundary ? " · " + this.copy.crosses : ""}</div>
      ${e.category ? f`<div>${this.copy[e.category]}${e.operation_title ? " · " + e.operation_title : ""}</div>` : C}
      ${s && p ? f`<div class="operation">
        <strong>${this.copy.activity} · ${p.drive_count} · ${this.distance(p.distance_m)}</strong>
        <div>${this.dateTime(p.started_at)} – ${this.dateTime(p.ended_at)}</div>
        ${e.operation_note ? f`<p>${e.operation_note}</p>` : C}
        <div class="actions">
          <button type="button" class="secondary" @click=${() => {
      this.startEditor("operation", e);
    }}>${this.copy.editOperation}</button>
          <button type="button" class="secondary" @click=${() => {
      this.hass && e.operation_id && window.confirm(this.copy.confirmClear) && this.write(() => sl(this.hass, this.currentVehicle, e.operation_id));
    }}>${this.copy.clearOperation}</button>
        </div></div>` : C}
      ${e.stop_suggestions?.length ? f`<ul>${e.stop_suggestions.map((g) => f`<li>${this.stayText(g)}</li>`)}</ul>` : C}
      ${(e.stop_suggestion_count ?? 0) > (e.stop_suggestions?.length ?? 0) ? f`<div class="muted">${this.copy.stays} · ${e.stop_suggestion_count}</div>` : C}
    </article>`;
  }
  stayText(e) {
    const s = e.display_departed_at || e.departed_at;
    return f`${this.copy.arrival} ${this.dateTime(e.arrived_at)} ·
      ${s ? this.copy.departure + " " + this.dateTime(s) + (e.departure_estimated ? " (" + this.copy.estimated + ")" : "") : this.copy.ongoing}
      ${e.duration_seconds ? " · " + kt(e.duration_seconds, this.hass) : ""}
      ${e.drive_end_label || e.place_label ? " · " + (e.drive_end_label || e.place_label) : ""}`;
  }
  renderStay(e) {
    return f`<article class="drive stay">
      <div>${this.stayText(e)}</div>
      ${e.drive_id ? f`<div class="muted">${this.copy.relatedDrive} · ${this.dateTime(e.drive_started_at)}</div>` : C}
      ${e.possible_overnight ? f`<strong>${this.copy.possibleOvernight}</strong>` : C}
      ${e.overnight_gap ? f`<p class="muted">${this.copy.overnightGap}</p>` : C}
      ${this.reviewedStay?.id === e.id ? f`<form class="form" @submit=${(s) => this.submitStay(s, e)}>
        <label>${this.copy.category}<select name="action">${Jl.map((s) => f`<option value=${s} ?disabled=${s === "pause" && e.pause_available === !1}>${this.copy[s]}</option>`)}</select></label>
        <label>${this.copy.title}<input name="name" maxlength="200"></label>
        <div class="actions"><button ?disabled=${this.saving}>${this.copy.save}</button>
        <button type="button" class="secondary" @click=${() => {
      this.reviewedStay = void 0, this.requestUpdate();
    }}>${this.copy.cancel}</button></div>
      </form>` : f`<div><button type="button" class="secondary" @click=${() => {
      this.reviewedStay = e, this.requestUpdate();
    }}>${this.copy.reviewStay}</button></div>`}
    </article>`;
  }
  renderSelection() {
    const e = this.shownDrives.filter((o) => !o.trip_id), s = this.selected.size, a = this.selectedDrives().some((o) => o.operation_id);
    return !s && !e.length ? C : f`<div class="selection">
      <div class="actions">
        ${e.length ? f`<button type="button" class="secondary" ?disabled=${this.saving || this.loading} @click=${() => this.select(e)}>${this.copy.selectVisible}</button>` : C}
        ${s ? f`<button type="button" class="secondary" @click=${() => this.clearSelection()} ?disabled=${this.saving}>${this.copy.clearSelection}</button>` : C}
      </div>
      ${s ? f`<p role="status">${this.copy.selected} ${s} · ${this.distance(this.selectedDistance())}</p>
        <div class="actions">
          ${this.mode === "suggestions" ? f`<button type="button" ?disabled=${this.saving} @click=${() => {
      this.hass && this.trip && this.write(() => dr(this.hass, this.currentVehicle, this.trip.id, [...this.selected.keys()]), this.trip.id);
    }}>${this.copy.assignSelected}</button>` : f`${a ? C : f`<button type="button" ?disabled=${this.saving} @click=${() => {
      this.startEditor("trip");
    }}>${this.copy.newTrip}</button>
            <button type="button" class="secondary" ?disabled=${this.saving} @click=${() => {
      this.startEditor("operation");
    }}>${this.copy.createOperation}</button>`}
            <button type="button" class="secondary" ?disabled=${this.saving} @click=${() => {
      this.startEditor("assign");
    }}>${this.copy.assign}</button>`}
        </div>` : C}
    </div>`;
  }
  renderEditor() {
    if (!this.editor) return C;
    const e = this.selectedDrives().flatMap((o) => [o.started_at, o.ended_at || o.started_at]).map((o) => this.localDate(o)).sort(), s = this.selectedDrives().reduce((o, c) => o + (c.stop_suggestion_count ?? c.stop_suggestions?.length ?? 0), 0), a = this.selectedDrives().some((o) => o.operation_id);
    return f`<form class="form editor" @submit=${(o) => this.submitSelected(o)}>
      ${this.editor === "trip" ? f`
        <h4>${this.copy.newTrip}</h4>
        <p>${this.vehicleName()} · ${this.distance(this.selectedDistance())} · ${this.copy.stays} ${s}</p>
        <label>${this.copy.title}<input name="title" placeholder=${e[0]} maxlength="200"></label>
        <label>${this.copy.destination}<input name="destination" maxlength="200"></label>
        <div class="fields"><label>${this.copy.start}<input name="start_date" type="date" required .value=${e[0] || ""}></label>
        <label>${this.copy.end}<input name="end_date" type="date" required .value=${e.at(-1) || ""}></label></div>
        <label>${this.copy.description}<textarea name="description" rows="2" maxlength="2000"></textarea></label>` : this.editor === "operation" ? f`
        <h4>${this.editingOperation ? this.copy.editOperation : this.copy.createOperation}</h4>
        <label>${this.copy.category}<select name="category" .value=${this.editingOperation?.category || "workshop"}>${Zr.map((o) => f`<option value=${o} ?selected=${o === (this.editingOperation?.category || "workshop")}>${this.copy[o]}</option>`)}</select></label>
        <label>${this.copy.title}<input name="title" maxlength="200" .value=${this.editingOperation?.operation_title || ""}></label>
        <label>${this.copy.note}<textarea name="note" rows="2" maxlength="2000" .value=${this.editingOperation?.operation_note || ""}></textarea></label>` : f`<h4>${this.copy.assign}</h4><label>${this.copy.chooseTrip}<select name="trip_id" required>
        <option value="">${this.copy.chooseTrip}</option>
        ${this.targetTrips.map((o) => f`<option value=${o.id}>${o.title}${o.start_date ? " · " + o.start_date : ""}</option>`)}
      </select></label>${a ? f`<label class="drive-check"><input name="transfer" type="checkbox" required>${this.copy.transfer}</label>` : C}`}
      <div class="actions"><button ?disabled=${this.saving}>${this.copy.save}</button>
      <button type="button" class="secondary" ?disabled=${this.saving} @click=${() => {
      this.editor = void 0, this.requestUpdate();
    }}>${this.copy.cancel}</button></div>
    </form>`;
  }
  renderHistory() {
    const e = this.history, s = /* @__PURE__ */ new Set();
    return f`<section aria-label=${this.copy.history}>
      <div class="fields">
        <label>${this.copy.vehicle}<select .value=${this.currentVehicle} ?disabled=${this.saving} @change=${(a) => this.changeVehicle(a.target.value)}>
          ${this.vehicles.length ? this.vehicles.map((a) => f`<option value=${a.vehicle_id} ?selected=${a.vehicle_id === this.currentVehicle}>${a.name}</option>`) : f`<option value=${this.currentVehicle}>${this.vehicleName()}</option>`}
        </select></label>
        <label>${this.copy.filter}<select .value=${this.kind} ?disabled=${this.saving} @change=${(a) => {
      this.kind = a.target.value, this.refilter();
    }}>
          ${Yl.map((a) => f`<option value=${a} ?selected=${a === this.kind}>${this.copy[a]}</option>`)}
        </select></label>
        <label>${this.copy.start}<input type="date" .value=${this.startDate} ?disabled=${this.saving} @change=${(a) => {
      this.startDate = a.target.value, this.refilter();
    }}></label>
        <label>${this.copy.end}<input type="date" .value=${this.endDate} ?disabled=${this.saving} @change=${(a) => {
      this.endDate = a.target.value, this.refilter();
    }}></label>
        <label>${this.copy.sort}<select .value=${this.descending ? "newest" : "oldest"} ?disabled=${this.saving} @change=${(a) => {
      this.descending = a.target.value === "newest", this.refilter();
    }}>
          <option value="newest">${this.copy.newest}</option><option value="oldest">${this.copy.oldest}</option>
        </select></label>
      </div>
      ${this.renderSelection()}${this.renderEditor()}
      ${e && !e.total ? f`<p class="muted">${this.copy.noHistory}</p>` : C}
      ${ui(e?.drives ?? [], (a) => a.id, (a) => {
      const o = !!a.operation_id && !s.has(a.operation_id);
      return a.operation_id && s.add(a.operation_id), this.renderDrive(a, o);
    })}
      ${e ? this.renderPagination(e.total, e.limit, e.offset, (a) => {
      this.offset = a, this.refresh();
    }) : C}
    </section>`;
  }
  renderSuggestions() {
    const e = this.proposals;
    if (!e) return C;
    const s = e.free_count > 0 || e.stay_count > 0, a = e.stays.filter((o) => o.possible_overnight).length;
    return f`<section aria-label=${this.copy.review}>
      ${e.period === "future" ? f`<p>${this.copy.future}</p>` : s ? f`<p>${e.free_count} ${e.free_count === 1 ? this.copy.driveOne : this.copy.drives} · ${this.distance(e.free_distance_m)} · ${e.stay_count} ${e.stay_count === 1 ? this.copy.stayOne : this.copy.stayCount}</p>
          ${a ? f`<p>${a} ${e.stay_count > e.limit ? this.copy.overnights : a === 1 ? this.copy.possibleOvernightOne : this.copy.possibleOvernights}</p>` : C}
          <button type="button" aria-expanded=${this.reviewing} @click=${() => {
      this.reviewing = !this.reviewing, this.requestUpdate();
    }}>${this.copy.review}</button>` : f`<p>${e.period === "past" ? this.copy.pastEmpty : e.matching ? this.copy.noFurther : this.copy.currentEmpty}</p>
          ${e.matching > e.linked ? f`<p class="muted">${this.copy.elsewhere}</p>` : C}
          ${e.linked ? f`<p class="muted">${this.copy.accepted}</p>` : C}
          ${e.period === "past" && !e.matching ? f`<p class="muted">${e.gps_present ? this.copy.noDetected : this.copy.noGps}</p>` : C}`}
      ${e.recording_active ? C : f`<p class="muted">${this.copy.recordingOff}</p>`}
      ${this.reviewing && s && e.period !== "future" ? f`
        ${this.renderSelection()}
        ${ui(e.drives, (o) => o.id, (o) => this.renderDrive(o, !1))}
        ${this.renderPagination(e.free_count, e.limit, e.drive_offset, (o) => {
      this.offset = o, this.refresh();
    })}
        ${e.stay_count ? f`<h4>${this.copy.stays}</h4>` : C}
        ${ui(e.stays, (o) => o.id, (o) => this.renderStay(o))}
        ${this.renderPagination(e.stay_count, e.limit, e.stay_offset, (o) => {
      this.stayOffset = o, this.refresh();
    })}` : C}
    </section>`;
  }
  render() {
    return f`${this.mode === "history" ? this.renderHistory() : this.renderSuggestions()}
      ${this.loading ? f`<p class="muted" role="status">${this.copy.loading}</p>` : C}
      ${this.loadError || this.error ? f`<p class="error" role="alert">${this.error || this.copy.loadError}</p>` : C}`;
  }
  static styles = ht`
    :host { display: block; min-width: 0; color: var(--primary-text-color); overflow-wrap: anywhere; }
    section, .form, .fields, .drive { display: grid; gap: 8px; min-width: 0; }
    p, h4 { margin: 4px 0; }
    .fields { grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr)); }
    label { display: grid; gap: 4px; min-width: 0; }
    input, select, textarea, button { box-sizing: border-box; min-height: 44px; max-width: 100%; font: inherit; }
    input, select, textarea { width: 100%; min-width: 0; padding: 8px; color: inherit; background: var(--card-background-color); border: 1px solid var(--divider-color); border-radius: 8px; }
    button { padding: 8px 12px; border: 0; border-radius: 8px; cursor: pointer; color: var(--text-primary-color, white); background: var(--primary-color, #036999); }
    button:disabled { opacity: .6; cursor: default; }
    button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible { outline: 2px solid var(--primary-color, #036999); outline-offset: 2px; }
    .secondary { color: inherit; background: var(--secondary-background-color, #eee); }
    .actions, header { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; min-width: 0; }
    .drive { border: 1px solid var(--divider-color, #aaa); border-radius: 8px; padding: 10px; }
    .drive-check { display: inline-flex; align-items: center; min-height: 44px; cursor: pointer; }
    .drive-check input { width: 24px; max-width: 24px; margin: 0 5px 0 0; accent-color: var(--primary-color); }
    .operation, .editor { border-inline-start: 3px solid var(--divider-color, #aaa); padding: 8px; }
    .muted { color: var(--secondary-text-color); } .error { color: var(--error-color, #b00020); }
    ul { margin: 4px 0; padding-inline-start: 22px; }
  `;
}
Ue("camper-travel-journal-drive-management", Xl);
function mi(h) {
  return new Date(h.getTime() - h.getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
}
function yr() {
  return { occurred_at: mi(/* @__PURE__ */ new Date()), fuel_type: "diesel", liters: "", price_per_liter: "", amount_minor: "", odometer_km: "", fill_level: "unknown", station: "", note: "" };
}
class Ur extends Ut {
  overview;
  detail;
  openTripId = "";
  selectedTripId = "";
  loading = !1;
  error = "";
  onActiveTripChanged = (e) => {
    const s = e.detail;
    s?.vehicleId !== this.vehicleId || !s.tripId || s.tripId === this.openTripId || this.openTripId && this.openTrip(s.tripId);
  };
  onTravelDataChanged = (e) => {
    e.detail?.vehicleId === this.vehicleId && (this.driveRevision++, this.refreshOverview());
  };
  driveRevision = 0;
  driveSubscription = 0;
  unsubscribeDrives;
  historyOpen = !1;
  vehicles = [];
  interruptionDialog;
  interruptionAction = "stop";
  interruptionPlaceId = "";
  interruptionName = "";
  interruptionAddress = "";
  interruptionDescription = "";
  interruptionWebsite = "";
  interruptionSaving = !1;
  deletingDrive;
  driveDeleting = !1;
  overviewRequest = 0;
  detailRequest = 0;
  tankbook;
  fuelExpenses = [];
  fuelImportDialogOpen = !1;
  tankbookExpenseId = "";
  tankbookEditing;
  tankbookSaving = !1;
  tankbookForm = yr();
  tankbookIssue;
  tankbookStatus = "";
  tankbookRequest = 0;
  tankbookContext = 0;
  connectedCallback() {
    super.connectedCallback(), window.addEventListener(Tt, this.onActiveTripChanged), window.addEventListener(Ze, this.onTravelDataChanged), this.watchDrives(), this.refreshOverview();
  }
  disconnectedCallback() {
    window.removeEventListener(Tt, this.onActiveTripChanged), window.removeEventListener(Ze, this.onTravelDataChanged), this.driveSubscription++, this.unsubscribeDrives?.(), this.unsubscribeDrives = void 0, super.disconnectedCallback();
  }
  onHassConnectionChanged() {
    this.watchDrives(), this.refreshOverview();
  }
  onConfigChanged() {
    this.closeTrip(!1), this.historyOpen = !1, this.tankbook = void 0, this.tankbookContext++, this.tankbookSaving = !1, this.fuelImportDialogOpen = !1, this.resetTankEventForm(), this.watchDrives(), this.refreshOverview();
  }
  watchDrives() {
    const e = ++this.driveSubscription;
    this.unsubscribeDrives?.(), this.unsubscribeDrives = void 0, !(!this.isConnected || !this.hass || !this.vehicleId) && Lr(this.hass, this.vehicleId, () => {
      this.refreshOverview();
    })?.then((s) => {
      e === this.driveSubscription && this.isConnected ? this.unsubscribeDrives = s : s();
    }).catch(() => {
    });
  }
  updated() {
    const e = this.renderRoot.querySelector("dialog.interruption-dialog");
    e && (this.interruptionDialog && !e.open && e.showModal(), !this.interruptionDialog && e.open && e.close());
    const s = this.renderRoot.querySelector("dialog.drive-delete-dialog");
    s && (this.deletingDrive && !s.open && s.showModal(), !this.deletingDrive && s.open && s.close());
    const a = this.renderRoot.querySelector("dialog.fuel-import-dialog");
    a && (this.fuelImportDialogOpen && !a.open && a.showModal(), !this.fuelImportDialogOpen && a.open && a.close());
  }
  async refreshOverview() {
    if (!this.hass || !this.vehicleId) return !1;
    const e = ++this.overviewRequest;
    this.loading = !0, this.error = "", this.requestUpdate();
    try {
      const s = await zt(this.hass, this.vehicleId, void 0, !1);
      if (e !== this.overviewRequest) return !1;
      this.overview = s, this.openTripId && !s.trips.some((c) => c.id === this.openTripId) && (this.openTripId = "", this.detail = void 0, pr(this.vehicleId, "journal"));
      const a = await xi(this.hass).catch(() => []);
      if (e !== this.overviewRequest) return !1;
      this.vehicles = a, this.vehicleName = a.find((c) => c.vehicle_id === this.vehicleId)?.name ?? "";
      const o = this.overview.trips.find((c) => c.status === "active")?.id || wi(this.vehicleId);
      return this.selectedTripId = this.overview.trips.some((c) => c.id === (this.openTripId || o)) ? this.openTripId || o : "", this.openTripId && this.overview.trips.some((c) => c.id === this.openTripId) && await this.loadDetail(this.openTripId), !0;
    } catch {
      return e === this.overviewRequest && (this.error = k(this.hass).loadError), !1;
    } finally {
      e === this.overviewRequest && (this.loading = !1, this.requestUpdate());
    }
  }
  async loadDetail(e) {
    if (!this.hass || !e) return;
    const s = ++this.detailRequest, a = await zt(this.hass, this.vehicleId, e, !1);
    s !== this.detailRequest || this.openTripId !== e || (this.tankbookEnabled() && await this.loadTankbook(), s === this.detailRequest && this.openTripId === e && (this.detail = a));
  }
  tankbookEnabled() {
    return Re(this.config.modules, this.config.module_order).includes("tankbook");
  }
  async loadTankbook() {
    if (!this.hass) return;
    const e = this.tankbookContext, s = ++this.tankbookRequest, a = await El(this.hass, this.vehicleId);
    e === this.tankbookContext && s === this.tankbookRequest && (this.tankbook = a);
  }
  editTankEvent(e) {
    this.tankbookSaving || (this.tankbookEditing = e, this.tankbookExpenseId = e.expense_id ?? "", this.tankbookForm = {
      occurred_at: mi(new Date(e.occurred_at)),
      fuel_type: e.fuel_type,
      liters: String(e.liters),
      price_per_liter: e.price_per_liter == null ? "" : String(e.price_per_liter),
      amount_minor: e.amount_minor == null ? "" : String(e.amount_minor / 100),
      odometer_km: e.odometer_km == null ? "" : String(e.odometer_km),
      fill_level: e.fill_level,
      station: e.station ?? "",
      note: e.note ?? ""
    }, this.tankbookIssue = void 0, this.requestUpdate());
  }
  resetTankEventForm() {
    this.tankbookEditing = void 0, this.tankbookExpenseId = "", this.tankbookForm = yr(), this.tankbookIssue = void 0, this.tankbookStatus = "";
  }
  changeTankField(e, s) {
    const a = s.currentTarget;
    this.tankbookForm[e] = a.value, this.tankbookIssue && (this.tankbookIssue = void 0, this.requestUpdate());
  }
  tankbookError(e, s, a = !1) {
    this.tankbookIssue = { message: e, field: s, confirmAmount: a }, this.requestUpdate();
  }
  async refreshSavedTankbook() {
    if (this.tankbookStatus === "refreshing") return;
    const e = this.tankbookContext;
    this.tankbookStatus = "refreshing", this.requestUpdate();
    try {
      await this.loadTankbook(), e === this.tankbookContext && (this.tankbookStatus = "saved");
    } catch {
      e === this.tankbookContext && (this.tankbookStatus = "refresh-failed");
    } finally {
      this.requestUpdate();
    }
  }
  async saveTankEvent(e = !1) {
    if (this.tankbookSaving || this.tankbookStatus === "refreshing" || e && !this.tankbookIssue?.confirmAmount) return;
    const s = this.hass, a = rr(s);
    if (!s) return this.tankbookError(a.errors.disconnected);
    const o = this.tankbookForm, c = new Date(o.occurred_at);
    if (!Number.isFinite(c.getTime()) || mi(c) !== o.occurred_at)
      return this.tankbookError(a.dateError, "occurred_at");
    const p = di(o.liters), g = di(o.price_per_liter), u = di(o.amount_minor), _ = u === null ? null : Math.round(u * 100), T = di(o.odometer_km);
    if (p === null || p <= 0) return this.tankbookError(a.litersError, "liters");
    if (o.price_per_liter.trim() && g === null) return this.tankbookError(a.priceError, "price_per_liter");
    if (o.amount_minor.trim() && (_ === null || !Number.isSafeInteger(_) || _ / 100 !== u))
      return this.tankbookError(a.amountError, "amount_minor");
    if (o.odometer_km.trim() && T === null) return this.tankbookError(a.odometerError, "odometer_km");
    const b = this.tankbookEditing, P = {
      occurred_at: b && mi(new Date(b.occurred_at)) === o.occurred_at ? b.occurred_at : c.toISOString(),
      fuel_type: o.fuel_type,
      liters: p,
      fill_level: o.fill_level,
      price_per_liter: g,
      amount_minor: _,
      odometer_km: T,
      station: o.station.trim() || null,
      note: o.note.trim() || null,
      expense_id: this.tankbookExpenseId || null,
      ...e ? { confirm_amount_difference: !0 } : {}
    }, A = this.tankbookContext;
    this.tankbookIssue = void 0, this.tankbookStatus = "", this.tankbookSaving = !0, this.requestUpdate();
    try {
      b ? await Dl(s, this.vehicleId, b.id, P) : await Pl(s, this.vehicleId, P);
    } catch (w) {
      if (A !== this.tankbookContext) return;
      const $ = w, N = String($?.code ?? $?.message ?? "");
      if (N === "tankbook_values_inconsistent" && g !== null && _ !== null) {
        const yt = new Intl.NumberFormat(s.locale?.language, { style: "currency", currency: "EUR" }).format(p * g);
        this.tankbookError(a.difference(yt, ft(_, "EUR", s)), "amount_minor", !0);
      } else {
        const tt = {
          timestamp_invalid: [a.dateError, "occurred_at"],
          timestamp_must_be_utc: [a.dateError, "occurred_at"],
          tankbook_timestamp_invalid: [a.dateError, "occurred_at"],
          tankbook_liters_invalid: [a.litersError, "liters"],
          tankbook_liters_required: [a.litersError, "liters"],
          tankbook_price_per_liter_invalid: [a.priceError, "price_per_liter"],
          tankbook_amount_minor_invalid: [a.amountError, "amount_minor"],
          tankbook_odometer_invalid: [a.odometerError, "odometer_km"],
          tankbook_fuel_type_invalid: [a.errors.tankbook_fuel_type_invalid, "fuel_type"],
          tankbook_fill_level_invalid: [a.errors.tankbook_fill_level_invalid, "fill_level"]
        }[N];
        tt ? this.tankbookError(tt[0], tt[1]) : N === "1" || N === "3" || N === "connection_lost" ? this.tankbookError(a.errors.disconnected) : this.tankbookError(Object.hasOwn(a.errors, N) ? a.errors[N] : a.saveError);
      }
      return;
    } finally {
      A === this.tankbookContext && (this.tankbookSaving = !1, this.requestUpdate());
    }
    A === this.tankbookContext && (this.resetTankEventForm(), await this.refreshSavedTankbook());
  }
  async openFuelImportDialog() {
    if (!(!this.hass || this.fuelImportDialogOpen || this.tankbookSaving)) {
      this.fuelImportDialogOpen = !0, this.fuelExpenses = [], this.requestUpdate();
      try {
        this.fuelExpenses = await Sl(this.hass, this.vehicleId);
      } catch (e) {
        this.error = e instanceof Error ? e.message : k(this.hass).loadError, this.fuelImportDialogOpen = !1;
      } finally {
        this.requestUpdate();
      }
    }
  }
  closeFuelImportDialog() {
    this.fuelImportDialogOpen = !1, this.requestUpdate();
  }
  importFuelExpense(e) {
    const s = e.occurred_on || e.occurred_at.slice(0, 10), a = e.occurred_time || e.occurred_at.slice(11, 16);
    this.tankbookExpenseId = e.id, this.tankbookIssue = void 0, this.tankbookForm = { occurred_at: `${s}T${a}`, fuel_type: "other", liters: e.fuel_liters == null ? "" : String(e.fuel_liters), price_per_liter: e.fuel_price_per_liter == null ? "" : String(e.fuel_price_per_liter), amount_minor: String(e.amount_minor / 100), odometer_km: e.odometer_km == null ? "" : String(e.odometer_km), fill_level: "unknown", station: "", note: e.note ?? "" }, this.closeFuelImportDialog();
  }
  async unlinkTankEventLink(e) {
    if (!(!this.hass || this.tankbookSaving || !e.expense_id || !window.confirm("Verknüpfung zwischen Kosten und Tankbuch wirklich lösen?")))
      try {
        await Il(this.hass, this.vehicleId, e.id), await this.loadTankbook(), this.tankbookExpenseId = "", this.requestUpdate();
      } catch (s) {
        this.error = s instanceof Error ? s.message : k(this.hass).loadError, this.requestUpdate();
      }
  }
  async removeTankEvent(e) {
    if (!(!this.hass || this.tankbookSaving || !window.confirm(`Tankvorgang vom ${W(e.occurred_at, this.hass)} löschen?`)))
      try {
        await Al(this.hass, this.vehicleId, e.id), await this.loadTankbook(), this.tankbookEditing?.id === e.id && this.resetTankEventForm(), this.requestUpdate();
      } catch (s) {
        this.error = s instanceof Error ? s.message : k(this.hass).loadError, this.requestUpdate();
      }
  }
  async openTrip(e = this.selectedTripId) {
    if (!(!e || !this.overview?.trips.some((s) => s.id === e))) {
      this.loading = !0, this.error = "", this.openTripId = e, this.selectedTripId = e;
      try {
        await this.loadDetail(e), Zt({ vehicleId: this.vehicleId, tripId: e, source: "journal" });
      } catch {
        this.error = k(this.hass).loadError, this.openTripId = "";
      } finally {
        this.loading = !1, this.requestUpdate();
      }
    }
  }
  closeTrip(e = !0) {
    this.openTripId = "", this.detail = void 0, pr(this.vehicleId, "journal"), this.requestUpdate();
  }
  openDriveDeleteDialog(e) {
    this.driveDeleting || (this.deletingDrive = e, this.requestUpdate());
  }
  closeDriveDeleteDialog() {
    this.driveDeleting || (this.deletingDrive = void 0, this.requestUpdate());
  }
  async confirmDriveDelete() {
    if (!this.hass || !this.deletingDrive || this.driveDeleting || !this.openTripId) return;
    const e = this.deletingDrive;
    this.driveDeleting = !0, this.requestUpdate();
    try {
      if (await zr(this.hass, this.vehicleId, e.id), this.deletingDrive = void 0, !await this.refreshOverview()) throw new Error("refresh_failed");
      Y({ vehicleId: this.vehicleId, tripId: this.openTripId });
    } catch {
      this.error = k(this.hass).driveDeleteError ?? k(this.hass).loadError;
    } finally {
      this.driveDeleting = !1, this.requestUpdate();
    }
  }
  trip() {
    return this.overview?.trips.find((e) => e.id === this.openTripId) ?? this.detail?.trips.find((e) => e.id === this.openTripId);
  }
  async onTripCreated(e) {
    const s = e.detail?.tripId;
    await this.refreshOverview(), s && await this.openTrip(s);
  }
  async onDriveTripCreated(e) {
    const { tripId: s, vehicleId: a } = e.detail;
    a !== this.vehicleId || !await this.refreshOverview() || (this.historyOpen = !1, await this.openTrip(s));
  }
  openTripCreateDialog() {
    this.renderRoot.querySelector("camper-travel-journal-manager-card")?.openTripCreate?.();
  }
  openInterruptionDialog(e) {
    this.interruptionDialog = e, this.interruptionAction = e.status === "unassigned" ? "break_stop" : e.status === "overnight" ? "overnight" : e.status === "stop" ? "stop" : e.status, this.interruptionPlaceId = e.existing_place_id ?? "", this.interruptionName = "", this.interruptionAddress = "", this.interruptionDescription = "", this.interruptionWebsite = "", this.requestUpdate();
  }
  closeInterruptionDialog() {
    this.interruptionDialog = void 0, this.interruptionSaving = !1, this.requestUpdate();
  }
  async saveInterruption() {
    if (!this.hass || !this.openTripId || !this.interruptionDialog) return;
    const e = this.interruptionDialog;
    this.interruptionSaving = !0, this.requestUpdate();
    try {
      if (this.interruptionAction !== "ignored" && this.interruptionAction !== "pause" ? this.interruptionPlaceId ? await bn(this.hass, this.vehicleId, this.openTripId, e.id, this.interruptionAction === "overnight" ? "overnight" : "stop", this.interruptionPlaceId) : await Rr(this.hass, this.vehicleId, this.openTripId, e.id, { name: this.interruptionName.trim() || Oe(this.interruptionAction, this.hass), place_type: this.interruptionAction, overnight: this.interruptionAction === "overnight", address: this.interruptionAddress.trim(), description: this.interruptionDescription.trim(), website_url: this.interruptionWebsite.trim() || void 0 }) : await bn(this.hass, this.vehicleId, this.openTripId, e.id, this.interruptionAction), !await this.refreshOverview()) {
        this.error = "Aufenthalt gespeichert, aber die Reiseübersicht konnte nicht aktualisiert werden. Bitte später erneut laden.", this.interruptionSaving = !1, this.requestUpdate();
        return;
      }
      this.closeInterruptionDialog();
    } catch (s) {
      const a = s instanceof Error ? s.message : "", o = {
        invalid_input: "Die Eingaben sind ungültig.",
        timestamp_invalid: "Bitte Datum und Uhrzeit prüfen.",
        permission_denied: "Die Berechtigung zum Speichern fehlt.",
        conflict: "Der Datensatz wurde zwischenzeitlich geändert. Bitte neu laden.",
        database_error: "Der Server konnte die Änderung nicht speichern.",
        request_failed: "Der Server konnte die Änderung nicht verarbeiten.",
        interruption_not_found: "Die Unterbrechung existiert nicht mehr.",
        interruption_place_required: "Bitte einen Ort auswählen.",
        trip_not_found: "Die Reise existiert nicht mehr.",
        vehicle_mismatch: "Reise und Fahrzeug passen nicht zusammen.",
        website_url_invalid: "Die Webseite muss mit http:// oder https:// beginnen."
      };
      this.error = a === "place_name_required" ? "Bitte einen Namen eingeben." : `Aufenthalt konnte nicht gespeichert werden${o[a] ? `: ${o[a]}` : ". Bitte Eingaben prüfen und erneut versuchen."}`, this.interruptionSaving = !1, this.requestUpdate();
    }
  }
  section(e, s, a, o, c = !1) {
    return f`<section class="journal-section"><details ?open=${c} @toggle=${(p) => this.onSectionToggle(p)}><summary><span class="section-title"><span aria-hidden="true">${s}</span><strong>${e}</strong></span>${a === void 0 ? "" : f`<span class="count">${a}</span>`}</summary><div class="section-content">${o}</div></details></section>`;
  }
  onSectionToggle(e) {
    const s = e.currentTarget;
    s.open && this.shadowRoot?.querySelectorAll(".journal-section details").forEach((a) => {
      a !== s && (a.open = !1);
    });
  }
  renderTankbookForm(e) {
    const s = rr(this.hass), a = this.tankbookIssue, o = this.tankbookSaving || this.tankbookStatus === "refreshing", c = (g) => a?.field === g, p = (g, u, _ = "text", T = !1, b = !1) => f`
      <label>${u}
        <input name=${g} type=${_} inputmode=${T ? "decimal" : "text"} ?required=${b}
          .value=${Le(this.tankbookForm[g])} aria-invalid=${c(g)}
          aria-describedby=${c(g) ? "tankbook-issue" : ""}
          @input=${(S) => this.changeTankField(g, S)}>
      </label>`;
    return f`
      <form class="tankbook-form" novalidate @submit=${(g) => {
      g.preventDefault(), this.saveTankEvent();
    }}>
        <fieldset class="form-grid" ?disabled=${o}>
          <div class="actions full-width">
            <button type="button" class="secondary" @click=${() => {
      this.openFuelImportDialog();
    }}>${s.importCost}</button>
            ${this.tankbookExpenseId ? f`<span class="muted">${s.imported}</span>` : ""}
          </div>
          ${p("occurred_at", s.dateTime, "datetime-local", !1, !0)}
          <label>${s.fuel}
            <select name="fuel_type" .value=${Le(this.tankbookForm.fuel_type)} aria-invalid=${c("fuel_type")}
              aria-describedby=${c("fuel_type") ? "tankbook-issue" : ""}
              @change=${(g) => this.changeTankField("fuel_type", g)}>
              <option value="diesel">Diesel</option><option value="adblue">AdBlue</option><option value="other">${s.other}</option>
            </select>
          </label>
          ${p("liters", s.liters, "text", !0, !0)}
          <label>${s.fill}
            <select name="fill_level" .value=${Le(this.tankbookForm.fill_level)} aria-invalid=${c("fill_level")}
              aria-describedby=${c("fill_level") ? "tankbook-issue" : ""}
              @change=${(g) => this.changeTankField("fill_level", g)}>
              <option value="full">${s.full}</option><option value="partial">${s.partial}</option><option value="unknown">${s.unknown}</option>
            </select>
          </label>
          ${p("odometer_km", s.odometer, "text", !0)}
          ${p("price_per_liter", s.price, "text", !0)}
          ${p("amount_minor", s.amount, "text", !0)}
          ${p("station", s.station)}
          <label class="full-width">${s.note}
            <textarea name="note" .value=${Le(this.tankbookForm.note)} @input=${(g) => this.changeTankField("note", g)}></textarea>
          </label>
          ${a ? f`<p id="tankbook-issue" class="error full-width" role="alert">${a.message}</p>` : ""}
          <div class="actions full-width">
            <button type="submit">${this.tankbookEditing ? s.edit : s.add}</button>
            ${a?.confirmAmount ? f`<button type="button" data-action="confirm-amount" @click=${() => {
      this.saveTankEvent(!0);
    }}>${s.confirmAmount}</button>` : ""}
            ${this.tankbookEditing ? f`<button type="button" class="secondary" @click=${() => {
      this.resetTankEventForm(), this.requestUpdate();
    }}>${e.cancel}</button>` : ""}
          </div>
        </fieldset>
        <div class="tankbook-status" role="status">
          ${this.tankbookSaving ? e.saving : ""}
          ${this.tankbookStatus === "saved" ? s.saved : ""}
          ${this.tankbookStatus === "refreshing" ? `${s.saved} ${s.refreshing}` : ""}
          ${this.tankbookStatus === "refresh-failed" ? s.refreshError : ""}
        </div>
        ${this.tankbookStatus === "refresh-failed" ? f`
          <button type="button" class="secondary" data-action="refresh-tankbook" @click=${() => {
      this.refreshSavedTankbook();
    }}>${s.refresh}</button>` : ""}
      </form>`;
  }
  renderTankbook(e) {
    const s = this.tankbook?.events ?? [], a = this.tankbook?.consumption?.intervals?.diesel ?? [], o = (this.hass?.locale?.language ?? "").toLowerCase().startsWith("en"), c = (u) => u === "measured" ? "gemessen" : u === "estimated" ? "geschätzt" : u === "incomplete" ? "unvollständig" : "nicht berechenbar", p = (u) => o ? u === "odometer" ? "Distance from odometer" : u === "gps_drives" ? "Distance from GPS drives" : u === "gps_drives_incomplete" ? "GPS drives · incomplete coverage" : "No GPS driving distance" : u === "odometer" ? "Strecke aus Kilometerständen" : u === "gps_drives" ? "Strecke aus GPS-Fahrten" : u === "gps_drives_incomplete" ? "GPS-Fahrten · Abdeckung unvollständig" : "Keine GPS-Fahrstrecke", g = (u) => o ? u === "measured" ? "measured" : u === "estimated" ? "estimated" : u === "incomplete" ? "incomplete" : "not calculable" : c(u);
    return f`<div class="tankbook">${this.renderTankbookForm(e)}<p class="muted">Tankausgaben werden nicht automatisch als neue Kosten gebucht. Heizungsverbrauch: unbekannt, solange keine belastbaren Webasto-Daten hinterlegt sind.</p>${a.map((u) => {
      const _ = jo(u.note, this.hass, u.combined_l_per_100km != null);
      return f`<article class="tankbook-interval"><strong>${u.combined_l_per_100km == null ? o ? "Consumption not reliably calculable" : "Verbrauch nicht zuverlässig berechenbar" : `${o ? "Estimated combined consumption" : "Geschätzter kombinierter Verbrauch"}: ${Lt(u.combined_l_per_100km, 2, this.hass)} l/100 km`}</strong><span>${p(u.distance_source)} · ${g(u.quality)}</span><span>${o ? "Measured diesel quantity" : "Gemessene Dieselmenge"}: ${Lt(u.liters, 3, this.hass)} l · ${u.distance_km == null ? o ? "No sufficient GPS distance" : "Keine ausreichende GPS-Strecke" : `${o ? "Distance" : "Strecke"}: ${Lt(u.distance_km, 1, this.hass)} km`} · ${u.heater_quality === "unknown" ? o ? "Heating consumption unknown" : "Heizungsverbrauch unbekannt" : o ? "Heating consumption estimated" : "Heizungsverbrauch geschätzt"}</span>${_ ? f`<span class="muted">${_.prefix}: ${_.text}</span>` : ""}</article>`;
    })}<div class="tankbook-events">${s.map((u) => f`<article class="tankbook-event"><div><strong>${u.fuel_type === "diesel" ? "Diesel" : u.fuel_type === "adblue" ? "AdBlue" : "Sonstiges"} · ${Lt(u.liters, 3, this.hass)} l</strong><span>${W(u.occurred_at, this.hass)} · ${u.fill_level === "full" ? "Volltankung" : u.fill_level === "partial" ? "Teilbetankung" : "Füllstand unbekannt"}</span><span>${u.odometer_km == null ? "Kilometerstand fehlt" : `${Lt(u.odometer_km, 1, this.hass)} km`}${u.amount_minor == null ? " · Belegbetrag fehlt" : ` · ${ft(u.amount_minor, "EUR", this.hass)}`}</span>${u.expense_id ? f`<span>Aus Kosten übernommen</span>` : ""}</div><span class="actions"><button type="button" class="secondary" data-action="edit" @click=${() => this.editTankEvent(u)}>Bearbeiten</button>${u.expense_id ? f`<button type="button" class="secondary" data-action="unlink" @click=${() => {
      this.unlinkTankEventLink(u);
    }}>Verknüpfung lösen</button>` : ""}<button type="button" class="danger" data-action="delete" @click=${() => {
      this.removeTankEvent(u);
    }}>Löschen</button></span></article>`)}</div>${this.renderFuelImportDialog()}</div>`;
  }
  renderFuelImportDialog() {
    return f`<dialog class="fuel-import-dialog" @cancel=${(e) => {
      e.preventDefault(), this.closeFuelImportDialog();
    }}><form @submit=${(e) => e.preventDefault()}><h3>Aus Kosten übernehmen</h3><p class="muted">Vorhandene Kraftstoffausgaben des Fahrzeugs. Bereits übernommene Einträge sind sichtbar, aber nicht erneut auswählbar.</p><div class="fuel-expense-list">${this.fuelExpenses.length ? this.fuelExpenses.map((e) => f`<article><div><strong>${e.occurred_on || e.occurred_at.slice(0, 10)}${e.occurred_time ? ` · ${e.occurred_time}` : ""}</strong><span>${e.fuel_liters == null ? "Liter fehlen" : `${e.fuel_liters.toFixed(3)} l`} · ${e.fuel_price_per_liter == null ? "Literpreis fehlt" : `${e.fuel_price_per_liter.toFixed(3)} €/l`} · ${(e.amount_minor / 100).toFixed(2)} €</span><span>${e.note || ""}${e.tank_event_id ? " · Bereits übernommen" : ""}</span></div><button type="button" ?disabled=${!!e.tank_event_id} @click=${() => this.importFuelExpense(e)}>${e.tank_event_id ? "Bereits übernommen" : "Übernehmen"}</button></article>`) : f`<p class="muted">Keine Kraftstoffausgaben gefunden.</p>`}</div><div class="dialog-actions"><button type="button" class="secondary" @click=${() => this.closeFuelImportDialog()}>Abbrechen</button></div></form></dialog>`;
  }
  renderModule(e, s, a, o, c) {
    const p = {
      overview: [s.journalOverview ?? "Trip overview", "▣"],
      drives: [s.journalDrives ?? "Drives and interruptions", "↔"],
      stays: [s.placesAndStays ?? "Places & stays", "●"],
      expenses: [s.expenses, "€"],
      map: [s.mapTitle ?? "Travel map", "⌖"],
      gpx: [s.gpxImport, "⇧"],
      pdf: [s.pdfExportTitle, "▤"],
      tankbook: [s.module_tankbook ?? "Fuel log", "⛽"]
    }, [g, u] = p[e], _ = o;
    return this.section(g, u, c[e], _[e]);
  }
  renderDriveDeleteDialog(e) {
    const s = this.deletingDrive, a = Ho(this.hass);
    return f`<dialog class="drive-delete-dialog" @cancel=${(o) => {
      o.preventDefault(), this.closeDriveDeleteDialog();
    }}><form method="dialog" @submit=${(o) => {
      o.preventDefault(), this.confirmDriveDelete();
    }}><h3>${a.title}</h3>${s ? f`<p>${a.question}</p><dl><dt>${a.date}</dt><dd>${W(s.started_at, this.hass)}${s.ended_at ? ` → ${W(s.ended_at, this.hass)}` : ""}</dd><dt>${e.distance}</dt><dd>${(s.distance_m / 1e3).toFixed(1)} km</dd></dl><p class="muted">${a.effects}</p>` : ""}<div class="dialog-actions"><button type="button" class="secondary" @click=${() => this.closeDriveDeleteDialog()}>${e.cancel}</button><button type="submit" class="danger" ?disabled=${this.driveDeleting}>${this.driveDeleting ? e.saving : a.confirm}</button></div></form></dialog>`;
  }
  tripStatus(e) {
    const s = ce(e.status, this.hass);
    if (e.status !== "completed") return s;
    const a = this.hass?.locale?.language?.startsWith("de");
    return s + " · " + (e.journal_completed_at ? a ? "Einträge vollständig" : "Entries complete" : a ? "Einträge offen" : "Entries pending");
  }
  renderPicker(e) {
    const s = this.overview?.trips ?? [];
    return f`<section class="entry" aria-label=${e.journalSelect ?? "Reise auswählen"}><label class="picker-label">${e.journalSelect ?? "Reise auswählen"}<select aria-label=${e.journalSelect ?? "Reise auswählen"} .value=${this.selectedTripId} ?disabled=${!s.length || this.loading} @change=${(a) => {
      this.selectedTripId = a.currentTarget.value, this.requestUpdate();
    }}><option value="">${e.journalChoose ?? "Bitte auswählen …"}</option>${s.map((a) => f`<option value=${a.id}>${a.title} · ${this.tripStatus(a)} · ${Mt(a, this.hass)}</option>`)}</select></label><div class="actions"><button type="button" @click=${() => {
      this.openTrip();
    }} ?disabled=${!this.selectedTripId || this.loading}>${e.journalOpen ?? "Reise öffnen"}</button><button type="button" class="secondary" @click=${() => this.openTripCreateDialog()}>${e.newTrip}</button></div><camper-travel-journal-manager-card .config=${{ vehicle_id: this.vehicleId, journal_section: "trip-create" }} .hass=${this.hass} @trip-created=${(a) => {
      this.onTripCreated(a);
    }}></camper-travel-journal-manager-card></section>`;
  }
  renderOpenTrip(e, s) {
    const a = this.detail, o = this.hass?.locale?.language?.startsWith("de") ? "Zuhause" : "Home", c = (a?.stops ?? []).filter(($) => $.confirmed !== !1).sort(($, N) => Date.parse($.arrived_at || $.occurred_at) - Date.parse(N.arrived_at || N.occurred_at)), p = (a?.drives ?? []).reduce(($, N) => $ + N.distance_m, 0) / 1e3, g = a?.expense_summary, u = g?.mixed_currency ? e.mixedCurrency : g?.total_minor !== void 0 && g.currency ? ft(g.total_minor, g.currency, this.hass) : ft(0, "EUR", this.hass), _ = ($) => f`<camper-travel-journal-manager-card .config=${{ vehicle_id: this.vehicleId, trip_id: s.id, journal_section: $, modules: Re(this.config.modules, this.config.module_order) }} .hass=${this.hass}></camper-travel-journal-manager-card>`, T = f`<camper-travel-journal-map-card .config=${{ vehicle_id: this.vehicleId, trip_id: s.id }} .hass=${this.hass}></camper-travel-journal-map-card>`, b = a?.interruptions ?? [], S = [...a?.drives ?? []].sort(($, N) => $.started_at.localeCompare(N.started_at)).flatMap(($) => {
      const N = b.find((tt) => tt.previous_drive_id === $.id), yt = (a?.stops ?? []).find((tt) => tt.id === N?.existing_place_id);
      return [f`<article class="drive-item"><div class="drive-heading"><strong>${e.drive ?? "Fahrt"}</strong><button type="button" class="drive-delete-icon" aria-label=${e.driveDelete ?? "Fahrt löschen"} title=${e.driveDelete ?? "Fahrt löschen"} ?disabled=${this.driveDeleting} @click=${() => this.openDriveDeleteDialog($)}>🗑️</button></div><span>${W($.started_at, this.hass)} → ${$.ended_at ? W($.ended_at, this.hass) : e.notAvailable ?? "Nicht verfügbar"}</span><span>${($.distance_m / 1e3).toFixed(1)} km · ${$.duration_seconds ? kt($.duration_seconds, this.hass) : "–"} · ${$.source === "gpx" ? e.sourceGpx ?? "GPX-importiert" : $.source === "manual" ? e.sourceManual : e.sourceGps}</span></article>`, ...N ? [f`<article class="interruption-item"><strong>${N.status === "pause" ? e.drivePause ?? "Fahrtpause" : N.status === "ignored" ? e.interruptionIgnored ?? "Ignoriert" : yt ? `${e.assignedStay ?? "Aufenthalt"}: ${yt.name}` : e.interruptionUnassigned ?? "Nicht zugeordnet"}</strong><span>${W(N.started_at, this.hass)} → ${W(N.ended_at, this.hass)} · ${kt(N.duration_seconds, this.hass)}</span>${N.status === "unassigned" ? f`<button type="button" class="compact-action" @click=${() => this.openInterruptionDialog(N)}>${e.assignStay ?? "Aufenthalt zuordnen"}</button>` : ""}</article>`] : []];
    }), P = {
      overview: f`<div class="metric-grid"><div><span>${e.distance}</span><strong>${p.toFixed(1)} km</strong></div><div><span>${e.drives}</span><strong>${a?.drives.length ?? 0}</strong></div><div><span>${e.costs}</span><strong>${u}</strong></div></div>${Ir(c, this.hass)}`,
      drives: f`${S.length ? S : f`<p class="muted">${e.noDrives ?? "Keine Fahrten erfasst."}</p>`}`,
      stays: f`<p class="muted">${e.journalStopsHint ?? "Bestätigte Aufenthalte dieser Reise."}</p>${_("places")}`,
      expenses: f`${_("expenses")}`,
      map: T,
      gpx: f`${_("gpx")}`,
      pdf: f`${_("pdf")}`,
      tankbook: this.renderTankbook(e)
    }, A = Re(this.config.modules, this.config.module_order), w = {
      drives: (a?.drives.length ?? 0) + b.length,
      stays: c.length,
      expenses: a?.expenses?.length ?? 0,
      tankbook: this.tankbook?.events.length ?? 0
    };
    return f`<header class="trip-header"><div><p class="eyebrow">${e.journalOpenTrip ?? "Geöffnete Reise"}</p><h2>${s.title}</h2><p class="muted">${[s.route_start || o, ...[s.destination, ...c.filter(($) => $.place_type === "destination").map(($) => $.name === "GPS-Stopp" && $.address ? $.address.split(",")[0] : $.name)].filter(Boolean), s.route_end || o].join(" → ")} · ${Mt(s, this.hass)} · ${this.tripStatus(s)}${this.vehicleName ? ` · ${this.vehicleName}` : ""}</p><div class="trip-management" @trip-switch=${() => this.closeTrip()}>${_("trip-actions")}</div></div></header>
      <div class="drive-management">
        <camper-travel-journal-drive-management .hass=${this.hass} .vehicleId=${this.vehicleId} .vehicles=${this.vehicles}
          .trip=${s} mode="suggestions" .revision=${this.driveRevision}></camper-travel-journal-drive-management>
      </div>
      ${A.map(($) => this.renderModule($, e, s, P, w))}
      ${this.error ? f`<p class="error" role="alert">${this.error}</p>` : ""}${this.loading ? f`<p class="muted" role="status">${e.loading}</p>` : ""}
      <dialog class="interruption-dialog" @cancel=${($) => {
      $.preventDefault(), this.closeInterruptionDialog();
    }}><form method="dialog" @submit=${($) => {
      $.preventDefault(), this.saveInterruption();
    }}><h3>${e.assignStay ?? "Aufenthalt zuordnen"}</h3><p class="muted">${this.interruptionDialog ? `${W(this.interruptionDialog.started_at, this.hass)} → ${W(this.interruptionDialog.ended_at, this.hass)}` : ""}</p><label>${e.interruptionAction ?? "Aktion"}<select .value=${this.interruptionAction} @change=${($) => {
      this.interruptionAction = $.currentTarget.value, this.requestUpdate();
    }}>${["fuel_stop", "disposal_stop", "overnight", "destination", "break_stop"].map(($) => f`<option value=${$} ?selected=${this.interruptionAction === $}>${Oe($, this.hass)}</option>`)}<option value="ignored">${e.interruptionIgnored ?? "Als nicht relevant markieren"}</option></select></label>${this.interruptionAction !== "ignored" && this.interruptionAction !== "pause" ? f`<label>${e.existingPlace ?? "Bestehender Ort"}<select .value=${this.interruptionPlaceId} @change=${($) => {
      this.interruptionPlaceId = $.currentTarget.value, this.requestUpdate();
    }}><option value="">${e.createNewPlace ?? "Neuen Eintrag erstellen …"}</option>${c.map(($) => f`<option value=${$.id}>${$.name} · ${W($.arrived_at || $.occurred_at, this.hass)} · ${$.address || ""}</option>`)}</select></label>${this.interruptionPlaceId ? "" : f`<input aria-label=${e.placeName} placeholder=${e.placeName} .value=${this.interruptionName} @input=${($) => this.interruptionName = $.currentTarget.value}><input aria-label=${e.placeAddress} placeholder=${e.placeAddress} .value=${this.interruptionAddress} @input=${($) => this.interruptionAddress = $.currentTarget.value}><input aria-label=${e.placeWebsite ?? "Webseite"} type="url" placeholder=${e.placeWebsite ?? "Webseite (optional)"} .value=${this.interruptionWebsite} @input=${($) => this.interruptionWebsite = $.currentTarget.value}><textarea aria-label=${e.placeDescription} placeholder=${e.placeDescription} .value=${this.interruptionDescription} @input=${($) => this.interruptionDescription = $.currentTarget.value}></textarea>`}` : ""}<div class="dialog-actions"><button type="button" class="secondary" @click=${() => this.closeInterruptionDialog()}>${e.cancel}</button><button type="submit" ?disabled=${this.interruptionSaving}>${this.interruptionSaving ? e.saving : e.save}</button></div></form></dialog>`;
  }
  vehicleName = "";
  render() {
    const e = k(this.hass), s = Dn(this.hass), a = this.trip(), o = this.overview?.drive_counts?.unassigned, c = f`<div class="drive-navigation">
        <button class="secondary" type="button" aria-expanded=${this.historyOpen} @click=${() => {
      this.historyOpen = !this.historyOpen, this.requestUpdate();
    }}>
          ${this.historyOpen ? s.close + " · " + s.history : o ? s.unassigned + " · " + o : s.history}
        </button>
        ${o === 0 && !this.historyOpen ? f`<span class="muted">${s.noFree}</span>` : ""}
      </div>`;
    return f`<ha-card><h1>${e.title}</h1>
      ${a || this.historyOpen ? c : ""}
      ${this.historyOpen ? f`<div class="drive-management"><camper-travel-journal-drive-management .hass=${this.hass}
        .vehicleId=${this.vehicleId} .vehicles=${this.vehicles} .revision=${this.driveRevision}
        @drive-trip-created=${(p) => {
      this.onDriveTripCreated(p);
    }}></camper-travel-journal-drive-management></div>` : a ? this.renderOpenTrip(e, a) : this.renderPicker(e)}
      ${!a && !this.historyOpen ? c : ""}
      ${this.error && !a ? f`<p class="error" role="alert">${this.error}</p>` : ""}
      ${this.loading && !a ? f`<p class="muted" role="status">${e.loading}</p>` : ""}
    </ha-card>${this.renderDriveDeleteDialog(e)}`;
  }
}
Ur.styles = [Ut.styles, Cr, ht`
  .drive-navigation { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; padding: 0 18px 8px; }
  .drive-management { padding: 8px 18px 12px; min-width: 0; }
  @media (max-width: 600px) { .drive-navigation, .drive-management { padding-inline: 14px; } }
  :host { min-width: 0; } ha-card { padding: 0; overflow: hidden; } h1 { margin: 0; padding: 14px 18px 8px; font-size: 1.35rem; } h2 { margin: 0; } .entry, .trip-header { padding: 8px 18px 16px; } .entry { text-align: left; } .picker-label { display: grid; gap: 6px; text-align: left; margin: 0; } select, input, textarea { box-sizing: border-box; min-width: 0; width: 100%; border: 1px solid var(--divider-color); border-radius: 8px; padding: 9px; background: var(--card-background-color); color: var(--primary-text-color); font: inherit; } select, button { min-height: 44px; } .trip-header { display: flex; justify-content: space-between; gap: 14px; align-items: start; border-block: 1px solid var(--divider-color); background: var(--secondary-background-color); } .eyebrow { margin: 0 0 4px; color: var(--secondary-text-color); font-size: .78rem; text-transform: uppercase; letter-spacing: .04em; } .muted { color: var(--secondary-text-color); } .actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; } .form-grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(9rem,1fr)); gap: 10px; align-items: end; } .form-grid label { display: grid; gap: 5px; text-align: left; } .new-trip { margin-top: 16px; padding: 14px; border: 1px solid var(--divider-color); border-radius: 10px; text-align: left; } .journal-section { border-bottom: 1px solid var(--divider-color); } .journal-section details { padding: 0 18px; } .journal-section summary { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 14px 0; cursor: pointer; list-style: none; } .journal-section summary::-webkit-details-marker { display:none; } .section-title { display: flex; gap: 9px; align-items: center; } .section-title span { color: var(--primary-color); width: 1.2em; text-align: center; } .count { color: var(--secondary-text-color); } .section-content { padding: 0 0 16px; min-width: 0; } .metric-grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(7rem,1fr)); gap: 8px; } .metric-grid > div { min-width: 0; padding: 10px; border-radius: 9px; background: var(--secondary-background-color); } .metric-grid span, .metric-grid strong { display: block; min-width: 0; overflow-wrap: anywhere; word-break: normal; } .metric-grid span { color: var(--secondary-text-color); font-size: .78rem; line-height: 1.2; } .metric-grid strong { margin-top: 3px; } .drive-item, .interruption-item { display: grid; gap: 3px; padding: 10px; margin-bottom: 7px; border-radius: 8px; background: var(--secondary-background-color); } .interruption-item { border-inline-start: 4px solid var(--warning-color, #f57c00); } camper-travel-journal-manager-card, camper-travel-journal-map-card { display: block; min-width: 0; } button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible, summary:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; } @media (max-width: 600px) { h1 { padding: 12px 14px 6px; } .entry, .trip-header { padding: 6px 14px 12px; } .trip-header { flex-direction: column; } .trip-header button { width: 100%; } .entry .actions { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); } .entry .actions button { min-width: 0; white-space: normal; } .journal-section details { padding-inline: 14px; } .form-grid { grid-template-columns: 1fr; } .metric-grid { grid-template-columns: repeat(2,minmax(0,1fr)); } }
  .compact-action { justify-self: start; padding: 5px 8px; font-size: .85em; }
  .drive-heading { display:flex; justify-content:space-between; align-items:center; gap:8px; }
  .drive-delete-icon { min-height:32px; min-width:32px; padding:4px; border-radius:50%; color:var(--secondary-text-color); background:transparent; font-size:1rem; line-height:1; }
  .drive-delete-icon:hover, .drive-delete-icon:focus-visible { color:var(--error-color,#c62828); background:var(--secondary-background-color); }
  .drive-delete-dialog { width:min(34rem,calc(100vw - 2rem)); max-width:calc(100vw - 2rem); padding:0; border:0; border-radius:12px; color:var(--primary-text-color); background:var(--card-background-color); }
  .drive-delete-dialog::backdrop { background:rgb(0 0 0 / .5); }
  .drive-delete-dialog form { display:grid; gap:12px; padding:18px; }
  .drive-delete-dialog dl { display:grid; grid-template-columns:auto minmax(0,1fr); gap:4px 12px; margin:0; }
  .drive-delete-dialog dt { color:var(--secondary-text-color); }
  .drive-delete-dialog dd { margin:0; }
  .danger { color:var(--text-primary-color,#fff); background:var(--error-color,#c62828); }
  @media(max-width:650px) { .drive-delete-dialog { width:calc(100vw - 1rem); max-width:calc(100vw - 1rem); } .drive-delete-dialog .dialog-actions { flex-direction:column-reverse; } .drive-delete-dialog .dialog-actions button { width:100%; } }
  dialog { max-width: min(32rem, calc(100vw - 2rem)); width: calc(100% - 2rem); max-height: calc(100dvh - 2rem); overflow: hidden; border: 0; border-radius: 12px; padding: 0; color: var(--primary-text-color); background: var(--card-background-color); }
  dialog::backdrop { background: rgb(0 0 0 / .48); }
  dialog form { display: grid; gap: 12px; padding: 18px; max-height: calc(100dvh - 2rem); overflow-y: auto; overscroll-behavior: contain; scrollbar-gutter: stable; }
  dialog label { display: grid; gap: 5px; }
  dialog textarea { min-height: 4rem; }
  .dialog-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 4px; }
  .tankbook { display:grid; gap:12px; min-width:0; }
  .fuel-import-dialog { width:min(38rem,calc(100vw - 1rem)); max-width:calc(100vw - 1rem); max-height:calc(100dvh - 1rem); overflow:hidden; border:0; border-radius:12px; padding:0; color:var(--primary-text-color); background:var(--card-background-color); }
  .fuel-import-dialog::backdrop { background:rgb(0 0 0 / .48); }
  .fuel-import-dialog form { display:grid; gap:12px; padding:16px; max-height:calc(100dvh - 1rem); overflow-y:auto; overscroll-behavior:contain; scrollbar-gutter:stable; }
  .fuel-expense-list { display:grid; gap:8px; }
  .fuel-expense-list article { display:flex; justify-content:space-between; align-items:flex-start; gap:10px; padding:10px; border-radius:9px; background:var(--secondary-background-color); }
  .fuel-expense-list article > div { display:grid; gap:3px; min-width:0; }
  .fuel-expense-list span { color:var(--secondary-text-color); overflow-wrap:anywhere; }
  .tankbook-form { display:grid; gap:8px; padding:12px; border:1px solid var(--divider-color); border-radius:10px; }
  .tankbook-form fieldset { border:0; padding:0; margin:0; min-width:0; }
  .tankbook-form [aria-invalid="true"] { border-color:var(--error-color,#c62828); }
  .tankbook-form .tankbook-status:empty { display:none; }
  .tankbook-form .actions button { white-space:normal; }
  .tankbook-event, .tankbook-interval { display:flex; justify-content:space-between; align-items:flex-start; gap:10px; padding:10px; margin-top:7px; border-radius:9px; background:var(--secondary-background-color); }
  .tankbook-event > div, .tankbook-interval { display:grid; gap:3px; min-width:0; }
  .tankbook-event span, .tankbook-interval span { color:var(--secondary-text-color); font-size:.88em; overflow-wrap:anywhere; }
  .full-width { grid-column:1/-1; }
  @media(max-width:600px) { .tankbook-event { flex-direction:column; } .tankbook-event .actions { width:100%; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; } .tankbook-event .actions button { min-height:44px; min-width:0; white-space:normal; line-height:1.2; } .tankbook-event .actions [data-action="edit"] { grid-column:1/-1; } .tankbook-event .actions .danger { color:var(--error-color,#c62828); background:transparent; border:1px solid var(--error-color,#c62828); } .fuel-expense-list article { flex-direction:column; } .fuel-expense-list article button { width:100%; } }
`];
Ue("camper-travel-journal-journal-card", Ur);
function Ql(h, e) {
  return h.vehicle_id || e.length !== 1 ? h : { ...h, vehicle_id: e[0].vehicle_id };
}
function th(h, e) {
  return h.type === e.type && h.vehicle_id === e.vehicle_id && Kl(h.modules, e.modules, h.module_order, e.module_order) && Vl(h.module_order, e.module_order, h.modules, e.modules);
}
class eh extends Ft {
  static styles = ht`
    :host { display: block; color: var(--primary-text-color); }
    .field { display: flex; flex-direction: column; gap: 6px; margin: 8px 0; }
    label { font-weight: 500; }
    select { min-height: 44px; width: 100%; box-sizing: border-box; border: 1px solid var(--divider-color); border-radius: 6px; padding: 8px; background: var(--card-background-color, var(--primary-background-color)); color: var(--primary-text-color); }
    .module-list { display:grid; gap:6px; margin-top:6px; }
    .module-row { display:grid; grid-template-columns:minmax(0,1fr) auto auto; gap:6px; align-items:center; padding:8px; border:1px solid var(--divider-color); border-radius:8px; }
    .module-row.moved { animation: module-moved 900ms ease-out; border-color:var(--primary-color); box-shadow:0 0 0 2px color-mix(in srgb,var(--primary-color) 25%,transparent); }
    .module-position { color:var(--secondary-text-color); font-size:.85em; white-space:nowrap; }
    .module-row label { min-width:0; font-weight:400; }
    .module-row button { min-width:40px; min-height:40px; border:1px solid var(--divider-color); border-radius:6px; background:var(--secondary-background-color); color:var(--primary-text-color); font:inherit; cursor:pointer; }
    .module-row button:disabled { opacity:.45; cursor:default; }
    .planned { color:var(--secondary-text-color); font-size:.85em; }
    .error { color: var(--error-color); }
    .muted { color: var(--secondary-text-color); }
    @keyframes module-moved { from { background:color-mix(in srgb,var(--primary-color) 16%,transparent); } to { background:transparent; } }
  `;
  _hass;
  _config = {};
  vehicles = [];
  loading = !1;
  error = "";
  loadedConnection;
  loadingPromise;
  highlightedModule;
  set hass(e) {
    const s = this._hass?.connection !== e?.connection;
    this._hass = e, s && e && this.loadVehicles(), this.requestUpdate();
  }
  get hass() {
    return this._hass;
  }
  setConfig(e) {
    th(this._config, e) || (this._config = { ...e }, this._hass && !this.loadedConnection && this.loadVehicles(), this.requestUpdate());
  }
  async loadVehicles() {
    if (!this._hass) return;
    if (this.loadingPromise) return this.loadingPromise;
    if (this.loadedConnection === this._hass.connection) return;
    this.loading = !0, this.error = "", this.requestUpdate();
    const e = this._hass;
    return this.loadingPromise = (async () => {
      try {
        this.vehicles = await xi(e), this.loadedConnection = e.connection;
        const s = Ql(this._config, this.vehicles);
        s.vehicle_id !== this._config.vehicle_id && (this._config = s, this.fireConfigChanged());
      } catch {
        this.error = k(e).editorLoadError;
      } finally {
        this.loading = !1, this.loadingPromise = void 0, this.requestUpdate();
      }
    })(), this.loadingPromise;
  }
  fireConfigChanged() {
    this.dispatchEvent(new CustomEvent("config-changed", { bubbles: !0, composed: !0, detail: { config: { ...this._config } } }));
  }
  selectVehicle(e) {
    const s = e.target.value;
    this._config = { ...this._config, vehicle_id: s }, this.fireConfigChanged();
  }
  toggleModule(e, s) {
    const a = s.currentTarget.checked, o = pe(this._config.module_order, this._config.modules), c = fi(this._config.modules), p = a ? [...c, e] : c.filter((g) => g !== e);
    this._config = { ...this._config, modules: o.filter((g) => p.includes(g)), module_order: o }, this.fireConfigChanged(), this.requestUpdate();
  }
  moveModule(e, s) {
    const a = pe(this._config.module_order, this._config.modules), o = a.indexOf(e), c = o + s;
    if (o < 0 || c < 0 || c >= a.length) return;
    [a[o], a[c]] = [a[c], a[o]];
    const p = fi(this._config.modules);
    this._config = { ...this._config, modules: a.filter((g) => p.includes(g)), module_order: a }, this.highlightedModule = e, this.fireConfigChanged(), this.requestUpdate(), this.updateComplete.then(() => {
      const g = this.renderRoot.querySelector(`.module-row[data-module="${e}"]`);
      g && (g.focus({ preventScroll: !0 }), g.scrollIntoView({ block: "nearest", inline: "nearest" }), window.setTimeout(() => {
        this.highlightedModule === e && (this.highlightedModule = void 0, this.requestUpdate());
      }, 900));
    });
  }
  render() {
    const e = k(this._hass), s = fi(this._config.modules), a = pe(this._config.module_order, this._config.modules);
    return f`
      <div class="field">
        <label for="vehicle">${e.editorVehicle}</label>
        ${this.loading ? f`<span class="muted">${e.editorLoading}</span>` : f`
          <select id="vehicle" aria-label=${e.editorVehicle} @change=${this.selectVehicle}>
            <option value="" ?selected=${!this._config.vehicle_id}>${e.editorChooseVehicle}</option>
            ${this.vehicles.map((o) => f`<option value=${o.vehicle_id} ?selected=${o.vehicle_id === this._config.vehicle_id}>${o.name || o.title}</option>`)}
          </select>
        `}
        ${this.error ? f`<span class="error" role="alert">${this.error}</span>` : ""}
        ${!this.loading && !this.error && !this.vehicles.length ? f`<span class="error" role="alert">${e.editorNoVehicle}</span>` : ""}
      </div>
      <div class="field">
        <label>${e.editorModules ?? "Journal modules"}</label>
        <span class="muted">${e.editorModulesHint ?? "Choose visible sections and arrange their order."}</span>
        <div class="module-list" role="list">
          ${a.map((o, c) => {
      const p = s.includes(o);
      return f`<div class="module-row ${this.highlightedModule === o ? "moved" : ""}" data-module=${o} role="listitem" tabindex="-1">
              <label><input type="checkbox" .checked=${p} @change=${(g) => this.toggleModule(o, g)}> ${e[`module_${o}`] ?? o}</label>
              <span class="module-position" aria-label=${`${e.modulePosition ?? "Position"}: ${c + 1} ${e.moduleOf ?? "of"} ${a.length}`}>${c + 1} ${e.moduleOf ?? "of"} ${a.length}</span>
              <span><button type="button" aria-label=${e.moduleMoveUp ?? "Move up"} title=${e.moduleMoveUp ?? "Move up"} ?disabled=${c <= 0} @click=${() => this.moveModule(o, -1)}>↑</button>
              <button type="button" aria-label=${e.moduleMoveDown ?? "Move down"} title=${e.moduleMoveDown ?? "Move down"} ?disabled=${c >= a.length - 1} @click=${() => this.moveModule(o, 1)}>↓</button></span>
            </div>`;
    })}
        </div>
      </div>
    `;
  }
}
typeof customElements < "u" && !customElements.get("camper-travel-journal-card-editor") && customElements.define("camper-travel-journal-card-editor", eh);
const ih = [
  { type: "camper-travel-journal-journal-card", name: "Camper Travel Journal – Journal", description: "Zentraler Einstieg: Reise öffnen und alle Funktionen in einem Reisebereich nutzen.", documentationURL: "https://github.com/balronu/ha-camper-travel-journal" },
  { type: "camper-travel-journal-diagnostics-card", name: "Camper Travel Journal – Diagnose", description: "Eigenständige Diagnosekarte für die Verbindung und Datenanbindung.", documentationURL: "https://github.com/balronu/ha-camper-travel-journal" }
];
window.customCards ??= [];
for (const h of ih) window.customCards.some((e) => e.type === h.type) || window.customCards.push(h);
