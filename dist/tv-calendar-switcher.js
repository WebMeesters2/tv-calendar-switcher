//#region node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, n), s = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, c = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: ee, getOwnPropertySymbols: te, getPrototypeOf: ne } = Object, f = globalThis, p = f.trustedTypes, re = p ? p.emptyScript : "", ie = f.reactiveElementPolyfillSupport, m = (e, t) => e, h = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? re : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, g = (e, t) => !l(e, t), _ = {
	attribute: !0,
	type: String,
	converter: h,
	reflect: !1,
	useDefault: !1,
	hasChanged: g
};
Symbol.metadata ??= Symbol("metadata"), f.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var v = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = _) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? _;
	}
	static _$Ei() {
		if (this.hasOwnProperty(m("elementProperties"))) return;
		let e = ne(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(m("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(m("properties"))) {
			let e = this.properties, t = [...ee(e), ...te(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(Infinity).reverse());
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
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
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return s(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? h : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? h : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? g)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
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
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
v.elementStyles = [], v.shadowRootOptions = { mode: "open" }, v[m("elementProperties")] = /* @__PURE__ */ new Map(), v[m("finalized")] = /* @__PURE__ */ new Map(), ie?.({ ReactiveElement: v }), (f.reactiveElementVersions ??= []).push("2.1.2");
//#endregion
//#region node_modules/lit-html/lit-html.js
var y = globalThis, b = (e) => e, x = y.trustedTypes, S = x ? x.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, C = "$lit$", w = `lit$${Math.random().toFixed(9).slice(2)}$`, T = "?" + w, ae = `<${T}>`, E = document, D = () => E.createComment(""), O = (e) => e === null || typeof e != "object" && typeof e != "function", k = Array.isArray, oe = (e) => k(e) || typeof e?.[Symbol.iterator] == "function", A = "[ 	\n\f\r]", j = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, M = /-->/g, N = />/g, P = RegExp(`>|${A}(?:([^\\s"'>=/]+)(${A}*=${A}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), se = /'/g, F = /"/g, I = /^(?:script|style|textarea|title)$/i, L = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), R = Symbol.for("lit-noChange"), z = Symbol.for("lit-nothing"), B = /* @__PURE__ */ new WeakMap(), V = E.createTreeWalker(E, 129);
function H(e, t) {
	if (!k(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return S === void 0 ? t : S.createHTML(t);
}
var ce = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = j;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === j ? c[1] === "!--" ? o = M : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = P) : (I.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = P) : o = N : o === P ? c[0] === ">" ? (o = i ?? j, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? P : c[3] === "\"" ? F : se) : o === F || o === se ? o = P : o === M || o === N ? o = j : (o = P, i = void 0);
		let d = o === P && e[t + 1].startsWith("/>") ? " " : "";
		a += o === j ? n + ae : l >= 0 ? (r.push(s), n.slice(0, l) + C + n.slice(l) + w + d) : n + w + (l === -2 ? t : d);
	}
	return [H(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, U = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = ce(t, n);
		if (this.el = e.createElement(l, r), V.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = V.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(C)) {
					let t = u[o++], n = i.getAttribute(e).split(w), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? ue : r[1] === "?" ? de : r[1] === "@" ? fe : K
					}), i.removeAttribute(e);
				} else e.startsWith(w) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (I.test(i.tagName)) {
					let e = i.textContent.split(w), t = e.length - 1;
					if (t > 0) {
						i.textContent = x ? x.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], D()), V.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], D());
					}
				}
			} else if (i.nodeType === 8) if (i.data === T) c.push({
				type: 2,
				index: a
			});
			else {
				let e = -1;
				for (; (e = i.data.indexOf(w, e + 1)) !== -1;) c.push({
					type: 7,
					index: a
				}), e += w.length - 1;
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = E.createElement("template");
		return n.innerHTML = e, n;
	}
};
function W(e, t, n = e, r) {
	if (t === R) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = O(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = W(e, i._$AS(e, t.values), i, r)), t;
}
var le = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? E).importNode(t, !0);
		V.currentNode = r;
		let i = V.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new G(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new pe(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = V.nextNode(), a++);
		}
		return V.currentNode = E, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, G = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = z, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = W(this, e, t), O(e) ? e === z || e == null || e === "" ? (this._$AH !== z && this._$AR(), this._$AH = z) : e !== this._$AH && e !== R && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? oe(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== z && O(this._$AH) ? this._$AA.nextSibling.data = e : this.T(E.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = U.createElement(H(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new le(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = B.get(e.strings);
		return t === void 0 && B.set(e.strings, t = new U(e)), t;
	}
	k(t) {
		k(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(D()), this.O(D()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = b(e).nextSibling;
			b(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, K = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = z, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = z;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = W(this, e, t, 0), a = !O(e) || e !== this._$AH && e !== R, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = W(this, r[n + o], t, o), s === R && (s = this._$AH[o]), a ||= !O(s) || s !== this._$AH[o], s === z ? e = z : e !== z && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === z ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, ue = class extends K {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === z ? void 0 : e;
	}
}, de = class extends K {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== z);
	}
}, fe = class extends K {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = W(this, e, t, 0) ?? z) === R) return;
		let n = this._$AH, r = e === z && n !== z || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== z && (n === z || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, pe = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		W(this, e);
	}
}, me = y.litHtmlPolyfillSupport;
me?.(U, G), (y.litHtmlVersions ??= []).push("3.3.3");
var he = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new G(t.insertBefore(D(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, q = globalThis, J = class extends v {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = he(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return R;
	}
};
J._$litElement$ = !0, J.finalized = !0, q.litElementHydrateSupport?.({ LitElement: J });
var ge = q.litElementPolyfillSupport;
ge?.({ LitElement: J }), (q.litElementVersions ??= []).push("4.2.2");
//#endregion
//#region node_modules/@lit/reactive-element/decorators/property.js
var _e = {
	attribute: !0,
	type: String,
	converter: h,
	reflect: !1,
	hasChanged: g
}, ve = (e = _e, t, n) => {
	let { kind: r, metadata: i } = n, a = globalThis.litPropertyMetadata.get(i);
	if (a === void 0 && globalThis.litPropertyMetadata.set(i, a = /* @__PURE__ */ new Map()), r === "setter" && ((e = Object.create(e)).wrapped = !0), a.set(n.name, e), r === "accessor") {
		let { name: r } = n;
		return {
			set(n) {
				let i = t.get.call(this);
				t.set.call(this, n), this.requestUpdate(r, i, e, !0, n);
			},
			init(t) {
				return t !== void 0 && this.C(r, void 0, e, t), t;
			}
		};
	}
	if (r === "setter") {
		let { name: r } = n;
		return function(n) {
			let i = this[r];
			t.call(this, n), this.requestUpdate(r, i, e, !0, n);
		};
	}
	throw Error("Unsupported decorator location: " + r);
};
function Y(e) {
	return (t, n) => typeof n == "object" ? ve(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
//#endregion
//#region node_modules/@lit/reactive-element/decorators/state.js
function X(e) {
	return Y({
		...e,
		state: !0,
		attribute: !1
	});
}
//#endregion
//#region src/localize.ts
var Z = {
	en: {
		title_default: "TV Calendar",
		refresh: "Refresh",
		loading: "Loading...",
		loading_events: "Loading calendar events...",
		no_events_found: "No TV events found.",
		error: "Error",
		time_unknown: "Time unknown",
		untitled_event: "Untitled event",
		channel_hint: "Channel hint",
		calendar: "Calendar",
		live: "Live",
		missing_event_data: "Missing event data",
		switch: "Switch",
		switch_request_sent: "Switch request sent for {summary}.",
		picker_description: "Show TV calendar items and trigger the existing Home Assistant TV zap script."
	},
	nl: {
		title_default: "TV Agenda",
		refresh: "Verversen",
		loading: "Laden...",
		loading_events: "Agenda-items laden...",
		no_events_found: "Geen tv-items gevonden.",
		error: "Fout",
		time_unknown: "Tijd onbekend",
		untitled_event: "Naamloos item",
		channel_hint: "Kanaalhint",
		calendar: "Agenda",
		live: "Live",
		missing_event_data: "Ontbrekende eventdata",
		switch: "Schakel",
		switch_request_sent: "Schakelverzoek verzonden voor {summary}.",
		picker_description: "Toon tv-agenda-items en start het bestaande Home Assistant tv-zapscript."
	}
};
function ye(e, t, n = {}) {
	let r = Z[e && e in Z ? e : "en"][t] || Z.en[t];
	return Object.entries(n).forEach(([e, t]) => {
		r = r.replaceAll(`{${e}}`, t);
	}), r;
}
//#endregion
//#region \0@oxc-project+runtime@0.133.0/helpers/esm/decorate.js
function Q(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
//#endregion
//#region src/tv-calendar-switcher.ts
var $ = class extends J {
	constructor(...e) {
		super(...e), this.cachedAliasMap = {}, this.lastScrolledEntryId = "", this.showDebugLocation = !1, this.entries = [], this.loading = !1, this.errorMessage = "", this.lastActionMessage = "", this.externalChannelIcons = {};
	}
	static {
		this.styles = o`
    .card-content {
      padding: 16px;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      margin-bottom: 12px;
    }

    h2 {
      margin: 0;
      font-size: 1.15rem;
    }

    button {
      cursor: pointer;
      font: inherit;
    }

    .refresh {
      white-space: nowrap;
    }

    .status {
      margin: 0 0 12px;
      font-size: 0.9rem;
    }

    .status.error {
      color: var(--error-color);
    }

    .status.success {
      color: var(--accent-color);
    }

    .entries-region {
      min-height: 0;
    }

    .day-group + .day-group {
      margin-top: 18px;
    }

    .day-title {
      margin: 0 0 8px;
      color: var(--accent-color);
      font-size: 0.9rem;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }

    .entry-list {
      display: grid;
      gap: 10px;
    }

    .entry {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 12px;
      align-items: center;
      padding: 12px;
      border: 1px solid var(--divider-color);
      border-radius: 12px;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      scroll-margin-block: 96px;
    }

    .entry.live {
      border-color: var(--tv-calendar-live-color, var(--accent-color));
      background: color-mix(
        in srgb,
        var(--tv-calendar-live-color, var(--accent-color)) 8%,
        var(--ha-card-background, var(--card-background-color, #fff))
      );
      box-shadow: 0 0 0 1px
        color-mix(
          in srgb,
          var(--tv-calendar-live-color, var(--accent-color)) 35%,
          transparent
        );
    }

    .entry.live .summary {
      color: var(--tv-calendar-live-color, var(--accent-color));
    }

    .entry.past {
      opacity: 0.62;
    }

    .entry.disabled {
      opacity: 0.7;
    }

    .title-row {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }

    .channel-icon {
      width: 28px;
      height: 28px;
      object-fit: contain;
      flex: 0 0 auto;
    }

    .summary {
      margin: 0;
      font-weight: 700;
      overflow-wrap: anywhere;
    }

    .meta {
      margin-top: 4px;
      color: var(--secondary-text-color);
      font-size: 0.9rem;
      overflow-wrap: anywhere;
    }

    .badges {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      margin-top: 8px;
    }

    .badge {
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 700;
      background: color-mix(in srgb, var(--secondary-text-color) 15%, transparent);
    }

    .badge.live {
      background: color-mix(in srgb, var(--accent-color) 18%, transparent);
      color: var(--accent-color);
    }

    .action[disabled] {
      cursor: default;
      opacity: 0.6;
    }

    @media (max-width: 480px) {
      .entry {
        grid-template-columns: 1fr;
      }

      .action {
        width: 100%;
      }
    }
  `;
	}
	updated() {
		this.scrollToCurrentTime();
	}
	setConfig(e) {
		if (!Array.isArray(e.calendars) || e.calendars.length === 0) throw Error("tv-calendar-switcher requires at least one calendar entity in calendars.");
		this.config = {
			script: "tv_zap_from_calendar_event",
			days: 1,
			show_calendar_name: !0,
			live_first: !1,
			highlight_live: !0,
			...e
		}, this.cachedAliasMap = {}, this.lastScrolledEntryId = "", this.loadExternalChannelIcons(), this._hass && this.loadEntries();
	}
	set hass(e) {
		let t = e.states["input_boolean.debugflag"]?.state === "on", n = t !== this.showDebugLocation;
		this._hass = e, this.showDebugLocation = t, n && this.requestUpdate(), !this.entries.length && this.config && this.loadEntries();
	}
	getCardSize() {
		return Math.max(3, this.entries.length || 3);
	}
	render() {
		return !this.config || !this._hass ? L`` : L`
      <ha-card style=${this.getCardStyle()}>
        <div class="card-content">
          <div class="header">
            <h2>${this.config.title || this.t("title_default")}</h2>
            <button class="refresh" ?disabled=${this.loading} @click=${() => this.loadEntries()}>
              ${this.loading ? this.t("loading") : this.t("refresh")}
            </button>
          </div>

          ${this.errorMessage ? L`<p class="status error">${this.t("error")}: ${this.errorMessage}</p>` : L``}
          ${this.lastActionMessage ? L`<p class="status success">${this.lastActionMessage}</p>` : L``}

          ${this.loading && this.entries.length === 0 ? L`<p class="status">${this.t("loading_events")}</p>` : L``}

          <div class="entries-region" style=${this.getEntriesRegionStyle()}>
            ${!this.loading && this.entries.length === 0 ? L`<p class="status">${this.config.empty_text || this.t("no_events_found")}</p>` : this.renderGroupedEntries()}
          </div>
        </div>
      </ha-card>
    `;
	}
	t(e, t = {}) {
		return ye(this.config?.language, e, t);
	}
	getEntriesRegionStyle() {
		let e = this.config?.max_height?.trim();
		return e ? `max-height: ${e}; overflow-y: auto; padding-inline-end: 4px;` : "";
	}
	getCardStyle() {
		let e = this.config?.live_color?.trim();
		return e ? `--tv-calendar-live-color: ${e};` : "";
	}
	renderGroupedEntries() {
		return Object.entries(this.groupEntriesByDay()).map(([e, t]) => L`
      <section class="day-group">
        <h3 class="day-title">${e}</h3>
        <div class="entry-list">
          ${t.map((e) => this.renderEntry(e))}
        </div>
      </section>
    `);
	}
	renderEntry(e) {
		let t = this.config?.highlight_live !== !1, n = this.getEventIcon(e), r = this.isPast(e), i = this.getScrollTargetId() === e.id;
		return L`
      <article
        class="entry ${e.isSwitchable ? "" : "disabled"} ${t && e.isLive ? "live" : ""} ${r ? "past" : ""}"
        data-scroll-target=${i ? "true" : "false"}
        title=${e.description}
      >
        <div>
          <div class="title-row">
            ${n ? L`<img class="channel-icon" src=${n} alt="" />` : L``}
            <p class="summary">${e.summary || this.t("untitled_event")}</p>
          </div>
          <div class="meta">${this.formatTimeRange(e.start, e.end)}</div>
          ${this.showDebugLocation && e.location ? L`<div class="meta">${this.t("channel_hint")}: ${e.location}</div>` : L``}
          ${this.config?.show_calendar_name === !1 ? L`` : L`<div class="meta">${this.t("calendar")}: ${e.calendarName}</div>`}
          <div class="badges">
            ${e.isLive ? L`<span class="badge live">${this.t("live")}</span>` : L``}
            ${e.isSwitchable ? L`` : L`<span class="badge">${this.t("missing_event_data")}</span>`}
          </div>
        </div>

        <button
          class="action"
          ?disabled=${!e.isSwitchable}
          @click=${() => this.switchToEntry(e)}
        >
          ${this.t("switch")}
        </button>
      </article>
    `;
	}
	async loadEntries() {
		if (!(!this.config || !this._hass || this.loading)) {
			this.loading = !0, this.errorMessage = "", this.lastActionMessage = "", this.lastScrolledEntryId = "";
			try {
				let e = await Promise.all(this.config.calendars.map((e) => this.loadCalendarEntries(e)));
				this.entries = this.sortEntries(this.dedupeEntries(e.flat()));
			} catch (e) {
				console.error("tv-calendar-switcher: failed to load entries", e), this.entries = [], this.errorMessage = e instanceof Error ? e.message : "Failed to load calendar events.";
			} finally {
				this.loading = !1;
			}
		}
	}
	async loadCalendarEntries(e) {
		let t = this._hass;
		if (!t) return [];
		let n = /* @__PURE__ */ new Date();
		n.setHours(0, 0, 0, 0);
		let r = new Date(n);
		r.setDate(r.getDate() + Math.max(1, this.config?.days || 1));
		let i = await t.callService("calendar", "get_events", {
			start_date_time: n.toISOString(),
			end_date_time: r.toISOString()
		}, { entity_id: e }, !1, !0);
		return this.extractCalendarEvents(i, e).map((t) => this.normalizeEntry(e, t));
	}
	extractCalendarEvents(e, t) {
		let n = this.getResponsePayload(e);
		if (Array.isArray(n)) return n;
		if (!this.isRecord(n)) return [];
		if (Array.isArray(n.events)) return n.events;
		let r = n[t];
		return this.isRecord(r) && Array.isArray(r.events) ? r.events : [];
	}
	normalizeEntry(e, t) {
		let n = this.extractCalendarDate(t.start), r = this.extractCalendarDate(t.end), i = this.asString(t.summary || t.title), a = this.asString(t.location), o = this.asString(t.description);
		return {
			id: [
				e,
				n,
				r,
				i
			].join("|"),
			calendarEntity: e,
			calendarName: this.getCalendarName(e),
			summary: i,
			location: a,
			description: o,
			start: n,
			end: r,
			isLive: this.isLiveNow(n, r),
			isSwitchable: i.length > 0 && n.length > 0 && r.length > 0
		};
	}
	async switchToEntry(e) {
		let t = this._hass, n = this.config?.script || "tv_zap_from_calendar_event";
		if (t) {
			this.lastActionMessage = "", this.errorMessage = "";
			try {
				await t.callService("script", n, {
					summary: e.summary,
					start: e.start,
					end: e.end,
					location: e.location
				}), this.lastActionMessage = this.t("switch_request_sent", { summary: e.summary });
			} catch (e) {
				console.error("tv-calendar-switcher: failed to call switch script", e), this.errorMessage = e instanceof Error ? e.message : "Failed to trigger TV switch script.";
			}
		}
	}
	getEventIcon(e) {
		let t = this.getEventChannel(e);
		if (!t) return "";
		let n = {
			...this.externalChannelIcons,
			...this.config?.channel_icons || {}
		};
		for (let e of this.getChannelAliases(t)) if (n[e]) return n[e];
		return "";
	}
	getEventChannel(e) {
		return e.location ? e.location.trim() : e.summary.includes("|") && e.summary.split("|", 1)[0]?.trim() || "";
	}
	async loadExternalChannelIcons() {
		let e = this.config?.channel_icons_url;
		if (!e) {
			this.externalChannelIcons = {};
			return;
		}
		try {
			let t = await fetch(e);
			if (!t.ok) throw Error(`HTTP ${t.status} while loading ${e}`);
			let n = await t.json();
			if (!this.isRecord(n)) throw Error("Channel icons JSON is not an object");
			let r = {};
			Object.entries(n).forEach(([e, t]) => {
				if (typeof t == "string") for (let n of this.getChannelAliases(e)) r[n] = t;
			}), this.externalChannelIcons = r;
		} catch (e) {
			console.error("tv-calendar-switcher: failed to load channel icons", e), this.externalChannelIcons = {};
		}
	}
	getChannelAliases(e) {
		let t = e.trim();
		if (this.cachedAliasMap[t]) return this.cachedAliasMap[t];
		let n = e.trim(), r = this.normalizeChannelName(n), i = r.replace(/\s+/g, ""), a = r.replace(/^([A-Z]+)([0-9]+)$/u, "$1 $2"), o = [...new Set([
			n,
			r,
			i,
			a
		])].filter(Boolean);
		return this.cachedAliasMap[t] = o, o;
	}
	normalizeChannelName(e) {
		return e.replace(/\s+/g, " ").trim().toUpperCase();
	}
	dedupeEntries(e) {
		let t = /* @__PURE__ */ new Map();
		return e.forEach((e) => {
			let n = this.getDuplicateKey(e), r = t.get(n);
			(!r || this.shouldReplaceDuplicate(r, e)) && t.set(n, e);
		}), [...t.values()];
	}
	getDuplicateKey(e) {
		return [
			e.start,
			e.end,
			e.summary.replace(/\s+/g, " ").trim().toUpperCase()
		].join("|");
	}
	shouldReplaceDuplicate(e, t) {
		return t.isLive === e.isLive ? this.isPreCalendar(e.calendarEntity) && !this.isPreCalendar(t.calendarEntity) : t.isLive;
	}
	isPreCalendar(e) {
		return e.toLowerCase().includes("pre");
	}
	sortEntries(e) {
		return [...e].sort((e, t) => new Date(e.start).getTime() - new Date(t.start).getTime());
	}
	groupEntriesByDay() {
		return this.entries.reduce((e, t) => {
			let n = this.formatDay(t.start);
			return e[n] || (e[n] = []), e[n].push(t), e;
		}, {});
	}
	scrollToCurrentTime() {
		if (!this.entries.length || this.loading) return;
		let e = this.getScrollTargetId();
		if (!e || e === this.lastScrolledEntryId) return;
		let t = this.renderRoot.querySelector("[data-scroll-target=\"true\"]");
		t && (this.lastScrolledEntryId = e, t.scrollIntoView({
			block: "center",
			behavior: "smooth"
		}));
	}
	getScrollTargetId() {
		let e = this.entries.find((e) => e.isLive);
		if (e) return e.id;
		let t = Date.now(), n = this.entries.find((e) => {
			let n = Date.parse(e.start);
			return Number.isFinite(n) && n >= t;
		});
		return n ? n.id : this.entries[this.entries.length - 1]?.id || "";
	}
	isPast(e) {
		if (e.isLive) return !1;
		let t = Date.parse(e.end);
		return Number.isFinite(t) ? t < Date.now() : !1;
	}
	getCalendarName(e) {
		let t = this._hass?.states[e]?.attributes.friendly_name;
		return this.asString(t) || e;
	}
	formatDay(e) {
		return e ? new Date(e).toLocaleDateString(void 0, {
			weekday: "long",
			day: "numeric",
			month: "long"
		}) : "Unknown day";
	}
	formatTimeRange(e, t) {
		if (!e || !t) return this.t("time_unknown");
		let n = new Date(e), r = new Date(t), i = n.toDateString() === r.toDateString();
		return `${n.toLocaleString(void 0, {
			weekday: i ? void 0 : "short",
			hour: "2-digit",
			minute: "2-digit"
		})} - ${r.toLocaleString(void 0, {
			weekday: i ? void 0 : "short",
			hour: "2-digit",
			minute: "2-digit"
		})}`;
	}
	isLiveNow(e, t) {
		let n = Date.parse(e), r = Date.parse(t);
		if (!Number.isFinite(n) || !Number.isFinite(r)) return !1;
		let i = Date.now();
		return n <= i && i <= r;
	}
	extractCalendarDate(e) {
		return typeof e == "string" ? e : this.isRecord(e) ? this.asString(e.dateTime || e.date) : "";
	}
	getResponsePayload(e) {
		return this.isRecord(e) && "response" in e ? e.response : e;
	}
	isRecord(e) {
		return !!e && typeof e == "object" && !Array.isArray(e);
	}
	asString(e) {
		return typeof e == "string" ? e : "";
	}
};
Q([Y({ attribute: !1 })], $.prototype, "config", void 0), Q([X()], $.prototype, "entries", void 0), Q([X()], $.prototype, "loading", void 0), Q([X()], $.prototype, "errorMessage", void 0), Q([X()], $.prototype, "lastActionMessage", void 0), Q([X()], $.prototype, "externalChannelIcons", void 0), window.customCards = window.customCards || [], window.customCards.some((e) => e.type === "tv-calendar-switcher") || window.customCards.push({
	type: "tv-calendar-switcher",
	name: "TV Calendar Switcher",
	description: "Show TV calendar items and trigger the existing Home Assistant TV zap script.",
	preview: !0
}), customElements.get("tv-calendar-switcher") || customElements.define("tv-calendar-switcher", $);
//#endregion
