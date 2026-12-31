//#region \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || e((t = { exports: {} }).exports, t), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
		get: ((e) => i[e]).bind(null, d),
		enumerable: !(s = n(i, d)) || s.enumerable
	});
	return e;
}, c = (n, r, a) => (a = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule ? t(a, "default", {
	value: n,
	enumerable: !0
}) : a, n)), l = Array.isArray, u = Array.prototype.indexOf, d = Array.prototype.includes, f = Array.from, p = Object.defineProperty, m = Object.getOwnPropertyDescriptor, h = Object.getOwnPropertyDescriptors, g = Object.prototype, _ = Array.prototype, v = Object.getPrototypeOf, y = Object.isExtensible;
function b(e) {
	return typeof e == "function";
}
var x = () => {};
function S(e) {
	for (var t = 0; t < e.length; t++) e[t]();
}
function C() {
	var e, t;
	return {
		promise: new Promise((n, r) => {
			e = n, t = r;
		}),
		resolve: e,
		reject: t
	};
}
function w(e, t, n = !1) {
	return e === void 0 ? n ? t() : t : e;
}
//#endregion
//#region node_modules/svelte/src/internal/client/constants.js
var T = 1 << 24, E = 1024, D = 2048, O = 4096, k = 8192, ee = 16384, te = 32768, ne = 1 << 25, re = 65536, ie = 1 << 19, ae = 1 << 20, oe = 1 << 25, se = 65536, ce = 1 << 21, le = 1 << 22, ue = 1 << 23, de = Symbol("$state"), fe = Symbol("legacy props"), pe = Symbol(""), me = new class extends Error {
	name = "StaleReactionError";
	message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), he = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
