// \0rolldown/runtime.js
var he = Object.create, dt = Object.defineProperty, df = Object.getOwnPropertyDescriptor, cp = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of cp(t)) !a.call(e, i) && i !== n && (r = df(t, i), dt(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, 
// node_modules/svelte/src/internal/shared/utils.js
s = Array.isArray, c = Array.prototype.indexOf, l = Array.prototype.includes, u = Array.from, d = Object.defineProperty, f = Object.getOwnPropertyDescriptor, p = Object.getOwnPropertyDescriptors, m = Object.prototype, h = Array.prototype, g = Object.getPrototypeOf, _ = Object.isExtensible, v = Object.prototype.hasOwnProperty;
function y(e) {
	return typeof e == "function";
}
var b = () => {};
function x(e, t, n = !1) {
	return e === void 0 ? n ? t() : t : e;
}
var S = 2048, C = 4096, w = 8192, T = 16384, E = 32768, ee = 1 << 25, te = 65536, ne = 1 << 19, D = 1 << 28, re = 1 << 21, ie = 1 << 22, ae = 1 << 23, oe = 1 << 26, se = Symbol("$state"), ce = Symbol("component"), le = Symbol("legacy props"), ue = Symbol("attributes"), de = Symbol("class"), fe = Symbol("style"), pe = Symbol("text"), me = Symbol("form reset"), e = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), 
// node_modules/svelte/src/constants.js
ge = {}, O = Symbol("uninitialized");
function _e(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
// node_modules/svelte/src/internal/client/dom/hydration.js
var k = !1;
function et(e) {
	k = e;
}
var tt = !1;
function nt(e) {
	tt = e;
}
var A;
function rt(e) {
	if (e === null) throw _e(), ge;
	return A = e;
}
function it() {
	return rt(/* @__PURE__ */ ma(A));
}
function j(e) {
	if (k) {
		if (/* @__PURE__ */ ma(A) !== null) throw _e(), ge;
		A = e;
	}
}
function at(e = 1) {
	if (k) {
		for (var t = e, n = A; t--;) n = /* @__PURE__ */ ma(n);
		A = n;
	}
}
function ot(e = !0) {
	for (var t = 0, n = A;;) {
		if (ao(n) === 8) {
			var r = po(n) ?? "";
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ ma(n);
		e && fo(n), n = i;
	}
}
function st(e) {
	if (!e || ao(e) !== 8) throw _e(), ge;
	return po(e) ?? "";
}
// node_modules/svelte/src/internal/client/reactivity/equality.js
function ct(e) {
	return e === this.v;
}
function lt(e) {
	return !function(e, t) {
		return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
	}(e, this.v);
}
function ut(e) {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function t(e) {
	throw Error("https://svelte.dev/e/invalid_bundler_config");
}
// node_modules/svelte/src/internal/client/dom/task.js
var ft = [];
function pt() {
	var e = ft;
	ft = [], function(e) {
		for (var t = 0; t < e.length; t++) e[t]();
	}(e);
}
function mt(e) {
	if (ft.length === 0 && !lr) {
		var t = ft;
		queueMicrotask(() => {
			t === ft && pt();
		});
	}
	ft.push(e);
}
function ht() {
	for (; ft.length > 0;) pt();
}
// node_modules/svelte/src/internal/client/reactivity/status.js
var gt = ~(S | C);
function M(e, t) {
	e.f = e.f & gt | t;
}
function _t(e) {
	e.f & 512 || e.edges === null ? M(e, 0) : M(e, C);
}
// node_modules/svelte/src/internal/client/context.js
var en = null;
function tn(e) {
	en = e;
}
function nn(e, t = !1, n) {
	en = {
		p: en,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: G,
		l: null
	};
}
function rn(e) {
	var t = en, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) ps(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, en = t.p, an(e);
}
function an(e = {}) {
	return d(e, ce, { value: !0 }), e;
}
function on() {
	return !0;
}
// node_modules/svelte/src/internal/client/custom-renderer/state.js
var sn = null;
// node_modules/svelte/src/internal/client/reactivity/async.js
function cn(e, t, n, r) {
	r(t.map(on() ? un : fn));
}
function ln(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
/*#__NO_SIDE_EFFECTS__*/
function un(e) {
	var t = 2 | S;
	return G !== null && (G.f |= ne), {
		ctx: en,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals: ct,
		f: t,
		fn: e,
		reactions: null,
		mv: 0,
		rv: 0,
		v: O,
		wv: 0,
		parent: G,
		ac: null
	};
}
/*#__NO_SIDE_EFFECTS__*/
function dn(e) {
	let t = /* @__PURE__ */ un(e);
	return _l(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function fn(e) {
	let t = /* @__PURE__ */ un(e);
	return t.equals = lt, t;
}
function pn(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) oc(t[n]);
	}
}
function mn(e) {
	var t = G, n = e.parent;
	if (!cl && n !== null && e.v !== O && n.f & 24576) return console.warn("https://svelte.dev/e/derived_inert"), _t(e), e.v;
	hl(n);
	try {
		return pn(e), cd(e);
	} finally {
		hl(t);
	}
}
function hn(e) {
	if (ad(e)) {
		var t = I?.records, n = t?.get(e), r = n === void 0 ? null : rd(e);
		if (n !== void 0 && ed(n.deps, n.dv, r)) {
			if (id(r)) return;
			t.delete(e), pd(e, n);
		} else mn(e);
	}
}
function gn(e) {
	return e;
}
function _n(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && tf(t);
}
// node_modules/svelte/src/internal/client/reactivity/batch.js
var er = null, tr = null, N = null, nr = null, P = null;
function rr(e) {
	P = e;
}
function ir(e) {
	var t = P = {
		reverted_values: new Map(P?.reverted_values),
		derived_cache: null,
		parent: P
	};
	for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
	return t;
}
function ar(e, t) {
	for (var n = P; n !== null; n = n.parent) {
		var r = n.reverted_values;
		if (t !== void 0) {
			var i = r.get(e);
			if (i === void 0 || i.v === or(e)) continue;
			r.set(t, {
				v: t.v,
				wv: gu(),
				e: !1,
				assigned: !1
			});
		}
		r.delete(e), n.derived_cache?.clear();
	}
}
var F = null;
function or(e) {
	return (F?.get(e) ?? e).v;
}
var sr = null, I = null, cr = null, lr = !1, ur = null, dr = null, fr = 0, pr = 0;
function mr() {
	return ++pr;
}
var hr = 1, gr = null, _r = 0, ei = [], ti = [], ni = class e {
	id = hr++;
	started = !1;
	linked = !0;
	prev = null;
	next = null;
	async_deriveds = null;
	current = /* @__PURE__ */ new Map();
	previous = /* @__PURE__ */ new Map();
	records = null;
	folded = [];
	#e = null;
	#t = null;
	#n = null;
	#r = [];
	#i = null;
	#a = null;
	#o = [];
	#s = null;
	#c = null;
	is_fork = !1;
	merged = null;
	merge_requests = null;
	constructor() {
		tr === null ? er = tr = this : (tr.next = this, this.prev = tr), tr = this;
	}
	#l() {
		return !1;
	}
	#u(e) {
		if (this.#s?.has(e)) return !0;
		if (this.#c?.has(e)) return !1;
		if (e.f & 268435456) return !0;
		for (var t = this.folded.length - 1; t >= 0; t--) {
			var n = this.folded[t];
			if (n.#s?.has(e)) return !0;
			if (n.#c?.has(e)) return !1;
		}
		return !1;
	}
	is_skipped(e) {
		for (var t = e; t !== null; t = t.parent) if (this.#u(t)) return !0;
		return !1;
	}
	is_blocked_by(e, t = null) {
		return !1;
	}
	is_boundary_ready(e) {
		return !0;
	}
	skip_effect(e) {
		(this.#s ??= /* @__PURE__ */ new Set()).add(e), this.#c?.delete(e);
	}
	unskip_effect(e) {
		(this.#s?.delete(e) || !this.#c?.has(e) && e.f & 268435456) && this.revalidate_branch(e), (this.#c ??= /* @__PURE__ */ new Set()).add(e);
	}
	get has_skipped_branches() {
		return this.#s !== null && this.#s.size > 0;
	}
	unskip_new_effect(e) {
		(this.#c ??= /* @__PURE__ */ new Set()).add(e);
	}
	revalidate_branch(e) {
		for (var t = e.first; t !== null; t = t.next) {
			var n = t.f;
			!(n & 24576) && !this.#u(t) && (!(n & 131168) && t.fn !== null && this.schedule(t, C), this.revalidate_branch(t));
		}
	}
	#d(e) {
		var t = [];
		for (let i of this.#o) if (!(i.f & 24576 || !(i.f & 6144))) {
			for (var n = i, r = !1; n.parent !== null;) if ((n = n.parent).f & 96) {
				if (n.wv === e) {
					r = !0;
					break;
				}
				n.wv = e;
			}
			r || t.push(n);
		}
		return this.#o = [], t;
	}
	#f() {
		for (var e = this; e !== null;) e = e.#p();
	}
	#p() {
		if (N = nr = this, this.#n !== null && this.#r.length > 0) {
			for (let e of this.#r) {
				var t = this.#n.get(e) ?? 0;
				t <= 1 ? this.#n.delete(e) : this.#n.set(e, t - 1);
			}
			this.#r.length = 0;
		}
		if (P?.derived_cache?.clear(), this.started = !0, gr = this.id, this.#a !== null) {
			for (let [e, t] of this.#a) this.#x(e, t);
			this.#a.clear();
		}
		this.activate();
		var n = ur = [], r = [], i = dr = [];
		for (_r + 1; this.#o.length > 0;) {
			fr++ > 1e3 && (this.#C(), ai());
			var a = ++_r, o = this.#d(a);
			ei.push(o), ti.push(a);
			try {
				for (let e = 0; e < o.length; e++) {
					var s = o[e];
					s.f & 16384 || this.#m(s, n, r, a);
				}
			} catch (e) {
				let t = this.#l();
				if (t) this.#y(r), this.#y(n), this.#y(this.#o), this.#y(i);
				else {
					for (let e of this.#o) M(e, 0);
					for (let e of i) M(e, 0);
				}
				this.#o = [];
				for (let e of o) hi(e, 0);
				throw t || this.discard(), e;
			} finally {
				ei.pop(), ti.pop();
			}
			if (this.#o.length > 0) {
				for (let e of r) this.#o.push(e);
				for (let e of n) this.#o.push(e);
				r.length = 0, n.length = 0;
			}
		}
		if (N = null, i.length > 0) {
			var c = e.ensure();
			for (let e of i) e.f & 6144 && c.schedule(e, C);
		}
		if (dr = ur = null, this.merge_requests !== null && this.merge_requests.size > 0) {
			let e = Array.from(this.merge_requests, ln).filter((e) => e !== this && e.linked && !e.is_fork).sort((e, t) => e.id - t.id);
			if (this.merge_requests.clear(), e.length > 0) {
				this.#y(r), this.#y(n);
				for (var l = this, u = e.length; u--;) {
					var d = e[u];
					d !== l && (d.#_(l), l = d);
				}
				return l;
			}
		}
		let f = this.#h();
		if (f) return this.#y(r), this.#y(n), f.#_(this), f;
		this.#S(!0), this.#b(this.#e);
		var p = oi, m = si;
		try {
			oi = !0, di(n, di(r));
		} finally {
			oi = p, si = m;
		}
		this.#i?.resolve();
		var h = N;
		if (this.#n?.size || this.#o.length !== 0 && h === null || this.#C(), h !== null && P !== null) for (let [e, t] of P.reverted_values) h.previous.get(e)?.wv !== t.wv && P.reverted_values.delete(e);
		return h;
	}
	#m(e, t, n, r) {
		e.wv = r - 1;
		for (var i = e.first; i !== null;) {
			var a = i.f, o = !!(a & 96);
			if (!(o && i.wv < r || a & 139264 || this.#u(i)) && i.fn !== null) {
				o ? a & 64 && (i.wv = r - 1) : a & 4 ? t.push(i) : a & 1048576 ? n.push(i) : ad(i) && tf(i);
				var s = i.first;
				if (s !== null) {
					i = s;
					continue;
				}
			}
			for (; i !== null;) {
				var c = i.next;
				if (c !== null) {
					i = c;
					break;
				}
				i = i.parent;
			}
		}
	}
	#h() {
		for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && this.#g(e)) return e;
		return null;
	}
	#g(e) {
		for (let t of this.current.keys()) if (e.current.has(t)) return !0;
		return !1;
	}
	#_(e) {
		if (e.merge_requests !== null) {
			for (let t of e.merge_requests) (this.merge_requests ??= /* @__PURE__ */ new Set()).add(t);
			e.merge_requests.clear();
		}
		for (let [t, n] of e.current) {
			if (!this.previous.has(t)) {
				let n = e.previous.get(t);
				n && this.previous.set(t, n);
			}
			this.current.set(t, n);
		}
		for (let [t, n] of e.records ?? []) t.f & 16 || (this.records?.get(t), (this.records ??= /* @__PURE__ */ new Map()).set(t, n), e.records?.delete(t));
		if (e.#r.length > 0) {
			for (let t of e.#r) this.#r.push(t);
			e.#r.length = 0;
		}
		if (e.#a !== null) {
			for (let [t, n] of e.#a) this.#v(t, n);
			e.#a.clear();
		}
		let t = () => e.discard();
		this.oncommit(t), this.ondiscard(t), e.merged = this, e.#C();
	}
	#v(e, t) {
		(t === 2048 || this.#a?.get(e) !== 2048) && (this.#a ??= /* @__PURE__ */ new Map()).set(e, t);
	}
	#y(e) {
		for (var t = 0; t < e.length; t += 1) {
			var n = e[t], r = n.f & (S | C);
			r !== 0 && (this.#v(n, n.dv === null ? C : r), M(n, 0));
		}
	}
	capture(e, t, n, r = !1, i = null) {
		var a = this.previous.get(e), o = function(e, t) {
			for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
			return n;
		}(this, e);
		a === void 0 && ((a = o?.previous.get(e)) !== void 0 || e.v === O && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & ae) !== 0,
			assigned: (e.f & oe) !== 0
		}), a !== void 0 && this.previous.set(e, a)), cl ? ar(e) : a !== void 0 && (P?.reverted_values.set(e, a), P?.derived_cache?.clear());
		var s = {
			v: t,
			wv: n ? e.wv : gu(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & ie) !== 0
		};
		this.current.set(e, s), oi && (si ??= /* @__PURE__ */ new Set()).add(e), F?.set(e, s), n && mu(), sr?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && function(e, t) {
			mu(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | ae : e.f & ~ae, e.f & 2 && (e.f |= oe, _t(e));
		}(e, s), n || (pr++, this.mark(e, S, i));
	}
	deactivate() {
		N = nr = I = null;
	}
	flush() {
		var e = ir(this.previous);
		try {
			this.#f();
		} finally {
			fr = 0, dr = ur = cr = null, P = e.parent, this.deactivate();
		}
	}
	discard() {
		this.#b(this.#t), this.#C(), this.#i?.resolve();
	}
	commit_writes() {}
	increment(e) {}
	decrement(e) {}
	oncommit(e) {
		(this.#e ??= /* @__PURE__ */ new Map()).set(e, li?.size ? li : null);
	}
	ondiscard(e) {
		(this.#t ??= /* @__PURE__ */ new Map()).set(e, li?.size ? li : null);
	}
	#b(e) {
		e !== null && e.size !== 0 && (sf(() => {
			for (let [n, r] of e) if (r === null) n(this);
			else {
				var t = ir();
				for (let [e, n] of r) t.reverted_values.has(e) && t.reverted_values.set(e, n);
				try {
					n(this);
				} finally {
					P = t.parent;
				}
			}
		}), e.clear());
	}
	settled() {
		return (this.#i ??= function() {
			var e, t;
			return {
				promise: new Promise((n, r) => {
					e = n, t = r;
				}),
				resolve: e,
				reject: t
			};
		}()).promise;
	}
	static ensure() {
		if (N === null) {
			let t = N = new e();
			nr === null && !lr && mt(() => {
				t.started || t.flush();
			});
		}
		return N;
	}
	activate() {
		N = this, I = this, gr !== this.id && (gr = null);
	}
	with_view(e) {
		return I === this ? e() : function(e) {
			var t = I;
			I = null;
			try {
				return e();
			} finally {
				I = t;
			}
		}(() => (this.activate(), e()));
	}
	get_record(e) {
		return this.records?.get(e);
	}
	mark(e, t, n = null) {
		var r = e.reactions;
		if (r !== null) for (var i = on(), a = r.length, o = 0; o < a; o++) {
			var s = r[o], c = s.f;
			if (i || s !== G) {
				var l = (c & S) === 0;
				if (ms && c & 131072) {
					if (!this.is_fork) {
						l && M(s, t);
						var u = s;
						fi.size === 0 && mt(pi), fi.set(u, this);
					}
				} else if (c & 2) {
					l && M(s, t);
					var d = s;
					sr?.delete(d), d.mv !== pr && (d.mv = pr, this.mark(d, C, n));
				} else if (l) {
					var f = s;
					c & 16 && ci !== null && (M(f, t), ci.add(f)), n === null ? this.schedule(f, t) : (M(f, t), n.push(f));
				}
			}
		}
	}
	schedule(e, t) {
		cr = e, nr === this || !this.started && !this.is_fork && e === W || !this.started && !this.is_fork && this.prev === null && this.next === null && I === null ? this.#x(e, t) : (e.f & 2097152 || (t = C), this.#v(e, t));
	}
	#x(e, t) {
		e.f & 2048 || M(e, t), this.#o.push(e);
	}
	#S(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [n, r] of t) n.f & 16386 || (e && pd(n, r), hd(n));
		}
	}
	#C() {
		if (this.linked) {
			var e = this.prev, t = this.next;
			e === null ? er = t : e.next = t, t === null ? tr = e : t.prev = e, this.linked = !1, this.#S();
		}
	}
};
function ri(e) {
	return ii(e);
}
function ii(e) {
	var t = lr, n = I === N ? null : I;
	lr = !0;
	try {
		var r;
		for (e && (ii(), r = e());;) {
			if (ht(), N === null) return r;
			N.flush();
		}
	} finally {
		lr = t, I = n;
	}
}
function ai() {
	try {
		ut();
	} catch (e) {
		ls(e, cr);
	}
}
var oi = !1, si = null, ci = null, li = null;
function ui(e) {
	if ((e.f & 32772) != 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return t.defer_effect(e), !0;
	return !1;
}
function di(e, t = null) {
	var n = e.length;
	if (n === 0) return t;
	for (var r = 0; r < n;) {
		var i = e[r++];
		if (!(i.f & 24576) && !N?.is_skipped(i) && !ui(i) && ad(i)) {
			ci = /* @__PURE__ */ new Set();
			var a = nu;
			if (tf(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && cc(i), ci?.size > 0) {
				var o = P;
				t !== null && ir(t);
				var s = li;
				li = new Map(t);
				try {
					for (let e of ci) {
						if (e.f & 24576 || N?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) ci.has(n) && (ci.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || N?.is_skipped(n) || tf(n);
						}
					}
				} finally {
					li = s, ci?.clear(), P = o;
				}
			}
			if (nu !== a && N !== null && si !== null) for (let e of si) {
				var c = N.current.get(e);
				c !== void 0 && c.wv > a && (t ??= /* @__PURE__ */ new Map()).set(e, c);
			}
		}
		si?.clear();
	}
	return ci = null, t;
}
var fi = /* @__PURE__ */ new Map();
function pi() {
	ri(() => {
		let e = fi;
		fi = /* @__PURE__ */ new Map();
		for (let [t, n] of e) {
			let e = mi.get(t);
			t.f & 16384 || !(t.f & 10240) && (t.f & 4096 || M(t, C), ad(t) === !1) || ra(e);
		}
	});
}
var mi = /* @__PURE__ */ new WeakMap();
function hi(e, t) {
	if (!(t !== 0 && e.f & 32 && e.wv < t)) {
		M(e, 0);
		for (var n = e.first; n !== null;) hi(n, t), n = n.next;
	}
}
function gi(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: ct,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function L(e, t) {
	let n = gi(e, t);
	return _l(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function _i(e, t = !1, n = !0) {
	let r = gi(e);
	return t || (r.equals = lt), r;
}
function ea(e) {
	if (W !== null) {
		var t = W.f;
		(t & 131072 || !pl && t & 4194322) && on() && (gl === null || !gl.has(e)) && function(e) {
			throw Error("https://svelte.dev/e/state_unsafe_mutation");
		}();
	}
}
function R(e, t) {
	return ea(e), ta(e, t);
}
function ta(e, t) {
	return na(e, t, dr);
}
function na(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = F?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = ni.ensure();
		(e.f & 67110914) == 2050 && mn(e), a.capture(e, t, r, !1, n), on() && G !== null && !(G.f & 6240) && function(e) {
			fl !== null && (tu ??= []).push(e);
		}(e);
	} else cl && ar(e);
	return t;
}
function ra(e) {
	ea(e), ia(e);
}
function ia(e) {
	ta(e, e.v + 1);
}
function aa(e) {
	return ((cl && e.wv <= ll ? P?.reverted_values.get(e) : void 0) ?? F?.get(e) ?? e).v;
}
function z(e) {
	if (typeof e != "object" || !e || se in e || ce in e) return e;
	let t = g(e);
	if (t !== m && t !== h) return e;
	var n = /* @__PURE__ */ new Map(), r = s(e), i = /* @__PURE__ */ L(0), a = null, o = cu, c = (e) => {
		if (cu === o) return e();
		var t = W, n = cu;
		ml(null), lu(o);
		var r = e();
		return ml(t), lu(n), r;
	};
	r && n.set("length", /* @__PURE__ */ L(e.length, a));
	var l = (e, t) => c(() => {
		var e = t?.writable ? t.value : O, n = /* @__PURE__ */ L(e, a);
		try {
			n.v = z(e);
		} catch {}
		return n;
	});
	return new Proxy(e, {
		defineProperty(e, t, r) {
			"value" in r && r.configurable !== !1 && r.enumerable !== !1 && r.writable !== !1 || function(e) {
				throw Error("https://svelte.dev/e/state_descriptors_fixed");
			}(), ea(i);
			var o = n.get(t);
			return o === void 0 ? c(() => {
				var e = /* @__PURE__ */ L(r.value, a);
				return n.set(t, e), e;
			}) : ta(o, z(r.value)), !0;
		},
		deleteProperty(e, t) {
			ea(i);
			var r = n.get(t);
			if (r === void 0) {
				var a = f(e, t);
				if (a === void 0) return !0;
				r = l(t, a), n.set(t, r);
			} else if (or(r) === O) return cl && ar(r, i), !0;
			return ta(r, O), ia(i), !0;
		},
		get(r, i, o) {
			if (i === se) return e;
			var s = n.get(i);
			if (s === void 0) {
				var l = i in r, u = l ? f(r, i) : void 0;
				(!l || u?.writable || !u && W !== null) && (s = c(() => /* @__PURE__ */ L(u ? z(r[i]) : O, a)), n.set(i, s));
			}
			if (s !== void 0) {
				var d = q(s);
				return d === O ? Reflect.get(t, i, o) : d;
			}
			return Reflect.get(r, i, o);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var r = Reflect.getOwnPropertyDescriptor(e, t), i = n.get(t);
			if (i === void 0 && r === void 0 && W !== null && (i = l(t, r), n.set(t, i)), i !== void 0) {
				var a = q(i);
				if (a === O) return;
				if (r && "value" in r) r.value = a;
				else return {
					enumerable: !0,
					configurable: !0,
					value: a,
					writable: !0
				};
			}
			return r;
		},
		has(e, r) {
			if (r === se) return !0;
			var i = n.get(r), o = i === void 0 && Reflect.has(e, r);
			return i !== void 0 || (G !== null || W !== null) && (!o || f(e, r)?.writable) ? (i === void 0 && (i = c(() => /* @__PURE__ */ L(o ? z(e[r]) : O, a)), n.set(r, i)), q(i) !== O || r in t) : o;
		},
		set(e, a, o, s) {
			ea(i);
			var u = n.get(a), d = f(e, a), p = u === void 0 ? d !== void 0 : or(u) !== O;
			if (!p && d === void 0 && a in e && (!(f(t, a) ?? f(m, a))?.writable || !_(e))) return !0;
			if (r && a === "length") for (var h = o; h < or(u); h += 1) {
				var g = n.get(h + "");
				g === void 0 && h in e && (g = l(h + "", f(e, h)), n.set(h + "", g)), g !== void 0 && ta(g, O);
			}
			if (u === void 0) (!p || d?.writable) && (u = l(a, d), ta(u, z(o)), n.set(a, u));
			else {
				var v = c(() => z(o));
				ta(u, v);
			}
			if (d?.set && d.set.call(s, o), !p) {
				if (r && typeof a == "string" && function(e) {
					var t = e >>> 0;
					return t !== 0xffffffff && String(t) === e;
				}(a)) {
					var y = n.get("length"), b = Number(a);
					b >= or(y) && ta(y, b + 1);
				}
				ia(i);
			}
			return !0;
		},
		ownKeys(e) {
			q(i);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = n.get(e);
				return t === void 0 || aa(t) !== O;
			});
			for (var [r, a] of n) aa(a) !== O && !v.call(e, r) && t.push(r);
			return t;
		},
		setPrototypeOf() {
			(function(e) {
				throw Error("https://svelte.dev/e/state_prototype_fixed");
			})();
		}
	});
}
function oa(e) {
	try {
		if (typeof e == "object" && e && se in e) return e[se];
	} catch {}
	return e;
}
function sa(e, t) {
	return Object.is(oa(e), oa(t));
}
// node_modules/svelte/src/internal/client/dom/operations.js
var ca, la = t, ua = t;
function da() {
	return document.createTextNode("");
}
function fa() {
	return document.createTextNode("");
}
/*@__NO_SIDE_EFFECTS__*/
function pa(e) {
	return la.call(e);
}
/*@__NO_SIDE_EFFECTS__*/
function ma(e) {
	return ua.call(e);
}
function B(e, t) {
	if (!k) return /* @__PURE__ */ pa(e);
	var n = /* @__PURE__ */ pa(A);
	if (n === null) n = lo(A, da());
	else if (t && ao(n) !== 3) {
		var r = da();
		return uo(n, r), rt(r), r;
	}
	return t && io(n), rt(n), n;
}
function ha(e, t = !1) {
	if (!k) {
		var n = /* @__PURE__ */ pa(e);
		return n instanceof Comment && po(n) === "" ? /* @__PURE__ */ ma(n) : n;
	}
	if (t) {
		if (ao(A) !== 3) {
			var r = da();
			return A && uo(A, r), rt(r), r;
		}
		io(A);
	}
	return A;
}
function V(e, t = !1) {
	if (!k) return /* @__PURE__ */ pa(e);
	var n = B(e, t);
	return j(e), n;
}
function H(e, t = 1, n = !1) {
	let r = k ? A : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ ma(r);
	if (!k) return r;
	if (n) {
		if (ao(r) !== 3) {
			var a = da();
			return r === null ? i && function(e, t) {
				e.after(t);
			}(i, a) : uo(r, a), rt(a), a;
		}
		io(r);
	}
	return rt(r), r;
}
function ga(e) {
	e.textContent = "";
}
function _a() {
	return li !== null && (G.f & E) !== 0;
}
function eo(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function to() {
	return document.createDocumentFragment();
}
function no(e = "") {
	return document.createComment(e);
}
function ro(e, t, n = "") {
	if (t.startsWith("xlink:")) e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
	else return e.setAttribute(t, n);
}
function io(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && ao(t) === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function ao(e) {
	if (e != null) return e.nodeType;
}
function oo(e) {
	return e.nodeName;
}
function so(e) {
	return e.lastChild;
}
function co(e) {
	return e.parentNode;
}
function lo(e, t) {
	return e.appendChild(t);
}
function uo(e, t) {
	e.before(t);
}
function fo(e) {
	e.remove();
}
function po(e) {
	return e.nodeValue;
}
function mo(e, t) {
	t == null && typeof e.value == "number" ? e.removeAttribute("value") : e.value = t ?? "";
}
function ho(e, t) {
	e.checked = t;
}
function go(e, t) {
	let n = e.value;
	e.defaultValue = t, e.value = n;
}
function _o(e, t) {
	let n = e.checked;
	e.defaultChecked = t, e.checked = n;
}
function es(e, t) {
	return e.getAttribute(t);
}
function ts(e, t) {
	e.removeAttribute(t);
}
function ns(e, t) {
	return e.hasAttribute(t);
}
function rs(e, t) {
	e.innerHTML = t;
}
function is(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
function as(e, t, n, r) {
	e.style.setProperty(t, n, r);
}
function os(e, t) {
	e.style.removeProperty(t);
}
function ss(e, t, n) {
	e.classList.toggle(t, n);
}
// node_modules/svelte/src/internal/client/error-handling.js
function cs(e) {
	var t = G;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	ls(e, t);
}
function ls(e, t) {
	if (e === ge) throw e;
	if (!(t !== null && t.f & 16384)) {
		for (; t !== null;) {
			if (t.f & 128 && !(t.f & 33570816)) {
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
}
function us(e, t) {
	var n = G;
	n !== null && n.f & 8192 && (e |= w);
	var r = {
		ctx: en,
		deps: null,
		dv: null,
		edges: null,
		nodes: null,
		f: e | S | 512,
		first: null,
		fn: t,
		last: null,
		next: null,
		parent: n,
		b: n && n.b,
		prev: null,
		teardown: null,
		wv: 0,
		ac: null,
		r: sn
	}, i = r;
	if (e & 4) ur === null ? ni.ensure().schedule(r, S) : ur.push(r);
	else if (t !== null) {
		try {
			tf(r);
		} catch (e) {
			throw oc(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= te));
	}
	if (i !== null && (i.parent = n, n !== null && function(e, t) {
		var n = t.last;
		n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
	}(i, n), W !== null && W.f & 2 && !(e & 64))) {
		var a = W;
		(a.effects ??= []).push(i);
	}
	return r;
}
function ds(e) {
	let t = us(0, null);
	return M(t, 0), t.teardown = e, t;
}
function fs(e) {
	{
		let e = "$effect";
		G === null && (W === null && function(e) {
			throw Error("https://svelte.dev/e/effect_orphan");
		}({ rune: e }), function(e) {
			throw Error("https://svelte.dev/e/effect_in_unowned_derived");
		}()), cl && function(e) {
			throw Error("https://svelte.dev/e/effect_in_teardown");
		}({ rune: e });
	}
	var t = G.f;
	if (!W && t & 32 && en !== null && !en.i) {
		var n = en;
		(n.e ??= []).push(e);
	} else return ps(e);
}
function ps(e) {
	return us(4, e);
}
var ms = !1;
function hs(e) {
	return us(4, e);
}
function gs(e, t = 0) {
	return us(t, e);
}
function U(e, t = [], n = [], r = []) {
	cn(r, t, n, (t) => {
		us(0, () => {
			e(...t.map(q));
		});
	});
}
function _s(e, t = 0) {
	return us(16 | t, e);
}
function ec(e, t = 0) {
	return us(16777216 | t, e);
}
function tc(e) {
	return us(32 | ne, e);
}
function nc(e) {
	var t = e.teardown;
	if (t !== null) {
		e.teardown = null;
		let n = cl, r = ll, i = P, a = W;
		ul(!0), ml(null);
		try {
			t.call(null);
		} catch (t) {
			ls(t, e.parent);
		} finally {
			ul(n, r), rr(i), ml(a);
		}
	}
}
function rc(e, t = !1, n = null) {
	var r = n === null ? e.first : n.next;
	for (n === null && (e.first = e.last = null); r !== null;) {
		var i = r.next;
		r.f & 64 ? (n !== null && cc(r), ac(r)) : oc(r, t), r = i;
	}
}
function ic(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 64 ? (cc(t), ac(t)) : t.f & 32 || oc(t), t = n;
	}
}
function ac(e) {
	e.parent = e.prev = e.next = null, function(e) {
		for (let t = ti.length - 1; t >= 0; t--) e.wv >= ti[t] && ei[t].push(e);
	}(e);
}
function oc(e, t = !0) {
	var n = !1;
	t && e.nodes !== null && e.nodes.end !== null && (sc(e.nodes.start, e.nodes.end), n = !0), e.f |= ee, rc(e, t && !n), ef(e);
	var r = e.nodes && e.nodes.t;
	if (r !== null) for (let e of r) e.stop();
	nc(e), e.f ^= ee, e.f |= T;
	var i = e.parent;
	i !== null && i.first !== null && cc(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function sc(e, t) {
	for (; e !== null;) {
		var n = e === t ? null : /* @__PURE__ */ ma(e);
		fo(e), e = n;
	}
}
function cc(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n)), e.prev = e.next = null;
}
function lc(e, t, n = !0) {
	var r = [];
	e.f |= 256, uc(e, r, !0);
	var i = () => {
		n && oc(e), t && t();
	}, a = r.length;
	if (a > 0) {
		var o = P, s = () => {
			if (!--a) {
				var e = P;
				try {
					o && (o.derived_cache?.clear(), rr(o)), i();
				} finally {
					o && rr(e);
				}
			}
		};
		for (var c of r) c.out(s);
	} else i();
}
function uc(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= w;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 268435520)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				uc(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function dc(e) {
	if (e.f & 8448) {
		var t = (e.f & D) === 0;
		t && (e.f &= -257), fc(e, !0, t);
	}
}
function fc(e, t, n) {
	e.f &= ~w, e.f & 6144 && ni.ensure().schedule(e, C);
	for (var r = e.first; r !== null;) {
		var i = r.next, a = !!(r.f & 65536) || !!(r.f & 32);
		r.f & 268435776 || fc(r, a ? t : !1, n), r = i;
	}
	var o = e.nodes && e.nodes.t;
	if (n && o !== null) for (let e of o) (e.is_global || t) && e.in();
}
function pc(e, t) {
	if (e.nodes) for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
		var i = n === r ? null : /* @__PURE__ */ ma(n);
		lo(t, n), n = i;
	}
}
// node_modules/svelte/src/internal/client/legacy.js
var mc = null, 
// node_modules/svelte/src/internal/client/dom/elements/event-roots.js
hc = /* @__PURE__ */ new Set(), gc = /* @__PURE__ */ new Set(), _c = null;
function el(e) {
	for (var t = 0; t < e.length; t++) hc.add(e[t]);
	for (var n of gc) n(e);
}
// node_modules/svelte/src/internal/client/dom/elements/misc.js
function tl(e, t) {
	if (t) {
		let t = document.body;
		e.autofocus = !0, mt(() => {
			document.activeElement === t && e.focus();
		});
	}
}
var nl = /* @__PURE__ */ new WeakSet();
function rl() {
	{
		let e = il;
		_c === null && (_c = e, Node.prototype.addEventListener.call(document, "reset", e, !0), el(["reset"]));
	}
}
function il(e) {
	if (!(e.target instanceof HTMLFormElement) || nl.has(e)) return;
	let t = e.target;
	nl.add(e), Promise.resolve().then(function n() {
		if (e.eventPhase !== Event.NONE) setTimeout(n);
		else if (nl.delete(e), !e.defaultPrevented) {
			var r = Reflect.get(HTMLFormElement.prototype, "elements", t);
			for (let e of r) e[me]?.();
		}
	});
}
// node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function al(e) {
	var t = W, n = G;
	ml(null), hl(null);
	try {
		return e();
	} finally {
		ml(t), hl(n);
	}
}
function ol(e, t, n, r = n) {
	e.addEventListener(t, () => {
		(function(e) {
			var t = Node.prototype.getRootNode.call(e);
			t !== document && Node.prototype.addEventListener.call(t, "reset", il, !0);
		})(e), al(n);
	});
	let i = e[me];
	e[me] = i ? () => {
		i(), r(!0);
	} : () => r(!0), rl();
}
function sl(e, t) {
	return typeof t == "object" && t ? e.some((e) => e === t || oa(e) === t) : e.includes(t);
}
// node_modules/svelte/src/internal/client/runtime.js
var cl = !1, ll = 0;
function ul(e, t = nu) {
	cl = e, ll = t;
}
var dl = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, W = null, fl = null, pl = !1;
function ml(e) {
	W = e;
}
var G = null;
function hl(e) {
	G = e;
}
var gl = null;
function _l(e) {
	W !== null && (W.f & 2097152 || W.f & 2) && (gl ??= /* @__PURE__ */ new Set()).add(e);
}
var K = null, eu = null, tu = null, nu = 1, ru = [], iu = 1, au = 1;
function ou() {
	return au - iu - (K === null ? 0 : K.length);
}
var su = 0, cu = 0;
function lu(e) {
	cu = e;
}
var uu = 0, du = null, fu = 0, pu = 0;
function mu() {
	(uu !== 0 || F !== null) && (du?.clear(), pu++, fu = mr());
}
function hu() {
	uu = 0, du = null;
}
function gu(e = !1) {
	return e || mu(), ++nu;
}
function _u(e) {
	return F === null ? (e.f & 2 && hn(e), e.wv) : e.f & 2 ? gn(e).wv : (F.get(e) ?? e).wv;
}
function ed(e, t, n = null) {
	if (e !== null) {
		uu !== 0 && F !== null && (uu += t.length) > 1e5 && (du ??= /* @__PURE__ */ new Map());
		for (var r = 0; r < t.length; r++) {
			var i = _u(e[r]);
			if (id(n)) return !0;
			if (i !== t[r]) return !1;
		}
	}
	return !0;
}
function td(e, t, n = null, r = null) {
	if (e !== null) for (var i = 0; i < e.length; i++) {
		if (id(n)) return !1;
		var a = e[i];
		if (a.f & 2) {
			var o = a;
			if (F === null ? hn(a) : o = gn(a), id(n)) return !1;
			if (o.wv > t) {
				if (o === a ? a.f & 67108864 : !("dv" in o)) return !0;
				if (r === null) r = /* @__PURE__ */ new Set();
				else if (r.has(o)) continue;
				if (td(o.deps, t, n, r)) return !0;
				r.add(o);
			}
		} else if (_u(a) > t) return !0;
	}
	return !1;
}
function nd(e) {
	return !!(e.f & 4194320) && I?.get_record(e) || e;
}
function rd(e) {
	var t = e.f & 2 ? e.parent : e;
	return id(t) ? null : t;
}
function id(e) {
	return e !== null && !!(e.f & 16384);
}
function ad(e) {
	var t = e.f;
	if (!(t & 6144)) return !1;
	if ((t & 67110912) == 2048) return !0;
	var n = rd(e);
	if (t & 67108864) {
		if (td(e.deps, e.wv, n)) return !0;
	} else {
		var r = nd(e), i = r.deps, a = r.dv;
		if (a === null) return !0;
		if (uu !== 0 && (t & 514) == 2 && F === null) {
			var o = e, s = fu;
			if (o.mv === s) return !1;
			if (!ed(i, a, n)) return !0;
			s === fu && !id(n) && (o.mv = s);
		} else if (!ed(i, a, n)) return !0;
	}
	return id(n) || t & 512 && M(e, 0), !1;
}
function od(e, t, n, r = S) {
	var i = e.reactions;
	if (i !== null && !(gl !== null && gl.has(e))) for (var a = 0; a < i.length; a++) {
		var o = i[a];
		if (o.f & 2) {
			var s = o;
			if (s.mv === n) continue;
			s.mv = n, od(s, t, n, C);
		} else t === o && ni.ensure().schedule(t, r);
	}
}
var sd = null;
function cd(e) {
	var t = K, n = iu, r = eu, i = tu, a = W, o = fl, s = gl, c = en, l = pl, u = cu, d = e.f, f = e.deps;
	iu = au, tu = eu = K = null, W = d & 96 ? null : e, gl = null, fl = e, tn(e.ctx), pl = !1, cu = ++su;
	var p = sd;
	sd = null;
	try {
		e.f |= re;
		var m = (0, e.fn)();
		if (e.f |= E, ud(e, d, m, !1), tu !== null && on() && !pl && au > iu && !(e.f & 6146)) for (var h = mr(), g = 0; g < tu.length; g++) od(tu[g], e, h);
		return tu !== null && a !== null && a === o && a !== e && (i === null ? i = tu : i.push(...tu)), m;
	} catch (t) {
		var _ = t;
		try {
			_ = cs(t);
		} finally {
			ud(e, d, _, _ === t);
		}
		return _;
	} finally {
		sd?.signal, K !== null && ld(K, K.length), f !== null && ld(f, ou()), e.f ^= re, au = iu, iu = n, K = t, eu = r, tu = i, W = a, fl = o, gl = s, tn(c), pl = l, cu = u, sd = p;
	}
}
function ld(e, t) {
	if (iu === 1) for (let n = 0; n < t; n++) e[n].rv = 0;
	else for (let n = t - 1; n >= 0; n--) e[n].rv = ru.pop();
}
function ud(e, t, n, r) {
	var i = e.deps, a = au - iu, o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && cl) (function(e, t, n, r, i) {
			for (var a = 0, o = ou(), s = 0; s < t; s++) {
				var c = s < o ? e[s] : K[s - o];
				a = Math.max(a, of(c));
			}
			dl = {
				v: r,
				wv: a,
				e: i,
				assigned: (n & oe) !== 0
			};
		})(i, a, t, n, r);
		else if (t & 2 && F === null && er !== null && er.next !== null && fd(e, t), K === null && F === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var s = 0; s < a; s++) o[s] = i[s].wv;
			o.length !== a && (o.length = a), t & 2 && dd(e, n, r);
		} else (function(e, t, n, r, i) {
			var a = !(t & 4194304) && (t & 32784) != 32784 ? !1 : I !== null && I === N, o = e.deps, s = o, c = ou();
			(K !== null || c !== o?.length) && (s = c === 0 ? K : o.slice(0, c).concat(K ?? []));
			var u = (!a && F === null ? e.dv : eu) ?? [];
			if (F === null) for (var d = 0; d < n; d++) u[d] = s[d].wv;
			else for (d = 0; d < n; d++) {
				var f = s[d];
				f.f & 2 ? u[d] ??= -1 : u[d] = (F.get(f) ?? f).wv;
			}
			if (F !== null && t & 2) {
				var p = e, m = F.get(p);
				for (a = m !== void 0 && m.wv !== p.wv, d = 0; !a && d < n; d++) f = s[d], a = u[d] !== f.wv || !!(f.f & 6144);
				a || fd(p, t);
			}
			u.length !== n && (u.length = n);
			var h = a || md(e), g = W !== null && !pl && !!(e.f & 512), _ = e.edges;
			if (a && _ !== null) {
				if (K !== null) {
					e.edges = _ = _.slice();
					for (f of K) l.call(_, f) || (_.push(f), g && (f.reactions ??= []).push(e));
				}
			} else if (!h && _ === o) {
				if (_ !== null) for (d = c; d < _.length; d++) _d(e, _[d]);
				if (g && K !== null) for (f of K) (f.reactions ??= []).push(e);
				e.edges = s;
			} else {
				var v = new Set(s);
				if (h) for (var y = er; y !== null; y = y.next) for (f of y.records?.get(e)?.deps ?? []) v.add(f);
				var b = h ? Array.from(v) : s;
				for (f of _ ?? []) v.delete(f) || _d(e, f);
				if (g) for (f of v) (f.reactions ??= []).push(e);
				e.edges = b;
			}
			if (a) {
				var x = I;
				(x.records ??= /* @__PURE__ */ new Map()).set(e, t & 2 ? {
					deps: s,
					dv: u,
					v: r,
					e: i,
					wv: function(e, t, n, r) {
						return e.wv;
					}(e, x, r, i),
					ac: sd
				} : {
					deps: s,
					dv: u,
					ac: sd
				});
			} else e.deps = s, e.dv = u, t & 2 && (dd(e, r, i), I?.records?.delete(e));
		})(e, t, a, n, r);
	}
}
function dd(e, t, n) {
	var r = e.f & ~oe;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = gu(!0), r = n ? r | ae : r & ~ae), e.f = r, _t(e);
}
function fd(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) for (var r, i = er; i !== null; i = i.next) i !== I && !i.records?.has(e) && (r ??= {
		deps: e.deps,
		dv: n.slice(),
		v: e.v,
		wv: e.wv,
		e: (t & ae) !== 0
	}, (i.records ??= /* @__PURE__ */ new Map()).set(e, r));
}
function pd(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | ae : n.f & ~ae) & ~oe, _t(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function md(e) {
	for (var t = er; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function hd(e) {
	var t = e.edges, n = e.deps;
	if (!(t === n || md(e))) {
		for (var r of t) n !== null && l.call(n, r) || _d(e, r);
		e.edges = n;
	}
}
function gd(e, t) {
	var n = e.reactions ??= [];
	l.call(n, t) || n.push(t);
}
function _d(e, t) {
	let n = t.reactions;
	if (n !== null) {
		var r = c.call(n, e);
		if (r !== -1) {
			var i = n.length - 1;
			i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
		}
	}
	if (n === null && t.f & 2 && (K === null || !l.call(K, t))) {
		var a = t;
		a.f & 512 && (a.f ^= 512, sr?.delete(a)), a.v !== O && _t(a), function(e) {
			if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = b), ef(t), rc(t));
		}(a), ef(a);
	}
}
function ef(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) _d(e, t[n]);
}
function tf(e) {
	var t = e.f;
	if (!(t & 16384)) {
		M(e, 0);
		var n = G;
		G = e;
		try {
			if (t & 16777232 ? ic(e) : rc(e), nc(e), e.f & 16384) return;
			var r = cd(e);
			e.teardown = typeof r == "function" ? r : null, t & 96 || (e.wv = nu);
		} finally {
			G = n;
		}
	}
}
async function nf() {
	await Promise.resolve(), ri();
}
function q(e) {
	var t = e.f, n = !!(t & 2), r = !1;
	mc?.add(e);
	var i = null, a = !1;
	if (W !== null && !pl && !(G !== null && G.f & 16384) && (gl === null || !gl.has(e))) {
		r = n && !(e.f & 512) && !!(W.f & 512);
		var o = W.deps;
		if (W.f & 2097152) e.rv < iu && (iu !== 1 && ru.push(e.rv), e.rv = au++, K === null ? (o === null || o[e.rv - iu] !== e) && (K = [e]) : K.push(e)), a = !0;
		else {
			i = W;
			var s = W.edges;
			s !== null && l.call(s, e) || (W.edges = s === null ? [e] : [...s, e]), gd(e, W);
		}
	}
	if (cl) {
		var c = af(e);
		if (c !== void 0) {
			if (c.e) throw c.v;
			return c.v;
		}
	}
	var u;
	if (n) {
		var d = e, f = !(t & 32768) && d.edges === null;
		if (r && (d.f |= 512), !(t & 512) && !f) {
			var p = uu === 0;
			p && (uu = 1, fu = mr());
			try {
				F === null ? hn(d) : u = gn(d);
			} finally {
				p && hu(), r && (_n(d), rf(d));
			}
		} else F === null ? hn(d) : u = gn(d);
		if (u !== void 0 && a) {
			var m = e.rv - iu, h = eu ??= Array(m + 1), g = h[m];
			g === void 0 ? h[m] = u.wv : g !== u.wv && (h[m] = -1);
		}
	} else F !== null && (u = F.get(e));
	if (i !== null && function(e, t, n) {
		var r = nd(e), i = r.deps;
		r.dv === null || i !== null && l.call(i, t) || (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
	}(i, e, u === void 0 ? e.wv : u.wv), u !== void 0 && u !== e) {
		if (u.e) throw u.v;
		return u.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function rf(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) gd(t, e), t.f & 2 && !(t.f & 512) && (_n(t), rf(t));
}
function af(e) {
	var t = e.wv > ll ? void 0 : P?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = (P ?? ir()).derived_cache ??= /* @__PURE__ */ new Map(), r = n.get(e);
	if (r !== void 0) return r;
	var i = t ?? F?.get(e), a = i === void 0 ? (e.f & oe) !== 0 : i.assigned, o = i === void 0 && !a ? e.dv : null, s = e.deps ?? [], c = a || o !== null, l = o?.length ?? s.length;
	i ??= {
		v: e.v,
		wv: e.wv,
		e: (e.f & ae) !== 0,
		assigned: (e.f & oe) !== 0
	};
	for (var u = 0; c && u < l; u++) {
		var d = of(s[u]);
		c = o === null ? d <= i.wv : d === o[u];
	}
	return c ? r = i : (mn(e), r = dl, i.wv < r.wv && !i.e && !r.e && e.equals.call(i, r.v) && (r.wv = i.wv)), n.set(e, r), r;
}
function of(e) {
	return (af(e) ?? F?.get(e) ?? e).wv;
}
function sf(e) {
	var t = pl;
	try {
		return pl = !0, e();
	} finally {
		pl = t;
	}
}
// node_modules/svelte/src/utils.js
function cf(e) {
	return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
var lf = [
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
function uf(e) {
	return lf.includes(e);
}
var n = /* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split("."), ff = {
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
function pf(e) {
	return e = e.toLowerCase(), ff[e] ?? e;
}
[...n];
var mf = ["touchstart", "touchmove"];
function hf(e) {
	return mf.includes(e);
}
// node_modules/svelte/src/internal/client/dom/elements/events.js
var gf = Symbol("events"), _f = Symbol("propagation stopped at");
function ep(e, t, n, r = {}) {
	var i = sn != null;
	function a(...e) {
		if (i) return al(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || ap.call(t, a), r.capture || a[_f] !== t) return al(() => n?.call(this, a));
	}
	return function(e, t, n, r) {
		e.addEventListener(t, n, r);
	}(t, e, a, r), a;
}
function tp(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = ep(e, t, n, a);
	sn == null && (t === document.body || t === window || t === document || typeof HTMLMediaElement < "u" && t instanceof HTMLMediaElement) && ds(() => {
		is(t, e, o, a);
	});
}
function J(e, t, n) {
	(t[gf] ??= {})[e] = n;
}
var np = /* @__PURE__ */ new Map(), rp = null, ip = !1;
function ap(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[_f] === t)) {
		n || delete e[_f];
		var r = t.ownerDocument, i = e.type, a = e.composedPath?.() || [], o = a[0] || e.target;
		rp = e, ip || (ip = !0, setTimeout(() => {
			ip = !1, rp = null;
		}));
		var s = 0, c = rp === e && e[gf];
		if (c) {
			var l = a.indexOf(c);
			if (l !== -1 && (t === document || t === window)) {
				e[gf] = t;
				return;
			}
			var u = a.indexOf(t);
			if (u === -1) return;
			l <= u && (s = l);
		}
		if ((o = a[s] || e.target) !== t) {
			d(e, "currentTarget", {
				configurable: !0,
				get() {
					return o || r;
				}
			});
			var f = W, p = G;
			ml(null), hl(null);
			try {
				for (var m, h = []; o !== null && o !== t;) {
					try {
						var g = o[gf]?.[i];
						g == null || o.disabled && e.target !== o || g.call(o, e);
					} catch (e) {
						m ? h.push(e) : m = e;
					}
					if (e.cancelBubble) {
						n || (e[_f] = t);
						break;
					}
					s++, o = s < a.length ? a[s] : null;
				}
				if (m) {
					for (let e of h) queueMicrotask(() => {
						throw e;
					});
					throw m;
				}
			} finally {
				o = null, e[gf] = t, delete e.currentTarget, ml(f), hl(p);
			}
		}
	}
}
// node_modules/svelte/src/internal/client/dom/reconciler.js
var op = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
// node_modules/svelte/src/internal/client/dom/template.js
function sp(e, t) {
	var n = G;
	n.nodes === null && (n.nodes = {
		start: e,
		end: t,
		a: null,
		t: null
	});
}
/*#__NO_SIDE_EFFECTS__*/
function r(e, t) {
	var n = !!(t & 1), r, i = !e.startsWith("<!>");
	return () => {
		if (k) return sp(A, null), A;
		r === void 0 && (r = function(e) {
			var t, n = eo("template");
			return rs(n, (t = e.replaceAll("<!>", "<!---->"), op?.createHTML(t) ?? t)), n.content;
		}(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ pa(r)));
		var t = function(e, t) {
			return document.importNode(e, t);
		}(r, !0);
		return n ? sp(/* @__PURE__ */ pa(t), so(t)) : sp(t, t), t;
	};
}
function lp(e = "") {
	if (!k) {
		var t = function(e) {
			return document.createTextNode(e);
		}(e + "");
		return sp(t, t), t;
	}
	var n = A;
	return ao(n) === 3 ? io(n) : (uo(n, n = da()), rt(n)), sp(n, n), n;
}
function up() {
	if (k) return sp(A, null), A;
	var e = to(), t = no(""), n = fa();
	return lo(e, t), lo(e, n), sp(t, n), e;
}
function Y(e, t) {
	if (k) {
		var n = G;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = A), it();
	} else e !== null && uo(e, t);
}
// node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var dp = te | ne, fp = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = k ? A : null;
	#n;
	#r;
	#i;
	#a = null;
	#o = null;
	#s = null;
	#c = null;
	local_pending_count = 0;
	#l = [];
	effect_pending = null;
	effect_pending_subscriber = null;
	constructor(e, t, n, r) {
		this.#e = e, this.#n = t, this.#r = (e) => {
			var t = G;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = G.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = _s(() => {
			if (k) {
				let e = st(this.#t);
				if (it(), e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#d(t);
				} else this.#u();
			} else this.#m();
		}, dp), k && (this.#e = A);
	}
	#u() {
		var e = k;
		try {
			this.#a = tc(() => this.#r(this.#e));
		} catch (t) {
			e && et(!0), this.error(t);
		}
	}
	#d(e) {
		let t = sf(() => this.#n.failed), { reset: n, invoke_onerror: r } = this.#f(e);
		mt(r), t && (this.#s = tc(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#f(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#p() || (t ? console.warn("https://svelte.dev/e/svelte_boundary_reset_noop") : (t = !0, n && function(e) {
				throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
			}(), this.#s !== null && lc(this.#s, () => {
				this.#s = null;
			}), this.#h(() => {
				this.#m();
			})));
		};
		return {
			reset: r,
			invoke_onerror: () => {
				if (!this.#p()) try {
					n = !0, this.#n.onerror?.(e, r), n = !1;
				} catch (e) {
					ls(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#p() {
		return (this.#i.f & (T | ee)) !== 0;
	}
	#m() {
		try {
			this.local_pending_count = 0, this.#a = tc(() => {
				this.#r(this.#e);
			}), ni.ensure();
		} catch (e) {
			this.error(e);
		}
	}
	defer_effect(e) {
		this.#l.push(e);
	}
	#h(e) {
		var t = G, n = W, r = en;
		hl(this.#i), ml(this.#i), tn(this.#i.ctx);
		try {
			return ni.ensure().with_view(e);
		} finally {
			hl(t), ml(n), tn(r);
		}
	}
	is_ready(e) {
		return e.is_boundary_ready(this.#a);
	}
	reveal() {
		this.is_pending = !1, this.#o && lc(this.#o, () => {
			this.#o = null;
		}), this.#c &&= (uo(this.#e, this.#c), null);
	}
	queue_effects(e) {
		for (let t of this.#l) M(t, S), e.push(t);
		this.#l.length = 0;
	}
	update_effect_pending(e) {}
	error(e) {
		throw e;
	}
};
function X(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[pe] ??= po(e)) && (e[pe] = n, e.nodeValue = `${n}`);
}
function pp(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, d = function(e) {
		ni.ensure();
		let t = us(64 | ne, e);
		return (e = {}) => new Promise((n) => {
			e.outro ? lc(t, () => {
				oc(t), n(void 0);
			}) : (oc(t), n(void 0));
		});
	}(() => {
		var o = n ?? lo(t, fa());
		new fp(o, { pending: () => {} }, (t) => {
			nn({});
			var n = en;
			if (a && (n.c = a), i && (r.$$events = i), k && sp(t, null), l = e(t, r) || an(), k && (G.nodes.end = A, A === null || ao(A) !== 8 || po(A) !== "]")) throw _e(), ge;
			rn();
		}, s);
		var d = c ? null : function(e) {
			var t = /* @__PURE__ */ new Set(), n = (n) => {
				for (var r = 0; r < n.length; r++) {
					var i = n[r];
					if (_c !== null && i === "reset") for (let t of [e, Node.prototype.getRootNode.call(e)]) Node.prototype.addEventListener.call(t, i, _c, !0);
					else if (!t.has(i)) {
						t.add(i);
						var a = hf(i);
						for (let t of [e, document]) {
							var o = np.get(t);
							o === void 0 && (o = /* @__PURE__ */ new Map(), np.set(t, o));
							var s = o.get(i);
							s === void 0 ? (Node.prototype.addEventListener.call(t, i, ap, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
						}
					}
				}
			};
			return n(u(hc)), gc.add(n), () => {
				for (var r of t) for (let t of [e, document]) {
					var i = np.get(t), a = i.get(r);
					--a == 0 ? (Node.prototype.removeEventListener.call(t, r, ap), i.delete(r), i.size === 0 && np.delete(t)) : i.set(r, a);
				}
				gc.delete(n);
			};
		}(t);
		return () => {
			if (d?.(), o !== n) {
				var e = co(o);
				e && function(e, t) {
					return e.removeChild(t);
				}(e, o);
			}
		};
	});
	return mp.set(l, d), l;
}
var mp = /* @__PURE__ */ new WeakMap(), 
// node_modules/svelte/src/internal/client/dom/blocks/branches.js
hp = class {
	anchor;
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Set();
	#i = !0;
	#a = null;
	#o = null;
	constructor(e, t = !0) {
		this.anchor = e, this.#i = t, this.#a = sn;
	}
	#s(e, t) {
		if (this.#e.has(t)) {
			if (e && t.is_skipped(e)) M(e, S), this.#c(t);
			else {
				var n = this.#e.get(t), r = this.#t.get(n);
				if (r) dc(r), this.#r.delete(n);
				else {
					var i = this.#n.get(n);
					i && (this.#t.set(n, i.effect), this.#n.delete(n), fo(so(i.fragment)), uo(this.anchor, i.fragment), r = i.effect, r.f &= ~D, dc(r));
				}
				this.#c(t);
				for (let [e, t] of this.#t) {
					if (e === n || this.#r.has(e)) continue;
					let i = () => {
						if (Array.from(this.#e.values()).includes(e)) {
							var n = to();
							pc(t, n), t.f |= D, dc(t), lo(n, fa()), this.#n.set(e, {
								effect: t,
								fragment: n
							});
						} else oc(t);
						this.#r.delete(e), this.#t.delete(e);
					};
					this.#i || !r ? (this.#r.add(e), lc(t, i, !1)) : i();
				}
			}
		}
	}
	#c = (e) => {
		for (let t of this.#e.keys()) t !== e && t.linked || this.#e.delete(t);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (oc(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = N, r = _a();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = to(), a = fa();
				lo(i, a);
				var o = tc(() => t(a));
				o.f |= D, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, tc(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), k && (this.anchor = A), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			this.#o ??= this.#s.bind(this, G), n.oncommit(this.#o), n.ondiscard(this.#c);
		} else if (this.#s(null, n), n !== null && n.has_skipped_branches) {
			var s = this.#t.get(e);
			s !== void 0 && n.unskip_effect(s);
		}
	}
};
// node_modules/svelte/src/internal/client/dom/blocks/if.js
function Z(e, t, n = !1) {
	var r;
	k && (r = A, it());
	var i = new hp(e);
	function a(e, t) {
		if (k) {
			var n = st(r);
			if (e !== parseInt(n.substring(1))) {
				var a = ot();
				rt(a), i.anchor = a, et(!1), i.ensure(e, t), et(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	_s(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, a(n, t);
		}), e || a(-1, null);
	}, n ? te : 0);
}
// node_modules/svelte/src/internal/shared/attributes.js
function gp(e) {
	return typeof e == "object" ? function(e) {
		var t = [], n = /* @__PURE__ */ new Map();
		function r(e) {
			var r = t.length;
			if (t.push(e), !_p.test(e)) {
				var i = n.get(e);
				i ? i.push(r) : n.set(e, [r]);
			}
		}
		function i() {
			for (t.pop(); t[t.length - 1] === "";) t.pop();
		}
		function a(e) {
			if (e) {
				if (typeof e == "string" || typeof e == "number") {
					t.length && r(" ");
					for (var o of ("" + e).match(/[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g) || []) r(o);
				} else if (s(e)) for (var c = 0; c < e.length; c++) a(e[c]);
				else if (typeof e == "object") for (var l in e) {
					var u = e[l];
					if (u && l) a(l);
					else if (u === !1) for (var d of l.split(_p)) {
						var f = n.get(d);
						if (f) {
							n.delete(d);
							for (var p of f) p < t.length - 2 ? t[p] = t[p + 1] = "" : (i(), i());
						}
					}
				}
			}
		}
		return a(e), t.join("");
	}(e) : e ?? "";
}
var _p = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function em(e, t) {
	for (var n = 0; (n = e.indexOf(t, n)) >= 0;) {
		var r = n + t.length;
		if ((n === 0 || _p.test(e[n - 1])) && (r === e.length || _p.test(e[r]))) {
			if (r === e.length) return e.substring(0, n - 1);
			e = e.substring(0, n) + e.substring(r + 1);
		} else n = r;
	}
	return e;
}
function tm(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function nm(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
// node_modules/svelte/src/internal/client/dom/blocks/each.js
function rm(e, t) {
	return t;
}
function im(e) {
	var t = /* @__PURE__ */ new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function am(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? im(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= D, pc(a, to()), dc(a), a !== e.effect.last && (mm(e, a.prev, a.next), mm(e, e.effect.last, a), mm(e, a, null))) : oc(t[i], n);
	}
}
function om(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var sm = /* @__PURE__ */ new WeakMap(), cm = {};
function lm() {
	var e = sm.get(sn ?? cm);
	if (e) return e;
	var t = fa();
	return sm.set(sn ?? cm, t), t;
}
function um(e, t, n, r, i, a = null) {
	var o = e, c = /* @__PURE__ */ new Map();
	if (t & 4) {
		var l = e;
		o = k ? rt(/* @__PURE__ */ pa(l)) : lo(l, fa());
	}
	k && it();
	var d = null, f = /* @__PURE__ */ fn(() => {
		var e = n();
		return s(e) ? e : e == null ? [] : u(e);
	}), p = /* @__PURE__ */ new Map(), m = 0;
	function h(e) {
		if (!(v.effect.f & 16384)) {
			if (v.pending.delete(e), m === 1) return;
			var n = q(f);
			v.fallback = d, function(e, t, n, r, i) {
				var a = !!(r & 8), o = t.length, s = e.items, c = dm(e.effect.first), l, d = null, f, p = [], m = [], h, g, _, v;
				if (a) for (v = 0; v < o; v += 1) h = t[v], g = i(h, v), (_ = s.get(g).e).f & 268435456 || (_.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(_));
				for (v = 0; v < o; v += 1) {
					if (h = t[v], g = i(h, v), _ = s.get(g).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(_), t.done.delete(_);
					if (_.f & 8192 && (dc(_), a && (_.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(_))), _.f & 268435456) {
						if (_.f ^= D, a && _.nodes?.a?.unfix(), _ === c) pm(_, null, n), dc(_);
						else {
							var y = d ? d.next : c;
							_ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), mm(e, d, _), mm(e, _, y), pm(_, y, n), dc(_), d = _, p = [], m = [], c = dm(d.next);
							continue;
						}
					}
					if (_ !== c) {
						if (l !== void 0 && l.has(_)) {
							if (p.length < m.length) {
								var b = m[0], x;
								d = b.prev;
								var S = p[0], C = p[p.length - 1];
								for (x = 0; x < p.length; x += 1) pm(p[x], b, n);
								for (x = 0; x < m.length; x += 1) l.delete(m[x]);
								mm(e, S.prev, C.next), mm(e, d, S), mm(e, C, b), c = b, d = C, --v, p = [], m = [];
							} else l.delete(_), pm(_, c, n), mm(e, _.prev, _.next), mm(e, _, d === null ? e.effect.first : d.next), mm(e, d, _), d = _;
							continue;
						}
						for (p = [], m = []; c !== null && c !== _;) (l ??= /* @__PURE__ */ new Set()).add(c), m.push(c), c = dm(c.next);
						if (c === null) continue;
					}
					_.f & 268435456 || p.push(_), d = _, c = dm(_.next);
				}
				if (e.outrogroups !== null) {
					for (let t of e.outrogroups) t.pending.size === 0 && (am(e, u(t.done)), e.outrogroups?.delete(t));
					e.outrogroups.size === 0 && (e.outrogroups = null);
				}
				if (c !== null || l !== void 0) {
					var w = [];
					if (l !== void 0) for (_ of l) _.f & 8192 || w.push(_);
					for (; c !== null;) !(c.f & 268443648) && c !== e.fallback && w.push(c), c = dm(c.next);
					var T = w.length;
					if (T > 0) {
						var E = r & 4 && o === 0 ? n : null;
						if (a) {
							for (v = 0; v < T; v += 1) {
								var ee = w[v].nodes?.a;
								ee?.measure(), ee?.capture_size();
							}
							for (v = 0; v < T; v += 1) w[v].nodes?.a?.set_position();
							for (v = 0; v < T; v += 1) w[v].nodes?.a?.set_transform();
						}
						(function(e, t, n) {
							for (var r = [], i = t.length, a, o = 0; o < i; o++) {
								let n = t[o];
								lc(n, () => {
									if (a) {
										if (a.pending.delete(n), a.done.add(n), a.pending.size === 0) {
											var t = e.outrogroups;
											am(e, u(a.done)), t.delete(a), t.size === 0 && (e.outrogroups = null);
										}
									} else r.push(n);
								}, !1);
							}
							if (r.length === i) {
								var s = n !== null && e.pending.size === 0;
								if (s) {
									var c = n, l = co(c);
									ga(l), lo(l, c), e.items.clear();
								}
								am(e, t, !s);
							} else {
								a = {
									pending: new Set(t),
									done: new Set(r)
								};
								for (let e of r) a.pending.delete(e);
								(e.outrogroups ??= /* @__PURE__ */ new Set()).add(a);
							}
						})(e, w, E);
					}
				}
				a && mt(() => {
					if (f !== void 0) for (_ of f) _.nodes?.a?.apply();
				});
			}(v, n, o, t, r), d !== null && (n.length === 0 ? d.f & 268435456 ? (d.f ^= D, pm(d, null, o)) : dc(d) : lc(d, () => {
				d = null;
			})), _();
		}
	}
	function g(e) {
		v.pending.delete(e), v.effect.f & 16384 || _();
	}
	function _() {
		for (var e, t = v.effect.last; t !== null;) {
			var n = t.prev;
			if (t.f & 32 && t !== d) {
				if (!(t.f & 268435456)) break;
				!(e ??= im(v)).has(t) && !om(v, t) && oc(t);
			}
			t = n;
		}
	}
	var v = {
		effect: _s(() => {
			var e = ++m === 1, s = q(f), l = s.length;
			let u = !1;
			k && st(o) === "[!" != (l === 0) && (o = ot(), rt(o), et(!1), u = !0);
			for (var _ = /* @__PURE__ */ new Set(), v = N, y = _a() || !1, b = 0; b < l; b += 1) {
				k && ao(A) === 8 && po(A) === "]" && (o = A, u = !0, et(!1));
				var x = s[b], S = r(x, b), C = e ? null : c.get(S);
				C ? (C.v && na(C.v, x), C.i && na(C.i, b), y && v.unskip_effect(C.e)) : (C = fm(c, e ? o : lm(), x, S, b, i, t, n), e || (C.e.f |= D), y && v.unskip_new_effect(C.e), c.set(S, C)), _.add(S);
			}
			if (l === 0 && a && !d && (e ? d = tc(() => a(o)) : (d = tc(() => a(lm())), d.f |= D, y && v.unskip_new_effect(d))), y && d !== null && (l === 0 ? v.unskip_effect(d) : v.skip_effect(d)), l > _.size && function(e) {
				throw Error("https://svelte.dev/e/each_key_duplicate");
			}({
				a: "",
				b: "",
				value: ""
			}), k && l > 0 && rt(ot()), !e || y) {
				if (p.set(v, _), y) {
					if (c.size !== _.size) for (let [e, t] of c) _.has(e) || v.skip_effect(t.e);
					v.oncommit(h), v.ondiscard(g);
				} else if (h(v), v !== null && v.has_skipped_branches) {
					for (let e of _) {
						var w = c.get(e);
						w !== void 0 && v.unskip_effect(w.e);
					}
					l === 0 && d !== null && v.unskip_effect(d);
				}
			}
			u && et(!0), q(f);
		}),
		flags: t,
		items: c,
		pending: p,
		outrogroups: null,
		fallback: d
	};
	k && (o = A);
}
function dm(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function fm(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? gi(n) : /* @__PURE__ */ _i(n, !1, !1) : null, l = o & 2 ? gi(i) : null;
	return {
		v: c,
		i: l,
		e: tc(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function pm(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 268435456) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ ma(r);
		if (uo(a, r), r === i) return;
		r = o;
	}
}
function mm(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
// node_modules/svelte/src/internal/client/dom/blocks/html.js
function hm(e, t, n = !1, r = !1, i = !1, a = !1, o) {
	var s = e, c = "";
	if (n) {
		var l = e;
		k && (s = rt(/* @__PURE__ */ pa(l)));
	}
	U(() => {
		var e = G;
		if (c !== (c = t() ?? "") || k) {
			if (k) {
				for (var a = po(A), o = it(), u = null; o !== null && (ao(o) !== 8 || po(o) !== a);) u = o, o = /* @__PURE__ */ ma(o);
				if (o === null) throw _e(), ge;
				u !== null && sp(A, u), s = rt(o);
			} else if (n) e.nodes = null, rs(l, c), c !== "" && sp(/* @__PURE__ */ pa(l), so(l));
			else if (e.nodes !== null && (sc(e.nodes.start, e.nodes.end), e.nodes = null), c !== "") {
				var d = eo(r ? "svg" : i ? "math" : "template", r ? "http://www.w3.org/2000/svg" : i ? "http://www.w3.org/1998/Math/MathML" : void 0);
				rs(d, c);
				var f = r || i ? d : d.content;
				if (sp(/* @__PURE__ */ pa(f), so(f)), r || i) for (; /* @__PURE__ */ pa(f);) uo(s, /* @__PURE__ */ pa(f));
				else uo(s, f);
			}
		}
	});
}
// node_modules/svelte/src/internal/client/dom/elements/attachments.js
function gm(e, t) {
	var n = void 0, r;
	ec(() => {
		n !== (n = t()) && (r &&= (oc(r), null), n && (r = tc(() => {
			hs(() => n(e));
		})));
	});
}
// node_modules/svelte/src/internal/client/dom/elements/class.js
function _m(e, t, n, r, i, a) {
	var o = e[de];
	if (k || o !== n || o === void 0) {
		var s = function(e, t, n) {
			var r = e == null ? "" : "" + e;
			if (t && (r = r ? r + " " + t : t), n) for (var i of Object.keys(n)) n[i] ? r = r ? r + " " + i : i : r.length && (r = em(r, i));
			return r === "" ? null : r;
		}(n, r, a);
		k && s === es(e, "class") || (s == null ? ts(e, "class") : t ? e.className = s : ro(e, "class", s)), e[de] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && ss(e, c, l);
	}
	return a;
}
// node_modules/svelte/src/internal/client/dom/elements/style.js
function eh(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? os(e, i) : as(e, i, a, r));
	}
}
function th(e, t, n, r) {
	var i = e[fe];
	if (k || i !== t) {
		var a = function(e, t) {
			if (t) {
				var n = "", r, i;
				if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
					e = String(e).trim();
					var a = !1, o = 0, s = [];
					r && s.push(...Object.keys(r).map(nm)), i && s.push(...Object.keys(i).map(nm));
					var c = 0, l = "", u = null;
					let t = e.length;
					for (var d = 0; d <= t; d++) {
						var f = e[d];
						if (a) a === f && (a = !1);
						else if (f === "/" && e[d + 1] === "*") {
							var p = e.indexOf("*/", d + 2);
							if (p === -1) break;
							l += e.slice(c, d), d = p + 1, c = d + 1;
						} else f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" ? o-- : o === 0 && (f === ":" && u === null ? u = nm((l + e.slice(c, d)).trim()) : (f === ";" || d === t) && (u !== null && !s.includes(u) && (l += e.slice(c, d), n += " " + l.trim() + ";"), c = d + 1, l = "", u = null));
					}
				}
				return r && (n += tm(r)), i && (n += tm(i, !0)), (n = n.trim()) === "" ? null : n;
			}
			return e == null ? null : String(e);
		}(t, r);
		k && a === es(e, "style") || (a == null ? ts(e, "style") : function(e, t) {
			e.style.cssText = t;
		}(e, a)), e[fe] = t;
	} else r && (Array.isArray(r) ? (eh(e, n?.[0], r[0]), eh(e, n?.[1], r[1], "important")) : eh(e, n, r));
	return r;
}
// node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function nh(e, t) {
	t ? ns(e, "selected") || ro(e, "selected", "") : ts(e, "selected");
}
function rh(e, t) {
	var n = !("__defaultValue" in e);
	(n || e.__defaultValue !== t) && (e.__defaultValue = t, ih(e, !n || "__value" in e));
}
function ih(e, t) {
	var n = e.__defaultValue, r = e.multiple, i = r ? n ?? [] : null;
	if (!r || s(i)) {
		var a = e.selectedIndex, o = t && r ? new Set(e.selectedOptions) : null;
		for (var c of e.options) {
			var l = ch(c);
			nh(c, r ? sl(i, l) : sa(l, n));
		}
		if (t) {
			if (o !== null) for (c of e.options) {
				var u = o.has(c);
				c.selected !== u && (c.selected = u);
			}
			else e.selectedIndex !== a && (e.selectedIndex = a);
		}
	}
}
function ah(e, t, n = !1) {
	if (e.multiple) {
		if (t == null) return;
		if (!s(t)) return console.warn("https://svelte.dev/e/select_multiple_invalid_value"), void 0;
		for (var r of e.options) r.selected = sl(t, ch(r));
	} else {
		for (r of e.options) if (sa(ch(r), t)) {
			e.size > 1 && !r.selected ? e.selectedIndex = r.index : r.selected = !0;
			return;
		}
		n && t === void 0 || (e.selectedIndex = -1);
	}
}
function oh(e) {
	var t = new MutationObserver((t) => {
		t.every(lh) || ("__defaultValue" in e && ih(e, !1), "__value" in e && ah(e, e.__value));
	});
	t.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["value"]
	}), ds(() => {
		t.disconnect();
	});
}
function sh(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet(), i = !0;
	ol(e, "change", (t) => {
		var i = t ? "[selected]" : ":checked", a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(i), ch);
		else {
			var o = e.querySelector(i) ?? e.querySelector("option:not([disabled])");
			a = o && ch(o);
		}
		n(a), e.__value = a, N !== null && r.add(N);
	}), hs(() => {
		var a = t();
		if (e === document.activeElement && r.has(I)) {
			if (e.multiple && s(a)) for (let e = 0; e < a.length; e++) a[e];
		} else {
			if (ah(e, a, i), i && a === void 0) {
				var o = e.querySelector(":checked");
				o !== null && (a = ch(o), n(a));
			}
			e.__value = a, i = !1;
		}
	});
}
function ch(e) {
	return "__value" in e ? e.__value : e.value;
}
function lh(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
// node_modules/svelte/src/internal/client/dom/elements/attributes.js
var uh = Symbol("class"), dh = Symbol("style"), fh = Symbol("is custom element"), ph = Symbol("is html"), mh = e ? "link" : "LINK", hh = e ? "input" : "INPUT", gh = e ? "option" : "OPTION", _h = e ? "select" : "SELECT";
function eg(e) {
	if (k) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, ns(e, "value")) {
					var n = e.value, r = /^(email|number|password|search|tel|text|url)$/.test(e.type);
					r && (e.value = n), Q(e, "value", null), r || (e.value = n);
				}
				if (ns(e, "checked")) {
					var i = e.checked;
					Q(e, "checked", null), e.checked = i;
				}
			}
		};
		e[me] = n, mt(n), rl();
	}
}
function tg(e, t, n) {
	var r = og(e);
	t in r && r[t] === n || (r[t] = n, e[t] = n);
}
function ng(e, t) {
	var n = og(e);
	n.checked !== (n.checked = t ?? void 0) && ho(e, t);
}
function rg(e, t) {
	var n = typeof t == "string" || !!t, r = og(e);
	if (r.multiple !== n) {
		var i = !k && r.multiple === void 0;
		if (r.multiple = n, e.multiple !== n) {
			var a = i && !n ? e.selectedOptions : null, o = a && a.length > 1 ? a[a.length - 1] : null;
			e.multiple = n, o && !o.selected && (o.defaultSelected = !1, o.defaultSelected = !0);
		}
	}
}
function Q(e, t, n, r) {
	var i = og(e);
	if (!(k && (i[t] = es(e, t), t === "src" || t === "srcset" || t === "href" && oo(e) === mh))) {
		var a = i[t];
		a !== (i[t] = n) && (n == null ? ts(e, t) : typeof n != "string" && cg(e).has(t) ? e[t] = n : (!k || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && ro(e, t, n));
	}
}
function ig(e, t, n, r, i = !1, a = !1) {
	k && i && oo(e) === hh && ("defaultValue" in n || "defaultChecked" in n || eg(e));
	var o = og(e), s = o[fh], c = !o[ph];
	let l = k && s;
	l && et(!1);
	var u = t || {}, d = oo(e) === gh, f = oo(e) === _h;
	try {
		for (var p in t) !(p in n) && p[0] + p[1] !== "$$" && (n[p] = null);
		n.class ? n.class = gp(n.class) : (r || n[uh]) && (n.class = null), n[dh] && (n.style ??= null);
		var m = cg(e);
		if (sn == null && oo(e) === hh && "type" in n && ("value" in n || "__value" in n)) {
			var h = n.type;
			(h !== u.type || h === void 0 && e.hasAttribute("type")) && (u.type = h, Q(e, "type", h, a));
		}
		var g;
		for (let i in n) {
			let l = n[i];
			if (d && i === "value" && l == null) e.value = e.__value = "", u[i] = l;
			else if (f && sn == null && i.toLowerCase() === "multiple") g = l;
			else if (i === "class") _m(e, sn == null && e.namespaceURI === "http://www.w3.org/1999/xhtml", l, r, t?.[uh], n[uh]), u[i] = l, u[uh] = n[uh];
			else if (i === "style") th(e, l, t?.[dh], n[dh]), u[i] = l, u[dh] = n[dh];
			else {
				var _ = u[i];
				if (l !== _ || l === void 0 && ns(e, i)) {
					u[i] = l;
					var v = i[0] + i[1];
					if (v !== "$$" && !(v !== "on" && i.length > 2 && v.toLowerCase() === "on")) {
						if (v === "on") {
							let t = {}, n = "$$" + i, r = i.slice(2);
							var y = sn == null && uf(r);
							if (cf(r) && (r = r.slice(0, -7), t.capture = !0), !y && _) {
								if (l != null) continue;
								is(e, r, u[n], t), u[n] = null;
							}
							y ? (J(r, e, l), el([r])) : l != null && (u[n] = ep(r, e, function(...e) {
								u[i].apply(this, e);
							}, t));
						} else if (i === "style") Q(e, i, l);
						else if (i === "autofocus") sn == null ? tl(e, !!l) : l ? ro(e, i, l) : ts(e, i);
						else if (!s && (i === "__value" || i === "value" && l != null)) e.__value = l, (_ == null || sn != null || typeof l != "string" || e.value !== l) && mo(e, l);
						else if (i === "selected" && d) nh(e, l);
						else {
							var b = i;
							c || (b = pf(b));
							var x = b === "defaultValue" || b === "defaultChecked";
							if (f && b === "defaultValue") continue;
							if (l == null && !s && !x) {
								if (o[i] = null, (b === "value" || b === "checked") && sn == null) {
									let n = t === void 0;
									if (b === "value") {
										let t = e.defaultValue;
										ts(e, b), go(e, t), mo(e, e.__value = n ? t : null);
									} else {
										let t = e.defaultChecked;
										ts(e, b), _o(e, t), ho(e, n ? t : !1);
									}
								} else ts(e, i), b === "value" && (e.__value = null);
							} else x && sn != null ? (b === "defaultValue" ? go(e, l) : _o(e, l), b in o && (o[b] = O)) : x || (s || typeof l != "string") && m.has(b) ? (e[b] = l, b in o && (o[b] = O)) : (sn != null || typeof l != "function") && Q(e, b, l, a);
						}
					}
				}
			}
		}
		f && sn == null && rg(e, g);
	} finally {
		l && et(!0);
	}
	return u;
}
function ag(e, t, n = [], r = [], i = [], a, o = !1, s = !1) {
	cn(i, n, r, (n) => {
		var r = void 0, i = {}, c = oo(e) === _h, l = !1;
		if (ec(() => {
			var u = t(...n.map(q)), d = ig(e, r, u, a, o, s);
			if (l && c) {
				var f = e;
				"defaultValue" in u && rh(f, u.defaultValue), "value" in u && ah(f, u.value);
			}
			for (let e of Object.getOwnPropertySymbols(i)) u[e] || oc(i[e]);
			for (let t of Object.getOwnPropertySymbols(u)) {
				var p = u[t];
				t.description !== "@attach" || r && p === r[t] || (i[t] && oc(i[t]), i[t] = tc(() => gm(e, () => p))), d[t] = p;
			}
			r = d;
		}), c) {
			var u = e;
			hs(() => {
				var e = r;
				"defaultValue" in e && rh(u, e.defaultValue), ah(u, e.value, !0), oh(u);
			});
		}
		l = !0;
	});
}
function og(e) {
	return e[ue] ??= {
		[fh]: oo(e).includes("-"),
		[ph]: sn == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var sg = /* @__PURE__ */ new Map();
function cg(e) {
	var t = es(e, "is"), n = t || oo(e), r = sg.get(n);
	if (r) return r;
	r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || sg.set(n, r);
	for (var i, a = e, o = Element.prototype; o !== a;) {
		for (var s in i = p(a)) i[s].set && s !== "innerHTML" && s !== "textContent" && s !== "innerText" && r.add(s);
		a = g(a);
	}
	return r;
}
// node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
function lg(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	ol(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = pg(e) ? mg(a) : a, n(a), N !== null && r.add(N), await nf(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (k && e.defaultValue !== e.value || sf(t) == null && e.value) && (n(pg(e) ? mg(e.value) : e.value), N !== null && r.add(N)), gs(() => {
		var n = t();
		e === document.activeElement && r.has(I) || pg(e) && n === mg(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
var ug = /* @__PURE__ */ new Set();
function dg(e, t, n, r, i = r) {
	var a = n.type === "checkbox", o = e;
	let s = !1;
	if (t !== null) for (var c of t) o = o[c] ??= [];
	o.push(n), ol(n, "change", () => {
		var e = n.__value;
		a && (e = fg(o, e, n.checked)), i(e);
	}, () => i(a ? [] : null)), gs(() => {
		var e = r();
		k && n.defaultChecked !== n.checked ? s = !0 : a ? (e ||= [], n.checked = sl(e, n.__value)) : n.checked = sa(n.__value, e);
	}), ds(() => {
		var e = o.indexOf(n);
		e !== -1 && o.splice(e, 1);
	}), ug.has(o) || (ug.add(o), mt(() => {
		o.sort((e, t) => e.compareDocumentPosition(t) === 4 ? -1 : 1), ug.delete(o);
	})), mt(() => {
		if (s) {
			var e = a ? fg(o, e, n.checked) : o.find((e) => e.checked)?.__value;
			i(e);
		}
	});
}
function fg(e, t, n) {
	for (var r = /* @__PURE__ */ new Set(), i = 0; i < e.length; i += 1) e[i].checked && r.add(e[i].__value);
	return n || r.delete(t), Array.from(r);
}
function pg(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function mg(e) {
	return e === "" ? null : +e;
}
// node_modules/svelte/src/internal/client/dom/elements/bindings/this.js
function hg(e, t) {
	return e === t || e?.[se] === t;
}
function gg(e = an(), t, n, r) {
	var i = en.r, a = G;
	return hs(() => {
		var o, s;
		return gs(() => {
			o = s, s = r?.() || [], sf(() => {
				hg(n(...s), e) || (t(e, ...s), o && hg(n(...o), e) && t(null, ...o));
			});
		}), () => {
			let r = a;
			for (; r !== i && r.parent !== null && r.parent.f & 33554432;) r = r.parent;
			let o = () => {
				s && hg(n(...s), e) && t(null, ...s);
			}, c = r.teardown;
			r.teardown = () => {
				o(), c?.();
			};
		};
	}), e;
}
// node_modules/svelte/src/internal/client/reactivity/store.js
var _g = !1, 
// node_modules/svelte/src/internal/client/reactivity/props.js
e_ = {
	get(e, t) {
		let n = e.props.length;
		for (; n--;) {
			let r = e.props[n];
			if (y(r) && (r = r()), typeof r == "object" && r && t in r) return r[t];
		}
	},
	set(e, t, n) {
		let r = e.props.length;
		for (; r--;) {
			let i = e.props[r];
			y(i) && (i = i());
			let a = f(i, t);
			if (a && a.set) return a.set(n), !0;
		}
		return !1;
	},
	getOwnPropertyDescriptor(e, t) {
		let n = e.props.length;
		for (; n--;) {
			let r = e.props[n];
			if (y(r) && (r = r()), typeof r == "object" && r && t in r) {
				let e = f(r, t);
				return e && !e.configurable && (e.configurable = !0), e;
			}
		}
	},
	has(e, t) {
		if (t === se || t === le) return !1;
		for (let n of e.props) if (y(n) && (n = n()), n != null && t in n) return !0;
		return !1;
	},
	ownKeys(e) {
		let t = [];
		for (let n of e.props) if (y(n) && (n = n()), n) {
			for (let e in n) t.includes(e) || t.push(e);
			for (let e of Object.getOwnPropertySymbols(n)) t.includes(e) || t.push(e);
		}
		return t;
	}
};
function t_(...e) {
	return new Proxy({ props: e }, e_);
}
function n_(e, t, n, r) {
	var i = !!(n & 8), a = !!(n & 16), o = r, s = !0, c = void 0, l = () => a ? (c ??= /* @__PURE__ */ un(r), q(c)) : (s && (s = !1, o = a ? sf(r) : r), o);
	let u;
	if (i) {
		var d = se in e || le in e;
		u = f(e, t)?.set ?? (d && t in e ? (n) => e[t] = n : void 0);
	}
	var p, m = !1;
	i ? [p, m] = function(e) {
		var t = _g;
		try {
			return _g = !1, [e(), _g];
		} finally {
			_g = t;
		}
	}(() => e[t]) : p = e[t], p === void 0 && r !== void 0 && (p = l(), u && (function(e) {
		throw Error("https://svelte.dev/e/props_invalid_value");
	}({ key: t }), u(p)));
	var h = () => {
		var n = e[t];
		return n === void 0 ? l() : (s = !0, n);
	};
	if (!(n & 4)) return h;
	if (u) {
		var g = e.$$legacy;
		return (function(e, t) {
			return arguments.length > 0 ? ((!t || g || m) && u(t ? h() : e), e) : h();
		});
	}
	var _ = (n & 1 ? un : fn)(h);
	i && q(_);
	var v = G;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? q(_) : i ? z(e) : e;
			return R(_, n), o !== void 0 && (o = n), e;
		}
		return v.f & 16384 ? _.v : q(_);
	});
}
// node_modules/svelte/src/index-client.js
function r_(e) {
	en === null && (
	// node_modules/svelte/src/internal/shared/errors.js
	function(e) {
		throw Error("https://svelte.dev/e/lifecycle_outside_component");
	})({ name: "onMount" }), fs(() => {
		let t = sf(e);
		if (typeof t == "function") return t;
	});
}
// node_modules/svelte/src/internal/disclose-version.js
(function() {
	if (ca === void 0) {
		ca = window;
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		la = f(t, "firstChild").get, ua = f(t, "nextSibling").get, _(e) && (e[de] = void 0, e[ue] = null, e[fe] = void 0, e.__e = void 0), _(n) && (n[pe] = void 0);
	}
})(), typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
// src/lib/api.svelte.ts
var i_ = /* @__PURE__ */ ((e, t, n) => (n = e == null ? {} : he(i(e)), o(!e || !e.__esModule || !a.call(e, "default") ? dt(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)))((/* @__PURE__ */ ((e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports))(((e, t) => {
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
			var a = t || n, h = r || 0, g = i || !1, _ = 0, v;
			function y(e, t, n, r) {
				for (var i = "", a = null, o = !1, f = e.length, _ = !1, v = 0; v < f; v++) {
					var b = e.charCodeAt(v);
					if (o === !0) {
						if (b === 45) {
							a = "";
							continue;
						}
						if (b === 95) {
							a = " ";
							continue;
						}
						if (b === 48) {
							a = "0";
							continue;
						}
						if (b === 58) {
							_ && m("[WARNING] detected use of unsupported %:: or %::: modifiers to strftime"), _ = !0;
							continue;
						}
						switch (b) {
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
								i += y(n.formats.D, t, n, r);
								break;
							case 70:
								i += y(n.formats.F, t, n, r);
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
								i += y(n.formats.R, t, n, r);
								break;
							case 83:
								i += s(t.getSeconds(), a);
								break;
							case 84:
								i += y(n.formats.T, t, n, r);
								break;
							case 85:
								i += s(u(t, "sunday"), a);
								break;
							case 87:
								i += s(u(t, "monday"), a);
								break;
							case 88:
								i += y(n.formats.X, t, n, r);
								break;
							case 89:
								i += t.getFullYear();
								break;
							case 90:
								if (g && h === 0) i += "GMT";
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
								i += y(n.formats.c, t, n, r);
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
								var S = new Date(t.getFullYear(), 0, 1), C = Math.ceil((t.getTime() - S.getTime()) / 864e5);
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
								i += y(n.formats.r, t, n, r);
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
								i += y(n.formats.v, t, n, r);
								break;
							case 119:
								i += t.getDay();
								break;
							case 120:
								i += y(n.formats.x, t, n, r);
								break;
							case 121:
								i += s(t.getFullYear() % 100, a);
								break;
							case 122:
								if (g && h === 0) i += _ ? "+00:00" : "+0000";
								else {
									var w = h === 0 ? -t.getTimezoneOffset() : h / 6e4, T = w < 0 ? "-" : "+", E = _ ? ":" : "", ee = Math.floor(Math.abs(w / 60)), te = Math.abs(w % 60);
									i += T + s(ee) + E + s(te);
								}
								break;
							default: o && (i += "%"), i += e[v];
						}
						a = null, o = !1;
					} else b === 37 ? o = !0 : i += e[v];
				}
				return i;
			}
			var b = function(e, t) {
				var n;
				if (!t) {
					var r = Date.now();
					r > _ ? (_ = r, v = new Date(_), n = _, g && (v = new Date(_ + f(v) + h))) : n = _, t = v;
				} else if (n = t.getTime(), g) {
					var i = f(t);
					if (t = new Date(n + i + h), f(t) !== i) {
						var o = f(t);
						t = new Date(n + o + h);
					}
				}
				return y(e, t, a, n);
			};
			return b.localize = function(e) {
				return new o(e || a, h, g);
			}, b.localizeByIdentifier = function(t) {
				var n = e[t];
				return n ? b.localize(n) : (m("[WARNING] No locale found with identifier \"" + t + "\"."), b);
			}, b.timezone = function(e) {
				var t = h, n = g, r = typeof e;
				if (r === "number" || r === "string") {
					if (n = !0, r === "string") {
						var i = e[0] === "-" ? -1 : 1, s = parseInt(e.slice(1, 3), 10), c = parseInt(e.slice(3, 5), 10);
						t = i * (60 * s + c) * 60 * 1e3;
					} else r === "number" && (t = e * 60 * 1e3);
				}
				return new o(a, t, n);
			}, b.utc = function() {
				return new o(a, h, !0);
			}, b;
		}
		function s(e, t) {
			return t === "" || e > 9 ? "" + e : (t ??= "0") + e;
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
			return function(e, t) {
				if (t == null) return null;
				var n = e.toLocaleString(t, { timeZoneName: "short" }).match(/\s([\w]+)$/);
				return n && n[1];
			}(e, t) || function(e) {
				var t = e.toString().match(/\(([\w\s]+)\)/);
				return t && t[1];
			}(e);
		}
		function m(e) {
			typeof console < "u" && typeof console.warn == "function" && console.warn(e);
		}
	})();
})))()), a_ = /* @__PURE__ */ L(!1), $ = new class {
	constructor(e) {
		if (this.sk = "", this.fetchFn = e || (typeof window < "u" ? fetch.bind(window) : fetch), typeof document < "u") {
			let e = document.querySelector("meta[name=\"csrf-token\"]");
			e && (this.sk = e.content);
		}
	}
	get loading() {
		return q(a_);
	}
	async request(e, t = {}) {
		R(a_, !0);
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
			R(a_, !1);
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
}(), 
// src/lib/types/models.ts
o_ = "public", s_ = "draft", c_ = "scheduled", l_ = "reserved", 
// src/components/EntryList.svelte
u_ = (e, t = b) => {
	var n = d_(), r = V(n, !0);
	U(() => {
		_m(n, 1, `status status-${t().status ?? ""}`, "svelte-13s7gu4"), X(r, t().status);
	}), Y(e, n);
}, d_ = /* @__PURE__ */ r("<span> </span>"), f_ = /* @__PURE__ */ r("<time class=\"svelte-13s7gu4\"> </time>"), p_ = /* @__PURE__ */ r("<button type=\"button\"> </button>"), m_ = /* @__PURE__ */ r("<div class=\"status-banner svelte-13s7gu4\" role=\"status\" aria-live=\"polite\"><span class=\"svelte-13s7gu4\"> </span> <button type=\"button\" class=\"banner-close svelte-13s7gu4\" aria-label=\"通知を閉じる\">✕</button></div>"), h_ = /* @__PURE__ */ r("<div class=\"loading-spinner-container svelte-13s7gu4\"><div class=\"loading-spinner svelte-13s7gu4\"></div></div>"), g_ = /* @__PURE__ */ r("<tr class=\"svelte-13s7gu4\"><td class=\"svelte-13s7gu4\"> </td><td class=\"date svelte-13s7gu4\"> </td><td class=\"svelte-13s7gu4\"><!></td><td class=\"svelte-13s7gu4\"><div class=\"title svelte-13s7gu4\"> </div> <div class=\"path svelte-13s7gu4\"><a target=\"_blank\" class=\"svelte-13s7gu4\"> </a></div></td><td class=\"small svelte-13s7gu4\"> </td><td class=\"time svelte-13s7gu4\"><!></td><td class=\"time svelte-13s7gu4\"><!></td><td class=\"time svelte-13s7gu4\"><!></td><td class=\"svelte-13s7gu4\"><button type=\"button\" class=\"edit-btn svelte-13s7gu4\">編集</button></td></tr>"), __ = /* @__PURE__ */ r("<div class=\"overlay svelte-13s7gu4\"><div class=\"loading-spinner svelte-13s7gu4\"></div></div>"), e1 = /* @__PURE__ */ r("<table class=\"svelte-13s7gu4\"><thead class=\"svelte-13s7gu4\"><tr class=\"svelte-13s7gu4\"><th class=\"svelte-13s7gu4\">ID</th><th class=\"svelte-13s7gu4\">日付</th><th class=\"svelte-13s7gu4\">ステータス</th><th class=\"svelte-13s7gu4\">タイトル / パス</th><th class=\"svelte-13s7gu4\">形式</th><th class=\"svelte-13s7gu4\">作成</th><th class=\"svelte-13s7gu4\">更新</th><th class=\"svelte-13s7gu4\">公開</th><th class=\"svelte-13s7gu4\">操作</th></tr></thead><tbody class=\"svelte-13s7gu4\"></tbody></table> <!>", 1), t1 = /* @__PURE__ */ r("<div class=\"dialog-body loading-spinner-container svelte-13s7gu4\"><div class=\"loading-spinner svelte-13s7gu4\"></div></div>"), n1 = /* @__PURE__ */ r("<div class=\"dialog-body svelte-13s7gu4\"><p class=\"error-message svelte-13s7gu4\" role=\"alert\"> </p> <div class=\"dialog-footer svelte-13s7gu4\"><button type=\"button\" class=\"cancel-btn svelte-13s7gu4\">閉じる</button> <button type=\"button\" class=\"submit-btn svelte-13s7gu4\">再試行</button></div></div>"), r1 = /* @__PURE__ */ r("<div class=\"dialog-body svelte-13s7gu4\"><p class=\"empty-message svelte-13s7gu4\">「公開を遅延 (scheduled)」状態のエントリはありません。</p> <div class=\"dialog-footer svelte-13s7gu4\"><button type=\"button\" class=\"cancel-btn svelte-13s7gu4\">閉じる</button></div></div>"), i1 = /* @__PURE__ */ r("<div class=\"error-message svelte-13s7gu4\" role=\"alert\" aria-live=\"polite\"> </div>"), a1 = /* @__PURE__ */ r("<tr><td class=\"col-check svelte-13s7gu4\"><input type=\"checkbox\" class=\"svelte-13s7gu4\"/></td><td class=\"svelte-13s7gu4\"> </td><td class=\"svelte-13s7gu4\"><div class=\"title svelte-13s7gu4\"> </div> <div class=\"path svelte-13s7gu4\"> </div></td><td class=\"time svelte-13s7gu4\"><!></td><td class=\"time postponed-time svelte-13s7gu4\"><!></td></tr>"), o1 = /* @__PURE__ */ r("<form class=\"postpone-form svelte-13s7gu4\" novalidate=\"\"><div class=\"dialog-body svelte-13s7gu4\"><div class=\"duration-section svelte-13s7gu4\"><div class=\"presets svelte-13s7gu4\" role=\"group\" aria-label=\"期間のプリセット\"></div> <div class=\"duration-inputs svelte-13s7gu4\"><label for=\"postpone-amount\" class=\"svelte-13s7gu4\">延長期間</label> <div class=\"duration-row svelte-13s7gu4\"><input id=\"postpone-amount\" name=\"amount\" type=\"number\" min=\"1\" step=\"1\" required=\"\" aria-describedby=\"postpone-hint\" class=\"svelte-13s7gu4\"/> <label for=\"postpone-unit\" class=\"visually-hidden svelte-13s7gu4\">単位</label> <select id=\"postpone-unit\" name=\"unit\" class=\"svelte-13s7gu4\"><option class=\"svelte-13s7gu4\">時間</option><option class=\"svelte-13s7gu4\">日</option><option class=\"svelte-13s7gu4\">週</option></select></div> <span id=\"postpone-hint\" class=\"hint svelte-13s7gu4\">各エントリの現在の公開予定日時から指定した期間を加算します（URL・日付は維持されます）。</span></div></div> <!> <div class=\"selection-summary svelte-13s7gu4\">対象エントリ: <strong class=\"svelte-13s7gu4\"> </strong> </div> <div class=\"scheduled-table-wrapper svelte-13s7gu4\"><table class=\"scheduled-table svelte-13s7gu4\"><thead class=\"svelte-13s7gu4\"><tr class=\"svelte-13s7gu4\"><th class=\"col-check svelte-13s7gu4\"><input type=\"checkbox\" aria-label=\"すべて選択\" class=\"svelte-13s7gu4\"/></th><th class=\"svelte-13s7gu4\">ID</th><th class=\"svelte-13s7gu4\">タイトル / パス</th><th class=\"svelte-13s7gu4\">現在の公開予定</th><th class=\"svelte-13s7gu4\">延長後の公開予定</th></tr></thead><tbody class=\"svelte-13s7gu4\"></tbody></table></div></div> <div class=\"dialog-footer svelte-13s7gu4\"><button type=\"button\" class=\"cancel-btn svelte-13s7gu4\">キャンセル</button> <button type=\"submit\" class=\"submit-btn svelte-13s7gu4\"> </button></div></form>"), s1 = /* @__PURE__ */ r("<div class=\"entry-list svelte-13s7gu4\"><div class=\"header svelte-13s7gu4\"><h2 class=\"svelte-13s7gu4\">エントリ一覧</h2> <search class=\"search-controls svelte-13s7gu4\"><form class=\"search-box svelte-13s7gu4\"><label for=\"entry-search\" class=\"visually-hidden svelte-13s7gu4\">エントリ検索</label> <input id=\"entry-search\" type=\"search\" name=\"q\" placeholder=\"検索...\" class=\"svelte-13s7gu4\"/> <button type=\"submit\" class=\"svelte-13s7gu4\">検索</button></form></search> <div class=\"pagination svelte-13s7gu4\"><button type=\"button\" class=\"svelte-13s7gu4\">新しい方へ</button> <button type=\"button\" class=\"svelte-13s7gu4\">古い方へ</button></div></div> <div class=\"filter-bar svelte-13s7gu4\"><div class=\"status-filter svelte-13s7gu4\" role=\"group\" aria-label=\"ステータス絞り込み\"></div> <div class=\"bulk-actions svelte-13s7gu4\"><button type=\"button\" class=\"postpone-open-btn svelte-13s7gu4\">遅延公開を一括延長...</button></div></div> <!> <div><!></div></div> <dialog><div class=\"dialog-header svelte-13s7gu4\"><h3 id=\"postpone-dialog-title\" class=\"svelte-13s7gu4\">公開を遅延エントリの一括延長</h3> <button type=\"button\" class=\"dialog-close-btn svelte-13s7gu4\" aria-label=\"閉じる\">✕</button></div> <!></dialog>", 1);
function c1(e, t) {
	nn(t, !0);
	let n = (e, t = b, n) => {
		let r = /* @__PURE__ */ fn(() => x(n?.(), !0));
		var i = f_(), a = V(i, !0);
		U((e) => {
			Q(i, "datetime", t()), X(a, e);
		}, [() => {
			var e;
			return q(r) && t() && (e = t()) ? (0, i_.default)("%Y-%m-%d %H:%M", new Date(e)) : "-";
		}]), Y(e, i);
	}, r = [
		{
			value: "",
			label: "すべて"
		},
		{
			value: o_,
			label: "公開"
		},
		{
			value: s_,
			label: "下書き"
		},
		{
			value: c_,
			label: "公開を遅延"
		},
		{
			value: l_,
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
	}, o = /* @__PURE__ */ L(z([])), c = /* @__PURE__ */ L(!1), l = /* @__PURE__ */ L(""), u = /* @__PURE__ */ L(""), d = /* @__PURE__ */ L(z([])), f = /* @__PURE__ */ L(""), p = /* @__PURE__ */ L(null), m = /* @__PURE__ */ L(null), h = /* @__PURE__ */ L(z([])), g = /* @__PURE__ */ L(z([])), _ = /* @__PURE__ */ L(!1), v = /* @__PURE__ */ L(""), y = /* @__PURE__ */ L(7), S = /* @__PURE__ */ L("days"), C = /* @__PURE__ */ L(""), w = /* @__PURE__ */ L(!1), T = /* @__PURE__ */ L(!1), E = !1, ee = /* @__PURE__ */ dn(() => a[q(S)]), te = /* @__PURE__ */ dn(() => q(h).length > 0 && q(g).length === q(h).length), ne = /* @__PURE__ */ dn(() => q(g).length > 0 && q(g).length < q(h).length);
	async function D() {
		try {
			let e = q(d)[q(d).length - 1], t = { limit: 50 };
			q(l) && (t.q = q(l)), q(u) && (t.status = q(u)), e && (t.cursor_id = e);
			let n = await $.get("/admin/api/entries", t);
			R(o, z(n.entries || [])), R(c, z(n.has_more || !1));
		} catch (e) {
			console.error(e);
		}
	}
	r_(D);
	async function re() {
		R(_, !0), R(v, ""), R(C, ""), R(w, !1);
		try {
			let e = await $.get("/admin/api/entries/scheduled");
			R(h, z(e.entries || [])), R(g, z(q(h).map((e) => e.id)));
		} catch (e) {
			console.error(e), R(h, z([])), R(g, z([])), R(v, "公開を遅延エントリの取得に失敗しました。");
		} finally {
			R(_, !1);
		}
	}
	function ie() {
		q(T) || q(p).close();
	}
	function ae() {
		q(p) && (q(p).returnValue = "");
	}
	function oe(e) {
		q(T) && e.preventDefault();
	}
	function se(e, t) {
		let n = t.getBoundingClientRect();
		return e.clientX < n.left || e.clientX > n.right || e.clientY < n.top || e.clientY > n.bottom;
	}
	function ce(e) {
		typeof HTMLDialogElement < "u" && "closedBy" in HTMLDialogElement.prototype || (E = se(e, q(p)));
	}
	function le(e) {
		typeof HTMLDialogElement < "u" && "closedBy" in HTMLDialogElement.prototype || (E && se(e, q(p)) && ie(), E = !1);
	}
	function ue() {
		R(C, ""), R(w, !1);
	}
	function de() {
		q(te) ? R(g, z([])) : R(g, z(q(h).map((e) => e.id))), R(C, "");
	}
	async function fe(e) {
		if (e.preventDefault(), q(T)) return;
		let t = Number(q(y));
		if (!Number.isInteger(t) || t <= 0 || t > q(ee)) R(w, !0), R(C, `延長期間は 1 以上 ${q(ee)} 以下の整数で入力してください。`), q(m)?.focus();
		else if (q(g).length === 0) R(C, "延長するエントリを1件以上選択してください。");
		else {
			R(T, !0), R(C, ""), R(w, !1);
			try {
				let e = {
					entry_ids: q(g),
					amount: t,
					unit: q(S)
				}, n = await $.post("/admin/api/entries/scheduled/postpone", e);
				q(p).close(), R(f, `${n.updated_count}件の公開予定日時を延長しました。`), await D();
			} catch (e) {
				console.error(e), R(C, z(e instanceof Error ? e.message : "公開予定日時の延長に失敗しました。"));
			} finally {
				R(T, !1);
			}
		}
	}
	var pe = s1(), me = ha(pe), he = B(me), ge = H(B(he), 2), O = B(ge), _e = H(B(O), 2);
	eg(_e), at(2), j(O), j(ge);
	var k = H(ge, 2), et = B(k), tt = H(et, 2);
	j(k), j(he);
	var nt = H(he, 2), A = B(nt);
	um(A, 21, () => r, rm, (e, t) => {
		var n = p_(), r = V(n, !0);
		U(() => {
			_m(n, 1, gp(["filter-chip", { active: q(u) === q(t).value }]), "svelte-13s7gu4"), Q(n, "aria-pressed", q(u) === q(t).value), X(r, q(t).label);
		}), J("click", n, () => function(e) {
			R(u, z(e)), R(d, z([])), D();
		}(q(t).value)), Y(e, n);
	}), j(A);
	var rt = V(H(A, 2));
	j(nt);
	var it = H(nt, 2), ot = (e) => {
		var t = m_(), n = B(t), r = V(n, !0), i = H(n, 2);
		j(t), U(() => X(r, q(f))), J("click", i, () => R(f, "")), Y(e, t);
	};
	Z(it, (e) => {
		q(f) && e(ot);
	});
	var st = H(it, 2), ct = B(st), lt = (e) => {
		Y(e, h_());
	}, ut = (e) => {
		var r = e1(), i = ha(r), a = H(B(i));
		um(a, 21, () => q(o), rm, (e, r) => {
			var i = g_(), a = B(i), o = V(a, !0), s = H(a), c = V(s, !0), l = H(s);
			u_(B(l), () => q(r)), j(l);
			var u = H(l), d = B(u), f = V(d, !0), p = H(d, 2), m = B(p), h = V(m);
			j(p), j(u);
			var g = H(u), _ = V(g, !0), v = H(g), y = B(v);
			n(y, () => q(r).created_at), j(v);
			var b = H(v), x = B(b);
			n(x, () => q(r).modified_at), j(b);
			var S = H(b), C = B(S);
			n(C, () => q(r).publish_at?.Time, () => q(r).publish_at?.Valid), j(S);
			var w = V(H(S));
			j(i), U(() => {
				X(o, q(r).id), X(c, q(r).date), X(f, q(r).title), Q(m, "href", `/${q(r).path ?? ""}`), X(h, `/${q(r).path ?? ""}`), X(_, q(r).format);
			}), J("click", w, () => t.onEdit(q(r).id)), Y(e, i);
		}), j(a), j(i);
		var s = H(i, 2), c = (e) => {
			Y(e, __());
		};
		Z(s, (e) => {
			$.loading && e(c);
		}), Y(e, r);
	};
	Z(ct, (e) => {
		$.loading && q(o).length === 0 ? e(lt) : e(ut, -1);
	}), j(st), j(me);
	var dt = H(me, 2);
	ag(dt, () => ({
		class: "postpone-dialog",
		"aria-labelledby": "postpone-dialog-title",
		closedby: q(T) ? "none" : "any",
		onpointerdown: ce,
		onpointerup: le,
		oncancel: oe,
		onclose: ae
	}), void 0, void 0, void 0, "svelte-13s7gu4");
	var ft = B(dt), pt = H(B(ft), 2);
	j(ft);
	var mt = H(ft, 2), ht = (e) => {
		Y(e, t1());
	}, gt = (e) => {
		var t = n1(), n = B(t), r = V(n, !0), i = H(n, 2), a = B(i), o = H(a, 2);
		j(i), j(t), U(() => X(r, q(v))), J("click", a, ie), J("click", o, re), Y(e, t);
	}, M = (e) => {
		var t = r1(), n = V(H(B(t), 2));
		j(t), J("click", n, ie), Y(e, t);
	}, _t = (e) => {
		var t = o1(), r = B(t), o = B(r), c = B(o);
		um(c, 21, () => i, rm, (e, t) => {
			var n = p_(), r = V(n, !0);
			U((e) => {
				_m(n, 1, e, "svelte-13s7gu4"), X(r, q(t).label);
			}, [() => gp(["preset-btn", { active: Number(q(y)) === q(t).amount && q(S) === q(t).unit }])]), J("click", n, () => function(e, t) {
				R(y, z(e)), R(S, z(t)), ue();
			}(q(t).amount, q(t).unit)), Y(e, n);
		}), j(c);
		var l = H(c, 2), u = H(B(l), 2), d = B(u);
		eg(d), gg(d, (e) => R(m, e), () => q(m));
		var f = H(d, 4), p = B(f);
		p.value = p.__value = "hours";
		var _ = H(p);
		_.value = _.__value = "days";
		var v = H(_);
		v.value = v.__value = "weeks", j(f), oh(f), j(u), at(2), j(l), j(o);
		var b = H(o, 2), x = (e) => {
			var t = i1(), n = V(t, !0);
			U(() => X(n, q(C))), Y(e, t);
		};
		Z(b, (e) => {
			q(C) && e(x);
		});
		var E = H(b, 2), D = H(B(E)), re = V(D, !0), ae = H(D);
		j(E);
		var oe = H(E, 2), se = B(oe), ce = B(se), le = B(ce), pe = B(le), me = B(pe);
		eg(me), j(pe), at(4), j(le), j(ce);
		var he = H(ce);
		um(he, 21, () => q(h), (e) => e.id, (e, t) => {
			let r = /* @__PURE__ */ dn(() => q(g).includes(q(t).id)), i = /* @__PURE__ */ dn(() => function(e, t) {
				if (!t || !e) return "";
				let n = function(e, t) {
					let n = typeof e == "number" ? e : Number(e);
					return !Number.isInteger(n) || n <= 0 || n > a[t] ? null : n * (t === "hours" ? 36e5 : t === "days" ? 864e5 : 6048e5);
				}(q(y), q(S));
				if (n === null) return "";
				let r = new Date(e);
				return Number.isNaN(r.getTime()) ? "" : new Date(r.getTime() + n).toISOString();
			}(q(t).publish_at?.Time, q(t).publish_at?.Valid));
			var o = a1(), s = B(o), c = B(s);
			eg(c), j(s);
			var l = H(s), u = V(l, !0), d = H(l), f = B(d), p = V(f, !0), m = V(H(f, 2));
			j(d);
			var h = H(d), _ = B(h);
			n(_, () => q(t).publish_at?.Time, () => q(t).publish_at?.Valid), j(h);
			var v = H(h), b = B(v), x = (e) => {
				n(e, () => q(i), () => !0);
			}, w = (e) => {
				Y(e, lp("-"));
			};
			Z(b, (e) => {
				q(r) && q(i) ? e(x) : e(w, -1);
			}), j(v), j(o), U(() => {
				_m(o, 1, gp({ unselected: !q(r) }), "svelte-13s7gu4"), Q(c, "aria-label", `エントリ ${q(t).id ?? ""} を選択`), ng(c, q(r)), X(u, q(t).id), X(p, q(t).title || "(無題)"), X(m, `/${q(t).path ?? ""}`);
			}), J("change", c, () => function(e) {
				q(g).includes(e) ? R(g, z(q(g).filter((t) => t !== e))) : R(g, z([...q(g), e])), R(C, "");
			}(q(t).id)), Y(e, o);
		}), j(he), j(se), j(oe), j(r);
		var ge = H(r, 2), O = B(ge), _e = H(O, 2), k = V(_e, !0);
		j(ge), j(t), U(() => {
			Q(d, "max", q(ee)), Q(d, "aria-invalid", q(w) ? "true" : void 0), X(re, q(g).length), X(ae, ` / ${q(h).length ?? ""} 件`), ng(me, q(te)), tg(me, "indeterminate", q(ne)), tg(O, "disabled", q(T)), tg(_e, "disabled", q(T)), X(k, q(T) ? "延長中..." : `${q(g).length}件の公開予定を延長する`);
		}), tp("submit", t, fe), J("input", d, ue), lg(d, () => q(y), (e) => R(y, e)), J("change", f, ue), sh(f, () => q(S), (e) => R(S, f.multiple ? function(e, t) {
			if (s(e) && t.some((e) => typeof e == "object" && !!e)) {
				var n = /* @__PURE__ */ new Map();
				for (var r of e) {
					var i = oa(r);
					i !== r && n.set(i, r);
				}
				for (var a = 0; a < t.length; a++) t[a] = n.get(t[a]) ?? t[a];
			}
			return z(t);
		}(q(S), e) : e)), J("change", me, de), J("click", O, ie), Y(e, t);
	};
	Z(mt, (e) => {
		q(_) ? e(ht) : q(v) ? e(gt, 1) : q(h).length === 0 ? e(M, 2) : e(_t, -1);
	}), j(dt), gg(dt, (e) => R(p, e), () => q(p)), U(() => {
		tg(et, "disabled", q(d).length === 0 || $.loading), tg(tt, "disabled", !q(c) || $.loading), _m(st, 1, gp(["table-container", { "is-loading": $.loading }]), "svelte-13s7gu4"), tg(pt, "disabled", q(T));
	}), tp("submit", O, function(e) {
		e && e.preventDefault(), R(d, z([])), D();
	}), lg(_e, () => q(l), (e) => R(l, e)), J("click", et, function() {
		q(d).length > 0 && (q(d).pop(), D());
	}), J("click", tt, function() {
		if (q(c) && q(o).length > 0) {
			let e = q(o)[q(o).length - 1];
			q(d).push(e.id), D();
		}
	}), J("click", rt, function() {
		R(C, ""), R(w, !1), q(p).showModal(), re();
	}), J("click", pt, ie), Y(e, pe), rn();
}
el([
	"click",
	"input",
	"change"
]);
// src/lib/draft.svelte.ts
var l1 = class {
	#e;
	get exists() {
		return q(this.#e);
	}
	set exists(e) {
		R(this.#e, z(e));
	}
	#t;
	get data() {
		return q(this.#t);
	}
	set data(e) {
		R(this.#t, z(e));
	}
	constructor(e = typeof localStorage < "u" ? localStorage : null) {
		this.storage = e, this.timer = null, this.#e = /* @__PURE__ */ L(!1), this.#t = /* @__PURE__ */ L(null);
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
}, 
// src/components/AppEditor.svelte
u1 = /* @__PURE__ */ r("<div class=\"loading-spinner-container svelte-7nstam\"><div class=\"loading-spinner svelte-7nstam\"></div></div>"), d1 = /* @__PURE__ */ r("<option class=\"svelte-7nstam\"> </option>"), f1 = /* @__PURE__ */ r("<div class=\"progress-bar svelte-7nstam\" style=\"width: 100%\"></div>"), p1 = /* @__PURE__ */ r("<input type=\"datetime-local\" class=\"datetime-input svelte-7nstam\"/>"), m1 = /* @__PURE__ */ r("<button id=\"restore\" type=\"button\" class=\"submit-button restore-button svelte-7nstam\">復元...</button>"), h1 = /* @__PURE__ */ r("<div role=\"option\" tabindex=\"-1\"> </div>"), g1 = /* @__PURE__ */ r("<div class=\"preview-overlay svelte-7nstam\"><div class=\"preview-progress-container svelte-7nstam\"><div class=\"preview-progress-bar svelte-7nstam\"></div> <div class=\"preview-progress-text svelte-7nstam\">読み込み中...</div></div></div>"), _1 = /* @__PURE__ */ r("<span class=\"tag svelte-7nstam\"> </span>"), e0 = /* @__PURE__ */ r("<div role=\"button\" tabindex=\"-1\"><div class=\"result-title svelte-7nstam\"><!> <!> <button type=\"button\" class=\"open-result-button svelte-7nstam\" title=\"別タブで開く\">↗️</button></div> <div class=\"result-summary svelte-7nstam\"></div> <div class=\"result-meta svelte-7nstam\"><span class=\"result-date svelte-7nstam\"> </span> <span class=\"result-path svelte-7nstam\"> </span></div></div>"), t0 = /* @__PURE__ */ r("<div class=\"no-results svelte-7nstam\">結果が見つかりません</div>"), n0 = /* @__PURE__ */ r("<div class=\"container svelte-7nstam\"><div class=\"main svelte-7nstam\"><input id=\"title\" type=\"text\" placeholder=\"タイトル\" class=\"svelte-7nstam\"/> <div class=\"toolbar svelte-7nstam\"><button type=\"button\" class=\"svelte-7nstam\">🏷️ タグ</button> <button type=\"button\" class=\"svelte-7nstam\">🔗 リンク</button> <button type=\"button\" class=\"svelte-7nstam\"> </button> <span class=\"char-count svelte-7nstam\"> </span> <select class=\"format-select svelte-7nstam\"></select></div> <div class=\"body-container svelte-7nstam\"><textarea id=\"body\" placeholder=\"本文\" required=\"\" class=\"svelte-7nstam\"></textarea></div></div> <div class=\"global-actions svelte-7nstam\"><!> <div class=\"buttons footer-container svelte-7nstam\"><div class=\"status-selector svelte-7nstam\"><label class=\"status-option svelte-7nstam\" title=\"非公開のまま保存します\"><input type=\"radio\" class=\"svelte-7nstam\"/> <div class=\"status-content svelte-7nstam\"><span class=\"label-text svelte-7nstam\">下書き</span></div></label> <label class=\"status-option svelte-7nstam\" title=\"今すぐ公開し、URLを確定させます\"><input type=\"radio\" class=\"svelte-7nstam\"/> <div class=\"status-content svelte-7nstam\"><span class=\"label-text svelte-7nstam\">公開</span></div></label> <label class=\"status-option svelte-7nstam\" title=\"指定した日時に公開します。URLは今すぐ確定します。\"><input type=\"radio\" class=\"svelte-7nstam\"/> <div class=\"status-content svelte-7nstam\"><span class=\"label-text svelte-7nstam\">公開を遅延</span> <span class=\"description svelte-7nstam\">URL確定</span></div></label> <label class=\"status-option svelte-7nstam\" title=\"指定した日付を投稿日として予約します。公開されるまでURLは確定しません。\"><input type=\"radio\" class=\"svelte-7nstam\"/> <div class=\"status-content svelte-7nstam\"><span class=\"label-text svelte-7nstam\">予約投稿</span> <span class=\"description svelte-7nstam\">URL未定</span></div></label></div> <div class=\"action-row-container svelte-7nstam\"><div class=\"footer-left svelte-7nstam\"><button type=\"button\" class=\"submit-button svelte-7nstam\"><!></button> <!></div> <div class=\"footer-right svelte-7nstam\"><!> <button type=\"button\" class=\"submit-button preview-button svelte-7nstam\">プレビュー</button></div></div></div></div></div> <dialog id=\"tagDialog\" class=\"svelte-7nstam\"><h3 class=\"svelte-7nstam\">タグを選択</h3> <div class=\"tag-list svelte-7nstam\" role=\"listbox\" aria-label=\"タグを選択\" tabindex=\"0\"></div> <button type=\"button\" style=\"margin-top: 16px;\" class=\"svelte-7nstam\">キャンセル</button></dialog> <dialog id=\"restoreDialog\" class=\"svelte-7nstam\"><h3 class=\"svelte-7nstam\">自動バックアップの復元</h3> <p class=\"svelte-7nstam\"><!> に保存されたバックアップを復元しますか?</p> <div style=\"display: flex; gap: 8px; justify-content: flex-end;\" class=\"svelte-7nstam\"><button type=\"button\" class=\"svelte-7nstam\">キャンセル</button> <button type=\"button\" class=\"submit-button svelte-7nstam\">復元</button></div></dialog> <dialog id=\"previewDialog\" class=\"svelte-7nstam\"><div class=\"preview-header svelte-7nstam\"><h3 class=\"svelte-7nstam\">プレビュー</h3> <button type=\"button\" class=\"close-button svelte-7nstam\">閉じる</button></div> <div class=\"preview-body svelte-7nstam\"><!> <iframe name=\"preview-iframe\" title=\"Preview\" class=\"svelte-7nstam\"></iframe></div></dialog> <dialog id=\"searchDialog\" class=\"search-dialog svelte-7nstam\"><div class=\"search-header svelte-7nstam\"><h3 class=\"svelte-7nstam\">過去日記を検索</h3> <button type=\"button\" class=\"close-button svelte-7nstam\">閉じる</button></div> <div class=\"search-body svelte-7nstam\"><input type=\"search\" placeholder=\"キーワードを入力...\" class=\"search-input svelte-7nstam\"/> <div class=\"search-results svelte-7nstam\"></div></div> <div class=\"dialog-footer svelte-7nstam\"><button type=\"button\" class=\"svelte-7nstam\">キャンセル</button></div></dialog>", 1);
function r0(e, t) {
	nn(t, !0);
	let n = [], r = n_(t, "id", 3, null), i = new l1(), a = /* @__PURE__ */ L(z({
		id: void 0,
		title: "",
		body: "",
		status: ""
	})), o = z({
		id: null,
		title: "",
		body: "",
		format: "Hatena",
		status: o_,
		publishAt: ""
	}), s = /* @__PURE__ */ L(!1), c = /* @__PURE__ */ L(""), l = /* @__PURE__ */ L(!1), u = /* @__PURE__ */ L(!0), d = /* @__PURE__ */ L(!1), f = /* @__PURE__ */ L(null), p = /* @__PURE__ */ L(null), m = /* @__PURE__ */ L(null), h = /* @__PURE__ */ L(null), g = /* @__PURE__ */ L(null), _ = /* @__PURE__ */ L(null), v = /* @__PURE__ */ L(null), y = [
		"tech",
		"photo",
		"redeveloped",
		"stablediffusion",
		"photoshopped"
	], b = /* @__PURE__ */ L(0), x = /* @__PURE__ */ L(""), S = /* @__PURE__ */ L(z([])), C = /* @__PURE__ */ L(0), w = /* @__PURE__ */ L(null), T = z([]);
	async function E(e) {
		try {
			R(u, !0);
			let t = await $.get(`/admin/api/entry/${e}`);
			R(a, z(t)), o.id = t.id, o.title = t.title ?? "", o.body = t.body ?? "", o.format = t.format || "Hatena", o.status = t.status, t.publish_at?.Valid ? o.publishAt = (0, i_.default)("%Y-%m-%dT%H:%M", new Date(t.publish_at.Time)) : o.publishAt = (0, i_.default)("%Y-%m-%dT%H:%M", new Date(Date.now() + 2592e6)), i.check(q(a).id ?? null, {
				title: o.title,
				body: o.body
			});
		} catch (e) {
			console.error(e), alert("エントリの取得に失敗しました");
		} finally {
			R(u, !1);
		}
	}
	r_(() => {
		r() ? E(r()) : (R(a, z({
			id: void 0,
			title: "",
			body: "",
			status: o_
		})), o.id = null, o.title = "", o.body = "", o.format = "Hatena", o.status = o_, o.publishAt = (0, i_.default)("%Y-%m-%dT%H:%M", new Date(Date.now() + 2592e6)), i.check(null, {
			title: o.title,
			body: o.body
		}), R(u, !1));
	}), fs(() => {
		(q(a).title !== o.title || q(a).body !== o.body) && i.saveDebounced(q(a).id ?? null, {
			title: o.title,
			body: o.body
		});
	});
	async function ee() {
		R(s, !0), R(c, "リクエスト中");
		let e = new FormData();
		if (e.set("id", o.id ? String(o.id) : ""), e.set("title", o.title), e.set("body", o.body), e.set("format", o.format), o.status === c_ || o.status === l_) {
			let t = new Date(o.publishAt);
			e.set("publish_at", t.toISOString());
		}
		e.set("status", o.status);
		try {
			let t = (await $.post("/admin/api/edit", e)).session_id;
			if (!t) throw Error("保存に失敗しました");
			te(t);
		} catch (e) {
			R(s, !1), alert(e instanceof Error ? e.message : "エラーが発生しました");
		}
	}
	function te(e) {
		let n = new EventSource(`/admin/api/edit/progress?sid=${e}`);
		n.onmessage = (e) => {
			let r = JSON.parse(e.data);
			switch (r.type) {
				case "progress":
					R(c, z(ne(r.message)));
					break;
				case "done":
					i.clear(q(a).id ?? null), R(c, "完了"), R(s, !1), n.close(), t.onSave(r.location);
					break;
				case "error": R(c, "エラー: " + r.message), R(s, !1), n.close(), alert("保存に失敗しました: " + r.message);
			}
		}, n.onerror = () => {
			R(s, !1), n.close(), alert("通信エラーが発生しました");
		};
	}
	function ne(e) {
		return {
			saving: "保存中",
			"update-similar-entries": "関連エントリを構築中",
			"posting-new-job": "ジョブを投入中",
			done: "完了"
		}[e] || e;
	}
	function D() {
		R(b, 0), q(m).showModal(), setTimeout(() => q(v)?.focus(), 0);
	}
	function re(e) {
		e.key === "ArrowDown" ? (e.preventDefault(), R(b, (q(b) + 1) % y.length)) : e.key === "ArrowUp" ? (e.preventDefault(), R(b, (q(b) - 1 + y.length) % y.length)) : e.key === "Enter" || e.key === " " ? (e.preventDefault(), ie(y[q(b)])) : e.key === "Escape" && q(m).close();
	}
	function ie(e) {
		let t = `[${e}]`;
		o.title.includes(t) ? o.title = o.title.replace(t, "") : o.title = t + o.title, q(m).close(), q(f).focus();
	}
	function ae() {
		R(x, ""), R(S, z([])), R(C, 0), q(_).showModal(), setTimeout(() => q(w)?.focus(), 0);
	}
	async function oe(e) {
		if (!(e instanceof KeyboardEvent && e.key === "Enter")) {
			if (q(x).length < 2) R(S, z([]));
			else try {
				let e = await $.get("/api/search", { q: q(x) });
				R(S, z(e.results || [])), R(C, 0);
			} catch (e) {
				console.error(e);
			}
		}
	}
	function se(e) {
		e.key === "ArrowDown" || e.ctrlKey && e.key === "n" ? (e.preventDefault(), R(C, (q(C) + 1) % q(S).length), T[q(C)]?.scrollIntoView({ block: "nearest" })) : e.key === "ArrowUp" || e.ctrlKey && e.key === "p" ? (e.preventDefault(), R(C, (q(C) - 1 + q(S).length) % q(S).length), T[q(C)]?.scrollIntoView({ block: "nearest" })) : e.key === "Enter" ? (e.preventDefault(), q(S)[q(C)] && (e.shiftKey || e.metaKey || e.ctrlKey ? ce(q(S)[q(C)]) : le(q(S)[q(C)]))) : e.key === "Escape" && q(_).close();
	}
	function ce(e) {
		let t = e.path.startsWith("http") ? e.path : `${location.origin}/${e.path}`;
		window.open(t, "_blank");
	}
	function le(e) {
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
		fe(n), q(_).close(), q(p).focus();
	}
	function ue() {
		i.data && (o.title = i.data.title, o.body = i.data.body, i.clear(q(a).id ?? null), q(h).close());
	}
	async function de() {
		let e = document.createElement("input");
		e.type = "file", e.oninput = async () => {
			if (!e.files?.[0]) return;
			let t = new FormData();
			t.append("file", e.files[0]), R(l, !0);
			try {
				let e = await $.post("/admin/api/upload/image", t), n = "";
				n = e.uploaded.toLowerCase().endsWith(".webm") ? `<video src="${e.uploaded}" autoplay loop muted playsinline style="max-width: 100%; height: auto;"></video>
` : `<span itemscope itemtype="http://schema.org/Photograph"><a href="${e.uploaded}" class="picasa" itemprop="url"><img src="${e.uploaded}" alt="photo" itemprop="image"/></a></span>
`, fe(n, !0);
			} catch {
				alert("アップロードに失敗しました");
			} finally {
				R(l, !1);
			}
		}, e.click();
	}
	function fe(e, t = !1) {
		let n = q(p).selectionStart, r = q(p).selectionEnd, i = q(p).value;
		o.body = i.substring(0, n) + e + i.substring(r), nf().then(() => {
			typeof t == "boolean" && t ? (q(p).selectionStart = n, q(p).selectionEnd = n + e.length) : typeof t == "number" ? q(p).selectionStart = q(p).selectionEnd = n + t : q(p).selectionStart = q(p).selectionEnd = n + e.length, q(p).focus();
		});
	}
	function pe(e) {
		let t = (e.altKey ? "Alt-" : "") + (e.ctrlKey ? "Control-" : "") + (e.metaKey ? "Meta-" : "") + (e.shiftKey ? "Shift-" : "") + e.key;
		t === "Control-t" ? (fe("\\(  \\)", 3), e.preventDefault(), e.stopPropagation()) : (t === "Control-l" || t === "Meta-l") && (ae(), e.preventDefault(), e.stopPropagation());
	}
	function me() {
		q(g).showModal();
		let e = document.getElementsByName("preview-iframe")[0];
		e && (e.src = "about:blank"), setTimeout(() => {
			R(d, !0);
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
	function he() {
		R(d, !1), q(g).close();
	}
	function ge(e) {
		let t = document.createElement("p");
		return t.textContent = e, t.innerHTML;
	}
	function O(e, t) {
		if (!t) return ge(e);
		let n = ge(e), r = t.split(/\s+/).filter((e) => e.length >= 2);
		if (r.length === 0) return n;
		let i = r.map((e) => e.replace(/[.*+?^${}()|[\\]/g, "\\$&")).join("|"), a = RegExp(`(${i})`, "gi");
		return n.replace(a, "<mark>$1</mark>");
	}
	var _e = up(), et = ha(_e), tt = (e) => {
		Y(e, u1());
	}, nt = (e) => {
		var t = n0(), a = ha(t), u = B(a), E = B(u);
		eg(E), gg(E, (e) => R(f, e), () => q(f));
		var te = H(E, 2), ne = B(te), fe = H(ne, 2), ge = H(fe, 2), _e = V(ge, !0), et = H(ge, 2), tt = V(et), nt = H(et, 2);
		um(nt, 20, () => [
			"Hatena",
			"Markdown",
			"HTML",
			"tDiary"
		], rm, (e, t) => {
			var n = d1(), r = V(n, !0), i = {};
			U(() => {
				X(r, t), i !== (i = t) && (n.value = (n.__value = i) ?? "");
			}), Y(e, n);
		}), j(nt), oh(nt), j(te);
		var A = H(te, 2), rt = B(A);
		(function(e) {
			k && /* @__PURE__ */ pa(e) !== null && ga(e);
		})(rt), gg(rt, (e) => R(p, e), () => q(p)), j(A), j(u);
		var it = H(u, 2), ot = B(it), st = (e) => {
			Y(e, f1());
		};
		Z(ot, (e) => {
			q(s) && e(st);
		});
		var ct = H(ot, 2), lt = B(ct), ut = B(lt), dt = B(ut);
		eg(dt);
		var ft;
		at(2), j(ut);
		var pt = H(ut, 2), mt = B(pt);
		eg(mt);
		var ht;
		at(2), j(pt);
		var gt = H(pt, 2), M = B(gt);
		eg(M);
		var _t;
		at(2), j(gt);
		var en = H(gt, 2), tn = B(en);
		eg(tn);
		var nn;
		at(2), j(en), j(lt);
		var rn = H(lt, 2), an = B(rn), on = B(an), sn = B(on), cn = (e) => {
			var t = lp();
			U(() => X(t, q(c) || "リクエスト中")), Y(e, t);
		}, ln = (e) => {
			Y(e, lp("下書き保存"));
		}, un = (e) => {
			var t = lp();
			U(() => X(t, r() ? "更新する" : "公開する")), Y(e, t);
		}, dn = (e) => {
			Y(e, lp("予約する"));
		};
		Z(sn, (e) => {
			q(s) ? e(cn) : o.status === s_ ? e(ln, 1) : o.status === o_ ? e(un, 2) : e(dn, -1);
		}), j(on);
		var fn = H(on, 2), pn = (e) => {
			var t = p1();
			eg(t), lg(t, () => o.publishAt, (e) => o.publishAt = e), Y(e, t);
		};
		Z(fn, (e) => {
			(o.status === c_ || o.status === l_) && e(pn);
		}), j(an);
		var mn = H(an, 2), hn = B(mn), gn = (e) => {
			var t = m1();
			J("click", t, () => q(h).showModal()), Y(e, t);
		};
		Z(hn, (e) => {
			i.exists && e(gn);
		});
		var _n = H(hn, 2);
		j(mn), j(rn), j(ct), j(it), j(a);
		var er = H(a, 2), tr = H(B(er), 2);
		um(tr, 21, () => y, rm, (e, t, n) => {
			var r = h1(), i = V(r, !0);
			U(() => {
				_m(r, 1, gp(["tag-item", { selected: q(b) === n }]), "svelte-7nstam"), Q(r, "aria-selected", q(b) === n), X(i, q(t));
			}), J("click", r, () => ie(q(t))), tp("mouseenter", r, () => R(b, z(n))), J("keydown", r, (e) => e.key === "Enter" && ie(q(t))), Y(e, r);
		}), j(tr), gg(tr, (e) => R(v, e), () => q(v));
		var N = H(tr, 2);
		j(er), gg(er, (e) => R(m, e), () => q(m));
		var nr = H(er, 2), P = H(B(nr), 2), rr = B(P), ir = (e) => {
			var t = lp();
			U((e) => X(t, e), [() => (0, i_.default)("%Y年%m月%d日%H時", new Date(i.data.time))]), Y(e, t);
		};
		Z(rr, (e) => {
			i.data?.time && e(ir);
		}), at(), j(P);
		var ar = H(P, 2), F = B(ar), or = H(F, 2);
		j(ar), j(nr), gg(nr, (e) => R(h, e), () => q(h));
		var sr = H(nr, 2), I = B(sr), cr = H(B(I), 2);
		j(I);
		var lr = H(I, 2), ur = B(lr), dr = (e) => {
			Y(e, g1());
		};
		Z(ur, (e) => {
			q(d) && e(dr);
		});
		var fr = H(ur, 2);
		j(lr), j(sr), gg(sr, (e) => R(g, e), () => q(g));
		var pr = H(sr, 2), mr = B(pr), hr = H(B(mr), 2);
		j(mr);
		var gr = H(mr, 2), _r = B(gr);
		eg(_r), gg(_r, (e) => R(w, e), () => q(w));
		var ei = H(_r, 2);
		um(ei, 21, () => q(S), rm, (e, t, n) => {
			var r = e0(), i = B(r), a = B(i);
			hm(a, () => O(q(t).title, q(x)));
			var o = H(a, 2);
			um(o, 17, () => q(t).tags, rm, (e, t) => {
				var n = _1(), r = V(n, !0);
				U(() => X(r, q(t))), Y(e, n);
			});
			var s = H(o, 2);
			j(i);
			var c = H(i, 2);
			hm(c, () => O(function(e) {
				let t = new DOMParser().parseFromString(e, "text/html");
				t.querySelectorAll("script, style, noscript, iframe").forEach((e) => e.remove());
				let n = t.body.textContent || "";
				return n.replace(/\s+/g, " ").trim().substring(0, 200) + (n.length > 200 ? "..." : "");
			}(q(t).formatted_body), q(x)), !0), j(c);
			var l = H(c, 2), u = B(l), d = V(u, !0), f = V(H(u, 2), !0);
			j(l), j(r), gg(r, (e, t) => T[t] = e, (e) => T?.[e], () => [n]), U(() => {
				_m(r, 1, gp(["search-result-item", { selected: q(C) === n }]), "svelte-7nstam"), X(d, q(t).date), X(f, q(t).path);
			}), J("click", r, () => le(q(t))), tp("mouseenter", r, () => R(C, z(n))), J("keydown", r, (e) => e.key === "Enter" && le(q(t))), J("click", s, (e) => {
				e.stopPropagation(), ce(q(t));
			}), Y(e, r);
		}, (e) => {
			var t = up(), n = ha(t), r = (e) => {
				Y(e, t0());
			};
			Z(n, (e) => {
				q(x).length >= 2 && e(r);
			}), Y(e, t);
		}), j(ei), j(gr);
		var ti = V(H(gr, 2));
		j(pr), gg(pr, (e) => R(_, e), () => q(_)), U(() => {
			tg(ge, "disabled", q(l)), X(_e, q(l) ? "⌛ アップロード中..." : "📷 写真"), X(tt, `${(o.body ?? "").length ?? ""} 文字`), ft !== (ft = s_) && (dt.value = (dt.__value = ft) ?? ""), ht !== (ht = o_) && (mt.value = (mt.__value = ht) ?? ""), _t !== (_t = c_) && (M.value = (M.__value = _t) ?? ""), nn !== (nn = l_) && (tn.value = (tn.__value = nn) ?? ""), tg(on, "disabled", q(s)), tg(_n, "disabled", q(s));
		}), lg(E, () => o.title, (e) => o.title = e), J("click", ne, D), J("click", fe, ae), J("click", ge, de), sh(nt, () => o.format, (e) => o.format = e), J("keydown", rt, pe), lg(rt, () => o.body, (e) => o.body = e), dg(n, [], dt, () => o.status, (e) => o.status = e), dg(n, [], mt, () => o.status, (e) => o.status = e), dg(n, [], M, () => o.status, (e) => o.status = e), dg(n, [], tn, () => o.status, (e) => o.status = e), J("click", on, ee), J("click", _n, me), J("keydown", tr, re), J("click", N, () => q(m).close()), J("click", F, () => q(h).close()), J("click", or, ue), J("click", cr, he), tp("load", fr, () => {
			q(d) && R(d, !1);
		}), tp("error", fr, () => {
			R(d, !1), alert("プレビューの読み込みに失敗しました");
		}), function(e) {
			if (!k) return;
			ts(e, "onload"), ts(e, "onerror");
			let t = e.__e;
			t !== void 0 && (e.__e = void 0, queueMicrotask(() => {
				e.isConnected && function(e, t) {
					return e.dispatchEvent(t);
				}(e, t);
			}));
		}(fr), J("click", hr, () => q(_).close()), J("input", _r, (e) => oe(e)), J("keydown", _r, se), lg(_r, () => q(x), (e) => R(x, e)), J("click", ti, () => q(_).close()), Y(e, t);
	};
	Z(et, (e) => {
		q(u) ? e(tt) : e(nt, -1);
	}), Y(e, _e), rn();
}
el([
	"click",
	"keydown",
	"input"
]);
// src/components/JobList.svelte
var i0 = (e, t = b) => {
	var n = a0(), r = V(n, !0);
	U(() => {
		_m(n, 1, `status status-${t() ?? ""}`, "svelte-1r6codn"), X(r, t());
	}), Y(e, n);
}, a0 = /* @__PURE__ */ r("<span> </span>"), o0 = /* @__PURE__ */ r("<time class=\"time svelte-1r6codn\"> </time>"), s0 = /* @__PURE__ */ r("<span class=\"dep-type svelte-1r6codn\"> </span>"), c0 = /* @__PURE__ */ r("<button><span class=\"dep-id svelte-1r6codn\"> </span> <!> <span class=\"dep-cond svelte-1r6codn\"> </span></button>"), l0 = /* @__PURE__ */ r("<div class=\"loading svelte-1r6codn\"></div>"), u0 = /* @__PURE__ */ r("<span class=\"uniqkey svelte-1r6codn\"> </span>"), d0 = /* @__PURE__ */ r("<div class=\"depends-on svelte-1r6codn\"><div class=\"strategy svelte-1r6codn\"> </div> <div class=\"dep-list svelte-1r6codn\"></div></div>"), f0 = /* @__PURE__ */ r("<div class=\"error-text svelte-1r6codn\"> </div>"), p0 = /* @__PURE__ */ r("<tr><td class=\"svelte-1r6codn\"> </td><td class=\"svelte-1r6codn\"><div class=\"type-uniqkey svelte-1r6codn\"><strong class=\"svelte-1r6codn\"> </strong> <!></div></td><td class=\"svelte-1r6codn\"><!></td><td class=\"svelte-1r6codn\"> </td><td class=\"svelte-1r6codn\"><!></td><td class=\"svelte-1r6codn\"><!></td><td class=\"svelte-1r6codn\"><!></td><td class=\"error svelte-1r6codn\"><!></td></tr>"), m0 = /* @__PURE__ */ r("<table class=\"svelte-1r6codn\"><thead class=\"svelte-1r6codn\"><tr class=\"svelte-1r6codn\"><th class=\"svelte-1r6codn\">ID</th><th class=\"svelte-1r6codn\">Type / Uniqkey</th><th class=\"svelte-1r6codn\">Status</th><th class=\"svelte-1r6codn\">Retry</th><th class=\"svelte-1r6codn\">Created At</th><th class=\"svelte-1r6codn\">Finished At</th><th class=\"svelte-1r6codn\">Depends On</th><th class=\"svelte-1r6codn\">Error</th></tr></thead><tbody class=\"svelte-1r6codn\"></tbody></table>"), h0 = /* @__PURE__ */ r("<div class=\"job-list svelte-1r6codn\"><div class=\"header svelte-1r6codn\"><h2 class=\"svelte-1r6codn\"> </h2> <div class=\"pagination svelte-1r6codn\"><button class=\"svelte-1r6codn\">新しい方へ</button> <span class=\"svelte-1r6codn\"> </span> <button class=\"svelte-1r6codn\">古い方へ</button> <button class=\"refresh-btn svelte-1r6codn\" style=\"margin-left: 10px;\">更新</button></div></div> <!></div>");
function g0(e, t) {
	nn(t, !0);
	let n = (e, t = b, n) => {
		let r = /* @__PURE__ */ fn(() => x(n?.(), !0));
		var i = o0(), a = V(i, !0);
		U((e) => {
			Q(i, "datetime", t()), X(a, e);
		}, [() => q(r) && t() ? function(e) {
			return (0, i_.default)("%Y-%m-%d %H:%M:%S", new Date(e));
		}(t()) : "-"]), Y(e, i);
	}, r = (e, t = b, n = b) => {
		let r = /* @__PURE__ */ dn(() => function(e) {
			return q(i).find((t) => t.id === e);
		}(t()));
		var a = c0(), o = B(a), c = V(o), l = H(o, 2), u = (e) => {
			var t = s0(), n = V(t, !0);
			U(() => X(n, q(r).job_type_name)), Y(e, t);
		};
		Z(l, (e) => {
			q(r) && e(u);
		});
		var d = H(l, 2), f = V(d, !0);
		j(a), U(() => {
			_m(a, 1, `dep-chip status-${(q(r)?.status || "unknown") ?? ""}`, "svelte-1r6codn"), X(c, `#${t() ?? ""}`), Q(d, "title", `Condition: ${n() ?? ""}`), X(f, n() === "completed" ? "✅" : "🏁");
		}), J("click", a, () => function(e) {
			let t = document.getElementById(`job-${e}`);
			t && (t.scrollIntoView({
				behavior: "smooth",
				block: "center"
			}), R(s, z(e)), setTimeout(() => {
				q(s) === e && R(s, null);
			}, 2e3));
		}(t())), Y(e, a);
	}, i = /* @__PURE__ */ L(z([])), a = /* @__PURE__ */ L(0), o = /* @__PURE__ */ L(0), s = /* @__PURE__ */ L(null);
	function c(e) {
		if (!e.depends_on?.Valid || !e.depends_on.String || e.depends_on.String === "null") return null;
		try {
			let t = JSON.parse(e.depends_on.String);
			return !t || typeof t != "object" || !Array.isArray(t.dependencies) ? null : t;
		} catch {
			return null;
		}
	}
	async function l() {
		try {
			let e = await $.get("/admin/api/jobs", {
				limit: 50,
				offset: q(o)
			});
			R(i, z(e.jobs || [])), R(a, z(e.total || 0));
		} catch (e) {
			console.error(e);
		}
	}
	r_(l);
	var u = h0(), d = B(u), f = B(d), p = V(f), m = H(f, 2), h = B(m), g = H(h, 2), _ = V(g), v = H(g, 2), y = H(v, 2);
	j(m), j(d);
	var S = H(d, 2), C = (e) => {
		Y(e, l0());
	}, w = (e) => {
		var t = m0(), a = H(B(t));
		um(a, 21, () => q(i), rm, (e, t) => {
			var i = p0(), a = B(i), o = V(a, !0), l = H(a), u = B(l), d = B(u), f = V(d, !0), p = H(d, 2), m = (e) => {
				var n = u0(), r = V(n, !0);
				U(() => {
					Q(n, "title", q(t).uniqkey.String), X(r, q(t).uniqkey.String);
				}), Y(e, n);
			};
			Z(p, (e) => {
				q(t).uniqkey?.Valid && e(m);
			}), j(u), j(l);
			var h = H(l);
			i0(B(h), () => q(t).status), j(h);
			var g = H(h), _ = V(g, !0), v = H(g), y = B(v);
			n(y, () => q(t).created_at), j(v);
			var b = H(v), x = B(b);
			n(x, () => q(t).finished_at.Time, () => q(t).finished_at.Valid), j(b);
			var S = H(b), C = B(S), w = (e) => {
				let n = /* @__PURE__ */ dn(() => c(q(t)));
				var i = d0(), a = B(i), o = V(a, !0), s = H(a, 2);
				um(s, 21, () => q(n).dependencies, rm, (e, t) => {
					r(e, () => q(t).id, () => q(t).condition);
				}), j(s), j(i), U((e) => X(o, e), [() => (q(n).strategy || "all").toUpperCase()]), Y(e, i);
			}, T = /* @__PURE__ */ dn(() => c(q(t))), E = (e) => {
				Y(e, lp("-"));
			};
			Z(C, (e) => {
				q(T) ? e(w) : e(E, -1);
			}), j(S);
			var ee = H(S), te = B(ee), ne = (e) => {
				var n = f0(), r = V(n, !0);
				U(() => {
					Q(n, "title", q(t).error_message.String), X(r, q(t).error_message.String);
				}), Y(e, n);
			};
			Z(te, (e) => {
				q(t).error_message?.Valid && e(ne);
			}), j(ee), j(i), U(() => {
				Q(i, "id", `job-${q(t).id ?? ""}`), _m(i, 1, gp({ highlighted: q(s) === q(t).id }), "svelte-1r6codn"), X(o, q(t).id), X(f, q(t).job_type_name), X(_, q(t).retry_count);
			}), Y(e, i);
		}), j(a), j(t), Y(e, t);
	};
	Z(S, (e) => {
		$.loading && q(i).length === 0 ? e(C) : e(w, -1);
	}), j(u), U((e) => {
		X(p, `ジョブ一覧 (${q(a) ?? ""})`), tg(h, "disabled", q(o) === 0 || $.loading), X(_, `${q(o) + 1} - ${e ?? ""} / ${q(a) ?? ""}`), tg(v, "disabled", q(o) + 50 >= q(a) || $.loading);
	}, [() => Math.min(q(o) + 50, q(a))]), J("click", h, function() {
		q(o) - 50 >= 0 && (R(o, q(o) - 50), l());
	}), J("click", v, function() {
		q(o) + 50 < q(a) && (R(o, q(o) + 50), l());
	}), J("click", y, l), Y(e, u), rn();
}
el(["click"]);
// src/components/ColorBitmask.svelte
var _0 = /* @__PURE__ */ r("<div class=\"empty svelte-wpgtu6\">No Signature</div>"), ev = /* @__PURE__ */ r("<div></div>"), tv = /* @__PURE__ */ r("<div class=\"row svelte-wpgtu6\"></div>"), nv = /* @__PURE__ */ r("<div class=\"chroma-section svelte-wpgtu6\"></div>"), rv = /* @__PURE__ */ r("<div class=\"chroma-sections svelte-wpgtu6\"></div>"), iv = /* @__PURE__ */ r("<div class=\"color-bitmask svelte-wpgtu6\"><!></div>");
function av(e, t) {
	nn(t, !0);
	let n = n_(t, "size", 3, 64), r = /* @__PURE__ */ dn(() => {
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
		let t = e >> 5 & 1, n = e >> 4 & 1, r = e >> 3 & 1, i = e >> 2 & 1, a = e >> 1 & 1, o = e & 1, s = n << 1 | i, c = t << 2 | r << 1 | a;
		return `oklch(${[
			25,
			45,
			65,
			85
		][s]}% ${o === 0 ? .01 : .15} ${c * 45})`;
	}
	function a(e, t, n) {
		let r = e >> 1 & 1, i = e & 1, a = t >> 2 & 1, o = t >> 1 & 1, s = t & 1, c = n & 1;
		return a << 5 | r << 4 | o << 3 | i << 2 | s << 1 | c;
	}
	var o = iv(), s = B(o), c = (e) => {
		Y(e, _0());
	}, l = (e) => {
		var t = rv();
		um(t, 20, () => [1, 0], rm, (e, t) => {
			var n = nv();
			um(n, 20, () => [
				3,
				2,
				1,
				0
			], rm, (e, n) => {
				var o = tv();
				um(o, 20, () => [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7
				], rm, (e, o) => {
					let s = /* @__PURE__ */ dn(() => a(n, o, t));
					var c = ev();
					U((e) => {
						_m(c, 1, gp(["bit", { active: q(r)[q(s)] }]), "svelte-wpgtu6"), th(c, `background-color: ${e ?? ""}`), Q(c, "title", `L=${n ?? ""} H=${o * 45} C=${t ?? ""}`);
					}, [() => i(q(s))]), Y(e, c);
				}), j(o), Y(e, o);
			}), j(n), U(() => Q(n, "title", t === 1 ? "Vivid Colors" : "Muted Colors")), Y(e, n);
		}), j(t), Y(e, t);
	};
	Z(s, (e) => {
		t.sig ? e(l, -1) : e(c);
	}), j(o), U(() => th(o, `--size: ${n() ?? ""}px`)), Y(e, o), rn();
}
// src/components/R2UsageStats.svelte
var ov = /* @__PURE__ */ r("<li class=\"svelte-1w9i976\"><span class=\"action svelte-1w9i976\"> </span>: <span class=\"count svelte-1w9i976\"> </span></li>"), sv = /* @__PURE__ */ r("<div class=\"tooltip svelte-1w9i976\"><div class=\"tooltip-title svelte-1w9i976\">Class A Breakdown</div> <ul class=\"svelte-1w9i976\"></ul></div>"), cv = /* @__PURE__ */ r("<div class=\"tooltip svelte-1w9i976\"><div class=\"tooltip-title svelte-1w9i976\">Class B Breakdown</div> <ul class=\"svelte-1w9i976\"></ul></div>"), lv = /* @__PURE__ */ r("<div class=\"stat-card svelte-1w9i976\"><div class=\"stat-label svelte-1w9i976\">Storage (Free: 10GB)</div> <div class=\"stat-value svelte-1w9i976\"> </div> <div class=\"stat-sub svelte-1w9i976\"> </div> <div class=\"stat-progress svelte-1w9i976\"><div class=\"bar svelte-1w9i976\"></div></div></div> <div class=\"stat-card has-tooltip svelte-1w9i976\"><div class=\"stat-label svelte-1w9i976\">Class A (Free: 1M/mo)</div> <div class=\"stat-value svelte-1w9i976\"> </div> <div class=\"stat-sub svelte-1w9i976\">Operations</div> <div class=\"stat-progress svelte-1w9i976\"><div class=\"bar svelte-1w9i976\"></div></div> <!></div> <div class=\"stat-card has-tooltip svelte-1w9i976\"><div class=\"stat-label svelte-1w9i976\">Class B (Free: 10M/mo)</div> <div class=\"stat-value svelte-1w9i976\"> </div> <div class=\"stat-sub svelte-1w9i976\">Operations</div> <div class=\"stat-progress svelte-1w9i976\"><div class=\"bar svelte-1w9i976\"></div></div> <!></div>", 1), uv = /* @__PURE__ */ r("<div class=\"stat-card error-card svelte-1w9i976\"><div class=\"stat-label svelte-1w9i976\">R2 Status</div> <div class=\"stat-value svelte-1w9i976\" style=\"font-size: 0.9rem; color: #d32f2f;\"> </div></div>"), dv = /* @__PURE__ */ r("<div class=\"stat-card skeleton svelte-1w9i976\"></div> <div class=\"stat-card skeleton svelte-1w9i976\"></div> <div class=\"stat-card skeleton svelte-1w9i976\"></div>", 1), fv = /* @__PURE__ */ r("<div class=\"r2-stats svelte-1w9i976\"><!></div>"), 
// src/components/ImageList.svelte
pv = /* @__PURE__ */ r("<div class=\"loading svelte-xxb0sp\">読み込み中...</div>"), mv = /* @__PURE__ */ r("<button class=\"indexed-icon svelte-xxb0sp\" title=\"類似画像を検索\">🔍</button>"), hv = /* @__PURE__ */ r("<div class=\"image-item svelte-xxb0sp\"><div class=\"img-container svelte-xxb0sp\"><img alt=\"\" loading=\"lazy\" class=\"svelte-xxb0sp\"/> <!></div> <div class=\"info svelte-xxb0sp\"><!> <div class=\"entry-link svelte-xxb0sp\"><a class=\"svelte-xxb0sp\">Entry: <strong class=\"svelte-xxb0sp\"> </strong></a></div> <div class=\"id svelte-xxb0sp\"> </div></div></div>"), gv = /* @__PURE__ */ r("<div class=\"overlay svelte-xxb0sp\"><div class=\"loading-spinner svelte-xxb0sp\"></div></div>"), _v = /* @__PURE__ */ r("<div class=\"grid-container svelte-xxb0sp\"><div></div> <!></div>"), ey = /* @__PURE__ */ r("<div class=\"selected-compare svelte-xxb0sp\"><div class=\"image-item target svelte-xxb0sp\"><div class=\"img-container svelte-xxb0sp\"><img alt=\"\" class=\"svelte-xxb0sp\"/></div> <div class=\"info svelte-xxb0sp\"><!> <div class=\"svelte-xxb0sp\">Selected Image</div></div></div> <div class=\"arrow svelte-xxb0sp\">→</div></div>"), ty = /* @__PURE__ */ r("<div class=\"loading svelte-xxb0sp\">検索中...</div>"), ny = /* @__PURE__ */ r("<p class=\"svelte-xxb0sp\">類似画像は見つかりませんでした。</p>"), ry = /* @__PURE__ */ r("<div class=\"image-item svelte-xxb0sp\"><div class=\"img-container svelte-xxb0sp\"><img alt=\"\" loading=\"lazy\" class=\"svelte-xxb0sp\"/></div> <div class=\"info svelte-xxb0sp\"><!> <div class=\"entry-link svelte-xxb0sp\"><a class=\"svelte-xxb0sp\">Entry: <strong class=\"svelte-xxb0sp\"> </strong></a></div> <div class=\"id svelte-xxb0sp\"> </div></div></div>"), iy = /* @__PURE__ */ r("<div></div>"), ay = /* @__PURE__ */ r("<div class=\"image-list svelte-xxb0sp\"><div class=\"header svelte-xxb0sp\"><div class=\"title-area svelte-xxb0sp\"><h2 class=\"svelte-xxb0sp\"> </h2> <a href=\"https://dash.cloudflare.com/d52dc19d3368d36eecf4b48d5eb2dd44/r2/default/buckets/lowreal\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"r2-link svelte-xxb0sp\">R2 Dashboard ↗</a></div> <div class=\"pagination svelte-xxb0sp\"><button class=\"svelte-xxb0sp\">前へ</button> <span class=\"svelte-xxb0sp\"> </span> <button class=\"svelte-xxb0sp\">次へ</button></div></div> <!> <!></div> <dialog id=\"similarDialog\" class=\"svelte-xxb0sp\"><div class=\"dialog-header svelte-xxb0sp\"><h3 class=\"svelte-xxb0sp\">類似画像一覧</h3> <button type=\"button\" class=\"close-btn svelte-xxb0sp\">×</button></div> <div class=\"dialog-content svelte-xxb0sp\"><!> <!></div></dialog>", 1);
function oy(e, t) {
	nn(t, !0);
	let n = /* @__PURE__ */ L(z([])), r = /* @__PURE__ */ L(0), i = /* @__PURE__ */ L(0), a = /* @__PURE__ */ L(z([])), o = /* @__PURE__ */ L(null), s = /* @__PURE__ */ L(null);
	async function c() {
		try {
			let e = await $.get(`/admin/api/images?limit=20&offset=${q(r)}`);
			R(n, z(e.images || [])), R(i, z(e.total || 0));
		} catch (e) {
			console.error(e);
		}
	}
	async function l(e) {
		R(o, z(e)), R(a, z([])), q(s).showModal();
		try {
			let t = await $.get(`/admin/api/image/${e.id}/similar`);
			R(a, z(t.similar || []));
		} catch (e) {
			console.error(e);
		}
	}
	r_(c);
	var u = ay(), d = ha(u), f = B(d), p = B(f), m = V(B(p));
	at(2), j(p);
	var h = H(p, 2), g = B(h), _ = H(g, 2), v = V(_), y = H(_, 2);
	j(h), j(f);
	var b = H(f, 2);
	(function(e, t) {
		nn(t, !0);
		let n = /* @__PURE__ */ L(null), r = /* @__PURE__ */ L(null);
		r_(async function() {
			try {
				R(n, z(await $.get("/admin/api/r2/usage")));
			} catch (e) {
				console.error("Failed to fetch R2 usage:", e), R(r, "Failed to load R2 usage data");
			}
		});
		let i = [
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
		], a = [
			"HeadObject",
			"GetObject",
			"HeadBucket",
			"GetBucketEncryption",
			"GetBucketLocation",
			"GetBucketPolicy"
		], o = /* @__PURE__ */ dn(() => q(n) ? (q(n).operations || []).filter((e) => i.includes(e.action_type)).reduce((e, t) => e + t.requests, 0) : 0), s = /* @__PURE__ */ dn(() => q(n) ? (q(n).operations || []).filter((e) => a.includes(e.action_type)).reduce((e, t) => e + t.requests, 0) : 0), c = /* @__PURE__ */ dn(() => q(n) ? (q(n).operations || []).filter((e) => i.includes(e.action_type)).sort((e, t) => t.requests - e.requests) : []), l = /* @__PURE__ */ dn(() => q(n) ? (q(n).operations || []).filter((e) => a.includes(e.action_type)).sort((e, t) => t.requests - e.requests) : []);
		var u = fv(), d = B(u), f = (e) => {
			var t = lv(), r = ha(t), i = H(B(r), 2), a = V(i, !0), u = H(i, 2), d = V(u), f = V(H(u, 2));
			j(r);
			var p = H(r, 2), m = H(B(p), 2), h = V(m, !0), g = H(m, 4), _ = V(g), v = H(g, 2), y = (e) => {
				var t = sv(), n = H(B(t), 2);
				um(n, 21, () => q(c), rm, (e, t) => {
					var n = ov(), r = B(n), i = V(r, !0), a = V(H(r, 2), !0);
					j(n), U((e) => {
						X(i, q(t).action_type), X(a, e);
					}, [() => (q(t).requests ?? 0).toLocaleString()]), Y(e, n);
				}), j(n), j(t), Y(e, t);
			};
			Z(v, (e) => {
				q(c).length > 0 && e(y);
			}), j(p);
			var b = H(p, 2), x = H(B(b), 2), S = V(x, !0), C = H(x, 4), w = V(C), T = H(C, 2), E = (e) => {
				var t = cv(), n = H(B(t), 2);
				um(n, 21, () => q(l), rm, (e, t) => {
					var n = ov(), r = B(n), i = V(r, !0), a = V(H(r, 2), !0);
					j(n), U((e) => {
						X(i, q(t).action_type), X(a, e);
					}, [() => (q(t).requests ?? 0).toLocaleString()]), Y(e, n);
				}), j(n), j(t), Y(e, t);
			};
			Z(T, (e) => {
				q(l).length > 0 && e(E);
			}), j(b), U((e, t, n, r, i, o, s) => {
				X(a, e), X(d, `${t ?? ""} objects`), th(f, `width: ${n ?? ""}%`), X(h, r), th(_, `width: ${i ?? ""}%`), X(S, o), th(w, `width: ${s ?? ""}%`);
			}, [
				() => function(e) {
					if (e === 0) return "0 B";
					let t = [
						"B",
						"KB",
						"MB",
						"GB",
						"TB"
					], n = Math.floor(Math.log(e) / Math.log(1024));
					return parseFloat((e / 1024 ** n).toFixed(2)) + " " + t[n];
				}(q(n).storage_usage_bytes ?? 0),
				() => (q(n).object_count ?? 0).toLocaleString(),
				() => Math.min(100, (q(n).storage_usage_bytes ?? 0) / 0x280000000 * 100),
				() => (q(o) ?? 0).toLocaleString(),
				() => Math.min(100, (q(o) ?? 0) / 1e6 * 100),
				() => (q(s) ?? 0).toLocaleString(),
				() => Math.min(100, (q(s) ?? 0) / 1e7 * 100)
			]), Y(e, t);
		}, p = (e) => {
			var t = uv(), n = V(H(B(t), 2), !0);
			j(t), U(() => X(n, q(r))), Y(e, t);
		}, m = (e) => {
			var t = dv();
			at(4), Y(e, t);
		};
		Z(d, (e) => {
			q(n) ? e(f) : q(r) ? e(p, 1) : e(m, -1);
		}), j(u), Y(e, u), rn();
	})(b, {});
	var x = H(b, 2), S = (e) => {
		Y(e, pv());
	}, C = (e) => {
		var t = _v(), r = B(t);
		um(r, 21, () => q(n), (e) => e.id, (e, t) => {
			var n = hv(), r = B(n), i = B(r), a = H(i, 2), o = (e) => {
				var n = mv();
				J("click", n, () => l(q(t))), Y(e, n);
			};
			Z(a, (e) => {
				q(t).sig?.length > 0 && e(o);
			}), j(r);
			var s = H(r, 2), c = B(s);
			av(c, { get sig() {
				return q(t).sig;
			} });
			var u = H(c, 2), d = B(u), f = V(H(B(d)), !0);
			j(d), j(u);
			var p = V(H(u, 2));
			j(s), j(n), U(() => {
				Q(i, "src", q(t).uri), Q(d, "href", `/admin/edit?id=${q(t).entry_id ?? ""}`), X(f, q(t).entry_id), X(p, `ID: ${q(t).id ?? ""}`);
			}), Y(e, n);
		}), j(r);
		var i = H(r, 2), a = (e) => {
			Y(e, gv());
		};
		Z(i, (e) => {
			$.loading && e(a);
		}), j(t), U(() => _m(r, 1, gp(["grid", { "is-loading": $.loading }]), "svelte-xxb0sp")), Y(e, t);
	};
	Z(x, (e) => {
		$.loading && q(n).length === 0 ? e(S) : e(C, -1);
	}), j(d);
	var w = H(d, 2), T = B(w), E = H(B(T), 2);
	j(T);
	var ee = H(T, 2), te = B(ee), ne = (e) => {
		var t = ey(), n = B(t), r = B(n), i = V(r), a = H(r, 2);
		av(B(a), { get sig() {
			return q(o).sig;
		} }), at(2), j(a), j(n), at(2), j(t), U(() => Q(i, "src", q(o).uri)), Y(e, t);
	};
	Z(te, (e) => {
		q(o) && e(ne);
	});
	var D = H(te, 2), re = (e) => {
		Y(e, ty());
	}, ie = (e) => {
		Y(e, ny());
	}, ae = (e) => {
		var t = iy();
		um(t, 21, () => q(a), (e) => e.id, (e, t) => {
			var n = ry(), r = B(n), i = V(r), a = H(r, 2), o = B(a);
			av(o, { get sig() {
				return q(t).sig;
			} });
			var c = H(o, 2), l = B(c), u = V(H(B(l)), !0);
			j(l), j(c);
			var d = V(H(c, 2));
			j(a), j(n), U(() => {
				Q(i, "src", q(t).uri), Q(l, "href", `/admin/edit?id=${q(t).entry_id ?? ""}`), X(u, q(t).entry_id), X(d, `ID: ${q(t).id ?? ""} / Score: ${q(t).score ?? ""}`);
			}), J("click", l, () => q(s).close()), Y(e, n);
		}), j(t), U(() => _m(t, 1, gp(["grid similar-grid", { "is-loading": $.loading }]), "svelte-xxb0sp")), Y(e, t);
	};
	Z(D, (e) => {
		$.loading && q(a).length === 0 ? e(re) : q(a).length === 0 ? e(ie, 1) : e(ae, -1);
	}), j(ee), j(w), gg(w, (e) => R(s, e), () => q(s)), U((e) => {
		X(m, `画像一覧 (${q(i) ?? ""})`), tg(g, "disabled", q(r) === 0), X(v, `${q(r) + 1} - ${e ?? ""} / ${q(i) ?? ""}`), tg(y, "disabled", q(r) + 20 >= q(i));
	}, [() => Math.min(q(r) + 20, q(i))]), J("click", g, function() {
		q(r) - 20 >= 0 && (R(r, q(r) - 20), c());
	}), J("click", y, function() {
		q(r) + 20 < q(i) && (R(r, q(r) + 20), c());
	}), J("click", E, () => q(s).close()), Y(e, u), rn();
}
el(["click"]);
// src/components/InfoPage.svelte
var sy = /* @__PURE__ */ r("<div class=\"loading-spinner-container svelte-6rw159\"><div class=\"loading-spinner svelte-6rw159\"></div></div>"), cy = /* @__PURE__ */ r("<span class=\"term-badge svelte-6rw159\"> </span>"), ly = /* @__PURE__ */ r("<div class=\"sections svelte-6rw159\"><section class=\"svelte-6rw159\"><h3 class=\"svelte-6rw159\">TF-IDF 統計</h3> <div class=\"table-container svelte-6rw159\"><table class=\"svelte-6rw159\"><tbody class=\"svelte-6rw159\"><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">総語彙数 (Terms)</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">インデックス済みエントリ</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">関連エントリ計算済み</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">総関連ペア数</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">平均類似度スコア</th><td class=\"svelte-6rw159\"> </td></tr></tbody></table></div> <div style=\"margin-top: 10px;\" class=\"svelte-6rw159\"><h4 class=\"svelte-6rw159\">頻出単語 (Top 20 DF)</h4> <div class=\"top-terms svelte-6rw159\"></div></div></section> <section class=\"svelte-6rw159\"><h3 class=\"svelte-6rw159\">画像統計</h3> <div class=\"table-container svelte-6rw159\"><table class=\"svelte-6rw159\"><tbody class=\"svelte-6rw159\"><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">総画像数</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">未インデックス画像数</th><td class=\"svelte-6rw159\"> </td></tr></tbody></table></div></section> <section class=\"svelte-6rw159\"><h3 class=\"svelte-6rw159\">全般</h3> <div class=\"table-container svelte-6rw159\"><table class=\"svelte-6rw159\"><tbody class=\"svelte-6rw159\"><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">IsDevelopment</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">AppHash</th><td class=\"svelte-6rw159\"><code class=\"svelte-6rw159\"> </code></td></tr></tbody></table></div></section> <section class=\"svelte-6rw159\"><h3 class=\"svelte-6rw159\">デバッグ情報</h3> <div class=\"table-container svelte-6rw159\"><table class=\"svelte-6rw159\"><tbody class=\"svelte-6rw159\"><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">Go Version</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">Goroutines</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">Start Time</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">Uptime</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">Mem Alloc</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">Mem Total Alloc</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">Mem Sys</th><td class=\"svelte-6rw159\"> </td></tr><tr class=\"svelte-6rw159\"><th class=\"svelte-6rw159\">Num GC</th><td class=\"svelte-6rw159\"> </td></tr></tbody></table></div></section> <section class=\"svelte-6rw159\"><h3 class=\"svelte-6rw159\">設定 (Config)</h3> <pre class=\"svelte-6rw159\"> </pre></section></div>"), uy = /* @__PURE__ */ r("<div class=\"info-page svelte-6rw159\"><div class=\"header svelte-6rw159\"><h2 class=\"svelte-6rw159\">システム情報</h2></div> <!></div>");
function dy(e, t) {
	nn(t, !0);
	let n = /* @__PURE__ */ L(null);
	r_(async function() {
		try {
			R(n, z(await $.get("/admin/api/info")));
		} catch (e) {
			console.error(e);
		}
	});
	function r(e) {
		if (e === 0) return "0 B";
		let t = [
			"B",
			"KB",
			"MB",
			"GB",
			"TB"
		], n = Math.floor(Math.log(e) / Math.log(1024));
		return parseFloat((e / 1024 ** n).toFixed(2)) + " " + t[n];
	}
	var i = uy(), a = H(B(i), 2), o = (e) => {
		Y(e, sy());
	}, s = (e) => {
		var t = ly(), i = B(t), a = H(B(i), 2), o = B(a), s = B(o), c = B(s), l = V(H(B(c)), !0);
		j(c);
		var u = H(c), d = V(H(B(u)), !0);
		j(u);
		var f = H(u), p = V(H(B(f)), !0);
		j(f);
		var m = H(f), h = V(H(B(m)), !0);
		j(m);
		var g = H(m), _ = V(H(B(g)), !0);
		j(g), j(s), j(o), j(a);
		var v = H(a, 2), y = H(B(v), 2);
		um(y, 21, () => q(n).tfidf_stats?.top_terms ?? [], rm, (e, t) => {
			var n = cy(), r = V(n, !0);
			U(() => {
				Q(n, "title", `DF: ${q(t).df ?? ""}`), X(r, q(t).term);
			}), Y(e, n);
		}), j(y), j(v), j(i);
		var b = H(i, 2), x = H(B(b), 2), S = B(x), C = B(S), w = B(C), T = V(H(B(w)), !0);
		j(w);
		var E = H(w), ee = V(H(B(E)), !0);
		j(E), j(C), j(S), j(x), j(b);
		var te = H(b, 2), ne = H(B(te), 2), D = B(ne), re = B(D), ie = B(re), ae = V(H(B(ie)), !0);
		j(ie);
		var oe = H(ie), se = H(B(oe)), ce = V(B(se), !0);
		j(se), j(oe), j(re), j(D), j(ne), j(te);
		var le = H(te, 2), ue = H(B(le), 2), de = B(ue), fe = B(de), pe = B(fe), me = V(H(B(pe)), !0);
		j(pe);
		var he = H(pe), ge = V(H(B(he)), !0);
		j(he);
		var O = H(he), _e = V(H(B(O)), !0);
		j(O);
		var k = H(O), et = V(H(B(k)), !0);
		j(k);
		var tt = H(k), nt = V(H(B(tt)), !0);
		j(tt);
		var A = H(tt), rt = V(H(B(A)), !0);
		j(A);
		var it = H(A), at = V(H(B(it)), !0);
		j(it);
		var ot = H(it), st = V(H(B(ot)), !0);
		j(ot), j(fe), j(de), j(ue), j(le);
		var ct = H(le, 2), lt = V(H(B(ct), 2), !0);
		j(ct), j(t), U((e, t, r, i, a, o) => {
			X(l, q(n).tfidf_stats?.total_terms ?? 0), X(d, q(n).tfidf_stats?.indexed_entries ?? 0), X(p, q(n).tfidf_stats?.entries_with_related ?? 0), X(h, q(n).tfidf_stats?.total_related_pairs ?? 0), X(_, e), X(T, q(n).image_stats?.total_images ?? 0), X(ee, q(n).image_stats?.unindexed_images ?? 0), X(ae, q(n).is_development), X(ce, q(n).app_hash), X(me, q(n).debug_info.go_version), X(ge, q(n).debug_info.num_goroutine), X(_e, t), X(et, q(n).debug_info.uptime), X(nt, r), X(rt, i), X(at, a), X(st, q(n).debug_info.num_gc), X(lt, o);
		}, [
			() => q(n).tfidf_stats?.avg_score?.toFixed(4) ?? "0.0000",
			() => new Date(q(n).debug_info.start_time).toLocaleString(),
			() => r(q(n).debug_info.mem_alloc),
			() => r(q(n).debug_info.mem_total_alloc),
			() => r(q(n).debug_info.mem_sys),
			() => JSON.stringify(q(n).config, null, 2)
		]), Y(e, t);
	};
	Z(a, (e) => {
		$.loading && !q(n) ? e(o) : q(n) && e(s, 1);
	}), j(i), Y(e, i), rn();
}
// src/components/CacheList.svelte
var fy = /* @__PURE__ */ r("<div class=\"stats-grid svelte-1y3ri9y\"><div class=\"stat-card svelte-1y3ri9y\"><div class=\"label svelte-1y3ri9y\">キャッシュ数</div> <div class=\"value svelte-1y3ri9y\"> </div></div> <div class=\"stat-card svelte-1y3ri9y\"><div class=\"label svelte-1y3ri9y\">合計サイズ</div> <div class=\"value svelte-1y3ri9y\"> </div></div> <div class=\"stat-card svelte-1y3ri9y\"><div class=\"label svelte-1y3ri9y\">最古</div> <div class=\"value date svelte-1y3ri9y\"> </div></div> <div class=\"stat-card svelte-1y3ri9y\"><div class=\"label svelte-1y3ri9y\">最新</div> <div class=\"value date svelte-1y3ri9y\"> </div></div></div>"), py = /* @__PURE__ */ r("<tr><td class=\"svelte-1y3ri9y\"><code class=\"svelte-1y3ri9y\"> </code></td><td class=\"svelte-1y3ri9y\"><code class=\"svelte-1y3ri9y\"> </code></td></tr>"), my = /* @__PURE__ */ r("<section class=\"metadata-section svelte-1y3ri9y\"><h3>メタデータ</h3> <div class=\"table-container svelte-1y3ri9y\"><table class=\"svelte-1y3ri9y\"><thead><tr><th class=\"svelte-1y3ri9y\">Key</th><th class=\"svelte-1y3ri9y\">Value</th></tr></thead><tbody></tbody></table></div></section>"), hy = /* @__PURE__ */ r("<tr><td class=\"cache-key svelte-1y3ri9y\"><code class=\"svelte-1y3ri9y\"> </code></td><td class=\"svelte-1y3ri9y\"> </td><td class=\"svelte-1y3ri9y\"><small> </small></td><td class=\"svelte-1y3ri9y\"> </td><td class=\"svelte-1y3ri9y\"><button class=\"delete-button svelte-1y3ri9y\">削除</button></td></tr>"), gy = /* @__PURE__ */ r("<div class=\"cache-list-page svelte-1y3ri9y\"><div class=\"header svelte-1y3ri9y\"><h2>ページキャッシュ管理</h2> <div class=\"actions\"><button class=\"purge-button svelte-1y3ri9y\">全キャッシュ削除</button></div></div> <!> <!> <div class=\"table-container svelte-1y3ri9y\"><table class=\"svelte-1y3ri9y\"><thead><tr><th> </th><th> </th><th class=\"svelte-1y3ri9y\">Type</th><th> </th><th class=\"svelte-1y3ri9y\">Actions</th></tr></thead><tbody></tbody></table></div></div>");
function _y(e, t) {
	nn(t, !0);
	let n = /* @__PURE__ */ L(null), r = /* @__PURE__ */ L(z([])), i = /* @__PURE__ */ L(z([])), a = /* @__PURE__ */ L("created_at"), o = /* @__PURE__ */ L("desc");
	async function s() {
		try {
			let e = await $.get("/admin/api/cache/stats");
			R(n, z(e.stats)), R(r, z(e.metadata));
		} catch (e) {
			console.error(e);
		}
	}
	async function c() {
		try {
			let e = await $.get("/admin/api/cache/list");
			R(i, z(e.entries));
		} catch (e) {
			console.error(e);
		}
	}
	r_(() => {
		s(), c();
	});
	async function l(e) {
		try {
			await $.post(`/admin/api/cache/purge?key=${encodeURIComponent(e)}`, void 0), await s(), await c();
		} catch (e) {
			console.error(e);
		}
	}
	function u(e) {
		if (e === 0) return "0 B";
		let t = [
			"B",
			"KB",
			"MB",
			"GB",
			"TB"
		], n = Math.floor(Math.log(e) / Math.log(1024));
		return parseFloat((e / 1024 ** n).toFixed(2)) + " " + t[n];
	}
	let d = /* @__PURE__ */ dn(() => [...q(i)].sort((e, t) => {
		let n, r;
		return q(a) === "key" ? (n = e.cache_key, r = t.cache_key) : q(a) === "size" ? (n = e.size?.Int64 ?? 0, r = t.size?.Int64 ?? 0) : (n = new Date(e.created_at).getTime(), r = new Date(t.created_at).getTime()), n < r ? q(o) === "asc" ? -1 : 1 : n > r ? q(o) === "asc" ? 1 : -1 : 0;
	}));
	function f(e) {
		q(a) === e ? R(o, z(q(o) === "asc" ? "desc" : "asc")) : (R(a, z(e)), R(o, "desc"));
	}
	var p = gy(), m = B(p), h = V(H(B(m), 2));
	j(m);
	var g = H(m, 2), _ = (e) => {
		var t = fy(), r = B(t), i = V(H(B(r), 2), !0);
		j(r);
		var a = H(r, 2), o = V(H(B(a), 2), !0);
		j(a);
		var s = H(a, 2), c = V(H(B(s), 2), !0);
		j(s);
		var l = H(s, 2), d = V(H(B(l), 2), !0);
		j(l), j(t), U((e, t, r) => {
			X(i, q(n).total_count), X(o, e), X(c, t), X(d, r);
		}, [
			() => u(Number(q(n).total_size)),
			() => q(n).oldest_at ? new Date(String(q(n).oldest_at)).toLocaleString() : "-",
			() => q(n).newest_at ? new Date(String(q(n).newest_at)).toLocaleString() : "-"
		]), Y(e, t);
	};
	Z(g, (e) => {
		q(n) && e(_);
	});
	var v = H(g, 2), y = (e) => {
		var t = my(), n = H(B(t), 2), i = B(n), a = H(B(i));
		um(a, 21, () => q(r), rm, (e, t) => {
			var n = py(), r = B(n), i = V(B(r), !0);
			j(r);
			var a = H(r), o = V(B(a), !0);
			j(a), j(n), U(() => {
				X(i, q(t).key), X(o, q(t).value);
			}), Y(e, n);
		}), j(a), j(i), j(n), j(t), Y(e, t);
	};
	Z(v, (e) => {
		q(r).length > 0 && e(y);
	});
	var b = H(v, 2), x = B(b), S = B(x), C = B(S), w = B(C), T = V(w), E = H(w), ee = V(E), te = H(E, 2), ne = V(te);
	at(), j(C), j(S);
	var D = H(S);
	um(D, 21, () => q(d), rm, (e, t) => {
		var n = hy(), r = B(n), i = V(B(r), !0);
		j(r);
		var a = H(r), o = V(a, !0), s = H(a), c = V(B(s), !0);
		j(s);
		var d = H(s), f = V(d, !0), p = V(H(d));
		j(n), U((e, n) => {
			X(i, q(t).cache_key), X(o, e), X(c, q(t).content_type), X(f, n);
		}, [() => u(q(t).size?.Int64 ?? 0), () => new Date(q(t).created_at).toLocaleString()]), J("click", p, () => l(q(t).cache_key)), Y(e, n);
	}), j(D), j(x), j(b), j(p), U(() => {
		_m(w, 1, gp(["sortable", { active: q(a) === "key" }]), "svelte-1y3ri9y"), X(T, `Key ${q(a) === "key" ? q(o) === "asc" ? "↑" : "↓" : ""}`), _m(E, 1, gp(["sortable", { active: q(a) === "size" }]), "svelte-1y3ri9y"), X(ee, `Size ${q(a) === "size" ? q(o) === "asc" ? "↑" : "↓" : ""}`), _m(te, 1, gp(["sortable", { active: q(a) === "created_at" }]), "svelte-1y3ri9y"), X(ne, `Created At ${q(a) === "created_at" ? q(o) === "asc" ? "↑" : "↓" : ""}`);
	}), J("click", h, async function() {
		if (confirm("全てのキャッシュを削除しますか？")) try {
			await $.post("/admin/api/cache/purge", void 0), await s(), await c();
		} catch (e) {
			console.error(e);
		}
	}), J("click", w, () => f("key")), J("click", E, () => f("size")), J("click", te, () => f("created_at")), Y(e, p), rn();
}
el(["click"]);
// src/App.svelte
var e2 = /* @__PURE__ */ r("<a> </a>"), t2 = /* @__PURE__ */ r("<div class=\"admin-app svelte-1n46o8q\"><header><div class=\"header-left svelte-1n46o8q\"><h1 class=\"svelte-1n46o8q\"><a href=\"/admin/\" class=\"svelte-1n46o8q\"><img src=\"/images/hanrangen-icon.svg\" alt=\"Hanrangon\" class=\"logo svelte-1n46o8q\"/></a></h1> <div class=\"ci-badge svelte-1n46o8q\"><a href=\"https://github.com/cho45/Hanrangon/actions/workflows/ci.yml\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"svelte-1n46o8q\"><img src=\"https://img.shields.io/github/actions/workflow/status/cho45/Hanrangon/ci.yml?branch=main&amp;label=ci&amp;style=flat-square\" alt=\"CI Status\" class=\"svelte-1n46o8q\"/></a> <a href=\"https://github.com/cho45/Hanrangon/actions/workflows/lint.yml\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"svelte-1n46o8q\"><img src=\"https://img.shields.io/github/actions/workflow/status/cho45/Hanrangon/lint.yml?branch=main&amp;label=lint&amp;style=flat-square\" alt=\"Lint Status\" class=\"svelte-1n46o8q\"/></a></div></div> <nav class=\"main-nav svelte-1n46o8q\"><ul class=\"svelte-1n46o8q\"><li><a href=\"/\" class=\"svelte-1n46o8q\">サイト確認</a></li> <li><a href=\"/logout\" class=\"svelte-1n46o8q\">ログアウト</a></li></ul></nav></header> <nav></nav> <main class=\"content svelte-1n46o8q\"><!></main></div>");
el(["click"]);
// src/main.ts
var n2 = document.getElementById("admin-root");
n2 && (n2.innerHTML = "", function(e, t) {
	return function(e, t) {
		var n = tt;
		nt(!1);
		try {
			return pp(e, t);
		} finally {
			nt(n);
		}
	}(e, t);
}(function(e, t) {
	nn(t, !0);
	let n = /* @__PURE__ */ L(z(window.location.pathname)), r = /* @__PURE__ */ L(z(new URLSearchParams(window.location.search)));
	r_(() => {
		let e = () => {
			R(n, z(window.location.pathname)), R(r, z(new URLSearchParams(window.location.search)));
		};
		return window.addEventListener("popstate", e), () => window.removeEventListener("popstate", e);
	});
	function i(e, t) {
		t && t.preventDefault(), window.history.pushState({}, "", e), R(n, z(window.location.pathname)), R(r, z(new URLSearchParams(window.location.search)));
	}
	let a = {
		"/admin/edit": {
			component: r0,
			page: "edit",
			getProps: (e) => ({
				id: e,
				onSave: (e) => window.location.href = e
			})
		},
		"/admin/jobs": {
			component: g0,
			page: "jobs",
			getProps: () => ({})
		},
		"/admin/images": {
			component: oy,
			page: "images",
			getProps: () => ({})
		},
		"/admin/info": {
			component: dy,
			page: "info",
			getProps: () => ({})
		},
		"/admin/cache": {
			component: _y,
			page: "cache",
			getProps: () => ({})
		},
		"/admin/": {
			component: c1,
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
	], s = /* @__PURE__ */ dn(() => {
		let e = q(r).get("id"), t = a[q(n)] ?? a["/admin/"];
		return {
			...t,
			props: t.getProps(e),
			isActive: (n) => !(n.page !== t.page || n.exact && e)
		};
	}), c = /* @__PURE__ */ dn(() => window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");
	var l = t2(), u = B(l), d = H(u, 2);
	um(d, 21, () => o, rm, (e, t) => {
		var n = e2(), r = V(n, !0);
		U((e) => {
			Q(n, "href", q(t).path), _m(n, 1, e, "svelte-1n46o8q"), X(r, q(t).label);
		}, [() => gp({ active: q(s).isActive(q(t)) })]), J("click", n, (e) => i(q(t).path, e)), Y(e, n);
	}), j(d);
	var f = H(d, 2);
	(
	// node_modules/svelte/src/internal/client/dom/blocks/svelte-component.js
	function(e, t, n) {
		var r;
		k && (r = A, it());
		var i = new hp(e);
		_s(() => {
			var e = t() ?? null;
			if (k && st(r) === "[" != (e !== null)) {
				var a = ot();
				rt(a), i.anchor = a, et(!1), i.ensure(e, e && ((t) => n(t, e))), et(!0);
			} else i.ensure(e, e && ((t) => n(t, e)));
		}, te);
	})(B(f), () => q(s).component, (e, t) => {
		t(e, t_(() => q(s).props));
	}), j(f), j(l), U(() => {
		_m(u, 1, gp({ "is-localhost": q(c) }), "svelte-1n46o8q"), _m(d, 1, gp(["sub-nav", { "is-localhost": q(c) }]), "svelte-1n46o8q");
	}), Y(e, l), rn();
}, { target: n2 })), "serviceWorker" in navigator && window.addEventListener("load", () => {
	navigator.serviceWorker.register("/admin/sw.js", { scope: "/admin/" }).then((e) => {
		e.update();
	});
});

//# sourceMappingURL=admin-front.js.map