function ge(e) {
	throw Error("https://svelte.dev/e/lifecycle_outside_component");
}
//#endregion
//#region node_modules/svelte/src/internal/client/errors.js
function _e() {
	throw Error("https://svelte.dev/e/async_derived_orphan");
}
function ve(e, t, n) {
	throw Error("https://svelte.dev/e/each_key_duplicate");
}
function ye(e) {
	throw Error("https://svelte.dev/e/effect_in_teardown");
}
function be() {
	throw Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function xe(e) {
	throw Error("https://svelte.dev/e/effect_orphan");
}
function Se() {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Ce(e) {
	throw Error("https://svelte.dev/e/props_invalid_value");
}
function we() {
	throw Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Te() {
	throw Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ee() {
	throw Error("https://svelte.dev/e/state_unsafe_mutation");
}
function De() {
	throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
//#endregion
//#region node_modules/svelte/src/constants.js
var Oe = {}, A = Symbol(), ke = "http://www.w3.org/1999/xhtml", Ae = "http://www.w3.org/2000/svg", je = "http://www.w3.org/1998/Math/MathML";
function Me(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
function Ne() {
	console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Pe() {
	console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
//#endregion
//#region node_modules/svelte/src/internal/client/dom/hydration.js
var j = !1;
function Fe(e) {
	j = e;
}
var M;
function N(e) {
	if (e === null) throw Me(), Oe;
	return M = e;
}
function Ie() {
	return N(/* @__PURE__ */ fn(M));
}
function P(e) {
	if (j) {
		if (/* @__PURE__ */ fn(M) !== null) throw Me(), Oe;
		M = e;
	}
}
function Le(e = 1) {
	if (j) {
		for (var t = e, n = M; t--;) n = /* @__PURE__ */ fn(n);
		M = n;
	}
}
function Re(e = !0) {
	for (var t = 0, n = M;;) {
		if (n.nodeType === 8) {
			var r = n.data;
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ fn(n);
		e && n.remove(), n = i;
	}
}
function ze(e) {
	if (!e || e.nodeType !== 8) throw Me(), Oe;
	return e.data;
}
//#endregion
//#region node_modules/svelte/src/internal/client/reactivity/equality.js
function Be(e) {
	return e === this.v;
}
function Ve(e, t) {
	return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
}
function He(e) {
	return !Ve(e, this.v);
}
//#endregion
//#region node_modules/svelte/src/internal/flags/index.js
var Ue = !1, We = !1, F = null;
function Ge(e) {
	F = e;
}
function Ke(e, t = !1, n) {
	F = {
		p: F,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: W,
		l: We && !t ? {
			s: null,
			u: null,
			$: []
		} : null
	};
}
function qe(e) {
	var t = F, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) An(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, F = t.p, e ?? {};
}
function Je() {
	return !We || F !== null && F.l === null;
}
//#endregion
//#region node_modules/svelte/src/internal/client/dom/task.js
var Ye = [];
function Xe() {
	var e = Ye;
	Ye = [], S(e);
}
function Ze(e) {
	if (Ye.length === 0 && !ft) {
		var t = Ye;
		queueMicrotask(() => {
			t === Ye && Xe();
		});
	}
	Ye.push(e);
}
function Qe() {
	for (; Ye.length > 0;) Xe();
}
function $e(e) {
	var t = W;
	if (t === null) return U.f |= ue, e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	et(e, t);
}
function et(e, t) {
	for (; t !== null;) {
		if (t.f & 128) {
			if (!(t.f & 32768)) throw e;
			try {
				t.b.error(e);
				return;
			} catch (t) {
				e = t;
			}
		}
		t = t.parent;
	}
	throw e;
}
//#endregion
//#region node_modules/svelte/src/internal/client/reactivity/status.js
var tt = ~(D | O | E);
function I(e, t) {
	e.f = e.f & tt | t;
}
function nt(e) {
	e.f & 512 || e.deps === null ? I(e, E) : I(e, O);
}
//#endregion
//#region node_modules/svelte/src/internal/client/reactivity/utils.js
function rt(e) {
	if (e !== null) for (let t of e) !(t.f & 2) || !(t.f & 65536) || (t.f ^= se, rt(t.deps));
}
function it(e, t, n) {
	e.f & 2048 ? t.add(e) : e.f & 4096 && n.add(e), rt(e.deps), I(e, E);
}
//#endregion
//#region node_modules/svelte/src/internal/client/reactivity/store.js
var at = !1, ot = !1;
function st(e) {
	var t = ot;
	try {
		return ot = !1, [e(), ot];
	} finally {
		ot = t;
	}
}
//#endregion
//#region node_modules/svelte/src/internal/client/reactivity/batch.js
var ct = /* @__PURE__ */ new Set(), L = null, lt = null, ut = null, dt = null, ft = !1, pt = !1, mt = null, ht = null, gt = 0, _t = 1, vt = class e {
	id = _t++;
	current = /* @__PURE__ */ new Map();
	previous = /* @__PURE__ */ new Map();
	#e = /* @__PURE__ */ new Set();
	#t = /* @__PURE__ */ new Set();
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Map();
	#i = null;
	#a = [];
	#o = [];
	#s = /* @__PURE__ */ new Set();
	#c = /* @__PURE__ */ new Set();
	#l = /* @__PURE__ */ new Map();
	is_fork = !1;
	#u = !1;
	#d = /* @__PURE__ */ new Set();
	#f() {
		return this.is_fork || this.#r.size > 0;
	}
	#p() {
		for (let n of this.#d) for (let r of n.#r.keys()) {
			for (var e = !1, t = r; t.parent !== null;) {
				if (this.#l.has(t)) {
					e = !0;
					break;
				}
				t = t.parent;
			}
			if (!e) return !0;
		}
		return !1;
	}
	skip_effect(e) {
		this.#l.has(e) || this.#l.set(e, {
			d: [],
			m: []
		});
	}
	unskip_effect(e) {
		var t = this.#l.get(e);
		if (t) {
			this.#l.delete(e);
			for (var n of t.d) I(n, D), this.schedule(n);
			for (n of t.m) I(n, O), this.schedule(n);
		}
	}
	#m() {
		if (gt++ > 1e3 && (ct.delete(this), bt()), !this.#f()) {
			for (let e of this.#s) this.#c.delete(e), I(e, D), this.schedule(e);
			for (let e of this.#c) I(e, O), this.schedule(e);
		}
		let t = this.#a;
		this.#a = [], this.apply();
		var n = mt = [], r = [], i = ht = [];
		for (let e of t) try {
			this.#h(e, n, r);
		} catch (t) {
			throw Dt(e), t;
		}
		if (L = null, i.length > 0) {
			var a = e.ensure();
			for (let e of i) a.schedule(e);
		}
		if (mt = null, ht = null, this.#f() || this.#p()) {
			this.#g(r), this.#g(n);
			for (let [e, t] of this.#l) Et(e, t);
		} else {
			this.#n.size === 0 && ct.delete(this), this.#s.clear(), this.#c.clear();
			for (let e of this.#e) e(this);
			this.#e.clear(), lt = this, St(r), St(n), lt = null, this.#i?.resolve();
		}
		var o = L;
		if (this.#a.length > 0) {
			let e = o ??= this;
			e.#a.push(...this.#a.filter((t) => !e.#a.includes(t)));
		}
		o !== null && (ct.add(o), o.#m()), ct.has(this) || this.#_();
	}
	#h(e, t, n) {
		e.f ^= E;
		for (var r = e.first; r !== null;) {
			var i = r.f, a = (i & 96) != 0;
			if (!(a && i & 1024 || i & 8192 || this.#l.has(r)) && r.fn !== null) {
				a ? r.f ^= E : i & 4 ? t.push(r) : Ue && i & 16777224 ? n.push(r) : pr(r) && (i & 16 && this.#c.add(r), vr(r));
				var o = r.first;
				if (o !== null) {
					r = o;
					continue;
				}
			}
			for (; r !== null;) {
				var s = r.next;
				if (s !== null) {
					r = s;
					break;
				}
				r = r.parent;
			}
		}
	}
	#g(e) {
		for (var t = 0; t < e.length; t += 1) it(e[t], this.#s, this.#c);
	}
	capture(e, t, n = !1) {
		t !== A && !this.previous.has(e) && this.previous.set(e, t), e.f & 8388608 || (this.current.set(e, [e.v, n]), ut?.set(e, e.v));
	}
	activate() {
		L = this;
	}
	deactivate() {
		L = null, ut = null;
	}
	flush() {
		try {
			pt = !0, L = this, this.#m();
		} finally {
			gt = 0, dt = null, mt = null, ht = null, pt = !1, L = null, ut = null, qt.clear();
		}
	}
	discard() {
		for (let e of this.#t) e(this);
		this.#t.clear(), ct.delete(this);
	}
	register_created_effect(e) {
		this.#o.push(e);
	}
	#_() {
		for (let l of ct) {
			var e = l.id < this.id, t = [];
			for (let [r, [i, a]] of this.current) {
				if (l.current.has(r)) {
					var n = l.current.get(r)[0];
					if (e && i !== n) l.current.set(r, [i, a]);
					else continue;
				}
				t.push(r);
			}
			var r = [...l.current.keys()].filter((e) => !this.current.has(e));
			if (r.length === 0) e && l.discard();
			else if (t.length > 0) {
				l.activate();
				var i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map();
				for (var o of t) Ct(o, r, i, a);
				a = /* @__PURE__ */ new Map();
				var s = [...l.current.keys()].filter((e) => this.current.has(e) ? this.current.get(e)[0] !== e : !0);
				for (let e of this.#o) !(e.f & 155648) && wt(e, s, a) && (e.f & 4194320 ? (I(e, D), l.schedule(e)) : l.#s.add(e));
				if (l.#a.length > 0) {
					l.apply();
					for (var c of l.#a) l.#h(c, [], []);
					l.#a = [];
				}
				l.deactivate();
			}
		}
		for (let e of ct) e.#d.has(this) && (e.#d.delete(this), e.#d.size === 0 && !e.#f() && (e.activate(), e.#m()));
	}
	increment(e, t) {
		let n = this.#n.get(t) ?? 0;
		if (this.#n.set(t, n + 1), e) {
			let e = this.#r.get(t) ?? 0;
			this.#r.set(t, e + 1);
		}
	}
	decrement(e, t, n) {
		let r = this.#n.get(t) ?? 0;
		if (r === 1 ? this.#n.delete(t) : this.#n.set(t, r - 1), e) {
			let e = this.#r.get(t) ?? 0;
			e === 1 ? this.#r.delete(t) : this.#r.set(t, e - 1);
		}
		this.#u || n || (this.#u = !0, Ze(() => {
			this.#u = !1, this.flush();
		}));
	}
	transfer_effects(e, t) {
		for (let t of e) this.#s.add(t);
		for (let e of t) this.#c.add(e);
		e.clear(), t.clear();
	}
	oncommit(e) {
		this.#e.add(e);
	}
	ondiscard(e) {
		this.#t.add(e);
	}
	settled() {
		return (this.#i ??= C()).promise;
	}
	static ensure() {
		if (L === null) {
			let t = L = new e();
			pt || (ct.add(L), ft || Ze(() => {
				L === t && t.flush();
			}));
		}
		return L;
	}
	apply() {
		if (!Ue || !this.is_fork && ct.size === 1) {
			ut = null;
			return;
		}
		ut = /* @__PURE__ */ new Map();
		for (let [e, [t]] of this.current) ut.set(e, t);
		for (let n of ct) if (!(n === this || n.is_fork)) {
			var e = !1, t = !1;
			if (n.id < this.id) for (let [r, [, i]] of n.current) i || (e ||= this.current.has(r), t ||= !this.current.has(r));
			if (e && t) this.#d.add(n);
			else for (let [e, t] of n.previous) ut.has(e) || ut.set(e, t);
		}
	}
	schedule(e) {
		if (dt = e, e.b?.is_pending && e.f & 16777228 && !(e.f & 32768)) {
			e.b.defer_effect(e);
			return;
		}
		for (var t = e; t.parent !== null;) {
			t = t.parent;
			var n = t.f;
			if (mt !== null && t === W && (Ue || (U === null || !(U.f & 2)) && !at)) return;
			if (n & 96) {
				if (!(n & 1024)) return;
				t.f ^= E;
			}
		}
		this.#a.push(t);
	}
};
function yt(e) {
	var t = ft;
	ft = !0;
	try {
		var n;
		for (e && (L !== null && !L.is_fork && L.flush(), n = e());;) {
			if (Qe(), L === null) return n;
			L.flush();
		}
	} finally {
		ft = t;
	}
}
function bt() {
	try {
		Se();
	} catch (e) {
		et(e, dt);
	}
}
var xt = null;
function St(e) {
	var t = e.length;
	if (t !== 0) {
		for (var n = 0; n < t;) {
			var r = e[n++];
			if (!(r.f & 24576) && pr(r) && (xt = /* @__PURE__ */ new Set(), vr(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Un(r), xt?.size > 0)) {
				qt.clear();
				for (let e of xt) {
					if (e.f & 24576) continue;
					let t = [e], n = e.parent;
					for (; n !== null;) xt.has(n) && (xt.delete(n), t.push(n)), n = n.parent;
					for (let e = t.length - 1; e >= 0; e--) {
						let n = t[e];
						n.f & 24576 || vr(n);
					}
				}
				xt.clear();
			}
		}
		xt = null;
	}
}
function Ct(e, t, n, r) {
	if (!n.has(e) && (n.add(e), e.reactions !== null)) for (let i of e.reactions) {
		let e = i.f;
		e & 2 ? Ct(i, t, n, r) : e & 4194320 && !(e & 2048) && wt(i, t, r) && (I(i, D), Tt(i));
	}
}
function wt(e, t, n) {
	let r = n.get(e);
	if (r !== void 0) return r;
	if (e.deps !== null) for (let r of e.deps) {
		if (d.call(t, r)) return !0;
		if (r.f & 2 && wt(r, t, n)) return n.set(r, !0), !0;
	}
	return n.set(e, !1), !1;
}
function Tt(e) {
	L.schedule(e);
}
function Et(e, t) {
	if (!(e.f & 32 && e.f & 1024)) {
		e.f & 2048 ? t.d.push(e) : e.f & 4096 && t.m.push(e), I(e, E);
		for (var n = e.first; n !== null;) Et(n, t), n = n.next;
	}
}
function Dt(e) {
	I(e, E);
	for (var t = e.first; t !== null;) Dt(t), t = t.next;
}
//#endregion
//#region node_modules/svelte/src/reactivity/create-subscriber.js
function Ot(e) {
	let t = 0, n = Yt(0), r;
	return () => {
		Dn() && (G(n), Pn(() => (t === 0 && (r = Sr(() => e(() => $t(n)))), t += 1, () => {
			Ze(() => {
				--t, t === 0 && (r?.(), r = void 0, $t(n));
			});
		})));
	};
}
//#endregion
//#region node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var kt = re | ie;
function At(e, t, n, r) {
	new jt(e, t, n, r);
}
var jt = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = j ? M : null;
	#n;
	#r;
	#i;
	#a = null;
	#o = null;
	#s = null;
	#c = null;
	#l = 0;
	#u = 0;
	#d = !1;
	#f = /* @__PURE__ */ new Set();
	#p = /* @__PURE__ */ new Set();
	#m = null;
	#h = Ot(() => (this.#m = Yt(this.#l), () => {
		this.#m = null;
	}));
	constructor(e, t, n, r) {
		this.#e = e, this.#n = t, this.#r = (e) => {
			var t = W;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = W.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = Fn(() => {
			if (j) {
				let e = this.#t;
				Ie();
				let t = e.data === "[!";
				if (e.data.startsWith("[?")) {
					let t = JSON.parse(e.data.slice(2));
					this.#_(t);
				} else t ? this.#v() : this.#g();
			} else this.#y();
		}, kt), j && (this.#e = M);
	}
	#g() {
		try {
			this.#a = Ln(() => this.#r(this.#e));
		} catch (e) {
			this.error(e);
		}
	}
	#_(e) {
		let t = this.#n.failed;
		t && (this.#s = Ln(() => {
			t(this.#e, () => e, () => () => {});
		}));
	}
	#v() {
		let e = this.#n.pending;
		e && (this.is_pending = !0, this.#o = Ln(() => e(this.#e)), Ze(() => {
			var e = this.#c = document.createDocumentFragment(), t = un();
			e.append(t), this.#a = this.#x(() => Ln(() => this.#r(t))), this.#u === 0 && (this.#e.before(e), this.#c = null, Wn(this.#o, () => {
				this.#o = null;
			}), this.#b(L));
		}));
	}
	#y() {
		try {
			if (this.is_pending = this.has_pending_snippet(), this.#u = 0, this.#l = 0, this.#a = Ln(() => {
				this.#r(this.#e);
			}), this.#u > 0) {
				var e = this.#c = document.createDocumentFragment();
				Jn(this.#a, e);
				let t = this.#n.pending;
				this.#o = Ln(() => t(this.#e));
			} else this.#b(L);
		} catch (e) {
			this.error(e);
		}
	}
	#b(e) {
		this.is_pending = !1, e.transfer_effects(this.#f, this.#p);
	}
	defer_effect(e) {
		it(e, this.#f, this.#p);
	}
	is_rendered() {
		return !this.is_pending && (!this.parent || this.parent.is_rendered());
	}
	has_pending_snippet() {
		return !!this.#n.pending;
	}
	#x(e) {
		var t = W, n = U, r = F;
		tr(this.#i), er(this.#i), Ge(this.#i.ctx);
		try {
			return vt.ensure(), e();
		} catch (e) {
			return $e(e), null;
		} finally {
			tr(t), er(n), Ge(r);
		}
	}
	#S(e, t) {
		if (!this.has_pending_snippet()) {
			this.parent && this.parent.#S(e, t);
			return;
		}
		this.#u += e, this.#u === 0 && (this.#b(t), this.#o && Wn(this.#o, () => {
			this.#o = null;
		}), this.#c &&= (this.#e.before(this.#c), null));
	}
	update_pending_count(e, t) {
		this.#S(e, t), this.#l += e, !(!this.#m || this.#d) && (this.#d = !0, Ze(() => {
			this.#d = !1, this.#m && Zt(this.#m, this.#l);
		}));
	}
	get_effect_pending() {
		return this.#h(), G(this.#m);
	}
	error(e) {
		var t = this.#n.onerror;
		let n = this.#n.failed;
		if (!t && !n) throw e;
		this.#a &&= (Vn(this.#a), null), this.#o &&= (Vn(this.#o), null), this.#s &&= (Vn(this.#s), null), j && (N(this.#t), Le(), N(Re()));
		var r = !1, i = !1;
		let a = () => {
			if (r) {
				Pe();
				return;
			}
			r = !0, i && De(), this.#s !== null && Wn(this.#s, () => {
				this.#s = null;
			}), this.#x(() => {
				this.#y();
			});
		}, o = (e) => {
			try {
				i = !0, t?.(e, a), i = !1;
			} catch (e) {
				et(e, this.#i && this.#i.parent);
			}
			n && (this.#s = this.#x(() => {
				try {
					return Ln(() => {
						var t = W;
						t.b = this, t.f |= 128, n(this.#e, () => e, () => a);
					});
				} catch (e) {
					return et(e, this.#i.parent), null;
				}
			}));
		};
		Ze(() => {
			var t;
			try {
				t = this.transform_error(e);
			} catch (e) {
				et(e, this.#i && this.#i.parent);
				return;
			}
			typeof t == "object" && t && typeof t.then == "function" ? t.then(o, (e) => et(e, this.#i && this.#i.parent)) : o(t);
		});
	}
};
//#endregion
//#region node_modules/svelte/src/internal/client/reactivity/async.js
function Mt(e, t, n, r) {
	let i = Je() ? It : zt;
	var a = e.filter((e) => !e.settled);
	if (n.length === 0 && a.length === 0) {
		r(t.map(i));
		return;
	}
	var o = W, s = Nt(), c = a.length === 1 ? a[0].promise : a.length > 1 ? Promise.all(a.map((e) => e.promise)) : null;
	function l(e) {
		s();
		try {
			r(e);
		} catch (e) {
			o.f & 16384 || et(e, o);
		}
		Pt();
	}
	if (n.length === 0) {
		c.then(() => l(t.map(i)));
		return;
	}
	var u = Ft();
	function d() {
		Promise.all(n.map((e) => /* @__PURE__ */ Lt(e))).then((e) => l([...t.map(i), ...e])).catch((e) => et(e, o)).finally(() => u());
	}
	c ? c.then(() => {
		s(), d(), Pt();
	}) : d();
}
function Nt() {
	var e = W, t = U, n = F, r = L;
	return function(i = !0) {
		tr(e), er(t), Ge(n), i && !(e.f & 16384) && (r?.activate(), r?.apply());
	};
}
function Pt(e = !0) {
	tr(null), er(null), Ge(null), e && L?.deactivate();
}
function Ft() {
	var e = W, t = e.b, n = L, r = t.is_rendered();
	return t.update_pending_count(1, n), n.increment(r, e), (i = !1) => {
		t.update_pending_count(-1, n), n.decrement(r, e, i);
	};
}
/* @__NO_SIDE_EFFECTS__ */
function It(e) {
	var t = 2 | D, n = U !== null && U.f & 2 ? U : null;
	return W !== null && (W.f |= ie), {
		ctx: F,
		deps: null,
		effects: null,
		equals: Be,
		f: t,
		fn: e,
		reactions: null,
		rv: 0,
		v: A,
		wv: 0,
		parent: n ?? W,
		ac: null
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Lt(e, t, n) {
	let r = W;
	r === null && _e();
	var i = void 0, a = Yt(A), o = !U, s = /* @__PURE__ */ new Map();
	return Nn(() => {
		var t = W, n = C();
		i = n.promise;
		try {
			Promise.resolve(e()).then(n.resolve, n.reject).finally(Pt);
		} catch (e) {
			n.reject(e), Pt();
		}
		var c = L;
		if (o) {
			if (t.f & 32768) var l = Ft();
			if (r.b.is_rendered()) s.get(c)?.reject(me), s.delete(c);
			else {
				for (let e of s.values()) e.reject(me);
				s.clear();
			}
			s.set(c, n);
		}
		let u = (e, n = void 0) => {
			if (l && l(n === me), !(n === me || t.f & 16384)) {
				if (c.activate(), n) a.f |= ue, Zt(a, n);
				else {
					a.f & 8388608 && (a.f ^= ue), Zt(a, e);
					for (let [e, t] of s) {
						if (s.delete(e), e === c) break;
						t.reject(me);
					}
				}
				c.deactivate();
			}
		};
		n.promise.then(u, (e) => u(null, e || "unknown"));
	}), On(() => {
		for (let e of s.values()) e.reject(me);
	}), new Promise((e) => {
		function t(n) {
			function r() {
				n === i ? e(a) : t(i);
			}
			n.then(r, r);
		}
		t(i);
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Rt(e) {
	let t = /* @__PURE__ */ It(e);
	return Ue || rr(t), t;
}
/* @__NO_SIDE_EFFECTS__ */
function zt(e) {
	let t = /* @__PURE__ */ It(e);
	return t.equals = He, t;
}
function Bt(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) Vn(t[n]);
	}
}
function Vt(e) {
	for (var t = e.parent; t !== null;) {
		if (!(t.f & 2)) return t.f & 16384 ? null : t;
		t = t.parent;
	}
	return null;
}
function Ht(e) {
	var t, n = W;
	tr(Vt(e));
	try {
		e.f &= ~se, Bt(e), t = hr(e);
	} finally {
		tr(n);
	}
	return t;
}
function Ut(e) {
	var t = e.v, n = Ht(e);
	if (!e.equals(n) && (e.wv = fr(), (!L?.is_fork || e.deps === null) && (e.v = n, L?.capture(e, t, !0), e.deps === null))) {
		I(e, E);
		return;
	}
	Zn || (ut === null ? nt(e) : (Dn() || L?.is_fork) && ut.set(e, n));
}
function Wt(e) {
	if (e.effects !== null) for (let t of e.effects) (t.teardown || t.ac) && (t.teardown?.(), t.ac?.abort(me), t.teardown = x, t.ac = null, _r(t, 0), zn(t));
}
function Gt(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && vr(t);
}
//#endregion
//#region node_modules/svelte/src/internal/client/reactivity/sources.js
var Kt = /* @__PURE__ */ new Set(), qt = /* @__PURE__ */ new Map(), Jt = !1;
function Yt(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: Be,
		rv: 0,
		wv: 0
	};
}
/* @__NO_SIDE_EFFECTS__ */
function R(e, t) {
	let n = Yt(e, t);
	return rr(n), n;
}
/* @__NO_SIDE_EFFECTS__ */
function Xt(e, t = !1, n = !0) {
	let r = Yt(e);
	return t || (r.equals = He), We && n && F !== null && F.l !== null && (F.l.s ??= []).push(r), r;
}
function z(e, t, n = !1) {
	return U !== null && (!$n || U.f & 131072) && Je() && U.f & 4325394 && (nr === null || !d.call(nr, e)) && Ee(), Zt(e, n ? tn(t) : t, ht);
}
function Zt(e, t, n = null) {
	if (!e.equals(t)) {
		var r = e.v;
		Zn ? qt.set(e, t) : qt.set(e, r), e.v = t;
		var i = vt.ensure();
		if (i.capture(e, r), e.f & 2) {
			let t = e;
			e.f & 2048 && Ht(t), ut === null && nt(t);
		}
		e.wv = fr(), en(e, D, n), Je() && W !== null && W.f & 1024 && !(W.f & 96) && (or === null ? sr([e]) : or.push(e)), !i.is_fork && Kt.size > 0 && !Jt && Qt();
	}
	return t;
}
function Qt() {
	Jt = !1;
	for (let e of Kt) e.f & 1024 && I(e, O), pr(e) && vr(e);
	Kt.clear();
}
function $t(e) {
	z(e, e.v + 1);
}
function en(e, t, n) {
	var r = e.reactions;
	if (r !== null) for (var i = Je(), a = r.length, o = 0; o < a; o++) {
		var s = r[o], c = s.f;
		if (!(!i && s === W)) {
			var l = (c & D) === 0;
			if (l && I(s, t), c & 2) {
				var u = s;
				ut?.delete(u), c & 65536 || (c & 512 && (s.f |= se), en(u, O, n));
			} else if (l) {
				var d = s;
				c & 16 && xt !== null && xt.add(d), n === null ? Tt(d) : n.push(d);
			}
		}
	}
}
function tn(e) {
	if (typeof e != "object" || !e || de in e) return e;
	let t = v(e);
	if (t !== g && t !== _) return e;
	var n = /* @__PURE__ */ new Map(), r = l(e), i = /* @__PURE__ */ R(0), a = null, o = ur, s = (e) => {
		if (ur === o) return e();
		var t = U, n = ur;
		er(null), dr(o);
		var r = e();
		return er(t), dr(n), r;
	};
	return r && n.set("length", /* @__PURE__ */ R(e.length, a)), new Proxy(e, {
		defineProperty(e, t, r) {
			(!("value" in r) || r.configurable === !1 || r.enumerable === !1 || r.writable === !1) && we();
			var i = n.get(t);
			return i === void 0 ? s(() => {
				var e = /* @__PURE__ */ R(r.value, a);
				return n.set(t, e), e;
			}) : z(i, r.value, !0), !0;
		},
		deleteProperty(e, t) {
			var r = n.get(t);
			if (r === void 0) {
				if (t in e) {
					let e = s(() => /* @__PURE__ */ R(A, a));
					n.set(t, e), $t(i);
				}
			} else z(r, A), $t(i);
			return !0;
		},
		get(t, r, i) {
			if (r === de) return e;
			var o = n.get(r), c = r in t;
			if (o === void 0 && (!c || m(t, r)?.writable) && (o = s(() => /* @__PURE__ */ R(tn(c ? t[r] : A), a)), n.set(r, o)), o !== void 0) {
				var l = G(o);
				return l === A ? void 0 : l;
			}
			return Reflect.get(t, r, i);
		},
		getOwnPropertyDescriptor(e, t) {
			var r = Reflect.getOwnPropertyDescriptor(e, t);
			if (r && "value" in r) {
				var i = n.get(t);
				i && (r.value = G(i));
			} else if (r === void 0) {
				var a = n.get(t), o = a?.v;
				if (a !== void 0 && o !== A) return {
					enumerable: !0,
					configurable: !0,
					value: o,
					writable: !0
				};
			}
			return r;
		},
		has(e, t) {
			if (t === de) return !0;
			var r = n.get(t), i = r !== void 0 && r.v !== A || Reflect.has(e, t);
			return (r !== void 0 || W !== null && (!i || m(e, t)?.writable)) && (r === void 0 && (r = s(() => /* @__PURE__ */ R(i ? tn(e[t]) : A, a)), n.set(t, r)), G(r) === A) ? !1 : i;
		},
		set(e, t, o, c) {
			var l = n.get(t), u = t in e;
			if (r && t === "length") for (var d = o; d < l.v; d += 1) {
				var f = n.get(d + "");
				f === void 0 ? d in e && (f = s(() => /* @__PURE__ */ R(A, a)), n.set(d + "", f)) : z(f, A);
			}
			if (l === void 0) (!u || m(e, t)?.writable) && (l = s(() => /* @__PURE__ */ R(void 0, a)), z(l, tn(o)), n.set(t, l));
			else {
				u = l.v !== A;
				var p = s(() => tn(o));
				z(l, p);
			}
			var h = Reflect.getOwnPropertyDescriptor(e, t);
			if (h?.set && h.set.call(c, o), !u) {
				if (r && typeof t == "string") {
					var g = n.get("length"), _ = Number(t);
					Number.isInteger(_) && _ >= g.v && z(g, _ + 1);
				}
				$t(i);
			}
			return !0;
		},
		ownKeys(e) {
			G(i);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = n.get(e);
				return t === void 0 || t.v !== A;
			});
			for (var [r, a] of n) a.v !== A && !(r in e) && t.push(r);
			return t;
		},
		setPrototypeOf() {
			Te();
		}
	});
}
function nn(e) {
	try {
		if (typeof e == "object" && e && de in e) return e[de];
	} catch {}
	return e;
}
function rn(e, t) {
	return Object.is(nn(e), nn(t));
}
var an, on, sn, cn;
function ln() {
	if (an === void 0) {
		an = window, on = /Firefox/.test(navigator.userAgent);
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		sn = m(t, "firstChild").get, cn = m(t, "nextSibling").get, y(e) && (e.__click = void 0, e.__className = void 0, e.__attributes = null, e.__style = void 0, e.__e = void 0), y(n) && (n.__t = void 0);
	}
}
function un(e = "") {
	return document.createTextNode(e);
}
/* @__NO_SIDE_EFFECTS__ */
function dn(e) {
	return sn.call(e);
}
/* @__NO_SIDE_EFFECTS__ */
function fn(e) {
	return cn.call(e);
}
function B(e, t) {
	if (!j) return /* @__PURE__ */ dn(e);
	var n = /* @__PURE__ */ dn(M);
	if (n === null) n = M.appendChild(un());
	else if (t && n.nodeType !== 3) {
		var r = un();
		return n?.before(r), N(r), r;
	}
	return t && _n(n), N(n), n;
}
function pn(e, t = !1) {
	if (!j) {
		var n = /* @__PURE__ */ dn(e);
		return n instanceof Comment && n.data === "" ? /* @__PURE__ */ fn(n) : n;
	}
	if (t) {
		if (M?.nodeType !== 3) {
			var r = un();
			return M?.before(r), N(r), r;
		}
		_n(M);
	}
	return M;
}
function V(e, t = 1, n = !1) {
	let r = j ? M : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ fn(r);
	if (!j) return r;
	if (n) {
		if (r?.nodeType !== 3) {
			var a = un();
			return r === null ? i?.after(a) : r.before(a), N(a), a;
		}
		_n(r);
	}
	return N(r), r;
}
function mn(e) {
	e.textContent = "";
}
function hn() {
	return !Ue || xt !== null ? !1 : (W.f & te) !== 0;
}
function gn(e, t, n) {
	let r = n ? { is: n } : void 0;
	return document.createElementNS(t ?? "http://www.w3.org/1999/xhtml", e, r);
}
function _n(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && t.nodeType === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
//#endregion
//#region node_modules/svelte/src/internal/client/dom/elements/misc.js
function vn(e, t) {
	if (t) {
		let t = document.body;
		e.autofocus = !0, Ze(() => {
			document.activeElement === t && e.focus();
		});
	}
}
function yn(e) {
	j && /* @__PURE__ */ dn(e) !== null && mn(e);
}
var bn = !1;
function xn() {
	bn || (bn = !0, document.addEventListener("reset", (e) => {
		Promise.resolve().then(() => {
			if (!e.defaultPrevented) for (let t of e.target.elements) t.__on_r?.();
		});
	}, { capture: !0 }));
}
//#endregion
//#region node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function Sn(e) {
	var t = U, n = W;
	er(null), tr(null);
	try {
		return e();
	} finally {
		er(t), tr(n);
	}
}
function Cn(e, t, n, r = n) {
	e.addEventListener(t, () => Sn(n));
	let i = e.__on_r;
	i ? e.__on_r = () => {
		i(), r(!0);
	} : e.__on_r = () => r(!0), xn();
}
//#endregion
//#region node_modules/svelte/src/internal/client/reactivity/effects.js
function wn(e) {
	W === null && (U === null && xe(e), be()), Zn && ye(e);
}
function Tn(e, t) {
	var n = t.last;
	n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function En(e, t) {
	var n = W;
	n !== null && n.f & 8192 && (e |= k);
	var r = {
		ctx: F,
		deps: null,
		nodes: null,
		f: e | D | 512,
		first: null,
		fn: t,
		last: null,
		next: null,
		parent: n,
		b: n && n.b,
		prev: null,
		teardown: null,
		wv: 0,
		ac: null
	};
	L?.register_created_effect(r);
	var i = r;
	if (e & 4) mt === null ? vt.ensure().schedule(r) : mt.push(r);
	else if (t !== null) {
		try {
			vr(r);
		} catch (e) {
			throw Vn(r), e;
		}
		i.deps === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= re));
	}
	if (i !== null && (i.parent = n, n !== null && Tn(i, n), U !== null && U.f & 2 && !(e & 64))) {
		var a = U;
		(a.effects ??= []).push(i);
	}
	return r;
}
function Dn() {
	return U !== null && !$n;
}
function On(e) {
	let t = En(8, null);
	return I(t, E), t.teardown = e, t;
}
function kn(e) {
	wn("$effect");
	var t = W.f;
	if (!U && t & 32 && !(t & 32768)) {
		var n = F;
		(n.e ??= []).push(e);
	} else return An(e);
}
function An(e) {
	return En(4 | ae, e);
}
function jn(e) {
	vt.ensure();
	let t = En(64 | ie, e);
	return (e = {}) => new Promise((n) => {
		e.outro ? Wn(t, () => {
			Vn(t), n(void 0);
		}) : (Vn(t), n(void 0));
	});
}
function Mn(e) {
	return En(4, e);
}
function Nn(e) {
	return En(le | ie, e);
}
function Pn(e, t = 0) {
	return En(8 | t, e);
}
function H(e, t = [], n = [], r = []) {
	Mt(r, t, n, (t) => {
		En(8, () => e(...t.map(G)));
	});
}
function Fn(e, t = 0) {
	return En(16 | t, e);
}
function In(e, t = 0) {
	return En(T | t, e);
}
function Ln(e) {
	return En(32 | ie, e);
}
function Rn(e) {
	var t = e.teardown;
	if (t !== null) {
		let e = Zn, n = U;
		Qn(!0), er(null);
		try {
			t.call(null);
		} finally {
			Qn(e), er(n);
		}
	}
}
function zn(e, t = !1) {
	var n = e.first;
	for (e.first = e.last = null; n !== null;) {
		let e = n.ac;
		e !== null && Sn(() => {
			e.abort(me);
		});
		var r = n.next;
		n.f & 64 ? n.parent = null : Vn(n, t), n = r;
	}
}
function Bn(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 32 || Vn(t), t = n;
	}
}
function Vn(e, t = !0) {
	var n = !1;
	(t || e.f & 262144) && e.nodes !== null && e.nodes.end !== null && (Hn(e.nodes.start, e.nodes.end), n = !0), I(e, ne), zn(e, t && !n), _r(e, 0);
	var r = e.nodes && e.nodes.t;
	if (r !== null) for (let e of r) e.stop();
	Rn(e), e.f ^= ne, e.f |= ee;
	var i = e.parent;
	i !== null && i.first !== null && Un(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function Hn(e, t) {
	for (; e !== null;) {
		var n = e === t ? null : /* @__PURE__ */ fn(e);
		e.remove(), e = n;
	}
}
function Un(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function Wn(e, t, n = !0) {
	var r = [];
	Gn(e, r, !0);
	var i = () => {
		n && Vn(e), t && t();
	}, a = r.length;
	if (a > 0) {
		var o = () => --a || i();
		for (var s of r) s.out(o);
	} else i();
}
function Gn(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= k;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next, o = (i.f & 65536) != 0 || (i.f & 32) != 0 && (e.f & 16) != 0;
			Gn(i, t, o ? n : !1), i = a;
		}
	}
}
function Kn(e) {
	qn(e, !0);
}
function qn(e, t) {
	if (e.f & 8192) {
		e.f ^= k, e.f & 1024 || (I(e, D), vt.ensure().schedule(e));
		for (var n = e.first; n !== null;) {
			var r = n.next, i = (n.f & 65536) != 0 || (n.f & 32) != 0;
			qn(n, i ? t : !1), n = r;
		}
		var a = e.nodes && e.nodes.t;
		if (a !== null) for (let e of a) (e.is_global || t) && e.in();
	}
}
function Jn(e, t) {
	if (e.nodes) for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
		var i = n === r ? null : /* @__PURE__ */ fn(n);
		t.append(n), n = i;
	}
}
//#endregion
//#region node_modules/svelte/src/internal/client/legacy.js
var Yn = null, Xn = !1, Zn = !1;
function Qn(e) {
	Zn = e;
}
var U = null, $n = !1;
function er(e) {
	U = e;
}
var W = null;
function tr(e) {
	W = e;
}
var nr = null;
function rr(e) {
	U !== null && (!Ue || U.f & 2) && (nr === null ? nr = [e] : nr.push(e));
}
var ir = null, ar = 0, or = null;
function sr(e) {
	or = e;
}
var cr = 1, lr = 0, ur = lr;
function dr(e) {
	ur = e;
}
function fr() {
	return ++cr;
}
function pr(e) {
	var t = e.f;
	if (t & 2048) return !0;
	if (t & 2 && (e.f &= ~se), t & 4096) {
		for (var n = e.deps, r = n.length, i = 0; i < r; i++) {
			var a = n[i];
			if (pr(a) && Ut(a), a.wv > e.wv) return !0;
		}
		t & 512 && ut === null && I(e, E);
	}
	return !1;
}
function mr(e, t, n = !0) {
	var r = e.reactions;
	if (r !== null && !(!Ue && nr !== null && d.call(nr, e))) for (var i = 0; i < r.length; i++) {
		var a = r[i];
		a.f & 2 ? mr(a, t, !1) : t === a && (n ? I(a, D) : a.f & 1024 && I(a, O), Tt(a));
	}
}
function hr(e) {
	var t = ir, n = ar, r = or, i = U, a = nr, o = F, s = $n, c = ur, l = e.f;
	ir = null, ar = 0, or = null, U = l & 96 ? null : e, nr = null, Ge(e.ctx), $n = !1, ur = ++lr, e.ac !== null && (Sn(() => {
		e.ac.abort(me);
	}), e.ac = null);
	try {
		e.f |= ce;
		var u = e.fn, d = u();
		e.f |= te;
		var f = e.deps, p = L?.is_fork;
		if (ir !== null) {
			var m;
			if (p || _r(e, ar), f !== null && ar > 0) for (f.length = ar + ir.length, m = 0; m < ir.length; m++) f[ar + m] = ir[m];
			else e.deps = f = ir;
			if (Dn() && e.f & 512) for (m = ar; m < f.length; m++) (f[m].reactions ??= []).push(e);
		} else !p && f !== null && ar < f.length && (_r(e, ar), f.length = ar);
		if (Je() && or !== null && !$n && f !== null && !(e.f & 6146)) for (m = 0; m < or.length; m++) mr(or[m], e);
		if (i !== null && i !== e) {
			if (lr++, i.deps !== null) for (let e = 0; e < n; e += 1) i.deps[e].rv = lr;
			if (t !== null) for (let e of t) e.rv = lr;
			or !== null && (r === null ? r = or : r.push(...or));
		}
		return e.f & 8388608 && (e.f ^= ue), d;
	} catch (e) {
		return $e(e);
	} finally {
		e.f ^= ce, ir = t, ar = n, or = r, U = i, nr = a, Ge(o), $n = s, ur = c;
	}
}
function gr(e, t) {
	let n = t.reactions;
	if (n !== null) {
		var r = u.call(n, e);
		if (r !== -1) {
			var i = n.length - 1;
			i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
		}
	}
	if (n === null && t.f & 2 && (ir === null || !d.call(ir, t))) {
		var a = t;
		a.f & 512 && (a.f ^= 512, a.f &= ~se), nt(a), Wt(a), _r(a, 0);
	}
}
function _r(e, t) {
	var n = e.deps;
	if (n !== null) for (var r = t; r < n.length; r++) gr(e, n[r]);
}
function vr(e) {
	var t = e.f;
	if (!(t & 16384)) {
		I(e, E);
		var n = W, r = Xn;
		W = e, Xn = !0;
		try {
			t & 16777232 ? Bn(e) : zn(e), Rn(e);
			var i = hr(e);
			e.teardown = typeof i == "function" ? i : null, e.wv = cr;
		} finally {
			Xn = r, W = n;
		}
	}
}
async function yr() {
	if (Ue) return new Promise((e) => {
		requestAnimationFrame(() => e()), setTimeout(() => e());
	});
	await Promise.resolve(), yt();
}
function G(e) {
	var t = (e.f & 2) != 0;
	if (Yn?.add(e), U !== null && !$n && !(W !== null && W.f & 16384) && (nr === null || !d.call(nr, e))) {
		var n = U.deps;
		if (U.f & 2097152) e.rv < lr && (e.rv = lr, ir === null && n !== null && n[ar] === e ? ar++ : ir === null ? ir = [e] : ir.push(e));
		else {
			(U.deps ??= []).push(e);
			var r = e.reactions;
			r === null ? e.reactions = [U] : d.call(r, U) || r.push(U);
		}
	}
	if (Zn && qt.has(e)) return qt.get(e);
	if (t) {
		var i = e;
		if (Zn) {
			var a = i.v;
			return (!(i.f & 1024) && i.reactions !== null || xr(i)) && (a = Ht(i)), qt.set(i, a), a;
		}
		var o = (i.f & 512) == 0 && !$n && U !== null && (Xn || (U.f & 512) != 0), s = (i.f & te) === 0;
		pr(i) && (o && (i.f |= 512), Ut(i)), o && !s && (Gt(i), br(i));
	}
	if (ut?.has(e)) return ut.get(e);
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function br(e) {
	if (e.f |= 512, e.deps !== null) for (let t of e.deps) (t.reactions ??= []).push(e), t.f & 2 && !(t.f & 512) && (Gt(t), br(t));
}
function xr(e) {
	if (e.v === A) return !0;
	if (e.deps === null) return !1;
	for (let t of e.deps) if (qt.has(t) || t.f & 2 && xr(t)) return !0;
	return !1;
}
function Sr(e) {
	var t = $n;
	try {
		return $n = !0, e();
	} finally {
		$n = t;
	}
}
function Cr(e) {
	return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
var wr = [
	"beforeinput",
	"click",
	"change",
	"dblclick",
	"contextmenu",
	"focusin",
	"focusout",
	"input",
	"keydown",
	"keyup",
	"mousedown",
	"mousemove",
	"mouseout",
	"mouseover",
	"mouseup",
	"pointerdown",
	"pointermove",
	"pointerout",
	"pointerover",
	"pointerup",
	"touchend",
	"touchmove",
	"touchstart"
];
function Tr(e) {
	return wr.includes(e);
}
var Er = /* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split("."), Dr = {
	formnovalidate: "formNoValidate",
	ismap: "isMap",
	nomodule: "noModule",
	playsinline: "playsInline",
	readonly: "readOnly",
	defaultvalue: "defaultValue",
	defaultchecked: "defaultChecked",
	srcobject: "srcObject",
	novalidate: "noValidate",
	allowfullscreen: "allowFullscreen",
	disablepictureinpicture: "disablePictureInPicture",
	disableremoteplayback: "disableRemotePlayback"
};
function Or(e) {
	return e = e.toLowerCase(), Dr[e] ?? e;
}
[...Er];
var kr = ["touchstart", "touchmove"];
function Ar(e) {
	return kr.includes(e);
}
//#endregion
//#region node_modules/svelte/src/internal/client/dom/elements/events.js
var jr = Symbol("events"), Mr = /* @__PURE__ */ new Set(), Nr = /* @__PURE__ */ new Set();
function Pr(e) {
	if (!j) return;
	e.removeAttribute("onload"), e.removeAttribute("onerror");
	let t = e.__e;
	t !== void 0 && (e.__e = void 0, queueMicrotask(() => {
		e.isConnected && e.dispatchEvent(t);
	}));
}
function Fr(e, t, n, r = {}) {
	function i(e) {
		if (r.capture || zr.call(t, e), !e.cancelBubble) return Sn(() => n?.call(this, e));
	}
	return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Ze(() => {
		t.addEventListener(e, i, r);
	}) : t.addEventListener(e, i, r), i;
}
function Ir(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = Fr(e, t, n, a);
	(t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && On(() => {
		t.removeEventListener(e, o, a);
	});
}
function K(e, t, n) {
	(t[jr] ??= {})[e] = n;
}
function Lr(e) {
	for (var t = 0; t < e.length; t++) Mr.add(e[t]);
	for (var n of Nr) n(e);
}
var Rr = null;
function zr(e) {
	var t = this, n = t.ownerDocument, r = e.type, i = e.composedPath?.() || [], a = i[0] || e.target;
	Rr = e;
	var o = 0, s = Rr === e && e[jr];
	if (s) {
		var c = i.indexOf(s);
		if (c !== -1 && (t === document || t === window)) {
			e[jr] = t;
			return;
		}
		var l = i.indexOf(t);
		if (l === -1) return;
		c <= l && (o = c);
	}
	if (a = i[o] || e.target, a !== t) {
		p(e, "currentTarget", {
			configurable: !0,
			get() {
				return a || n;
			}
		});
		var u = U, d = W;
		er(null), tr(null);
		try {
			for (var f, m = []; a !== null;) {
				var h = a.assignedSlot || a.parentNode || a.host || null;
				try {
					var g = a[jr]?.[r];
					g != null && (!a.disabled || e.target === a) && g.call(a, e);
				} catch (e) {
					f ? m.push(e) : f = e;
				}
				if (e.cancelBubble || h === t || h === null) break;
				a = h;
			}
			if (f) {
				for (let e of m) queueMicrotask(() => {
					throw e;
				});
				throw f;
			}
		} finally {
			e[jr] = t, delete e.currentTarget, er(u), tr(d);
		}
	}
}
//#endregion
//#region node_modules/svelte/src/internal/client/dom/reconciler.js
var Br = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Vr(e) {
	return Br?.createHTML(e) ?? e;
}
function Hr(e) {
	var t = gn("template");
	return t.innerHTML = Vr(e.replaceAll("<!>", "<!---->")), t.content;
}
//#endregion
//#region node_modules/svelte/src/internal/client/dom/template.js
function Ur(e, t) {
	var n = W;
	n.nodes === null && (n.nodes = {
		start: e,
		end: t,
		a: null,
		t: null
	});
}
/* @__NO_SIDE_EFFECTS__ */
function q(e, t) {
	var n = (t & 1) != 0, r = (t & 2) != 0, i, a = !e.startsWith("<!>");
	return () => {
		if (j) return Ur(M, null), M;
		i === void 0 && (i = Hr(a ? e : "<!>" + e), n || (i = /* @__PURE__ */ dn(i)));
		var t = r || on ? document.importNode(i, !0) : i.cloneNode(!0);
		if (n) {
			var o = /* @__PURE__ */ dn(t), s = t.lastChild;
			Ur(o, s);
		} else Ur(t, t);
		return t;
	};
}
function Wr(e = "") {
	if (!j) {
		var t = un(e + "");
		return Ur(t, t), t;
	}
	var n = M;
	return n.nodeType === 3 ? _n(n) : (n.before(n = un()), N(n)), Ur(n, n), n;
}
function Gr() {
	if (j) return Ur(M, null), M;
	var e = document.createDocumentFragment(), t = document.createComment(""), n = un();
	return e.append(t, n), Ur(t, n), e;
}
function J(e, t) {
	if (j) {
		var n = W;
		(!(n.f & 32768) || n.nodes.end === null) && (n.nodes.end = M), Ie();
		return;
	}
	e !== null && e.before(t);
}
function Y(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e.__t ??= e.nodeValue) && (e.__t = n, e.nodeValue = `${n}`);
}
function Kr(e, t) {
	return Jr(e, t);
}
var qr = /* @__PURE__ */ new Map();
function Jr(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s }) {
	ln();
	var c = void 0, l = jn(() => {
		var o = n ?? t.appendChild(un());
		At(o, { pending: () => {} }, (t) => {
			Ke({});
			var n = F;
			if (a && (n.c = a), i && (r.$$events = i), j && Ur(t, null), c = e(t, r) || {}, j && (W.nodes.end = M, M === null || M.nodeType !== 8 || M.data !== "]")) throw Me(), Oe;
			qe();
		}, s);
		var l = /* @__PURE__ */ new Set(), u = (e) => {
			for (var n = 0; n < e.length; n++) {
				var r = e[n];
				if (!l.has(r)) {
					l.add(r);
					var i = Ar(r);
					for (let e of [t, document]) {
						var a = qr.get(e);
						a === void 0 && (a = /* @__PURE__ */ new Map(), qr.set(e, a));
						var o = a.get(r);
						o === void 0 ? (e.addEventListener(r, zr, { passive: i }), a.set(r, 1)) : a.set(r, o + 1);
					}
				}
			}
		};
		return u(f(Mr)), Nr.add(u), () => {
			for (var e of l) for (let n of [t, document]) {
				var r = qr.get(n), i = r.get(e);
				--i == 0 ? (n.removeEventListener(e, zr), r.delete(e), r.size === 0 && qr.delete(n)) : r.set(e, i);
			}
			Nr.delete(u), o !== n && o.parentNode?.removeChild(o);
		};
	});
	return Yr.set(c, l), c;
}
var Yr = /* @__PURE__ */ new WeakMap(), Xr = class {
	anchor;
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Set();
	#i = !0;
	constructor(e, t = !0) {
		this.anchor = e, this.#i = t;
	}
	#a = (e) => {
		if (this.#e.has(e)) {
			var t = this.#e.get(e), n = this.#t.get(t);
			if (n) Kn(n), this.#r.delete(t);
			else {
				var r = this.#n.get(t);
				r && (this.#t.set(t, r.effect), this.#n.delete(t), r.fragment.lastChild.remove(), this.anchor.before(r.fragment), n = r.effect);
			}
			for (let [t, n] of this.#e) {
				if (this.#e.delete(t), t === e) break;
				let r = this.#n.get(n);
				r && (Vn(r.effect), this.#n.delete(n));
			}
			for (let [e, r] of this.#t) {
				if (e === t || this.#r.has(e)) continue;
				let i = () => {
					if (Array.from(this.#e.values()).includes(e)) {
						var t = document.createDocumentFragment();
						Jn(r, t), t.append(un()), this.#n.set(e, {
							effect: r,
							fragment: t
						});
					} else Vn(r);
					this.#r.delete(e), this.#t.delete(e);
				};
				this.#i || !n ? (this.#r.add(e), Wn(r, i, !1)) : i();
			}
		}
	};
	#o = (e) => {
		this.#e.delete(e);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (Vn(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = L, r = hn();
		if (t && !this.#t.has(e) && !this.#n.has(e)) if (r) {
			var i = document.createDocumentFragment(), a = un();
			i.append(a), this.#n.set(e, {
				effect: Ln(() => t(a)),
				fragment: i
			});
		} else this.#t.set(e, Ln(() => t(this.anchor)));
		if (this.#e.set(n, e), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			n.oncommit(this.#a), n.ondiscard(this.#o);
		} else j && (this.anchor = M), this.#a(n);
	}
};
//#endregion
//#region node_modules/svelte/src/internal/client/dom/blocks/if.js
function X(e, t, n = !1) {
	var r;
	j && (r = M, Ie());
	var i = new Xr(e), a = n ? re : 0;
	function o(e, t) {
		if (j) {
			var n = ze(r);
			if (e !== parseInt(n.substring(1))) {
				var a = Re();
				N(a), i.anchor = a, Fe(!1), i.ensure(e, t), Fe(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	Fn(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, o(n, t);
		}), e || o(-1, null);
	}, a);
}
//#endregion
//#region node_modules/svelte/src/internal/client/dom/blocks/each.js
function Zr(e, t) {
	return t;
}
function Qr(e, t, n) {
	for (var r = [], i = t.length, a, o = t.length, s = 0; s < i; s++) {
		let n = t[s];
		Wn(n, () => {
			if (a) {
				if (a.pending.delete(n), a.done.add(n), a.pending.size === 0) {
					var t = e.outrogroups;
					$r(e, f(a.done)), t.delete(a), t.size === 0 && (e.outrogroups = null);
				}
			} else --o;
		}, !1);
	}
	if (o === 0) {
		var c = r.length === 0 && n !== null;
		if (c) {
			var l = n, u = l.parentNode;
			mn(u), u.append(l), e.items.clear();
		}
		$r(e, t, !c);
	} else a = {
		pending: new Set(t),
		done: /* @__PURE__ */ new Set()
	}, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(a);
}
function $r(e, t, n = !0) {
	var r;
	if (e.pending.size > 0) {
		r = /* @__PURE__ */ new Set();
		for (let t of e.pending.values()) for (let n of t) r.add(e.items.get(n).e);
	}
	for (var i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= oe, Jn(a, document.createDocumentFragment())) : Vn(t[i], n);
	}
}
var ei;
function Z(e, t, n, r, i, a = null) {
	var o = e, s = /* @__PURE__ */ new Map();
	if (t & 4) {
		var c = e;
		o = j ? N(/* @__PURE__ */ dn(c)) : c.appendChild(un());
	}
	j && Ie();
	var u = null, d = /* @__PURE__ */ zt(() => {
		var e = n();
		return l(e) ? e : e == null ? [] : f(e);
	}), p, m = /* @__PURE__ */ new Map(), h = !0;
	function g(e) {
		v.effect.f & 16384 || (v.pending.delete(e), v.fallback = u, ni(v, p, o, t, r), u !== null && (p.length === 0 ? u.f & 33554432 ? (u.f ^= oe, ii(u, null, o)) : Kn(u) : Wn(u, () => {
			u = null;
		})));
	}
	function _(e) {
		v.pending.delete(e);
	}
	var v = {
		effect: Fn(() => {
			p = G(d);
			var e = p.length;
			let c = !1;
			j && ze(o) === "[!" != (e === 0) && (o = Re(), N(o), Fe(!1), c = !0);
			for (var l = /* @__PURE__ */ new Set(), f = L, v = hn(), y = 0; y < e; y += 1) {
				j && M.nodeType === 8 && M.data === "]" && (o = M, c = !0, Fe(!1));
				var b = p[y], x = r(b, y), S = h ? null : s.get(x);
				S ? (S.v && Zt(S.v, b), S.i && Zt(S.i, y), v && f.unskip_effect(S.e)) : (S = ri(s, h ? o : ei ??= un(), b, x, y, i, t, n), h || (S.e.f |= oe), s.set(x, S)), l.add(x);
			}
			if (e === 0 && a && !u && (h ? u = Ln(() => a(o)) : (u = Ln(() => a(ei ??= un())), u.f |= oe)), e > l.size && ve("", "", ""), j && e > 0 && N(Re()), !h) if (m.set(f, l), v) {
				for (let [e, t] of s) l.has(e) || f.skip_effect(t.e);
				f.oncommit(g), f.ondiscard(_);
			} else g(f);
			c && Fe(!0), G(d);
		}),
		flags: t,
		items: s,
		pending: m,
		outrogroups: null,
		fallback: u
	};
	h = !1, j && (o = M);
}
function ti(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function ni(e, t, n, r, i) {
	var a = (r & 8) != 0, o = t.length, s = e.items, c = ti(e.effect.first), l, u = null, d, p = [], m = [], h, g, _, v;
	if (a) for (v = 0; v < o; v += 1) h = t[v], g = i(h, v), _ = s.get(g).e, _.f & 33554432 || (_.nodes?.a?.measure(), (d ??= /* @__PURE__ */ new Set()).add(_));
	for (v = 0; v < o; v += 1) {
		if (h = t[v], g = i(h, v), _ = s.get(g).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(_), t.done.delete(_);
		if (_.f & 8192 && (Kn(_), a && (_.nodes?.a?.unfix(), (d ??= /* @__PURE__ */ new Set()).delete(_))), _.f & 33554432) if (_.f ^= oe, _ === c) ii(_, null, n);
		else {
			var y = u ? u.next : c;
			_ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), ai(e, u, _), ai(e, _, y), ii(_, y, n), u = _, p = [], m = [], c = ti(u.next);
			continue;
		}
		if (_ !== c) {
			if (l !== void 0 && l.has(_)) {
				if (p.length < m.length) {
					var b = m[0], x;
					u = b.prev;
					var S = p[0], C = p[p.length - 1];
					for (x = 0; x < p.length; x += 1) ii(p[x], b, n);
					for (x = 0; x < m.length; x += 1) l.delete(m[x]);
					ai(e, S.prev, C.next), ai(e, u, S), ai(e, C, b), c = b, u = C, --v, p = [], m = [];
				} else l.delete(_), ii(_, c, n), ai(e, _.prev, _.next), ai(e, _, u === null ? e.effect.first : u.next), ai(e, u, _), u = _;
				continue;
			}
			for (p = [], m = []; c !== null && c !== _;) (l ??= /* @__PURE__ */ new Set()).add(c), m.push(c), c = ti(c.next);
			if (c === null) continue;
		}
		_.f & 33554432 || p.push(_), u = _, c = ti(_.next);
	}
	if (e.outrogroups !== null) {
		for (let t of e.outrogroups) t.pending.size === 0 && ($r(e, f(t.done)), e.outrogroups?.delete(t));
		e.outrogroups.size === 0 && (e.outrogroups = null);
	}
	if (c !== null || l !== void 0) {
		var w = [];
		if (l !== void 0) for (_ of l) _.f & 8192 || w.push(_);
		for (; c !== null;) !(c.f & 8192) && c !== e.fallback && w.push(c), c = ti(c.next);
		var T = w.length;
		if (T > 0) {
			var E = r & 4 && o === 0 ? n : null;
			if (a) {
				for (v = 0; v < T; v += 1) w[v].nodes?.a?.measure();
				for (v = 0; v < T; v += 1) w[v].nodes?.a?.fix();
			}
			Qr(e, w, E);
		}
	}
	a && Ze(() => {
		if (d !== void 0) for (_ of d) _.nodes?.a?.apply();
	});
}
function ri(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? Yt(n) : /* @__PURE__ */ Xt(n, !1, !1) : null, l = o & 2 ? Yt(i) : null;
	return {
		v: c,
		i: l,
		e: Ln(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function ii(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 33554432) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ fn(r);
		if (a.before(r), r === i) return;
		r = o;
	}
}
function ai(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function oi(e, t, n = !1, r = !1, i = !1, a = !1) {
	var o = e, s = "";
	if (n) {
		var c = e;
		j && (o = N(/* @__PURE__ */ dn(c)));
	}
	H(() => {
		var e = W;
		if (s === (s = t() ?? "")) {
			j && Ie();
			return;
		}
		if (n && !j) {
			e.nodes = null, c.innerHTML = s, s !== "" && Ur(/* @__PURE__ */ dn(c), c.lastChild);
			return;
		}
		if (e.nodes !== null && (Hn(e.nodes.start, e.nodes.end), e.nodes = null), s !== "") {
			if (j) {
				for (var a = M.data, l = Ie(), u = l; l !== null && (l.nodeType !== 8 || l.data !== "");) u = l, l = /* @__PURE__ */ fn(l);
				if (l === null) throw Me(), Oe;
				Ur(M, u), o = N(l);
				return;
			}
			var d = gn(r ? "svg" : i ? "math" : "template", r ? Ae : i ? je : void 0);
			d.innerHTML = s;
			var f = r || i ? d : d.content;
			if (Ur(/* @__PURE__ */ dn(f), f.lastChild), r || i) for (; /* @__PURE__ */ dn(f);) o.before(/* @__PURE__ */ dn(f));
			else o.before(f);
		}
	});
}
//#endregion
//#region node_modules/svelte/src/internal/client/dom/blocks/svelte-component.js
function si(e, t, n) {
	var r;
	j && (r = M, Ie());
	var i = new Xr(e);
	Fn(() => {
		var e = t() ?? null;
		if (j && ze(r) === "[" != (e !== null)) {
			var a = Re();
			N(a), i.anchor = a, Fe(!1), i.ensure(e, e && ((t) => n(t, e))), Fe(!0);
			return;
		}
		i.ensure(e, e && ((t) => n(t, e)));
	}, re);
}
//#endregion
//#region node_modules/svelte/src/internal/client/dom/elements/attachments.js
function ci(e, t) {
	var n = void 0, r;
	In(() => {
		n !== (n = t()) && (r &&= (Vn(r), null), n && (r = Ln(() => {
			Mn(() => n(e));
		})));
	});
}
//#endregion
//#region node_modules/clsx/dist/clsx.mjs
function li(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") if (Array.isArray(e)) {
		var i = e.length;
		for (t = 0; t < i; t++) e[t] && (n = li(e[t])) && (r && (r += " "), r += n);
	} else for (n in e) e[n] && (r && (r += " "), r += n);
	return r;
}
function ui() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = li(e)) && (r && (r += " "), r += t);
	return r;
}
//#endregion
//#region node_modules/svelte/src/internal/shared/attributes.js
function di(e) {
	return typeof e == "object" ? ui(e) : e ?? "";
}
var fi = [..." 	\n\r\f\xA0\v﻿"];
function pi(e, t, n) {
	var r = e == null ? "" : "" + e;
	if (t && (r = r ? r + " " + t : t), n) {
		for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
		else if (r.length) for (var a = i.length, o = 0; (o = r.indexOf(i, o)) >= 0;) {
			var s = o + a;
			(o === 0 || fi.includes(r[o - 1])) && (s === r.length || fi.includes(r[s])) ? r = (o === 0 ? "" : r.substring(0, o)) + r.substring(s + 1) : o = s;
		}
	}
	return r === "" ? null : r;
}
function mi(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function hi(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function gi(e, t) {
	if (t) {
		var n = "", r, i;
		if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
			e = String(e).replaceAll(/\s*\/\*.*?\*\/\s*/g, "").trim();
			var a = !1, o = 0, s = !1, c = [];
			r && c.push(...Object.keys(r).map(hi)), i && c.push(...Object.keys(i).map(hi));
			var l = 0, u = -1;
			let t = e.length;
			for (var d = 0; d < t; d++) {
				var f = e[d];
				if (s ? f === "/" && e[d - 1] === "*" && (s = !1) : a ? a === f && (a = !1) : f === "/" && e[d + 1] === "*" ? s = !0 : f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" && o--, !s && a === !1 && o === 0) {
					if (f === ":" && u === -1) u = d;
					else if (f === ";" || d === t - 1) {
						if (u !== -1) {
							var p = hi(e.substring(l, u).trim());
							if (!c.includes(p)) {
								f !== ";" && d++;
								var m = e.substring(l, d).trim();
								n += " " + m + ";";
							}
						}
						l = d + 1, u = -1;
					}
				}
			}
		}
		return r && (n += mi(r)), i && (n += mi(i, !0)), n = n.trim(), n === "" ? null : n;
	}
	return e == null ? null : String(e);
}
//#endregion
//#region node_modules/svelte/src/internal/client/dom/elements/class.js
function _i(e, t, n, r, i, a) {
	var o = e.__className;
	if (j || o !== n || o === void 0) {
		var s = pi(n, r, a);
		(!j || s !== e.getAttribute("class")) && (s == null ? e.removeAttribute("class") : t ? e.className = s : e.setAttribute("class", s)), e.__className = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && e.classList.toggle(c, l);
	}
	return a;
}
//#endregion
//#region node_modules/svelte/src/internal/client/dom/elements/style.js
function vi(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? e.style.removeProperty(i) : e.style.setProperty(i, a, r));
	}
}
function yi(e, t, n, r) {
	var i = e.__style;
	if (j || i !== t) {
		var a = gi(t, r);
		(!j || a !== e.getAttribute("style")) && (a == null ? e.removeAttribute("style") : e.style.cssText = a), e.__style = t;
	} else r && (Array.isArray(r) ? (vi(e, n?.[0], r[0]), vi(e, n?.[1], r[1], "important")) : vi(e, n, r));
	return r;
}
//#endregion
//#region node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function bi(e, t, n = !1) {
	if (e.multiple) {
		if (t == null) return;
		if (!l(t)) return Ne();
		for (var r of e.options) r.selected = t.includes(Ci(r));
		return;
	}
	for (r of e.options) if (rn(Ci(r), t)) {
		r.selected = !0;
		return;
	}
	(!n || t !== void 0) && (e.selectedIndex = -1);
}
function xi(e) {
	var t = new MutationObserver(() => {
		bi(e, e.__value);
	});
	t.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["value"]
	}), On(() => {
		t.disconnect();
	});
}
function Si(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet(), i = !0;
	Cn(e, "change", (t) => {
		var i = t ? "[selected]" : ":checked", a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(i), Ci);
		else {
			var o = e.querySelector(i) ?? e.querySelector("option:not([disabled])");
			a = o && Ci(o);
		}
		n(a), e.__value = a, L !== null && r.add(L);
	}), Mn(() => {
		var a = t();
		if (e === document.activeElement) {
			var o = Ue ? lt : L;
			if (r.has(o)) return;
		}
		if (bi(e, a, i), i && a === void 0) {
			var s = e.querySelector(":checked");
			s !== null && (a = Ci(s), n(a));
		}
		e.__value = a, i = !1;
	}), xi(e);
}
function Ci(e) {
	return "__value" in e ? e.__value : e.value;
}
//#endregion
//#region node_modules/svelte/src/internal/client/dom/elements/attributes.js
var wi = Symbol("class"), Ti = Symbol("style"), Ei = Symbol("is custom element"), Di = Symbol("is html"), Oi = he ? "link" : "LINK", ki = he ? "input" : "INPUT", Ai = he ? "option" : "OPTION", ji = he ? "select" : "SELECT";
function Mi(e) {
	if (j) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, e.hasAttribute("value")) {
					var n = e.value;
					Q(e, "value", null), e.value = n;
				}
				if (e.hasAttribute("checked")) {
					var r = e.checked;
					Q(e, "checked", null), e.checked = r;
				}
			}
		};
		e.__on_r = n, Ze(n), xn();
	}
}
function Ni(e, t) {
	var n = Li(e);
	n.checked !== (n.checked = t ?? void 0) && (e.checked = t);
}
function Pi(e, t) {
	t ? e.hasAttribute("selected") || e.setAttribute("selected", "") : e.removeAttribute("selected");
}
function Q(e, t, n, r) {
	var i = Li(e);
	j && (i[t] = e.getAttribute(t), t === "src" || t === "srcset" || t === "href" && e.nodeName === Oi) || i[t] !== (i[t] = n) && (t === "loading" && (e[pe] = n), n == null ? e.removeAttribute(t) : typeof n != "string" && zi(e).includes(t) ? e[t] = n : e.setAttribute(t, n));
}
function Fi(e, t, n, r, i = !1, a = !1) {
	if (j && i && e.nodeName === ki) {
		var o = e;
		(o.type === "checkbox" ? "defaultChecked" : "defaultValue") in n || Mi(o);
	}
	var s = Li(e), c = s[Ei], l = !s[Di];
	let u = j && c;
	u && Fe(!1);
	var d = t || {}, f = e.nodeName === Ai;
	for (var p in t) p in n || (n[p] = null);
	n.class ? n.class = di(n.class) : (r || n[wi]) && (n.class = null), n[Ti] && (n.style ??= null);
	var m = zi(e);
	for (let i in n) {
		let o = n[i];
		if (f && i === "value" && o == null) {
			e.value = e.__value = "", d[i] = o;
			continue;
		}
		if (i === "class") {
			_i(e, e.namespaceURI === "http://www.w3.org/1999/xhtml", o, r, t?.[wi], n[wi]), d[i] = o, d[wi] = n[wi];
			continue;
		}
		if (i === "style") {
			yi(e, o, t?.[Ti], n[Ti]), d[i] = o, d[Ti] = n[Ti];
			continue;
		}
		var h = d[i];
		if (!(o === h && !(o === void 0 && e.hasAttribute(i)))) {
			d[i] = o;
			var g = i[0] + i[1];
			if (g !== "$$") if (g === "on") {
				let t = {}, n = "$$" + i, r = i.slice(2);
				var _ = Tr(r);
				if (Cr(r) && (r = r.slice(0, -7), t.capture = !0), !_ && h) {
					if (o != null) continue;
					e.removeEventListener(r, d[n], t), d[n] = null;
				}
				if (_) K(r, e, o), Lr([r]);
				else if (o != null) {
					function a(e) {
						d[i].call(this, e);
					}
					d[n] = Fr(r, e, a, t);
				}
			} else if (i === "style") Q(e, i, o);
			else if (i === "autofocus") vn(e, !!o);
			else if (!c && (i === "__value" || i === "value" && o != null)) e.value = e.__value = o;
			else if (i === "selected" && f) Pi(e, o);
			else {
				var v = i;
				l || (v = Or(v));
				var y = v === "defaultValue" || v === "defaultChecked";
				if (o == null && !c && !y) if (s[i] = null, v === "value" || v === "checked") {
					let n = e, r = t === void 0;
					if (v === "value") {
						let e = n.defaultValue;
						n.removeAttribute(v), n.defaultValue = e, n.value = n.__value = r ? e : null;
					} else {
						let e = n.defaultChecked;
						n.removeAttribute(v), n.defaultChecked = e, n.checked = r ? e : !1;
					}
				} else e.removeAttribute(i);
				else y || m.includes(v) && (c || typeof o != "string") ? (e[v] = o, v in s && (s[v] = A)) : typeof o != "function" && Q(e, v, o, a);
			}
		}
	}
	return u && Fe(!0), d;
}
function Ii(e, t, n = [], r = [], i = [], a, o = !1, s = !1) {
	Mt(i, n, r, (n) => {
		var r = void 0, i = {}, c = e.nodeName === ji, l = !1;
		if (In(() => {
			var u = t(...n.map(G)), d = Fi(e, r, u, a, o, s);
			l && c && "value" in u && bi(e, u.value);
			for (let e of Object.getOwnPropertySymbols(i)) u[e] || Vn(i[e]);
			for (let t of Object.getOwnPropertySymbols(u)) {
				var f = u[t];
				t.description === "@attach" && (!r || f !== r[t]) && (i[t] && Vn(i[t]), i[t] = Ln(() => ci(e, () => f))), d[t] = f;
			}
			r = d;
		}), c) {
			var u = e;
			Mn(() => {
				bi(u, r.value, !0), xi(u);
			});
		}
		l = !0;
	});
}
function Li(e) {
	return e.__attributes ??= {
		[Ei]: e.nodeName.includes("-"),
		[Di]: e.namespaceURI === ke
	};
}
var Ri = /* @__PURE__ */ new Map();
function zi(e) {
	var t = e.getAttribute("is") || e.nodeName, n = Ri.get(t);
	if (n) return n;
	Ri.set(t, n = []);
	for (var r, i = e, a = Element.prototype; a !== i;) {
		for (var o in r = h(i), r) r[o].set && n.push(o);
		i = v(i);
	}
	return n;
}
//#endregion
//#region node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
function Bi(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	Cn(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = Wi(e) ? Gi(a) : a, n(a), L !== null && r.add(L), await yr(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (j && e.defaultValue !== e.value || Sr(t) == null && e.value) && (n(Wi(e) ? Gi(e.value) : e.value), L !== null && r.add(L)), Pn(() => {
		var n = t();
		if (e === document.activeElement) {
			var i = Ue ? lt : L;
			if (r.has(i)) return;
		}
		Wi(e) && n === Gi(e.value) || e.type === "date" && !n && !e.value || n !== e.value && (e.value = n ?? "");
	});
}
var Vi = /* @__PURE__ */ new Set();
function Hi(e, t, n, r, i = r) {
	var a = n.getAttribute("type") === "checkbox", o = e;
	let s = !1;
	if (t !== null) for (var c of t) o = o[c] ??= [];
	o.push(n), Cn(n, "change", () => {
		var e = n.__value;
		a && (e = Ui(o, e, n.checked)), i(e);
	}, () => i(a ? [] : null)), Pn(() => {
		var e = r();
		if (j && n.defaultChecked !== n.checked) {
			s = !0;
			return;
		}
		a ? (e ||= [], n.checked = e.includes(n.__value)) : n.checked = rn(n.__value, e);
	}), On(() => {
		var e = o.indexOf(n);
		e !== -1 && o.splice(e, 1);
	}), Vi.has(o) || (Vi.add(o), Ze(() => {
		o.sort((e, t) => e.compareDocumentPosition(t) === 4 ? -1 : 1), Vi.delete(o);
	})), Ze(() => {
		if (s) {
			var e = a ? Ui(o, e, n.checked) : o.find((e) => e.checked)?.__value;
			i(e);
		}
	});
}
function Ui(e, t, n) {
	for (var r = /* @__PURE__ */ new Set(), i = 0; i < e.length; i += 1) e[i].checked && r.add(e[i].__value);
	return n || r.delete(t), Array.from(r);
}
function Wi(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function Gi(e) {
	return e === "" ? null : +e;
}
//#endregion
//#region node_modules/svelte/src/internal/client/dom/elements/bindings/this.js
function Ki(e, t) {
	return e === t || e?.[de] === t;
}
function qi(e = {}, t, n, r) {
	var i = F.r, a = W;
	return Mn(() => {
		var o, s;
		return Pn(() => {
			o = s, s = r?.() || [], Sr(() => {
				e !== n(...s) && (t(e, ...s), o && Ki(n(...o), e) && t(null, ...o));
			});
		}), () => {
			let r = a;
			for (; r !== i && r.parent !== null && r.parent.f & 33554432;) r = r.parent;
			let o = () => {
				s && Ki(n(...s), e) && t(null, ...s);
			}, c = r.teardown;
			r.teardown = () => {
				o(), c?.();
			};
		};
	}), e;
}
//#endregion
//#region node_modules/svelte/src/internal/client/reactivity/props.js
var Ji = {
	get(e, t) {
		let n = e.props.length;
		for (; n--;) {
			let r = e.props[n];
			if (b(r) && (r = r()), typeof r == "object" && r && t in r) return r[t];
		}
	},
	set(e, t, n) {
		let r = e.props.length;
		for (; r--;) {
			let i = e.props[r];
			b(i) && (i = i());
			let a = m(i, t);
			if (a && a.set) return a.set(n), !0;
		}
		return !1;
	},
	getOwnPropertyDescriptor(e, t) {
		let n = e.props.length;
		for (; n--;) {
			let r = e.props[n];
			if (b(r) && (r = r()), typeof r == "object" && r && t in r) {
				let e = m(r, t);
				return e && !e.configurable && (e.configurable = !0), e;
			}
		}
	},
	has(e, t) {
		if (t === de || t === fe) return !1;
		for (let n of e.props) if (b(n) && (n = n()), n != null && t in n) return !0;
		return !1;
	},
	ownKeys(e) {
		let t = [];
		for (let n of e.props) if (b(n) && (n = n()), n) {
			for (let e in n) t.includes(e) || t.push(e);
			for (let e of Object.getOwnPropertySymbols(n)) t.includes(e) || t.push(e);
		}
		return t;
	}
};
function Yi(...e) {
	return new Proxy({ props: e }, Ji);
}
function Xi(e, t, n, r) {
	var i = !We || (n & 2) != 0, a = (n & 8) != 0, o = (n & 16) != 0, s = r, c = !0, l = () => (c && (c = !1, s = o ? Sr(r) : r), s);
	let u;
	if (a) {
		var d = de in e || fe in e;
		u = m(e, t)?.set ?? (d && t in e ? (n) => e[t] = n : void 0);
	}
	var f, p = !1;
	a ? [f, p] = st(() => e[t]) : f = e[t], f === void 0 && r !== void 0 && (f = l(), u && (i && Ce(t), u(f)));
	var h = i ? () => {
		var n = e[t];
		return n === void 0 ? l() : (c = !0, n);
	} : () => {
		var n = e[t];
		return n !== void 0 && (s = void 0), n === void 0 ? s : n;
	};
	if (i && !(n & 4)) return h;
	if (u) {
		var g = e.$$legacy;
		return (function(e, t) {
			return arguments.length > 0 ? ((!i || !t || g || p) && u(t ? h() : e), e) : h();
		});
	}
	var _ = !1, v = (n & 1 ? It : zt)(() => (_ = !1, h()));
	a && G(v);
	var y = W;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? G(v) : i && a ? tn(e) : e;
			return z(v, n), _ = !0, s !== void 0 && (s = n), e;
		}
		return Zn && _ || y.f & 16384 ? v.v : G(v);
	});
}
function Zi(e) {
	F === null && ge("onMount"), We && F.l !== null ? Qi(F).m.push(e) : kn(() => {
		let t = Sr(e);
		if (typeof t == "function") return t;
	});
}
function Qi(e) {
	var t = e.l;
	return t.u ??= {
		a: [],
		b: [],
		m: []
	};
}
//#endregion
//#region node_modules/svelte/src/internal/disclose-version.js
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
//#endregion
//#region src/lib/api.svelte.ts
var $i = /* @__PURE__ */ c((/* @__PURE__ */ o(((e, t) => {
	(function() {
		var e = {
			de_DE: {
				identifier: "de-DE",
				days: [
					"Sonntag",
					"Montag",
					"Dienstag",
					"Mittwoch",
					"Donnerstag",
					"Freitag",
					"Samstag"
				],
				shortDays: [
					"So",
					"Mo",
					"Di",
					"Mi",
					"Do",
					"Fr",
					"Sa"
				],
				months: [
					"Januar",
					"Februar",
					"März",
					"April",
					"Mai",
					"Juni",
					"Juli",
					"August",
					"September",
					"Oktober",
					"November",
					"Dezember"
				],
				shortMonths: [
					"Jan",
					"Feb",
					"Mär",
					"Apr",
					"Mai",
					"Jun",
					"Jul",
					"Aug",
					"Sep",
					"Okt",
					"Nov",
					"Dez"
				],
				AM: "AM",
				PM: "PM",
				am: "am",
				pm: "pm",
				formats: {
					c: "%a %d %b %Y %X %Z",
					D: "%d.%m.%Y",
					F: "%Y-%m-%d",
					R: "%H:%M",
					r: "%I:%M:%S %p",
					T: "%H:%M:%S",
					v: "%e-%b-%Y",
					X: "%T",
					x: "%D"
				}
			},
			en_CA: {
				identifier: "en-CA",
				days: [
					"Sunday",
					"Monday",
					"Tuesday",
					"Wednesday",
					"Thursday",
					"Friday",
					"Saturday"
				],
				shortDays: [
					"Sun",
					"Mon",
					"Tue",
					"Wed",
					"Thu",
					"Fri",
					"Sat"
				],
				months: [
					"January",
					"February",
					"March",
					"April",
					"May",
					"June",
					"July",
					"August",
					"September",
					"October",
					"November",
					"December"
				],
				shortMonths: [
					"Jan",
					"Feb",
					"Mar",
					"Apr",
					"May",
					"Jun",
					"Jul",
					"Aug",
					"Sep",
					"Oct",
					"Nov",
					"Dec"
				],
				ordinalSuffixes: /* @__PURE__ */ "st.nd.rd.th.th.th.th.th.th.th.th.th.th.th.th.th.th.th.th.th.st.nd.rd.th.th.th.th.th.th.th.st".split("."),
				AM: "AM",
				PM: "PM",
				am: "am",
				pm: "pm",
				formats: {
					c: "%a %d %b %Y %X %Z",
					D: "%d/%m/%y",
					F: "%Y-%m-%d",
					R: "%H:%M",
					r: "%I:%M:%S %p",
					T: "%H:%M:%S",
					v: "%e-%b-%Y",
					X: "%r",
					x: "%D"
				}
			},
			en_US: {
				identifier: "en-US",
				days: [
					"Sunday",
					"Monday",
					"Tuesday",
					"Wednesday",
					"Thursday",
					"Friday",
					"Saturday"
				],
				shortDays: [
					"Sun",
					"Mon",
					"Tue",
					"Wed",
					"Thu",
					"Fri",
					"Sat"
				],
				months: [
					"January",
					"February",
					"March",
					"April",
					"May",
					"June",
					"July",
					"August",
					"September",
					"October",
					"November",
					"December"
				],
				shortMonths: [
					"Jan",
					"Feb",
					"Mar",
					"Apr",
					"May",
					"Jun",
					"Jul",
					"Aug",
					"Sep",
					"Oct",
					"Nov",
					"Dec"
				],
				ordinalSuffixes: /* @__PURE__ */ "st.nd.rd.th.th.th.th.th.th.th.th.th.th.th.th.th.th.th.th.th.st.nd.rd.th.th.th.th.th.th.th.st".split("."),
				AM: "AM",
				PM: "PM",
				am: "am",
				pm: "pm",
				formats: {
					c: "%a %d %b %Y %X %Z",
					D: "%m/%d/%y",
					F: "%Y-%m-%d",
					R: "%H:%M",
					r: "%I:%M:%S %p",
					T: "%H:%M:%S",
					v: "%e-%b-%Y",
					X: "%r",
					x: "%D"
				}
			},
			es_MX: {
				identifier: "es-MX",
				days: [
					"domingo",
					"lunes",
					"martes",
					"miércoles",
					"jueves",
					"viernes",
					"sábado"
				],
				shortDays: [
					"dom",
					"lun",
					"mar",
					"mié",
					"jue",
					"vie",
					"sáb"
				],
				months: [
					"enero",
					"febrero",
					"marzo",
					"abril",
					"mayo",
					"junio",
					"julio",
					"agosto",
					"septiembre",
					"octubre",
					"noviembre",
					"diciembre"
				],
				shortMonths: [
					"ene",
					"feb",
					"mar",
					"abr",
					"may",
					"jun",
					"jul",
					"ago",
					"sep",
					"oct",
					"nov",
					"dic"
				],
				AM: "AM",
				PM: "PM",
				am: "am",
				pm: "pm",
				formats: {
					c: "%a %d %b %Y %X %Z",
					D: "%d/%m/%Y",
					F: "%Y-%m-%d",
					R: "%H:%M",
					r: "%I:%M:%S %p",
					T: "%H:%M:%S",
					v: "%e-%b-%Y",
					X: "%T",
					x: "%D"
				}
			},
			fr_FR: {
				identifier: "fr-FR",
				days: [
					"dimanche",
					"lundi",
					"mardi",
					"mercredi",
					"jeudi",
					"vendredi",
					"samedi"
				],
				shortDays: [
					"dim.",
					"lun.",
					"mar.",
					"mer.",
					"jeu.",
					"ven.",
					"sam."
				],
				months: [
					"janvier",
					"février",
					"mars",
					"avril",
					"mai",
					"juin",
					"juillet",
					"août",
					"septembre",
					"octobre",
					"novembre",
					"décembre"
				],
				shortMonths: [
					"janv.",
					"févr.",
					"mars",
					"avril",
					"mai",
					"juin",
					"juil.",
					"août",
					"sept.",
					"oct.",
					"nov.",
					"déc."
				],
				AM: "AM",
				PM: "PM",
				am: "am",
				pm: "pm",
				formats: {
					c: "%a %d %b %Y %X %Z",
					D: "%d/%m/%Y",
					F: "%Y-%m-%d",
					R: "%H:%M",
					r: "%I:%M:%S %p",
					T: "%H:%M:%S",
					v: "%e-%b-%Y",
					X: "%T",
					x: "%D"
				}
			},
			it_IT: {
				identifier: "it-IT",
				days: [
					"domenica",
					"lunedì",
					"martedì",
					"mercoledì",
					"giovedì",
					"venerdì",
					"sabato"
				],
				shortDays: [
					"dom",
					"lun",
					"mar",
					"mer",
					"gio",
					"ven",
					"sab"
				],
				months: [
					"gennaio",
					"febbraio",
					"marzo",
					"aprile",
					"maggio",
					"giugno",
					"luglio",
					"agosto",
					"settembre",
					"ottobre",
					"novembre",
					"dicembre"
				],
				shortMonths: [
					"gen",
					"feb",
					"mar",
					"apr",
					"mag",
					"giu",
					"lug",
					"ago",
					"set",
					"ott",
					"nov",
					"dic"
				],
				AM: "AM",
				PM: "PM",
				am: "am",
				pm: "pm",
				formats: {
					c: "%a %d %b %Y %X %Z",
					D: "%d/%m/%Y",
					F: "%Y-%m-%d",
					R: "%H:%M",
					r: "%I:%M:%S %p",
					T: "%H:%M:%S",
					v: "%e-%b-%Y",
					X: "%T",
					x: "%D"
				}
			},
			nl_NL: {
				identifier: "nl-NL",
				days: [
					"zondag",
					"maandag",
					"dinsdag",
					"woensdag",
					"donderdag",
					"vrijdag",
					"zaterdag"
				],
				shortDays: [
					"zo",
					"ma",
					"di",
					"wo",
					"do",
					"vr",
					"za"
				],
				months: [
					"januari",
					"februari",
					"maart",
					"april",
					"mei",
					"juni",
					"juli",
					"augustus",
					"september",
					"oktober",
					"november",
					"december"
				],
				shortMonths: [
					"jan",
					"feb",
					"mrt",
					"apr",
					"mei",
					"jun",
					"jul",
					"aug",
					"sep",
					"okt",
					"nov",
					"dec"
				],
				AM: "AM",
				PM: "PM",
				am: "am",
				pm: "pm",
				formats: {
					c: "%a %d %b %Y %X %Z",
					D: "%d-%m-%y",
					F: "%Y-%m-%d",
					R: "%H:%M",
					r: "%I:%M:%S %p",
					T: "%H:%M:%S",
					v: "%e-%b-%Y",
					X: "%T",
					x: "%D"
				}
			},
			pt_BR: {
				identifier: "pt-BR",
				days: [
					"domingo",
					"segunda",
					"terça",
					"quarta",
					"quinta",
					"sexta",
					"sábado"
				],
				shortDays: [
					"Dom",
					"Seg",
					"Ter",
					"Qua",
					"Qui",
					"Sex",
					"Sáb"
				],
				months: [
					"janeiro",
					"fevereiro",
					"março",
					"abril",
					"maio",
					"junho",
					"julho",
					"agosto",
					"setembro",
					"outubro",
					"novembro",
					"dezembro"
				],
				shortMonths: [
					"Jan",
					"Fev",
					"Mar",
					"Abr",
					"Mai",
					"Jun",
					"Jul",
					"Ago",
					"Set",
					"Out",
					"Nov",
					"Dez"
				],
				AM: "AM",
				PM: "PM",
				am: "am",
				pm: "pm",
				formats: {
					c: "%a %d %b %Y %X %Z",
					D: "%d-%m-%Y",
					F: "%Y-%m-%d",
					R: "%H:%M",
					r: "%I:%M:%S %p",
					T: "%H:%M:%S",
					v: "%e-%b-%Y",
					X: "%T",
					x: "%D"
				}
			},
			ru_RU: {
				identifier: "ru-RU",
				days: [
					"Воскресенье",
					"Понедельник",
					"Вторник",
					"Среда",
					"Четверг",
					"Пятница",
					"Суббота"
				],
				shortDays: [
					"Вс",
					"Пн",
					"Вт",
					"Ср",
					"Чт",
					"Пт",
					"Сб"
				],
				months: [
					"Январь",
					"Февраль",
					"Март",
					"Апрель",
					"Май",
					"Июнь",
					"Июль",
					"Август",
					"Сентябрь",
					"Октябрь",
					"Ноябрь",
					"Декабрь"
				],
				shortMonths: [
					"янв",
					"фев",
					"мар",
					"апр",
					"май",
					"июн",
					"июл",
					"авг",
					"сен",
					"окт",
					"ноя",
					"дек"
				],
				AM: "AM",
				PM: "PM",
				am: "am",
				pm: "pm",
				formats: {
					c: "%a %d %b %Y %X",
					D: "%d.%m.%y",
					F: "%Y-%m-%d",
					R: "%H:%M",
					r: "%I:%M:%S %p",
					T: "%H:%M:%S",
					v: "%e-%b-%Y",
					X: "%T",
					x: "%D"
				}
			},
			tr_TR: {
				identifier: "tr-TR",
				days: [
					"Pazar",
					"Pazartesi",
					"Salı",
					"Çarşamba",
					"Perşembe",
					"Cuma",
					"Cumartesi"
				],
				shortDays: [
					"Paz",
					"Pzt",
					"Sal",
					"Çrş",
					"Prş",
					"Cum",
					"Cts"
				],
				months: [
					"Ocak",
					"Şubat",
					"Mart",
					"Nisan",
					"Mayıs",
					"Haziran",
					"Temmuz",
					"Ağustos",
					"Eylül",
					"Ekim",
					"Kasım",
					"Aralık"
				],
				shortMonths: [
					"Oca",
					"Şub",
					"Mar",
					"Nis",
					"May",
					"Haz",
					"Tem",
					"Ağu",
					"Eyl",
					"Eki",
					"Kas",
					"Ara"
				],
				AM: "ÖÖ",
				PM: "ÖS",
				am: "ÖÖ",
				pm: "ÖS",
				formats: {
					c: "%a %d %b %Y %X %Z",
					D: "%d-%m-%Y",
					F: "%Y-%m-%d",
					R: "%H:%M",
					r: "%I:%M:%S %p",
					T: "%H:%M:%S",
					v: "%e-%b-%Y",
					X: "%T",
					x: "%D"
				}
			},
			zh_CN: {
				identifier: "zh-CN",
				days: [
					"星期日",
					"星期一",
					"星期二",
					"星期三",
					"星期四",
					"星期五",
					"星期六"
				],
				shortDays: [
					"日",
					"一",
					"二",
					"三",
					"四",
					"五",
					"六"
				],
				months: [
					"一月",
					"二月",
					"三月",
					"四月",
					"五月",
					"六月",
					"七月",
					"八月",
					"九月",
					"十月",
					"十一月",
					"十二月"
				],
				shortMonths: [
					"一月",
					"二月",
					"三月",
					"四月",
					"五月",
					"六月",
					"七月",
					"八月",
					"九月",
					"十月",
					"十一月",
					"十二月"
				],
				AM: "上午",
				PM: "下午",
				am: "上午",
				pm: "下午",
				formats: {
					c: "%a %d %b %Y %X %Z",
					D: "%d/%m/%y",
					F: "%Y-%m-%d",
					R: "%H:%M",
					r: "%I:%M:%S %p",
					T: "%H:%M:%S",
					v: "%e-%b-%Y",
					X: "%r",
					x: "%D"
				}
			}
		}, n = e.en_US, r = new o(n, 0, !1), i = t !== void 0, a;
		i ? a = t.exports = r : (a = function() {
			return this || (0, eval)("this");
		}(), a.strftime = r), typeof Date.now != "function" && (Date.now = function() {
			return +/* @__PURE__ */ new Date();
		});
		function o(t, r, i) {
			var a = t || n, m = r || 0, h = i || !1, _ = 0, v;
			function y(e, t) {
				var n;
				if (!t) {
					var r = Date.now();
					r > _ ? (_ = r, v = new Date(_), n = _, h && (v = new Date(_ + f(v) + m))) : n = _, t = v;
				} else if (n = t.getTime(), h) {
					var i = f(t);
					if (t = new Date(n + i + m), f(t) !== i) {
						var o = f(t);
						t = new Date(n + o + m);
					}
				}
				return b(e, t, a, n);
			}
			function b(e, t, n, r) {
				for (var i = "", a = null, o = !1, f = e.length, _ = !1, v = 0; v < f; v++) {
					var y = e.charCodeAt(v);
					if (o === !0) {
						if (y === 45) {
							a = "";
							continue;
						} else if (y === 95) {
							a = " ";
							continue;
						} else if (y === 48) {
							a = "0";
							continue;
						} else if (y === 58) {
							_ && g("[WARNING] detected use of unsupported %:: or %::: modifiers to strftime"), _ = !0;
							continue;
						}
						switch (y) {
							case 37:
								i += "%";
								break;
							case 65:
								i += n.days[t.getDay()];
								break;
							case 66:
								i += n.months[t.getMonth()];
								break;
							case 67:
								i += s(Math.floor(t.getFullYear() / 100), a);
								break;
							case 68:
								i += b(n.formats.D, t, n, r);
								break;
							case 70:
								i += b(n.formats.F, t, n, r);
								break;
							case 72:
								i += s(t.getHours(), a);
								break;
							case 73:
								i += s(l(t.getHours()), a);
								break;
							case 76:
								i += c(Math.floor(r % 1e3));
								break;
							case 77:
								i += s(t.getMinutes(), a);
								break;
							case 80:
								i += t.getHours() < 12 ? n.am : n.pm;
								break;
							case 82:
								i += b(n.formats.R, t, n, r);
								break;
							case 83:
								i += s(t.getSeconds(), a);
								break;
							case 84:
								i += b(n.formats.T, t, n, r);
								break;
							case 85:
								i += s(u(t, "sunday"), a);
								break;
							case 87:
								i += s(u(t, "monday"), a);
								break;
							case 88:
								i += b(n.formats.X, t, n, r);
								break;
							case 89:
								i += t.getFullYear();
								break;
							case 90:
								if (h && m === 0) i += "GMT";
								else {
									var x = p(t);
									i += x || "";
								}
								break;
							case 97:
								i += n.shortDays[t.getDay()];
								break;
							case 98:
								i += n.shortMonths[t.getMonth()];
								break;
							case 99:
								i += b(n.formats.c, t, n, r);
								break;
							case 100:
								i += s(t.getDate(), a);
								break;
							case 101:
								i += s(t.getDate(), a ?? " ");
								break;
							case 104:
								i += n.shortMonths[t.getMonth()];
								break;
							case 106:
								var S = new Date(t.getFullYear(), 0, 1), C = Math.ceil((t.getTime() - S.getTime()) / (1e3 * 60 * 60 * 24));
								i += c(C);
								break;
							case 107:
								i += s(t.getHours(), a ?? " ");
								break;
							case 108:
								i += s(l(t.getHours()), a ?? " ");
								break;
							case 109:
								i += s(t.getMonth() + 1, a);
								break;
							case 110:
								i += "\n";
								break;
							case 111:
								var C = t.getDate();
								n.ordinalSuffixes ? i += String(C) + (n.ordinalSuffixes[C - 1] || d(C)) : i += String(C) + d(C);
								break;
							case 112:
								i += t.getHours() < 12 ? n.AM : n.PM;
								break;
							case 114:
								i += b(n.formats.r, t, n, r);
								break;
							case 115:
								i += Math.floor(r / 1e3);
								break;
							case 116:
								i += "	";
								break;
							case 117:
								var C = t.getDay();
								i += C === 0 ? 7 : C;
								break;
							case 118:
								i += b(n.formats.v, t, n, r);
								break;
							case 119:
								i += t.getDay();
								break;
							case 120:
								i += b(n.formats.x, t, n, r);
								break;
							case 121:
								i += s(t.getFullYear() % 100, a);
								break;
							case 122:
								if (h && m === 0) i += _ ? "+00:00" : "+0000";
								else {
									var w = m === 0 ? -t.getTimezoneOffset() : m / (60 * 1e3), T = w < 0 ? "-" : "+", E = _ ? ":" : "", D = Math.floor(Math.abs(w / 60)), O = Math.abs(w % 60);
									i += T + s(D) + E + s(O);
								}
								break;
							default:
								o && (i += "%"), i += e[v];
								break;
						}
						a = null, o = !1;
						continue;
					}
					if (y === 37) {
						o = !0;
						continue;
					}
					i += e[v];
				}
				return i;
			}
			var x = y;
			return x.localize = function(e) {
				return new o(e || a, m, h);
			}, x.localizeByIdentifier = function(t) {
				var n = e[t];
				return n ? x.localize(n) : (g("[WARNING] No locale found with identifier \"" + t + "\"."), x);
			}, x.timezone = function(e) {
				var t = m, n = h, r = typeof e;
				if (r === "number" || r === "string") if (n = !0, r === "string") {
					var i = e[0] === "-" ? -1 : 1, s = parseInt(e.slice(1, 3), 10), c = parseInt(e.slice(3, 5), 10);
					t = i * (60 * s + c) * 60 * 1e3;
				} else r === "number" && (t = e * 60 * 1e3);
				return new o(a, t, n);
			}, x.utc = function() {
				return new o(a, m, !0);
			}, x;
		}
		function s(e, t) {
			return t === "" || e > 9 ? "" + e : (t ??= "0", t + e);
		}
		function c(e) {
			return e > 99 ? e : e > 9 ? "0" + e : "00" + e;
		}
		function l(e) {
			return e === 0 ? 12 : e > 12 ? e - 12 : e;
		}
		function u(e, t) {
			t ||= "sunday";
			var n = e.getDay();
			t === "monday" && (n === 0 ? n = 6 : n--);
			var r = Date.UTC(e.getFullYear(), 0, 1), i = Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()), a = (Math.floor((i - r) / 864e5) + 7 - n) / 7;
			return Math.floor(a);
		}
		function d(e) {
			var t = e % 10, n = e % 100;
			if (n >= 11 && n <= 13 || t === 0 || t >= 4) return "th";
			switch (t) {
				case 1: return "st";
				case 2: return "nd";
				case 3: return "rd";
			}
		}
		function f(e) {
			return (e.getTimezoneOffset() || 0) * 6e4;
		}
		function p(e, t) {
			return m(e, t) || h(e);
		}
		function m(e, t) {
			if (t == null) return null;
			var n = e.toLocaleString(t, { timeZoneName: "short" }).match(/\s([\w]+)$/);
			return n && n[1];
		}
		function h(e) {
			var t = e.toString().match(/\(([\w\s]+)\)/);
			return t && t[1];
		}
		function g(e) {
			typeof console < "u" && typeof console.warn == "function" && console.warn(e);
		}
	})();
})))()), ea = /* @__PURE__ */ R(!1), $ = new class {
	constructor(e) {
		if (this.sk = "", this.fetchFn = e || (typeof window < "u" ? fetch.bind(window) : fetch), typeof document < "u") {
			let e = document.querySelector("meta[name=\"csrf-token\"]");
			e && (this.sk = e.content);
		}
	}
	get loading() {
		return G(ea);
	}
	async request(e, t = {}) {
		z(ea, !0);
		try {
			let n = new URL(e, window.location.origin);
			t.params && Object.entries(t.params).forEach(([e, t]) => {
				n.searchParams.append(e, String(t));
			});
			let r = new Headers(t.headers || {});
			r.set("X-Requested-With", "fetch");
			let i, a = t.body;
			t.method && [
				"POST",
				"PUT",
				"PATCH",
				"DELETE"
			].includes(t.method.toUpperCase()) ? a instanceof FormData ? (a.set("sk", this.sk), i = a) : a && typeof a == "object" && !(a instanceof Blob) && !(a instanceof ArrayBuffer) && !(a instanceof URLSearchParams) && !ArrayBuffer.isView(a) ? (r.set("Content-Type", "application/json"), i = JSON.stringify(a)) : i = a : i = a;
			let o = await this.fetchFn(n.toString(), {
				...t,
				headers: r,
				body: i
			});
			if (!o.ok) throw Error(`API Error: ${o.status} ${o.statusText}`);
			return await o.json();
		} finally {
			z(ea, !1);
		}
	}
	get(e, t) {
		return this.request(e, {
			method: "GET",
			params: t
		});
	}
	post(e, t) {
		return this.request(e, {
			method: "POST",
			body: t
		});
	}
	get skValue() {
		return this.sk;
	}
}(), ta = "public", na = "draft", ra = "scheduled", ia = "reserved", aa = ta, oa = na, sa = ra, ca = ia, la = (e, t = x) => {
	var n = ua(), r = B(n, !0);
	P(n), H(() => {
		_i(n, 1, `status status-${t().status ?? ""}`, "svelte-13s7gu4"), Y(r, t().status);
	}), J(e, n);
}, ua = /* @__PURE__ */ q("<span> </span>"), da = /* @__PURE__ */ q("<time class=\"svelte-13s7gu4\"> </time>"), fa = /* @__PURE__ */ q("<button type=\"button\"> </button>"), pa = /* @__PURE__ */ q("<div class=\"status-banner svelte-13s7gu4\" role=\"status\" aria-live=\"polite\"><span class=\"svelte-13s7gu4\"> </span> <button type=\"button\" class=\"banner-close svelte-13s7gu4\" aria-label=\"通知を閉じる\">✕</button></div>"), ma = /* @__PURE__ */ q("<div class=\"loading-spinner-container svelte-13s7gu4\"><div class=\"loading-spinner svelte-13s7gu4\"></div></div>"), ha = /* @__PURE__ */ q("<tr class=\"svelte-13s7gu4\"><td class=\"svelte-13s7gu4\"> </td><td class=\"date svelte-13s7gu4\"> </td><td class=\"svelte-13s7gu4\"><!></td><td class=\"svelte-13s7gu4\"><div class=\"title svelte-13s7gu4\"> </div> <div class=\"path svelte-13s7gu4\"><a target=\"_blank\" class=\"svelte-13s7gu4\"> </a></div></td><td class=\"small svelte-13s7gu4\"> </td><td class=\"time svelte-13s7gu4\"><!></td><td class=\"time svelte-13s7gu4\"><!></td><td class=\"time svelte-13s7gu4\"><!></td><td class=\"svelte-13s7gu4\"><button type=\"button\" class=\"edit-btn svelte-13s7gu4\">編集</button></td></tr>"), ga = /* @__PURE__ */ q("<div class=\"overlay svelte-13s7gu4\"><div class=\"loading-spinner svelte-13s7gu4\"></div></div>"), _a = /* @__PURE__ */ q("<table class=\"svelte-13s7gu4\"><thead class=\"svelte-13s7gu4\"><tr class=\"svelte-13s7gu4\"><th class=\"svelte-13s7gu4\">ID</th><th class=\"svelte-13s7gu4\">日付</th><th class=\"svelte-13s7gu4\">ステータス</th><th class=\"svelte-13s7gu4\">タイトル / パス</th><th class=\"svelte-13s7gu4\">形式</th><th class=\"svelte-13s7gu4\">作成</th><th class=\"svelte-13s7gu4\">更新</th><th class=\"svelte-13s7gu4\">公開</th><th class=\"svelte-13s7gu4\">操作</th></tr></thead><tbody class=\"svelte-13s7gu4\"></tbody></table> <!>", 1), va = /* @__PURE__ */ q("<div class=\"dialog-body loading-spinner-container svelte-13s7gu4\"><div class=\"loading-spinner svelte-13s7gu4\"></div></div>"), ya = /* @__PURE__ */ q("<div class=\"dialog-body svelte-13s7gu4\"><p class=\"error-message svelte-13s7gu4\" role=\"alert\"> </p> <div class=\"dialog-footer svelte-13s7gu4\"><button type=\"button\" class=\"cancel-btn svelte-13s7gu4\">閉じる</button> <button type=\"button\" class=\"submit-btn svelte-13s7gu4\">再試行</button></div></div>"), ba = /* @__PURE__ */ q("<div class=\"dialog-body svelte-13s7gu4\"><p class=\"empty-message svelte-13s7gu4\">「公開を遅延 (scheduled)」状態のエントリはありません。</p> <div class=\"dialog-footer svelte-13s7gu4\"><button type=\"button\" class=\"cancel-btn svelte-13s7gu4\">閉じる</button></div></div>"), xa = /* @__PURE__ */ q("<button type=\"button\"> </button>"), Sa = /* @__PURE__ */ q("<div class=\"error-message svelte-13s7gu4\" role=\"alert\" aria-live=\"polite\"> </div>"), Ca = /* @__PURE__ */ q("<tr><td class=\"col-check svelte-13s7gu4\"><input type=\"checkbox\" class=\"svelte-13s7gu4\"/></td><td class=\"svelte-13s7gu4\"> </td><td class=\"svelte-13s7gu4\"><div class=\"title svelte-13s7gu4\"> </div> <div class=\"path svelte-13s7gu4\"> </div></td><td class=\"time svelte-13s7gu4\"><!></td><td class=\"time postponed-time svelte-13s7gu4\"><!></td></tr>"), wa = /* @__PURE__ */ q("<form class=\"postpone-form svelte-13s7gu4\" novalidate=\"\"><div class=\"dialog-body svelte-13s7gu4\"><div class=\"duration-section svelte-13s7gu4\"><div class=\"presets svelte-13s7gu4\" role=\"group\" aria-label=\"期間のプリセット\"></div> <div class=\"duration-inputs svelte-13s7gu4\"><label for=\"postpone-amount\" class=\"svelte-13s7gu4\">延長期間</label> <div class=\"duration-row svelte-13s7gu4\"><input id=\"postpone-amount\" name=\"amount\" type=\"number\" min=\"1\" step=\"1\" required=\"\" aria-describedby=\"postpone-hint\" class=\"svelte-13s7gu4\"/> <label for=\"postpone-unit\" class=\"visually-hidden svelte-13s7gu4\">単位</label> <select id=\"postpone-unit\" name=\"unit\" class=\"svelte-13s7gu4\"><option class=\"svelte-13s7gu4\">時間</option><option class=\"svelte-13s7gu4\">日</option><option class=\"svelte-13s7gu4\">週</option></select></div> <span id=\"postpone-hint\" class=\"hint svelte-13s7gu4\">各エントリの現在の公開予定日時から指定した期間を加算します（URL・日付は維持されます）。</span></div></div> <!> <div class=\"selection-summary svelte-13s7gu4\">対象エントリ: <strong class=\"svelte-13s7gu4\"> </strong> </div> <div class=\"scheduled-table-wrapper svelte-13s7gu4\"><table class=\"scheduled-table svelte-13s7gu4\"><thead class=\"svelte-13s7gu4\"><tr class=\"svelte-13s7gu4\"><th class=\"col-check svelte-13s7gu4\"><input type=\"checkbox\" aria-label=\"すべて選択\" class=\"svelte-13s7gu4\"/></th><th class=\"svelte-13s7gu4\">ID</th><th class=\"svelte-13s7gu4\">タイトル / パス</th><th class=\"svelte-13s7gu4\">現在の公開予定</th><th class=\"svelte-13s7gu4\">延長後の公開予定</th></tr></thead><tbody class=\"svelte-13s7gu4\"></tbody></table></div></div> <div class=\"dialog-footer svelte-13s7gu4\"><button type=\"button\" class=\"cancel-btn svelte-13s7gu4\">キャンセル</button> <button type=\"submit\" class=\"submit-btn svelte-13s7gu4\"> </button></div></form>"), Ta = /* @__PURE__ */ q("<div class=\"entry-list svelte-13s7gu4\"><div class=\"header svelte-13s7gu4\"><h2 class=\"svelte-13s7gu4\">エントリ一覧</h2> <search class=\"search-controls svelte-13s7gu4\"><form class=\"search-box svelte-13s7gu4\"><label for=\"entry-search\" class=\"visually-hidden svelte-13s7gu4\">エントリ検索</label> <input id=\"entry-search\" type=\"search\" name=\"q\" placeholder=\"検索...\" class=\"svelte-13s7gu4\"/> <button type=\"submit\" class=\"svelte-13s7gu4\">検索</button></form></search> <div class=\"pagination svelte-13s7gu4\"><button type=\"button\" class=\"svelte-13s7gu4\">新しい方へ</button> <button type=\"button\" class=\"svelte-13s7gu4\">古い方へ</button></div></div> <div class=\"filter-bar svelte-13s7gu4\"><div class=\"status-filter svelte-13s7gu4\" role=\"group\" aria-label=\"ステータス絞り込み\"></div> <div class=\"bulk-actions svelte-13s7gu4\"><button type=\"button\" class=\"postpone-open-btn svelte-13s7gu4\">遅延公開を一括延長...</button></div></div> <!> <div><!></div></div> <dialog><div class=\"dialog-header svelte-13s7gu4\"><h3 id=\"postpone-dialog-title\" class=\"svelte-13s7gu4\">公開を遅延エントリの一括延長</h3> <button type=\"button\" class=\"dialog-close-btn svelte-13s7gu4\" aria-label=\"閉じる\">✕</button></div> <!></dialog>", 1);
function Ea(e, t) {
	Ke(t, !0);
	let n = (e, t = x, n) => {
		let r = /* @__PURE__ */ zt(() => w(n?.(), !0));
		var i = da(), a = B(i, !0);
		P(i), H((e) => {
			Q(i, "datetime", t()), Y(a, e);
		}, [() => G(r) && t() ? ie(t()) : "-"]), J(e, i);
	}, r = [
		{
			value: "",
			label: "すべて"
		},
		{
			value: aa,
			label: "公開"
		},
		{
			value: oa,
			label: "下書き"
		},
		{
			value: sa,
			label: "公開を遅延"
		},
		{
			value: ca,
			label: "予約投稿"
		}
	], i = [
		{
			label: "+1時間",
			amount: 1,
			unit: "hours"
		},
		{
			label: "+6時間",
			amount: 6,
			unit: "hours"
		},
		{
			label: "+1日",
			amount: 1,
			unit: "days"
		},
		{
			label: "+7日",
			amount: 7,
			unit: "days"
		},
		{
			label: "+30日",
			amount: 30,
			unit: "days"
		}
	], a = {
		hours: 87600,
		days: 3650,
		weeks: 520
	}, o = /* @__PURE__ */ R(tn([])), s = /* @__PURE__ */ R(!1), c = /* @__PURE__ */ R(""), l = /* @__PURE__ */ R(""), u = /* @__PURE__ */ R(tn([])), d = /* @__PURE__ */ R(""), f = /* @__PURE__ */ R(null), p = /* @__PURE__ */ R(null), m = /* @__PURE__ */ R(tn([])), h = /* @__PURE__ */ R(tn([])), g = /* @__PURE__ */ R(!1), _ = /* @__PURE__ */ R(""), v = /* @__PURE__ */ R(7), y = /* @__PURE__ */ R("days"), b = /* @__PURE__ */ R(""), S = /* @__PURE__ */ R(!1), C = /* @__PURE__ */ R(!1), T = !1, E = /* @__PURE__ */ Rt(() => a[G(y)]), D = /* @__PURE__ */ Rt(() => G(m).length > 0 && G(h).length === G(m).length), O = /* @__PURE__ */ Rt(() => G(h).length > 0 && G(h).length < G(m).length);
	async function k() {
		try {
			let e = G(u)[G(u).length - 1], t = { limit: 50 };
			G(c) && (t.q = G(c)), G(l) && (t.status = G(l)), e && (t.cursor_id = e);
			let n = await $.get("/admin/api/entries", t);
			z(o, n.entries || [], !0), z(s, n.has_more || !1, !0);
		} catch (e) {
			console.error(e);
		}
	}
	function ee(e) {
		e && e.preventDefault(), z(u, [], !0), k();
	}
	function te(e) {
		z(l, e, !0), z(u, [], !0), k();
	}
	Zi(k);
	function ne() {
		if (G(s) && G(o).length > 0) {
			let e = G(o)[G(o).length - 1];
			G(u).push(e.id), k();
		}
	}
	function re() {
		G(u).length > 0 && (G(u).pop(), k());
	}
	function ie(e) {
		return e ? (0, $i.default)("%Y-%m-%d %H:%M", new Date(e)) : "-";
	}
	function ae(e, t) {
		let n = typeof e == "number" ? e : Number(e);
		return !Number.isInteger(n) || n <= 0 || n > a[t] ? null : n * (t === "hours" ? 36e5 : t === "days" ? 864e5 : 7 * 864e5);
	}
	function oe(e, t) {
		if (!t || !e) return "";
		let n = ae(G(v), G(y));
		if (n === null) return "";
		let r = new Date(e);
		return Number.isNaN(r.getTime()) ? "" : new Date(r.getTime() + n).toISOString();
	}
	async function se() {
		z(g, !0), z(_, ""), z(b, ""), z(S, !1);
		try {
			z(m, (await $.get("/admin/api/entries/scheduled")).entries || [], !0), z(h, G(m).map((e) => e.id), !0);
		} catch (e) {
			console.error(e), z(m, [], !0), z(h, [], !0), z(_, "公開を遅延エントリの取得に失敗しました。");
		} finally {
			z(g, !1);
		}
	}
	function ce() {
		z(b, ""), z(S, !1), G(f).showModal(), se();
	}
	function le() {
		G(C) || G(f).close();
	}
	function ue() {
		G(f) && (G(f).returnValue = "");
	}
	function de(e) {
		G(C) && e.preventDefault();
	}
	function fe(e, t) {
		let n = t.getBoundingClientRect();
		return e.clientX < n.left || e.clientX > n.right || e.clientY < n.top || e.clientY > n.bottom;
	}
	function pe(e) {
		typeof HTMLDialogElement < "u" && "closedBy" in HTMLDialogElement.prototype || (T = fe(e, G(f)));
	}
	function me(e) {
		typeof HTMLDialogElement < "u" && "closedBy" in HTMLDialogElement.prototype || (T && fe(e, G(f)) && le(), T = !1);
	}
	function he(e, t) {
		z(v, e, !0), z(y, t, !0), ge();
	}
	function ge() {
		z(b, ""), z(S, !1);
	}
	function _e() {
		G(D) ? z(h, [], !0) : z(h, G(m).map((e) => e.id), !0), z(b, "");
	}
	function ve(e) {
		G(h).includes(e) ? z(h, G(h).filter((t) => t !== e), !0) : z(h, [...G(h), e], !0), z(b, "");
	}
	async function ye(e) {
		if (e.preventDefault(), G(C)) return;
		let t = Number(G(v));
		if (!Number.isInteger(t) || t <= 0 || t > G(E)) {
			z(S, !0), z(b, `延長期間は 1 以上 ${G(E)} 以下の整数で入力してください。`), G(p)?.focus();
			return;
		}
		if (G(h).length === 0) {
			z(b, "延長するエントリを1件以上選択してください。");
			return;
		}
		z(C, !0), z(b, ""), z(S, !1);
		try {
			let e = {
				entry_ids: G(h),
				amount: t,
				unit: G(y)
			}, n = await $.post("/admin/api/entries/scheduled/postpone", e);
			G(f).close(), z(d, `${n.updated_count}件の公開予定日時を延長しました。`), await k();
		} catch (e) {
			console.error(e), z(b, e instanceof Error ? e.message : "公開予定日時の延長に失敗しました。", !0);
		} finally {
			z(C, !1);
		}
	}
	var be = Ta(), xe = pn(be), Se = B(xe), Ce = V(B(Se), 2), we = B(Ce), Te = V(B(we), 2);
	Mi(Te), Le(2), P(we), P(Ce);
	var Ee = V(Ce, 2), De = B(Ee), Oe = V(De, 2);
	P(Ee), P(Se);
	var A = V(Se, 2), ke = B(A);
	Z(ke, 21, () => r, Zr, (e, t) => {
		var n = fa();
		let r;
		var i = B(n, !0);
		P(n), H(() => {
			r = _i(n, 1, "filter-chip svelte-13s7gu4", null, r, { active: G(l) === G(t).value }), Q(n, "aria-pressed", G(l) === G(t).value), Y(i, G(t).label);
		}), K("click", n, () => te(G(t).value)), J(e, n);
	}), P(ke);
	var Ae = V(ke, 2), je = B(Ae);
	P(Ae), P(A);
	var Me = V(A, 2), Ne = (e) => {
		var t = pa(), n = B(t), r = B(n, !0);
		P(n);
		var i = V(n, 2);
		P(t), H(() => Y(r, G(d))), K("click", i, () => z(d, "")), J(e, t);
	};
	X(Me, (e) => {
		G(d) && e(Ne);
	});
	var Pe = V(Me, 2);
	let j;
	var Fe = B(Pe), M = (e) => {
		J(e, ma());
	}, N = (e) => {
		var r = _a(), i = pn(r), a = V(B(i));
		Z(a, 21, () => G(o), Zr, (e, r) => {
			var i = ha(), a = B(i), o = B(a, !0);
			P(a);
			var s = V(a), c = B(s, !0);
			P(s);
			var l = V(s);
			la(B(l), () => G(r)), P(l);
			var u = V(l), d = B(u), f = B(d, !0);
			P(d);
			var p = V(d, 2), m = B(p), h = B(m);
			P(m), P(p), P(u);
			var g = V(u), _ = B(g, !0);
			P(g);
			var v = V(g);
			n(B(v), () => G(r).created_at), P(v);
			var y = V(v);
			n(B(y), () => G(r).modified_at), P(y);
			var b = V(y);
			n(B(b), () => G(r).publish_at?.Time, () => G(r).publish_at?.Valid), P(b);
			var x = V(b), S = B(x);
			P(x), P(i), H(() => {
				Y(o, G(r).id), Y(c, G(r).date), Y(f, G(r).title), Q(m, "href", `/${G(r).path ?? ""}`), Y(h, `/${G(r).path ?? ""}`), Y(_, G(r).format);
			}), K("click", S, () => t.onEdit(G(r).id)), J(e, i);
		}), P(a), P(i);
		var s = V(i, 2), c = (e) => {
			J(e, ga());
		};
		X(s, (e) => {
			$.loading && e(c);
		}), J(e, r);
	};
	X(Fe, (e) => {
		$.loading && G(o).length === 0 ? e(M) : e(N, -1);
	}), P(Pe), P(xe);
	var Ie = V(xe, 2);
	Ii(Ie, () => ({
		class: "postpone-dialog",
		"aria-labelledby": "postpone-dialog-title",
		closedby: G(C) ? "none" : "any",
		onpointerdown: pe,
		onpointerup: me,
		oncancel: de,
		onclose: ue
	}), void 0, void 0, void 0, "svelte-13s7gu4");
	var Re = B(Ie), ze = V(B(Re), 2);
	P(Re);
	var Be = V(Re, 2), Ve = (e) => {
		J(e, va());
	}, He = (e) => {
		var t = ya(), n = B(t), r = B(n, !0);
		P(n);
		var i = V(n, 2), a = B(i), o = V(a, 2);
		P(i), P(t), H(() => Y(r, G(_))), K("click", a, le), K("click", o, se), J(e, t);
	}, Ue = (e) => {
		var t = ba(), n = V(B(t), 2), r = B(n);
		P(n), P(t), K("click", r, le), J(e, t);
	}, We = (e) => {
		var t = wa(), r = B(t), a = B(r), o = B(a);
		Z(o, 21, () => i, Zr, (e, t) => {
			var n = xa();
			let r;
			var i = B(n, !0);
			P(n), H((e) => {
				r = _i(n, 1, "preset-btn svelte-13s7gu4", null, r, e), Y(i, G(t).label);
			}, [() => ({ active: Number(G(v)) === G(t).amount && G(y) === G(t).unit })]), K("click", n, () => he(G(t).amount, G(t).unit)), J(e, n);
		}), P(o);
		var s = V(o, 2), c = V(B(s), 2), l = B(c);
		Mi(l), qi(l, (e) => z(p, e), () => G(p));
		var u = V(l, 4), d = B(u);
		d.value = d.__value = "hours";
		var f = V(d);
		f.value = f.__value = "days";
		var g = V(f);
		g.value = g.__value = "weeks", P(u), P(c), Le(2), P(s), P(a);
		var _ = V(a, 2), x = (e) => {
			var t = Sa(), n = B(t, !0);
			P(t), H(() => Y(n, G(b))), J(e, t);
		};
		X(_, (e) => {
			G(b) && e(x);
		});
		var w = V(_, 2), T = V(B(w)), k = B(T, !0);
		P(T);
		var ee = V(T);
		P(w);
		var te = V(w, 2), ne = B(te), re = B(ne), ie = B(re), ae = B(ie), se = B(ae);
		Mi(se), P(ae), Le(4), P(ie), P(re);
		var ce = V(re);
		Z(ce, 21, () => G(m), (e) => e.id, (e, t) => {
			let r = /* @__PURE__ */ Rt(() => G(h).includes(G(t).id)), i = /* @__PURE__ */ Rt(() => oe(G(t).publish_at?.Time, G(t).publish_at?.Valid));
			var a = Ca();
			let o;
			var s = B(a), c = B(s);
			Mi(c), P(s);
			var l = V(s), u = B(l, !0);
			P(l);
			var d = V(l), f = B(d), p = B(f, !0);
			P(f);
			var m = V(f, 2), g = B(m);
			P(m), P(d);
			var _ = V(d);
			n(B(_), () => G(t).publish_at?.Time, () => G(t).publish_at?.Valid), P(_);
			var v = V(_), y = B(v), b = (e) => {
				n(e, () => G(i), () => !0);
			}, x = (e) => {
				J(e, Wr("-"));
			};
			X(y, (e) => {
				G(r) && G(i) ? e(b) : e(x, -1);
			}), P(v), P(a), H(() => {
				o = _i(a, 1, "svelte-13s7gu4", null, o, { unselected: !G(r) }), Q(c, "aria-label", `エントリ ${G(t).id ?? ""} を選択`), Ni(c, G(r)), Y(u, G(t).id), Y(p, G(t).title || "(無題)"), Y(g, `/${G(t).path ?? ""}`);
			}), K("change", c, () => ve(G(t).id)), J(e, a);
		}), P(ce), P(ne), P(te), P(r);
		var ue = V(r, 2), de = B(ue), fe = V(de, 2), pe = B(fe, !0);
		P(fe), P(ue), P(t), H(() => {
			Q(l, "max", G(E)), Q(l, "aria-invalid", G(S) ? "true" : void 0), Y(k, G(h).length), Y(ee, ` / ${G(m).length ?? ""} 件`), Ni(se, G(D)), se.indeterminate = G(O), de.disabled = G(C), fe.disabled = G(C), Y(pe, G(C) ? "延長中..." : `${G(h).length}件の公開予定を延長する`);
		}), Ir("submit", t, ye), K("input", l, ge), Bi(l, () => G(v), (e) => z(v, e)), K("change", u, ge), Si(u, () => G(y), (e) => z(y, e)), K("change", se, _e), K("click", de, le), J(e, t);
	};
	X(Be, (e) => {
		G(g) ? e(Ve) : G(_) ? e(He, 1) : G(m).length === 0 ? e(Ue, 2) : e(We, -1);
	}), P(Ie), qi(Ie, (e) => z(f, e), () => G(f)), H(() => {
		De.disabled = G(u).length === 0 || $.loading, Oe.disabled = !G(s) || $.loading, j = _i(Pe, 1, "table-container svelte-13s7gu4", null, j, { "is-loading": $.loading }), ze.disabled = G(C);
	}), Ir("submit", we, ee), Bi(Te, () => G(c), (e) => z(c, e)), K("click", De, re), K("click", Oe, ne), K("click", je, ce), K("click", ze, le), J(e, be), qe();
}
Lr([
	"click",
	"input",
	"change"
]);
//#endregion
//#region src/lib/draft.svelte.ts
var Da = class {
	#e;
	get exists() {
		return G(this.#e);
	}
	set exists(e) {
		z(this.#e, e, !0);
	}
	#t;
	get data() {
		return G(this.#t);
	}
	set data(e) {
		z(this.#t, e, !0);
	}
	constructor(e = typeof localStorage < "u" ? localStorage : null) {
		this.storage = e, this.timer = null, this.#e = /* @__PURE__ */ R(!1), this.#t = /* @__PURE__ */ R(null);
	}
	key(e) {
		return `nogag-backup-${e || "new"}`;
	}
	check(e, t) {
		if (!this.storage) return;
		let n = this.storage.getItem(this.key(e));
		if (n) try {
			let e = JSON.parse(n);
			(e.title !== t.title || e.body !== t.body) && (this.exists = !0, this.data = e);
		} catch (e) {
			console.error("Failed to parse backup", e);
		}
	}
	saveDebounced(e, t, n = 1e3) {
		this.timer && clearTimeout(this.timer), this.timer = setTimeout(() => {
			this.save(e, t);
		}, n);
	}
	save(e, t) {
		if (!this.storage) return;
		let n = {
			title: t.title,
			body: t.body,
			time: Date.now()
		};
		this.storage.setItem(this.key(e), JSON.stringify(n)), this.exists = !1;
	}
	clear(e) {
		this.storage && (this.storage.removeItem(this.key(e)), this.exists = !1, this.data = null);
	}
}, Oa = /* @__PURE__ */ q("<div class=\"loading-spinner-container svelte-7nstam\"><div class=\"loading-spinner svelte-7nstam\"></div></div>"), ka = /* @__PURE__ */ q("<option class=\"svelte-7nstam\"> </option>"), Aa = /* @__PURE__ */ q("<div class=\"progress-bar svelte-7nstam\" style=\"width: 100%\"></div>"), ja = /* @__PURE__ */ q("<input type=\"datetime-local\" class=\"datetime-input svelte-7nstam\"/>"), Ma = /* @__PURE__ */ q("<button id=\"restore\" type=\"button\" class=\"submit-button restore-button svelte-7nstam\">復元...</button>"), Na = /* @__PURE__ */ q("<div role=\"option\" tabindex=\"-1\"> </div>"), Pa = /* @__PURE__ */ q("<div class=\"preview-overlay svelte-7nstam\"><div class=\"preview-progress-container svelte-7nstam\"><div class=\"preview-progress-bar svelte-7nstam\"></div> <div class=\"preview-progress-text svelte-7nstam\">読み込み中...</div></div></div>"), Fa = /* @__PURE__ */ q("<span class=\"tag svelte-7nstam\"> </span>"), Ia = /* @__PURE__ */ q("<div role=\"button\" tabindex=\"-1\"><div class=\"result-title svelte-7nstam\"><!> <!> <button type=\"button\" class=\"open-result-button svelte-7nstam\" title=\"別タブで開く\">↗️</button></div> <div class=\"result-summary svelte-7nstam\"></div> <div class=\"result-meta svelte-7nstam\"><span class=\"result-date svelte-7nstam\"> </span> <span class=\"result-path svelte-7nstam\"> </span></div></div>"), La = /* @__PURE__ */ q("<div class=\"no-results svelte-7nstam\">結果が見つかりません</div>"), Ra = /* @__PURE__ */ q("<div class=\"container svelte-7nstam\"><div class=\"main svelte-7nstam\"><input id=\"title\" type=\"text\" placeholder=\"タイトル\" class=\"svelte-7nstam\"/> <div class=\"toolbar svelte-7nstam\"><button type=\"button\" class=\"svelte-7nstam\">🏷️ タグ</button> <button type=\"button\" class=\"svelte-7nstam\">🔗 リンク</button> <button type=\"button\" class=\"svelte-7nstam\"> </button> <span class=\"char-count svelte-7nstam\"> </span> <select class=\"format-select svelte-7nstam\"></select></div> <div class=\"body-container svelte-7nstam\"><textarea id=\"body\" placeholder=\"本文\" required=\"\" class=\"svelte-7nstam\"></textarea></div></div> <div class=\"global-actions svelte-7nstam\"><!> <div class=\"buttons footer-container svelte-7nstam\"><div class=\"status-selector svelte-7nstam\"><label class=\"status-option svelte-7nstam\" title=\"非公開のまま保存します\"><input type=\"radio\" class=\"svelte-7nstam\"/> <div class=\"status-content svelte-7nstam\"><span class=\"label-text svelte-7nstam\">下書き</span></div></label> <label class=\"status-option svelte-7nstam\" title=\"今すぐ公開し、URLを確定させます\"><input type=\"radio\" class=\"svelte-7nstam\"/> <div class=\"status-content svelte-7nstam\"><span class=\"label-text svelte-7nstam\">公開</span></div></label> <label class=\"status-option svelte-7nstam\" title=\"指定した日時に公開します。URLは今すぐ確定します。\"><input type=\"radio\" class=\"svelte-7nstam\"/> <div class=\"status-content svelte-7nstam\"><span class=\"label-text svelte-7nstam\">公開を遅延</span> <span class=\"description svelte-7nstam\">URL確定</span></div></label> <label class=\"status-option svelte-7nstam\" title=\"指定した日付を投稿日として予約します。公開されるまでURLは確定しません。\"><input type=\"radio\" class=\"svelte-7nstam\"/> <div class=\"status-content svelte-7nstam\"><span class=\"label-text svelte-7nstam\">予約投稿</span> <span class=\"description svelte-7nstam\">URL未定</span></div></label></div> <div class=\"action-row-container svelte-7nstam\"><div class=\"footer-left svelte-7nstam\"><button type=\"button\" class=\"submit-button svelte-7nstam\"><!></button> <!></div> <div class=\"footer-right svelte-7nstam\"><!> <button type=\"button\" class=\"submit-button preview-button svelte-7nstam\">プレビュー</button></div></div></div></div></div> <dialog id=\"tagDialog\" class=\"svelte-7nstam\"><h3 class=\"svelte-7nstam\">タグを選択</h3> <div class=\"tag-list svelte-7nstam\" role=\"listbox\" aria-label=\"タグを選択\" tabindex=\"0\"></div> <button type=\"button\" style=\"margin-top: 16px;\" class=\"svelte-7nstam\">キャンセル</button></dialog> <dialog id=\"restoreDialog\" class=\"svelte-7nstam\"><h3 class=\"svelte-7nstam\">自動バックアップの復元</h3> <p class=\"svelte-7nstam\"><!> に保存されたバックアップを復元しますか?</p> <div style=\"display: flex; gap: 8px; justify-content: flex-end;\" class=\"svelte-7nstam\"><button type=\"button\" class=\"svelte-7nstam\">キャンセル</button> <button type=\"button\" class=\"submit-button svelte-7nstam\">復元</button></div></dialog> <dialog id=\"previewDialog\" class=\"svelte-7nstam\"><div class=\"preview-header svelte-7nstam\"><h3 class=\"svelte-7nstam\">プレビュー</h3> <button type=\"button\" class=\"close-button svelte-7nstam\">閉じる</button></div> <div class=\"preview-body svelte-7nstam\"><!> <iframe name=\"preview-iframe\" title=\"Preview\" class=\"svelte-7nstam\"></iframe></div></dialog> <dialog id=\"searchDialog\" class=\"search-dialog svelte-7nstam\"><div class=\"search-header svelte-7nstam\"><h3 class=\"svelte-7nstam\">過去日記を検索</h3> <button type=\"button\" class=\"close-button svelte-7nstam\">閉じる</button></div> <div class=\"search-body svelte-7nstam\"><input type=\"search\" placeholder=\"キーワードを入力...\" class=\"search-input svelte-7nstam\"/> <div class=\"search-results svelte-7nstam\"></div></div> <div class=\"dialog-footer svelte-7nstam\"><button type=\"button\" class=\"svelte-7nstam\">キャンセル</button></div></dialog>", 1);
function za(e, t) {
	Ke(t, !0);
	let n = [], r = Xi(t, "id", 3, null), i = new Da(), a = /* @__PURE__ */ R(tn({
		id: void 0,
		title: "",
		body: "",
		status: ""
	})), o = tn({
		id: null,
		title: "",
		body: "",
		format: "Hatena",
		status: aa,
		publishAt: ""
	}), s = /* @__PURE__ */ R(!1), c = /* @__PURE__ */ R(""), l = /* @__PURE__ */ R(!1), u = /* @__PURE__ */ R(!0), d = /* @__PURE__ */ R(!1), f = /* @__PURE__ */ R(null), p = /* @__PURE__ */ R(null), m = /* @__PURE__ */ R(null), h = /* @__PURE__ */ R(null), g = /* @__PURE__ */ R(null), _ = /* @__PURE__ */ R(null), v = /* @__PURE__ */ R(null), y = [
		"tech",
		"photo",
		"redeveloped",
		"stablediffusion",
		"photoshopped"
	], b = /* @__PURE__ */ R(0), x = /* @__PURE__ */ R(""), S = /* @__PURE__ */ R(tn([])), C = /* @__PURE__ */ R(0), w = /* @__PURE__ */ R(null), T = tn([]);
	async function E(e) {
		try {
			z(u, !0);
			let t = await $.get(`/admin/api/entry/${e}`);
			z(a, t, !0), o.id = t.id, o.title = t.title ?? "", o.body = t.body ?? "", o.format = t.format || "Hatena", o.status = t.status, t.publish_at?.Valid ? o.publishAt = (0, $i.default)("%Y-%m-%dT%H:%M", new Date(t.publish_at.Time)) : o.publishAt = (0, $i.default)("%Y-%m-%dT%H:%M", new Date(Date.now() + 86400 * 30 * 1e3)), i.check(G(a).id ?? null, {
				title: o.title,
				body: o.body
			});
		} catch (e) {
			console.error(e), alert("エントリの取得に失敗しました");
		} finally {
			z(u, !1);
		}
	}
	Zi(() => {
		r() ? E(r()) : (z(a, {
			id: void 0,
			title: "",
			body: "",
			status: aa
		}, !0), o.id = null, o.title = "", o.body = "", o.format = "Hatena", o.status = aa, o.publishAt = (0, $i.default)("%Y-%m-%dT%H:%M", new Date(Date.now() + 86400 * 30 * 1e3)), i.check(null, {
			title: o.title,
			body: o.body
		}), z(u, !1));
	}), kn(() => {
		(G(a).title !== o.title || G(a).body !== o.body) && i.saveDebounced(G(a).id ?? null, {
			title: o.title,
			body: o.body
		});
	});
	async function D() {
		z(s, !0), z(c, "リクエスト中");
		let e = new FormData();
		if (e.set("id", o.id ? String(o.id) : ""), e.set("title", o.title), e.set("body", o.body), e.set("format", o.format), o.status === sa || o.status === ca) {
			let t = new Date(o.publishAt);
			e.set("publish_at", t.toISOString());
		}
		e.set("status", o.status);
		try {
			let t = (await $.post("/admin/api/edit", e)).session_id;
			if (!t) throw Error("保存に失敗しました");
			O(t);
		} catch (e) {
			z(s, !1), alert(e instanceof Error ? e.message : "エラーが発生しました");
		}
	}
	function O(e) {
		let n = new EventSource(`/admin/api/edit/progress?sid=${e}`);
		n.onmessage = (e) => {
			let r = JSON.parse(e.data);
			switch (r.type) {
				case "progress":
					z(c, k(r.message), !0);
					break;
				case "done":
					i.clear(G(a).id ?? null), z(c, "完了"), z(s, !1), n.close(), t.onSave(r.location);
					break;
				case "error":
					z(c, "エラー: " + r.message), z(s, !1), n.close(), alert("保存に失敗しました: " + r.message);
					break;
			}
		}, n.onerror = () => {
			z(s, !1), n.close(), alert("通信エラーが発生しました");
		};
	}
	function k(e) {
		return {
			saving: "保存中",
			"update-similar-entries": "関連エントリを構築中",
			"posting-new-job": "ジョブを投入中",
			done: "完了"
		}[e] || e;
	}
	function ee() {
		z(b, 0), G(m).showModal(), setTimeout(() => G(v)?.focus(), 0);
	}
	function te(e) {
		e.key === "ArrowDown" ? (e.preventDefault(), z(b, (G(b) + 1) % y.length)) : e.key === "ArrowUp" ? (e.preventDefault(), z(b, (G(b) - 1 + y.length) % y.length)) : e.key === "Enter" || e.key === " " ? (e.preventDefault(), ne(y[G(b)])) : e.key === "Escape" && G(m).close();
	}
	function ne(e) {
		let t = `[${e}]`;
		o.title.includes(t) ? o.title = o.title.replace(t, "") : o.title = t + o.title, G(m).close(), G(f).focus();
	}
	function re() {
		z(x, ""), z(S, [], !0), z(C, 0), G(_).showModal(), setTimeout(() => G(w)?.focus(), 0);
	}
	async function ie(e) {
		if (!(e instanceof KeyboardEvent && e.key === "Enter")) {
			if (G(x).length < 2) {
				z(S, [], !0);
				return;
			}
			try {
				z(S, (await $.get("/api/search", { q: G(x) })).results || [], !0), z(C, 0);
			} catch (e) {
				console.error(e);
			}
		}
	}
	function ae(e) {
		e.key === "ArrowDown" || e.ctrlKey && e.key === "n" ? (e.preventDefault(), z(C, (G(C) + 1) % G(S).length), T[G(C)]?.scrollIntoView({ block: "nearest" })) : e.key === "ArrowUp" || e.ctrlKey && e.key === "p" ? (e.preventDefault(), z(C, (G(C) - 1 + G(S).length) % G(S).length), T[G(C)]?.scrollIntoView({ block: "nearest" })) : e.key === "Enter" ? (e.preventDefault(), G(S)[G(C)] && (e.shiftKey || e.metaKey || e.ctrlKey ? oe(G(S)[G(C)]) : se(G(S)[G(C)]))) : e.key === "Escape" && G(_).close();
	}
	function oe(e) {
		let t = e.path.startsWith("http") ? e.path : `${location.origin}/${e.path}`;
		window.open(t, "_blank");
	}
	function se(e) {
		let t = e.path.startsWith("http") ? e.path : `${location.origin}/${e.path}`, n = "";
		switch (o.format) {
			case "Hatena":
				n = `[${t}:title=${e.title}]`;
				break;
			case "Markdown":
				n = `[${e.title}](${t})`;
				break;
			case "HTML":
				n = `<a href="${t}">${e.title}</a>`;
				break;
			case "tDiary":
				n = `[[${e.title}|${t}]]`;
				break;
			default: n = t;
		}
		ue(n), G(_).close(), G(p).focus();
	}
	function ce() {
		i.data && (o.title = i.data.title, o.body = i.data.body, i.clear(G(a).id ?? null), G(h).close());
	}
	async function le() {
		let e = document.createElement("input");
		e.type = "file", e.oninput = async () => {
			if (!e.files?.[0]) return;
			let t = new FormData();
			t.append("file", e.files[0]), z(l, !0);
			try {
				let e = await $.post("/admin/api/upload/image", t), n = "";
				n = e.uploaded.toLowerCase().endsWith(".webm") ? `<video src="${e.uploaded}" autoplay loop muted playsinline style="max-width: 100%; height: auto;"></video>\n` : `<span itemscope itemtype="http://schema.org/Photograph"><a href="${e.uploaded}" class="picasa" itemprop="url"><img src="${e.uploaded}" alt="photo" itemprop="image"/></a></span>\n`, ue(n, !0);
			} catch {
				alert("アップロードに失敗しました");
			} finally {
				z(l, !1);
			}
		}, e.click();
	}
	function ue(e, t = !1) {
		let n = G(p).selectionStart, r = G(p).selectionEnd, i = G(p).value;
		o.body = i.substring(0, n) + e + i.substring(r), yr().then(() => {
			typeof t == "boolean" && t ? (G(p).selectionStart = n, G(p).selectionEnd = n + e.length) : typeof t == "number" ? G(p).selectionStart = G(p).selectionEnd = n + t : G(p).selectionStart = G(p).selectionEnd = n + e.length, G(p).focus();
		});
	}
	function de(e) {
		let t = (e.altKey ? "Alt-" : "") + (e.ctrlKey ? "Control-" : "") + (e.metaKey ? "Meta-" : "") + (e.shiftKey ? "Shift-" : "") + e.key;
		t === "Control-t" ? (ue("\\(  \\)", 3), e.preventDefault(), e.stopPropagation()) : (t === "Control-l" || t === "Meta-l") && (re(), e.preventDefault(), e.stopPropagation());
	}
	function fe() {
		G(g).showModal();
		let e = document.getElementsByName("preview-iframe")[0];
		e && (e.src = "about:blank"), setTimeout(() => {
			z(d, !0);
		}, 0);
		let t = document.createElement("form");
		t.method = "POST", t.action = "/admin/api/preview", t.target = "preview-iframe";
		let n = {
			title: o.title,
			body: o.body,
			format: o.format,
			sk: $.skValue
		};
		for (let [e, r] of Object.entries(n)) {
			let n = document.createElement("input");
			n.type = "hidden", n.name = e, n.value = r, t.appendChild(n);
		}
		document.body.appendChild(t), t.submit(), document.body.removeChild(t);
	}
	function pe() {
		z(d, !1), G(g).close();
	}
	function me(e) {
		let t = document.createElement("p");
		return t.textContent = e, t.innerHTML;
	}
	function he(e, t) {
		if (!t) return me(e);
		let n = me(e), r = t.split(/\s+/).filter((e) => e.length >= 2);
		if (r.length === 0) return n;
		let i = r.map((e) => e.replace(/[.*+?^${}()|[\\]/g, "\\$&")).join("|"), a = RegExp(`(${i})`, "gi");
		return n.replace(a, "<mark>$1</mark>");
	}
	function ge(e) {
		let t = new DOMParser().parseFromString(e, "text/html");
		t.querySelectorAll("script, style, noscript, iframe").forEach((e) => e.remove());
		let n = t.body.textContent || "";
		return n.replace(/\s+/g, " ").trim().substring(0, 200) + (n.length > 200 ? "..." : "");
	}
	var _e = Gr(), ve = pn(_e), ye = (e) => {
		J(e, Oa());
	}, be = (e) => {
		var t = Ra(), a = pn(t), u = B(a), E = B(u);
		Mi(E), qi(E, (e) => z(f, e), () => G(f));
		var O = V(E, 2), k = B(O), ue = V(k, 2), me = V(ue, 2), _e = B(me, !0);
		P(me);
		var ve = V(me, 2), ye = B(ve);
		P(ve);
		var be = V(ve, 2);
		Z(be, 20, () => [
			"Hatena",
			"Markdown",
			"HTML",
			"tDiary"
		], Zr, (e, t) => {
			var n = ka(), r = B(n, !0);
			P(n);
			var i = {};
			H(() => {
				Y(r, t), i !== (i = t) && (n.value = (n.__value = t) ?? "");
			}), J(e, n);
		}), P(be), P(O);
		var xe = V(O, 2), Se = B(xe);
		yn(Se), qi(Se, (e) => z(p, e), () => G(p)), P(xe), P(u);
		var Ce = V(u, 2), we = B(Ce), Te = (e) => {
			J(e, Aa());
		};
		X(we, (e) => {
			G(s) && e(Te);
		});
		var Ee = V(we, 2), De = B(Ee), Oe = B(De), A = B(Oe);
		Mi(A);
		var ke;
		Le(2), P(Oe);
		var Ae = V(Oe, 2), je = B(Ae);
		Mi(je);
		var Me;
		Le(2), P(Ae);
		var Ne = V(Ae, 2), Pe = B(Ne);
		Mi(Pe);
		var j;
		Le(2), P(Ne);
		var Fe = V(Ne, 2), M = B(Fe);
		Mi(M);
		var N;
		Le(2), P(Fe), P(De);
		var Ie = V(De, 2), Re = B(Ie), ze = B(Re), Be = B(ze), Ve = (e) => {
			var t = Wr();
			H(() => Y(t, G(c) || "リクエスト中")), J(e, t);
		}, He = (e) => {
			J(e, Wr("下書き保存"));
		}, Ue = (e) => {
			var t = Wr();
			H(() => Y(t, r() ? "更新する" : "公開する")), J(e, t);
		}, We = (e) => {
			J(e, Wr("予約する"));
		};
		X(Be, (e) => {
			G(s) ? e(Ve) : o.status === oa ? e(He, 1) : o.status === aa ? e(Ue, 2) : e(We, -1);
		}), P(ze);
		var F = V(ze, 2), Ge = (e) => {
			var t = ja();
			Mi(t), Bi(t, () => o.publishAt, (e) => o.publishAt = e), J(e, t);
		};
		X(F, (e) => {
			(o.status === sa || o.status === ca) && e(Ge);
		}), P(Re);
		var Ke = V(Re, 2), qe = B(Ke), Je = (e) => {
			var t = Ma();
			K("click", t, () => G(h).showModal()), J(e, t);
		};
		X(qe, (e) => {
			i.exists && e(Je);
		});
		var Ye = V(qe, 2);
		P(Ke), P(Ie), P(Ee), P(Ce), P(a);
		var Xe = V(a, 2), Ze = V(B(Xe), 2);
		Z(Ze, 21, () => y, Zr, (e, t, n) => {
			var r = Na();
			let i;
			var a = B(r, !0);
			P(r), H(() => {
				i = _i(r, 1, "tag-item svelte-7nstam", null, i, { selected: G(b) === n }), Q(r, "aria-selected", G(b) === n), Y(a, G(t));
			}), K("click", r, () => ne(G(t))), Ir("mouseenter", r, () => z(b, n, !0)), K("keydown", r, (e) => e.key === "Enter" && ne(G(t))), J(e, r);
		}), P(Ze), qi(Ze, (e) => z(v, e), () => G(v));
		var Qe = V(Ze, 2);
		P(Xe), qi(Xe, (e) => z(m, e), () => G(m));
		var $e = V(Xe, 2), et = V(B($e), 2), tt = B(et), I = (e) => {
			var t = Wr();
			H((e) => Y(t, e), [() => (0, $i.default)("%Y年%m月%d日%H時", new Date(i.data.time))]), J(e, t);
		};
		X(tt, (e) => {
			i.data?.time && e(I);
		}), Le(), P(et);
		var nt = V(et, 2), rt = B(nt), it = V(rt, 2);
		P(nt), P($e), qi($e, (e) => z(h, e), () => G(h));
		var at = V($e, 2), ot = B(at), st = V(B(ot), 2);
		P(ot);
		var ct = V(ot, 2), L = B(ct), lt = (e) => {
			J(e, Pa());
		};
		X(L, (e) => {
			G(d) && e(lt);
		});
		var ut = V(L, 2);
		P(ct), P(at), qi(at, (e) => z(g, e), () => G(g));
		var dt = V(at, 2), ft = B(dt), pt = V(B(ft), 2);
		P(ft);
		var mt = V(ft, 2), ht = B(mt);
		Mi(ht), qi(ht, (e) => z(w, e), () => G(w));
		var gt = V(ht, 2);
		Z(gt, 21, () => G(S), Zr, (e, t, n) => {
			var r = Ia();
			let i;
			var a = B(r), o = B(a);
			oi(o, () => he(G(t).title, G(x)));
			var s = V(o, 2);
			Z(s, 17, () => G(t).tags, Zr, (e, t) => {
				var n = Fa(), r = B(n, !0);
				P(n), H(() => Y(r, G(t))), J(e, n);
			});
			var c = V(s, 2);
			P(a);
			var l = V(a, 2);
			oi(l, () => he(ge(G(t).formatted_body), G(x)), !0), P(l);
			var u = V(l, 2), d = B(u), f = B(d, !0);
			P(d);
			var p = V(d, 2), m = B(p, !0);
			P(p), P(u), P(r), qi(r, (e, t) => T[t] = e, (e) => T?.[e], () => [n]), H(() => {
				i = _i(r, 1, "search-result-item svelte-7nstam", null, i, { selected: G(C) === n }), Y(f, G(t).date), Y(m, G(t).path);
			}), K("click", r, () => se(G(t))), Ir("mouseenter", r, () => z(C, n, !0)), K("keydown", r, (e) => e.key === "Enter" && se(G(t))), K("click", c, (e) => {
				e.stopPropagation(), oe(G(t));
			}), J(e, r);
		}, (e) => {
			var t = Gr(), n = pn(t), r = (e) => {
				J(e, La());
			};
			X(n, (e) => {
				G(x).length >= 2 && e(r);
			}), J(e, t);
		}), P(gt), P(mt);
		var _t = V(mt, 2), vt = B(_t);
		P(_t), P(dt), qi(dt, (e) => z(_, e), () => G(_)), H(() => {
			me.disabled = G(l), Y(_e, G(l) ? "⌛ アップロード中..." : "📷 写真"), Y(ye, `${(o.body ?? "").length ?? ""} 文字`), ke !== (ke = oa) && (A.value = (A.__value = oa) ?? ""), Me !== (Me = aa) && (je.value = (je.__value = aa) ?? ""), j !== (j = sa) && (Pe.value = (Pe.__value = sa) ?? ""), N !== (N = ca) && (M.value = (M.__value = ca) ?? ""), ze.disabled = G(s), Ye.disabled = G(s);
		}), Bi(E, () => o.title, (e) => o.title = e), K("click", k, ee), K("click", ue, re), K("click", me, le), Si(be, () => o.format, (e) => o.format = e), K("keydown", Se, de), Bi(Se, () => o.body, (e) => o.body = e), Hi(n, [], A, () => o.status, (e) => o.status = e), Hi(n, [], je, () => o.status, (e) => o.status = e), Hi(n, [], Pe, () => o.status, (e) => o.status = e), Hi(n, [], M, () => o.status, (e) => o.status = e), K("click", ze, D), K("click", Ye, fe), K("keydown", Ze, te), K("click", Qe, () => G(m).close()), K("click", rt, () => G(h).close()), K("click", it, ce), K("click", st, pe), Ir("load", ut, () => {
			G(d) && z(d, !1);
		}), Ir("error", ut, () => {
			z(d, !1), alert("プレビューの読み込みに失敗しました");
		}), Pr(ut), K("click", pt, () => G(_).close()), K("input", ht, (e) => ie(e)), K("keydown", ht, ae), Bi(ht, () => G(x), (e) => z(x, e)), K("click", vt, () => G(_).close()), J(e, t);
	};
	X(ve, (e) => {
		G(u) ? e(ye) : e(be, -1);
	}), J(e, _e), qe();
}
Lr([
	"click",
	"keydown",
	"input"
]);
//#endregion
//#region src/components/JobList.svelte
var Ba = (e, t = x) => {
	var n = Va(), r = B(n, !0);
	P(n), H(() => {
		_i(n, 1, `status status-${t() ?? ""}`, "svelte-1r6codn"), Y(r, t());
	}), J(e, n);
}, Va = /* @__PURE__ */ q("<span> </span>"), Ha = /* @__PURE__ */ q("<time class=\"time svelte-1r6codn\"> </time>"), Ua = /* @__PURE__ */ q("<span class=\"dep-type svelte-1r6codn\"> </span>"), Wa = /* @__PURE__ */ q("<button><span class=\"dep-id svelte-1r6codn\"> </span> <!> <span class=\"dep-cond svelte-1r6codn\"> </span></button>"), Ga = /* @__PURE__ */ q("<div class=\"loading svelte-1r6codn\"></div>"), Ka = /* @__PURE__ */ q("<span class=\"uniqkey svelte-1r6codn\"> </span>"), qa = /* @__PURE__ */ q("<div class=\"depends-on svelte-1r6codn\"><div class=\"strategy svelte-1r6codn\"> </div> <div class=\"dep-list svelte-1r6codn\"></div></div>"), Ja = /* @__PURE__ */ q("<div class=\"error-text svelte-1r6codn\"> </div>"), Ya = /* @__PURE__ */ q("<tr><td class=\"svelte-1r6codn\"> </td><td class=\"svelte-1r6codn\"><div class=\"type-uniqkey svelte-1r6codn\"><strong class=\"svelte-1r6codn\"> </strong> <!></div></td><td class=\"svelte-1r6codn\"><!></td><td class=\"svelte-1r6codn\"> </td><td class=\"svelte-1r6codn\"><!></td><td class=\"svelte-1r6codn\"><!></td><td class=\"svelte-1r6codn\"><!></td><td class=\"error svelte-1r6codn\"><!></td></tr>"), Xa = /* @__PURE__ */ q("<table class=\"svelte-1r6codn\"><thead class=\"svelte-1r6codn\"><tr class=\"svelte-1r6codn\"><th class=\"svelte-1r6codn\">ID</th><th class=\"svelte-1r6codn\">Type / Uniqkey</th><th class=\"svelte-1r6codn\">Status</th><th class=\"svelte-1r6codn\">Retry</th><th class=\"svelte-1r6codn\">Created At</th><th class=\"svelte-1r6codn\">Finished At</th><th class=\"svelte-1r6codn\">Depends On</th><th class=\"svelte-1r6codn\">Error</th></tr></thead><tbody class=\"svelte-1r6codn\"></tbody></table>"), Za = /* @__PURE__ */ q("<div class=\"job-list svelte-1r6codn\"><div class=\"header svelte-1r6codn\"><h2 class=\"svelte-1r6codn\"> </h2> <div class=\"pagination svelte-1r6codn\"><button class=\"svelte-1r6codn\">新しい方へ</button> <span class=\"svelte-1r6codn\"> </span> <button class=\"svelte-1r6codn\">古い方へ</button> <button class=\"refresh-btn svelte-1r6codn\" style=\"margin-left: 10px;\">更新</button></div></div> <!></div>");
function Qa(e, t) {
	Ke(t, !0);
	let n = (e, t = x, n) => {
		let r = /* @__PURE__ */ zt(() => w(n?.(), !0));
		var i = Ha(), a = B(i, !0);
		P(i), H((e) => {
			Q(i, "datetime", t()), Y(a, e);
		}, [() => G(r) && t() ? m(t()) : "-"]), J(e, i);
	}, r = (e, t = x, n = x) => {
		let r = /* @__PURE__ */ Rt(() => l(t()));
		var i = Wa(), a = B(i), o = B(a);
		P(a);
		var s = V(a, 2), c = (e) => {
			var t = Ua(), n = B(t, !0);
			P(t), H(() => Y(n, G(r).job_type_name)), J(e, t);
		};
		X(s, (e) => {
			G(r) && e(c);
		});
		var d = V(s, 2), f = B(d, !0);
		P(d), P(i), H(() => {
			_i(i, 1, `dep-chip status-${(G(r)?.status || "unknown") ?? ""}`, "svelte-1r6codn"), Y(o, `#${t() ?? ""}`), Q(d, "title", `Condition: ${n() ?? ""}`), Y(f, n() === "completed" ? "✅" : "🏁");
		}), K("click", i, () => u(t())), J(e, i);
	}, i = /* @__PURE__ */ R(tn([])), a = /* @__PURE__ */ R(0), o = /* @__PURE__ */ R(0), s = /* @__PURE__ */ R(null);
	function c(e) {
		if (!e.depends_on?.Valid || !e.depends_on.String || e.depends_on.String === "null") return null;
		try {
			let t = JSON.parse(e.depends_on.String);
			return !t || typeof t != "object" || !Array.isArray(t.dependencies) ? null : t;
		} catch {
			return null;
		}
	}
	function l(e) {
		return G(i).find((t) => t.id === e);
	}
	function u(e) {
		let t = document.getElementById(`job-${e}`);
		t && (t.scrollIntoView({
			behavior: "smooth",
			block: "center"
		}), z(s, e, !0), setTimeout(() => {
			G(s) === e && z(s, null);
		}, 2e3));
	}
	async function d() {
		try {
			let e = await $.get("/admin/api/jobs", {
				limit: 50,
				offset: G(o)
			});
			z(i, e.jobs || [], !0), z(a, e.total || 0, !0);
		} catch (e) {
			console.error(e);
		}
	}
	Zi(d);
	function f() {
		G(o) + 50 < G(a) && (z(o, G(o) + 50), d());
	}
	function p() {
		G(o) - 50 >= 0 && (z(o, G(o) - 50), d());
	}
	function m(e) {
		return (0, $i.default)("%Y-%m-%d %H:%M:%S", new Date(e));
	}
	var h = Za(), g = B(h), _ = B(g), v = B(_);
	P(_);
	var y = V(_, 2), b = B(y), S = V(b, 2), C = B(S);
	P(S);
	var T = V(S, 2), E = V(T, 2);
	P(y), P(g);
	var D = V(g, 2), O = (e) => {
		J(e, Ga());
	}, k = (e) => {
		var t = Xa(), a = V(B(t));
		Z(a, 21, () => G(i), Zr, (e, t) => {
			var i = Ya();
			let a;
			var o = B(i), l = B(o, !0);
			P(o);
			var u = V(o), d = B(u), f = B(d), p = B(f, !0);
			P(f);
			var m = V(f, 2), h = (e) => {
				var n = Ka(), r = B(n, !0);
				P(n), H(() => {
					Q(n, "title", G(t).uniqkey.String), Y(r, G(t).uniqkey.String);
				}), J(e, n);
			};
			X(m, (e) => {
				G(t).uniqkey?.Valid && e(h);
			}), P(d), P(u);
			var g = V(u);
			Ba(B(g), () => G(t).status), P(g);
			var _ = V(g), v = B(_, !0);
			P(_);
			var y = V(_);
			n(B(y), () => G(t).created_at), P(y);
			var b = V(y);
			n(B(b), () => G(t).finished_at.Time, () => G(t).finished_at.Valid), P(b);
			var x = V(b), S = B(x), C = (e) => {
				let n = /* @__PURE__ */ Rt(() => c(G(t)));
				var i = qa(), a = B(i), o = B(a, !0);
				P(a);
				var s = V(a, 2);
				Z(s, 21, () => G(n).dependencies, Zr, (e, t) => {
					r(e, () => G(t).id, () => G(t).condition);
				}), P(s), P(i), H((e) => Y(o, e), [() => (G(n).strategy || "all").toUpperCase()]), J(e, i);
			}, w = /* @__PURE__ */ Rt(() => c(G(t))), T = (e) => {
				J(e, Wr("-"));
			};
			X(S, (e) => {
				G(w) ? e(C) : e(T, -1);
			}), P(x);
			var E = V(x), D = B(E), O = (e) => {
				var n = Ja(), r = B(n, !0);
				P(n), H(() => {
					Q(n, "title", G(t).error_message.String), Y(r, G(t).error_message.String);
				}), J(e, n);
			};
			X(D, (e) => {
				G(t).error_message?.Valid && e(O);
			}), P(E), P(i), H(() => {
				Q(i, "id", `job-${G(t).id ?? ""}`), a = _i(i, 1, "svelte-1r6codn", null, a, { highlighted: G(s) === G(t).id }), Y(l, G(t).id), Y(p, G(t).job_type_name), Y(v, G(t).retry_count);
			}), J(e, i);
		}), P(a), P(t), J(e, t);
	};
	X(D, (e) => {
		$.loading && G(i).length === 0 ? e(O) : e(k, -1);
	}), P(h), H((e) => {
		Y(v, `ジョブ一覧 (${G(a) ?? ""})`), b.disabled = G(o) === 0 || $.loading, Y(C, `${G(o) + 1} - ${e ?? ""} / ${G(a) ?? ""}`), T.disabled = G(o) + 50 >= G(a) || $.loading;
	}, [() => Math.min(G(o) + 50, G(a))]), K("click", b, p), K("click", T, f), K("click", E, d), J(e, h), qe();
}
Lr(["click"]);
//#endregion
//#region src/components/ColorBitmask.svelte
var $a = /* @__PURE__ */ q("<div class=\"empty svelte-wpgtu6\">No Signature</div>"), eo = /* @__PURE__ */ q("<div></div>"), to = /* @__PURE__ */ q("<div class=\"row svelte-wpgtu6\"></div>"), no = /* @__PURE__ */ q("<div class=\"chroma-section svelte-wpgtu6\"></div>"), ro = /* @__PURE__ */ q("<div class=\"chroma-sections svelte-wpgtu6\"></div>"), io = /* @__PURE__ */ q("<div class=\"color-bitmask svelte-wpgtu6\"><!></div>");
function ao(e, t) {
	Ke(t, !0);
	let n = Xi(t, "size", 3, 64), r = /* @__PURE__ */ Rt(() => {
		if (!t.sig) return Array(64).fill(!1);
		try {
			let e = atob(t.sig), n = new Uint8Array(e.length);
			for (let t = 0; t < e.length; t++) n[t] = e.charCodeAt(t);
			let r = [];
			for (let e = 0; e < 8; e++) {
				let t = n[e];
				for (let e = 7; e >= 0; e--) r.push((t >> e & 1) == 1);
			}
			return r.reverse();
		} catch (e) {
			return console.error("Failed to decode sig:", e), Array(64).fill(!1);
		}
	});
	function i(e) {
		let t = e >> 5 & 1, n = e >> 4 & 1, r = e >> 3 & 1, i = e >> 2 & 1, a = e >> 1 & 1, o = e & 1, s = n << 1 | i, c = t << 2 | r << 1 | a, l = o;
		return `oklch(${[
			25,
			45,
			65,
			85
		][s]}% ${l === 0 ? .01 : .15} ${c * 45})`;
	}
	function a(e, t, n) {
		let r = e >> 1 & 1, i = e & 1, a = t >> 2 & 1, o = t >> 1 & 1, s = t & 1, c = n & 1;
		return a << 5 | r << 4 | o << 3 | i << 2 | s << 1 | c;
	}
	var o = io(), s = B(o), c = (e) => {
		J(e, $a());
	}, l = (e) => {
		var t = ro();
		Z(t, 20, () => [1, 0], Zr, (e, t) => {
			var n = no();
			Z(n, 20, () => [
				3,
				2,
				1,
				0
			], Zr, (e, n) => {
				var o = to();
				Z(o, 20, () => [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7
				], Zr, (e, o) => {
					let s = /* @__PURE__ */ Rt(() => a(n, o, t));
					var c = eo();
					let l;
					H((e) => {
						l = _i(c, 1, "bit svelte-wpgtu6", null, l, { active: G(r)[G(s)] }), yi(c, `background-color: ${e ?? ""}`), Q(c, "title", `L=${n ?? ""} H=${o * 45} C=${t ?? ""}`);
					}, [() => i(G(s))]), J(e, c);
				}), P(o), J(e, o);
			}), P(n), H(() => Q(n, "title", t === 1 ? "Vivid Colors" : "Muted Colors")), J(e, n);
		}), P(t), J(e, t);
	};
	X(s, (e) => {
		t.sig ? e(l, -1) : e(c);
	}), P(o), H(() => yi(o, `--size: ${n() ?? ""}px`)), J(e, o), qe();
}
//#endregion
//#region src/components/R2UsageStats.svelte
var oo = /* @__PURE__ */ q("<li class=\"svelte-1w9i976\"><span class=\"action svelte-1w9i976\"> </span>: <span class=\"count svelte-1w9i976\"> </span></li>"), so = /* @__PURE__ */ q("<div class=\"tooltip svelte-1w9i976\"><div class=\"tooltip-title svelte-1w9i976\">Class A Breakdown</div> <ul class=\"svelte-1w9i976\"></ul></div>"), co = /* @__PURE__ */ q("<li class=\"svelte-1w9i976\"><span class=\"action svelte-1w9i976\"> </span>: <span class=\"count svelte-1w9i976\"> </span></li>"), lo = /* @__PURE__ */ q("<div class=\"tooltip svelte-1w9i976\"><div class=\"tooltip-title svelte-1w9i976\">Class B Breakdown</div> <ul class=\"svelte-1w9i976\"></ul></div>"), uo = /* @__PURE__ */ q("<div class=\"stat-card svelte-1w9i976\"><div class=\"stat-label svelte-1w9i976\">Storage (Free: 10GB)</div> <div class=\"stat-value svelte-1w9i976\"> </div> <div class=\"stat-sub svelte-1w9i976\"> </div> <div class=\"stat-progress svelte-1w9i976\"><div class=\"bar svelte-1w9i976\"></div></div></div> <div class=\"stat-card has-tooltip svelte-1w9i976\"><div class=\"stat-label svelte-1w9i976\">Class A (Free: 1M/mo)</div> <div class=\"stat-value svelte-1w9i976\"> </div> <div class=\"stat-sub svelte-1w9i976\">Operations</div> <div class=\"stat-progress svelte-1w9i976\"><div class=\"bar svelte-1w9i976\"></div></div> <!></div> <div class=\"stat-card has-tooltip svelte-1w9i976\"><div class=\"stat-label svelte-1w9i976\">Class B (Free: 10M/mo)</div> <div class=\"stat-value svelte-1w9i976\"> </div> <div class=\"stat-sub svelte-1w9i976\">Operations</div> <div class=\"stat-progress svelte-1w9i976\"><div class=\"bar svelte-1w9i976\"></div></div> <!></div>", 1), fo = /* @__PURE__ */ q("<div class=\"stat-card error-card svelte-1w9i976\"><div class=\"stat-label svelte-1w9i976\">R2 Status</div> <div class=\"stat-value svelte-1w9i976\" style=\"font-size: 0.9rem; color: #d32f2f;\"> </div></div>"), po = /* @__PURE__ */ q("<div class=\"stat-card skeleton svelte-1w9i976\"></div> <div class=\"stat-card skeleton svelte-1w9i976\"></div> <div class=\"stat-card skeleton svelte-1w9i976\"></div>", 1), mo = /* @__PURE__ */ q("<div class=\"r2-stats svelte-1w9i976\"><!></div>");
function ho(e, t) {
	Ke(t, !0);
	let n = /* @__PURE__ */ R(null), r = /* @__PURE__ */ R(null);
	async function i() {
		try {
			z(n, await $.get("/admin/api/r2/usage"), !0);
		} catch (e) {
			console.error("Failed to fetch R2 usage:", e), z(r, "Failed to load R2 usage data");
		}
	}
	Zi(i);
	function a(e) {
		if (e === 0) return "0 B";
		let t = 1024, n = [
			"B",
			"KB",
			"MB",
			"GB",
			"TB"
		], r = Math.floor(Math.log(e) / Math.log(t));
		return parseFloat((e / t ** +r).toFixed(2)) + " " + n[r];
	}
	let o = [
		"PutObject",
		"CopyObject",
		"ListObjects",
		"CompleteMultipartUpload",
		"CreateMultipartUpload",
		"UploadPart",
		"UploadPartCopy",
		"ListBuckets",
		"PutBucket",
		"DeleteObject",
		"DeleteObjects"
	], s = [
		"HeadObject",
		"GetObject",
		"HeadBucket",
		"GetBucketEncryption",
		"GetBucketLocation",
		"GetBucketPolicy"
	], c = /* @__PURE__ */ Rt(() => G(n) ? (G(n).operations || []).filter((e) => o.includes(e.action_type)).reduce((e, t) => e + t.requests, 0) : 0), l = /* @__PURE__ */ Rt(() => G(n) ? (G(n).operations || []).filter((e) => s.includes(e.action_type)).reduce((e, t) => e + t.requests, 0) : 0), u = /* @__PURE__ */ Rt(() => G(n) ? (G(n).operations || []).filter((e) => o.includes(e.action_type)).sort((e, t) => t.requests - e.requests) : []), d = /* @__PURE__ */ Rt(() => G(n) ? (G(n).operations || []).filter((e) => s.includes(e.action_type)).sort((e, t) => t.requests - e.requests) : []);
	var f = mo(), p = B(f), m = (e) => {
		var t = uo(), r = pn(t), i = V(B(r), 2), o = B(i, !0);
		P(i);
		var s = V(i, 2), f = B(s);
		P(s);
		var p = V(s, 2), m = B(p);
		P(p), P(r);
		var h = V(r, 2), g = V(B(h), 2), _ = B(g, !0);
		P(g);
		var v = V(g, 4), y = B(v);
		P(v);
		var b = V(v, 2), x = (e) => {
			var t = so(), n = V(B(t), 2);
			Z(n, 21, () => G(u), Zr, (e, t) => {
				var n = oo(), r = B(n), i = B(r, !0);
				P(r);
				var a = V(r, 2), o = B(a, !0);
				P(a), P(n), H((e) => {
					Y(i, G(t).action_type), Y(o, e);
				}, [() => (G(t).requests ?? 0).toLocaleString()]), J(e, n);
			}), P(n), P(t), J(e, t);
		};
		X(b, (e) => {
			G(u).length > 0 && e(x);
		}), P(h);
		var S = V(h, 2), C = V(B(S), 2), w = B(C, !0);
		P(C);
		var T = V(C, 4), E = B(T);
		P(T);
		var D = V(T, 2), O = (e) => {
			var t = lo(), n = V(B(t), 2);
			Z(n, 21, () => G(d), Zr, (e, t) => {
				var n = co(), r = B(n), i = B(r, !0);
				P(r);
				var a = V(r, 2), o = B(a, !0);
				P(a), P(n), H((e) => {
					Y(i, G(t).action_type), Y(o, e);
				}, [() => (G(t).requests ?? 0).toLocaleString()]), J(e, n);
			}), P(n), P(t), J(e, t);
		};
		X(D, (e) => {
			G(d).length > 0 && e(O);
		}), P(S), H((e, t, n, r, i, a, s) => {
			Y(o, e), Y(f, `${t ?? ""} objects`), yi(m, `width: ${n ?? ""}%`), Y(_, r), yi(y, `width: ${i ?? ""}%`), Y(w, a), yi(E, `width: ${s ?? ""}%`);
		}, [
			() => a(G(n).storage_usage_bytes ?? 0),
			() => (G(n).object_count ?? 0).toLocaleString(),
			() => Math.min(100, (G(n).storage_usage_bytes ?? 0) / (10 * 1024 * 1024 * 1024) * 100),
			() => (G(c) ?? 0).toLocaleString(),
			() => Math.min(100, (G(c) ?? 0) / 1e6 * 100),
			() => (G(l) ?? 0).toLocaleString(),
			() => Math.min(100, (G(l) ?? 0) / 1e7 * 100)
		]), J(e, t);
	}, h = (e) => {
		var t = fo(), n = V(B(t), 2), i = B(n, !0);
		P(n), P(t), H(() => Y(i, G(r))), J(e, t);
	}, g = (e) => {
		var t = po();
		Le(4), J(e, t);
	};
	X(p, (e) => {
		G(n) ? e(m) : G(r) ? e(h, 1) : e(g, -1);
	}), P(f), J(e, f), qe();
}
//#endregion
//#region src/components/ImageList.svelte
var go = /* @__PURE__ */ q("<div class=\"loading svelte-xxb0sp\">読み込み中...</div>"), _o = /* @__PURE__ */ q("<button class=\"indexed-icon svelte-xxb0sp\" title=\"類似画像を検索\">🔍</button>"), vo = /* @__PURE__ */ q("<div class=\"image-item svelte-xxb0sp\"><div class=\"img-container svelte-xxb0sp\"><img alt=\"\" loading=\"lazy\" class=\"svelte-xxb0sp\"/> <!></div> <div class=\"info svelte-xxb0sp\"><!> <div class=\"entry-link svelte-xxb0sp\"><a class=\"svelte-xxb0sp\">Entry: <strong class=\"svelte-xxb0sp\"> </strong></a></div> <div class=\"id svelte-xxb0sp\"> </div></div></div>"), yo = /* @__PURE__ */ q("<div class=\"overlay svelte-xxb0sp\"><div class=\"loading-spinner svelte-xxb0sp\"></div></div>"), bo = /* @__PURE__ */ q("<div class=\"grid-container svelte-xxb0sp\"><div></div> <!></div>"), xo = /* @__PURE__ */ q("<div class=\"selected-compare svelte-xxb0sp\"><div class=\"image-item target svelte-xxb0sp\"><div class=\"img-container svelte-xxb0sp\"><img alt=\"\" class=\"svelte-xxb0sp\"/></div> <div class=\"info svelte-xxb0sp\"><!> <div class=\"svelte-xxb0sp\">Selected Image</div></div></div> <div class=\"arrow svelte-xxb0sp\">→</div></div>"), So = /* @__PURE__ */ q("<div class=\"loading svelte-xxb0sp\">検索中...</div>"), Co = /* @__PURE__ */ q("<p class=\"svelte-xxb0sp\">類似画像は見つかりませんでした。</p>"), wo = /* @__PURE__ */ q("<div class=\"image-item svelte-xxb0sp\"><div class=\"img-container svelte-xxb0sp\"><img alt=\"\" loading=\"lazy\" class=\"svelte-xxb0sp\"/></div> <div class=\"info svelte-xxb0sp\"><!> <div class=\"entry-link svelte-xxb0sp\"><a class=\"svelte-xxb0sp\">Entry: <strong class=\"svelte-xxb0sp\"> </strong></a></div> <div class=\"id svelte-xxb0sp\"> </div></div></div>"), To = /* @__PURE__ */ q("<div></div>"), Eo = /* @__PURE__ */ q("<div class=\"image-list svelte-xxb0sp\"><div class=\"header svelte-xxb0sp\"><div class=\"title-area svelte-xxb0sp\"><h2 class=\"svelte-xxb0sp\"> </h2> <a href=\"https://dash.cloudflare.com/d52dc19d3368d36eecf4b48d5eb2dd44/r2/default/buckets/lowreal\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"r2-link svelte-xxb0sp\">R2 Dashboard ↗</a></div> <div class=\"pagination svelte-xxb0sp\"><button class=\"svelte-xxb0sp\">前へ</button> <span class=\"svelte-xxb0sp\"> </span> <button class=\"svelte-xxb0sp\">次へ</button></div></div> <!> <!></div> <dialog id=\"similarDialog\" class=\"svelte-xxb0sp\"><div class=\"dialog-header svelte-xxb0sp\"><h3 class=\"svelte-xxb0sp\">類似画像一覧</h3> <button type=\"button\" class=\"close-btn svelte-xxb0sp\">×</button></div> <div class=\"dialog-content svelte-xxb0sp\"><!> <!></div></dialog>", 1);
function Do(e, t) {
	Ke(t, !0);
	let n = /* @__PURE__ */ R(tn([])), r = /* @__PURE__ */ R(0), i = /* @__PURE__ */ R(0), a = /* @__PURE__ */ R(tn([])), o = /* @__PURE__ */ R(null), s = /* @__PURE__ */ R(null);
	async function c() {
		try {
			let e = await $.get(`/admin/api/images?limit=20&offset=${G(r)}`);
			z(n, e.images || [], !0), z(i, e.total || 0, !0);
		} catch (e) {
			console.error(e);
		}
	}
	async function l(e) {
		z(o, e, !0), z(a, [], !0), G(s).showModal();
		try {
			z(a, (await $.get(`/admin/api/image/${e.id}/similar`)).similar || [], !0);
		} catch (e) {
			console.error(e);
		}
	}
	Zi(c);
	function u() {
		G(r) + 20 < G(i) && (z(r, G(r) + 20), c());
	}
	function d() {
		G(r) - 20 >= 0 && (z(r, G(r) - 20), c());
	}
	var f = Eo(), p = pn(f), m = B(p), h = B(m), g = B(h), _ = B(g);
	P(g), Le(2), P(h);
	var v = V(h, 2), y = B(v), b = V(y, 2), x = B(b);
	P(b);
	var S = V(b, 2);
	P(v), P(m);
	var C = V(m, 2);
	ho(C, {});
	var w = V(C, 2), T = (e) => {
		J(e, go());
	}, E = (e) => {
		var t = bo(), r = B(t);
		let i;
		Z(r, 21, () => G(n), (e) => e.id, (e, t) => {
			var n = vo(), r = B(n), i = B(r), a = V(i, 2), o = (e) => {
				var n = _o();
				K("click", n, () => l(G(t))), J(e, n);
			};
			X(a, (e) => {
				G(t).sig?.length > 0 && e(o);
			}), P(r);
			var s = V(r, 2), c = B(s);
			ao(c, { get sig() {
				return G(t).sig;
			} });
			var u = V(c, 2), d = B(u), f = V(B(d)), p = B(f, !0);
			P(f), P(d), P(u);
			var m = V(u, 2), h = B(m);
			P(m), P(s), P(n), H(() => {
				Q(i, "src", G(t).uri), Q(d, "href", `/admin/edit?id=${G(t).entry_id ?? ""}`), Y(p, G(t).entry_id), Y(h, `ID: ${G(t).id ?? ""}`);
			}), J(e, n);
		}), P(r);
		var a = V(r, 2), o = (e) => {
			J(e, yo());
		};
		X(a, (e) => {
			$.loading && e(o);
		}), P(t), H(() => i = _i(r, 1, "grid svelte-xxb0sp", null, i, { "is-loading": $.loading })), J(e, t);
	};
	X(w, (e) => {
		$.loading && G(n).length === 0 ? e(T) : e(E, -1);
	}), P(p);
	var D = V(p, 2), O = B(D), k = V(B(O), 2);
	P(O);
	var ee = V(O, 2), te = B(ee), ne = (e) => {
		var t = xo(), n = B(t), r = B(n), i = B(r);
		P(r);
		var a = V(r, 2);
		ao(B(a), { get sig() {
			return G(o).sig;
		} }), Le(2), P(a), P(n), Le(2), P(t), H(() => Q(i, "src", G(o).uri)), J(e, t);
	};
	X(te, (e) => {
		G(o) && e(ne);
	});
	var re = V(te, 2), ie = (e) => {
		J(e, So());
	}, ae = (e) => {
		J(e, Co());
	}, oe = (e) => {
		var t = To();
		let n;
		Z(t, 21, () => G(a), (e) => e.id, (e, t) => {
			var n = wo(), r = B(n), i = B(r);
			P(r);
			var a = V(r, 2), o = B(a);
			ao(o, { get sig() {
				return G(t).sig;
			} });
			var c = V(o, 2), l = B(c), u = V(B(l)), d = B(u, !0);
			P(u), P(l), P(c);
			var f = V(c, 2), p = B(f);
			P(f), P(a), P(n), H(() => {
				Q(i, "src", G(t).uri), Q(l, "href", `/admin/edit?id=${G(t).entry_id ?? ""}`), Y(d, G(t).entry_id), Y(p, `ID: ${G(t).id ?? ""} / Score: ${G(t).score ?? ""}`);
			}), K("click", l, () => G(s).close()), J(e, n);
		}), P(t), H(() => n = _i(t, 1, "grid similar-grid svelte-xxb0sp", null, n, { "is-loading": $.loading })), J(e, t);
	};
	X(re, (e) => {
		$.loading && G(a).length === 0 ? e(ie) : G(a).length === 0 ? e(ae, 1) : e(oe, -1);
	}), P(ee), P(D), qi(D, (e) => z(s, e), () => G(s)), H((e) => {
		Y(_, `画像一覧 (${G(i) ?? ""})`), y.disabled = G(r) === 0, Y(x, `${G(r) + 1} - ${e ?? ""} / ${G(i) ?? ""}`), S.disabled = G(r) + 20 >= G(i);
	}, [() => Math.min(G(r) + 20, G(i))]), K("click", y, d), K("click", S, u), K("click", k, () => G(s).close()), J(e, f), qe();
}
Lr(["click"]);
//#endregion
//#region src/components/InfoPage.svelte
var Oo = /* @__PURE__ */ q("<div class=\"loading-spinner-container svelte-6rw159\"><div class=\"loading-spinner svelte-6rw159\"></div></div>"), ko = /* @__PURE__ */ q("<span class=\"term-badge svelte-6rw159\"> </span>"), Ao = /* @__PURE__ */ q("<div class=\"sections svelte-6rw159\"><section class=\"svelte-6rw159\"><h3 class=\"svelte-6rw159\">TF-IDF 統計</h3> <div class=\"table-container svelte-6rw159\"><table class=\"svelte-6rw159\"><tbody class=\"svelte-6rw159\"><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">総語彙数 (Terms)</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">インデックス済みエントリ</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">関連エントリ計算済み</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">総関連ペア数</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">平均類似度スコア</th><td class=\"svelte-6rw159\"> </td></tr></tbody></table></div> <div style=\"margin-top: 10px;\" class=\"svelte-6rw159\"><h4 class=\"svelte-6rw159\">頻出単語 (Top 20 DF)</h4> <div class=\"top-terms svelte-6rw159\"></div></div></section> <section class=\"svelte-6rw159\"><h3 class=\"svelte-6rw159\">画像統計</h3> <div class=\"table-container svelte-6rw159\"><table class=\"svelte-6rw159\"><tbody class=\"svelte-6rw159\"><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">総画像数</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">未インデックス画像数</th><td class=\"svelte-6rw159\"> </td></tr></tbody></table></div></section> <section class=\"svelte-6rw159\"><h3 class=\"svelte-6rw159\">全般</h3> <div class=\"table-container svelte-6rw159\"><table class=\"svelte-6rw159\"><tbody class=\"svelte-6rw159\"><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">IsDevelopment</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">AppHash</th><td class=\"svelte-6rw159\"><code class=\"svelte-6rw159\"> </code></td></tr></tbody></table></div></section> <section class=\"svelte-6rw159\"><h3 class=\"svelte-6rw159\">デバッグ情報</h3> <div class=\"table-container svelte-6rw159\"><table class=\"svelte-6rw159\"><tbody class=\"svelte-6rw159\"><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">Go Version</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">Goroutines</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">Start Time</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">Uptime</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">Mem Alloc</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">Mem Total Alloc</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">Mem Sys</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">Num GC</th><td class=\"svelte-6rw159\"> </td></tr></tbody></table></div></section> <section class=\"svelte-6rw159\"><h3 class=\"svelte-6rw159\">設定 (Config)</h3> <pre class=\"svelte-6rw159\"> </pre></section></div>"), jo = /* @__PURE__ */ q("<div class=\"info-page svelte-6rw159\"><div class=\"header svelte-6rw159\"><h2 class=\"svelte-6rw159\">システム情報</h2></div> <!></div>");
function Mo(e, t) {
	Ke(t, !0);
	let n = /* @__PURE__ */ R(null);
	async function r() {
		try {
			z(n, await $.get("/admin/api/info"), !0);
		} catch (e) {
			console.error(e);
		}
	}
	Zi(r);
	function i(e) {
		if (e === 0) return "0 B";
		let t = 1024, n = [
			"B",
			"KB",
			"MB",
			"GB",
			"TB"
		], r = Math.floor(Math.log(e) / Math.log(t));
		return parseFloat((e / t ** +r).toFixed(2)) + " " + n[r];
	}
	var a = jo(), o = V(B(a), 2), s = (e) => {
		J(e, Oo());
	}, c = (e) => {
		var t = Ao(), r = B(t), a = V(B(r), 2), o = B(a), s = B(o), c = B(s), l = V(B(c)), u = B(l, !0);
		P(l), P(c);
		var d = V(c), f = V(B(d)), p = B(f, !0);
		P(f), P(d);
		var m = V(d), h = V(B(m)), g = B(h, !0);
		P(h), P(m);
		var _ = V(m), v = V(B(_)), y = B(v, !0);
		P(v), P(_);
		var b = V(_), x = V(B(b)), S = B(x, !0);
		P(x), P(b), P(s), P(o), P(a);
		var C = V(a, 2), w = V(B(C), 2);
		Z(w, 21, () => G(n).tfidf_stats?.top_terms ?? [], Zr, (e, t) => {
			var n = ko(), r = B(n, !0);
			P(n), H(() => {
				Q(n, "title", `DF: ${G(t).df ?? ""}`), Y(r, G(t).term);
			}), J(e, n);
		}), P(w), P(C), P(r);
		var T = V(r, 2), E = V(B(T), 2), D = B(E), O = B(D), k = B(O), ee = V(B(k)), te = B(ee, !0);
		P(ee), P(k);
		var ne = V(k), re = V(B(ne)), ie = B(re, !0);
		P(re), P(ne), P(O), P(D), P(E), P(T);
		var ae = V(T, 2), oe = V(B(ae), 2), se = B(oe), ce = B(se), le = B(ce), ue = V(B(le)), de = B(ue, !0);
		P(ue), P(le);
		var fe = V(le), pe = V(B(fe)), me = B(pe), he = B(me, !0);
		P(me), P(pe), P(fe), P(ce), P(se), P(oe), P(ae);
		var ge = V(ae, 2), _e = V(B(ge), 2), ve = B(_e), ye = B(ve), be = B(ye), xe = V(B(be)), Se = B(xe, !0);
		P(xe), P(be);
		var Ce = V(be), we = V(B(Ce)), Te = B(we, !0);
		P(we), P(Ce);
		var Ee = V(Ce), De = V(B(Ee)), Oe = B(De, !0);
		P(De), P(Ee);
		var A = V(Ee), ke = V(B(A)), Ae = B(ke, !0);
		P(ke), P(A);
		var je = V(A), Me = V(B(je)), Ne = B(Me, !0);
		P(Me), P(je);
		var Pe = V(je), j = V(B(Pe)), Fe = B(j, !0);
		P(j), P(Pe);
		var M = V(Pe), N = V(B(M)), Ie = B(N, !0);
		P(N), P(M);
		var Le = V(M), Re = V(B(Le)), ze = B(Re, !0);
		P(Re), P(Le), P(ye), P(ve), P(_e), P(ge);
		var Be = V(ge, 2), Ve = V(B(Be), 2), He = B(Ve, !0);
		P(Ve), P(Be), P(t), H((e, t, r, i, a, o) => {
			Y(u, G(n).tfidf_stats?.total_terms ?? 0), Y(p, G(n).tfidf_stats?.indexed_entries ?? 0), Y(g, G(n).tfidf_stats?.entries_with_related ?? 0), Y(y, G(n).tfidf_stats?.total_related_pairs ?? 0), Y(S, e), Y(te, G(n).image_stats?.total_images ?? 0), Y(ie, G(n).image_stats?.unindexed_images ?? 0), Y(de, G(n).is_development), Y(he, G(n).app_hash), Y(Se, G(n).debug_info.go_version), Y(Te, G(n).debug_info.num_goroutine), Y(Oe, t), Y(Ae, G(n).debug_info.uptime), Y(Ne, r), Y(Fe, i), Y(Ie, a), Y(ze, G(n).debug_info.num_gc), Y(He, o);
		}, [
			() => G(n).tfidf_stats?.avg_score?.toFixed(4) ?? "0.0000",
			() => new Date(G(n).debug_info.start_time).toLocaleString(),
			() => i(G(n).debug_info.mem_alloc),
			() => i(G(n).debug_info.mem_total_alloc),
			() => i(G(n).debug_info.mem_sys),
			() => JSON.stringify(G(n).config, null, 2)
		]), J(e, t);
	};
	X(o, (e) => {
		$.loading && !G(n) ? e(s) : G(n) && e(c, 1);
	}), P(a), J(e, a), qe();
}
//#endregion
//#region src/components/CacheList.svelte
var No = /* @__PURE__ */ q("<div class=\"stats-grid svelte-1y3ri9y\"><div class=\"stat-card svelte-1y3ri9y\"><div class=\"label svelte-1y3ri9y\">キャッシュ数</div> <div class=\"value svelte-1y3ri9y\"> </div></div> <div class=\"stat-card svelte-1y3ri9y\"><div class=\"label svelte-1y3ri9y\">合計サイズ</div> <div class=\"value svelte-1y3ri9y\"> </div></div> <div class=\"stat-card svelte-1y3ri9y\"><div class=\"label svelte-1y3ri9y\">最古</div> <div class=\"value date svelte-1y3ri9y\"> </div></div> <div class=\"stat-card svelte-1y3ri9y\"><div class=\"label svelte-1y3ri9y\">最新</div> <div class=\"value date svelte-1y3ri9y\"> </div></div></div>"), Po = /* @__PURE__ */ q("<tr><td class=\"svelte-1y3ri9y\"><code class=\"svelte-1y3ri9y\"> </code></td><td class=\"svelte-1y3ri9y\"><code class=\"svelte-1y3ri9y\"> </code></td></tr>"), Fo = /* @__PURE__ */ q("<section class=\"metadata-section svelte-1y3ri9y\"><h3>メタデータ</h3> <div class=\"table-container svelte-1y3ri9y\"><table class=\"svelte-1y3ri9y\"><thead><tr><th class=\"svelte-1y3ri9y\">Key</th><th class=\"svelte-1y3ri9y\">Value</th></tr></thead><tbody></tbody></table></div></section>"), Io = /* @__PURE__ */ q("<tr><td class=\"cache-key svelte-1y3ri9y\"><code class=\"svelte-1y3ri9y\"> </code></td><td class=\"svelte-1y3ri9y\"> </td><td class=\"svelte-1y3ri9y\"><small> </small></td><td class=\"svelte-1y3ri9y\"> </td><td class=\"svelte-1y3ri9y\"><button class=\"delete-button svelte-1y3ri9y\">削除</button></td></tr>"), Lo = /* @__PURE__ */ q("<div class=\"cache-list-page svelte-1y3ri9y\"><div class=\"header svelte-1y3ri9y\"><h2>ページキャッシュ管理</h2> <div class=\"actions\"><button class=\"purge-button svelte-1y3ri9y\">全キャッシュ削除</button></div></div> <!> <!> <div class=\"table-container svelte-1y3ri9y\"><table class=\"svelte-1y3ri9y\"><thead><tr><th> </th><th> </th><th class=\"svelte-1y3ri9y\">Type</th><th> </th><th class=\"svelte-1y3ri9y\">Actions</th></tr></thead><tbody></tbody></table></div></div>");
function Ro(e, t) {
	Ke(t, !0);
	let n = /* @__PURE__ */ R(null), r = /* @__PURE__ */ R(tn([])), i = /* @__PURE__ */ R(tn([])), a = /* @__PURE__ */ R("created_at"), o = /* @__PURE__ */ R("desc");
	async function s() {
		try {
			let e = await $.get("/admin/api/cache/stats");
			z(n, e.stats, !0), z(r, e.metadata, !0);
		} catch (e) {
			console.error(e);
		}
	}
	async function c() {
		try {
			z(i, (await $.get("/admin/api/cache/list")).entries, !0);
		} catch (e) {
			console.error(e);
		}
	}
	Zi(() => {
		s(), c();
	});
	async function l() {
		if (confirm("全てのキャッシュを削除しますか？")) try {
			await $.post("/admin/api/cache/purge", void 0), await s(), await c();
		} catch (e) {
			console.error(e);
		}
	}
	async function u(e) {
		try {
			await $.post(`/admin/api/cache/purge?key=${encodeURIComponent(e)}`, void 0), await s(), await c();
		} catch (e) {
			console.error(e);
		}
	}
	function d(e) {
		if (e === 0) return "0 B";
		let t = 1024, n = [
			"B",
			"KB",
			"MB",
			"GB",
			"TB"
		], r = Math.floor(Math.log(e) / Math.log(t));
		return parseFloat((e / t ** +r).toFixed(2)) + " " + n[r];
	}
	let f = /* @__PURE__ */ Rt(() => [...G(i)].sort((e, t) => {
		let n, r;
		return G(a) === "key" ? (n = e.cache_key, r = t.cache_key) : G(a) === "size" ? (n = e.size?.Int64 ?? 0, r = t.size?.Int64 ?? 0) : (n = new Date(e.created_at).getTime(), r = new Date(t.created_at).getTime()), n < r ? G(o) === "asc" ? -1 : 1 : n > r ? G(o) === "asc" ? 1 : -1 : 0;
	}));
	function p(e) {
		G(a) === e ? z(o, G(o) === "asc" ? "desc" : "asc", !0) : (z(a, e, !0), z(o, "desc"));
	}
	var m = Lo(), h = B(m), g = V(B(h), 2), _ = B(g);
	P(g), P(h);
	var v = V(h, 2), y = (e) => {
		var t = No(), r = B(t), i = V(B(r), 2), a = B(i, !0);
		P(i), P(r);
		var o = V(r, 2), s = V(B(o), 2), c = B(s, !0);
		P(s), P(o);
		var l = V(o, 2), u = V(B(l), 2), f = B(u, !0);
		P(u), P(l);
		var p = V(l, 2), m = V(B(p), 2), h = B(m, !0);
		P(m), P(p), P(t), H((e, t, r) => {
			Y(a, G(n).total_count), Y(c, e), Y(f, t), Y(h, r);
		}, [
			() => d(Number(G(n).total_size)),
			() => G(n).oldest_at ? new Date(String(G(n).oldest_at)).toLocaleString() : "-",
			() => G(n).newest_at ? new Date(String(G(n).newest_at)).toLocaleString() : "-"
		]), J(e, t);
	};
	X(v, (e) => {
		G(n) && e(y);
	});
	var b = V(v, 2), x = (e) => {
		var t = Fo(), n = V(B(t), 2), i = B(n), a = V(B(i));
		Z(a, 21, () => G(r), Zr, (e, t) => {
			var n = Po(), r = B(n), i = B(r), a = B(i, !0);
			P(i), P(r);
			var o = V(r), s = B(o), c = B(s, !0);
			P(s), P(o), P(n), H(() => {
				Y(a, G(t).key), Y(c, G(t).value);
			}), J(e, n);
		}), P(a), P(i), P(n), P(t), J(e, t);
	};
	X(b, (e) => {
		G(r).length > 0 && e(x);
	});
	var S = V(b, 2), C = B(S), w = B(C), T = B(w), E = B(T);
	let D;
	var O = B(E);
	P(E);
	var k = V(E);
	let ee;
	var te = B(k);
	P(k);
	var ne = V(k, 2);
	let re;
	var ie = B(ne);
	P(ne), Le(), P(T), P(w);
	var ae = V(w);
	Z(ae, 21, () => G(f), Zr, (e, t) => {
		var n = Io(), r = B(n), i = B(r), a = B(i, !0);
		P(i), P(r);
		var o = V(r), s = B(o, !0);
		P(o);
		var c = V(o), l = B(c), f = B(l, !0);
		P(l), P(c);
		var p = V(c), m = B(p, !0);
		P(p);
		var h = V(p), g = B(h);
		P(h), P(n), H((e, n) => {
			Y(a, G(t).cache_key), Y(s, e), Y(f, G(t).content_type), Y(m, n);
		}, [() => d(G(t).size?.Int64 ?? 0), () => new Date(G(t).created_at).toLocaleString()]), K("click", g, () => u(G(t).cache_key)), J(e, n);
	}), P(ae), P(C), P(S), P(m), H(() => {
		D = _i(E, 1, "sortable svelte-1y3ri9y", null, D, { active: G(a) === "key" }), Y(O, `Key ${G(a) === "key" ? G(o) === "asc" ? "↑" : "↓" : ""}`), ee = _i(k, 1, "sortable svelte-1y3ri9y", null, ee, { active: G(a) === "size" }), Y(te, `Size ${G(a) === "size" ? G(o) === "asc" ? "↑" : "↓" : ""}`), re = _i(ne, 1, "sortable svelte-1y3ri9y", null, re, { active: G(a) === "created_at" }), Y(ie, `Created At ${G(a) === "created_at" ? G(o) === "asc" ? "↑" : "↓" : ""}`);
	}), K("click", _, l), K("click", E, () => p("key")), K("click", k, () => p("size")), K("click", ne, () => p("created_at")), J(e, m), qe();
}
Lr(["click"]);
//#endregion
//#region src/App.svelte
var zo = /* @__PURE__ */ q("<a> </a>"), Bo = /* @__PURE__ */ q("<div class=\"admin-app svelte-1n46o8q\"><header><div class=\"header-left svelte-1n46o8q\"><h1 class=\"svelte-1n46o8q\"><a href=\"/admin/\" class=\"svelte-1n46o8q\"><img src=\"/images/hanrangen-icon.svg\" alt=\"Hanrangon\" class=\"logo svelte-1n46o8q\"/></a></h1> <div class=\"ci-badge svelte-1n46o8q\"><a href=\"https://github.com/cho45/Hanrangon/actions/workflows/ci.yml\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"svelte-1n46o8q\"><img src=\"https://img.shields.io/github/actions/workflow/status/cho45/Hanrangon/ci.yml?branch=main&amp;label=ci&amp;style=flat-square\" alt=\"CI Status\" class=\"svelte-1n46o8q\"/></a> <a href=\"https://github.com/cho45/Hanrangon/actions/workflows/lint.yml\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"svelte-1n46o8q\"><img src=\"https://img.shields.io/github/actions/workflow/status/cho45/Hanrangon/lint.yml?branch=main&amp;label=lint&amp;style=flat-square\" alt=\"Lint Status\" class=\"svelte-1n46o8q\"/></a></div></div> <nav class=\"main-nav svelte-1n46o8q\"><ul class=\"svelte-1n46o8q\"><li><a href=\"/\" class=\"svelte-1n46o8q\">サイト確認</a></li> <li><a href=\"/logout\" class=\"svelte-1n46o8q\">ログアウト</a></li></ul></nav></header> <nav></nav> <main class=\"content svelte-1n46o8q\"><!></main></div>");
function Vo(e, t) {
	Ke(t, !0);
	let n = /* @__PURE__ */ R(tn(window.location.pathname)), r = /* @__PURE__ */ R(tn(new URLSearchParams(window.location.search)));
	Zi(() => {
		let e = () => {
			z(n, window.location.pathname, !0), z(r, new URLSearchParams(window.location.search), !0);
		};
		return window.addEventListener("popstate", e), () => window.removeEventListener("popstate", e);
	});
	function i(e, t) {
		t && t.preventDefault(), window.history.pushState({}, "", e), z(n, window.location.pathname, !0), z(r, new URLSearchParams(window.location.search), !0);
	}
	let a = {
		"/admin/edit": {
			component: za,
			page: "edit",
			getProps: (e) => ({
				id: e,
				onSave: (e) => window.location.href = e
			})
		},
		"/admin/jobs": {
			component: Qa,
			page: "jobs",
			getProps: () => ({})
		},
		"/admin/images": {
			component: Do,
			page: "images",
			getProps: () => ({})
		},
		"/admin/info": {
			component: Mo,
			page: "info",
			getProps: () => ({})
		},
		"/admin/cache": {
			component: Ro,
			page: "cache",
			getProps: () => ({})
		},
		"/admin/": {
			component: Ea,
			page: "list",
			getProps: () => ({ onEdit: (e) => i(`/admin/edit?id=${e}`) })
		}
	}, o = [
		{
			label: "エントリ一覧",
			path: "/admin/",
			page: "list"
		},
		{
			label: "新規作成",
			path: "/admin/edit",
			page: "edit",
			exact: !0
		},
		{
			label: "画像一覧",
			path: "/admin/images",
			page: "images"
		},
		{
			label: "ジョブ一覧",
			path: "/admin/jobs",
			page: "jobs"
		},
		{
			label: "キャッシュ",
			path: "/admin/cache",
			page: "cache"
		},
		{
			label: "情報",
			path: "/admin/info",
			page: "info"
		}
	], s = /* @__PURE__ */ Rt(() => {
		let e = G(r).get("id"), t = a[G(n)] ?? a["/admin/"];
		return {
			...t,
			props: t.getProps(e),
			isActive: (n) => !(n.page !== t.page || n.exact && e)
		};
	}), c = /* @__PURE__ */ Rt(() => window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");
	var l = Bo(), u = B(l);
	let d;
	var f = V(u, 2);
	let p;
	Z(f, 21, () => o, Zr, (e, t) => {
		var n = zo();
		let r;
		var a = B(n, !0);
		P(n), H((e) => {
			Q(n, "href", G(t).path), r = _i(n, 1, "svelte-1n46o8q", null, r, e), Y(a, G(t).label);
		}, [() => ({ active: G(s).isActive(G(t)) })]), K("click", n, (e) => i(G(t).path, e)), J(e, n);
	}), P(f);
	var m = V(f, 2);
	si(B(m), () => G(s).component, (e, t) => {
		t(e, Yi(() => G(s).props));
	}), P(m), P(l), H(() => {
		d = _i(u, 1, "svelte-1n46o8q", null, d, { "is-localhost": G(c) }), p = _i(f, 1, "sub-nav svelte-1n46o8q", null, p, { "is-localhost": G(c) });
	}), J(e, l), qe();
}
Lr(["click"]);
//#endregion
//#region src/main.ts
var Ho = document.getElementById("admin-root");
Ho && (Ho.innerHTML = "", Kr(Vo, { target: Ho })), "serviceWorker" in navigator && window.addEventListener("load", () => {
	navigator.serviceWorker.register("/admin/sw.js", { scope: "/admin/" }).then((e) => {
		e.update();
	});
});
//#endregion

//# sourceMappingURL=admin-front.js.map