/*!
* @reactedge-signature
* widget: sellerfinder
* version: 0.0.9
* repository: git@github.com:reactedge/widget-sellerfinder.git
* tag: unknown
* commit: 191dc98db3b828ba9659e52c3db4af8bf43e8ce4
* dirty: true
*/
import { Children as e, PureComponent as t, cloneElement as n, createContext as r, createRef as i, isValidElement as a, memo as o, useContext as s, useEffect as c, useMemo as l, useRef as u, useState as d } from "react";
import { Fragment as f, jsx as p, jsxs as m } from "react/jsx-runtime";
import * as h from "react-dom";
import { createPortal as g } from "react-dom";
import { createRoot as _ } from "react-dom/client";
// node_modules/zod/v4/core/util.js
function v(e) {
	let t = Object.values(e).filter((e) => typeof e == "number");
	return Object.entries(e).filter(([e, n]) => t.indexOf(+e) === -1).map(([e, t]) => t);
}
function y(e, t = "|") {
	return e.map((e) => ee(e)).join(t);
}
function b(e, t) {
	return typeof t == "bigint" ? t.toString() : t;
}
var x = class {
	constructor(e) {
		this._getter = e, this._value = void 0;
	}
	get value() {
		let e = this._getter;
		return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
	}
};
function S(e) {
	return new x(e);
}
function C(e) {
	return e == null;
}
function w(e) {
	let t = +!!e.startsWith("^"), n = e.endsWith("$") ? e.length - 1 : e.length;
	return e.slice(t, n);
}
function T(e, t) {
	let n = e / t, r = Math.round(n), i = 4 * 2 ** -52 * Math.max(Math.abs(n), 1);
	return Math.abs(n - r) < i ? 0 : n - r;
}
function E(e, t, n) {
	Object.defineProperty(e, t, {
		value: n,
		writable: !0,
		enumerable: !0,
		configurable: !0
	});
}
function D(e) {
	let t = Object.getOwnPropertyDescriptor(e, "shape");
	return t?.get ? t.get.raw : t?.value;
}
function O(e) {
	return D(e._zod.def) ?? e._zod.def.shape;
}
function k(e, t, n) {
	Object.defineProperty(e, t, {
		get() {
			let e = n();
			return E(this, t, e), e;
		},
		enumerable: !0,
		configurable: !0
	});
}
function A(e, t, n) {
	t in e ? E(e, t, n) : e[t] = n;
}
function j(e, t, n, r) {
	let i = O(t);
	for (let a of n) {
		let n = Object.getOwnPropertyDescriptor(i, a);
		n.enumerable && (n.get ? k(e, a, () => {
			let e = t._zod.def.shape[a];
			return r ? r(e, a) : e;
		}) : A(e, a, r ? r(n.value, a) : n.value));
	}
}
function M(e, t) {
	for (let n of Reflect.ownKeys(t)) {
		let r = Object.getOwnPropertyDescriptor(t, n);
		r.enumerable && (r.get ? k(e, n, () => t[n]) : A(e, n, r.value));
	}
}
function N(...e) {
	let t = {};
	for (let n of e) {
		let e = Object.getOwnPropertyDescriptors(n);
		Object.assign(t, e);
	}
	return Object.defineProperties({}, t);
}
function P(e) {
	return JSON.stringify(e);
}
function F(e) {
	return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var I = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {};
function L(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
var R = /* @__PURE__*/ S(() => {
	if (He.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
	try {
		return Function(""), !0;
	} catch {
		return !1;
	}
});
function z(e) {
	if (L(e) === !1) return !1;
	let t = e.constructor;
	if (t === void 0 || typeof t != "function") return !0;
	let n = t.prototype;
	return L(n) !== !1 && Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") !== !1;
}
function B(e) {
	return z(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var V = /* @__PURE__*/ new Set([
	"string",
	"number",
	"symbol"
]);
function H(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function U(e, t, n) {
	let r = new e._zod.constr(t ?? e._zod.def);
	return (!t || n?.parent) && (r._zod.parent = e), r;
}
function W(e) {
	let t = e;
	if (!t) return {};
	if (typeof t == "string") return { error: () => t };
	if (t?.message !== void 0) {
		if (t?.error !== void 0) throw Error("Cannot specify both `message` and `error` params");
		t.error = t.message;
	}
	return delete t.message, typeof t.error == "string" ? {
		...t,
		error: () => t.error
	} : t;
}
function ee(e) {
	return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function te(e) {
	return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var ne = {
	safeint: [-(2 ** 53 - 1), 2 ** 53 - 1],
	int32: [-0x80000000, 0x7fffffff],
	uint32: [0, 0xffffffff],
	float32: [-34028234663852886e22, 34028234663852886e22],
	float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, re = {
	int64: [/* @__PURE__*/ BigInt("-9223372036854775808"), /* @__PURE__*/ BigInt("9223372036854775807")],
	uint64: [/* @__PURE__*/ BigInt(0), /* @__PURE__*/ BigInt("18446744073709551615")]
};
function ie(e, t) {
	let n = e._zod.def, r = n.checks;
	if (r && r.length > 0) throw Error(".pick() cannot be used on object schemas containing refinements");
	let i = {};
	return j(i, e, G(e, t)), U(e, N(n, {
		shape: i,
		checks: []
	}));
}
function G(e, t) {
	let n = O(e), r = [];
	for (let e of Reflect.ownKeys(t)) {
		if (!Object.getOwnPropertyDescriptor(n, e)?.enumerable) throw Error(`Unrecognized key: "${String(e)}"`);
		t[e] && r.push(e);
	}
	return r;
}
function ae(e, t) {
	let n = e._zod.def, r = n.checks;
	if (r && r.length > 0) throw Error(".omit() cannot be used on object schemas containing refinements");
	let i = new Set(G(e, t)), a = {};
	return j(a, e, Reflect.ownKeys(O(e)).filter((e) => !i.has(e))), U(e, N(n, {
		shape: a,
		checks: []
	}));
}
function oe(e, t) {
	if (!z(t)) throw Error("Invalid input to extend: expected a plain object");
	let n = e._zod.def.checks;
	if (n && n.length > 0) {
		let n = O(e);
		for (let e of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, e) !== void 0) throw Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
	}
	return U(e, N(e._zod.def, { shape: se(e, t) }));
}
function se(e, t) {
	let n = {};
	return j(n, e, Reflect.ownKeys(O(e))), M(n, t), n;
}
function ce(e, t) {
	if (!z(t)) throw Error("Invalid input to safeExtend: expected a plain object");
	return U(e, N(e._zod.def, { shape: se(e, t) }));
}
function le(e, t) {
	if (!t?._zod?.def) throw Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
	if (e._zod.def.checks?.length) throw Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
	let n = {};
	return j(n, e, Reflect.ownKeys(O(e))), j(n, t, Reflect.ownKeys(O(t))), U(e, N(e._zod.def, {
		shape: n,
		get catchall() {
			return t._zod.def.catchall;
		},
		checks: t._zod.def.checks ?? []
	}));
}
function ue(e, t, n, r = "partial") {
	let i = t._zod.def.checks;
	if (i && i.length > 0) throw Error(`.${r}() cannot be used on object schemas containing refinements`);
	let a = n ? new Set(G(t, n)) : void 0, o = {};
	return j(o, t, Reflect.ownKeys(O(t)), e && ((t, n) => a && !a.has(n) ? t : new e({
		type: "optional",
		innerType: t
	}))), U(t, N(t._zod.def, {
		shape: o,
		checks: []
	}));
}
function de(e, t, n) {
	let r = n ? new Set(G(t, n)) : void 0, i = {};
	return j(i, t, Reflect.ownKeys(O(t)), (t, n) => r && !r.has(n) ? t : new e({
		type: "nonoptional",
		innerType: t
	})), U(t, N(t._zod.def, { shape: i }));
}
function fe(e, t = 0) {
	if (e.aborted === !0) return !0;
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue !== !0) return !0;
	return !1;
}
function pe(e, t = 0) {
	if (e.aborted === !0) return !0;
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue === !1) return !0;
	return !1;
}
function me(e, t) {
	return t.map((t) => {
		var n;
		return (n = t).path ?? (n.path = []), t.path.unshift(e), t;
	});
}
function he(e) {
	return typeof e == "string" ? e : e?.message;
}
function ge(e) {
	let t = [];
	for (let n of e ?? []) {
		let e = n._zod.def;
		if (!/_(length|size)$|_equals$/.test(e.check)) break;
		let r = e.maximum ?? e.length ?? e.size;
		r >= 0 && t.push([r, n]);
	}
	return t;
}
function _e(e, t, n) {
	var r;
	for (let i = t; i < e.length; i++) (r = e[i]).schema ?? (r.schema = n);
}
function ve(e, t, n) {
	var r;
	let i = e.inst?._zod?.traits;
	i?.has("$ZodType") && (i.has("$ZodCheck") ? (r = e).schema ?? (r.schema = e.inst) : e.schema = e.inst);
	let a = e.schema === e.inst ? void 0 : e.schema?._zod.def?.error, o = e.message ? e.message : he(e.inst?._zod.def?.error?.(e)) ?? he(a?.(e)) ?? he(t?.error?.(e)) ?? he(n.customError?.(e)) ?? he(n.localeError?.(e)) ?? "Invalid input", s = {};
	for (let t of Object.keys(e)) t !== "inst" && t !== "schema" && t !== "continue" && t !== "input" && t !== "__proto__" && (s[t] = e[t]);
	return s.path ??= [], s.message = o, t?.reportInput && (s.input = e.input), s;
}
var ye = /[\uD800-\uDBFF]/;
function be(e) {
	let t = e.length;
	if (!ye.test(e)) return t;
	let n = t;
	for (let r = 0; r < t - 1; r++) (e.charCodeAt(r) & 64512) == 55296 && (e.charCodeAt(r + 1) & 64512) == 56320 && (n--, r++);
	return n;
}
function xe(e) {
	return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function Se(e) {
	let t = typeof e;
	switch (t) {
		case "number": return Number.isNaN(e) ? "nan" : "number";
		case "object": {
			if (e === null) return "null";
			if (Array.isArray(e)) return "array";
			let t = e;
			if (t && Object.getPrototypeOf(t) !== Object.prototype && "constructor" in t && t.constructor) return t.constructor.name;
		}
	}
	return t;
}
function Ce(...e) {
	let [t, n, r] = e;
	return typeof t == "string" ? {
		message: t,
		code: "custom",
		input: n,
		inst: r
	} : { ...t };
}
function we(e, t) {
	for (let n in t) {
		let r = Object.getOwnPropertyDescriptor(t, n);
		r.get ? Object.defineProperty(e, n, {
			...r,
			enumerable: !1
		}) : Oe(e, n, r.value);
	}
}
function Te(e, t, n, r = !0) {
	return Object.defineProperty(e, t, {
		configurable: !0,
		writable: !0,
		enumerable: r,
		value: n
	}), n;
}
function Ee(e, t, n) {
	return Te(e, t, n, !1);
}
/* @__NO_SIDE_EFFECTS__ */
function De(e, t) {
	for (let n in e) {
		let r = e[n];
		Object.defineProperty(t, n, {
			configurable: !0,
			enumerable: !0,
			get() {
				return Te(this, n, r(this));
			},
			set(e) {
				Te(this, n, e);
			}
		});
	}
	return t;
}
function Oe(e, t, n) {
	Object.defineProperty(e, t, {
		configurable: !0,
		get() {
			return this == null ? n : Te(this, t, n.bind(this));
		},
		set(e) {
			Te(this, t, e);
		}
	});
}
function ke(e, t) {
	let n = Object.getPrototypeOf(e);
	return t in n ? void 0 : n;
}
var Ae, je = !1, Me = {
	configurable: !0,
	get() {
		je = !0;
	}
};
function K(e, t, n) {
	let r = Object.getPrototypeOf(e._zod);
	t in r && Ae !== e._zod ? Ae = void 0 : (Ae = e._zod, Object.defineProperty(r, t, {
		configurable: !0,
		get() {
			Object.defineProperty(this, t, Me);
			let e = je;
			je = !1;
			try {
				let r = n(this);
				return je ? delete this[t] : Object.defineProperty(this, t, {
					configurable: !0,
					writable: !0,
					value: r
				}), je ||= e, r;
			} catch (n) {
				throw delete this[t], je ||= e, n;
			}
		},
		set(e) {
			Object.defineProperty(this, t, {
				configurable: !0,
				writable: !0,
				value: e
			});
		}
	}));
}
function Ne(e, t, n, r) {
	let i = ke(e, t);
	i && Object.defineProperty(i, t, {
		configurable: !0,
		get() {
			let e = {
				configurable: !0,
				writable: !0,
				enumerable: r,
				value: void 0
			};
			return Object.defineProperty(this, t, e), e.value = n(this), Object.defineProperty(this, t, e), e.value;
		},
		set(e) {
			Object.defineProperty(this, t, {
				configurable: !0,
				writable: !0,
				enumerable: r,
				value: e
			});
		}
	});
}
var Pe = "~constantCatch";
function Fe(e) {
	let t = () => e;
	return t[Pe] = !0, t;
}
// node_modules/zod/v4/core/core.js
var Ie, Le = {
	value: void 0,
	enumerable: !1
}, Re = "captureStackTrace" in Error ? Error : null;
function ze(e) {
	let t = Re;
	if (t) {
		let n = t.stackTraceLimit;
		if (typeof n == "number") {
			try {
				t.stackTraceLimit = 0;
			} catch {
				return Re = null, new e();
			}
			try {
				return new e();
			} finally {
				t.stackTraceLimit = n;
			}
		}
	}
	return new e();
}
/* @__NO_SIDE_EFFECTS__ */
function q(e, t, n, r) {
	let i = {};
	function a(e) {
		this.def = e, this.constr = d, this.traits = /* @__PURE__ */ new Set();
	}
	a.prototype = i;
	let o = n, s = o && /* @__PURE__ */ new WeakSet();
	function c(n, r) {
		if (!n._zod) {
			Le.value = new a(r);
			try {
				Object.defineProperty(n, "_zod", Le);
			} finally {
				Le.value = void 0;
			}
		} else if (n._zod.traits.has(e)) return;
		if (n._zod.traits.add(e), t(n, r), s) {
			let e = Object.getPrototypeOf(n), t = n._zod.constr.prototype, r = e;
			for (; r && r !== t;) r = Object.getPrototypeOf(r);
			let i = r ?? e;
			s.has(i) || (s.add(i), we(i, o));
		}
		let i = d.prototype;
		for (let e in i) Object.prototype.hasOwnProperty.call(i, e) && (e in n || (n[e] = i[e].bind(n)));
	}
	let l = r?.Parent ?? Object;
	class u extends l {}
	Object.defineProperty(u, "name", { value: e });
	function d(e) {
		let t = r?.Parent ? ze(u) : this;
		c(t, e);
		let n = t._zod.deferred;
		if (n) {
			for (let e of n) e();
			t._zod.deferred = void 0;
		}
		let i = globalThis.__zod_globalConfig?.postProcessor;
		return i && i(t), t;
	}
	return Object.defineProperty(d, "init", { value: c }), Object.defineProperty(d, Symbol.hasInstance, { value: (t) => r?.Parent && t instanceof r.Parent ? !0 : t?._zod?.traits?.has(e) }), Object.defineProperty(d, "name", { value: e }), d;
}
var Be = class extends Error {
	constructor() {
		super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
	}
}, Ve = class extends Error {
	constructor(e) {
		super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
	}
};
(Ie = globalThis).__zod_globalConfig ?? (Ie.__zod_globalConfig = {});
var He = globalThis.__zod_globalConfig;
function Ue(e) {
	return e && Object.assign(He, e), He;
}
// node_modules/zod/v4/core/errors.js
function We() {
	let e = this._zod;
	return e.message ??= JSON.stringify(e.def, b, 2), e.message;
}
function Ge(e) {
	this._zod.message = e;
}
var Ke = {
	get: We,
	set: Ge,
	enumerable: !0,
	configurable: !0
}, qe = {
	value: void 0,
	enumerable: !1
}, Je = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), Ye = /* @__PURE__ */ q("$ZodError", (e, t) => {
	e.name = "$ZodError", qe.value = t, Object.defineProperty(e, "issues", qe), qe.value = void 0, Object.defineProperty(e, "message", Ke);
	let n = Object.getPrototypeOf(e);
	Je.has(n) || (Je.add(n), Object.defineProperty(n, "toString", {
		configurable: !0,
		enumerable: !1,
		get() {
			let e = () => this.message;
			return Object.defineProperty(this, "toString", {
				value: e,
				configurable: !0,
				writable: !0
			}), e;
		},
		set(e) {
			Object.defineProperty(this, "toString", {
				value: e,
				configurable: !0,
				writable: !0
			});
		}
	}));
});
function Xe(e, t, n) {
	return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, {
		value: n(),
		writable: !0,
		enumerable: !0,
		configurable: !0
	}) : e[t] = n()), e[t];
}
function Ze(e, t = (e) => e.message) {
	let n = {}, r = [];
	for (let i of e.issues) i.path.length > 0 ? Xe(n, i.path[0], () => []).push(t(i)) : r.push(t(i));
	return {
		formErrors: r,
		fieldErrors: n
	};
}
function Qe(e, t = (e) => e.message) {
	let n = { _errors: [] }, r = (e, i = []) => {
		for (let a of e.issues) if (a.code === "invalid_union" && a.errors.length) a.errors.map((e) => r({ issues: e }, [...i, ...a.path]));
		else if (a.code === "invalid_key") r({ issues: a.issues }, [...i, ...a.path]);
		else if (a.code === "invalid_element") r({ issues: a.issues }, [...i, ...a.path]);
		else {
			let e = [...i, ...a.path];
			if (e.length === 0) n._errors.push(t(a));
			else {
				let r = n, i = 0;
				for (; i < e.length;) {
					let n = e[i], o = i === e.length - 1;
					if (n === "_errors") {
						o && r._errors.push(t(a)), i++;
						continue;
					}
					Object.prototype.hasOwnProperty.call(r, n) || Object.defineProperty(r, n, {
						value: { _errors: [] },
						enumerable: !0,
						writable: !0,
						configurable: !0
					});
					let s = r[n];
					o && s._errors.push(t(a)), r = s, i++;
				}
			}
		}
	};
	return r(e), n;
}
// node_modules/zod/v4/core/parse.js
function $e(e, t) {
	return {
		callee: t?.callee ?? e,
		Err: t?.Err
	};
}
var et = (e) => {
	let t = (n, r, i, a) => {
		let o = i ? {
			...i,
			async: !1
		} : { async: !1 }, s = n._zod.run({
			value: r,
			issues: []
		}, o);
		if (s instanceof Promise) throw new Be();
		if (s.issues.length) {
			let n = new ((a?.Err) ?? e)(s.issues.map((e) => ve(e, o, Ue())));
			throw I(n, a?.callee ?? t), n;
		}
		return s.value;
	};
	return t;
}, tt = (e) => {
	let t = async (n, r, i, a) => {
		let o = i ? {
			...i,
			async: !0
		} : { async: !0 }, s = n._zod.run({
			value: r,
			issues: []
		}, o);
		if (s instanceof Promise && (s = await s), s.issues.length) {
			let n = new ((a?.Err) ?? e)(s.issues.map((e) => ve(e, o, Ue())));
			throw I(n, a?.callee ?? t), n;
		}
		return s.value;
	};
	return t;
}, nt = (e) => (t, n, r) => {
	let i = r ? {
		...r,
		async: !1
	} : { async: !1 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	if (a instanceof Promise) throw new Be();
	return a.issues.length ? rt(e, a.issues, i) : {
		success: !0,
		data: a.value
	};
};
function rt(e, t, n) {
	let r;
	return {
		success: !1,
		get error() {
			return r || (r = new e(t.map((e) => ve(e, n, Ue()))), t = void 0, n = void 0), r;
		},
		set error(e) {
			r = e, t = void 0, n = void 0;
		}
	};
}
var it = (e) => async (t, n, r) => {
	let i = r ? {
		...r,
		async: !0
	} : { async: !0 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	return a instanceof Promise && (a = await a), a.issues.length ? rt(e, a.issues, i) : {
		success: !0,
		data: a.value
	};
}, at = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), ot = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), st = ((e, t, n) => {
	let r = e._zod.bag.validator;
	if (r !== void 0) {
		if (r(t) !== at) return !0;
		if (r.definite === !0 && n === void 0) return !1;
	}
	return ct(e, t, n);
});
function ct(e, t, n) {
	let r = n ? {
		...n,
		async: !1,
		abortEarly: !0
	} : {
		async: !1,
		abortEarly: !0
	}, i = e._zod.bag.fallbackRun, a;
	if (i ? (r[ot] = !0, a = i({
		value: t,
		issues: []
	}, r)) : a = e._zod.run({
		value: t,
		issues: []
	}, r), a instanceof Promise) throw new Be();
	return a.issues.length === 0;
}
var lt = async (e, t, n) => {
	let r = n ? {
		...n,
		async: !0,
		abortEarly: !0
	} : {
		async: !0,
		abortEarly: !0
	}, i = e._zod.run({
		value: t,
		issues: []
	}, r);
	return i instanceof Promise && (i = await i), i.issues.length === 0;
}, ut = (e) => {
	let t = et(e), n = (e, r, i, a) => {
		let o = i ? {
			...i,
			direction: "backward"
		} : { direction: "backward" };
		return t(e, r, o, $e(n, a));
	};
	return n;
}, dt = (e) => {
	let t = et(e), n = (e, r, i, a) => t(e, r, i, $e(n, a));
	return n;
}, ft = (e) => {
	let t = tt(e), n = async (e, r, i, a) => {
		let o = i ? {
			...i,
			direction: "backward"
		} : { direction: "backward" };
		return await t(e, r, o, $e(n, a));
	};
	return n;
}, pt = (e) => {
	let t = tt(e), n = async (e, r, i, a) => await t(e, r, i, $e(n, a));
	return n;
}, mt = (e) => (t, n, r) => {
	let i = r ? {
		...r,
		direction: "backward"
	} : { direction: "backward" };
	return nt(e)(t, n, i);
}, ht = (e) => (t, n, r) => nt(e)(t, n, r), gt = (e) => async (t, n, r) => {
	let i = r ? {
		...r,
		direction: "backward"
	} : { direction: "backward" };
	return it(e)(t, n, i);
}, _t = (e) => async (t, n, r) => it(e)(t, n, r), vt = /^[cC][0-9a-z]{6,}$/, yt = /^[0-9a-z]+$/, bt = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, xt = /^[0-9a-vA-V]{20}$/, St = /^[A-Za-z0-9]{27}$/, Ct = /^[a-zA-Z0-9_-]{21}$/;
function wt(e) {
	return RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var Tt = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Et = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, Dt = (e) => e ? RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, Ot = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, kt = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function At() {
	return new RegExp(kt, "u");
}
var jt = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Mt = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Nt = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Pt = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Ft = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, It = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, Lt = /^https?$/, Rt = /^\+[1-9]\d{6,14}$/, zt = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function Bt(e) {
	return RegExp(`^${e}$`);
}
var Vt = /*@__PURE__*/ Bt(zt);
function Ht(e) {
	let t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
	return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function Ut(e) {
	return RegExp(`^${Ht(e)}$`);
}
function Wt(e) {
	let t = ["Z"];
	e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
	let n = `${Ht({
		precision: e.precision,
		seconds: !0
	})}(?:${t.join("|")})`, r = e.local ? `${n}|${Ht({ precision: e.precision })}` : n;
	return RegExp(`^${zt}T(?:${r})$`);
}
var Gt = /^[\s\S]{0,}$/, Kt = /^-?\d+$/, qt = /^-?\d+(?:\.\d+)?$/, Jt = /^(?:true|false)$/i, Yt = /^[^A-Z]*$/, Xt = /^[^a-z]*$/, Zt = /*@__PURE__*/ q("$ZodCheck", (e, t) => {
	var n;
	e._zod ??= {}, e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
}), Qt = (e) => {
	let t = e.value;
	return !C(t) && t.length !== void 0;
}, $t = {
	number: "number",
	bigint: "bigint",
	object: "date"
}, en = /*@__PURE__*/ q("$ZodCheckLessThan", (e, t) => {
	Zt.init(e, t);
	let n = $t[typeof t.value];
	e._zod.check = (r) => {
		(t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({
			origin: $t[typeof r.value] ?? n,
			code: "too_big",
			maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
			input: r.value,
			inclusive: t.inclusive,
			inst: e,
			continue: !t.abort
		});
	};
}), tn = /*@__PURE__*/ q("$ZodCheckGreaterThan", (e, t) => {
	Zt.init(e, t);
	let n = $t[typeof t.value];
	e._zod.check = (r) => {
		(t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({
			origin: $t[typeof r.value] ?? n,
			code: "too_small",
			minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
			input: r.value,
			inclusive: t.inclusive,
			inst: e,
			continue: !t.abort
		});
	};
}), nn = /*@__PURE__*/ q("$ZodCheckMultipleOf", (e, t) => {
	Zt.init(e, t), e._zod.check = (n) => {
		if (typeof n.value != typeof t.value) throw Error("Cannot mix number and bigint in multiple_of check.");
		(typeof n.value == "bigint" ? t.value !== BigInt(0) && n.value % t.value === BigInt(0) : T(n.value, t.value) === 0) || n.issues.push({
			origin: typeof n.value,
			code: "not_multiple_of",
			divisor: t.value,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), rn = /*@__PURE__*/ q("$ZodCheckNumberFormat", (e, t) => {
	Zt.init(e, t), t.format = t.format || "float64";
	let n = t.format?.includes("int"), r = n ? "int" : "number", [i, a] = ne[t.format];
	e._zod.check = (o) => {
		let s = o.value;
		if (n) {
			if (!Number.isInteger(s)) {
				o.issues.push({
					expected: r,
					format: t.format,
					code: "invalid_type",
					continue: !1,
					input: s,
					inst: e
				});
				return;
			}
			if (!Number.isSafeInteger(s)) {
				s > 0 ? o.issues.push({
					input: s,
					code: "too_big",
					maximum: 2 ** 53 - 1,
					note: "Integers must be within the safe integer range.",
					inst: e,
					origin: r,
					inclusive: !0,
					continue: !t.abort
				}) : o.issues.push({
					input: s,
					code: "too_small",
					minimum: -(2 ** 53 - 1),
					note: "Integers must be within the safe integer range.",
					inst: e,
					origin: r,
					inclusive: !0,
					continue: !t.abort
				});
				return;
			}
		}
		s < i && o.issues.push({
			origin: "number",
			input: s,
			code: "too_small",
			minimum: i,
			inclusive: !0,
			inst: e,
			continue: !t.abort
		}), s > a && o.issues.push({
			origin: "number",
			input: s,
			code: "too_big",
			maximum: a,
			inclusive: !0,
			inst: e,
			continue: !t.abort
		});
	};
}), an = /*@__PURE__*/ q("$ZodCheckMaxLength", (e, t) => {
	var n;
	Zt.init(e, t), (n = e._zod.def).when ?? (n.when = Qt), e._zod.check = (n) => {
		let r = n.value, i = r.length;
		if ((typeof r == "string" && i > t.maximum ? be(r) : i) <= t.maximum) return;
		let a = xe(r);
		n.issues.push({
			origin: a,
			code: "too_big",
			maximum: t.maximum,
			inclusive: !0,
			input: r,
			inst: e,
			continue: !t.abort
		});
	};
}), on = /*@__PURE__*/ q("$ZodCheckMinLength", (e, t) => {
	var n;
	Zt.init(e, t), (n = e._zod.def).when ?? (n.when = Qt), e._zod.check = (n) => {
		let r = n.value, i = r.length;
		if ((typeof r == "string" && i >= t.minimum && i < t.minimum * 2 ? be(r) : i) >= t.minimum) return;
		let a = xe(r);
		n.issues.push({
			origin: a,
			code: "too_small",
			minimum: t.minimum,
			inclusive: !0,
			input: r,
			inst: e,
			continue: !t.abort
		});
	};
}), sn = /*@__PURE__*/ q("$ZodCheckLengthEquals", (e, t) => {
	var n;
	Zt.init(e, t), (n = e._zod.def).when ?? (n.when = Qt), e._zod.check = (n) => {
		let r = n.value, i = r.length, a = typeof r == "string" && i >= t.length && i <= t.length * 2 ? be(r) : i;
		if (a === t.length) return;
		let o = xe(r), s = a > t.length;
		n.issues.push({
			origin: o,
			...s ? {
				code: "too_big",
				maximum: t.length
			} : {
				code: "too_small",
				minimum: t.length
			},
			inclusive: !0,
			exact: !0,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), cn = /*@__PURE__*/ q("$ZodCheckStringFormat", (e, t) => {
	var n, r;
	Zt.init(e, t), t.pattern ? (n = e._zod).check ?? (n.check = (n) => {
		t.pattern.lastIndex = 0, t.pattern.test(n.value) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: t.format,
			input: n.value,
			...t.pattern ? { pattern: t.pattern.toString() } : {},
			inst: e,
			continue: !t.abort
		});
	}) : (r = e._zod).check ?? (r.check = () => {});
}), ln = /*@__PURE__*/ q("$ZodCheckRegex", (e, t) => {
	cn.init(e, t), e._zod.check = (n) => {
		t.pattern.lastIndex = 0, t.pattern.test(n.value) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "regex",
			input: n.value,
			pattern: t.pattern.toString(),
			inst: e,
			continue: !t.abort
		});
	};
}), un = /*@__PURE__*/ q("$ZodCheckLowerCase", (e, t) => {
	t.pattern ??= Yt, cn.init(e, t);
}), dn = /*@__PURE__*/ q("$ZodCheckUpperCase", (e, t) => {
	t.pattern ??= Xt, cn.init(e, t);
}), fn = /*@__PURE__*/ q("$ZodCheckIncludes", (e, t) => {
	Zt.init(e, t);
	let n = H(t.includes);
	t.pattern = new RegExp(typeof t.position == "number" ? `^.{${t.position},}${n}` : n), e._zod.check = (n) => {
		n.value.includes(t.includes, t.position) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "includes",
			includes: t.includes,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), pn = /*@__PURE__*/ q("$ZodCheckStartsWith", (e, t) => {
	Zt.init(e, t);
	let n = RegExp(`^${H(t.prefix)}.*`);
	t.pattern ??= n, e._zod.check = (n) => {
		n.value.startsWith(t.prefix) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "starts_with",
			prefix: t.prefix,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), mn = /*@__PURE__*/ q("$ZodCheckEndsWith", (e, t) => {
	Zt.init(e, t);
	let n = RegExp(`.*${H(t.suffix)}$`);
	t.pattern ??= n, e._zod.check = (n) => {
		n.value.endsWith(t.suffix) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "ends_with",
			suffix: t.suffix,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), hn = /*@__PURE__*/ q("$ZodCheckOverwrite", (e, t) => {
	Zt.init(e, t), e._zod.check = (e) => {
		e.value = t.tx(e.value);
	};
}), gn = class {
	constructor(e = [], t = {}) {
		this.content = [], this.indent = 0, this.args = e, this.closed = t;
	}
	indented(e) {
		this.indent += 1;
		try {
			e(this);
		} finally {
			--this.indent;
		}
	}
	write(e) {
		if (typeof e == "function") {
			e(this, { execution: "sync" }), e(this, { execution: "async" });
			return;
		}
		let t = e.split("\n").filter((e) => e), n = Math.min(...t.map((e) => e.length - e.trimStart().length)), r = t.map((e) => e.slice(n)).map((e) => " ".repeat(this.indent * 2) + e);
		for (let e of r) this.content.push(e);
	}
	compile() {
		let e = Function, t = this?.content ?? [""];
		return new e(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {\n${t.join("\n")}\n};`)(...Object.values(this.closed));
	}
}, _n = {
	major: 4,
	minor: 6,
	patch: 7
}, vn = /*@__PURE__*/ q("$ZodType", (e, t) => {
	var n;
	e ??= {}, e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = _n;
	let r = e._zod.def.checks, i = e._zod.traits.has("$ZodCheck") ? [e, ...r ?? []] : r?.length ? [...r] : [];
	for (let t of i) for (let n of t._zod.onattach) n(e);
	if (i.length === 0) (n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => {
		e._zod.run = e._zod.parse;
	});
	else {
		let t = (t, n, r) => {
			if (t.memo) return t;
			let i = fe(t), a;
			for (let o of n) {
				if (o._zod.def.when) {
					if (pe(t) || !o._zod.def.when(t)) continue;
				} else if (i) continue;
				let n = t.issues.length, s = o._zod.check(t);
				if (s instanceof Promise && r?.async === !1) throw new Be();
				if (a || s instanceof Promise) a = (a ?? Promise.resolve()).then(async () => {
					await s, t.issues.length !== n && (_e(t.issues, n, e), i ||= fe(t, n));
				});
				else {
					if (t.issues.length === n) continue;
					_e(t.issues, n, e), i ||= fe(t, n);
				}
			}
			return a ? a.then(() => t) : t;
		}, n = (n, r, a) => {
			if (fe(n)) return n.aborted = !0, n;
			let o = t(r, i, a);
			if (o instanceof Promise) {
				if (a.async === !1) throw new Be();
				return o.then((t) => e._zod.parse(t, a));
			}
			return e._zod.parse(o, a);
		};
		e._zod.run = (r, a) => {
			if (a.skipChecks) return e._zod.parse(r, a);
			if (a.direction === "backward") {
				let t = e._zod.parse({
					value: r.value,
					issues: []
				}, {
					...a,
					skipChecks: !0
				});
				return t instanceof Promise ? t.then((e) => n(e, r, a)) : n(t, r, a);
			}
			let o = e._zod.parse(r, a);
			if (o instanceof Promise) {
				if (a.async === !1) throw new Be();
				return o.then((e) => t(e, i, a));
			}
			return t(o, i, a);
		};
	}
}, {
	get "~standard"() {
		return Ee(this, "~standard", xn(this));
	},
	set "~standard"(e) {
		Te(this, "~standard", e);
	}
}), yn = (e, t) => e.issues.length ? { issues: e.issues.map((e) => ve(e, t, Ue())) } : { value: e.value };
async function bn(e, t) {
	let n = { async: !0 };
	return yn(await e._zod.run({
		value: t,
		issues: []
	}, n), n);
}
function xn(e) {
	return {
		validate: (t) => {
			let n = { async: !1 };
			try {
				let r = e._zod.run({
					value: t,
					issues: []
				}, n);
				if (!(r instanceof Promise)) return yn(r, n);
			} catch {}
			return bn(e, t);
		},
		vendor: "zod",
		version: 1
	};
}
var Sn = /*@__PURE__*/ q("$ZodString", (e, t) => {
	vn.init(e, t), e._zod.pattern = t.pattern ?? Gt, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = String(n.value);
		} catch {}
		return typeof n.value == "string" || n.issues.push({
			expected: "string",
			code: "invalid_type",
			input: n.value,
			inst: e
		}), n;
	};
}), J = /*@__PURE__*/ q("$ZodStringFormat", (e, t) => {
	cn.init(e, t), Sn.init(e, t);
}), Cn = /*@__PURE__*/ q("$ZodGUID", (e, t) => {
	t.pattern ??= Et, J.init(e, t);
}), wn = /*@__PURE__*/ q("$ZodUUID", (e, t) => {
	if (t.version) {
		let e = {
			v1: 1,
			v2: 2,
			v3: 3,
			v4: 4,
			v5: 5,
			v6: 6,
			v7: 7,
			v8: 8
		}[t.version];
		if (e === void 0) throw Error(`Invalid UUID version: "${t.version}"`);
		t.pattern ??= Dt(e);
	} else t.pattern ??= Dt();
	J.init(e, t);
}), Tn = /*@__PURE__*/ q("$ZodEmail", (e, t) => {
	t.pattern ??= Ot, J.init(e, t);
});
function En(e) {
	try {
		return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
	} catch {
		return !1;
	}
}
function Dn(e, t) {
	return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? En(e) || 2 : On(e, t);
}
function On(e, t) {
	if (!t.normalize && t.protocol?.source === Lt.source && !/^https?:\/\//i.test(e)) return 1;
	try {
		if (typeof URL < "u") {
			let t = URL;
			if (typeof t.parse == "function") return t.parse(e) ?? 2;
		}
		return new URL(e);
	} catch {
		return 2;
	}
}
var kn = /[\t\n\r]/g;
function An(e) {
	return e.replace(kn, "");
}
function jn(e, t) {
	return t.lastIndex = 0, t.test(e.hostname);
}
function Mn(e, t) {
	return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var Nn = /*@__PURE__*/ q("$ZodURL", (e, t) => {
	J.init(e, t), e._zod.check = (n) => {
		try {
			let r = n.value.trim(), i = Dn(r, t);
			if (i === 1) {
				n.issues.push({
					code: "invalid_format",
					format: "url",
					note: "Invalid URL format",
					input: n.value,
					inst: e,
					continue: !t.abort
				});
				return;
			}
			if (i === 2) {
				n.issues.push({
					code: "invalid_format",
					format: "url",
					input: n.value,
					inst: e,
					continue: !t.abort
				});
				return;
			}
			if (i === !0) {
				n.value = An(r);
				return;
			}
			t.hostname && !jn(i, t.hostname) && n.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid hostname",
				pattern: t.hostname.source,
				input: n.value,
				inst: e,
				continue: !t.abort
			}), t.protocol && !Mn(i, t.protocol) && n.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid protocol",
				pattern: t.protocol.source,
				input: n.value,
				inst: e,
				continue: !t.abort
			}), n.value = t.normalize ? i.href : An(r);
			return;
		} catch {
			n.issues.push({
				code: "invalid_format",
				format: "url",
				input: n.value,
				inst: e,
				continue: !t.abort
			});
		}
	};
}), Pn = /*@__PURE__*/ q("$ZodEmoji", (e, t) => {
	t.pattern ??= At(), J.init(e, t);
}), Fn = /*@__PURE__*/ q("$ZodNanoID", (e, t) => {
	if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw Error(`Invalid nanoid length: ${t.length}`);
	t.pattern ??= t.length === void 0 ? Ct : wt(t.length), J.init(e, t);
}), In = /*@__PURE__*/ q("$ZodCUID", (e, t) => {
	t.pattern ??= vt, J.init(e, t);
}), Ln = /*@__PURE__*/ q("$ZodCUID2", (e, t) => {
	t.pattern ??= yt, J.init(e, t);
}), Rn = /*@__PURE__*/ q("$ZodULID", (e, t) => {
	t.pattern ??= bt, J.init(e, t);
}), zn = /*@__PURE__*/ q("$ZodXID", (e, t) => {
	t.pattern ??= xt, J.init(e, t);
}), Bn = /*@__PURE__*/ q("$ZodKSUID", (e, t) => {
	t.pattern ??= St, J.init(e, t);
}), Vn = /*@__PURE__*/ q("$ZodISODateTime", (e, t) => {
	t.pattern ??= Wt(t), J.init(e, t);
}), Hn = /*@__PURE__*/ q("$ZodISODate", (e, t) => {
	t.pattern ??= Vt, J.init(e, t);
}), Un = /*@__PURE__*/ q("$ZodISOTime", (e, t) => {
	t.pattern ??= Ut(t), J.init(e, t);
}), Wn = /*@__PURE__*/ q("$ZodISODuration", (e, t) => {
	t.pattern ??= Tt, J.init(e, t);
}), Gn = /*@__PURE__*/ q("$ZodIPv4", (e, t) => {
	t.pattern ??= jt, J.init(e, t);
}), Kn = /^[0-9a-fA-F:.]+$/;
function qn(e) {
	return Kn.test(e) ? En(`http://[${e}]`) : !1;
}
var Jn = /*@__PURE__*/ q("$ZodIPv6", (e, t) => {
	t.pattern ??= Mt, J.init(e, t), e._zod.check = (n) => {
		qn(n.value) || n.issues.push({
			code: "invalid_format",
			format: "ipv6",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Yn = /*@__PURE__*/ q("$ZodCIDRv4", (e, t) => {
	t.pattern ??= Nt, J.init(e, t);
});
function Xn(e) {
	let t = e.split("/");
	if (t.length !== 2) return !1;
	let [n, r] = t;
	if (!r) return !1;
	let i = Number(r);
	return `${i}` !== r || i < 0 || i > 128 ? !1 : qn(n);
}
var Zn = /*@__PURE__*/ q("$ZodCIDRv6", (e, t) => {
	t.pattern ??= Pt, J.init(e, t), e._zod.check = (n) => {
		Xn(n.value) || n.issues.push({
			code: "invalid_format",
			format: "cidrv6",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
});
function Qn(e) {
	if (e === "") return !0;
	if (/\s/.test(e) || e.length % 4 != 0) return !1;
	try {
		return atob(e), !0;
	} catch {
		return !1;
	}
}
var $n = /^[0-9a-zA-Z+/]*={0,2}$/, er = /*@__PURE__*/ q("$ZodBase64", (e, t) => {
	t.pattern ??= $n, J.init(e, t), e._zod.check = (n) => {
		Qn(n.value) || n.issues.push({
			code: "invalid_format",
			format: "base64",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), tr = /^[A-Za-z0-9_-]*$/;
function nr(e) {
	if (!tr.test(e)) return !1;
	let t = e.replace(/[-_]/g, (e) => e === "-" ? "+" : "/");
	return Qn(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var rr = /*@__PURE__*/ q("$ZodBase64URL", (e, t) => {
	t.pattern ??= tr, J.init(e, t), e._zod.check = (n) => {
		nr(n.value) || n.issues.push({
			code: "invalid_format",
			format: "base64url",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), ir = /*@__PURE__*/ q("$ZodE164", (e, t) => {
	t.pattern ??= Rt, J.init(e, t);
});
function ar(e, t = null) {
	try {
		let n = e.split(".");
		if (n.length !== 3) return !1;
		let [r] = n;
		if (!r) return !1;
		let i = JSON.parse(atob(r));
		return !("typ" in i && i?.typ !== "JWT" || !i.alg || t && (!("alg" in i) || i.alg !== t));
	} catch {
		return !1;
	}
}
var or = /*@__PURE__*/ q("$ZodJWT", (e, t) => {
	J.init(e, t), e._zod.check = (n) => {
		ar(n.value, t.alg) || n.issues.push({
			code: "invalid_format",
			format: "jwt",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), sr = /*@__PURE__*/ q("$ZodNumber", (e, t) => {
	vn.init(e, t), e._zod.pattern = qt, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = Number(n.value);
		} catch {}
		let i = n.value;
		if (typeof i == "number" && !Number.isNaN(i) && Number.isFinite(i)) return n;
		let a = typeof i == "number" ? Number.isNaN(i) ? "NaN" : Number.isFinite(i) ? void 0 : String(i) : void 0;
		return n.issues.push({
			expected: "number",
			code: "invalid_type",
			input: i,
			inst: e,
			...a ? { received: a } : {}
		}), n;
	};
}), cr = /*@__PURE__*/ q("$ZodNumberFormat", (e, t) => {
	rn.init(e, t), sr.init(e, t);
}), lr = /*@__PURE__*/ q("$ZodBoolean", (e, t) => {
	vn.init(e, t), e._zod.pattern = Jt, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = !!n.value;
		} catch {}
		let i = n.value;
		return typeof i == "boolean" || n.issues.push({
			expected: "boolean",
			code: "invalid_type",
			input: i,
			inst: e
		}), n;
	};
}), ur = /*@__PURE__*/ q("$ZodUnknown", (e, t) => {
	vn.init(e, t), e._zod.parse = (e) => e;
}), dr = /*@__PURE__*/ q("$ZodNever", (e, t) => {
	vn.init(e, t), e._zod.parse = (t, n) => (t.issues.push({
		expected: "never",
		code: "invalid_type",
		input: t.value,
		inst: e
	}), t);
});
function fr(e, t) {
	let n = ge(e._zod.def.checks);
	if (!n.length) return;
	let r = Math.min(...n.map((e) => e[0])), i = e._zod.parse;
	e._zod.parse = (n, a) => {
		let o = t(n.value);
		if (o > r && !a?.skipChecks && a?.direction !== "backward") {
			for (let [t, r] of ge(e._zod.def.checks)) if (o > t && r._zod.def.when(n)) {
				let t = n.issues.length;
				return r._zod.check(n), n.issues[t].continue = !1, _e(n.issues, t, e), n;
			}
		}
		return i(n, a);
	};
}
var pr = (e) => Array.isArray(e) ? e.length : -1;
function mr(e, t, n) {
	e.issues.length && t.issues.push(...me(n, e.issues)), t.value[n] = e.value;
}
var hr = /*@__PURE__*/ q("$ZodArray", (e, t) => {
	vn.init(e, t);
	let n = He.memoizer;
	n?.attach(e), e._zod.parse = (r, i) => {
		let a = r.value;
		if (!Array.isArray(a)) return r.issues.push({
			expected: "array",
			code: "invalid_type",
			input: a,
			inst: e
		}), r;
		r.value = n ? n.alloc(e, r, Array(a.length), i) : Array(a.length);
		let o = [], s = i?.abortEarly;
		for (let e = 0; e < a.length; e++) {
			let n = a[e], c = t.element._zod.run({
				value: n,
				issues: []
			}, i);
			if (c instanceof Promise) o.push(c.then((t) => mr(t, r, e)));
			else if (mr(c, r, e), s && c.issues.length !== 0 && fe(c)) break;
		}
		return o.length ? Promise.all(o).then(() => r) : r;
	}, fr(e, pr);
});
function gr(e, t, n, r, i, a) {
	let o = n in r, s = a === "optional";
	if (o || !s || i !== "optional") {
		if (e.issues.length) {
			if (i !== void 0 && s && !o) return;
			t.issues.push(...me(n, e.issues));
		}
		!o && i === void 0 ? e.issues.length || t.issues.push({
			code: "invalid_type",
			expected: "nonoptional",
			input: void 0,
			path: [n]
		}) : e.value === void 0 ? (o || i === "defaulted" && !s) && (t.value[n] = void 0) : t.value[n] = e.value;
	}
}
var _r = [];
function vr(e) {
	let t = Object.keys(e.shape), n = Object.getOwnPropertySymbols(e.shape), r = n.length ? n : _r, i = r.length ? [...t, ...r] : t;
	for (let t of i) if (!e.shape?.[t]?._zod?.traits?.has("$ZodType")) throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`);
	let a = te(e.shape);
	return {
		...e,
		allKeys: i,
		symbolKeys: r,
		keySet: new Set(t),
		numKeys: t.length,
		optionalKeys: new Set(a)
	};
}
function yr(e, t, n, r, i, a, o) {
	let s = [], c = i.keySet, l = i.catchall._zod, u = l.def.type, d = l.optin, f = l.optout, p = 0;
	for (let i in t) {
		if (o && n.issues.length !== p) {
			if (fe(n, p)) break;
			p = n.issues.length;
		}
		if (c.has(i)) continue;
		if (i === "__proto__") {
			u === "never" && s.push(i);
			continue;
		}
		if (u === "never") {
			s.push(i);
			continue;
		}
		let a = l.run({
			value: t[i],
			issues: []
		}, r);
		a instanceof Promise ? e.push(a.then((e) => gr(e, n, i, t, d, f))) : gr(a, n, i, t, d, f);
	}
	return s.length && n.issues.push({
		code: "unrecognized_keys",
		keys: s,
		input: t,
		inst: a,
		continue: !0
	}), e.length ? Promise.all(e).then(() => n) : n;
}
var br = /*@__PURE__*/ q("$ZodObject", (e, t) => {
	vn.init(e, t);
	let n = Object.getOwnPropertyDescriptor(t, "shape"), r = n?.get ? n.get.raw : t.shape ?? {};
	if (r) {
		let e = () => {
			let n = { ...r };
			return Object.defineProperty(t, "shape", { value: n }), e.raw = n, n;
		};
		e.raw = r, Object.defineProperty(t, "shape", { get: e });
	}
	let i = S(() => vr(t));
	K(e, "propValues", (e) => {
		let t = e.def.shape, n = {};
		for (let e in t) {
			let r = t[e]._zod;
			if (r.values) {
				Object.prototype.hasOwnProperty.call(n, e) || E(n, e, /* @__PURE__ */ new Set());
				for (let t of r.values) n[e].add(t);
				r.optin !== void 0 && n[e].add(void 0);
			}
		}
		return n;
	});
	let a = L, o = t.catchall, s, c = He.memoizer;
	c?.attach(e), e._zod.parse = (t, n) => {
		s ??= i.value;
		let r = t.value;
		if (!a(r)) return t.issues.push({
			expected: "object",
			code: "invalid_type",
			input: r,
			inst: e
		}), t;
		t.value = c ? c.alloc(e, t, {}, n) : {};
		let l = [], u = s.shape, d = n?.abortEarly, f = t.issues.length;
		for (let e of s.allKeys) {
			if (d && t.issues.length !== f) {
				if (fe(t, f)) break;
				f = t.issues.length;
			}
			if (e === "__proto__") continue;
			let i = u[e], a = i._zod.optin, o = i._zod.optout, s = i._zod.run({
				value: r[e],
				issues: []
			}, n);
			s instanceof Promise ? l.push(s.then((n) => gr(n, t, e, r, a, o))) : gr(s, t, e, r, a, o);
		}
		return o ? yr(l, r, t, n, i.value, e, d === !0) : l.length ? Promise.all(l).then(() => t) : t;
	};
}), xr = /*@__PURE__*/ q("$ZodObjectJIT", (e, t) => {
	br.init(e, t);
	let n = e._zod.parse, r = S(() => vr(t)), i = He.memoizer, a = (t) => {
		let n = r.value, a = n.symbolKeys, o = new gn(["payload", "ctx"], {
			shape: t,
			inst: e,
			memo: i,
			syms: a
		}), s = (e) => `shape[${e}]._zod.run({ value: input[${e}], issues: [] }, ctx)`, c = (e, t) => `
          let ${e}_ab = false;
          for (let i = 0; i < ${e}.issues.length; i++) {
            const iss = ${e}.issues[i];
            iss.path = iss.path ? [${t}, ...iss.path] : [${t}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${e}_ab = true;
          }
          if (${e}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
		o.write("const input = payload.value;");
		let l = Object.create(null), u = 0;
		for (let e of n.allKeys) l[e] = `key_${u++}`;
		o.write(i ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
		for (let e of n.allKeys) {
			if (e === "__proto__") continue;
			let n = l[e], r = typeof e == "symbol" ? `syms[${a.indexOf(e)}]` : P(e), i = `${r} in input`, u = t[e], d = u?._zod?.optin, f = d !== void 0, p = u?._zod?.optout === "optional";
			if (o.write(`const ${n} = ${s(r)};`), f && p) {
				let e = d === "optional" ? `${n}_present` : `${n}.value !== undefined || ${n}_present`;
				o.write(`
        const ${n}_present = ${i};
        if (!${n}.issues.length || ${n}_present) {
          if (${n}.issues.length) {${c(n, r)}
          }

          if (${e}) {
            newResult[${r}] = ${n}.value;
          }
        }

      `);
			} else f ? (o.write(`
        if (${n}.issues.length) {${c(n, r)}
        }
      `), d === "defaulted" ? o.write(`newResult[${r}] = ${n}.value;`) : o.write(`
        if (${n}.value !== undefined || ${i}) {
          newResult[${r}] = ${n}.value;
        }
      `)) : o.write(`
        const ${n}_present = ${i};
        if (${n}.issues.length) {${c(n, r)}
        }
        if (!${n}_present && !${n}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${r}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${n}_present) {
          newResult[${r}] = ${n}.value;
        }

      `);
		}
		return o.write("payload.value = newResult;"), o.write("return payload;"), o.compile();
	}, o, s = L, c = !He.jitless, l = c && R.value, u = t.catchall, d;
	e._zod.parse = (i, f) => {
		d ??= r.value;
		let p = i.value;
		return s(p) ? c && l && f?.async === !1 && f.jitless !== !0 ? (o ||= a(t.shape), i = o(i, f), u ? yr([], p, i, f, d, e, f?.abortEarly === !0) : i) : n(i, f) : (i.issues.push({
			expected: "object",
			code: "invalid_type",
			input: p,
			inst: e
		}), i);
	};
});
function Sr(e, t, n, r) {
	for (let n of e) if (n.issues.length === 0) return t.value = n.value, t;
	let i = e.filter((e) => !fe(e));
	return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
		code: "invalid_union",
		input: t.value,
		inst: n,
		errors: e.map((e) => e.issues.map((e) => ve(e, r, Ue())))
	}), t);
}
var Cr = /*@__PURE__*/ q("$ZodUnion", (e, t) => {
	vn.init(e, t), K(e, "optin", (e) => e.def.options.some((e) => e._zod.optin === "defaulted") ? "defaulted" : e.def.options.some((e) => e._zod.optin !== void 0) ? "optional" : void 0), K(e, "optout", (e) => e.def.options.some((e) => e._zod.optout === "optional") ? "optional" : void 0), K(e, "values", (e) => {
		if (e.def.options.every((e) => e._zod.values)) return new Set(e.def.options.flatMap((e) => Array.from(e._zod.values)));
	}), K(e, "pattern", (e) => {
		if (e.def.options.every((e) => e._zod.pattern)) {
			let t = e.def.options.map((e) => e._zod.pattern);
			return RegExp(`^(${t.map((e) => w(e.source)).join("|")})$`);
		}
	});
	let n = t.options.length === 1 ? t.options[0]._zod.run : null;
	e._zod.parse = (r, i) => {
		if (n) return n(r, i);
		let a = !1, o = [];
		for (let e of t.options) {
			let t = e._zod.run({
				value: r.value,
				issues: []
			}, i);
			if (t instanceof Promise) o.push(t), a = !0;
			else {
				if (t.issues.length === 0) return t;
				o.push(t);
			}
		}
		return a ? Promise.all(o).then((t) => Sr(t, r, e, i)) : Sr(o, r, e, i);
	};
}), wr = /*@__PURE__*/ q("$ZodIntersection", (e, t) => {
	vn.init(e, t), e._zod.parse = (e, n) => {
		let r = e.value, i = t.left._zod.run({
			value: r,
			issues: []
		}, n), a = t.right._zod.run({
			value: r,
			issues: []
		}, n);
		return i instanceof Promise || a instanceof Promise ? Promise.all([i, a]).then(([t, n]) => Er(e, t, n)) : Er(e, i, a);
	};
});
function Tr(e, t) {
	if (e === t || e instanceof Date && t instanceof Date && +e == +t) return {
		valid: !0,
		data: e
	};
	if (z(e) && z(t)) {
		let n = Object.keys(t), r = Object.keys(e).filter((e) => n.indexOf(e) !== -1), i = {
			...e,
			...t
		};
		Object.prototype.hasOwnProperty.call(i, "__proto__") && delete i.__proto__;
		for (let n of r) {
			if (n === "__proto__") continue;
			let r = Tr(e[n], t[n]);
			if (!r.valid) return {
				valid: !1,
				mergeErrorPath: [n, ...r.mergeErrorPath]
			};
			i[n] = r.data;
		}
		return {
			valid: !0,
			data: i
		};
	}
	if (Array.isArray(e) && Array.isArray(t)) {
		if (e.length !== t.length) return {
			valid: !1,
			mergeErrorPath: []
		};
		let n = [];
		for (let r = 0; r < e.length; r++) {
			let i = Tr(e[r], t[r]);
			if (!i.valid) return {
				valid: !1,
				mergeErrorPath: [r, ...i.mergeErrorPath]
			};
			n.push(i.data);
		}
		return {
			valid: !0,
			data: n
		};
	}
	return {
		valid: !1,
		mergeErrorPath: []
	};
}
function Er(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i, a = /* @__PURE__ */ new Map(), o = (e, t) => {
		let n;
		if (e.code === "unrecognized_keys" && !e.path?.length) i ??= e, n = e.keys;
		else if (e.code === "invalid_key" && e.origin === "record" && e.path?.length === 1) {
			let t = String(e.path[0]);
			a.has(t) || a.set(t, e), n = [t];
		} else return !1;
		for (let e of n) r.has(e) || r.set(e, {}), r.get(e)[t] = !0;
		return !0;
	};
	for (let n of t.issues) o(n, "l") || e.issues.push(n);
	for (let t of n.issues) o(t, "r") || e.issues.push(t);
	let s = [...r].filter(([, e]) => e.l && e.r).map(([e]) => e);
	if (s.length) {
		let t = i ? s.filter((e) => i.keys.includes(e)) : [];
		t.length && e.issues.push({
			...i,
			keys: t
		});
		for (let n of s) !t.includes(n) && a.has(n) && e.issues.push(a.get(n));
	}
	let c = Tr(t.value, n.value);
	if (!c.valid) {
		if (fe(e)) return e;
		throw Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`);
	}
	return e.value = c.data, e;
}
var Dr = /*@__PURE__*/ q("$ZodRecord", (e, t) => {
	vn.init(e, t);
	let n = He.memoizer;
	n?.attach(e), e._zod.parse = (r, i) => {
		let a = r.value;
		if (!z(a)) return r.issues.push({
			expected: "record",
			code: "invalid_type",
			input: a,
			inst: e
		}), r;
		let o = [], s = t.keyType._zod.values;
		if (s && !t.partial) {
			r.value = n ? n.alloc(e, r, {}, i) : {};
			let c = /* @__PURE__ */ new Set();
			for (let n of s) if (typeof n == "string" || typeof n == "number" || typeof n == "symbol") {
				if (c.add(typeof n == "number" ? n.toString() : n), n === "__proto__") continue;
				let s = t.keyType._zod.run({
					value: n,
					issues: []
				}, i);
				if (s instanceof Promise) throw Error("Async schemas not supported in object keys currently");
				if (s.issues.length) {
					r.issues.push({
						code: "invalid_key",
						origin: "record",
						issues: s.issues.map((e) => ve(e, i, Ue())),
						input: n,
						path: [n],
						inst: e
					});
					continue;
				}
				let l = s.value;
				if (l === "__proto__") continue;
				let u = t.valueType._zod.run({
					value: a[n],
					issues: []
				}, i);
				u instanceof Promise ? o.push(u.then((e) => {
					e.issues.length && r.issues.push(...me(n, e.issues)), r.value[l] = e.value;
				})) : (u.issues.length && r.issues.push(...me(n, u.issues)), r.value[l] = u.value);
			}
			let l;
			for (let e in a) if (!c.has(e)) {
				if (t.mode === "loose") {
					if (e === "__proto__") continue;
					r.value[e] = a[e];
				} else l ??= [], l.push(e);
			}
			l && l.length > 0 && r.issues.push({
				code: "unrecognized_keys",
				input: a,
				inst: e,
				keys: l,
				continue: !0
			});
		} else {
			r.value = n ? n.alloc(e, r, {}, i) : {};
			let c;
			for (let n of Reflect.ownKeys(a)) {
				if (n === "__proto__" || !Object.prototype.propertyIsEnumerable.call(a, n)) continue;
				let l = t.keyType._zod.run({
					value: n,
					issues: []
				}, i);
				if (l instanceof Promise) throw Error("Async schemas not supported in object keys currently");
				if (typeof n == "string" && qt.test(n) && l.issues.length) {
					let e = t.keyType._zod.run({
						value: Number(n),
						issues: []
					}, i);
					if (e instanceof Promise) throw Error("Async schemas not supported in object keys currently");
					e.issues.length === 0 && (l = e);
				}
				if (l.issues.length) {
					t.mode === "loose" ? r.value[n] = a[n] : s ? (c ??= [], c.push(n)) : r.issues.push({
						code: "invalid_key",
						origin: "record",
						issues: l.issues.map((e) => ve(e, i, Ue())),
						input: n,
						path: [n],
						inst: e
					});
					continue;
				}
				let u = l.value;
				if (u === "__proto__") continue;
				let d = t.valueType._zod.run({
					value: a[n],
					issues: []
				}, i);
				d instanceof Promise ? o.push(d.then((e) => {
					e.issues.length && r.issues.push(...me(n, e.issues)), r.value[u] = e.value;
				})) : (d.issues.length && r.issues.push(...me(n, d.issues)), r.value[u] = d.value);
			}
			c && c.length > 0 && r.issues.push({
				code: "unrecognized_keys",
				input: a,
				inst: e,
				keys: c,
				continue: !0
			});
		}
		return o.length ? Promise.all(o).then(() => r) : r;
	};
}), Or = /*@__PURE__*/ q("$ZodEnum", (e, t) => {
	vn.init(e, t);
	let n = v(t.entries), r = new Set(n);
	e._zod.values = r, K(e, "pattern", (e) => {
		let t = v(e.def.entries).filter((e) => V.has(typeof e));
		return RegExp(t.length ? `^(${t.map((e) => H(e.toString())).join("|")})$` : "^[^\\s\\S]$");
	}), e._zod.parse = (t, i) => {
		let a = t.value;
		return r.has(a) || t.issues.push({
			code: "invalid_value",
			values: n,
			input: a,
			inst: e
		}), t;
	};
}), kr = /*@__PURE__*/ q("$ZodTransform", (e, t) => {
	vn.init(e, t), e._zod.optin = "optional", He.memoizer?.guard(e), e._zod.parse = (n, r) => {
		if (r.direction === "backward") throw new Ve(e.constructor.name);
		let i = t.transform(n.value, n);
		if (r.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((e) => (n.value = e, n));
		if (i instanceof Promise) throw new Be();
		return n.value = i, n;
	};
});
function Ar(e, t) {
	return e.value = t.issues.length ? void 0 : t.value, e;
}
var jr = /*@__PURE__*/ q("$ZodOptional", (e, t) => {
	vn.init(e, t), K(e, "optin", (e) => e.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", K(e, "values", (e) => {
		let t = e.def.innerType._zod.values;
		return t ? /* @__PURE__ */ new Set([...t, void 0]) : void 0;
	}), K(e, "pattern", (e) => {
		let t = e.def.innerType._zod.pattern;
		return t ? RegExp(`^(${w(t.source)})?$`) : void 0;
	}), e._zod.parse = (e, n) => {
		if (e.value === void 0) {
			if (t.innerType._zod.optin !== "defaulted") return e;
			let r = t.innerType._zod.run({
				value: e.value,
				issues: []
			}, n);
			return r instanceof Promise ? r.then((t) => Ar(e, t)) : Ar(e, r);
		}
		return t.innerType._zod.run(e, n);
	};
}), Mr = /*@__PURE__*/ q("$ZodExactOptional", (e, t) => {
	jr.init(e, t), K(e, "values", (e) => e.def.innerType._zod.values), K(e, "pattern", (e) => e.def.innerType._zod.pattern), e._zod.parse = (e, n) => t.innerType._zod.run(e, n);
}), Nr = /*@__PURE__*/ q("$ZodNullable", (e, t) => {
	vn.init(e, t), K(e, "optin", (e) => e.def.innerType._zod.optin), K(e, "optout", (e) => e.def.innerType._zod.optout), K(e, "pattern", (e) => {
		let t = e.def.innerType._zod.pattern;
		return t ? RegExp(`^(${w(t.source)}|null)$`) : void 0;
	}), K(e, "values", (e) => e.def.innerType._zod.values ? /* @__PURE__ */ new Set([...e.def.innerType._zod.values, null]) : void 0), e._zod.parse = (e, n) => e.value === null ? e : t.innerType._zod.run(e, n);
}), Pr = /*@__PURE__*/ q("$ZodDefault", (e, t) => {
	vn.init(e, t), e._zod.optin = "defaulted", K(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		if (e.value === void 0) return e.value = t.defaultValue, e;
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => Fr(e, t)) : Fr(r, t);
	};
});
function Fr(e, t) {
	return e.value === void 0 && (e.value = t.defaultValue), e;
}
var Ir = /*@__PURE__*/ q("$ZodPrefault", (e, t) => {
	vn.init(e, t), e._zod.optin = "defaulted", K(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => (n.direction === "backward" || e.value === void 0 && (e.value = t.defaultValue), t.innerType._zod.run(e, n));
}), Lr = /*@__PURE__*/ q("$ZodNonOptional", (e, t) => {
	vn.init(e, t), K(e, "values", (e) => {
		let t = e.def.innerType._zod.values;
		return t ? new Set([...t].filter((e) => e !== void 0)) : void 0;
	}), e._zod.parse = (n, r) => {
		let i = t.innerType._zod.run(n, r);
		return i instanceof Promise ? i.then((t) => Rr(t, e)) : Rr(i, e);
	};
});
function Rr(e, t) {
	return !e.issues.length && e.value === void 0 && e.issues.push({
		code: "invalid_type",
		expected: "nonoptional",
		input: e.value,
		inst: t
	}), e;
}
function zr(e, t, n, r) {
	return t.issues.length ? (e.value = n.catchValue({
		...t,
		value: e.value,
		error: { issues: t.issues.map((e) => ve(e, r, Ue())) },
		input: e.value
	}), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var Br = /*@__PURE__*/ q("$ZodCatch", (e, t) => {
	vn.init(e, t), K(e, "optin", (e) => e.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), K(e, "optout", (e) => e.def.innerType._zod.optout), K(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		let r = t.innerType._zod.run({
			value: e.value,
			issues: []
		}, n);
		return r instanceof Promise ? r.then((r) => zr(e, r, t, n)) : zr(e, r, t, n);
	};
}), Vr = /*@__PURE__*/ q("$ZodPipe", (e, t) => {
	vn.init(e, t), K(e, "values", (e) => e.def.in._zod.values), K(e, "optin", (e) => e.def.in._zod.optin), K(e, "optout", (e) => e.def.out._zod.optout), K(e, "propValues", (e) => e.def.in._zod.propValues), e._zod.parse = (e, n) => {
		if (n.direction === "backward") {
			let r = t.out._zod.run(e, n);
			return r instanceof Promise ? r.then((e) => Hr(e, t.in, n)) : Hr(r, t.in, n);
		}
		let r = t.in._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => Hr(e, t.out, n)) : Hr(r, t.out, n);
	};
});
function Hr(e, t, n) {
	return e.issues.some((e) => e.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({
		value: e.value,
		issues: e.issues
	}, n);
}
var Ur = /*@__PURE__*/ q("$ZodReadonly", (e, t) => {
	vn.init(e, t), K(e, "propValues", (e) => e.def.innerType._zod.propValues), K(e, "values", (e) => e.def.innerType._zod.values), K(e, "optin", (e) => e.def.innerType?._zod?.optin), K(e, "optout", (e) => e.def.innerType?._zod?.optout), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then(Wr) : Wr(r);
	};
});
function Wr(e) {
	return e.memo || (e.value = Object.freeze(e.value)), e;
}
var Gr = /*@__PURE__*/ q("$ZodCustom", (e, t) => {
	Zt.init(e, t), vn.init(e, t), e._zod.parse = (e, t) => e, e._zod.check = (n) => {
		let r = n.value, i = t.fn(r);
		if (i instanceof Promise) return i.then((t) => Kr(t, n, r, e));
		Kr(i, n, r, e);
	};
});
function Kr(e, t, n, r) {
	if (!e) {
		let e = {
			code: "custom",
			input: n,
			inst: r,
			path: [...r._zod.def.path ?? []],
			continue: !r._zod.def.abort
		};
		r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(Ce(e));
	}
}
// node_modules/zod/v4/core/memoizer.js
var qr = class extends Error {
	constructor() {
		super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
	}
}, Jr = "~memo", Yr = [];
function Xr(e) {
	return typeof e == "object" && !!e;
}
function Zr(e) {
	return e.map((e) => e.path ? {
		...e,
		path: e.path.slice()
	} : { ...e });
}
var Qr = /*@__PURE__*/ new WeakMap(), $r = 0, ei = 1, ti = 2;
function ni(e, t, n) {
	let r = Qr.get(e);
	if (r !== void 0) return r ? ti : $r;
	if (t.has(e)) return ti;
	t.add(e);
	let i = $r, a = (e) => {
		if (i !== ti && e?._zod) {
			let r = ni(e, t, n);
			r > i && (i = r);
		}
	}, o = (e, r) => {
		let i = $r;
		for (let a of Reflect.ownKeys(e)) {
			let o = Object.getOwnPropertyDescriptor(e, a);
			if (r && !o.enumerable) continue;
			let s = o.get ? ei : o.value?._zod ? ni(o.value, t, n) : $r;
			s > i && (i = s);
		}
		return i;
	}, s = (e) => {
		e > i && (i = e);
	}, c = e._zod.def;
	switch (c.type) {
		case "object": {
			let e = D(c);
			s(e ? o(e, !0) : ei), a(c.catchall);
			break;
		}
		case "array":
			a(c.element);
			break;
		case "tuple":
			for (let e of c.items) a(e);
			a(c.rest);
			break;
		case "record":
		case "map":
			a(c.keyType), a(c.valueType);
			break;
		case "set":
			a(c.valueType);
			break;
		case "union":
			for (let e of c.options) a(e);
			break;
		case "intersection":
			a(c.left), a(c.right);
			break;
		case "optional":
		case "nullable":
		case "default":
		case "prefault":
		case "catch":
		case "readonly":
		case "nonoptional":
		case "promise":
		case "success":
			a(c.innerType);
			break;
		case "pipe":
			a(c.in), a(c.out);
			break;
		case "function":
			a(c.input), a(c.output);
			break;
		case "lazy": {
			let r = c._cachedInner ?? (n ? e._zod.innerType : void 0);
			s(r ? ni(r, t, !1) : ei);
			break;
		}
		case "template_literal":
		case "string":
		case "number":
		case "int":
		case "boolean":
		case "bigint":
		case "symbol":
		case "undefined":
		case "null":
		case "void":
		case "never":
		case "any":
		case "unknown":
		case "date":
		case "nan":
		case "enum":
		case "literal":
		case "file":
		case "transform":
		case "custom": break;
		default: for (let e in c) {
			let t = Object.getOwnPropertyDescriptor(c, e);
			if (!t || t.get) continue;
			let n = t.value;
			if (n && typeof n == "object") {
				if (n._zod) a(n);
				else if (Array.isArray(n)) for (let e of n) a(e);
			}
		}
	}
	return t.delete(e), ri(e, i);
}
function ri(e, t) {
	return t !== ei && Qr.set(e, t === ti), t;
}
function ii(e, t) {
	let n = e.buckets.get(t);
	return n || (n = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, n)), n;
}
var ai, oi = [], si = {
	alloc(e, t, n) {
		let r = ai;
		if (!r) return n;
		ai = void 0;
		let i = {
			value: n,
			issues: null
		};
		return r.set(t.value, i), oi.push(i), n;
	},
	guard(e) {
		var t;
		(t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
			let t = e._zod.parse, n = (e, n) => {
				if (n.direction !== "backward" && li(n, e.value)) throw new qr();
				return t(e, n);
			};
			e._zod.parse = n, e._zod.run === t && (e._zod.run = n);
		});
	},
	attach(e) {
		var t;
		let n, r = !1, i, a;
		(t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
			let t = e._zod.parse, o = (s, c) => {
				if (n === void 0) {
					let i = ni(e, /* @__PURE__ */ new Set(), !1);
					if (i === $r) return e._zod.parse = t, e._zod.run === o && (e._zod.run = t), t(s, c);
					i === ti || r ? n = !0 : r = !0;
				}
				let l = s.value;
				if (!Xr(l)) return t(s, c);
				let u = c[Jr];
				u || (u = {
					buckets: /* @__PURE__ */ new WeakMap(),
					backEdges: void 0
				}, c[Jr] = u);
				let d;
				i === c ? d = a : (d = ii(u, e), i = c, a = d);
				let f = d.get(l);
				if (f) return s.value = f.value, f.issues ? f.issues.length && s.issues.push(...Zr(f.issues)) : (s.memo = !0, u.backEdges ?? (u.backEdges = /* @__PURE__ */ new WeakSet()), u.backEdges.add(f.value)), s;
				ai = d;
				let p = oi.length, m = t(s, c);
				ai = void 0;
				let h = oi.length > p ? oi.pop() : void 0;
				return m instanceof Promise ? m.then((e) => (h && (h.issues = e.issues.length ? Zr(e.issues) : Yr), e)) : (h && (h.issues = m.issues.length ? Zr(m.issues) : Yr), m);
			};
			e._zod.parse = o, e._zod.run === t && (e._zod.run = o);
		});
	}
};
function ci() {
	return si;
}
function li(e, t) {
	let n = e[Jr]?.backEdges;
	return n !== void 0 && Xr(t) && n.has(t);
}
// node_modules/zod/v4/locales/en.js
var ui = () => {
	let e = {
		string: {
			unit: "characters",
			verb: "to have"
		},
		file: {
			unit: "bytes",
			verb: "to have"
		},
		array: {
			unit: "items",
			verb: "to have"
		},
		set: {
			unit: "items",
			verb: "to have"
		},
		map: {
			unit: "entries",
			verb: "to have"
		}
	};
	function t(t) {
		return e[t] ?? null;
	}
	let n = {
		regex: "input",
		email: "email address",
		url: "URL",
		emoji: "emoji",
		uuid: "UUID",
		uuidv4: "UUIDv4",
		uuidv6: "UUIDv6",
		nanoid: "nanoid",
		guid: "GUID",
		cuid: "cuid",
		cuid2: "cuid2",
		ulid: "ULID",
		xid: "XID",
		ksuid: "KSUID",
		datetime: "ISO datetime",
		date: "ISO date",
		time: "ISO time",
		duration: "ISO duration",
		ipv4: "IPv4 address",
		ipv6: "IPv6 address",
		mac: "MAC address",
		cidrv4: "IPv4 range",
		cidrv6: "IPv6 range",
		base64: "base64-encoded string",
		base64url: "base64url-encoded string",
		json_string: "JSON string",
		e164: "E.164 number",
		currency_code: "currency code",
		credit_card: "credit card number",
		iban: "IBAN",
		jwt: "JWT",
		template_literal: "input"
	}, r = { nan: "NaN" };
	function i(e, t) {
		return e === "number" && typeof t == "number" && !Number.isFinite(t) ? String(t) : r[e] ?? e;
	}
	return (e) => {
		switch (e.code) {
			case "invalid_type": return `Invalid input: expected ${i(e.expected)}, received ${i(Se(e.input), e.input)}`;
			case "invalid_value": return e.values.length === 1 ? `Invalid input: expected ${ee(e.values[0])}` : `Invalid option: expected one of ${y(e.values, "|")}`;
			case "too_big": {
				let n = e.exact ? "exactly " : e.inclusive ? "<=" : "<", r = t(e.origin);
				return r ? `Too big: expected ${e.origin ?? "value"} to have ${n}${e.maximum.toString()} ${r.unit ?? "elements"}` : `Too big: expected ${e.origin ?? "value"} to be ${n}${e.maximum.toString()}`;
			}
			case "too_small": {
				let n = e.exact ? "exactly " : e.inclusive ? ">=" : ">", r = t(e.origin);
				return r ? `Too small: expected ${e.origin} to have ${n}${e.minimum.toString()} ${r.unit}` : `Too small: expected ${e.origin} to be ${n}${e.minimum.toString()}`;
			}
			case "invalid_format": {
				let t = e;
				return t.format === "starts_with" ? `Invalid string: must start with "${t.prefix}"` : t.format === "ends_with" ? `Invalid string: must end with "${t.suffix}"` : t.format === "includes" ? `Invalid string: must include "${t.includes}"` : t.format === "regex" ? `Invalid string: must match pattern ${t.pattern}` : `Invalid ${n[t.format] ?? e.format}`;
			}
			case "not_multiple_of": return `Invalid number: must be a multiple of ${e.divisor}`;
			case "unrecognized_keys": return `Unrecognized key${e.keys.length > 1 ? "s" : ""}: ${y(e.keys, ", ")}`;
			case "invalid_key": return `Invalid key in ${e.origin}`;
			case "invalid_union": return e.options && Array.isArray(e.options) && e.options.length > 0 ? `Invalid discriminator value. Expected ${e.options.map((e) => `'${e}'`).join(" | ")}` : e.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
			case "invalid_element": return `Invalid value in ${e.origin}`;
			default: return "Invalid input";
		}
	};
};
function di() {
	return { localeError: ui() };
}
// node_modules/zod/v4/core/registries.js
var fi, pi = class {
	constructor() {
		this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
	}
	add(e, ...t) {
		let n = t[0];
		return this._map.set(e, n), n && typeof n == "object" && "id" in n && this._idmap.set(n.id, e), this;
	}
	clear() {
		return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
	}
	remove(e) {
		let t = this._map.get(e);
		return t && typeof t == "object" && "id" in t && this._idmap.delete(t.id), this._map.delete(e), this;
	}
	get(e) {
		let t = e._zod.parent;
		if (t) {
			let n = { ...this.get(t) ?? {} };
			delete n.id;
			let r = {
				...n,
				...this._map.get(e)
			};
			return Object.keys(r).length ? r : void 0;
		}
		return this._map.get(e);
	}
	has(e) {
		return this._map.has(e);
	}
};
function mi() {
	return new pi();
}
(fi = globalThis).__zod_globalRegistry ?? (fi.__zod_globalRegistry = mi());
var hi = globalThis.__zod_globalRegistry;
// node_modules/zod/v4/core/api.js
function gi(e) {
	return e.checks &&= [...e.checks], e;
}
// @__NO_SIDE_EFFECTS__
function _i(e, t) {
	return new e(gi({
		type: "string",
		...W(t)
	}));
}
// @__NO_SIDE_EFFECTS__
function vi(e, t) {
	return new e({
		type: "string",
		format: "email",
		check: "string_format",
		abort: !1,
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function yi(e, t) {
	return new e({
		type: "string",
		format: "guid",
		check: "string_format",
		abort: !1,
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function bi(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function xi(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v4",
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Si(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v6",
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ci(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v7",
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function wi(e, t) {
	return new e({
		type: "string",
		format: "url",
		check: "string_format",
		abort: !1,
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ti(e, t) {
	return new e({
		type: "string",
		format: "emoji",
		check: "string_format",
		abort: !1,
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ei(e, t) {
	return new e({
		type: "string",
		format: "nanoid",
		check: "string_format",
		abort: !1,
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Di(e, t) {
	return new e({
		type: "string",
		format: "cuid",
		check: "string_format",
		abort: !1,
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Oi(e, t) {
	return new e({
		type: "string",
		format: "cuid2",
		check: "string_format",
		abort: !1,
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function ki(e, t) {
	return new e({
		type: "string",
		format: "ulid",
		check: "string_format",
		abort: !1,
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ai(e, t) {
	return new e({
		type: "string",
		format: "xid",
		check: "string_format",
		abort: !1,
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function ji(e, t) {
	return new e({
		type: "string",
		format: "ksuid",
		check: "string_format",
		abort: !1,
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Mi(e, t) {
	return new e({
		type: "string",
		format: "ipv4",
		check: "string_format",
		abort: !1,
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ni(e, t) {
	return new e({
		type: "string",
		format: "ipv6",
		check: "string_format",
		abort: !1,
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Pi(e, t) {
	return new e({
		type: "string",
		format: "cidrv4",
		check: "string_format",
		abort: !1,
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Fi(e, t) {
	return new e({
		type: "string",
		format: "cidrv6",
		check: "string_format",
		abort: !1,
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ii(e, t) {
	return new e({
		type: "string",
		format: "base64",
		check: "string_format",
		abort: !1,
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Li(e, t) {
	return new e({
		type: "string",
		format: "base64url",
		check: "string_format",
		abort: !1,
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ri(e, t) {
	return new e({
		type: "string",
		format: "e164",
		check: "string_format",
		abort: !1,
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function zi(e, t) {
	return new e({
		type: "string",
		format: "jwt",
		check: "string_format",
		abort: !1,
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Bi(e, t) {
	return new e({
		type: "string",
		format: "datetime",
		check: "string_format",
		offset: !1,
		local: !1,
		precision: null,
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Vi(e, t) {
	return new e({
		type: "string",
		format: "date",
		check: "string_format",
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Hi(e, t) {
	return new e({
		type: "string",
		format: "time",
		check: "string_format",
		precision: null,
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ui(e, t) {
	return new e({
		type: "string",
		format: "duration",
		check: "string_format",
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Wi(e, t) {
	return new e(gi({
		type: "number",
		checks: [],
		...W(t)
	}));
}
// @__NO_SIDE_EFFECTS__
function Gi(e, t) {
	return new e({
		type: "number",
		check: "number_format",
		abort: !1,
		format: "safeint",
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ki(e, t) {
	return new e({
		type: "boolean",
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function qi(e) {
	return new e({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function Ji(e, t) {
	return new e({
		type: "never",
		...W(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Yi(e, t) {
	return new en({
		check: "less_than",
		...W(t),
		value: e,
		inclusive: !1
	});
}
// @__NO_SIDE_EFFECTS__
function Xi(e, t) {
	return new en({
		check: "less_than",
		...W(t),
		value: e,
		inclusive: !0
	});
}
// @__NO_SIDE_EFFECTS__
function Zi(e, t) {
	return new tn({
		check: "greater_than",
		...W(t),
		value: e,
		inclusive: !1
	});
}
// @__NO_SIDE_EFFECTS__
function Qi(e, t) {
	return new tn({
		check: "greater_than",
		...W(t),
		value: e,
		inclusive: !0
	});
}
// @__NO_SIDE_EFFECTS__
function $i(e, t) {
	return new nn({
		check: "multiple_of",
		...W(t),
		value: e
	});
}
// @__NO_SIDE_EFFECTS__
function ea(e, t) {
	return new an({
		check: "max_length",
		...W(t),
		maximum: e
	});
}
// @__NO_SIDE_EFFECTS__
function ta(e, t) {
	return new on({
		check: "min_length",
		...W(t),
		minimum: e
	});
}
// @__NO_SIDE_EFFECTS__
function na(e, t) {
	return new sn({
		check: "length_equals",
		...W(t),
		length: e
	});
}
// @__NO_SIDE_EFFECTS__
function ra(e, t) {
	return new ln({
		check: "string_format",
		format: "regex",
		...W(t),
		pattern: e
	});
}
// @__NO_SIDE_EFFECTS__
function ia(e) {
	return new un({
		check: "string_format",
		format: "lowercase",
		...W(e)
	});
}
// @__NO_SIDE_EFFECTS__
function aa(e) {
	return new dn({
		check: "string_format",
		format: "uppercase",
		...W(e)
	});
}
// @__NO_SIDE_EFFECTS__
function oa(e, t) {
	return new fn({
		check: "string_format",
		format: "includes",
		...W(t),
		includes: e
	});
}
// @__NO_SIDE_EFFECTS__
function sa(e, t) {
	return new pn({
		check: "string_format",
		format: "starts_with",
		...W(t),
		prefix: e
	});
}
// @__NO_SIDE_EFFECTS__
function ca(e, t) {
	return new mn({
		check: "string_format",
		format: "ends_with",
		...W(t),
		suffix: e
	});
}
// @__NO_SIDE_EFFECTS__
function la(e) {
	return new hn({
		check: "overwrite",
		tx: e
	});
}
// @__NO_SIDE_EFFECTS__
function ua(e) {
	return /* @__PURE__ */ la((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function da() {
	return /* @__PURE__ */ la((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function fa() {
	return /* @__PURE__ */ la((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function pa() {
	return /* @__PURE__ */ la((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function ma() {
	return /* @__PURE__ */ la((e) => F(e));
}
// @__NO_SIDE_EFFECTS__
function ha(e, t, n) {
	return new e({
		type: "array",
		element: t,
		...W(n)
	});
}
// @__NO_SIDE_EFFECTS__
function ga(e, t, n) {
	return new e({
		type: "custom",
		check: "custom",
		fn: t,
		...W(n)
	});
}
// @__NO_SIDE_EFFECTS__
function _a(e, t) {
	let n = /* @__PURE__ */ va((t) => (t.addIssue = (e) => {
		if (typeof e == "string") t.issues.push(Ce(e, t.value, n._zod.def));
		else {
			let r = e;
			r.fatal && (r.continue = !1), r.code ??= "custom", "input" in r || (r.input = t.value), r.inst ??= n, r.continue ??= !n._zod.def.abort, t.issues.push(Ce(r));
		}
	}, e(t.value, t)), t);
	return n;
}
// @__NO_SIDE_EFFECTS__
function va(e, t) {
	let n = new Zt({
		check: "custom",
		...W(t)
	});
	return n._zod.check = e, n;
}
// node_modules/zod/v4/core/to-json-schema.js
function ya(e, ...t) {
	for (let n of t) for (let t of Reflect.ownKeys(n)) Object.prototype.propertyIsEnumerable.call(n, t) && E(e, t, n[t]);
	return e;
}
function ba(e) {
	let t = e?.target ?? "draft-2020-12";
	return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
		processors: e.processors ?? {},
		metadataRegistry: e?.metadata ?? hi,
		target: t,
		unrepresentable: e?.unrepresentable ?? "throw",
		override: e?.override ?? (() => {}),
		io: e?.io ?? "output",
		counter: 0,
		seen: /* @__PURE__ */ new Map(),
		sharedDefsExtractedFor: void 0,
		sharedEmitDoneFor: void 0,
		cycles: e?.cycles ?? "ref",
		reused: e?.reused ?? "inline",
		intersections: [],
		deferred: [],
		external: e?.external ?? void 0
	};
}
function xa(e, t, n, r, i) {
	let a = typeof t.unrepresentable == "function" ? t.unrepresentable({
		zodSchema: e,
		path: r.path,
		message: i
	}) : t.unrepresentable;
	if (a === "any") return !1;
	if (a === void 0 || a === "throw") throw Error(i);
	return Object.assign(n, a), !0;
}
function Sa(e, t, n = {
	path: [],
	schemaPath: []
}) {
	var r;
	let i = e._zod.def, a = t.seen.get(e);
	if (a) return a.count++, n.schemaPath.includes(e) && (a.cycle = n.path), a.schema;
	let o = {
		schema: {},
		count: 1,
		cycle: void 0,
		path: n.path
	};
	t.seen.set(e, o), t.sharedDefsExtractedFor = void 0, t.sharedEmitDoneFor = void 0;
	let s = e._zod.toJSONSchema?.();
	if (s) o.schema = s;
	else {
		let r = {
			...n,
			schemaPath: [...n.schemaPath, e],
			path: n.path
		};
		if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, o.schema, r);
		else {
			let n = o.schema, a = t.processors[i.type];
			if (!a) throw Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
			a(e, t, n, r);
		}
		let a = e._zod.parent;
		a && (o.ref ||= a, Sa(a, t, r), t.seen.get(a).isParent = !0);
	}
	let c = t.metadataRegistry.get(e);
	return c && ya(o.schema, c), t.io === "input" && Ma(e) && (delete o.schema.examples, delete o.schema.default), t.io === "input" && "_prefault" in o.schema && ((r = o.schema).default ?? (r.default = o.schema._prefault)), delete o.schema._prefault, t.seen.get(e).schema;
}
function Ca(e) {
	return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function wa(e, t) {
	let n = e.seen.get(t);
	if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
	if (e.external && e.sharedDefsExtractedFor === e.external) return;
	let r = /* @__PURE__ */ new Map();
	for (let t of e.seen.entries()) {
		let n = e.metadataRegistry.get(t[0])?.id;
		if (n) {
			let e = r.get(n);
			if (e && e !== t[0]) throw Error(`Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
			r.set(n, t[0]);
		}
	}
	let i = (t) => {
		let r = e.target === "draft-2020-12" ? "$defs" : "definitions";
		if (e.external) {
			let n = e.external.registry.get(t[0])?.id, i = e.external.uri ?? ((e) => e);
			if (n) return { ref: i(n) };
			let a = t[1].defId ?? t[1].schema.id ?? `schema${e.counter++}`;
			return t[1].defId = a, {
				defId: a,
				ref: `${i("__shared")}#/${r}/${Ca(a)}`
			};
		}
		let i = `#/${r}/`;
		if (t[1] === n && !t[1].schema.id) return { ref: "#" };
		let a = t[1].schema.id ?? `__schema${e.counter++}`;
		return {
			defId: a,
			ref: i + Ca(a)
		};
	}, a = (e) => {
		if (e[1].schema.$ref) return;
		let t = e[1], { ref: n, defId: r } = i(e);
		t.def = { ...t.schema }, r && (t.defId = r);
		let a = t.schema;
		for (let e in a) delete a[e];
		a.$ref = n;
	};
	if (e.cycles === "throw") for (let t of e.seen.entries()) {
		let e = t[1];
		if (e.cycle) throw Error(`Cycle detected: #/${e.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
	}
	for (let n of e.seen.entries()) {
		let r = n[1];
		if (t === n[0]) a(n);
		else {
			if (e.external) {
				let r = e.external.registry.get(n[0])?.id;
				if (t !== n[0] && r) {
					a(n);
					continue;
				}
			}
			(e.metadataRegistry.get(n[0])?.id || r.cycle || r.count > 1 && e.reused === "ref") && a(n);
		}
	}
	e.external && (e.sharedDefsExtractedFor = e.external);
}
function Ta(e) {
	let t = e.anyOf;
	if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
	let n = [];
	for (let e of t) {
		if (!e || typeof e != "object") return;
		Ta(e);
		let t = Object.keys(e);
		if (t.length !== 1 || t[0] !== "type") return;
		let r = e.type;
		for (let e of Array.isArray(r) ? r : [r]) {
			if (typeof e != "string") return;
			n.includes(e) || n.push(e);
		}
	}
	delete e.anyOf, e.type = n.length === 1 ? n[0] : n;
}
var Ea = /* @__PURE__ */ new Set([
	"type",
	"properties",
	"required",
	"additionalProperties"
]), Da = ["oneOf", "anyOf"];
function Oa(e) {
	let t = e.additionalProperties;
	return t === void 0 || t === !1 || typeof t != "object" || !t ? null : Object.keys(t).length ? t : null;
}
function ka(e) {
	let t = [];
	for (let n of e) {
		if (typeof n != "object" || n.type !== "object") return null;
		for (let e in n) if (!Ea.has(e)) return null;
		t.push(n);
	}
	let n = {}, r = /* @__PURE__ */ new Set();
	for (let e of t) {
		for (let r in e.properties) {
			if (Object.prototype.hasOwnProperty.call(n, r)) continue;
			let e = [];
			for (let n of t) {
				let t = n.properties?.[r] ?? Oa(n);
				t != null && (e.some((e) => JSON.stringify(e) === JSON.stringify(t)) || e.push(t));
			}
			E(n, r, e.length === 1 ? e[0] : ka(e) ?? { allOf: e });
		}
		for (let t of e.required ?? []) r.add(t);
	}
	let i = {
		type: "object",
		properties: n
	};
	if (r.size && (i.required = [...r]), t.every((e) => e.additionalProperties === !1)) i.additionalProperties = !1;
	else {
		let e = [];
		for (let n of t) {
			let t = Oa(n);
			t && !e.some((e) => JSON.stringify(e) === JSON.stringify(t)) && e.push(t);
		}
		e.length === 1 ? i.additionalProperties = e[0] : e.length > 1 && (i.additionalProperties = { allOf: e });
	}
	return i;
}
function Aa(e) {
	let t = e.allOf;
	if (!Array.isArray(t) || t.length < 2) return;
	for (let t of Ea) if (t in e) return;
	let n = t.filter((e) => Da.some((t) => Array.isArray(e[t]))), r = null;
	if (!n.length) r = ka(t);
	else {
		let e = n[0], i = Da.find((t) => Array.isArray(e[t]));
		if (Object.keys(e).length !== 1) return;
		let a = t.filter((t) => t !== e), o = e[i].map((e) => ka([...a, e]));
		if (o.some((e) => !e)) return;
		r = { [i]: o };
	}
	r && (delete e.allOf, ya(e, r));
}
function ja(e, t) {
	let n = e.seen.get(t);
	if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
	let r = (t) => {
		let n = e.seen.get(t);
		if (n.ref === null) return;
		let i = n.def ?? n.schema, a = { ...i }, o = n.ref;
		if (n.ref = null, o) {
			r(o);
			let n = e.seen.get(o), s = n.schema;
			if (s.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (i.allOf = i.allOf ?? [], i.allOf.push(s)) : ya(i, s), ya(i, a), t._zod.parent === o) for (let e in i) e !== "$ref" && e !== "allOf" && (e in a || delete i[e]);
			if (s.$ref && n.def) for (let e in i) e !== "$ref" && e !== "allOf" && e in n.def && JSON.stringify(i[e]) === JSON.stringify(n.def[e]) && delete i[e];
		}
		let s = t._zod.parent;
		if (s && s !== o) {
			r(s);
			let t = e.seen.get(s);
			if (t?.schema.$ref && (i.$ref = t.schema.$ref, t.def)) for (let e in i) e !== "$ref" && e !== "allOf" && e in t.def && JSON.stringify(i[e]) === JSON.stringify(t.def[e]) && delete i[e];
		}
		e.override({
			zodSchema: t,
			jsonSchema: i,
			path: n.path ?? []
		});
	};
	if (!e.external || e.sharedEmitDoneFor !== e.external) {
		for (let t of [...e.seen.entries()].reverse()) r(t[0]);
		if (e.target !== "openapi-3.0") for (let t of e.seen.entries()) Ta(t[1].def ?? t[1].schema);
		for (let t of e.deferred) t();
		if (e.intersections.length) {
			let t = /* @__PURE__ */ new Map();
			for (let n of e.seen.values()) for (let e of [n.schema, n.def]) {
				let n = e?.allOf;
				if (!Array.isArray(n)) continue;
				let r = t.get(n);
				r ? r.push(e) : t.set(n, [e]);
			}
			for (let n of e.intersections) for (let e of t.get(n) ?? []) Aa(e);
		}
	}
	let i = {};
	if (e.target === "draft-2020-12" ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? i.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
		let n = e.external.registry.get(t)?.id;
		if (!n) throw Error("Schema is missing an `id` property");
		i.$id = e.external.uri(n);
	}
	ya(i, n.defId ? n.schema : n.def ?? n.schema);
	let a = e.metadataRegistry.get(t)?.id;
	a !== void 0 && i.id === a && delete i.id;
	let o = e.external?.defs ?? {};
	if (!e.external || e.sharedEmitDoneFor !== e.external) for (let t of e.seen.entries()) {
		let e = t[1];
		e.def && e.defId && (e.def.id === e.defId && delete e.def.id, E(o, e.defId, e.def));
	}
	e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(o).length > 0 && (e.target === "draft-2020-12" ? i.$defs = o : i.definitions = o);
	try {
		let n = JSON.parse(JSON.stringify(i));
		return Object.defineProperty(n, "~standard", {
			value: {
				...t["~standard"],
				jsonSchema: {
					input: Pa(t, "input", e.processors),
					output: Pa(t, "output", e.processors)
				}
			},
			enumerable: !1,
			writable: !1
		}), n;
	} catch {
		throw Error("Error converting schema to JSON.");
	}
}
function Ma(e, t) {
	let n = t ?? { seen: /* @__PURE__ */ new Set() };
	if (n.seen.has(e)) return !1;
	n.seen.add(e);
	let r = e._zod.def;
	if (r.type === "transform") return !0;
	if (r.type === "array") return Ma(r.element, n);
	if (r.type === "set") return Ma(r.valueType, n);
	if (r.type === "lazy") return Ma(r.getter(), n);
	if (r.type === "promise" || r.type === "optional" || r.type === "nonoptional" || r.type === "nullable" || r.type === "readonly" || r.type === "default" || r.type === "prefault" || r.type === "catch") return Ma(r.innerType, n);
	if (r.type === "intersection") return Ma(r.left, n) || Ma(r.right, n);
	if (r.type === "record" || r.type === "map") return Ma(r.keyType, n) || Ma(r.valueType, n);
	if (r.type === "pipe") return e._zod.traits.has("$ZodCodec") ? !0 : Ma(r.in, n) || Ma(r.out, n);
	if (r.type === "object") {
		for (let e in r.shape) if (Ma(r.shape[e], n)) return !0;
		return !1;
	}
	if (r.type === "union") {
		for (let e of r.options) if (Ma(e, n)) return !0;
		return !1;
	}
	if (r.type === "tuple") {
		for (let e of r.items) if (Ma(e, n)) return !0;
		return !!(r.rest && Ma(r.rest, n));
	}
	return !1;
}
var Na = (e, t = {}) => (n) => {
	let r = ba({
		...n,
		processors: t
	});
	return Sa(e, r), wa(r, e), ja(r, e);
}, Pa = (e, t, n = {}) => (r) => {
	let { libraryOptions: i, target: a } = r ?? {}, o = ba({
		...i ?? {},
		target: a,
		io: t,
		processors: n
	});
	return Sa(e, o), wa(o, e), ja(o, e);
}, Fa = (e, t, n) => {
	(e[t] === void 0 || n > e[t]) && (e[t] = n);
}, Ia = (e, t, n) => {
	(e[t] === void 0 || n < e[t]) && (e[t] = n);
}, La = (e, t) => {
	Fa(e, "minimum", t), Ia(e, "maximum", t);
}, Ra = (e, t) => {
	e.multipleOf ??= [], e.multipleOf.includes(t) || e.multipleOf.push(t);
}, za = (e, t) => {
	e.patterns ??= /* @__PURE__ */ new Set(), e.patterns.add(t);
}, Ba = (e, t) => {
	e.mime = e.mime ? e.mime.filter((e) => t.includes(e)) : [...t];
}, Va = (e, t) => {
	e.format = t, t.includes("int") && (e.isInt = !0);
}, Ha = (e, t) => Fa(e, "minimum", t.minimum), Ua = (e, t) => Ia(e, "maximum", t.maximum), Wa = (e) => (t, n) => {
	Va(t, n.format);
	let [r, i] = e[n.format];
	Fa(t, "minimum", r), Ia(t, "maximum", i);
}, Ga = {
	greater_than: (e, t) => Fa(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
	less_than: (e, t) => Ia(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
	multiple_of: (e, t) => Ra(e, t.value),
	number_format: Wa(ne),
	bigint_format: Wa(re),
	min_length: Ha,
	max_length: Ua,
	length_equals: (e, t) => La(e, t.length),
	min_size: Ha,
	max_size: Ua,
	size_equals: (e, t) => La(e, t.size),
	string_format: (e, t) => {
		Va(e, t.format), t.pattern && za(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
	},
	mime_type: (e, t) => Ba(e, t.mime)
};
function Ka(e) {
	let t = {}, n = e._zod.def, r = e._zod.traits.has("$ZodCheck") ? [e, ...n.checks ?? []] : n.checks ?? [];
	for (let e of r) Ga[e._zod.def.check]?.(t, e._zod.def);
	let i = e._zod.bag;
	i.minimum !== void 0 && Fa(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && Fa(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && Ia(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && Ia(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && Ra(t, i.multipleOf), i.format !== void 0 && (t.format ??= i.format, i.format.includes("int") && (t.isInt = !0)), i.mime && Ba(t, i.mime);
	for (let e of i.patterns ?? []) za(t, e);
	return t;
}
var qa = {
	guid: "uuid",
	url: "uri",
	datetime: "date-time",
	json_string: "json-string",
	regex: ""
}, Ja = /* @__PURE__ */ new Map([[$n, Ft], [tr, It]]), Ya = (e) => Ja.get(e) ?? e, Xa = (e, t, n, r) => {
	let i = n;
	i.type = "string";
	let { minimum: a, maximum: o, format: s, patterns: c, contentEncoding: l, laxFormat: u } = Ka(e);
	if (typeof a == "number" && (i.minLength = a), typeof o == "number" && (i.maxLength = o), s && (i.format = qa[s] ?? s, i.format === "" && delete i.format, (s === "time" || u) && delete i.format), l && (i.contentEncoding = l), c && c.size > 0) {
		let e = [...c].map(Ya);
		e.length === 1 ? i.pattern = e[0].source : e.length > 1 && (i.allOf = [...e.map((e) => ({
			...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
			pattern: e.source
		}))]);
	}
}, Za = (e, t, n, r) => {
	let i = n, { minimum: a, maximum: o, multipleOf: s, exclusiveMaximum: c, exclusiveMinimum: l, isInt: u } = Ka(e);
	i.type = u ? "integer" : "number";
	let d = typeof l == "number" && l >= (a ?? -1e400), f = typeof c == "number" && c <= (o ?? 1e400), p = t.target === "draft-04" || t.target === "openapi-3.0";
	if (d ? p ? (i.minimum = l, i.exclusiveMinimum = !0) : i.exclusiveMinimum = l : typeof a == "number" && (i.minimum = a), f ? p ? (i.maximum = c, i.exclusiveMaximum = !0) : i.exclusiveMaximum = c : typeof o == "number" && (i.maximum = o), s) {
		let n = /* @__PURE__ */ new Set();
		for (let a of s) Number.isFinite(a) && a !== 0 ? n.add(Math.abs(a)) : xa(e, t, i, r, `A multipleOf divisor of ${a} cannot be represented in JSON Schema`);
		let [a, ...o] = n;
		a !== void 0 && (i.multipleOf = a), o.length && (i.allOf = [...i.allOf ?? [], ...o.map((e) => ({ multipleOf: e }))]);
	}
}, Qa = (e, t, n, r) => {
	n.type = "boolean";
}, $a = (e, t, n, r) => {
	n.not = {};
}, eo = (e, t, n, r) => {
	let i = v(e._zod.def.entries);
	i.length === 0 ? n.not = {} : (i.every((e) => typeof e == "number") && (n.type = "number"), i.every((e) => typeof e == "string") && (n.type = "string"), n.enum = i);
}, to = (e, t, n, r) => {
	xa(e, t, n, r, "Custom types cannot be represented in JSON Schema");
}, no = (e, t, n, r) => {
	xa(e, t, n, r, "Transforms cannot be represented in JSON Schema");
}, ro = (e, t, n, r) => {
	let i = n, a = e._zod.def, { minimum: o, maximum: s } = Ka(e);
	typeof o == "number" && (i.minItems = o), typeof s == "number" && (i.maxItems = s), i.type = "array", i.items = Sa(a.element, t, {
		...r,
		path: [...r.path, "items"]
	});
};
function io(e) {
	let t = e._zod.def;
	return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? io(t.out) : t.type === "catch" ? io(t.innerType) : e._zod.optin;
}
var ao = (e, t, n, r) => {
	let i = n, a = e._zod.def, o = a.shape;
	if (Object.getOwnPropertySymbols(o).length && xa(e, t, i, r, "Symbol keys cannot be represented in JSON Schema")) return;
	i.type = "object", i.properties = {};
	for (let e in o) E(i.properties, e, Sa(o[e], t, {
		...r,
		path: [
			...r.path,
			"properties",
			e
		]
	}));
	let s = [];
	for (let e of Object.keys(o)) {
		let n = a.shape[e];
		(t.io === "input" ? io(n) === void 0 : n._zod.optout === void 0) && s.push(e);
	}
	s.length > 0 && (i.required = s), a.catchall?._zod.def.type === "never" ? i.additionalProperties = !1 : a.catchall ? a.catchall && (i.additionalProperties = Sa(a.catchall, t, {
		...r,
		path: [...r.path, "additionalProperties"]
	})) : t.io === "output" && (i.additionalProperties = !1);
}, oo = (e, t, n, r) => {
	let i = e._zod.def, a = i.inclusive === !1, o = i.options.map((e, n) => Sa(e, t, {
		...r,
		path: [
			...r.path,
			a ? "oneOf" : "anyOf",
			n
		]
	}));
	a ? n.oneOf = o : n.anyOf = o;
}, so = (e, t, n, r) => {
	let i = e._zod.def, a = Sa(i.left, t, {
		...r,
		path: [
			...r.path,
			"allOf",
			0
		]
	}), o = Sa(i.right, t, {
		...r,
		path: [
			...r.path,
			"allOf",
			1
		]
	}), s = (e) => "allOf" in e && Object.keys(e).length === 1, c = [...s(a) ? a.allOf : [a], ...s(o) ? o.allOf : [o]];
	n.allOf = c, t.intersections.push(c);
};
function co(e, t, n) {
	if (t.$ref) {
		if (n.has(t)) return t;
		n.add(t);
		let r = e.get(t)?.def;
		if (!r) return t;
		let i = co(e, r, n);
		return i === r ? t : i;
	}
	for (let r of ["anyOf", "oneOf"]) {
		let i = t[r];
		if (!Array.isArray(i)) continue;
		let a = i.map((t) => co(e, t, n));
		a.some((e, t) => e !== i[t]) && (t = {
			...t,
			[r]: a
		});
	}
	let r = Array.isArray(t.type) ? t.type : [t.type], i = !r.includes("string") && r.some((e) => e === "number" || e === "integer"), a = t.enum ?? (t.const === void 0 ? void 0 : [t.const]);
	if (!i && !a?.some((e) => typeof e == "number")) return t;
	let { minimum: o, maximum: s, exclusiveMinimum: c, exclusiveMaximum: l, multipleOf: u, format: d, id: f, ...p } = t;
	return p.enum ? p.enum = p.enum.map((e) => typeof e == "number" ? String(e) : e) : typeof p.const == "number" && (p.const = String(p.const)), i && (p.type = "string", a || (p.pattern = (r.includes("number") ? qt : Kt).source)), p;
}
var lo = /* @__PURE__ */ new WeakMap();
function uo(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
	let n = /* @__PURE__ */ new Map();
	for (let r of lo.get(e) ?? []) {
		let i = e.seen.get(r), a = (i?.def ?? i?.schema)?.propertyNames;
		if (!a || a === !0 || n.has(a)) continue;
		let o = co(t, a, /* @__PURE__ */ new Set());
		o !== a && n.set(a, o);
	}
	if (n.size) for (let t of e.seen.values()) for (let e of [t.schema, t.def]) {
		let t = e && n.get(e.propertyNames);
		t && (e.propertyNames = t);
	}
}
var fo = (e, t, n, r) => {
	let i = n, a = e._zod.def;
	i.type = "object";
	let o = a.keyType, s = Ka(o).patterns;
	if (a.mode === "loose" && s && s.size > 0) {
		let e = Sa(a.valueType, t, {
			...r,
			path: [
				...r.path,
				"patternProperties",
				"*"
			]
		});
		i.patternProperties = {};
		for (let t of s) E(i.patternProperties, Ya(t).source, e);
	} else {
		if (t.target === "draft-07" || t.target === "draft-2020-12") {
			i.propertyNames = Sa(a.keyType, t, {
				...r,
				path: [...r.path, "propertyNames"]
			});
			let n = lo.get(t);
			n || (n = [], lo.set(t, n), t.deferred.push(() => uo(t))), n.push(e);
		}
		i.additionalProperties = Sa(a.valueType, t, {
			...r,
			path: [...r.path, "additionalProperties"]
		});
	}
	let c = o._zod.values, l = t.io === "input" && io(a.valueType) !== void 0;
	if (c && !a.partial && !l) {
		let e = [...c].filter((e) => typeof e == "string" || typeof e == "number");
		e.length > 0 && (i.required = e.map(String));
	}
}, po = (e, t, n, r) => {
	let i = e._zod.def, a = Sa(i.innerType, t, r), o = t.seen.get(e);
	t.target === "openapi-3.0" ? (o.ref = i.innerType, n.nullable = !0) : n.anyOf = [a, { type: "null" }];
}, mo = (e, t, n, r) => {
	let i = e._zod.def;
	Sa(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
}, ho = Symbol();
function go(e, t, n, r, i) {
	let a = !1, o = JSON.stringify(e, (e, t) => typeof t == "bigint" ? (a = !0, null) : t);
	return a ? (xa(t, n, r, i, "BigInt defaults cannot be represented in JSON Schema"), ho) : JSON.parse(o);
}
var _o = (e, t, n, r) => {
	let i = e._zod.def;
	Sa(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
	let o = go(i.defaultValue, e, t, n, r);
	o !== ho && (n.default = o);
}, vo = (e, t, n, r) => {
	let i = e._zod.def;
	Sa(i.innerType, t, r);
	let a = t.seen.get(e);
	if (a.ref = i.innerType, t.io !== "input") return;
	let o = go(i.defaultValue, e, t, n, r);
	o !== ho && (n._prefault = o);
}, yo = (e, t, n, r) => {
	let i = e._zod.def;
	Sa(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
	let o;
	try {
		o = i.catchValue(void 0);
	} catch {
		xa(e, t, n, r, "Dynamic catch values are not supported in JSON Schema");
		return;
	}
	n.default = o;
}, bo = (e, t, n, r) => {
	let i = e._zod.def, a = i.in._zod.traits.has("$ZodTransform"), o = t.io === "input" ? a ? i.out : i.in : i.out;
	Sa(o, t, r);
	let s = t.seen.get(e);
	s.ref = o;
}, xo = (e, t, n, r) => {
	let i = e._zod.def;
	Sa(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType, n.readOnly = !0;
}, So = (e, t, n, r) => {
	let i = e._zod.def;
	Sa(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
}, Co = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function wo(e, t, n) {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		get() {
			let e = n(this);
			return Object.defineProperty(this, t, {
				value: e,
				configurable: !0,
				writable: !0
			}), e;
		},
		set(e) {
			Object.defineProperty(this, t, {
				value: e,
				configurable: !0,
				writable: !0
			});
		}
	});
}
var To = /*@__PURE__*/ q("ZodError", (e, t) => {
	Ye.init(e, t), e.name = "ZodError";
	let n = Object.getPrototypeOf(e);
	Co.has(n) || (Co.add(n), wo(n, "format", (e) => (t) => Qe(e, t)), wo(n, "flatten", (e) => (t) => Ze(e, t)), wo(n, "addIssue", (e) => (t) => {
		e.issues.push(t), e.message = JSON.stringify(e.issues, b, 2);
	}), wo(n, "addIssues", (e) => (t) => {
		e.issues.push(...t), e.message = JSON.stringify(e.issues, b, 2);
	}), Object.defineProperty(n, "isEmpty", {
		configurable: !0,
		enumerable: !1,
		get() {
			return this.issues.length === 0;
		}
	}));
}, void 0, { Parent: Error }), Eo = /* @__PURE__ */ et(To), Do = /* @__PURE__ */ tt(To), Oo = /* @__PURE__ */ nt(To), ko = /* @__PURE__ */ it(To), Ao = /* @__PURE__ */ ut(To), jo = /* @__PURE__ */ dt(To), Mo = /* @__PURE__ */ ft(To), No = /* @__PURE__ */ pt(To), Po = /* @__PURE__ */ mt(To), Fo = /* @__PURE__ */ ht(To), Io = /* @__PURE__ */ gt(To), Lo = /* @__PURE__ */ _t(To);
// node_modules/zod/v4/classic/schemas.js
function Ro() {
	He.localeError || Ue(di());
}
function zo() {
	He.memoizer || Ue({ memoizer: ci() });
}
var Bo = /*@__PURE__*/ q("ZodType", (e, t) => (Ro(), vn.init(e, t), e.def = t, e.type = t.type, e), {
	check(...e) {
		let t = this.def;
		return this.clone(N(t, { checks: [...t.checks ?? [], ...e.map((e) => typeof e == "function" ? { _zod: {
			check: e,
			def: { check: "custom" },
			onattach: []
		} } : e)] }), { parent: !0 });
	},
	with(...e) {
		return this.check(...e);
	},
	clone(e, t) {
		return U(this, e, t);
	},
	brand() {
		return this;
	},
	register(e, t) {
		return e.add(this, t), this;
	},
	refine(e, t) {
		return this.check(ic(e, t));
	},
	superRefine(e, t) {
		return this.check(ac(e, t));
	},
	overwrite(e) {
		return this.check(/* @__PURE__ */ la(e));
	},
	optional() {
		return Bs(this);
	},
	exactOptional() {
		return Hs(this);
	},
	nullable() {
		return Ws(this);
	},
	nullish() {
		return Bs(Ws(this));
	},
	nonoptional(e) {
		return Xs(this, e);
	},
	array() {
		return Es(this);
	},
	or(e) {
		return As([this, e]);
	},
	and(e) {
		return Ms(this, e);
	},
	transform(e) {
		return ec(this, Rs(e));
	},
	default(e) {
		return Ks(this, e);
	},
	prefault(e) {
		return Js(this, e);
	},
	catch(e) {
		return Qs(this, e);
	},
	pipe(e) {
		return ec(this, e);
	},
	readonly() {
		return nc(this);
	},
	describe(e) {
		let t = this.clone();
		return hi.add(t, { description: e }), t;
	},
	meta(...e) {
		if (e.length === 0) return hi.get(this);
		let t = this.clone();
		return hi.add(t, e[0]), t;
	},
	isOptional() {
		return this.safeParse(void 0).success;
	},
	isNullable() {
		return this.safeParse(null).success;
	},
	apply(e, ...t) {
		return t.length === 0 ? e(this) : e(this, ...t);
	},
	get "~standard"() {
		return Ee(this, "~standard", {
			...xn(this),
			jsonSchema: {
				input: Pa(this, "input"),
				output: Pa(this, "output")
			}
		});
	},
	set "~standard"(e) {
		Te(this, "~standard", e);
	},
	parse: function e(t, n) {
		return Eo(this, t, n, { callee: e });
	},
	parseAsync: async function e(t, n) {
		return await Do(this, t, n, { callee: e });
	},
	safeParse(e, t) {
		return Oo(this, e, t);
	},
	async safeParseAsync(e, t) {
		return ko(this, e, t);
	},
	get spa() {
		return this?.safeParseAsync;
	},
	set spa(e) {
		Te(this, "spa", e);
	},
	validate(e, t) {
		return st(this, e, t);
	},
	validateAsync(e, t) {
		return lt(this, e, t);
	},
	encode: function e(t, n) {
		return Ao(this, t, n, { callee: e });
	},
	decode: function e(t, n) {
		return jo(this, t, n, { callee: e });
	},
	encodeAsync: async function e(t, n) {
		return await Mo(this, t, n, { callee: e });
	},
	decodeAsync: async function e(t, n) {
		return await No(this, t, n, { callee: e });
	},
	safeEncode(e, t) {
		return Po(this, e, t);
	},
	safeDecode(e, t) {
		return Fo(this, e, t);
	},
	async safeEncodeAsync(e, t) {
		return Io(this, e, t);
	},
	async safeDecodeAsync(e, t) {
		return Lo(this, e, t);
	},
	toJSONSchema(e) {
		return Na(this, {})(e);
	},
	get description() {
		return hi.get(this)?.description;
	},
	get _def() {
		return this._zod.def;
	}
}), Vo = /*@__PURE__*/ q("_ZodString", (e, t) => {
	Sn.init(e, t), Bo.init(e, t), e._zod.processJSONSchema = (t, n, r) => Xa(e, t, n, r);
}, /*@__PURE__*/ De({
	format: (e) => Ka(e).format ?? null,
	minLength: (e) => Ka(e).minimum ?? null,
	maxLength: (e) => Ka(e).maximum ?? null
}, {
	regex(...e) {
		return this.check(/* @__PURE__ */ ra(...e));
	},
	includes(...e) {
		return this.check(/* @__PURE__ */ oa(...e));
	},
	startsWith(...e) {
		return this.check(/* @__PURE__ */ sa(...e));
	},
	endsWith(...e) {
		return this.check(/* @__PURE__ */ ca(...e));
	},
	min(...e) {
		return this.check(/* @__PURE__ */ ta(...e));
	},
	max(...e) {
		return this.check(/* @__PURE__ */ ea(...e));
	},
	length(...e) {
		return this.check(/* @__PURE__ */ na(...e));
	},
	nonempty(...e) {
		return this.check(/* @__PURE__ */ ta(1, ...e));
	},
	lowercase(e) {
		return this.check(/* @__PURE__ */ ia(e));
	},
	uppercase(e) {
		return this.check(/* @__PURE__ */ aa(e));
	},
	trim() {
		return this.check(/* @__PURE__ */ da());
	},
	normalize(...e) {
		return this.check(/* @__PURE__ */ ua(...e));
	},
	toLowerCase() {
		return this.check(/* @__PURE__ */ fa());
	},
	toUpperCase() {
		return this.check(/* @__PURE__ */ pa());
	},
	slugify() {
		return this.check(/* @__PURE__ */ ma());
	}
})), Ho = /*@__PURE__*/ q("ZodString", (e, t) => {
	Sn.init(e, t), Vo.init(e, t);
}, {
	email(e) {
		return this.check(/* @__PURE__ */ vi(Yo, e));
	},
	url(e) {
		return this.check(/* @__PURE__ */ wi(Qo, e));
	},
	jwt(e) {
		return this.check(/* @__PURE__ */ zi(ms, e));
	},
	emoji(e) {
		return this.check(/* @__PURE__ */ Ti(es, e));
	},
	guid(e) {
		return this.check(/* @__PURE__ */ yi(Xo, e));
	},
	uuid(e) {
		return this.check(/* @__PURE__ */ bi(Zo, e));
	},
	uuidv4(e) {
		return this.check(/* @__PURE__ */ xi(Zo, e));
	},
	uuidv6(e) {
		return this.check(/* @__PURE__ */ Si(Zo, e));
	},
	uuidv7(e) {
		return this.check(/* @__PURE__ */ Ci(Zo, e));
	},
	nanoid(e) {
		return this.check(/* @__PURE__ */ Ei(ts, e));
	},
	cuid(e) {
		return this.check(/* @__PURE__ */ Di(ns, e));
	},
	cuid2(e) {
		return this.check(/* @__PURE__ */ Oi(rs, e));
	},
	ulid(e) {
		return this.check(/* @__PURE__ */ ki(is, e));
	},
	base64(e) {
		return this.check(/* @__PURE__ */ Ii(ds, e));
	},
	base64url(e) {
		return this.check(/* @__PURE__ */ Li(fs, e));
	},
	xid(e) {
		return this.check(/* @__PURE__ */ Ai(as, e));
	},
	ksuid(e) {
		return this.check(/* @__PURE__ */ ji(os, e));
	},
	ipv4(e) {
		return this.check(/* @__PURE__ */ Mi(ss, e));
	},
	ipv6(e) {
		return this.check(/* @__PURE__ */ Ni(cs, e));
	},
	cidrv4(e) {
		return this.check(/* @__PURE__ */ Pi(ls, e));
	},
	cidrv6(e) {
		return this.check(/* @__PURE__ */ Fi(us, e));
	},
	e164(e) {
		return this.check(/* @__PURE__ */ Ri(ps, e));
	},
	datetime(e) {
		return this.check(/* @__PURE__ */ Bi(Go, e));
	},
	date(e) {
		return this.check(/* @__PURE__ */ Vi(Ko, e));
	},
	time(e) {
		return this.check(/* @__PURE__ */ Hi(qo, e));
	},
	duration(e) {
		return this.check(/* @__PURE__ */ Ui(Jo, e));
	}
});
function Uo(e) {
	return /* @__PURE__ */ _i(Ho, e);
}
var Wo = /*@__PURE__*/ q("ZodStringFormat", (e, t) => {
	J.init(e, t), Vo.init(e, t);
}), Go = /*@__PURE__*/ q("ZodISODateTime", (e, t) => {
	Vn.init(e, t), Wo.init(e, t);
}), Ko = /*@__PURE__*/ q("ZodISODate", (e, t) => {
	Hn.init(e, t), Wo.init(e, t);
}), qo = /*@__PURE__*/ q("ZodISOTime", (e, t) => {
	Un.init(e, t), Wo.init(e, t);
}), Jo = /*@__PURE__*/ q("ZodISODuration", (e, t) => {
	Wn.init(e, t), Wo.init(e, t);
}), Yo = /*@__PURE__*/ q("ZodEmail", (e, t) => {
	Tn.init(e, t), Wo.init(e, t);
}), Xo = /*@__PURE__*/ q("ZodGUID", (e, t) => {
	Cn.init(e, t), Wo.init(e, t);
}), Zo = /*@__PURE__*/ q("ZodUUID", (e, t) => {
	wn.init(e, t), Wo.init(e, t);
}), Qo = /*@__PURE__*/ q("ZodURL", (e, t) => {
	Nn.init(e, t), Wo.init(e, t);
});
function $o(e) {
	return /* @__PURE__ */ wi(Qo, e);
}
var es = /*@__PURE__*/ q("ZodEmoji", (e, t) => {
	Pn.init(e, t), Wo.init(e, t);
}), ts = /*@__PURE__*/ q("ZodNanoID", (e, t) => {
	Fn.init(e, t), Wo.init(e, t);
}), ns = /*@__PURE__*/ q("ZodCUID", (e, t) => {
	In.init(e, t), Wo.init(e, t);
}), rs = /*@__PURE__*/ q("ZodCUID2", (e, t) => {
	Ln.init(e, t), Wo.init(e, t);
}), is = /*@__PURE__*/ q("ZodULID", (e, t) => {
	Rn.init(e, t), Wo.init(e, t);
}), as = /*@__PURE__*/ q("ZodXID", (e, t) => {
	zn.init(e, t), Wo.init(e, t);
}), os = /*@__PURE__*/ q("ZodKSUID", (e, t) => {
	Bn.init(e, t), Wo.init(e, t);
}), ss = /*@__PURE__*/ q("ZodIPv4", (e, t) => {
	Gn.init(e, t), Wo.init(e, t);
}), cs = /*@__PURE__*/ q("ZodIPv6", (e, t) => {
	Jn.init(e, t), Wo.init(e, t);
}), ls = /*@__PURE__*/ q("ZodCIDRv4", (e, t) => {
	Yn.init(e, t), Wo.init(e, t);
}), us = /*@__PURE__*/ q("ZodCIDRv6", (e, t) => {
	Zn.init(e, t), Wo.init(e, t);
}), ds = /*@__PURE__*/ q("ZodBase64", (e, t) => {
	er.init(e, t), Wo.init(e, t);
}), fs = /*@__PURE__*/ q("ZodBase64URL", (e, t) => {
	rr.init(e, t), Wo.init(e, t);
}), ps = /*@__PURE__*/ q("ZodE164", (e, t) => {
	ir.init(e, t), Wo.init(e, t);
}), ms = /*@__PURE__*/ q("ZodJWT", (e, t) => {
	or.init(e, t), Wo.init(e, t);
}), hs = /*@__PURE__*/ q("ZodNumber", (e, t) => {
	sr.init(e, t), Bo.init(e, t), e._zod.processJSONSchema = (t, n, r) => Za(e, t, n, r), e.isFinite = !0;
}, /*@__PURE__*/ De({
	minValue: (e) => {
		let { minimum: t, exclusiveMinimum: n } = Ka(e);
		return Math.max(t ?? -1e400, n ?? -1e400);
	},
	maxValue: (e) => {
		let { maximum: t, exclusiveMaximum: n } = Ka(e);
		return Math.min(t ?? 1e400, n ?? 1e400);
	},
	isInt: (e) => {
		let { isInt: t, multipleOf: n } = Ka(e);
		return !!t || !!n?.some(Number.isSafeInteger);
	},
	format: (e) => Ka(e).format ?? null
}, {
	gt(e, t) {
		return this.check(/* @__PURE__ */ Zi(e, t));
	},
	gte(e, t) {
		return this.check(/* @__PURE__ */ Qi(e, t));
	},
	min(e, t) {
		return this.check(/* @__PURE__ */ Qi(e, t));
	},
	lt(e, t) {
		return this.check(/* @__PURE__ */ Yi(e, t));
	},
	lte(e, t) {
		return this.check(/* @__PURE__ */ Xi(e, t));
	},
	max(e, t) {
		return this.check(/* @__PURE__ */ Xi(e, t));
	},
	int(e) {
		return this.check(vs(e));
	},
	safe(e) {
		return this.check(vs(e));
	},
	positive(e) {
		return this.check(/* @__PURE__ */ Zi(0, e));
	},
	nonnegative(e) {
		return this.check(/* @__PURE__ */ Qi(0, e));
	},
	negative(e) {
		return this.check(/* @__PURE__ */ Yi(0, e));
	},
	nonpositive(e) {
		return this.check(/* @__PURE__ */ Xi(0, e));
	},
	multipleOf(e, t) {
		return this.check(/* @__PURE__ */ $i(e, t));
	},
	step(e, t) {
		return this.check(/* @__PURE__ */ $i(e, t));
	},
	finite() {
		return this;
	}
}));
function gs(e) {
	return /* @__PURE__ */ Wi(hs, e);
}
var _s = /*@__PURE__*/ q("ZodNumberFormat", (e, t) => {
	cr.init(e, t), hs.init(e, t);
});
function vs(e) {
	return /* @__PURE__ */ Gi(_s, e);
}
var ys = /*@__PURE__*/ q("ZodBoolean", (e, t) => {
	lr.init(e, t), Bo.init(e, t), e._zod.processJSONSchema = (t, n, r) => Qa(e, t, n, r);
});
function bs(e) {
	return /* @__PURE__ */ Ki(ys, e);
}
var xs = /*@__PURE__*/ q("ZodUnknown", (e, t) => {
	ur.init(e, t), Bo.init(e, t), e._zod.processJSONSchema = (e, t, n) => void 0;
});
function Ss() {
	return /* @__PURE__ */ qi(xs);
}
var Cs = /*@__PURE__*/ q("ZodNever", (e, t) => {
	dr.init(e, t), Bo.init(e, t), e._zod.processJSONSchema = (t, n, r) => $a(e, t, n, r);
});
function ws(e) {
	return /* @__PURE__ */ Ji(Cs, e);
}
var Ts = /*@__PURE__*/ q("ZodArray", (e, t) => {
	zo(), hr.init(e, t), Bo.init(e, t), e._zod.processJSONSchema = (t, n, r) => ro(e, t, n, r), e.element = t.element;
}, {
	min(e, t) {
		return this.check(/* @__PURE__ */ ta(e, t));
	},
	nonempty(e) {
		return this.check(/* @__PURE__ */ ta(1, e));
	},
	max(e, t) {
		return this.check(/* @__PURE__ */ ea(e, t));
	},
	length(e, t) {
		return this.check(/* @__PURE__ */ na(e, t));
	},
	unwrap() {
		return this.element;
	}
});
function Es(e, t) {
	return /* @__PURE__ */ ha(Ts, e, t);
}
var Ds = /*@__PURE__*/ q("ZodObject", (e, t) => {
	zo(), xr.init(e, t), Bo.init(e, t), e._zod.processJSONSchema = (t, n, r) => ao(e, t, n, r), Ne(e, "shape", (e) => e._zod.def.shape, !1);
}, {
	keyof() {
		return Is(Object.keys(this._zod.def.shape));
	},
	catchall(e) {
		return this.clone(N(this._zod.def, { catchall: e }));
	},
	passthrough() {
		return this.clone(N(this._zod.def, { catchall: Ss() }));
	},
	loose() {
		return this.clone(N(this._zod.def, { catchall: Ss() }));
	},
	strict() {
		return this.clone(N(this._zod.def, { catchall: ws() }));
	},
	strip() {
		return this.clone(N(this._zod.def, { catchall: void 0 }));
	},
	extend(e) {
		return oe(this, e);
	},
	safeExtend(e) {
		return ce(this, e);
	},
	merge(e) {
		return le(this, e);
	},
	pick(e) {
		return ie(this, e);
	},
	omit(e) {
		return ae(this, e);
	},
	partial(...e) {
		return ue(zs, this, e[0]);
	},
	exactPartial(...e) {
		return ue(Vs, this, e[0], "exactPartial");
	},
	required(...e) {
		return de(Ys, this, e[0]);
	}
});
function Os(e, t) {
	return new Ds({
		type: "object",
		shape: e ?? {},
		...W(t)
	});
}
var ks = /*@__PURE__*/ q("ZodUnion", (e, t) => {
	Cr.init(e, t), Bo.init(e, t), e._zod.processJSONSchema = (t, n, r) => oo(e, t, n, r), e.options = t.options;
});
function As(e, t) {
	return new ks({
		type: "union",
		options: e,
		...W(t)
	});
}
var js = /*@__PURE__*/ q("ZodIntersection", (e, t) => {
	wr.init(e, t), Bo.init(e, t), e._zod.processJSONSchema = (t, n, r) => so(e, t, n, r);
});
function Ms(e, t) {
	return new js({
		type: "intersection",
		left: e,
		right: t
	});
}
var Ns = /*@__PURE__*/ q("ZodRecord", (e, t) => {
	zo(), Dr.init(e, t), Bo.init(e, t), e._zod.processJSONSchema = (t, n, r) => fo(e, t, n, r), e.keyType = t.keyType, e.valueType = t.valueType;
});
function Ps(e, t, n) {
	return !t || !t._zod ? new Ns({
		type: "record",
		keyType: Uo(),
		valueType: e,
		...W(t)
	}) : new Ns({
		type: "record",
		keyType: e,
		valueType: t,
		...W(n)
	});
}
var Fs = /*@__PURE__*/ q("ZodEnum", (e, t) => {
	Or.init(e, t), Bo.init(e, t), e._zod.processJSONSchema = (t, n, r) => eo(e, t, n, r), e.enum = t.entries, e.options = [...e._zod.values];
	let n = new Set(Object.keys(t.entries));
	e.extract = (e, r) => {
		let i = {};
		for (let r of e) if (n.has(r)) i[r] = t.entries[r];
		else throw Error(`Key ${r} not found in enum`);
		return new Fs({
			...t,
			checks: [],
			...W(r),
			entries: i
		});
	}, e.exclude = (e, r) => {
		let i = { ...t.entries };
		for (let t of e) if (n.has(t)) delete i[t];
		else throw Error(`Key ${t} not found in enum`);
		return new Fs({
			...t,
			checks: [],
			...W(r),
			entries: i
		});
	};
});
function Is(e, t) {
	return new Fs({
		type: "enum",
		entries: Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e,
		...W(t)
	});
}
var Ls = /*@__PURE__*/ q("ZodTransform", (e, t) => {
	zo(), kr.init(e, t), Bo.init(e, t), e._zod.processJSONSchema = (t, n, r) => no(e, t, n, r), e._zod.parse = (n, r) => {
		if (r.direction === "backward") throw new Ve(e.constructor.name);
		n.addIssue = (r) => {
			if (typeof r == "string") n.issues.push(Ce(r, n.value, t));
			else {
				let t = r;
				t.fatal && (t.continue = !1), t.code ??= "custom", "input" in t || (t.input = n.value), t.inst ??= e, n.issues.push(Ce(t));
			}
		};
		let i = t.transform(n.value, n);
		return i instanceof Promise ? i.then((e) => (n.value = e, n)) : (n.value = i, n);
	};
});
function Rs(e) {
	return new Ls({
		type: "transform",
		transform: e
	});
}
var zs = /*@__PURE__*/ q("ZodOptional", (e, t) => {
	jr.init(e, t), Bo.init(e, t), e._zod.processJSONSchema = (t, n, r) => So(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Bs(e) {
	return new zs({
		type: "optional",
		innerType: e
	});
}
var Vs = /*@__PURE__*/ q("ZodExactOptional", (e, t) => {
	Mr.init(e, t), Bo.init(e, t), e._zod.processJSONSchema = (t, n, r) => So(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Hs(e) {
	return new Vs({
		type: "optional",
		innerType: e
	});
}
var Us = /*@__PURE__*/ q("ZodNullable", (e, t) => {
	Nr.init(e, t), Bo.init(e, t), e._zod.processJSONSchema = (t, n, r) => po(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Ws(e) {
	return new Us({
		type: "nullable",
		innerType: e
	});
}
var Gs = /*@__PURE__*/ q("ZodDefault", (e, t) => {
	Pr.init(e, t), Bo.init(e, t), e._zod.processJSONSchema = (t, n, r) => _o(e, t, n, r), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function Ks(e, t) {
	return new Gs({
		type: "default",
		innerType: e,
		get defaultValue() {
			return typeof t == "function" ? t() : B(t);
		}
	});
}
var qs = /*@__PURE__*/ q("ZodPrefault", (e, t) => {
	Ir.init(e, t), Bo.init(e, t), e._zod.processJSONSchema = (t, n, r) => vo(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Js(e, t) {
	return new qs({
		type: "prefault",
		innerType: e,
		get defaultValue() {
			return typeof t == "function" ? t() : B(t);
		}
	});
}
var Ys = /*@__PURE__*/ q("ZodNonOptional", (e, t) => {
	Lr.init(e, t), Bo.init(e, t), e._zod.processJSONSchema = (t, n, r) => mo(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Xs(e, t) {
	return new Ys({
		type: "nonoptional",
		innerType: e,
		...W(t)
	});
}
var Zs = /*@__PURE__*/ q("ZodCatch", (e, t) => {
	Br.init(e, t), Bo.init(e, t), e._zod.processJSONSchema = (t, n, r) => yo(e, t, n, r), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function Qs(e, t) {
	return new Zs({
		type: "catch",
		innerType: e,
		catchValue: typeof t == "function" ? t : Fe(t)
	});
}
var $s = /*@__PURE__*/ q("ZodPipe", (e, t) => {
	Vr.init(e, t), Bo.init(e, t), e._zod.processJSONSchema = (t, n, r) => bo(e, t, n, r), e.in = t.in, e.out = t.out;
});
function ec(e, t) {
	return new $s({
		type: "pipe",
		in: e,
		out: t
	});
}
var tc = /*@__PURE__*/ q("ZodReadonly", (e, t) => {
	Ur.init(e, t), Bo.init(e, t), e._zod.processJSONSchema = (t, n, r) => xo(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function nc(e) {
	return new tc({
		type: "readonly",
		innerType: e
	});
}
var rc = /*@__PURE__*/ q("ZodCustom", (e, t) => {
	Gr.init(e, t), Bo.init(e, t), e._zod.processJSONSchema = (t, n, r) => to(e, t, n, r);
});
function ic(e, t = {}) {
	return /* @__PURE__ */ ga(rc, e, t);
}
function ac(e, t) {
	return /* @__PURE__ */ _a(e, t);
}
// src/domain/seller.types.ts
var oc = [
	"cafe",
	"tradesman",
	"artist"
], sc = [
	10,
	50,
	200,
	500
], cc = [
	10,
	30,
	100,
	300
], lc = Os({
	data: Os({
		mapTheme: Is(oc).optional(),
		showListing: bs().optional(),
		collapsedListingLabel: Uo().trim().min(1).optional(),
		sellers: Es(Os({
			id: Uo(),
			name: Uo().min(1),
			category: Uo(),
			categories: Es(Uo().trim().min(1)).optional(),
			lat: gs(),
			lng: gs(),
			description: Uo(),
			website: $o().optional(),
			rating: gs().min(0).max(5).optional()
		}).strict()),
		defaultCenter: Os({
			lat: gs(),
			lng: gs()
		}).strict(),
		zoom: gs().int().positive(),
		country: Uo().length(2)
	}).strict().refine((e) => !e.showListing || !!e.collapsedListingLabel, {
		path: ["collapsedListingLabel"],
		message: "A listing label is required when showListing is true."
	}),
	translations: Ps(Uo(), Uo()).optional(),
	integration: Os({ requires: Es(Is(["googleMaps"])) }).strict()
}).strict();
function uc(e) {
	return lc.parse(e);
}
// src/bootstrap/config/ConfigSchemaRuntime.ts
var dc = Os({ integrations: Os({ googleMaps: Os({ apiKey: Uo() }) }) });
function fc(e) {
	return dc.parse(e);
}
// src/bootstrap/config/Config.ts
var pc = "sellerfinder";
function mc(e, t, n) {
	try {
		let r = hc(uc(e), fc(t));
		return n?.log("bootstrap", "Config resolved", {
			data: r.data,
			integrations: r.integrations,
			translations: r.translations
		}), n?.log("bootstrap", "Config resolved", e), Object.freeze(r);
	} catch (e) {
		throw n?.log("bootstrap", "Invalid widget contract", e instanceof Error ? e.message : e, "error"), e;
	}
}
function hc(e, t) {
	return {
		data: e.data,
		integrations: t.integrations,
		translations: e.translations
	};
}
// src/activity/Context/ActivityContext.tsx
var gc = r(void 0);
// ../../packages/widget-build/shared-resources/framework/activity/activity.guard.ts
function _c() {
	if (typeof window > "u") return [];
	let e = new URLSearchParams(window.location.search).get("reactedge_debug");
	return e ? e === "1" || e === "all" ? ["all"] : e.split(",").map((e) => e.trim().toLowerCase()) : null;
}
// ../../packages/widget-build/shared-resources/framework/activity/index.ts
var vc = class {
	widgetId;
	instance;
	correlationId;
	constructor(e, t) {
		this.widgetId = e, t !== void 0 && (this.instance = t);
	}
	log(e, t, n, r = "info") {
		let i = {
			widget: this.widgetId,
			instance: this.instance ?? this.widgetId,
			phase: e,
			message: t,
			level: r,
			data: n,
			ts: Date.now()
		};
		if (this.isEnabled()) {
			let t = `[${this.widgetId}] ${e}`;
			r === "error" ? console.error(t, i) : r === "warn" ? console.warn(t, i) : console.log(t, i);
		}
		this.dispatchActivityEvent(i);
	}
	group(e, t) {
		if (this.isEnabled()) {
			if (console.group(`[ReactEdge] ${e}`), t) for (let [e, n] of Object.entries(t)) console.log(`${e}:`, n);
			console.groupEnd();
		}
	}
	debug(e, t) {
		if (this.isEnabled() && (console.group(`[ReactEdge] ${e}`), t)) for (let [e, n] of Object.entries(t)) console.debug(`${e}:`, n);
	}
	ready() {
		let e = "widget-ready", t = {
			widget: this.widgetId,
			instance: this.instance ?? this.widgetId,
			phase: e,
			message: "The widget is now ready to take over the SSR",
			level: "info",
			data: null,
			ts: Date.now()
		};
		if (this.isEnabled()) {
			let n = `[${this.widgetId}] ${e}`;
			console.log(n, t);
		}
		this.dispatchActivityEvent(t);
	}
	dispatchActivityEvent(e) {
		typeof window < "u" && window.dispatchEvent(new CustomEvent("reactedge:activity", { detail: e }));
	}
	isEnabled() {
		let e = _c();
		return e !== null && (e.includes("all") || e.includes(this.widgetId.toLowerCase()));
	}
	setCorrelationId(e) {
		this.correlationId = e;
	}
	getCorrelationId() {
		return this.correlationId;
	}
}, yc = gc.Provider, bc = ({ children: e, hostElement: t }) => {
	let n = new vc(pc, (t ?? document.documentElement).dataset.instance);
	return /* @__PURE__ */ p(yc, {
		value: n,
		children: e
	});
};
// src/activity/Context/useActivityContext.ts
function xc() {
	let e = s(gc);
	if (!e) throw Error("useInstanceState must be used within InstanceStateProvider");
	return e;
}
// src/state/Translation/TranslationState.tsx
var Sc = r(void 0);
// src/lib/translate.ts
function Cc(e) {
	return (t, ...n) => {
		let r = e?.[t] ?? t;
		n.forEach((e, t) => {
			let n = t + 1;
			r = r.replace(RegExp(`%${n}`, "g"), String(e));
		});
		let i = 0;
		return r = r.replace(/%s/g, () => i < n.length ? String(n[i++]) : "%s");
	};
}
// src/state/Translation/TranslationStateProvider.tsx
var wc = Sc.Provider, Tc = ({ children: e, translations: t }) => {
	let n = l(() => Cc(t), [t]);
	return /* @__PURE__ */ p(wc, {
		value: { t: n },
		children: e
	});
};
// src/bootstrap/view/WidgetView.tsx
function Ec({ t: e }) {
	return /* @__PURE__ */ m("section", {
		className: "sellerFinderLoading",
		role: "status",
		"aria-atomic": "true",
		children: [/* @__PURE__ */ m("svg", {
			width: "48",
			height: "48",
			viewBox: "0 0 48 48",
			fill: "none",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ p("circle", {
					cx: "24",
					cy: "24",
					r: "21",
					stroke: "currentColor",
					strokeOpacity: ".15",
					strokeWidth: "3"
				}),
				/* @__PURE__ */ p("path", {
					d: "M24 3a21 21 0 0 1 21 21",
					stroke: "currentColor",
					strokeWidth: "3",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ p("path", {
					d: "M24 36s-9-9-9-14a9 9 0 1 1 18 0c0 5-9 14-9 14Z",
					fill: "var(--accent, #8B304A)"
				}),
				/* @__PURE__ */ p("circle", {
					cx: "24",
					cy: "22",
					r: "3",
					fill: "white"
				})
			]
		}), e("Loading map…")]
	});
}
// ../../node_modules/@react-google-maps/api/dist/esm.js
function Dc(e) {
	"@babel/helpers - typeof";
	return Dc = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, Dc(e);
}
function Oc(e, t) {
	if (Dc(e) != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (Dc(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function kc(e) {
	var t = Oc(e, "string");
	return Dc(t) == "symbol" ? t : t + "";
}
function Y(e, t, n) {
	return (t = kc(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Ac(e) {
	return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var jc, Mc;
function Nc() {
	if (Mc) return jc;
	Mc = 1;
	var e = process.env.NODE_ENV;
	return jc = function(t, n, r, i, a, o, s, c) {
		if (e !== "production" && n === void 0) throw Error("invariant requires an error message argument");
		if (!t) {
			var l;
			if (n === void 0) l = /* @__PURE__ */ Error("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");
			else {
				var u = [
					r,
					i,
					a,
					o,
					s,
					c
				], d = 0;
				l = Error(n.replace(/%s/g, function() {
					return u[d++];
				})), l.name = "Invariant Violation";
			}
			throw l.framesToPop = 1, l;
		}
	};
}
var Pc = /*@__PURE__*/ Ac(Nc()), X = r(null);
function Fc() {
	Pc(!!s, "useGoogleMap is React hook and requires React version 16.8+");
	var e = s(X);
	return Pc(!!e, "useGoogleMap needs a GoogleMap available up in the tree"), e;
}
function Ic(e, t, n) {
	return Object.keys(e).reduce(function(n, r) {
		return t(n, e[r], r);
	}, n);
}
function Lc(e, t) {
	Object.keys(e).forEach((n) => t(e[n], n));
}
function Rc(e, t, n, r) {
	var i = {};
	return Lc(e, (e, a) => {
		var o = n[a];
		o !== t[a] && (i[a] = o, e(r, o));
	}), i;
}
function zc(e, t, n) {
	return Ic(n, function(n, r, i) {
		return typeof e[i] == "function" && n.push(google.maps.event.addListener(t, r, e[i])), n;
	}, []);
}
function Bc(e) {
	google.maps.event.removeListener(e);
}
function Z() {
	(arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : []).forEach(Bc);
}
function Q(e) {
	var { updaterMap: t, eventMap: n, prevProps: r, nextProps: i, instance: a } = e, o = zc(i, a, n);
	return Rc(t, r, i, a), o;
}
var Vc = {
	onDblClick: "dblclick",
	onDragEnd: "dragend",
	onDragStart: "dragstart",
	onMapTypeIdChanged: "maptypeid_changed",
	onMouseMove: "mousemove",
	onMouseOut: "mouseout",
	onMouseOver: "mouseover",
	onMouseDown: "mousedown",
	onMouseUp: "mouseup",
	onRightClick: "rightclick",
	onTilesLoaded: "tilesloaded",
	onBoundsChanged: "bounds_changed",
	onCenterChanged: "center_changed",
	onClick: "click",
	onDrag: "drag",
	onHeadingChanged: "heading_changed",
	onIdle: "idle",
	onProjectionChanged: "projection_changed",
	onResize: "resize",
	onTiltChanged: "tilt_changed",
	onZoomChanged: "zoom_changed"
}, Hc = {
	extraMapTypes(e, t) {
		t.forEach(function(t, n) {
			e.mapTypes.set(String(n), t);
		});
	},
	center(e, t) {
		e.setCenter(t);
	},
	clickableIcons(e, t) {
		e.setClickableIcons(t);
	},
	heading(e, t) {
		e.setHeading(t);
	},
	mapTypeId(e, t) {
		e.setMapTypeId(t);
	},
	options(e, t) {
		e.setOptions(t);
	},
	streetView(e, t) {
		e.setStreetView(t);
	},
	tilt(e, t) {
		e.setTilt(t);
	},
	zoom(e, t) {
		e.setZoom(t);
	}
};
function Uc(e) {
	var { children: t, options: n, id: r, mapContainerStyle: i, mapContainerClassName: a, center: o, onClick: s, onDblClick: l, onDrag: f, onDragEnd: m, onDragStart: h, onMouseMove: g, onMouseOut: _, onMouseOver: v, onMouseDown: y, onMouseUp: b, onRightClick: x, onCenterChanged: S, onLoad: C, onUnmount: w } = e, [T, E] = d(null), D = u(null), [O, k] = d(null), [A, j] = d(null), [M, N] = d(null), [P, F] = d(null), [I, L] = d(null), [R, z] = d(null), [B, V] = d(null), [H, U] = d(null), [W, ee] = d(null), [te, ne] = d(null), [re, ie] = d(null), [G, ae] = d(null);
	return c(() => {
		n && T !== null && T.setOptions(n);
	}, [T, n]), c(() => {
		T !== null && o !== void 0 && T.setCenter(o);
	}, [T, o]), c(() => {
		T && l && (A !== null && google.maps.event.removeListener(A), j(google.maps.event.addListener(T, "dblclick", l)));
	}, [l]), c(() => {
		T && m && (M !== null && google.maps.event.removeListener(M), N(google.maps.event.addListener(T, "dragend", m)));
	}, [m]), c(() => {
		T && h && (P !== null && google.maps.event.removeListener(P), F(google.maps.event.addListener(T, "dragstart", h)));
	}, [h]), c(() => {
		T && y && (I !== null && google.maps.event.removeListener(I), L(google.maps.event.addListener(T, "mousedown", y)));
	}, [y]), c(() => {
		T && g && (R !== null && google.maps.event.removeListener(R), z(google.maps.event.addListener(T, "mousemove", g)));
	}, [g]), c(() => {
		T && _ && (B !== null && google.maps.event.removeListener(B), V(google.maps.event.addListener(T, "mouseout", _)));
	}, [_]), c(() => {
		T && v && (H !== null && google.maps.event.removeListener(H), U(google.maps.event.addListener(T, "mouseover", v)));
	}, [v]), c(() => {
		T && b && (W !== null && google.maps.event.removeListener(W), ee(google.maps.event.addListener(T, "mouseup", b)));
	}, [b]), c(() => {
		T && x && (te !== null && google.maps.event.removeListener(te), ne(google.maps.event.addListener(T, "rightclick", x)));
	}, [x]), c(() => {
		T && s && (re !== null && google.maps.event.removeListener(re), ie(google.maps.event.addListener(T, "click", s)));
	}, [s]), c(() => {
		T && f && (G !== null && google.maps.event.removeListener(G), ae(google.maps.event.addListener(T, "drag", f)));
	}, [f]), c(() => {
		T && S && (O !== null && google.maps.event.removeListener(O), k(google.maps.event.addListener(T, "center_changed", S)));
	}, [s]), c(() => {
		var e = D.current === null ? null : new google.maps.Map(D.current, n);
		return E(e), e !== null && C && C(e), () => {
			e !== null && w && w(e);
		};
	}, []), p("div", {
		id: r,
		ref: D,
		style: i,
		className: a,
		children: p(X.Provider, {
			value: T,
			children: T === null ? null : t
		})
	});
}
o(Uc);
var Wc = class extends t {
	constructor() {
		super(...arguments), Y(this, "state", { map: null }), Y(this, "registeredEvents", []), Y(this, "mapRef", null), Y(this, "getInstance", () => this.mapRef === null ? null : new google.maps.Map(this.mapRef, this.props.options)), Y(this, "panTo", (e) => {
			var t = this.getInstance();
			t && t.panTo(e);
		}), Y(this, "setMapCallback", () => {
			this.state.map !== null && this.props.onLoad && this.props.onLoad(this.state.map);
		}), Y(this, "getRef", (e) => {
			this.mapRef = e;
		});
	}
	componentDidMount() {
		var e = this.getInstance();
		this.registeredEvents = Q({
			updaterMap: Hc,
			eventMap: Vc,
			prevProps: {},
			nextProps: this.props,
			instance: e
		}), this.setState(function() {
			return { map: e };
		}, this.setMapCallback);
	}
	componentDidUpdate(e) {
		this.state.map !== null && (Z(this.registeredEvents), this.registeredEvents = Q({
			updaterMap: Hc,
			eventMap: Vc,
			prevProps: e,
			nextProps: this.props,
			instance: this.state.map
		}));
	}
	componentWillUnmount() {
		this.state.map !== null && (this.props.onUnmount && this.props.onUnmount(this.state.map), Z(this.registeredEvents));
	}
	render() {
		return p("div", {
			id: this.props.id,
			ref: this.getRef,
			style: this.props.mapContainerStyle,
			className: this.props.mapContainerClassName,
			children: p(X.Provider, {
				value: this.state.map,
				children: this.state.map === null ? null : this.props.children
			})
		});
	}
};
function Gc(e, t, n, r, i, a, o) {
	try {
		var s = e[a](o), c = s.value;
	} catch (e) {
		n(e);
		return;
	}
	s.done ? t(c) : Promise.resolve(c).then(r, i);
}
function Kc(e) {
	return function() {
		var t = this, n = arguments;
		return new Promise(function(r, i) {
			var a = e.apply(t, n);
			function o(e) {
				Gc(a, r, i, o, s, "next", e);
			}
			function s(e) {
				Gc(a, r, i, o, s, "throw", e);
			}
			o(void 0);
		});
	};
}
function qc(e) {
	var { googleMapsApiKey: t, googleMapsClientId: n, version: r = "weekly", language: i, region: a, libraries: o, channel: s, mapIds: c, authReferrerPolicy: l, apiUrl: u = "https://maps.googleapis.com" } = e, d = [];
	return Pc(t && n || !(t && n), "You need to specify either googleMapsApiKey or googleMapsClientId for @react-google-maps/api load script to work. You cannot use both at the same time."), t ? d.push(`key=${t}`) : n && d.push(`client=${n}`), r && d.push(`v=${r}`), i && d.push(`language=${i}`), a && d.push(`region=${a}`), o && o.length && d.push(`libraries=${o.sort().join(",")}`), s && d.push(`channel=${s}`), c && c.length && d.push(`map_ids=${c.join(",")}`), l && d.push(`auth_referrer_policy=${l}`), d.push("loading=async"), d.push("callback=initMap"), `${u}/maps/api/js?${d.join("&")}`;
}
var Jc = typeof document < "u";
function Yc(e) {
	var { url: t, id: n, nonce: r } = e;
	return Jc ? new Promise(function(e, i) {
		var a = document.getElementById(n), o = window;
		if (a) {
			var s = a.getAttribute("data-state");
			if (a.src === t && s !== "error") {
				if (s === "ready") return e(n);
				var c = o.initMap, l = a.onerror;
				o.initMap = function() {
					c && c(), e(n);
				}, a.onerror = function(e) {
					l && l(e), i(e);
				};
				return;
			}
			a.remove();
		}
		var u = document.createElement("script");
		u.type = "text/javascript", u.src = t, u.id = n, u.async = !0, u.nonce = r || "", u.onerror = function(e) {
			u.setAttribute("data-state", "error"), i(e);
		}, o.initMap = function() {
			u.setAttribute("data-state", "ready"), e(n);
		}, document.head.appendChild(u);
	}).catch((e) => {
		throw console.error("injectScript error: ", e), e;
	}) : Promise.reject(/* @__PURE__ */ Error("document is undefined"));
}
function Xc(e) {
	var t = e.href;
	return t && (t.indexOf("https://fonts.googleapis.com/css?family=Roboto") === 0 || t.indexOf("https://fonts.googleapis.com/css?family=Google+Sans+Text") === 0) ? !0 : e.tagName.toLowerCase() === "style" && e.styleSheet && e.styleSheet.cssText && e.styleSheet.cssText.replace("\r\n", "").indexOf(".gm-style") === 0 ? (e.styleSheet.cssText = "", !0) : e.tagName.toLowerCase() === "style" && e.innerHTML && e.innerHTML.replace("\r\n", "").indexOf(".gm-style") === 0 ? (e.innerHTML = "", !0) : e.tagName.toLowerCase() === "style" && !e.styleSheet && !e.innerHTML;
}
function Zc() {
	var e = document.getElementsByTagName("head")[0];
	if (e) {
		var t = e.insertBefore.bind(e);
		e.insertBefore = function(n, r) {
			return Xc(n) || Reflect.apply(t, e, [n, r]), n;
		};
		var n = e.appendChild.bind(e);
		e.appendChild = function(t) {
			return Xc(t) || Reflect.apply(n, e, [t]), t;
		};
	}
}
var Qc = !1;
function $c() {
	return p("div", { children: "Loading..." });
}
var el = {
	id: "script-loader",
	version: "weekly"
}, tl = class extends t {
	constructor() {
		super(...arguments), Y(this, "check", null), Y(this, "state", { loaded: !1 }), Y(this, "cleanupCallback", () => {
			delete window.google.maps, this.injectScript();
		}), Y(this, "isCleaningUp", /*#__PURE__*/ Kc(function* () {
			function e(e) {
				if (!Qc) e();
				else if (Jc) var t = window.setInterval(function() {
					Qc || (window.clearInterval(t), e());
				}, 1);
			}
			return new Promise(e);
		})), Y(this, "cleanup", () => {
			Qc = !0;
			var e = document.getElementById(this.props.id);
			e && e.parentNode && e.parentNode.removeChild(e), Array.prototype.slice.call(document.getElementsByTagName("script")).filter(function(e) {
				return typeof e.src == "string" && e.src.includes("maps.googleapis");
			}).forEach(function(e) {
				e.parentNode && e.parentNode.removeChild(e);
			}), Array.prototype.slice.call(document.getElementsByTagName("link")).filter(function(e) {
				return e.href === "https://fonts.googleapis.com/css?family=Roboto:300,400,500,700|Google+Sans";
			}).forEach(function(e) {
				e.parentNode && e.parentNode.removeChild(e);
			}), Array.prototype.slice.call(document.getElementsByTagName("style")).filter(function(e) {
				return e.innerText !== void 0 && e.innerText.length > 0 && e.innerText.includes(".gm-");
			}).forEach(function(e) {
				e.parentNode && e.parentNode.removeChild(e);
			});
		}), Y(this, "injectScript", () => {
			this.props.preventGoogleFontsLoading && Zc(), Pc(!!this.props.id, "LoadScript requires \"id\" prop to be a string: %s", this.props.id), Yc({
				id: this.props.id,
				nonce: this.props.nonce,
				url: qc(this.props)
			}).then(() => {
				this.props.onLoad && this.props.onLoad(), this.setState(function() {
					return { loaded: !0 };
				});
			}).catch((e) => {
				this.props.onError && this.props.onError(e), console.error(`
          There has been an Error with loading Google Maps API script, please check that you provided correct google API key (${this.props.googleMapsApiKey || "-"}) or Client ID (${this.props.googleMapsClientId || "-"}) to <LoadScript />
          Otherwise it is a Network issue.
        `);
			});
		}), Y(this, "getRef", (e) => {
			this.check = e;
		});
	}
	componentDidMount() {
		if (Jc) {
			if (window.google && window.google.maps && !Qc) {
				console.error("google api is already presented");
				return;
			}
			this.isCleaningUp().then(this.injectScript).catch(function(e) {
				console.error("Error at injecting script after cleaning up: ", e);
			});
		}
	}
	componentDidUpdate(e) {
		this.props.libraries !== e.libraries && console.warn("Performance warning! LoadScript has been reloaded unintentionally! You should not pass `libraries` prop as new array. Please keep an array of libraries as static class property for Components and PureComponents, or just a const variable outside of component, or somewhere in config files or ENV variables"), Jc && e.language !== this.props.language && (this.cleanup(), this.setState(function() {
			return { loaded: !1 };
		}, this.cleanupCallback));
	}
	componentWillUnmount() {
		Jc && (this.cleanup(), window.setTimeout(() => {
			this.check || (delete window.google, Qc = !1);
		}, 1), this.props.onUnmount && this.props.onUnmount());
	}
	render() {
		return m(f, { children: [p("div", { ref: this.getRef }), this.state.loaded ? this.props.children : this.props.loadingElement || p($c, {})] });
	}
};
Y(tl, "defaultProps", el);
function nl(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.includes(r)) continue;
		n[r] = e[r];
	}
	return n;
}
function rl(e, t) {
	if (e == null) return {};
	var n, r, i = nl(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.includes(n) || {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
var il;
function al(e) {
	var { id: t = el.id, version: n = el.version, nonce: r, googleMapsApiKey: i, googleMapsClientId: a, language: o, region: s, libraries: l, preventGoogleFontsLoading: f, channel: p, mapIds: m, authReferrerPolicy: h, apiUrl: g = "https://maps.googleapis.com" } = e, _ = u(!1), [v, y] = d(!1), [b, x] = d(void 0);
	c(function() {
		return _.current = !0, () => {
			_.current = !1;
		};
	}, []), c(function() {
		Jc && f && Zc();
	}, [f]), c(function() {
		v && Pc(!!window.google, "useLoadScript was marked as loaded, but window.google is not present. Something went wrong.");
	}, [v]);
	var S = qc({
		version: n,
		googleMapsApiKey: i,
		googleMapsClientId: a,
		language: o,
		region: s,
		libraries: l,
		channel: p,
		mapIds: m,
		authReferrerPolicy: h,
		apiUrl: g
	});
	c(function() {
		if (!Jc) return;
		function e() {
			_.current && (y(!0), il = S);
		}
		window.google && window.google.maps && il === S ? e() : Yc({
			id: t,
			url: S,
			nonce: r
		}).then(e).catch(function(e) {
			_.current && x(e), console.warn(`
        There has been an Error with loading Google Maps API script, please check that you provided correct google API key (${i || "-"}) or Client ID (${a || "-"})
        Otherwise it is a Network issue.
      `), console.error(e);
		});
	}, [
		t,
		S,
		r
	]);
	var C = u(void 0);
	return c(function() {
		C.current && l !== C.current && console.warn("Performance warning! LoadScript has been reloaded unintentionally! You should not pass `libraries` prop as new array. Please keep an array of libraries as static class property for Components and PureComponents, or just a const variable outside of component, or somewhere in config files or ENV variables"), C.current = l;
	}, [l]), {
		isLoaded: v,
		loadError: b,
		url: S
	};
}
var ol = [
	"loadingElement",
	"onLoad",
	"onError",
	"onUnmount",
	"children"
], sl = p($c, {});
function cl(e) {
	var { loadingElement: t, onLoad: n, onError: r, onUnmount: i, children: a } = e, { isLoaded: o, loadError: s } = al(rl(e, ol));
	return c(function() {
		o && typeof n == "function" && n();
	}, [o, n]), c(function() {
		s && typeof r == "function" && r(s);
	}, [s, r]), c(function() {
		return () => {
			i && i();
		};
	}, [i]), o ? a : t || sl;
}
o(cl);
var ll;
(function(e) {
	e[e.INITIALIZED = 0] = "INITIALIZED", e[e.LOADING = 1] = "LOADING", e[e.SUCCESS = 2] = "SUCCESS", e[e.FAILURE = 3] = "FAILURE";
})(ll ||= {});
function ul(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function dl(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? ul(Object(n), !0).forEach(function(t) {
			Y(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ul(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var fl = {}, pl = { options(e, t) {
	e.setOptions(t);
} };
function ml(e) {
	var { options: t, onLoad: n, onUnmount: r } = e, i = s(X), [a, o] = d(null);
	return c(() => {
		a !== null && a.setMap(i);
	}, [i]), c(() => {
		t && a !== null && a.setOptions(t);
	}, [a, t]), c(() => {
		var e = new google.maps.TrafficLayer(dl(dl({}, t), {}, { map: i }));
		return o(e), n && n(e), () => {
			a !== null && (r && r(a), a.setMap(null));
		};
	}, []), null;
}
o(ml), Y(class extends t {
	constructor() {
		super(...arguments), Y(this, "state", { trafficLayer: null }), Y(this, "setTrafficLayerCallback", () => {
			this.state.trafficLayer !== null && this.props.onLoad && this.props.onLoad(this.state.trafficLayer);
		}), Y(this, "registeredEvents", []);
	}
	componentDidMount() {
		var e = new google.maps.TrafficLayer(dl(dl({}, this.props.options), {}, { map: this.context }));
		this.registeredEvents = Q({
			updaterMap: pl,
			eventMap: fl,
			prevProps: {},
			nextProps: this.props,
			instance: e
		}), this.setState(function() {
			return { trafficLayer: e };
		}, this.setTrafficLayerCallback);
	}
	componentDidUpdate(e) {
		this.state.trafficLayer !== null && (Z(this.registeredEvents), this.registeredEvents = Q({
			updaterMap: pl,
			eventMap: fl,
			prevProps: e,
			nextProps: this.props,
			instance: this.state.trafficLayer
		}));
	}
	componentWillUnmount() {
		this.state.trafficLayer !== null && (this.props.onUnmount && this.props.onUnmount(this.state.trafficLayer), Z(this.registeredEvents), this.state.trafficLayer.setMap(null));
	}
	render() {
		return null;
	}
}, "contextType", X);
function hl(e) {
	var { onLoad: t, onUnmount: n } = e, r = s(X), [i, a] = d(null);
	return c(() => {
		i !== null && i.setMap(r);
	}, [r]), c(() => {
		var e = new google.maps.BicyclingLayer();
		return a(e), e.setMap(r), t && t(e), () => {
			e !== null && (n && n(e), e.setMap(null));
		};
	}, []), null;
}
o(hl), Y(class extends t {
	constructor() {
		super(...arguments), Y(this, "state", { bicyclingLayer: null }), Y(this, "setBicyclingLayerCallback", () => {
			this.state.bicyclingLayer !== null && (this.state.bicyclingLayer.setMap(this.context), this.props.onLoad && this.props.onLoad(this.state.bicyclingLayer));
		});
	}
	componentDidMount() {
		var e = new google.maps.BicyclingLayer();
		this.setState(() => ({ bicyclingLayer: e }), this.setBicyclingLayerCallback);
	}
	componentWillUnmount() {
		this.state.bicyclingLayer !== null && (this.props.onUnmount && this.props.onUnmount(this.state.bicyclingLayer), this.state.bicyclingLayer.setMap(null));
	}
	render() {
		return null;
	}
}, "contextType", X);
function gl(e) {
	var { onLoad: t, onUnmount: n } = e, r = s(X), [i, a] = d(null);
	return c(() => {
		i !== null && i.setMap(r);
	}, [r]), c(() => {
		var e = new google.maps.TransitLayer();
		return a(e), e.setMap(r), t && t(e), () => {
			i !== null && (n && n(i), i.setMap(null));
		};
	}, []), null;
}
o(gl), Y(class extends t {
	constructor() {
		super(...arguments), Y(this, "state", { transitLayer: null }), Y(this, "setTransitLayerCallback", () => {
			this.state.transitLayer !== null && (this.state.transitLayer.setMap(this.context), this.props.onLoad && this.props.onLoad(this.state.transitLayer));
		});
	}
	componentDidMount() {
		var e = new google.maps.TransitLayer();
		this.setState(function() {
			return { transitLayer: e };
		}, this.setTransitLayerCallback);
	}
	componentWillUnmount() {
		this.state.transitLayer !== null && (this.props.onUnmount && this.props.onUnmount(this.state.transitLayer), this.state.transitLayer.setMap(null));
	}
	render() {
		return null;
	}
}, "contextType", X);
function _l(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function vl(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? _l(Object(n), !0).forEach(function(t) {
			Y(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : _l(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var yl = {
	onCircleComplete: "circlecomplete",
	onMarkerComplete: "markercomplete",
	onOverlayComplete: "overlaycomplete",
	onPolygonComplete: "polygoncomplete",
	onPolylineComplete: "polylinecomplete",
	onRectangleComplete: "rectanglecomplete"
}, bl = {
	drawingMode(e, t) {
		e.setDrawingMode(t);
	},
	options(e, t) {
		e.setOptions(t);
	}
};
function xl(e) {
	var { options: t, drawingMode: n, onCircleComplete: r, onMarkerComplete: i, onOverlayComplete: a, onPolygonComplete: o, onPolylineComplete: l, onRectangleComplete: u, onLoad: f, onUnmount: p } = e, m = s(X), [h, g] = d(null), [_, v] = d(null), [y, b] = d(null), [x, S] = d(null), [C, w] = d(null), [T, E] = d(null), [D, O] = d(null);
	return c(() => {
		h !== null && h.setMap(m);
	}, [m]), c(() => {
		t && h !== null && h.setOptions(t);
	}, [h, t]), c(() => {
		h !== null && h.setDrawingMode(n ?? null);
	}, [h, n]), c(() => {
		h && r && (_ !== null && google.maps.event.removeListener(_), v(google.maps.event.addListener(h, "circlecomplete", r)));
	}, [h, r]), c(() => {
		h && i && (y !== null && google.maps.event.removeListener(y), b(google.maps.event.addListener(h, "markercomplete", i)));
	}, [h, i]), c(() => {
		h && a && (x !== null && google.maps.event.removeListener(x), S(google.maps.event.addListener(h, "overlaycomplete", a)));
	}, [h, a]), c(() => {
		h && o && (C !== null && google.maps.event.removeListener(C), w(google.maps.event.addListener(h, "polygoncomplete", o)));
	}, [h, o]), c(() => {
		h && l && (T !== null && google.maps.event.removeListener(T), E(google.maps.event.addListener(h, "polylinecomplete", l)));
	}, [h, l]), c(() => {
		h && u && (D !== null && google.maps.event.removeListener(D), O(google.maps.event.addListener(h, "rectanglecomplete", u)));
	}, [h, u]), c(() => {
		Pc(!!google.maps.drawing, "Did you include prop libraries={['drawing']} in the URL? %s", google.maps.drawing);
		var e = new google.maps.drawing.DrawingManager(vl(vl({}, t), {}, { map: m }));
		return n && e.setDrawingMode(n), r && v(google.maps.event.addListener(e, "circlecomplete", r)), i && b(google.maps.event.addListener(e, "markercomplete", i)), a && S(google.maps.event.addListener(e, "overlaycomplete", a)), o && w(google.maps.event.addListener(e, "polygoncomplete", o)), l && E(google.maps.event.addListener(e, "polylinecomplete", l)), u && O(google.maps.event.addListener(e, "rectanglecomplete", u)), g(e), f && f(e), () => {
			h !== null && (_ && google.maps.event.removeListener(_), y && google.maps.event.removeListener(y), x && google.maps.event.removeListener(x), C && google.maps.event.removeListener(C), T && google.maps.event.removeListener(T), D && google.maps.event.removeListener(D), p && p(h), h.setMap(null));
		};
	}, []), null;
}
o(xl), Y(class extends t {
	constructor(e) {
		super(e), Y(this, "registeredEvents", []), Y(this, "state", { drawingManager: null }), Y(this, "setDrawingManagerCallback", () => {
			this.state.drawingManager !== null && this.props.onLoad && this.props.onLoad(this.state.drawingManager);
		}), Pc(!!google.maps.drawing, "Did you include prop libraries={['drawing']} in the URL? %s", google.maps.drawing);
	}
	componentDidMount() {
		var e = new google.maps.drawing.DrawingManager(vl(vl({}, this.props.options), {}, { map: this.context }));
		this.registeredEvents = Q({
			updaterMap: bl,
			eventMap: yl,
			prevProps: {},
			nextProps: this.props,
			instance: e
		}), this.setState(function() {
			return { drawingManager: e };
		}, this.setDrawingManagerCallback);
	}
	componentDidUpdate(e) {
		this.state.drawingManager !== null && (Z(this.registeredEvents), this.registeredEvents = Q({
			updaterMap: bl,
			eventMap: yl,
			prevProps: e,
			nextProps: this.props,
			instance: this.state.drawingManager
		}));
	}
	componentWillUnmount() {
		this.state.drawingManager !== null && (this.props.onUnmount && this.props.onUnmount(this.state.drawingManager), Z(this.registeredEvents), this.state.drawingManager.setMap(null));
	}
	render() {
		return null;
	}
}, "contextType", X);
function Sl(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Cl(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Sl(Object(n), !0).forEach(function(t) {
			Y(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Sl(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var wl = {
	onAnimationChanged: "animation_changed",
	onClick: "click",
	onClickableChanged: "clickable_changed",
	onCursorChanged: "cursor_changed",
	onDblClick: "dblclick",
	onDrag: "drag",
	onDragEnd: "dragend",
	onDraggableChanged: "draggable_changed",
	onDragStart: "dragstart",
	onFlatChanged: "flat_changed",
	onIconChanged: "icon_changed",
	onMouseDown: "mousedown",
	onMouseOut: "mouseout",
	onMouseOver: "mouseover",
	onMouseUp: "mouseup",
	onPositionChanged: "position_changed",
	onRightClick: "rightclick",
	onShapeChanged: "shape_changed",
	onTitleChanged: "title_changed",
	onVisibleChanged: "visible_changed",
	onZindexChanged: "zindex_changed"
}, Tl = {
	animation(e, t) {
		e.setAnimation(t);
	},
	clickable(e, t) {
		e.setClickable(t);
	},
	cursor(e, t) {
		e.setCursor(t);
	},
	draggable(e, t) {
		e.setDraggable(t);
	},
	icon(e, t) {
		e.setIcon(t);
	},
	label(e, t) {
		e.setLabel(t);
	},
	map(e, t) {
		e.setMap(t);
	},
	opacity(e, t) {
		e.setOpacity(t);
	},
	options(e, t) {
		e.setOptions(t);
	},
	position(e, t) {
		e.setPosition(t);
	},
	shape(e, t) {
		e.setShape(t);
	},
	title(e, t) {
		e.setTitle(t);
	},
	visible(e, t) {
		e.setVisible(t);
	},
	zIndex(e, t) {
		e.setZIndex(t);
	}
}, El = {};
function Dl(t) {
	var { position: r, options: i, clusterer: o, noClustererRedraw: u, children: m, draggable: h, visible: g, animation: _, clickable: v, cursor: y, icon: b, label: x, opacity: S, shape: C, title: w, zIndex: T, onClick: E, onDblClick: D, onDrag: O, onDragEnd: k, onDragStart: A, onMouseOut: j, onMouseOver: M, onMouseUp: N, onMouseDown: P, onRightClick: F, onClickableChanged: I, onCursorChanged: L, onAnimationChanged: R, onDraggableChanged: z, onFlatChanged: B, onIconChanged: V, onPositionChanged: H, onShapeChanged: U, onTitleChanged: W, onVisibleChanged: ee, onZindexChanged: te, onLoad: ne, onUnmount: re } = t, ie = s(X), [G, ae] = d(null), [oe, se] = d(null), [ce, le] = d(null), [ue, de] = d(null), [fe, pe] = d(null), [me, he] = d(null), [ge, _e] = d(null), [ve, ye] = d(null), [be, xe] = d(null), [Se, Ce] = d(null), [we, Te] = d(null), [Ee, De] = d(null), [Oe, ke] = d(null), [Ae, je] = d(null), [Me, K] = d(null), [Ne, Pe] = d(null), [Fe, Ie] = d(null), [Le, Re] = d(null), [ze, q] = d(null), [Be, Ve] = d(null), [He, Ue] = d(null), [We, Ge] = d(null);
	c(() => {
		G !== null && G.setMap(ie);
	}, [ie]), c(() => {
		i !== void 0 && G !== null && G.setOptions(i);
	}, [G, i]), c(() => {
		h !== void 0 && G !== null && G.setDraggable(h);
	}, [G, h]), c(() => {
		r && G !== null && G.setPosition(r);
	}, [G, r]), c(() => {
		g !== void 0 && G !== null && G.setVisible(g);
	}, [G, g]), c(() => {
		G?.setAnimation(_);
	}, [G, _]), c(() => {
		G && v !== void 0 && G.setClickable(v);
	}, [G, v]), c(() => {
		G && y !== void 0 && G.setCursor(y);
	}, [G, y]), c(() => {
		G && b !== void 0 && G.setIcon(b);
	}, [G, b]), c(() => {
		G && x !== void 0 && G.setLabel(x);
	}, [G, x]), c(() => {
		G && S !== void 0 && G.setOpacity(S);
	}, [G, S]), c(() => {
		G && C !== void 0 && G.setShape(C);
	}, [G, C]), c(() => {
		G && w !== void 0 && G.setTitle(w);
	}, [G, w]), c(() => {
		G && T !== void 0 && G.setZIndex(T);
	}, [G, T]), c(() => {
		G && D && (oe !== null && google.maps.event.removeListener(oe), se(google.maps.event.addListener(G, "dblclick", D)));
	}, [D]), c(() => {
		G && k && (ce !== null && google.maps.event.removeListener(ce), le(google.maps.event.addListener(G, "dragend", k)));
	}, [k]), c(() => {
		G && A && (ue !== null && google.maps.event.removeListener(ue), de(google.maps.event.addListener(G, "dragstart", A)));
	}, [A]), c(() => {
		G && P && (fe !== null && google.maps.event.removeListener(fe), pe(google.maps.event.addListener(G, "mousedown", P)));
	}, [P]), c(() => {
		G && j && (me !== null && google.maps.event.removeListener(me), he(google.maps.event.addListener(G, "mouseout", j)));
	}, [j]), c(() => {
		G && M && (ge !== null && google.maps.event.removeListener(ge), _e(google.maps.event.addListener(G, "mouseover", M)));
	}, [M]), c(() => {
		G && N && (ve !== null && google.maps.event.removeListener(ve), ye(google.maps.event.addListener(G, "mouseup", N)));
	}, [N]), c(() => {
		G && F && (be !== null && google.maps.event.removeListener(be), xe(google.maps.event.addListener(G, "rightclick", F)));
	}, [F]), c(() => {
		G && E && (Se !== null && google.maps.event.removeListener(Se), Ce(google.maps.event.addListener(G, "click", E)));
	}, [E]), c(() => {
		G && O && (we !== null && google.maps.event.removeListener(we), Te(google.maps.event.addListener(G, "drag", O)));
	}, [O]), c(() => {
		G && I && (Ee !== null && google.maps.event.removeListener(Ee), De(google.maps.event.addListener(G, "clickable_changed", I)));
	}, [I]), c(() => {
		G && L && (Oe !== null && google.maps.event.removeListener(Oe), ke(google.maps.event.addListener(G, "cursor_changed", L)));
	}, [L]), c(() => {
		G && R && (Ae !== null && google.maps.event.removeListener(Ae), je(google.maps.event.addListener(G, "animation_changed", R)));
	}, [R]), c(() => {
		G && z && (Me !== null && google.maps.event.removeListener(Me), K(google.maps.event.addListener(G, "draggable_changed", z)));
	}, [z]), c(() => {
		G && B && (Ne !== null && google.maps.event.removeListener(Ne), Pe(google.maps.event.addListener(G, "flat_changed", B)));
	}, [B]), c(() => {
		G && V && (Fe !== null && google.maps.event.removeListener(Fe), Ie(google.maps.event.addListener(G, "icon_changed", V)));
	}, [V]), c(() => {
		G && H && (Le !== null && google.maps.event.removeListener(Le), Re(google.maps.event.addListener(G, "position_changed", H)));
	}, [H]), c(() => {
		G && U && (ze !== null && google.maps.event.removeListener(ze), q(google.maps.event.addListener(G, "shape_changed", U)));
	}, [U]), c(() => {
		G && W && (Be !== null && google.maps.event.removeListener(Be), Ve(google.maps.event.addListener(G, "title_changed", W)));
	}, [W]), c(() => {
		G && ee && (He !== null && google.maps.event.removeListener(He), Ue(google.maps.event.addListener(G, "visible_changed", ee)));
	}, [ee]), c(() => {
		G && te && (We !== null && google.maps.event.removeListener(We), Ge(google.maps.event.addListener(G, "zindex_changed", te)));
	}, [te]), c(() => {
		var e = Cl(Cl(Cl({}, i || El), o ? El : { map: ie }), {}, { position: r }), t = new google.maps.Marker(e);
		return o ? o.addMarker(t, !!u) : t.setMap(ie), r && t.setPosition(r), g !== void 0 && t.setVisible(g), h !== void 0 && t.setDraggable(h), v !== void 0 && t.setClickable(v), typeof y == "string" && t.setCursor(y), b && t.setIcon(b), x !== void 0 && t.setLabel(x), S !== void 0 && t.setOpacity(S), C && t.setShape(C), typeof w == "string" && t.setTitle(w), typeof T == "number" && t.setZIndex(T), D && se(google.maps.event.addListener(t, "dblclick", D)), k && le(google.maps.event.addListener(t, "dragend", k)), A && de(google.maps.event.addListener(t, "dragstart", A)), P && pe(google.maps.event.addListener(t, "mousedown", P)), j && he(google.maps.event.addListener(t, "mouseout", j)), M && _e(google.maps.event.addListener(t, "mouseover", M)), N && ye(google.maps.event.addListener(t, "mouseup", N)), F && xe(google.maps.event.addListener(t, "rightclick", F)), E && Ce(google.maps.event.addListener(t, "click", E)), O && Te(google.maps.event.addListener(t, "drag", O)), I && De(google.maps.event.addListener(t, "clickable_changed", I)), L && ke(google.maps.event.addListener(t, "cursor_changed", L)), R && je(google.maps.event.addListener(t, "animation_changed", R)), z && K(google.maps.event.addListener(t, "draggable_changed", z)), B && Pe(google.maps.event.addListener(t, "flat_changed", B)), V && Ie(google.maps.event.addListener(t, "icon_changed", V)), H && Re(google.maps.event.addListener(t, "position_changed", H)), U && q(google.maps.event.addListener(t, "shape_changed", U)), W && Ve(google.maps.event.addListener(t, "title_changed", W)), ee && Ue(google.maps.event.addListener(t, "visible_changed", ee)), te && Ge(google.maps.event.addListener(t, "zindex_changed", te)), ae(t), ne && ne(t), () => {
			oe !== null && google.maps.event.removeListener(oe), ce !== null && google.maps.event.removeListener(ce), ue !== null && google.maps.event.removeListener(ue), fe !== null && google.maps.event.removeListener(fe), me !== null && google.maps.event.removeListener(me), ge !== null && google.maps.event.removeListener(ge), ve !== null && google.maps.event.removeListener(ve), be !== null && google.maps.event.removeListener(be), Se !== null && google.maps.event.removeListener(Se), Ee !== null && google.maps.event.removeListener(Ee), Oe !== null && google.maps.event.removeListener(Oe), Ae !== null && google.maps.event.removeListener(Ae), Me !== null && google.maps.event.removeListener(Me), Ne !== null && google.maps.event.removeListener(Ne), Fe !== null && google.maps.event.removeListener(Fe), Le !== null && google.maps.event.removeListener(Le), Be !== null && google.maps.event.removeListener(Be), He !== null && google.maps.event.removeListener(He), We !== null && google.maps.event.removeListener(We), re && re(t), o ? o.removeMarker(t, !!u) : t && t.setMap(null);
		};
	}, []);
	var Ke = l(() => m ? e.map(m, (e) => a(e) ? n(e, { anchor: G }) : e) : null, [m, G]);
	return p(f, { children: Ke }) || null;
}
o(Dl);
var Ol = class extends t {
	constructor() {
		super(...arguments), Y(this, "registeredEvents", []);
	}
	componentDidMount() {
		var e = this;
		return Kc(function* () {
			var t = Cl(Cl(Cl({}, e.props.options || El), e.props.clusterer ? El : { map: e.context }), {}, { position: e.props.position });
			e.marker = new google.maps.Marker(t), e.props.clusterer ? e.props.clusterer.addMarker(e.marker, !!e.props.noClustererRedraw) : e.marker.setMap(e.context), e.registeredEvents = Q({
				updaterMap: Tl,
				eventMap: wl,
				prevProps: {},
				nextProps: e.props,
				instance: e.marker
			}), e.props.onLoad && e.props.onLoad(e.marker);
		})();
	}
	componentDidUpdate(e) {
		this.marker && (Z(this.registeredEvents), this.registeredEvents = Q({
			updaterMap: Tl,
			eventMap: wl,
			prevProps: e,
			nextProps: this.props,
			instance: this.marker
		}));
	}
	componentWillUnmount() {
		this.marker && (this.props.onUnmount && this.props.onUnmount(this.marker), Z(this.registeredEvents), this.props.clusterer ? this.props.clusterer.removeMarker(this.marker, !!this.props.noClustererRedraw) : this.marker && this.marker.setMap(null));
	}
	render() {
		return (this.props.children ? e.map(this.props.children, (e) => a(e) ? n(e, { anchor: this.marker }) : e) : null) || null;
	}
};
Y(Ol, "contextType", X);
var kl = function() {
	function e(t, n) {
		t.getClusterer().extend(e, google.maps.OverlayView), this.cluster = t, this.clusterClassName = this.cluster.getClusterer().getClusterClass(), this.className = this.clusterClassName, this.styles = n, this.center = void 0, this.div = null, this.sums = null, this.visible = !1, this.boundsChangedListener = null, this.url = "", this.height = 0, this.width = 0, this.anchorText = [0, 0], this.anchorIcon = [0, 0], this.textColor = "black", this.textSize = 11, this.textDecoration = "none", this.fontWeight = "bold", this.fontStyle = "normal", this.fontFamily = "Arial,sans-serif", this.backgroundPosition = "0 0", this.cMouseDownInCluster = null, this.cDraggingMapByCluster = null, this.timeOut = null, this.setMap(t.getMap()), this.onBoundsChanged = this.onBoundsChanged.bind(this), this.onMouseDown = this.onMouseDown.bind(this), this.onClick = this.onClick.bind(this), this.onMouseOver = this.onMouseOver.bind(this), this.onMouseOut = this.onMouseOut.bind(this), this.onAdd = this.onAdd.bind(this), this.onRemove = this.onRemove.bind(this), this.draw = this.draw.bind(this), this.hide = this.hide.bind(this), this.show = this.show.bind(this), this.useStyle = this.useStyle.bind(this), this.setCenter = this.setCenter.bind(this), this.getPosFromLatLng = this.getPosFromLatLng.bind(this);
	}
	return e.prototype.onBoundsChanged = function() {
		this.cDraggingMapByCluster = this.cMouseDownInCluster;
	}, e.prototype.onMouseDown = function() {
		this.cMouseDownInCluster = !0, this.cDraggingMapByCluster = !1;
	}, e.prototype.onClick = function(e) {
		if (this.cMouseDownInCluster = !1, !this.cDraggingMapByCluster) {
			var t = this.cluster.getClusterer();
			if (google.maps.event.trigger(t, "click", this.cluster), google.maps.event.trigger(t, "clusterclick", this.cluster), t.getZoomOnClick()) {
				var n = t.getMaxZoom(), r = this.cluster.getBounds(), i = t.getMap();
				i !== null && "fitBounds" in i && i.fitBounds(r), this.timeOut = window.setTimeout(function() {
					var e = t.getMap();
					if (e !== null) {
						"fitBounds" in e && e.fitBounds(r);
						var i = e.getZoom() || 0;
						n !== null && i > n && e.setZoom(n + 1);
					}
				}, 100);
			}
			e.cancelBubble = !0, e.stopPropagation && e.stopPropagation();
		}
	}, e.prototype.onMouseOver = function() {
		google.maps.event.trigger(this.cluster.getClusterer(), "mouseover", this.cluster);
	}, e.prototype.onMouseOut = function() {
		google.maps.event.trigger(this.cluster.getClusterer(), "mouseout", this.cluster);
	}, e.prototype.onAdd = function() {
		var e;
		this.div = document.createElement("div"), this.div.className = this.className, this.visible && this.show(), (e = this.getPanes()) == null || e.overlayMouseTarget.appendChild(this.div);
		var t = this.getMap();
		t !== null && (this.boundsChangedListener = google.maps.event.addListener(t, "bounds_changed", this.onBoundsChanged), this.div.addEventListener("mousedown", this.onMouseDown), this.div.addEventListener("click", this.onClick), this.div.addEventListener("mouseover", this.onMouseOver), this.div.addEventListener("mouseout", this.onMouseOut));
	}, e.prototype.onRemove = function() {
		this.div && this.div.parentNode && (this.hide(), this.boundsChangedListener !== null && google.maps.event.removeListener(this.boundsChangedListener), this.div.removeEventListener("mousedown", this.onMouseDown), this.div.removeEventListener("click", this.onClick), this.div.removeEventListener("mouseover", this.onMouseOver), this.div.removeEventListener("mouseout", this.onMouseOut), this.div.parentNode.removeChild(this.div), this.timeOut !== null && (window.clearTimeout(this.timeOut), this.timeOut = null), this.div = null);
	}, e.prototype.draw = function() {
		if (this.visible && this.div !== null && this.center) {
			var e = this.getPosFromLatLng(this.center);
			this.div.style.top = e === null ? "0" : `${e.y}px`, this.div.style.left = e === null ? "0" : `${e.x}px`;
		}
	}, e.prototype.hide = function() {
		this.div && (this.div.style.display = "none"), this.visible = !1;
	}, e.prototype.show = function() {
		if (this.div && this.center) {
			var e = this.sums === null || this.sums.title === void 0 || this.sums.title === "" ? this.cluster.getClusterer().getTitle() : this.sums.title, t = this.backgroundPosition.split(" "), n = parseInt(t[0]?.replace(/^\s+|\s+$/g, "") || "0", 10), r = parseInt(t[1]?.replace(/^\s+|\s+$/g, "") || "0", 10), i = this.getPosFromLatLng(this.center);
			this.div.className = this.className, this.div.setAttribute("style", `cursor: pointer; position: absolute; top: ${i === null ? "0" : `${i.y}px`}; left: ${i === null ? "0" : `${i.x}px`}; width: ${this.width}px; height: ${this.height}px; `);
			var a = document.createElement("img");
			a.alt = e, a.src = this.url, a.width = this.width, a.height = this.height, a.setAttribute("style", `position: absolute; top: ${r}px; left: ${n}px`), this.cluster.getClusterer().enableRetinaIcons || (a.style.clip = `rect(-${r}px, -${n + this.width}px, -${r + this.height}, -${n})`);
			var o = document.createElement("div");
			o.setAttribute("style", `position: absolute; top: ${this.anchorText[0]}px; left: ${this.anchorText[1]}px; color: ${this.textColor}; font-size: ${this.textSize}px; font-family: ${this.fontFamily}; font-weight: ${this.fontWeight}; fontStyle: ${this.fontStyle}; text-decoration: ${this.textDecoration}; text-align: center; width: ${this.width}px; line-height: ${this.height}px`), this.sums?.text && (o.innerText = `${this.sums?.text}`), this.sums?.html && (o.innerHTML = `${this.sums?.html}`), this.div.innerHTML = "", this.div.appendChild(a), this.div.appendChild(o), this.div.title = e, this.div.style.display = "";
		}
		this.visible = !0;
	}, e.prototype.useStyle = function(e) {
		this.sums = e;
		var t = this.cluster.getClusterer().getStyles(), n = t[Math.min(t.length - 1, Math.max(0, e.index - 1))];
		n && (this.url = n.url, this.height = n.height, this.width = n.width, n.className && (this.className = `${this.clusterClassName} ${n.className}`), this.anchorText = n.anchorText || [0, 0], this.anchorIcon = n.anchorIcon || [this.height / 2, this.width / 2], this.textColor = n.textColor || "black", this.textSize = n.textSize || 11, this.textDecoration = n.textDecoration || "none", this.fontWeight = n.fontWeight || "bold", this.fontStyle = n.fontStyle || "normal", this.fontFamily = n.fontFamily || "Arial,sans-serif", this.backgroundPosition = n.backgroundPosition || "0 0");
	}, e.prototype.setCenter = function(e) {
		this.center = e;
	}, e.prototype.getPosFromLatLng = function(e) {
		var t = this.getProjection().fromLatLngToDivPixel(e);
		return t !== null && (t.x -= this.anchorIcon[1], t.y -= this.anchorIcon[0]), t;
	}, e;
}(), Al = function() {
	function e(e) {
		this.markerClusterer = e, this.map = this.markerClusterer.getMap(), this.gridSize = this.markerClusterer.getGridSize(), this.minClusterSize = this.markerClusterer.getMinimumClusterSize(), this.averageCenter = this.markerClusterer.getAverageCenter(), this.markers = [], this.center = void 0, this.bounds = null, this.clusterIcon = new kl(this, this.markerClusterer.getStyles()), this.getSize = this.getSize.bind(this), this.getMarkers = this.getMarkers.bind(this), this.getCenter = this.getCenter.bind(this), this.getMap = this.getMap.bind(this), this.getClusterer = this.getClusterer.bind(this), this.getBounds = this.getBounds.bind(this), this.remove = this.remove.bind(this), this.addMarker = this.addMarker.bind(this), this.isMarkerInClusterBounds = this.isMarkerInClusterBounds.bind(this), this.calculateBounds = this.calculateBounds.bind(this), this.updateIcon = this.updateIcon.bind(this), this.isMarkerAlreadyAdded = this.isMarkerAlreadyAdded.bind(this);
	}
	return e.prototype.getSize = function() {
		return this.markers.length;
	}, e.prototype.getMarkers = function() {
		return this.markers;
	}, e.prototype.getCenter = function() {
		return this.center;
	}, e.prototype.getMap = function() {
		return this.map;
	}, e.prototype.getClusterer = function() {
		return this.markerClusterer;
	}, e.prototype.getBounds = function() {
		for (var e = new google.maps.LatLngBounds(this.center, this.center), t = this.getMarkers(), n = 0, r = t; n < r.length; n++) {
			var i = r[n].getPosition();
			i && e.extend(i);
		}
		return e;
	}, e.prototype.remove = function() {
		this.clusterIcon.setMap(null), this.markers = [], delete this.markers;
	}, e.prototype.addMarker = function(e) {
		if (this.isMarkerAlreadyAdded(e)) return !1;
		if (!this.center) {
			var t = e.getPosition();
			t && (this.center = t, this.calculateBounds());
		} else if (this.averageCenter) {
			var t = e.getPosition();
			if (t) {
				var n = this.markers.length + 1;
				this.center = new google.maps.LatLng((this.center.lat() * (n - 1) + t.lat()) / n, (this.center.lng() * (n - 1) + t.lng()) / n), this.calculateBounds();
			}
		}
		e.isAdded = !0, this.markers.push(e);
		var r = this.markers.length, i = this.markerClusterer.getMaxZoom(), a = this.map?.getZoom();
		if (i !== null && a !== void 0 && a > i) e.getMap() !== this.map && e.setMap(this.map);
		else if (r < this.minClusterSize) e.getMap() !== this.map && e.setMap(this.map);
		else if (r === this.minClusterSize) for (var o = 0, s = this.markers; o < s.length; o++) s[o].setMap(null);
		else e.setMap(null);
		return !0;
	}, e.prototype.isMarkerInClusterBounds = function(e) {
		if (this.bounds !== null) {
			var t = e.getPosition();
			if (t) return this.bounds.contains(t);
		}
		return !1;
	}, e.prototype.calculateBounds = function() {
		this.bounds = this.markerClusterer.getExtendedBounds(new google.maps.LatLngBounds(this.center, this.center));
	}, e.prototype.updateIcon = function() {
		var e = this.markers.length, t = this.markerClusterer.getMaxZoom(), n = this.map?.getZoom();
		t !== null && n !== void 0 && n > t || e < this.minClusterSize ? this.clusterIcon.hide() : (this.center && this.clusterIcon.setCenter(this.center), this.clusterIcon.useStyle(this.markerClusterer.getCalculator()(this.markers, this.markerClusterer.getStyles().length)), this.clusterIcon.show());
	}, e.prototype.isMarkerAlreadyAdded = function(e) {
		if (this.markers.includes) return this.markers.includes(e);
		for (var t = 0; t < this.markers.length; t++) if (e === this.markers[t]) return !0;
		return !1;
	}, e;
}();
function jl(e, t) {
	var n = e.length, r = n.toString().length, i = Math.min(r, t);
	return {
		text: n.toString(),
		index: i,
		title: ""
	};
}
var Ml = 2e3, Nl = 500, Pl = "https://developers.google.com/maps/documentation/javascript/examples/markerclusterer/m", Fl = "png", Il = [
	53,
	56,
	66,
	78,
	90
], Ll = "cluster", Rl = function() {
	function e(t, n, r) {
		n === void 0 && (n = []), r === void 0 && (r = {}), this.getMinimumClusterSize = this.getMinimumClusterSize.bind(this), this.setMinimumClusterSize = this.setMinimumClusterSize.bind(this), this.getEnableRetinaIcons = this.getEnableRetinaIcons.bind(this), this.setEnableRetinaIcons = this.setEnableRetinaIcons.bind(this), this.addToClosestCluster = this.addToClosestCluster.bind(this), this.getImageExtension = this.getImageExtension.bind(this), this.setImageExtension = this.setImageExtension.bind(this), this.getExtendedBounds = this.getExtendedBounds.bind(this), this.getAverageCenter = this.getAverageCenter.bind(this), this.setAverageCenter = this.setAverageCenter.bind(this), this.getTotalClusters = this.getTotalClusters.bind(this), this.fitMapToMarkers = this.fitMapToMarkers.bind(this), this.getIgnoreHidden = this.getIgnoreHidden.bind(this), this.setIgnoreHidden = this.setIgnoreHidden.bind(this), this.getClusterClass = this.getClusterClass.bind(this), this.setClusterClass = this.setClusterClass.bind(this), this.getTotalMarkers = this.getTotalMarkers.bind(this), this.getZoomOnClick = this.getZoomOnClick.bind(this), this.setZoomOnClick = this.setZoomOnClick.bind(this), this.getBatchSizeIE = this.getBatchSizeIE.bind(this), this.setBatchSizeIE = this.setBatchSizeIE.bind(this), this.createClusters = this.createClusters.bind(this), this.onZoomChanged = this.onZoomChanged.bind(this), this.getImageSizes = this.getImageSizes.bind(this), this.setImageSizes = this.setImageSizes.bind(this), this.getCalculator = this.getCalculator.bind(this), this.setCalculator = this.setCalculator.bind(this), this.removeMarkers = this.removeMarkers.bind(this), this.resetViewport = this.resetViewport.bind(this), this.getImagePath = this.getImagePath.bind(this), this.setImagePath = this.setImagePath.bind(this), this.pushMarkerTo = this.pushMarkerTo.bind(this), this.removeMarker = this.removeMarker.bind(this), this.clearMarkers = this.clearMarkers.bind(this), this.setupStyles = this.setupStyles.bind(this), this.getGridSize = this.getGridSize.bind(this), this.setGridSize = this.setGridSize.bind(this), this.getClusters = this.getClusters.bind(this), this.getMaxZoom = this.getMaxZoom.bind(this), this.setMaxZoom = this.setMaxZoom.bind(this), this.getMarkers = this.getMarkers.bind(this), this.addMarkers = this.addMarkers.bind(this), this.getStyles = this.getStyles.bind(this), this.setStyles = this.setStyles.bind(this), this.addMarker = this.addMarker.bind(this), this.onRemove = this.onRemove.bind(this), this.getTitle = this.getTitle.bind(this), this.setTitle = this.setTitle.bind(this), this.repaint = this.repaint.bind(this), this.onIdle = this.onIdle.bind(this), this.redraw = this.redraw.bind(this), this.onAdd = this.onAdd.bind(this), this.draw = this.draw.bind(this), this.extend = this.extend.bind(this), this.extend(e, google.maps.OverlayView), this.markers = [], this.clusters = [], this.listeners = [], this.activeMap = null, this.ready = !1, this.gridSize = r.gridSize || 60, this.minClusterSize = r.minimumClusterSize || 2, this.maxZoom = r.maxZoom || null, this.styles = r.styles || [], this.title = r.title || "", this.zoomOnClick = !0, r.zoomOnClick !== void 0 && (this.zoomOnClick = r.zoomOnClick), this.averageCenter = !1, r.averageCenter !== void 0 && (this.averageCenter = r.averageCenter), this.ignoreHidden = !1, r.ignoreHidden !== void 0 && (this.ignoreHidden = r.ignoreHidden), this.enableRetinaIcons = !1, r.enableRetinaIcons !== void 0 && (this.enableRetinaIcons = r.enableRetinaIcons), this.imagePath = r.imagePath || Pl, this.imageExtension = r.imageExtension || Fl, this.imageSizes = r.imageSizes || Il, this.calculator = r.calculator || jl, this.batchSize = r.batchSize || Ml, this.batchSizeIE = r.batchSizeIE || Nl, this.clusterClass = r.clusterClass || Ll, navigator.userAgent.toLowerCase().indexOf("msie") !== -1 && (this.batchSize = this.batchSizeIE), this.timerRefStatic = null, this.setupStyles(), this.addMarkers(n, !0), this.setMap(t);
	}
	return e.prototype.onZoomChanged = function() {
		this.resetViewport(!1), (this.getMap()?.getZoom() === (this.get("minZoom") || 0) || this.getMap()?.getZoom() === this.get("maxZoom")) && google.maps.event.trigger(this, "idle");
	}, e.prototype.onIdle = function() {
		this.redraw();
	}, e.prototype.onAdd = function() {
		var e = this.getMap();
		this.activeMap = e, this.ready = !0, this.repaint(), e !== null && (this.listeners = [google.maps.event.addListener(e, "zoom_changed", this.onZoomChanged), google.maps.event.addListener(e, "idle", this.onIdle)]);
	}, e.prototype.onRemove = function() {
		for (var e = 0, t = this.markers; e < t.length; e++) {
			var n = t[e];
			n.getMap() !== this.activeMap && n.setMap(this.activeMap);
		}
		for (var r = 0, i = this.clusters; r < i.length; r++) i[r].remove();
		this.clusters = [];
		for (var a = 0, o = this.listeners; a < o.length; a++) {
			var s = o[a];
			google.maps.event.removeListener(s);
		}
		this.listeners = [], this.activeMap = null, this.ready = !1;
	}, e.prototype.draw = function() {}, e.prototype.getMap = function() {
		return null;
	}, e.prototype.getPanes = function() {
		return null;
	}, e.prototype.getProjection = function() {
		return {
			fromContainerPixelToLatLng: function() {
				return null;
			},
			fromDivPixelToLatLng: function() {
				return null;
			},
			fromLatLngToContainerPixel: function() {
				return null;
			},
			fromLatLngToDivPixel: function() {
				return null;
			},
			getVisibleRegion: function() {
				return null;
			},
			getWorldWidth: function() {
				return 0;
			}
		};
	}, e.prototype.setMap = function() {}, e.prototype.addListener = function() {
		return { remove: function() {} };
	}, e.prototype.bindTo = function() {}, e.prototype.get = function() {}, e.prototype.notify = function() {}, e.prototype.set = function() {}, e.prototype.setValues = function() {}, e.prototype.unbind = function() {}, e.prototype.unbindAll = function() {}, e.prototype.setupStyles = function() {
		if (!(this.styles.length > 0)) for (var e = 0; e < this.imageSizes.length; e++) this.styles.push({
			url: `${this.imagePath + (e + 1)}.${this.imageExtension}`,
			height: this.imageSizes[e] || 0,
			width: this.imageSizes[e] || 0
		});
	}, e.prototype.fitMapToMarkers = function() {
		for (var e = this.getMarkers(), t = new google.maps.LatLngBounds(), n = 0, r = e; n < r.length; n++) {
			var i = r[n].getPosition();
			i && t.extend(i);
		}
		var a = this.getMap();
		a !== null && "fitBounds" in a && a.fitBounds(t);
	}, e.prototype.getGridSize = function() {
		return this.gridSize;
	}, e.prototype.setGridSize = function(e) {
		this.gridSize = e;
	}, e.prototype.getMinimumClusterSize = function() {
		return this.minClusterSize;
	}, e.prototype.setMinimumClusterSize = function(e) {
		this.minClusterSize = e;
	}, e.prototype.getMaxZoom = function() {
		return this.maxZoom;
	}, e.prototype.setMaxZoom = function(e) {
		this.maxZoom = e;
	}, e.prototype.getStyles = function() {
		return this.styles;
	}, e.prototype.setStyles = function(e) {
		this.styles = e;
	}, e.prototype.getTitle = function() {
		return this.title;
	}, e.prototype.setTitle = function(e) {
		this.title = e;
	}, e.prototype.getZoomOnClick = function() {
		return this.zoomOnClick;
	}, e.prototype.setZoomOnClick = function(e) {
		this.zoomOnClick = e;
	}, e.prototype.getAverageCenter = function() {
		return this.averageCenter;
	}, e.prototype.setAverageCenter = function(e) {
		this.averageCenter = e;
	}, e.prototype.getIgnoreHidden = function() {
		return this.ignoreHidden;
	}, e.prototype.setIgnoreHidden = function(e) {
		this.ignoreHidden = e;
	}, e.prototype.getEnableRetinaIcons = function() {
		return this.enableRetinaIcons;
	}, e.prototype.setEnableRetinaIcons = function(e) {
		this.enableRetinaIcons = e;
	}, e.prototype.getImageExtension = function() {
		return this.imageExtension;
	}, e.prototype.setImageExtension = function(e) {
		this.imageExtension = e;
	}, e.prototype.getImagePath = function() {
		return this.imagePath;
	}, e.prototype.setImagePath = function(e) {
		this.imagePath = e;
	}, e.prototype.getImageSizes = function() {
		return this.imageSizes;
	}, e.prototype.setImageSizes = function(e) {
		this.imageSizes = e;
	}, e.prototype.getCalculator = function() {
		return this.calculator;
	}, e.prototype.setCalculator = function(e) {
		this.calculator = e;
	}, e.prototype.getBatchSizeIE = function() {
		return this.batchSizeIE;
	}, e.prototype.setBatchSizeIE = function(e) {
		this.batchSizeIE = e;
	}, e.prototype.getClusterClass = function() {
		return this.clusterClass;
	}, e.prototype.setClusterClass = function(e) {
		this.clusterClass = e;
	}, e.prototype.getMarkers = function() {
		return this.markers;
	}, e.prototype.getTotalMarkers = function() {
		return this.markers.length;
	}, e.prototype.getClusters = function() {
		return this.clusters;
	}, e.prototype.getTotalClusters = function() {
		return this.clusters.length;
	}, e.prototype.addMarker = function(e, t) {
		this.pushMarkerTo(e), t || this.redraw();
	}, e.prototype.addMarkers = function(e, t) {
		for (var n in e) if (Object.prototype.hasOwnProperty.call(e, n)) {
			var r = e[n];
			r && this.pushMarkerTo(r);
		}
		t || this.redraw();
	}, e.prototype.pushMarkerTo = function(e) {
		var t = this;
		e.getDraggable() && google.maps.event.addListener(e, "dragend", function() {
			t.ready && (e.isAdded = !1, t.repaint());
		}), e.isAdded = !1, this.markers.push(e);
	}, e.prototype.removeMarker_ = function(e) {
		var t = -1;
		if (this.markers.indexOf) t = this.markers.indexOf(e);
		else for (var n = 0; n < this.markers.length; n++) if (e === this.markers[n]) {
			t = n;
			break;
		}
		return t !== -1 && (e.setMap(null), this.markers.splice(t, 1), !0);
	}, e.prototype.removeMarker = function(e, t) {
		var n = this.removeMarker_(e);
		return !t && n && this.repaint(), n;
	}, e.prototype.removeMarkers = function(e, t) {
		for (var n = !1, r = 0, i = e; r < i.length; r++) {
			var a = i[r];
			n ||= this.removeMarker_(a);
		}
		return !t && n && this.repaint(), n;
	}, e.prototype.clearMarkers = function() {
		this.resetViewport(!0), this.markers = [];
	}, e.prototype.repaint = function() {
		var e = this.clusters.slice();
		this.clusters = [], this.resetViewport(!1), this.redraw(), setTimeout(function() {
			for (var t = 0, n = e; t < n.length; t++) n[t].remove();
		}, 0);
	}, e.prototype.getExtendedBounds = function(e) {
		var t = this.getProjection(), n = t.fromLatLngToDivPixel(new google.maps.LatLng(e.getNorthEast().lat(), e.getNorthEast().lng()));
		n !== null && (n.x += this.gridSize, n.y -= this.gridSize);
		var r = t.fromLatLngToDivPixel(new google.maps.LatLng(e.getSouthWest().lat(), e.getSouthWest().lng()));
		if (r !== null && (r.x -= this.gridSize, r.y += this.gridSize), n !== null) {
			var i = t.fromDivPixelToLatLng(n);
			i !== null && e.extend(i);
		}
		if (r !== null) {
			var a = t.fromDivPixelToLatLng(r);
			a !== null && e.extend(a);
		}
		return e;
	}, e.prototype.redraw = function() {
		this.createClusters(0);
	}, e.prototype.resetViewport = function(e) {
		for (var t = 0, n = this.clusters; t < n.length; t++) n[t].remove();
		this.clusters = [];
		for (var r = 0, i = this.markers; r < i.length; r++) {
			var a = i[r];
			a.isAdded = !1, e && a.setMap(null);
		}
	}, e.prototype.distanceBetweenPoints = function(e, t) {
		var n = 6371, r = (t.lat() - e.lat()) * Math.PI / 180, i = (t.lng() - e.lng()) * Math.PI / 180, a = Math.sin(r / 2) * Math.sin(r / 2) + Math.cos(e.lat() * Math.PI / 180) * Math.cos(t.lat() * Math.PI / 180) * Math.sin(i / 2) * Math.sin(i / 2);
		return n * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
	}, e.prototype.isMarkerInBounds = function(e, t) {
		var n = e.getPosition();
		return n ? t.contains(n) : !1;
	}, e.prototype.addToClosestCluster = function(e) {
		for (var t, n = 4e4, r = null, i = 0, a = this.clusters; i < a.length; i++) {
			t = a[i];
			var o = t.getCenter(), s = e.getPosition();
			if (o && s) {
				var c = this.distanceBetweenPoints(o, s);
				c < n && (n = c, r = t);
			}
		}
		r && r.isMarkerInClusterBounds(e) ? r.addMarker(e) : (t = new Al(this), t.addMarker(e), this.clusters.push(t));
	}, e.prototype.createClusters = function(e) {
		var t = this;
		if (this.ready) {
			e === 0 && (google.maps.event.trigger(this, "clusteringbegin", this), this.timerRefStatic !== null && (window.clearTimeout(this.timerRefStatic), delete this.timerRefStatic));
			for (var n = this.getMap(), r = n !== null && ("getBounds" in n) ? n.getBounds() : null, i = (n?.getZoom() || 0) > 3 ? new google.maps.LatLngBounds(r?.getSouthWest(), r?.getNorthEast()) : new google.maps.LatLngBounds(new google.maps.LatLng(85.02070771743472, -178.48388434375), new google.maps.LatLng(-85.08136444384544, 178.00048865625)), a = this.getExtendedBounds(i), o = Math.min(e + this.batchSize, this.markers.length), s = e; s < o; s++) {
				var c = this.markers[s];
				c && !c.isAdded && this.isMarkerInBounds(c, a) && (!this.ignoreHidden || this.ignoreHidden && c.getVisible()) && this.addToClosestCluster(c);
			}
			if (o < this.markers.length) this.timerRefStatic = window.setTimeout(function() {
				t.createClusters(o);
			}, 0);
			else {
				this.timerRefStatic = null, google.maps.event.trigger(this, "clusteringend", this);
				for (var l = 0, u = this.clusters; l < u.length; l++) u[l].updateIcon();
			}
		}
	}, e.prototype.extend = function(e, t) {
		return function(e) {
			for (var t in e.prototype) {
				var n = t;
				this.prototype[n] = e.prototype[n];
			}
			return this;
		}.apply(e, [t]);
	}, e;
}();
function zl(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Bl(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? zl(Object(n), !0).forEach(function(t) {
			Y(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : zl(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var Vl = {
	onClick: "click",
	onClusteringBegin: "clusteringbegin",
	onClusteringEnd: "clusteringend",
	onMouseOut: "mouseout",
	onMouseOver: "mouseover"
}, $ = {
	averageCenter(e, t) {
		e.setAverageCenter(t);
	},
	batchSizeIE(e, t) {
		e.setBatchSizeIE(t);
	},
	calculator(e, t) {
		e.setCalculator(t);
	},
	clusterClass(e, t) {
		e.setClusterClass(t);
	},
	enableRetinaIcons(e, t) {
		e.setEnableRetinaIcons(t);
	},
	gridSize(e, t) {
		e.setGridSize(t);
	},
	ignoreHidden(e, t) {
		e.setIgnoreHidden(t);
	},
	imageExtension(e, t) {
		e.setImageExtension(t);
	},
	imagePath(e, t) {
		e.setImagePath(t);
	},
	imageSizes(e, t) {
		e.setImageSizes(t);
	},
	maxZoom(e, t) {
		e.setMaxZoom(t);
	},
	minimumClusterSize(e, t) {
		e.setMinimumClusterSize(t);
	},
	styles(e, t) {
		e.setStyles(t);
	},
	title(e, t) {
		e.setTitle(t);
	},
	zoomOnClick(e, t) {
		e.setZoomOnClick(t);
	}
}, Hl = {};
function Ul(e) {
	var { children: t, options: n, averageCenter: r, batchSizeIE: i, calculator: a, clusterClass: o, enableRetinaIcons: l, gridSize: u, ignoreHidden: f, imageExtension: p, imagePath: m, imageSizes: h, maxZoom: g, minimumClusterSize: _, styles: v, title: y, zoomOnClick: b, onClick: x, onClusteringBegin: S, onClusteringEnd: C, onMouseOver: w, onMouseOut: T, onLoad: E, onUnmount: D } = e, [O, k] = d(null), A = s(X), [j, M] = d(null), [N, P] = d(null), [F, I] = d(null), [L, R] = d(null), [z, B] = d(null);
	return c(() => {
		O && T && (L !== null && google.maps.event.removeListener(L), R(google.maps.event.addListener(O, Vl.onMouseOut, T)));
	}, [T]), c(() => {
		O && w && (z !== null && google.maps.event.removeListener(z), B(google.maps.event.addListener(O, Vl.onMouseOver, w)));
	}, [w]), c(() => {
		O && x && (j !== null && google.maps.event.removeListener(j), M(google.maps.event.addListener(O, Vl.onClick, x)));
	}, [x]), c(() => {
		O && S && (N !== null && google.maps.event.removeListener(N), P(google.maps.event.addListener(O, Vl.onClusteringBegin, S)));
	}, [S]), c(() => {
		O && C && (F !== null && google.maps.event.removeListener(F), P(google.maps.event.addListener(O, Vl.onClusteringEnd, C)));
	}, [C]), c(() => {
		r !== void 0 && O !== null && $.averageCenter(O, r);
	}, [O, r]), c(() => {
		i !== void 0 && O !== null && $.batchSizeIE(O, i);
	}, [O, i]), c(() => {
		a !== void 0 && O !== null && $.calculator(O, a);
	}, [O, a]), c(() => {
		o !== void 0 && O !== null && $.clusterClass(O, o);
	}, [O, o]), c(() => {
		l !== void 0 && O !== null && $.enableRetinaIcons(O, l);
	}, [O, l]), c(() => {
		u !== void 0 && O !== null && $.gridSize(O, u);
	}, [O, u]), c(() => {
		f !== void 0 && O !== null && $.ignoreHidden(O, f);
	}, [O, f]), c(() => {
		p !== void 0 && O !== null && $.imageExtension(O, p);
	}, [O, p]), c(() => {
		m !== void 0 && O !== null && $.imagePath(O, m);
	}, [O, m]), c(() => {
		h !== void 0 && O !== null && $.imageSizes(O, h);
	}, [O, h]), c(() => {
		g !== void 0 && O !== null && $.maxZoom(O, g);
	}, [O, g]), c(() => {
		_ !== void 0 && O !== null && $.minimumClusterSize(O, _);
	}, [O, _]), c(() => {
		v !== void 0 && O !== null && $.styles(O, v);
	}, [O, v]), c(() => {
		y !== void 0 && O !== null && $.title(O, y);
	}, [O, y]), c(() => {
		b !== void 0 && O !== null && $.zoomOnClick(O, b);
	}, [O, b]), c(() => {
		if (A) {
			var e = new Rl(A, [], Bl({}, n || Hl));
			return r && $.averageCenter(e, r), i && $.batchSizeIE(e, i), a && $.calculator(e, a), o && $.clusterClass(e, o), l && $.enableRetinaIcons(e, l), u && $.gridSize(e, u), f && $.ignoreHidden(e, f), p && $.imageExtension(e, p), m && $.imagePath(e, m), h && $.imageSizes(e, h), g && $.maxZoom(e, g), _ && $.minimumClusterSize(e, _), v && $.styles(e, v), y && $.title(e, y), b && $.zoomOnClick(e, b), T && R(google.maps.event.addListener(e, Vl.onMouseOut, T)), w && B(google.maps.event.addListener(e, Vl.onMouseOver, w)), x && M(google.maps.event.addListener(e, Vl.onClick, x)), S && P(google.maps.event.addListener(e, Vl.onClusteringBegin, S)), C && I(google.maps.event.addListener(e, Vl.onClusteringEnd, C)), k(e), E && E(e), () => {
				L !== null && google.maps.event.removeListener(L), z !== null && google.maps.event.removeListener(z), j !== null && google.maps.event.removeListener(j), N !== null && google.maps.event.removeListener(N), F !== null && google.maps.event.removeListener(F), D && D(e);
			};
		}
	}, []), O === null ? null : t(O) || null;
}
o(Ul), Y(class extends t {
	constructor() {
		super(...arguments), Y(this, "registeredEvents", []), Y(this, "state", { markerClusterer: null }), Y(this, "setClustererCallback", () => {
			this.state.markerClusterer !== null && this.props.onLoad && this.props.onLoad(this.state.markerClusterer);
		});
	}
	componentDidMount() {
		if (this.context) {
			var e = new Rl(this.context, [], this.props.options);
			this.registeredEvents = Q({
				updaterMap: $,
				eventMap: Vl,
				prevProps: {},
				nextProps: this.props,
				instance: e
			}), this.setState(() => ({ markerClusterer: e }), this.setClustererCallback);
		}
	}
	componentDidUpdate(e) {
		this.state.markerClusterer && (Z(this.registeredEvents), this.registeredEvents = Q({
			updaterMap: $,
			eventMap: Vl,
			prevProps: e,
			nextProps: this.props,
			instance: this.state.markerClusterer
		}));
	}
	componentWillUnmount() {
		this.state.markerClusterer !== null && (this.props.onUnmount && this.props.onUnmount(this.state.markerClusterer), Z(this.registeredEvents), this.state.markerClusterer.setMap(null));
	}
	render() {
		return this.state.markerClusterer === null ? null : this.props.children(this.state.markerClusterer);
	}
}, "contextType", X);
function Wl(e) {
	e.cancelBubble = !0, e.stopPropagation && e.stopPropagation();
}
var Gl = function() {
	function e(t) {
		t === void 0 && (t = {}), this.getCloseClickHandler = this.getCloseClickHandler.bind(this), this.closeClickHandler = this.closeClickHandler.bind(this), this.createInfoBoxDiv = this.createInfoBoxDiv.bind(this), this.addClickHandler = this.addClickHandler.bind(this), this.getCloseBoxImg = this.getCloseBoxImg.bind(this), this.getBoxWidths = this.getBoxWidths.bind(this), this.setBoxStyle = this.setBoxStyle.bind(this), this.setPosition = this.setPosition.bind(this), this.getPosition = this.getPosition.bind(this), this.setOptions = this.setOptions.bind(this), this.setContent = this.setContent.bind(this), this.setVisible = this.setVisible.bind(this), this.getContent = this.getContent.bind(this), this.getVisible = this.getVisible.bind(this), this.setZIndex = this.setZIndex.bind(this), this.getZIndex = this.getZIndex.bind(this), this.onRemove = this.onRemove.bind(this), this.panBox = this.panBox.bind(this), this.extend = this.extend.bind(this), this.close = this.close.bind(this), this.draw = this.draw.bind(this), this.show = this.show.bind(this), this.hide = this.hide.bind(this), this.open = this.open.bind(this), this.extend(e, google.maps.OverlayView), this.content = t.content || "", this.disableAutoPan = t.disableAutoPan || !1, this.maxWidth = t.maxWidth || 0, this.pixelOffset = t.pixelOffset || new google.maps.Size(0, 0), this.position = t.position || new google.maps.LatLng(0, 0), this.zIndex = t.zIndex || null, this.boxClass = t.boxClass || "infoBox", this.boxStyle = t.boxStyle || {}, this.closeBoxMargin = t.closeBoxMargin || "2px", this.closeBoxURL = t.closeBoxURL || "http://www.google.com/intl/en_us/mapfiles/close.gif", t.closeBoxURL === "" && (this.closeBoxURL = ""), this.infoBoxClearance = t.infoBoxClearance || new google.maps.Size(1, 1), t.visible === void 0 && (t.isHidden === void 0 ? t.visible = !0 : t.visible = !t.isHidden), this.isHidden = !t.visible, this.alignBottom = t.alignBottom || !1, this.pane = t.pane || "floatPane", this.enableEventPropagation = t.enableEventPropagation || !1, this.div = null, this.closeListener = null, this.moveListener = null, this.mapListener = null, this.contextListener = null, this.eventListeners = null, this.fixedWidthSet = null;
	}
	return e.prototype.createInfoBoxDiv = function() {
		var e = this, t = function(t) {
			t.returnValue = !1, t.preventDefault && t.preventDefault(), e.enableEventPropagation || Wl(t);
		};
		if (!this.div) {
			this.div = document.createElement("div"), this.setBoxStyle(), typeof this.content == "string" ? this.div.innerHTML = this.getCloseBoxImg() + this.content : (this.div.innerHTML = this.getCloseBoxImg(), this.div.appendChild(this.content));
			var n = this.getPanes();
			if (n !== null && n[this.pane].appendChild(this.div), this.addClickHandler(), this.div.style.width) this.fixedWidthSet = !0;
			else if (this.maxWidth !== 0 && this.div.offsetWidth > this.maxWidth) this.div.style.width = this.maxWidth + "px", this.fixedWidthSet = !0;
			else {
				var r = this.getBoxWidths();
				this.div.style.width = this.div.offsetWidth - r.left - r.right + "px", this.fixedWidthSet = !1;
			}
			if (this.panBox(this.disableAutoPan), !this.enableEventPropagation) {
				this.eventListeners = [];
				for (var i = [
					"mousedown",
					"mouseover",
					"mouseout",
					"mouseup",
					"click",
					"dblclick",
					"touchstart",
					"touchend",
					"touchmove"
				], a = 0, o = i; a < o.length; a++) {
					var s = o[a];
					this.eventListeners.push(google.maps.event.addListener(this.div, s, Wl));
				}
				this.eventListeners.push(google.maps.event.addListener(this.div, "mouseover", function() {
					e.div && (e.div.style.cursor = "default");
				}));
			}
			this.contextListener = google.maps.event.addListener(this.div, "contextmenu", t), google.maps.event.trigger(this, "domready");
		}
	}, e.prototype.getCloseBoxImg = function() {
		var e = "";
		return this.closeBoxURL !== "" && (e = "<img alt=\"\"", e += " aria-hidden=\"true\"", e += " src='" + this.closeBoxURL + "'", e += " align=right", e += " style='", e += " position: relative;", e += " cursor: pointer;", e += " margin: " + this.closeBoxMargin + ";", e += "'>"), e;
	}, e.prototype.addClickHandler = function() {
		this.closeListener = this.div && this.div.firstChild && this.closeBoxURL !== "" ? google.maps.event.addListener(this.div.firstChild, "click", this.getCloseClickHandler()) : null;
	}, e.prototype.closeClickHandler = function(e) {
		e.cancelBubble = !0, e.stopPropagation && e.stopPropagation(), google.maps.event.trigger(this, "closeclick"), this.close();
	}, e.prototype.getCloseClickHandler = function() {
		return this.closeClickHandler;
	}, e.prototype.panBox = function(e) {
		if (this.div && !e) {
			var t = this.getMap();
			if (t instanceof google.maps.Map) {
				var n = 0, r = 0, i = t.getBounds();
				i && !i.contains(this.position) && t.setCenter(this.position);
				var a = t.getDiv(), o = a.offsetWidth, s = a.offsetHeight, c = this.pixelOffset.width, l = this.pixelOffset.height, u = this.div.offsetWidth, d = this.div.offsetHeight, f = this.infoBoxClearance.width, p = this.infoBoxClearance.height, m = this.getProjection().fromLatLngToContainerPixel(this.position);
				m !== null && (m.x < -c + f ? n = m.x + c - f : m.x + u + c + f > o && (n = m.x + u + c + f - o), this.alignBottom ? m.y < -l + p + d ? r = m.y + l - p - d : m.y + l + p > s && (r = m.y + l + p - s) : m.y < -l + p ? r = m.y + l - p : m.y + d + l + p > s && (r = m.y + d + l + p - s)), (n !== 0 || r !== 0) && t.panBy(n, r);
			}
		}
	}, e.prototype.setBoxStyle = function() {
		if (this.div) {
			this.div.className = this.boxClass, this.div.style.cssText = "";
			var e = this.boxStyle;
			for (var t in e) Object.prototype.hasOwnProperty.call(e, t) && (this.div.style[t] = e[t]);
			if (this.div.style.webkitTransform = "translateZ(0)", this.div.style.opacity !== void 0 && this.div.style.opacity !== "") {
				var n = parseFloat(this.div.style.opacity || "");
				this.div.style.msFilter = "\"progid:DXImageTransform.Microsoft.Alpha(Opacity=" + n * 100 + ")\"", this.div.style.filter = "alpha(opacity=" + n * 100 + ")";
			}
			this.div.style.position = "absolute", this.div.style.visibility = "hidden", this.zIndex !== null && (this.div.style.zIndex = this.zIndex + ""), this.div.style.overflow || (this.div.style.overflow = "auto");
		}
	}, e.prototype.getBoxWidths = function() {
		var e = {
			top: 0,
			bottom: 0,
			left: 0,
			right: 0
		};
		if (!this.div) return e;
		if (document.defaultView) {
			var t = this.div.ownerDocument, n = t && t.defaultView ? t.defaultView.getComputedStyle(this.div, "") : null;
			n && (e.top = parseInt(n.borderTopWidth || "", 10) || 0, e.bottom = parseInt(n.borderBottomWidth || "", 10) || 0, e.left = parseInt(n.borderLeftWidth || "", 10) || 0, e.right = parseInt(n.borderRightWidth || "", 10) || 0);
		} else if (document.documentElement.currentStyle) {
			var r = this.div.currentStyle;
			r && (e.top = parseInt(r.borderTopWidth || "", 10) || 0, e.bottom = parseInt(r.borderBottomWidth || "", 10) || 0, e.left = parseInt(r.borderLeftWidth || "", 10) || 0, e.right = parseInt(r.borderRightWidth || "", 10) || 0);
		}
		return e;
	}, e.prototype.onRemove = function() {
		this.div && this.div.parentNode && (this.div.parentNode.removeChild(this.div), this.div = null);
	}, e.prototype.draw = function() {
		if (this.createInfoBoxDiv(), this.div) {
			var e = this.getProjection().fromLatLngToDivPixel(this.position);
			e !== null && (this.div.style.left = e.x + this.pixelOffset.width + "px", this.alignBottom ? this.div.style.bottom = -(e.y + this.pixelOffset.height) + "px" : this.div.style.top = e.y + this.pixelOffset.height + "px"), this.isHidden ? this.div.style.visibility = "hidden" : this.div.style.visibility = "visible";
		}
	}, e.prototype.setOptions = function(e) {
		e === void 0 && (e = {}), e.boxClass !== void 0 && (this.boxClass = e.boxClass, this.setBoxStyle()), e.boxStyle !== void 0 && (this.boxStyle = e.boxStyle, this.setBoxStyle()), e.content !== void 0 && this.setContent(e.content), e.disableAutoPan !== void 0 && (this.disableAutoPan = e.disableAutoPan), e.maxWidth !== void 0 && (this.maxWidth = e.maxWidth), e.pixelOffset !== void 0 && (this.pixelOffset = e.pixelOffset), e.alignBottom !== void 0 && (this.alignBottom = e.alignBottom), e.position !== void 0 && this.setPosition(e.position), e.zIndex !== void 0 && this.setZIndex(e.zIndex), e.closeBoxMargin !== void 0 && (this.closeBoxMargin = e.closeBoxMargin), e.closeBoxURL !== void 0 && (this.closeBoxURL = e.closeBoxURL), e.infoBoxClearance !== void 0 && (this.infoBoxClearance = e.infoBoxClearance), e.isHidden !== void 0 && (this.isHidden = e.isHidden), e.visible !== void 0 && (this.isHidden = !e.visible), e.enableEventPropagation !== void 0 && (this.enableEventPropagation = e.enableEventPropagation), this.div && this.draw();
	}, e.prototype.setContent = function(e) {
		this.content = e, this.div && (this.closeListener &&= (google.maps.event.removeListener(this.closeListener), null), this.fixedWidthSet || (this.div.style.width = ""), typeof e == "string" ? this.div.innerHTML = this.getCloseBoxImg() + e : (this.div.innerHTML = this.getCloseBoxImg(), this.div.appendChild(e)), this.fixedWidthSet || (this.div.style.width = this.div.offsetWidth + "px", typeof e == "string" ? this.div.innerHTML = this.getCloseBoxImg() + e : (this.div.innerHTML = this.getCloseBoxImg(), this.div.appendChild(e))), this.addClickHandler()), google.maps.event.trigger(this, "content_changed");
	}, e.prototype.setPosition = function(e) {
		this.position = e, this.div && this.draw(), google.maps.event.trigger(this, "position_changed");
	}, e.prototype.setVisible = function(e) {
		this.isHidden = !e, this.div && (this.div.style.visibility = this.isHidden ? "hidden" : "visible");
	}, e.prototype.setZIndex = function(e) {
		this.zIndex = e, this.div && (this.div.style.zIndex = e + ""), google.maps.event.trigger(this, "zindex_changed");
	}, e.prototype.getContent = function() {
		return this.content;
	}, e.prototype.getPosition = function() {
		return this.position;
	}, e.prototype.getZIndex = function() {
		return this.zIndex;
	}, e.prototype.getVisible = function() {
		return this.getMap() != null && !this.isHidden;
	}, e.prototype.show = function() {
		this.isHidden = !1, this.div && (this.div.style.visibility = "visible");
	}, e.prototype.hide = function() {
		this.isHidden = !0, this.div && (this.div.style.visibility = "hidden");
	}, e.prototype.open = function(e, t) {
		var n = this;
		t && (this.position = t.getPosition(), this.moveListener = google.maps.event.addListener(t, "position_changed", function() {
			var e = t.getPosition();
			n.setPosition(e);
		}), this.mapListener = google.maps.event.addListener(t, "map_changed", function() {
			n.setMap(t.map);
		})), this.setMap(e), this.div && this.panBox();
	}, e.prototype.close = function() {
		if (this.closeListener &&= (google.maps.event.removeListener(this.closeListener), null), this.eventListeners) {
			for (var e = 0, t = this.eventListeners; e < t.length; e++) {
				var n = t[e];
				google.maps.event.removeListener(n);
			}
			this.eventListeners = null;
		}
		this.moveListener &&= (google.maps.event.removeListener(this.moveListener), null), this.mapListener &&= (google.maps.event.removeListener(this.mapListener), null), this.contextListener &&= (google.maps.event.removeListener(this.contextListener), null), this.setMap(null);
	}, e.prototype.extend = function(e, t) {
		return function(e) {
			for (var t in e.prototype) Object.prototype.hasOwnProperty.call(this, t) || (this.prototype[t] = e.prototype[t]);
			return this;
		}.apply(e, [t]);
	}, e;
}(), Kl = ["position"], ql = ["position"];
function Jl(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Yl(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Jl(Object(n), !0).forEach(function(t) {
			Y(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Jl(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var Xl = {
	onCloseClick: "closeclick",
	onContentChanged: "content_changed",
	onDomReady: "domready",
	onPositionChanged: "position_changed",
	onZindexChanged: "zindex_changed"
}, Zl = {
	options(e, t) {
		e.setOptions(t);
	},
	position(e, t) {
		t instanceof google.maps.LatLng ? e.setPosition(t) : e.setPosition(new google.maps.LatLng(t.lat, t.lng));
	},
	visible(e, t) {
		e.setVisible(t);
	},
	zIndex(e, t) {
		e.setZIndex(t);
	}
}, Ql = {};
function $l(t) {
	var { children: n, anchor: r, options: i, position: a, zIndex: o, onCloseClick: l, onDomReady: f, onContentChanged: p, onPositionChanged: m, onZindexChanged: h, onLoad: _, onUnmount: v } = t, y = s(X), [b, x] = d(null), [S, C] = d(null), [w, T] = d(null), [E, D] = d(null), [O, k] = d(null), [A, j] = d(null), M = u(null);
	return c(() => {
		y && b !== null && (b.close(), r ? b.open(y, r) : b.getPosition() && b.open(y));
	}, [
		y,
		b,
		r
	]), c(() => {
		i && b !== null && b.setOptions(i);
	}, [b, i]), c(() => {
		if (a && b !== null) {
			var e = a instanceof google.maps.LatLng ? a : new google.maps.LatLng(a.lat, a.lng);
			b.setPosition(e);
		}
	}, [a]), c(() => {
		typeof o == "number" && b !== null && b.setZIndex(o);
	}, [o]), c(() => {
		b && l && (S !== null && google.maps.event.removeListener(S), C(google.maps.event.addListener(b, "closeclick", l)));
	}, [l]), c(() => {
		b && f && (w !== null && google.maps.event.removeListener(w), T(google.maps.event.addListener(b, "domready", f)));
	}, [f]), c(() => {
		b && p && (E !== null && google.maps.event.removeListener(E), D(google.maps.event.addListener(b, "content_changed", p)));
	}, [p]), c(() => {
		b && m && (O !== null && google.maps.event.removeListener(O), k(google.maps.event.addListener(b, "position_changed", m)));
	}, [m]), c(() => {
		b && h && (A !== null && google.maps.event.removeListener(A), j(google.maps.event.addListener(b, "zindex_changed", h)));
	}, [h]), c(() => {
		if (y) {
			var e = i || Ql, { position: t } = e, n = rl(e, Kl), a;
			t && !(t instanceof google.maps.LatLng) && (a = new google.maps.LatLng(t.lat, t.lng));
			var o = new Gl(Yl(Yl({}, n), a ? { position: a } : {}));
			M.current = document.createElement("div"), x(o), l && C(google.maps.event.addListener(o, "closeclick", l)), f && T(google.maps.event.addListener(o, "domready", f)), p && D(google.maps.event.addListener(o, "content_changed", p)), m && k(google.maps.event.addListener(o, "position_changed", m)), h && j(google.maps.event.addListener(o, "zindex_changed", h)), o.setContent(M.current), r ? o.open(y, r) : o.getPosition() ? o.open(y) : Pc(!1, "You must provide either an anchor or a position prop for <InfoBox>."), _ && _(o);
		}
		return () => {
			b !== null && (S && google.maps.event.removeListener(S), E && google.maps.event.removeListener(E), w && google.maps.event.removeListener(w), O && google.maps.event.removeListener(O), A && google.maps.event.removeListener(A), v && v(b), b.close());
		};
	}, []), M.current ? g(e.only(n), M.current) : null;
}
o($l), Y(class extends t {
	constructor() {
		super(...arguments), Y(this, "registeredEvents", []), Y(this, "containerElement", null), Y(this, "state", { infoBox: null }), Y(this, "open", (e, t) => {
			t ? this.context !== null && e.open(this.context, t) : e.getPosition() ? this.context !== null && e.open(this.context) : Pc(!1, "You must provide either an anchor or a position prop for <InfoBox>.");
		}), Y(this, "setInfoBoxCallback", () => {
			this.state.infoBox !== null && this.containerElement !== null && (this.state.infoBox.setContent(this.containerElement), this.open(this.state.infoBox, this.props.anchor), this.props.onLoad && this.props.onLoad(this.state.infoBox));
		});
	}
	componentDidMount() {
		var e = this.props.options || {}, { position: t } = e, n = rl(e, ql), r;
		t && !(t instanceof google.maps.LatLng) && (r = new google.maps.LatLng(t.lat, t.lng));
		var i = new Gl(Yl(Yl({}, n), r ? { position: r } : {}));
		this.containerElement = document.createElement("div"), this.registeredEvents = Q({
			updaterMap: Zl,
			eventMap: Xl,
			prevProps: {},
			nextProps: this.props,
			instance: i
		}), this.setState({ infoBox: i }, this.setInfoBoxCallback);
	}
	componentDidUpdate(e) {
		var { infoBox: t } = this.state;
		t !== null && (Z(this.registeredEvents), this.registeredEvents = Q({
			updaterMap: Zl,
			eventMap: Xl,
			prevProps: e,
			nextProps: this.props,
			instance: t
		}));
	}
	componentWillUnmount() {
		var { onUnmount: e } = this.props, { infoBox: t } = this.state;
		t !== null && (e && e(t), Z(this.registeredEvents), t.close());
	}
	render() {
		return this.containerElement ? g(e.only(this.props.children), this.containerElement) : null;
	}
}, "contextType", X);
var eu, tu;
function nu() {
	return tu ? eu : (tu = 1, eu = function e(t, n) {
		if (t === n) return !0;
		if (t && n && typeof t == "object" && typeof n == "object") {
			if (t.constructor !== n.constructor) return !1;
			var r, i, a;
			if (Array.isArray(t)) {
				if (r = t.length, r != n.length) return !1;
				for (i = r; i-- !== 0;) if (!e(t[i], n[i])) return !1;
				return !0;
			}
			if (t.constructor === RegExp) return t.source === n.source && t.flags === n.flags;
			if (t.valueOf !== Object.prototype.valueOf) return t.valueOf() === n.valueOf();
			if (t.toString !== Object.prototype.toString) return t.toString() === n.toString();
			if (a = Object.keys(t), r = a.length, r !== Object.keys(n).length) return !1;
			for (i = r; i-- !== 0;) if (!Object.prototype.hasOwnProperty.call(n, a[i])) return !1;
			for (i = r; i-- !== 0;) {
				var o = a[i];
				if (!e(t[o], n[o])) return !1;
			}
			return !0;
		}
		return t !== t && n !== n;
	});
}
var ru = /*@__PURE__*/ Ac(nu()), iu = [
	Int8Array,
	Uint8Array,
	Uint8ClampedArray,
	Int16Array,
	Uint16Array,
	Int32Array,
	Uint32Array,
	Float32Array,
	Float64Array
], au = 1, ou = 8, su = class e {
	static from(t) {
		if (!(t instanceof ArrayBuffer)) throw Error("Data must be an instance of ArrayBuffer.");
		var [n, r] = new Uint8Array(t, 0, 2);
		if (n !== 219) throw Error("Data does not appear to be in a KDBush format.");
		var i = r >> 4;
		if (i !== au) throw Error(`Got v${i} data when expected v${au}.`);
		var a = iu[r & 15];
		if (!a) throw Error("Unrecognized array type.");
		var [o] = new Uint16Array(t, 2, 1), [s] = new Uint32Array(t, 4, 1);
		return new e(s, o, a, t);
	}
	constructor(e) {
		var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 64, n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Float64Array, r = arguments.length > 3 ? arguments[3] : void 0;
		if (isNaN(e) || e < 0) throw Error(`Unpexpected numItems value: ${e}.`);
		this.numItems = +e, this.nodeSize = Math.min(Math.max(+t, 2), 65535), this.ArrayType = n, this.IndexArrayType = e < 65536 ? Uint16Array : Uint32Array;
		var i = iu.indexOf(this.ArrayType), a = e * 2 * this.ArrayType.BYTES_PER_ELEMENT, o = e * this.IndexArrayType.BYTES_PER_ELEMENT, s = (8 - o % 8) % 8;
		if (i < 0) throw Error(`Unexpected typed array class: ${n}.`);
		r && r instanceof ArrayBuffer ? (this.data = r, this.ids = new this.IndexArrayType(this.data, ou, e), this.coords = new this.ArrayType(this.data, ou + o + s, e * 2), this._pos = e * 2, this._finished = !0) : (this.data = new ArrayBuffer(ou + a + o + s), this.ids = new this.IndexArrayType(this.data, ou, e), this.coords = new this.ArrayType(this.data, ou + o + s, e * 2), this._pos = 0, this._finished = !1, new Uint8Array(this.data, 0, 2).set([219, (au << 4) + i]), new Uint16Array(this.data, 2, 1)[0] = t, new Uint32Array(this.data, 4, 1)[0] = e);
	}
	add(e, t) {
		var n = this._pos >> 1;
		return this.ids[n] = n, this.coords[this._pos++] = e, this.coords[this._pos++] = t, n;
	}
	finish() {
		var e = this._pos >> 1;
		if (e !== this.numItems) throw Error(`Added ${e} items when expected ${this.numItems}.`);
		return cu(this.ids, this.coords, this.nodeSize, 0, this.numItems - 1, 0), this._finished = !0, this;
	}
	range(e, t, n, r) {
		if (!this._finished) throw Error("Data not yet indexed - call index.finish().");
		for (var { ids: i, coords: a, nodeSize: o } = this, s = [
			0,
			i.length - 1,
			0
		], c = []; s.length;) {
			var l = s.pop() || 0, u = s.pop() || 0, d = s.pop() || 0;
			if (u - d <= o) for (var f = d; f <= u; f++) {
				var p = a[2 * f], m = a[2 * f + 1];
				p >= e && p <= n && m >= t && m <= r && c.push(i[f]);
			}
			else {
				var h = d + u >> 1, g = a[2 * h], _ = a[2 * h + 1];
				g >= e && g <= n && _ >= t && _ <= r && c.push(i[h]), (l === 0 ? e <= g : t <= _) && (s.push(d), s.push(h - 1), s.push(1 - l)), (l === 0 ? n >= g : r >= _) && (s.push(h + 1), s.push(u), s.push(1 - l));
			}
		}
		return c;
	}
	within(e, t, n) {
		if (!this._finished) throw Error("Data not yet indexed - call index.finish().");
		for (var { ids: r, coords: i, nodeSize: a } = this, o = [
			0,
			r.length - 1,
			0
		], s = [], c = n * n; o.length;) {
			var l = o.pop() || 0, u = o.pop() || 0, d = o.pop() || 0;
			if (u - d <= a) for (var f = d; f <= u; f++) fu(i[2 * f], i[2 * f + 1], e, t) <= c && s.push(r[f]);
			else {
				var p = d + u >> 1, m = i[2 * p], h = i[2 * p + 1];
				fu(m, h, e, t) <= c && s.push(r[p]), (l === 0 ? e - n <= m : t - n <= h) && (o.push(d), o.push(p - 1), o.push(1 - l)), (l === 0 ? e + n >= m : t + n >= h) && (o.push(p + 1), o.push(u), o.push(1 - l));
			}
		}
		return s;
	}
};
function cu(e, t, n, r, i, a) {
	if (!(i - r <= n)) {
		var o = r + i >> 1;
		lu(e, t, o, r, i, a), cu(e, t, n, r, o - 1, 1 - a), cu(e, t, n, o + 1, i, 1 - a);
	}
}
function lu(e, t, n, r, i, a) {
	for (; i > r;) {
		if (i - r > 600) {
			var o = i - r + 1, s = n - r + 1, c = Math.log(o), l = .5 * Math.exp(2 * c / 3), u = .5 * Math.sqrt(c * l * (o - l) / o) * (s - o / 2 < 0 ? -1 : 1);
			lu(e, t, n, Math.max(r, Math.floor(n - s * l / o + u)), Math.min(i, Math.floor(n + (o - s) * l / o + u)), a);
		}
		var d = t[2 * n + a], f = r, p = i;
		for (uu(e, t, r, n), t[2 * i + a] > d && uu(e, t, r, i); f < p;) {
			for (uu(e, t, f, p), f++, p--; t[2 * f + a] < d;) f++;
			for (; t[2 * p + a] > d;) p--;
		}
		t[2 * r + a] === d ? uu(e, t, r, p) : (p++, uu(e, t, p, i)), p <= n && (r = p + 1), n <= p && (i = p - 1);
	}
}
function uu(e, t, n, r) {
	du(e, n, r), du(t, 2 * n, 2 * r), du(t, 2 * n + 1, 2 * r + 1);
}
function du(e, t, n) {
	var r = e[t];
	e[t] = e[n], e[n] = r;
}
function fu(e, t, n, r) {
	var i = e - n, a = t - r;
	return i * i + a * a;
}
var pu = {
	minZoom: 0,
	maxZoom: 16,
	minPoints: 2,
	radius: 40,
	extent: 512,
	nodeSize: 64,
	log: !1,
	generateId: !1,
	reduce: null,
	map: (e) => e
}, mu = Math.fround || ((e) => (t) => (e[0] = +t, e[0]))(/* @__PURE__ */ new Float32Array(1)), hu = 2, gu = 3, _u = 4, vu = 5, yu = 6, bu = class {
	constructor(e) {
		this.options = Object.assign(Object.create(pu), e), this.trees = Array(this.options.maxZoom + 1), this.stride = this.options.reduce ? 7 : 6, this.clusterProps = [];
	}
	load(e) {
		var { log: t, minZoom: n, maxZoom: r } = this.options;
		t && console.time("total time");
		var i = `prepare ${e.length} points`;
		t && console.time(i), this.points = e;
		for (var a = [], o = 0; o < e.length; o++) {
			var s = e[o];
			if (s.geometry) {
				var [c, l] = s.geometry.coordinates, u = mu(Cu(c)), d = mu(wu(l));
				a.push(u, d, 1e400, o, -1, 1), this.options.reduce && a.push(0);
			}
		}
		var f = this.trees[r + 1] = this._createTree(a);
		t && console.timeEnd(i);
		for (var p = r; p >= n; p--) {
			var m = +Date.now();
			f = this.trees[p] = this._createTree(this._cluster(f, p)), t && console.log("z%d: %d clusters in %dms", p, f.numItems, +Date.now() - m);
		}
		return t && console.timeEnd("total time"), this;
	}
	getClusters(e, t) {
		var n = ((e[0] + 180) % 360 + 360) % 360 - 180, r = Math.max(-90, Math.min(90, e[1])), i = e[2] === 180 ? 180 : ((e[2] + 180) % 360 + 360) % 360 - 180, a = Math.max(-90, Math.min(90, e[3]));
		if (e[2] - e[0] >= 360) n = -180, i = 180;
		else if (n > i) {
			var o = this.getClusters([
				n,
				r,
				180,
				a
			], t), s = this.getClusters([
				-180,
				r,
				i,
				a
			], t);
			return o.concat(s);
		}
		var c = this.trees[this._limitZoom(t)], l = c.range(Cu(n), wu(a), Cu(i), wu(r)), u = c.data, d = [];
		for (var f of l) {
			var p = this.stride * f;
			d.push(u[p + vu] > 1 ? xu(u, p, this.clusterProps) : this.points[u[p + gu]]);
		}
		return d;
	}
	getChildren(e) {
		var t = this._getOriginId(e), n = this._getOriginZoom(e), r = "No cluster with the specified id.", i = this.trees[n];
		if (!i) throw Error(r);
		var a = i.data;
		if (t * this.stride >= a.length) throw Error(r);
		var o = this.options.radius / (this.options.extent * 2 ** (n - 1)), s = a[t * this.stride], c = a[t * this.stride + 1], l = i.within(s, c, o), u = [];
		for (var d of l) {
			var f = d * this.stride;
			a[f + _u] === e && u.push(a[f + vu] > 1 ? xu(a, f, this.clusterProps) : this.points[a[f + gu]]);
		}
		if (u.length === 0) throw Error(r);
		return u;
	}
	getLeaves(e, t, n) {
		t ||= 10, n ||= 0;
		var r = [];
		return this._appendLeaves(r, e, t, n, 0), r;
	}
	getTile(e, t, n) {
		var r = this.trees[this._limitZoom(e)], i = 2 ** e, { extent: a, radius: o } = this.options, s = o / a, c = (n - s) / i, l = (n + 1 + s) / i, u = { features: [] };
		return this._addTileFeatures(r.range((t - s) / i, c, (t + 1 + s) / i, l), r.data, t, n, i, u), t === 0 && this._addTileFeatures(r.range(1 - s / i, c, 1, l), r.data, i, n, i, u), t === i - 1 && this._addTileFeatures(r.range(0, c, s / i, l), r.data, -1, n, i, u), u.features.length ? u : null;
	}
	getClusterExpansionZoom(e) {
		for (var t = this._getOriginZoom(e) - 1; t <= this.options.maxZoom;) {
			var n = this.getChildren(e);
			if (t++, n.length !== 1) break;
			e = n[0].properties.cluster_id;
		}
		return t;
	}
	_appendLeaves(e, t, n, r, i) {
		for (var a of this.getChildren(t)) {
			var o = a.properties;
			if (o && o.cluster ? i + o.point_count <= r ? i += o.point_count : i = this._appendLeaves(e, o.cluster_id, n, r, i) : i < r ? i++ : e.push(a), e.length === n) break;
		}
		return i;
	}
	_createTree(e) {
		for (var t = new su(e.length / this.stride | 0, this.options.nodeSize, Float32Array), n = 0; n < e.length; n += this.stride) t.add(e[n], e[n + 1]);
		return t.finish(), t.data = e, t;
	}
	_addTileFeatures(e, t, n, r, i, a) {
		for (var o of e) {
			var s = o * this.stride, c = t[s + vu] > 1, l = void 0, u = void 0, d = void 0;
			if (c) l = Su(t, s, this.clusterProps), u = t[s], d = t[s + 1];
			else {
				var f = this.points[t[s + gu]];
				l = f.properties;
				var [p, m] = f.geometry.coordinates;
				u = Cu(p), d = wu(m);
			}
			var h = {
				type: 1,
				geometry: [[Math.round(this.options.extent * (u * i - n)), Math.round(this.options.extent * (d * i - r))]],
				tags: l
			}, g = void 0;
			g = c || this.options.generateId ? t[s + gu] : this.points[t[s + gu]].id, g !== void 0 && (h.id = g), a.features.push(h);
		}
	}
	_limitZoom(e) {
		return Math.max(this.options.minZoom, Math.min(Math.floor(+e), this.options.maxZoom + 1));
	}
	_cluster(e, t) {
		for (var { radius: n, extent: r, reduce: i, minPoints: a } = this.options, o = n / (r * 2 ** t), s = e.data, c = [], l = this.stride, u = 0; u < s.length; u += l) if (!(s[u + hu] <= t)) {
			s[u + hu] = t;
			var d = s[u], f = s[u + 1], p = e.within(s[u], s[u + 1], o), m = s[u + vu], h = m;
			for (var g of p) {
				var _ = g * l;
				s[_ + hu] > t && (h += s[_ + vu]);
			}
			if (h > m && h >= a) {
				var v = d * m, y = f * m, b = void 0, x = -1, S = (u / l << 5) + (t + 1) + this.points.length;
				for (var C of p) {
					var w = C * l;
					if (!(s[w + hu] <= t)) {
						s[w + hu] = t;
						var T = s[w + vu];
						v += s[w] * T, y += s[w + 1] * T, s[w + _u] = S, i && (b || (b = this._map(s, u, !0), x = this.clusterProps.length, this.clusterProps.push(b)), i(b, this._map(s, w)));
					}
				}
				s[u + _u] = S, c.push(v / h, y / h, 1e400, S, -1, h), i && c.push(x);
			} else {
				for (var E = 0; E < l; E++) c.push(s[u + E]);
				if (h > 1) for (var D of p) {
					var O = D * l;
					if (!(s[O + hu] <= t)) {
						s[O + hu] = t;
						for (var k = 0; k < l; k++) c.push(s[O + k]);
					}
				}
			}
		}
		return c;
	}
	_getOriginId(e) {
		return e - this.points.length >> 5;
	}
	_getOriginZoom(e) {
		return (e - this.points.length) % 32;
	}
	_map(e, t, n) {
		if (e[t + vu] > 1) {
			var r = this.clusterProps[e[t + yu]];
			return n ? Object.assign({}, r) : r;
		}
		var i = this.points[e[t + gu]].properties, a = this.options.map(i);
		return n && a === i ? Object.assign({}, a) : a;
	}
};
function xu(e, t, n) {
	return {
		type: "Feature",
		id: e[t + gu],
		properties: Su(e, t, n),
		geometry: {
			type: "Point",
			coordinates: [Tu(e[t]), Eu(e[t + 1])]
		}
	};
}
function Su(e, t, n) {
	var r = e[t + vu], i = r >= 1e4 ? `${Math.round(r / 1e3)}k` : r >= 1e3 ? `${Math.round(r / 100) / 10}k` : r, a = e[t + yu], o = a === -1 ? {} : Object.assign({}, n[a]);
	return Object.assign(o, {
		cluster: !0,
		cluster_id: e[t + gu],
		point_count: r,
		point_count_abbreviated: i
	});
}
function Cu(e) {
	return e / 360 + .5;
}
function wu(e) {
	var t = Math.sin(e * Math.PI / 180), n = .5 - .25 * Math.log((1 + t) / (1 - t)) / Math.PI;
	return n < 0 ? 0 : n > 1 ? 1 : n;
}
function Tu(e) {
	return (e - .5) * 360;
}
function Eu(e) {
	var t = (180 - e * 360) * Math.PI / 180;
	return 360 * Math.atan(Math.exp(t)) / Math.PI - 90;
}
function Du(e, t) {
	var n = {};
	for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++) t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
	return n;
}
var Ou = class {
	static isAdvancedMarkerAvailable(e) {
		return google.maps.marker && e.getMapCapabilities().isAdvancedMarkersAvailable === !0;
	}
	static isAdvancedMarker(e) {
		return google.maps.marker && e instanceof google.maps.marker.AdvancedMarkerElement;
	}
	static setMap(e, t) {
		this.isAdvancedMarker(e) ? e.map = t : e.setMap(t);
	}
	static getPosition(e) {
		if (this.isAdvancedMarker(e)) {
			if (e.position) {
				if (e.position instanceof google.maps.LatLng) return e.position;
				if (e.position.lat && e.position.lng) return new google.maps.LatLng(e.position.lat, e.position.lng);
			}
			return new google.maps.LatLng(null);
		}
		return e.getPosition();
	}
	static getVisible(e) {
		return this.isAdvancedMarker(e) ? !0 : e.getVisible();
	}
}, ku = class {
	constructor(e) {
		var { markers: t, position: n } = e;
		this.markers = t, n && (this._position = n instanceof google.maps.LatLng ? n : new google.maps.LatLng(n));
	}
	get bounds() {
		if (this.markers.length !== 0 || this._position) {
			var e = new google.maps.LatLngBounds(this._position, this._position);
			for (var t of this.markers) e.extend(Ou.getPosition(t));
			return e;
		}
	}
	get position() {
		return this._position || this.bounds.getCenter();
	}
	get count() {
		return this.markers.filter((e) => Ou.getVisible(e)).length;
	}
	push(e) {
		this.markers.push(e);
	}
	delete() {
		this.marker &&= (Ou.setMap(this.marker, null), void 0), this.markers.length = 0;
	}
}, Au = class {
	constructor(e) {
		var { maxZoom: t = 16 } = e;
		this.maxZoom = t;
	}
	noop(e) {
		var { markers: t } = e;
		return ju(t);
	}
}, ju = (e) => e.map((e) => new ku({
	position: Ou.getPosition(e),
	markers: [e]
})), Mu = class extends Au {
	constructor(e) {
		var { maxZoom: t, radius: n = 60 } = e, r = Du(e, ["maxZoom", "radius"]);
		super({ maxZoom: t }), this.state = { zoom: -1 }, this.superCluster = new bu(Object.assign({
			maxZoom: this.maxZoom,
			radius: n
		}, r));
	}
	calculate(e) {
		var t = !1, n = { zoom: e.map.getZoom() };
		if (!ru(e.markers, this.markers)) {
			t = !0, this.markers = [...e.markers];
			var r = this.markers.map((e) => {
				var t = Ou.getPosition(e);
				return {
					type: "Feature",
					geometry: {
						type: "Point",
						coordinates: [t.lng(), t.lat()]
					},
					properties: { marker: e }
				};
			});
			this.superCluster.load(r);
		}
		return t || (this.state.zoom <= this.maxZoom || n.zoom <= this.maxZoom) && (t = !ru(this.state, n)), this.state = n, t && (this.clusters = this.cluster(e)), {
			clusters: this.clusters,
			changed: t
		};
	}
	cluster(e) {
		var { map: t } = e;
		return this.superCluster.getClusters([
			-180,
			-90,
			180,
			90
		], Math.round(t.getZoom())).map((e) => this.transformCluster(e));
	}
	transformCluster(e) {
		var { geometry: { coordinates: [t, n] }, properties: r } = e;
		if (r.cluster) return new ku({
			markers: this.superCluster.getLeaves(r.cluster_id, 1e400).map((e) => e.properties.marker),
			position: {
				lat: n,
				lng: t
			}
		});
		var i = r.marker;
		return new ku({
			markers: [i],
			position: Ou.getPosition(i)
		});
	}
}, Nu = class {
	constructor(e, t) {
		this.markers = { sum: e.length };
		var n = t.map((e) => e.count), r = n.reduce((e, t) => e + t, 0);
		this.clusters = {
			count: t.length,
			markers: {
				mean: r / t.length,
				sum: r,
				min: Math.min(...n),
				max: Math.max(...n)
			}
		};
	}
}, Pu = class {
	render(e, t, n) {
		var { count: r, position: i } = e, a = `<svg fill="${r > Math.max(10, t.clusters.markers.mean) ? "#ff0000" : "#0000ff"}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="50" height="50">
<circle cx="120" cy="120" opacity=".6" r="70" />
<circle cx="120" cy="120" opacity=".3" r="90" />
<circle cx="120" cy="120" opacity=".2" r="110" />
<text x="50%" y="50%" style="fill:#fff" text-anchor="middle" font-size="50" dominant-baseline="middle" font-family="roboto,arial,sans-serif">${r}</text>
</svg>`, o = `Cluster of ${r} markers`, s = Number(google.maps.Marker.MAX_ZINDEX) + r;
		if (Ou.isAdvancedMarkerAvailable(n)) {
			var c = new DOMParser().parseFromString(a, "image/svg+xml").documentElement;
			c.setAttribute("transform", "translate(0 25)");
			var l = {
				map: n,
				position: i,
				zIndex: s,
				title: o,
				content: c
			};
			return new google.maps.marker.AdvancedMarkerElement(l);
		}
		var u = {
			position: i,
			zIndex: s,
			title: o,
			icon: {
				url: `data:image/svg+xml;base64,${btoa(a)}`,
				anchor: new google.maps.Point(25, 25)
			}
		};
		return new google.maps.Marker(u);
	}
};
function Fu(e, t) {
	/* istanbul ignore next */
	for (var n in t.prototype) e.prototype[n] = t.prototype[n];
}
var Iu = class e {
	constructor() {
		Fu(e, google.maps.OverlayView);
	}
}, Lu;
(function(e) {
	e.CLUSTERING_BEGIN = "clusteringbegin", e.CLUSTERING_END = "clusteringend", e.CLUSTER_CLICK = "click";
})(Lu ||= {});
var Ru = (e, t, n) => {
	n.fitBounds(t.bounds);
}, zu = class extends Iu {
	constructor(e) {
		var { map: t, markers: n = [], algorithmOptions: r = {}, algorithm: i = new Mu(r), renderer: a = new Pu(), onClusterClick: o = Ru } = e;
		super(), this.markers = [...n], this.clusters = [], this.algorithm = i, this.renderer = a, this.onClusterClick = o, t && this.setMap(t);
	}
	addMarker(e, t) {
		this.markers.includes(e) || (this.markers.push(e), t || this.render());
	}
	addMarkers(e, t) {
		e.forEach((e) => {
			this.addMarker(e, !0);
		}), t || this.render();
	}
	removeMarker(e, t) {
		var n = this.markers.indexOf(e);
		return n !== -1 && (Ou.setMap(e, null), this.markers.splice(n, 1), t || this.render(), !0);
	}
	removeMarkers(e, t) {
		var n = !1;
		return e.forEach((e) => {
			n = this.removeMarker(e, !0) || n;
		}), n && !t && this.render(), n;
	}
	clearMarkers(e) {
		this.markers.length = 0, e || this.render();
	}
	render() {
		var e = this.getMap();
		if (e instanceof google.maps.Map && e.getProjection()) {
			google.maps.event.trigger(this, Lu.CLUSTERING_BEGIN, this);
			var { clusters: t, changed: n } = this.algorithm.calculate({
				markers: this.markers,
				map: e,
				mapCanvasProjection: this.getProjection()
			});
			if (n || n == null) {
				var r = /* @__PURE__ */ new Set();
				for (var i of t) i.markers.length == 1 && r.add(i.markers[0]);
				var a = [];
				for (var o of this.clusters) o.marker != null && (o.markers.length == 1 ? r.has(o.marker) || Ou.setMap(o.marker, null) : a.push(o.marker));
				this.clusters = t, this.renderClusters(), requestAnimationFrame(() => a.forEach((e) => Ou.setMap(e, null)));
			}
			google.maps.event.trigger(this, Lu.CLUSTERING_END, this);
		}
	}
	onAdd() {
		this.idleListener = this.getMap().addListener("idle", this.render.bind(this)), this.render();
	}
	onRemove() {
		google.maps.event.removeListener(this.idleListener), this.reset();
	}
	reset() {
		this.markers.forEach((e) => Ou.setMap(e, null)), this.clusters.forEach((e) => e.delete()), this.clusters = [];
	}
	renderClusters() {
		var e = new Nu(this.markers, this.clusters), t = this.getMap();
		this.clusters.forEach((n) => {
			n.markers.length === 1 ? n.marker = n.markers[0] : (n.marker = this.renderer.render(n, e, t), n.markers.forEach((e) => Ou.setMap(e, null)), this.onClusterClick && n.marker.addListener("click", (e) => {
				google.maps.event.trigger(this, Lu.CLUSTER_CLICK, n), this.onClusterClick(e, n, t);
			})), Ou.setMap(n.marker, t);
		});
	}
};
function Bu(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Vu(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Bu(Object(n), !0).forEach(function(t) {
			Y(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Bu(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Hu(e) {
	var t = Fc(), [n, r] = d(null);
	return c(() => {
		t && n === null && r(new zu(Vu(Vu({}, e), {}, { map: t })));
	}, [t]), n;
}
function Uu(e) {
	var { children: t, options: n } = e, r = Hu(n);
	return r === null ? null : t(r);
}
o(Uu);
var Wu = {
	onCloseClick: "closeclick",
	onContentChanged: "content_changed",
	onDomReady: "domready",
	onPositionChanged: "position_changed",
	onZindexChanged: "zindex_changed"
}, Gu = {
	options(e, t) {
		e.setOptions(t);
	},
	position(e, t) {
		e.setPosition(t);
	},
	zIndex(e, t) {
		e.setZIndex(t);
	}
};
function Ku(t) {
	var { children: n, anchor: r, options: i, position: a, zIndex: o, onCloseClick: l, onDomReady: f, onContentChanged: p, onPositionChanged: m, onZindexChanged: h, onLoad: _, onUnmount: v } = t, y = s(X), [b, x] = d(null), [S, C] = d(null), [w, T] = d(null), [E, D] = d(null), [O, k] = d(null), [A, j] = d(null), M = u(null);
	return c(() => {
		b !== null && (b.close(), r ? b.open(y, r) : b.getPosition() && b.open(y));
	}, [
		y,
		b,
		r
	]), c(() => {
		i && b !== null && b.setOptions(i);
	}, [b, i]), c(() => {
		a && b !== null && b.setPosition(a);
	}, [a]), c(() => {
		typeof o == "number" && b !== null && b.setZIndex(o);
	}, [o]), c(() => {
		b && l && (S !== null && google.maps.event.removeListener(S), C(google.maps.event.addListener(b, "closeclick", l)));
	}, [l]), c(() => {
		b && f && (w !== null && google.maps.event.removeListener(w), T(google.maps.event.addListener(b, "domready", f)));
	}, [f]), c(() => {
		b && p && (E !== null && google.maps.event.removeListener(E), D(google.maps.event.addListener(b, "content_changed", p)));
	}, [p]), c(() => {
		b && m && (O !== null && google.maps.event.removeListener(O), k(google.maps.event.addListener(b, "position_changed", m)));
	}, [m]), c(() => {
		b && h && (A !== null && google.maps.event.removeListener(A), j(google.maps.event.addListener(b, "zindex_changed", h)));
	}, [h]), c(() => {
		var e = new google.maps.InfoWindow(i);
		return x(e), M.current = document.createElement("div"), l && C(google.maps.event.addListener(e, "closeclick", l)), f && T(google.maps.event.addListener(e, "domready", f)), p && D(google.maps.event.addListener(e, "content_changed", p)), m && k(google.maps.event.addListener(e, "position_changed", m)), h && j(google.maps.event.addListener(e, "zindex_changed", h)), e.setContent(M.current), a && e.setPosition(a), o && e.setZIndex(o), r ? e.open(y, r) : e.getPosition() ? e.open(y) : Pc(!1, "You must provide either an anchor (typically render it inside a <Marker>) or a position props for <InfoWindow>."), _ && _(e), () => {
			S && google.maps.event.removeListener(S), E && google.maps.event.removeListener(E), w && google.maps.event.removeListener(w), O && google.maps.event.removeListener(O), A && google.maps.event.removeListener(A), v && v(e), e.close();
		};
	}, []), M.current ? g(e.only(n), M.current) : null;
}
o(Ku);
var qu = class extends t {
	constructor() {
		super(...arguments), Y(this, "registeredEvents", []), Y(this, "containerElement", null), Y(this, "state", { infoWindow: null }), Y(this, "open", (e, t) => {
			t ? e.open(this.context, t) : e.getPosition() ? e.open(this.context) : Pc(!1, "You must provide either an anchor (typically render it inside a <Marker>) or a position props for <InfoWindow>.");
		}), Y(this, "setInfoWindowCallback", () => {
			this.state.infoWindow !== null && this.containerElement !== null && (this.state.infoWindow.setContent(this.containerElement), this.open(this.state.infoWindow, this.props.anchor), this.props.onLoad && this.props.onLoad(this.state.infoWindow));
		});
	}
	componentDidMount() {
		var e = new google.maps.InfoWindow(this.props.options);
		this.containerElement = document.createElement("div"), this.registeredEvents = Q({
			updaterMap: Gu,
			eventMap: Wu,
			prevProps: {},
			nextProps: this.props,
			instance: e
		}), this.setState(() => ({ infoWindow: e }), this.setInfoWindowCallback);
	}
	componentDidUpdate(e) {
		this.state.infoWindow !== null && (Z(this.registeredEvents), this.registeredEvents = Q({
			updaterMap: Gu,
			eventMap: Wu,
			prevProps: e,
			nextProps: this.props,
			instance: this.state.infoWindow
		}));
	}
	componentWillUnmount() {
		this.state.infoWindow !== null && (Z(this.registeredEvents), this.props.onUnmount && this.props.onUnmount(this.state.infoWindow), this.state.infoWindow.close());
	}
	render() {
		return this.containerElement ? g(e.only(this.props.children), this.containerElement) : null;
	}
};
Y(qu, "contextType", X);
function Ju(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Yu(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Ju(Object(n), !0).forEach(function(t) {
			Y(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ju(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var Xu = {
	onClick: "click",
	onDblClick: "dblclick",
	onDrag: "drag",
	onDragEnd: "dragend",
	onDragStart: "dragstart",
	onMouseDown: "mousedown",
	onMouseMove: "mousemove",
	onMouseOut: "mouseout",
	onMouseOver: "mouseover",
	onMouseUp: "mouseup",
	onRightClick: "rightclick"
}, Zu = {
	draggable(e, t) {
		e.setDraggable(t);
	},
	editable(e, t) {
		e.setEditable(t);
	},
	map(e, t) {
		e.setMap(t);
	},
	options(e, t) {
		e.setOptions(t);
	},
	path(e, t) {
		e.setPath(t);
	},
	visible(e, t) {
		e.setVisible(t);
	}
}, Qu = {};
function $u(e) {
	var { options: t, draggable: n, editable: r, visible: i, path: a, onDblClick: o, onDragEnd: l, onDragStart: u, onMouseDown: f, onMouseMove: p, onMouseOut: m, onMouseOver: h, onMouseUp: g, onRightClick: _, onClick: v, onDrag: y, onLoad: b, onUnmount: x } = e, S = s(X), [C, w] = d(null), [T, E] = d(null), [D, O] = d(null), [k, A] = d(null), [j, M] = d(null), [N, P] = d(null), [F, I] = d(null), [L, R] = d(null), [z, B] = d(null), [V, H] = d(null), [U, W] = d(null), [ee, te] = d(null);
	return c(() => {
		C !== null && C.setMap(S);
	}, [S]), c(() => {
		t !== void 0 && C !== null && C.setOptions(t);
	}, [C, t]), c(() => {
		n !== void 0 && C !== null && C.setDraggable(n);
	}, [C, n]), c(() => {
		r !== void 0 && C !== null && C.setEditable(r);
	}, [C, r]), c(() => {
		i !== void 0 && C !== null && C.setVisible(i);
	}, [C, i]), c(() => {
		a !== void 0 && C !== null && C.setPath(a);
	}, [C, a]), c(() => {
		C && o && (T !== null && google.maps.event.removeListener(T), E(google.maps.event.addListener(C, "dblclick", o)));
	}, [o]), c(() => {
		C && l && (D !== null && google.maps.event.removeListener(D), O(google.maps.event.addListener(C, "dragend", l)));
	}, [l]), c(() => {
		C && u && (k !== null && google.maps.event.removeListener(k), A(google.maps.event.addListener(C, "dragstart", u)));
	}, [u]), c(() => {
		C && f && (j !== null && google.maps.event.removeListener(j), M(google.maps.event.addListener(C, "mousedown", f)));
	}, [f]), c(() => {
		C && p && (N !== null && google.maps.event.removeListener(N), P(google.maps.event.addListener(C, "mousemove", p)));
	}, [p]), c(() => {
		C && m && (F !== null && google.maps.event.removeListener(F), I(google.maps.event.addListener(C, "mouseout", m)));
	}, [m]), c(() => {
		C && h && (L !== null && google.maps.event.removeListener(L), R(google.maps.event.addListener(C, "mouseover", h)));
	}, [h]), c(() => {
		C && g && (z !== null && google.maps.event.removeListener(z), B(google.maps.event.addListener(C, "mouseup", g)));
	}, [g]), c(() => {
		C && _ && (V !== null && google.maps.event.removeListener(V), H(google.maps.event.addListener(C, "rightclick", _)));
	}, [_]), c(() => {
		C && v && (U !== null && google.maps.event.removeListener(U), W(google.maps.event.addListener(C, "click", v)));
	}, [v]), c(() => {
		C && y && (ee !== null && google.maps.event.removeListener(ee), te(google.maps.event.addListener(C, "drag", y)));
	}, [y]), c(() => {
		var e = new google.maps.Polyline(Yu(Yu({}, t || Qu), {}, { map: S }));
		return a && e.setPath(a), i !== void 0 && e.setVisible(i), r !== void 0 && e.setEditable(r), n !== void 0 && e.setDraggable(n), o && E(google.maps.event.addListener(e, "dblclick", o)), l && O(google.maps.event.addListener(e, "dragend", l)), u && A(google.maps.event.addListener(e, "dragstart", u)), f && M(google.maps.event.addListener(e, "mousedown", f)), p && P(google.maps.event.addListener(e, "mousemove", p)), m && I(google.maps.event.addListener(e, "mouseout", m)), h && R(google.maps.event.addListener(e, "mouseover", h)), g && B(google.maps.event.addListener(e, "mouseup", g)), _ && H(google.maps.event.addListener(e, "rightclick", _)), v && W(google.maps.event.addListener(e, "click", v)), y && te(google.maps.event.addListener(e, "drag", y)), w(e), b && b(e), () => {
			T !== null && google.maps.event.removeListener(T), D !== null && google.maps.event.removeListener(D), k !== null && google.maps.event.removeListener(k), j !== null && google.maps.event.removeListener(j), N !== null && google.maps.event.removeListener(N), F !== null && google.maps.event.removeListener(F), L !== null && google.maps.event.removeListener(L), z !== null && google.maps.event.removeListener(z), V !== null && google.maps.event.removeListener(V), U !== null && google.maps.event.removeListener(U), x && x(e), e.setMap(null);
		};
	}, []), null;
}
o($u), Y(class extends t {
	constructor() {
		super(...arguments), Y(this, "registeredEvents", []), Y(this, "state", { polyline: null }), Y(this, "setPolylineCallback", () => {
			this.state.polyline !== null && this.props.onLoad && this.props.onLoad(this.state.polyline);
		});
	}
	componentDidMount() {
		var e = new google.maps.Polyline(Yu(Yu({}, this.props.options), {}, { map: this.context }));
		this.registeredEvents = Q({
			updaterMap: Zu,
			eventMap: Xu,
			prevProps: {},
			nextProps: this.props,
			instance: e
		}), this.setState(function() {
			return { polyline: e };
		}, this.setPolylineCallback);
	}
	componentDidUpdate(e) {
		this.state.polyline !== null && (Z(this.registeredEvents), this.registeredEvents = Q({
			updaterMap: Zu,
			eventMap: Xu,
			prevProps: e,
			nextProps: this.props,
			instance: this.state.polyline
		}));
	}
	componentWillUnmount() {
		this.state.polyline !== null && (this.props.onUnmount && this.props.onUnmount(this.state.polyline), Z(this.registeredEvents), this.state.polyline.setMap(null));
	}
	render() {
		return null;
	}
}, "contextType", X);
function ed(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function td(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? ed(Object(n), !0).forEach(function(t) {
			Y(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ed(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var nd = {
	onClick: "click",
	onDblClick: "dblclick",
	onDrag: "drag",
	onDragEnd: "dragend",
	onDragStart: "dragstart",
	onMouseDown: "mousedown",
	onMouseMove: "mousemove",
	onMouseOut: "mouseout",
	onMouseOver: "mouseover",
	onMouseUp: "mouseup",
	onRightClick: "rightclick"
}, rd = {
	draggable(e, t) {
		e.setDraggable(t);
	},
	editable(e, t) {
		e.setEditable(t);
	},
	map(e, t) {
		e.setMap(t);
	},
	options(e, t) {
		e.setOptions(t);
	},
	path(e, t) {
		e.setPath(t);
	},
	paths(e, t) {
		e.setPaths(t);
	},
	visible(e, t) {
		e.setVisible(t);
	}
};
function id(e) {
	var { options: t, draggable: n, editable: r, visible: i, path: a, paths: o, onDblClick: l, onDragEnd: u, onDragStart: f, onMouseDown: p, onMouseMove: m, onMouseOut: h, onMouseOver: g, onMouseUp: _, onRightClick: v, onClick: y, onDrag: b, onLoad: x, onUnmount: S, onEdit: C } = e, w = s(X), [T, E] = d(null), [D, O] = d(null), [k, A] = d(null), [j, M] = d(null), [N, P] = d(null), [F, I] = d(null), [L, R] = d(null), [z, B] = d(null), [V, H] = d(null), [U, W] = d(null), [ee, te] = d(null), [ne, re] = d(null);
	return c(() => {
		T !== null && T.setMap(w);
	}, [w]), c(() => {
		t !== void 0 && T !== null && T.setOptions(t);
	}, [T, t]), c(() => {
		n !== void 0 && T !== null && T.setDraggable(n);
	}, [T, n]), c(() => {
		r !== void 0 && T !== null && T.setEditable(r);
	}, [T, r]), c(() => {
		i !== void 0 && T !== null && T.setVisible(i);
	}, [T, i]), c(() => {
		a !== void 0 && T !== null && T.setPath(a);
	}, [T, a]), c(() => {
		o !== void 0 && T !== null && T.setPaths(o);
	}, [T, o]), c(() => {
		T && typeof l == "function" && (D !== null && google.maps.event.removeListener(D), O(google.maps.event.addListener(T, "dblclick", l)));
	}, [l]), c(() => {
		T && (google.maps.event.addListener(T.getPath(), "insert_at", () => {
			C?.(T);
		}), google.maps.event.addListener(T.getPath(), "set_at", () => {
			C?.(T);
		}), google.maps.event.addListener(T.getPath(), "remove_at", () => {
			C?.(T);
		}));
	}, [T, C]), c(() => {
		T && typeof u == "function" && (k !== null && google.maps.event.removeListener(k), A(google.maps.event.addListener(T, "dragend", u)));
	}, [u]), c(() => {
		T && typeof f == "function" && (j !== null && google.maps.event.removeListener(j), M(google.maps.event.addListener(T, "dragstart", f)));
	}, [f]), c(() => {
		T && typeof p == "function" && (N !== null && google.maps.event.removeListener(N), P(google.maps.event.addListener(T, "mousedown", p)));
	}, [p]), c(() => {
		T && typeof m == "function" && (F !== null && google.maps.event.removeListener(F), I(google.maps.event.addListener(T, "mousemove", m)));
	}, [m]), c(() => {
		T && typeof h == "function" && (L !== null && google.maps.event.removeListener(L), R(google.maps.event.addListener(T, "mouseout", h)));
	}, [h]), c(() => {
		T && typeof g == "function" && (z !== null && google.maps.event.removeListener(z), B(google.maps.event.addListener(T, "mouseover", g)));
	}, [g]), c(() => {
		T && typeof _ == "function" && (V !== null && google.maps.event.removeListener(V), H(google.maps.event.addListener(T, "mouseup", _)));
	}, [_]), c(() => {
		T && typeof v == "function" && (U !== null && google.maps.event.removeListener(U), W(google.maps.event.addListener(T, "rightclick", v)));
	}, [v]), c(() => {
		T && typeof y == "function" && (ee !== null && google.maps.event.removeListener(ee), te(google.maps.event.addListener(T, "click", y)));
	}, [y]), c(() => {
		T && typeof b == "function" && (ne !== null && google.maps.event.removeListener(ne), re(google.maps.event.addListener(T, "drag", b)));
	}, [b]), c(() => {
		var e = new google.maps.Polygon(td(td({}, t), {}, { map: w }));
		return a && e.setPath(a), o && e.setPaths(o), i !== void 0 && e.setVisible(i), r !== void 0 && e.setEditable(r), n !== void 0 && e.setDraggable(n), l && O(google.maps.event.addListener(e, "dblclick", l)), u && A(google.maps.event.addListener(e, "dragend", u)), f && M(google.maps.event.addListener(e, "dragstart", f)), p && P(google.maps.event.addListener(e, "mousedown", p)), m && I(google.maps.event.addListener(e, "mousemove", m)), h && R(google.maps.event.addListener(e, "mouseout", h)), g && B(google.maps.event.addListener(e, "mouseover", g)), _ && H(google.maps.event.addListener(e, "mouseup", _)), v && W(google.maps.event.addListener(e, "rightclick", v)), y && te(google.maps.event.addListener(e, "click", y)), b && re(google.maps.event.addListener(e, "drag", b)), E(e), x && x(e), () => {
			D !== null && google.maps.event.removeListener(D), k !== null && google.maps.event.removeListener(k), j !== null && google.maps.event.removeListener(j), N !== null && google.maps.event.removeListener(N), F !== null && google.maps.event.removeListener(F), L !== null && google.maps.event.removeListener(L), z !== null && google.maps.event.removeListener(z), V !== null && google.maps.event.removeListener(V), U !== null && google.maps.event.removeListener(U), ee !== null && google.maps.event.removeListener(ee), S && S(e), e.setMap(null);
		};
	}, []), null;
}
o(id), Y(class extends t {
	constructor() {
		super(...arguments), Y(this, "registeredEvents", []);
	}
	componentDidMount() {
		var e = this.props.options || {};
		this.polygon = new google.maps.Polygon(e), this.polygon.setMap(this.context), this.registeredEvents = Q({
			updaterMap: rd,
			eventMap: nd,
			prevProps: {},
			nextProps: this.props,
			instance: this.polygon
		}), this.props.onLoad && this.props.onLoad(this.polygon);
	}
	componentDidUpdate(e) {
		this.polygon && (Z(this.registeredEvents), this.registeredEvents = Q({
			updaterMap: rd,
			eventMap: nd,
			prevProps: e,
			nextProps: this.props,
			instance: this.polygon
		}));
	}
	componentWillUnmount() {
		this.polygon && (this.props.onUnmount && this.props.onUnmount(this.polygon), Z(this.registeredEvents), this.polygon && this.polygon.setMap(null));
	}
	render() {
		return null;
	}
}, "contextType", X);
function ad(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function od(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? ad(Object(n), !0).forEach(function(t) {
			Y(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ad(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var sd = {
	onBoundsChanged: "bounds_changed",
	onClick: "click",
	onDblClick: "dblclick",
	onDrag: "drag",
	onDragEnd: "dragend",
	onDragStart: "dragstart",
	onMouseDown: "mousedown",
	onMouseMove: "mousemove",
	onMouseOut: "mouseout",
	onMouseOver: "mouseover",
	onMouseUp: "mouseup",
	onRightClick: "rightclick"
}, cd = {
	bounds(e, t) {
		e.setBounds(t);
	},
	draggable(e, t) {
		e.setDraggable(t);
	},
	editable(e, t) {
		e.setEditable(t);
	},
	map(e, t) {
		e.setMap(t);
	},
	options(e, t) {
		e.setOptions(t);
	},
	visible(e, t) {
		e.setVisible(t);
	}
};
function ld(e) {
	var { options: t, bounds: n, draggable: r, editable: i, visible: a, onDblClick: o, onDragEnd: l, onDragStart: u, onMouseDown: f, onMouseMove: p, onMouseOut: m, onMouseOver: h, onMouseUp: g, onRightClick: _, onClick: v, onDrag: y, onBoundsChanged: b, onLoad: x, onUnmount: S } = e, C = s(X), [w, T] = d(null), [E, D] = d(null), [O, k] = d(null), [A, j] = d(null), [M, N] = d(null), [P, F] = d(null), [I, L] = d(null), [R, z] = d(null), [B, V] = d(null), [H, U] = d(null), [W, ee] = d(null), [te, ne] = d(null), [re, ie] = d(null);
	return c(() => {
		w !== null && w.setMap(C);
	}, [C]), c(() => {
		t !== void 0 && w !== null && w.setOptions(t);
	}, [w, t]), c(() => {
		r !== void 0 && w !== null && w.setDraggable(r);
	}, [w, r]), c(() => {
		i !== void 0 && w !== null && w.setEditable(i);
	}, [w, i]), c(() => {
		a !== void 0 && w !== null && w.setVisible(a);
	}, [w, a]), c(() => {
		n !== void 0 && w !== null && w.setBounds(n);
	}, [w, n]), c(() => {
		w && o && (E !== null && google.maps.event.removeListener(E), D(google.maps.event.addListener(w, "dblclick", o)));
	}, [o]), c(() => {
		w && l && (O !== null && google.maps.event.removeListener(O), k(google.maps.event.addListener(w, "dragend", l)));
	}, [l]), c(() => {
		w && u && (A !== null && google.maps.event.removeListener(A), j(google.maps.event.addListener(w, "dragstart", u)));
	}, [u]), c(() => {
		w && f && (M !== null && google.maps.event.removeListener(M), N(google.maps.event.addListener(w, "mousedown", f)));
	}, [f]), c(() => {
		w && p && (P !== null && google.maps.event.removeListener(P), F(google.maps.event.addListener(w, "mousemove", p)));
	}, [p]), c(() => {
		w && m && (I !== null && google.maps.event.removeListener(I), L(google.maps.event.addListener(w, "mouseout", m)));
	}, [m]), c(() => {
		w && h && (R !== null && google.maps.event.removeListener(R), z(google.maps.event.addListener(w, "mouseover", h)));
	}, [h]), c(() => {
		w && g && (B !== null && google.maps.event.removeListener(B), V(google.maps.event.addListener(w, "mouseup", g)));
	}, [g]), c(() => {
		w && _ && (H !== null && google.maps.event.removeListener(H), U(google.maps.event.addListener(w, "rightclick", _)));
	}, [_]), c(() => {
		w && v && (W !== null && google.maps.event.removeListener(W), ee(google.maps.event.addListener(w, "click", v)));
	}, [v]), c(() => {
		w && y && (te !== null && google.maps.event.removeListener(te), ne(google.maps.event.addListener(w, "drag", y)));
	}, [y]), c(() => {
		w && b && (re !== null && google.maps.event.removeListener(re), ie(google.maps.event.addListener(w, "bounds_changed", b)));
	}, [b]), c(() => {
		var e = new google.maps.Rectangle(od(od({}, t), {}, { map: C }));
		return a !== void 0 && e.setVisible(a), i !== void 0 && e.setEditable(i), r !== void 0 && e.setDraggable(r), n !== void 0 && e.setBounds(n), o && D(google.maps.event.addListener(e, "dblclick", o)), l && k(google.maps.event.addListener(e, "dragend", l)), u && j(google.maps.event.addListener(e, "dragstart", u)), f && N(google.maps.event.addListener(e, "mousedown", f)), p && F(google.maps.event.addListener(e, "mousemove", p)), m && L(google.maps.event.addListener(e, "mouseout", m)), h && z(google.maps.event.addListener(e, "mouseover", h)), g && V(google.maps.event.addListener(e, "mouseup", g)), _ && U(google.maps.event.addListener(e, "rightclick", _)), v && ee(google.maps.event.addListener(e, "click", v)), y && ne(google.maps.event.addListener(e, "drag", y)), b && ie(google.maps.event.addListener(e, "bounds_changed", b)), T(e), x && x(e), () => {
			E !== null && google.maps.event.removeListener(E), O !== null && google.maps.event.removeListener(O), A !== null && google.maps.event.removeListener(A), M !== null && google.maps.event.removeListener(M), P !== null && google.maps.event.removeListener(P), I !== null && google.maps.event.removeListener(I), R !== null && google.maps.event.removeListener(R), B !== null && google.maps.event.removeListener(B), H !== null && google.maps.event.removeListener(H), W !== null && google.maps.event.removeListener(W), te !== null && google.maps.event.removeListener(te), re !== null && google.maps.event.removeListener(re), S && S(e), e.setMap(null);
		};
	}, []), null;
}
o(ld), Y(class extends t {
	constructor() {
		super(...arguments), Y(this, "registeredEvents", []), Y(this, "state", { rectangle: null }), Y(this, "setRectangleCallback", () => {
			this.state.rectangle !== null && this.props.onLoad && this.props.onLoad(this.state.rectangle);
		});
	}
	componentDidMount() {
		var e = new google.maps.Rectangle(od(od({}, this.props.options), {}, { map: this.context }));
		this.registeredEvents = Q({
			updaterMap: cd,
			eventMap: sd,
			prevProps: {},
			nextProps: this.props,
			instance: e
		}), this.setState(function() {
			return { rectangle: e };
		}, this.setRectangleCallback);
	}
	componentDidUpdate(e) {
		this.state.rectangle !== null && (Z(this.registeredEvents), this.registeredEvents = Q({
			updaterMap: cd,
			eventMap: sd,
			prevProps: e,
			nextProps: this.props,
			instance: this.state.rectangle
		}));
	}
	componentWillUnmount() {
		this.state.rectangle !== null && (this.props.onUnmount && this.props.onUnmount(this.state.rectangle), Z(this.registeredEvents), this.state.rectangle.setMap(null));
	}
	render() {
		return null;
	}
}, "contextType", X);
function ud(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function dd(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? ud(Object(n), !0).forEach(function(t) {
			Y(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ud(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var fd = {
	onCenterChanged: "center_changed",
	onRadiusChanged: "radius_changed",
	onClick: "click",
	onDblClick: "dblclick",
	onDrag: "drag",
	onDragEnd: "dragend",
	onDragStart: "dragstart",
	onMouseDown: "mousedown",
	onMouseMove: "mousemove",
	onMouseOut: "mouseout",
	onMouseOver: "mouseover",
	onMouseUp: "mouseup",
	onRightClick: "rightclick"
}, pd = {
	center(e, t) {
		e.setCenter(t);
	},
	draggable(e, t) {
		e.setDraggable(t);
	},
	editable(e, t) {
		e.setEditable(t);
	},
	map(e, t) {
		e.setMap(t);
	},
	options(e, t) {
		e.setOptions(t);
	},
	radius(e, t) {
		e.setRadius(t);
	},
	visible(e, t) {
		e.setVisible(t);
	}
}, md = {};
function hd(e) {
	var { options: t, center: n, radius: r, draggable: i, editable: a, visible: o, onDblClick: l, onDragEnd: u, onDragStart: f, onMouseDown: p, onMouseMove: m, onMouseOut: h, onMouseOver: g, onMouseUp: _, onRightClick: v, onClick: y, onDrag: b, onCenterChanged: x, onRadiusChanged: S, onLoad: C, onUnmount: w } = e, T = s(X), [E, D] = d(null), [O, k] = d(null), [A, j] = d(null), [M, N] = d(null), [P, F] = d(null), [I, L] = d(null), [R, z] = d(null), [B, V] = d(null), [H, U] = d(null), [W, ee] = d(null), [te, ne] = d(null), [re, ie] = d(null), [G, ae] = d(null), [oe, se] = d(null);
	return c(() => {
		E !== null && E.setMap(T);
	}, [T]), c(() => {
		t !== void 0 && E !== null && E.setOptions(t);
	}, [E, t]), c(() => {
		i !== void 0 && E !== null && E.setDraggable(i);
	}, [E, i]), c(() => {
		a !== void 0 && E !== null && E.setEditable(a);
	}, [E, a]), c(() => {
		o !== void 0 && E !== null && E.setVisible(o);
	}, [E, o]), c(() => {
		typeof r == "number" && E !== null && E.setRadius(r);
	}, [E, r]), c(() => {
		n !== void 0 && E !== null && E.setCenter(n);
	}, [E, n]), c(() => {
		E && l && (O !== null && google.maps.event.removeListener(O), k(google.maps.event.addListener(E, "dblclick", l)));
	}, [l]), c(() => {
		E && u && (A !== null && google.maps.event.removeListener(A), j(google.maps.event.addListener(E, "dragend", u)));
	}, [u]), c(() => {
		E && f && (M !== null && google.maps.event.removeListener(M), N(google.maps.event.addListener(E, "dragstart", f)));
	}, [f]), c(() => {
		E && p && (P !== null && google.maps.event.removeListener(P), F(google.maps.event.addListener(E, "mousedown", p)));
	}, [p]), c(() => {
		E && m && (I !== null && google.maps.event.removeListener(I), L(google.maps.event.addListener(E, "mousemove", m)));
	}, [m]), c(() => {
		E && h && (R !== null && google.maps.event.removeListener(R), z(google.maps.event.addListener(E, "mouseout", h)));
	}, [h]), c(() => {
		E && g && (B !== null && google.maps.event.removeListener(B), V(google.maps.event.addListener(E, "mouseover", g)));
	}, [g]), c(() => {
		E && _ && (H !== null && google.maps.event.removeListener(H), U(google.maps.event.addListener(E, "mouseup", _)));
	}, [_]), c(() => {
		E && v && (W !== null && google.maps.event.removeListener(W), ee(google.maps.event.addListener(E, "rightclick", v)));
	}, [v]), c(() => {
		E && y && (te !== null && google.maps.event.removeListener(te), ne(google.maps.event.addListener(E, "click", y)));
	}, [y]), c(() => {
		E && b && (re !== null && google.maps.event.removeListener(re), ie(google.maps.event.addListener(E, "drag", b)));
	}, [b]), c(() => {
		E && x && (G !== null && google.maps.event.removeListener(G), ae(google.maps.event.addListener(E, "center_changed", x)));
	}, [y]), c(() => {
		E && S && (oe !== null && google.maps.event.removeListener(oe), se(google.maps.event.addListener(E, "radius_changed", S)));
	}, [S]), c(() => {
		var e = new google.maps.Circle(dd(dd({}, t || md), {}, { map: T }));
		return typeof r == "number" && e.setRadius(r), n !== void 0 && e.setCenter(n), typeof r == "number" && e.setRadius(r), o !== void 0 && e.setVisible(o), a !== void 0 && e.setEditable(a), i !== void 0 && e.setDraggable(i), l && k(google.maps.event.addListener(e, "dblclick", l)), u && j(google.maps.event.addListener(e, "dragend", u)), f && N(google.maps.event.addListener(e, "dragstart", f)), p && F(google.maps.event.addListener(e, "mousedown", p)), m && L(google.maps.event.addListener(e, "mousemove", m)), h && z(google.maps.event.addListener(e, "mouseout", h)), g && V(google.maps.event.addListener(e, "mouseover", g)), _ && U(google.maps.event.addListener(e, "mouseup", _)), v && ee(google.maps.event.addListener(e, "rightclick", v)), y && ne(google.maps.event.addListener(e, "click", y)), b && ie(google.maps.event.addListener(e, "drag", b)), x && ae(google.maps.event.addListener(e, "center_changed", x)), S && se(google.maps.event.addListener(e, "radius_changed", S)), D(e), C && C(e), () => {
			O !== null && google.maps.event.removeListener(O), A !== null && google.maps.event.removeListener(A), M !== null && google.maps.event.removeListener(M), P !== null && google.maps.event.removeListener(P), I !== null && google.maps.event.removeListener(I), R !== null && google.maps.event.removeListener(R), B !== null && google.maps.event.removeListener(B), H !== null && google.maps.event.removeListener(H), W !== null && google.maps.event.removeListener(W), te !== null && google.maps.event.removeListener(te), G !== null && google.maps.event.removeListener(G), oe !== null && google.maps.event.removeListener(oe), w && w(e), e.setMap(null);
		};
	}, []), null;
}
o(hd), Y(class extends t {
	constructor() {
		super(...arguments), Y(this, "registeredEvents", []), Y(this, "state", { circle: null }), Y(this, "setCircleCallback", () => {
			this.state.circle !== null && this.props.onLoad && this.props.onLoad(this.state.circle);
		});
	}
	componentDidMount() {
		var e = new google.maps.Circle(dd(dd({}, this.props.options), {}, { map: this.context }));
		this.registeredEvents = Q({
			updaterMap: pd,
			eventMap: fd,
			prevProps: {},
			nextProps: this.props,
			instance: e
		}), this.setState(function() {
			return { circle: e };
		}, this.setCircleCallback);
	}
	componentDidUpdate(e) {
		this.state.circle !== null && (Z(this.registeredEvents), this.registeredEvents = Q({
			updaterMap: pd,
			eventMap: fd,
			prevProps: e,
			nextProps: this.props,
			instance: this.state.circle
		}));
	}
	componentWillUnmount() {
		if (this.state.circle !== null) {
			var e;
			this.props.onUnmount && this.props.onUnmount(this.state.circle), Z(this.registeredEvents), (e = this.state.circle) == null || e.setMap(null);
		}
	}
	render() {
		return null;
	}
}, "contextType", X);
function gd(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function _d(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? gd(Object(n), !0).forEach(function(t) {
			Y(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : gd(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var vd = {
	onClick: "click",
	onDblClick: "dblclick",
	onMouseDown: "mousedown",
	onMouseOut: "mouseout",
	onMouseOver: "mouseover",
	onMouseUp: "mouseup",
	onRightClick: "rightclick",
	onAddFeature: "addfeature",
	onRemoveFeature: "removefeature",
	onRemoveProperty: "removeproperty",
	onSetGeometry: "setgeometry",
	onSetProperty: "setproperty"
}, yd = {
	add(e, t) {
		e.add(t);
	},
	addgeojson(e, t, n) {
		e.addGeoJson(t, n);
	},
	contains(e, t) {
		e.contains(t);
	},
	foreach(e, t) {
		e.forEach(t);
	},
	loadgeojson(e, t, n, r) {
		e.loadGeoJson(t, n, r);
	},
	overridestyle(e, t, n) {
		e.overrideStyle(t, n);
	},
	remove(e, t) {
		e.remove(t);
	},
	revertstyle(e, t) {
		e.revertStyle(t);
	},
	controlposition(e, t) {
		e.setControlPosition(t);
	},
	controls(e, t) {
		e.setControls(t);
	},
	drawingmode(e, t) {
		e.setDrawingMode(t);
	},
	map(e, t) {
		e.setMap(t);
	},
	style(e, t) {
		e.setStyle(t);
	},
	togeojson(e, t) {
		e.toGeoJson(t);
	}
};
function bd(e) {
	var { options: t, onClick: n, onDblClick: r, onMouseDown: i, onMouseMove: a, onMouseOut: o, onMouseOver: l, onMouseUp: u, onRightClick: f, onAddFeature: p, onRemoveFeature: m, onRemoveProperty: h, onSetGeometry: g, onSetProperty: _, onLoad: v, onUnmount: y } = e, b = s(X), [x, S] = d(null), [C, w] = d(null), [T, E] = d(null), [D, O] = d(null), [k, A] = d(null), [j, M] = d(null), [N, P] = d(null), [F, I] = d(null), [L, R] = d(null), [z, B] = d(null), [V, H] = d(null), [U, W] = d(null), [ee, te] = d(null), [ne, re] = d(null);
	return c(() => {
		x !== null && x.setMap(b);
	}, [b]), c(() => {
		x && r && (C !== null && google.maps.event.removeListener(C), w(google.maps.event.addListener(x, "dblclick", r)));
	}, [r]), c(() => {
		x && i && (T !== null && google.maps.event.removeListener(T), E(google.maps.event.addListener(x, "mousedown", i)));
	}, [i]), c(() => {
		x && a && (D !== null && google.maps.event.removeListener(D), O(google.maps.event.addListener(x, "mousemove", a)));
	}, [a]), c(() => {
		x && o && (k !== null && google.maps.event.removeListener(k), A(google.maps.event.addListener(x, "mouseout", o)));
	}, [o]), c(() => {
		x && l && (j !== null && google.maps.event.removeListener(j), M(google.maps.event.addListener(x, "mouseover", l)));
	}, [l]), c(() => {
		x && u && (N !== null && google.maps.event.removeListener(N), P(google.maps.event.addListener(x, "mouseup", u)));
	}, [u]), c(() => {
		x && f && (F !== null && google.maps.event.removeListener(F), I(google.maps.event.addListener(x, "rightclick", f)));
	}, [f]), c(() => {
		x && n && (L !== null && google.maps.event.removeListener(L), R(google.maps.event.addListener(x, "click", n)));
	}, [n]), c(() => {
		x && p && (z !== null && google.maps.event.removeListener(z), B(google.maps.event.addListener(x, "addfeature", p)));
	}, [p]), c(() => {
		x && m && (V !== null && google.maps.event.removeListener(V), H(google.maps.event.addListener(x, "removefeature", m)));
	}, [m]), c(() => {
		x && h && (U !== null && google.maps.event.removeListener(U), W(google.maps.event.addListener(x, "removeproperty", h)));
	}, [h]), c(() => {
		x && g && (ee !== null && google.maps.event.removeListener(ee), te(google.maps.event.addListener(x, "setgeometry", g)));
	}, [g]), c(() => {
		x && _ && (ne !== null && google.maps.event.removeListener(ne), re(google.maps.event.addListener(x, "setproperty", _)));
	}, [_]), c(() => {
		if (b !== null) {
			var e = new google.maps.Data(_d(_d({}, t), {}, { map: b }));
			r && w(google.maps.event.addListener(e, "dblclick", r)), i && E(google.maps.event.addListener(e, "mousedown", i)), a && O(google.maps.event.addListener(e, "mousemove", a)), o && A(google.maps.event.addListener(e, "mouseout", o)), l && M(google.maps.event.addListener(e, "mouseover", l)), u && P(google.maps.event.addListener(e, "mouseup", u)), f && I(google.maps.event.addListener(e, "rightclick", f)), n && R(google.maps.event.addListener(e, "click", n)), p && B(google.maps.event.addListener(e, "addfeature", p)), m && H(google.maps.event.addListener(e, "removefeature", m)), h && W(google.maps.event.addListener(e, "removeproperty", h)), g && te(google.maps.event.addListener(e, "setgeometry", g)), _ && re(google.maps.event.addListener(e, "setproperty", _)), S(e), v && v(e);
		}
		return () => {
			x && (C !== null && google.maps.event.removeListener(C), T !== null && google.maps.event.removeListener(T), D !== null && google.maps.event.removeListener(D), k !== null && google.maps.event.removeListener(k), j !== null && google.maps.event.removeListener(j), N !== null && google.maps.event.removeListener(N), F !== null && google.maps.event.removeListener(F), L !== null && google.maps.event.removeListener(L), z !== null && google.maps.event.removeListener(z), V !== null && google.maps.event.removeListener(V), U !== null && google.maps.event.removeListener(U), ee !== null && google.maps.event.removeListener(ee), ne !== null && google.maps.event.removeListener(ne), y && y(x), x.setMap(null));
		};
	}, []), null;
}
o(bd), Y(class extends t {
	constructor() {
		super(...arguments), Y(this, "registeredEvents", []), Y(this, "state", { data: null }), Y(this, "setDataCallback", () => {
			this.state.data !== null && this.props.onLoad && this.props.onLoad(this.state.data);
		});
	}
	componentDidMount() {
		if (this.context !== null) {
			var e = new google.maps.Data(_d(_d({}, this.props.options), {}, { map: this.context }));
			this.registeredEvents = Q({
				updaterMap: yd,
				eventMap: vd,
				prevProps: {},
				nextProps: this.props,
				instance: e
			}), this.setState(() => ({ data: e }), this.setDataCallback);
		}
	}
	componentDidUpdate(e) {
		this.state.data !== null && (Z(this.registeredEvents), this.registeredEvents = Q({
			updaterMap: yd,
			eventMap: vd,
			prevProps: e,
			nextProps: this.props,
			instance: this.state.data
		}));
	}
	componentWillUnmount() {
		this.state.data !== null && (this.props.onUnmount && this.props.onUnmount(this.state.data), Z(this.registeredEvents), this.state.data && this.state.data.setMap(null));
	}
	render() {
		return null;
	}
}, "contextType", X);
function xd(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Sd(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? xd(Object(n), !0).forEach(function(t) {
			Y(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : xd(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var Cd = {
	onClick: "click",
	onDefaultViewportChanged: "defaultviewport_changed",
	onStatusChanged: "status_changed"
}, wd = {
	options(e, t) {
		e.setOptions(t);
	},
	url(e, t) {
		e.setUrl(t);
	},
	zIndex(e, t) {
		e.setZIndex(t);
	}
};
Y(class extends t {
	constructor() {
		super(...arguments), Y(this, "registeredEvents", []), Y(this, "state", { kmlLayer: null }), Y(this, "setKmlLayerCallback", () => {
			this.state.kmlLayer !== null && this.props.onLoad && this.props.onLoad(this.state.kmlLayer);
		});
	}
	componentDidMount() {
		var e = new google.maps.KmlLayer(Sd(Sd({}, this.props.options), {}, { map: this.context }));
		this.registeredEvents = Q({
			updaterMap: wd,
			eventMap: Cd,
			prevProps: {},
			nextProps: this.props,
			instance: e
		}), this.setState(function() {
			return { kmlLayer: e };
		}, this.setKmlLayerCallback);
	}
	componentDidUpdate(e) {
		this.state.kmlLayer !== null && (Z(this.registeredEvents), this.registeredEvents = Q({
			updaterMap: wd,
			eventMap: Cd,
			prevProps: e,
			nextProps: this.props,
			instance: this.state.kmlLayer
		}));
	}
	componentWillUnmount() {
		this.state.kmlLayer !== null && (this.props.onUnmount && this.props.onUnmount(this.state.kmlLayer), Z(this.registeredEvents), this.state.kmlLayer.setMap(null));
	}
	render() {
		return null;
	}
}, "contextType", X);
function Td(e, t) {
	return typeof t == "function" ? t(e.offsetWidth, e.offsetHeight) : {
		x: 0,
		y: 0
	};
}
function Ed(e, t) {
	return new t(e.lat, e.lng);
}
function Dd(e, t) {
	return new t(new google.maps.LatLng(e.ne.lat, e.ne.lng), new google.maps.LatLng(e.sw.lat, e.sw.lng));
}
function Od(e, t, n) {
	return e instanceof t ? e : n(e, t);
}
function kd(e, t, n) {
	return e instanceof t ? e : n(e, t);
}
function Ad(e, t, n) {
	var r = e && e.fromLatLngToDivPixel(n.getNorthEast()), i = e && e.fromLatLngToDivPixel(n.getSouthWest());
	return r && i ? {
		left: `${i.x + t.x}px`,
		top: `${r.y + t.y}px`,
		width: `${r.x - i.x - t.x}px`,
		height: `${i.y - r.y - t.y}px`
	} : {
		left: "-9999px",
		top: "-9999px"
	};
}
function jd(e, t, n) {
	var r = e && e.fromLatLngToDivPixel(n);
	if (r) {
		var { x: i, y: a } = r;
		return {
			left: `${i + t.x}px`,
			top: `${a + t.y}px`
		};
	}
	return {
		left: "-9999px",
		top: "-9999px"
	};
}
function Md(e, t, n, r) {
	return n === void 0 ? jd(e, t, Od(r, google.maps.LatLng, Ed)) : Ad(e, t, kd(n, google.maps.LatLngBounds, Dd));
}
function Nd(e, t) {
	return e.left === t.left && e.top === t.top && e.width === t.height && e.height === t.height;
}
function Pd(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Fd(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Pd(Object(n), !0).forEach(function(t) {
			Y(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Pd(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Id(e, t, n, r, i) {
	class a extends google.maps.OverlayView {
		constructor(e, t, n, r) {
			super(), this.container = e, this.pane = t, this.position = n, this.bounds = r;
		}
		onAdd() {
			(this.getPanes()?.[this.pane])?.appendChild(this.container);
		}
		draw() {
			var e = Md(this.getProjection(), Fd({}, this.container ? Td(this.container, i) : {
				x: 0,
				y: 0
			}), this.bounds, this.position);
			for (var [t, n] of Object.entries(e)) this.container.style[t] = n;
		}
		onRemove() {
			this.container.parentNode !== null && this.container.parentNode.removeChild(this.container);
		}
	}
	return new a(e, t, n, r);
}
function Ld(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Rd(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Ld(Object(n), !0).forEach(function(t) {
			Y(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ld(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function zd(e) {
	return e ? (e instanceof google.maps.LatLng ? e : new google.maps.LatLng(e.lat, e.lng)) + "" : "";
}
function Bd(e) {
	return e ? (e instanceof google.maps.LatLngBounds ? e : new google.maps.LatLngBounds(new google.maps.LatLng(e.south, e.east), new google.maps.LatLng(e.north, e.west))) + "" : "";
}
function Vd(e) {
	var { position: t, bounds: n, mapPaneName: r, zIndex: i, onLoad: a, onUnmount: o, getPixelPositionOffset: u, children: d } = e, f = s(X), p = l(() => {
		var e = document.createElement("div");
		return e.style.position = "absolute", e;
	}, []), m = l(() => Id(p, r, t, n, u), [
		p,
		r,
		t,
		n
	]);
	return c(() => (a?.(m), m?.setMap(f), () => {
		o?.(m), m?.setMap(null);
	}), [f, m]), c(() => {
		p.style.zIndex = `${i}`;
	}, [i, p]), h.createPortal(d, p);
}
o(Vd);
var Hd = class extends t {
	constructor(e) {
		super(e), Y(this, "state", {
			paneEl: null,
			containerStyle: { position: "absolute" }
		}), Y(this, "updatePane", () => {
			var e = this.props.mapPaneName, t = this.overlayView.getPanes();
			Pc(!!e, "OverlayView requires props.mapPaneName but got %s", e), t ? this.setState({ paneEl: t[e] }) : this.setState({ paneEl: null });
		}), Y(this, "onAdd", () => {
			var e, t;
			this.updatePane(), (e = (t = this.props).onLoad) == null || e.call(t, this.overlayView);
		}), Y(this, "onPositionElement", () => {
			var e = Md(this.overlayView.getProjection(), Rd({
				x: 0,
				y: 0
			}, this.containerRef.current ? Td(this.containerRef.current, this.props.getPixelPositionOffset) : {}), this.props.bounds, this.props.position);
			Nd(e, {
				left: this.state.containerStyle.left,
				top: this.state.containerStyle.top,
				width: this.state.containerStyle.width,
				height: this.state.containerStyle.height
			}) || this.setState({ containerStyle: {
				top: e.top ?? 0,
				left: e.left ?? 0,
				width: e.width ?? 0,
				height: e.height ?? 0,
				position: "absolute"
			} });
		}), Y(this, "draw", () => {
			this.onPositionElement();
		}), Y(this, "onRemove", () => {
			var e, t;
			this.setState(() => ({ paneEl: null })), (e = (t = this.props).onUnmount) == null || e.call(t, this.overlayView);
		}), this.containerRef = i();
		var t = new google.maps.OverlayView();
		t.onAdd = this.onAdd, t.draw = this.draw, t.onRemove = this.onRemove, this.overlayView = t;
	}
	componentDidMount() {
		this.overlayView.setMap(this.context);
	}
	componentDidUpdate(e) {
		var t = zd(e.position), n = zd(this.props.position), r = Bd(e.bounds), i = Bd(this.props.bounds);
		(t !== n || r !== i) && this.overlayView.draw(), e.mapPaneName !== this.props.mapPaneName && this.updatePane();
	}
	componentWillUnmount() {
		this.overlayView.setMap(null);
	}
	render() {
		var t = this.state.paneEl;
		return t ? h.createPortal(p("div", {
			ref: this.containerRef,
			style: this.state.containerStyle,
			children: e.only(this.props.children)
		}), t) : null;
	}
};
Y(Hd, "FLOAT_PANE", "floatPane"), Y(Hd, "MAP_PANE", "mapPane"), Y(Hd, "MARKER_LAYER", "markerLayer"), Y(Hd, "OVERLAY_LAYER", "overlayLayer"), Y(Hd, "OVERLAY_MOUSE_TARGET", "overlayMouseTarget"), Y(Hd, "contextType", X);
function Ud() {}
function Wd(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Gd(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Wd(Object(n), !0).forEach(function(t) {
			Y(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Wd(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var Kd = {
	onDblClick: "dblclick",
	onClick: "click"
}, qd = { opacity(e, t) {
	e.setOpacity(t);
} };
function Jd(e) {
	var { url: t, bounds: n, options: r, visible: i } = e, a = s(X), o = new google.maps.LatLngBounds(new google.maps.LatLng(n.south, n.west), new google.maps.LatLng(n.north, n.east)), u = l(() => new google.maps.GroundOverlay(t, o, r), []);
	return c(() => {
		u !== null && u.setMap(a);
	}, [a]), c(() => {
		t !== void 0 && u !== null && (u.set("url", t), u.setMap(a));
	}, [u, t]), c(() => {
		i !== void 0 && u !== null && u.setOpacity(+!!i);
	}, [u, i]), c(() => {
		var e = new google.maps.LatLngBounds(new google.maps.LatLng(n.south, n.west), new google.maps.LatLng(n.north, n.east));
		n !== void 0 && u !== null && (u.set("bounds", e), u.setMap(a));
	}, [u, n]), null;
}
o(Jd);
var Yd = class extends t {
	constructor() {
		super(...arguments), Y(this, "registeredEvents", []), Y(this, "state", { groundOverlay: null }), Y(this, "setGroundOverlayCallback", () => {
			this.state.groundOverlay !== null && this.props.onLoad && this.props.onLoad(this.state.groundOverlay);
		});
	}
	componentDidMount() {
		Pc(!!this.props.url || !!this.props.bounds, "For GroundOverlay, url and bounds are passed in to constructor and are immutable after instantiated. This is the behavior of Google Maps JavaScript API v3 ( See https://developers.google.com/maps/documentation/javascript/reference#GroundOverlay) Hence, use the corresponding two props provided by `react-google-maps-api`, url and bounds. In some cases, you'll need the GroundOverlay component to reflect the changes of url and bounds. You can leverage the React's key property to remount the component. Typically, just `key={url}` would serve your need. See https://github.com/tomchentw/react-google-maps/issues/655");
		var e = new google.maps.GroundOverlay(this.props.url, this.props.bounds, Gd(Gd({}, this.props.options), {}, { map: this.context }));
		this.registeredEvents = Q({
			updaterMap: qd,
			eventMap: Kd,
			prevProps: {},
			nextProps: this.props,
			instance: e
		}), this.setState(function() {
			return { groundOverlay: e };
		}, this.setGroundOverlayCallback);
	}
	componentDidUpdate(e) {
		this.state.groundOverlay !== null && (Z(this.registeredEvents), this.registeredEvents = Q({
			updaterMap: qd,
			eventMap: Kd,
			prevProps: e,
			nextProps: this.props,
			instance: this.state.groundOverlay
		}));
	}
	componentWillUnmount() {
		this.state.groundOverlay && (this.props.onUnmount && this.props.onUnmount(this.state.groundOverlay), this.state.groundOverlay.setMap(null));
	}
	render() {
		return null;
	}
};
Y(Yd, "defaultProps", { onLoad: Ud }), Y(Yd, "contextType", X);
function Xd(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Zd(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Xd(Object(n), !0).forEach(function(t) {
			Y(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Xd(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var Qd = {}, $d = {
	data(e, t) {
		e.setData(t);
	},
	map(e, t) {
		e.setMap(t);
	},
	options(e, t) {
		e.setOptions(t);
	}
};
function ef(e) {
	var { data: t, onLoad: n, onUnmount: r, options: i } = e, a = s(X), [o, l] = d(null);
	return c(() => {
		google.maps.visualization || Pc(!!google.maps.visualization, "Did you include prop libraries={[\"visualization\"]} in useJsApiScript? %s", google.maps.visualization);
	}, []), c(() => {
		Pc(!!t, "data property is required in HeatmapLayer %s", t);
	}, [t]), c(() => {
		o !== null && o.setMap(a);
	}, [a]), c(() => {
		i && o !== null && o.setOptions(i);
	}, [o, i]), c(() => {
		var e = new google.maps.visualization.HeatmapLayer(Zd(Zd({}, i), {}, {
			data: t,
			map: a
		}));
		return l(e), n && n(e), () => {
			o !== null && (r && r(o), o.setMap(null));
		};
	}, []), null;
}
o(ef), Y(class extends t {
	constructor() {
		super(...arguments), Y(this, "registeredEvents", []), Y(this, "state", { heatmapLayer: null }), Y(this, "setHeatmapLayerCallback", () => {
			this.state.heatmapLayer !== null && this.props.onLoad && this.props.onLoad(this.state.heatmapLayer);
		});
	}
	componentDidMount() {
		Pc(!!google.maps.visualization, "Did you include prop libraries={[\"visualization\"]} to <LoadScript />? %s", google.maps.visualization), Pc(!!this.props.data, "data property is required in HeatmapLayer %s", this.props.data);
		var e = new google.maps.visualization.HeatmapLayer(Zd(Zd({}, this.props.options), {}, {
			data: this.props.data,
			map: this.context
		}));
		this.registeredEvents = Q({
			updaterMap: $d,
			eventMap: Qd,
			prevProps: {},
			nextProps: this.props,
			instance: e
		}), this.setState(function() {
			return { heatmapLayer: e };
		}, this.setHeatmapLayerCallback);
	}
	componentDidUpdate(e) {
		Z(this.registeredEvents), this.registeredEvents = Q({
			updaterMap: $d,
			eventMap: Qd,
			prevProps: e,
			nextProps: this.props,
			instance: this.state.heatmapLayer
		});
	}
	componentWillUnmount() {
		this.state.heatmapLayer !== null && (this.props.onUnmount && this.props.onUnmount(this.state.heatmapLayer), Z(this.registeredEvents), this.state.heatmapLayer.setMap(null));
	}
	render() {
		return null;
	}
}, "contextType", X);
var tf = {
	onCloseClick: "closeclick",
	onPanoChanged: "pano_changed",
	onPositionChanged: "position_changed",
	onPovChanged: "pov_changed",
	onResize: "resize",
	onStatusChanged: "status_changed",
	onVisibleChanged: "visible_changed",
	onZoomChanged: "zoom_changed"
}, nf = {
	register(e, t, n) {
		e.registerPanoProvider(t, n);
	},
	links(e, t) {
		e.setLinks(t);
	},
	motionTracking(e, t) {
		e.setMotionTracking(t);
	},
	options(e, t) {
		e.setOptions(t);
	},
	pano(e, t) {
		e.setPano(t);
	},
	position(e, t) {
		e.setPosition(t);
	},
	pov(e, t) {
		e.setPov(t);
	},
	visible(e, t) {
		e.setVisible(t);
	},
	zoom(e, t) {
		e.setZoom(t);
	}
};
Y(class extends t {
	constructor() {
		super(...arguments), Y(this, "registeredEvents", []), Y(this, "state", { streetViewPanorama: null }), Y(this, "setStreetViewPanoramaCallback", () => {
			this.state.streetViewPanorama !== null && this.props.onLoad && this.props.onLoad(this.state.streetViewPanorama);
		});
	}
	componentDidMount() {
		var e = this.context?.getStreetView() ?? null;
		this.registeredEvents = Q({
			updaterMap: nf,
			eventMap: tf,
			prevProps: {},
			nextProps: this.props,
			instance: e
		}), this.setState(() => ({ streetViewPanorama: e }), this.setStreetViewPanoramaCallback);
	}
	componentDidUpdate(e) {
		this.state.streetViewPanorama !== null && (Z(this.registeredEvents), this.registeredEvents = Q({
			updaterMap: nf,
			eventMap: tf,
			prevProps: e,
			nextProps: this.props,
			instance: this.state.streetViewPanorama
		}));
	}
	componentWillUnmount() {
		this.state.streetViewPanorama !== null && (this.props.onUnmount && this.props.onUnmount(this.state.streetViewPanorama), Z(this.registeredEvents), this.state.streetViewPanorama.setVisible(!1));
	}
	render() {
		return null;
	}
}, "contextType", X), Y(class extends t {
	constructor() {
		super(...arguments), Y(this, "state", { streetViewService: null }), Y(this, "setStreetViewServiceCallback", () => {
			this.state.streetViewService !== null && this.props.onLoad && this.props.onLoad(this.state.streetViewService);
		});
	}
	componentDidMount() {
		var e = new google.maps.StreetViewService();
		this.setState(function() {
			return { streetViewService: e };
		}, this.setStreetViewServiceCallback);
	}
	componentWillUnmount() {
		this.state.streetViewService !== null && this.props.onUnmount && this.props.onUnmount(this.state.streetViewService);
	}
	render() {
		return null;
	}
}, "contextType", X);
var rf = { onDirectionsChanged: "directions_changed" }, af = {
	directions(e, t) {
		e.setDirections(t);
	},
	map(e, t) {
		e.setMap(t);
	},
	options(e, t) {
		e.setOptions(t);
	},
	panel(e, t) {
		e.setPanel(t);
	},
	routeIndex(e, t) {
		e.setRouteIndex(t);
	}
};
Y(class extends t {
	constructor() {
		super(...arguments), Y(this, "registeredEvents", []), Y(this, "state", { directionsRenderer: null }), Y(this, "setDirectionsRendererCallback", () => {
			this.state.directionsRenderer !== null && (this.state.directionsRenderer.setMap(this.context), this.props.onLoad && this.props.onLoad(this.state.directionsRenderer));
		});
	}
	componentDidMount() {
		var e = new google.maps.DirectionsRenderer(this.props.options);
		this.registeredEvents = Q({
			updaterMap: af,
			eventMap: rf,
			prevProps: {},
			nextProps: this.props,
			instance: e
		}), this.setState(function() {
			return { directionsRenderer: e };
		}, this.setDirectionsRendererCallback);
	}
	componentDidUpdate(e) {
		this.state.directionsRenderer !== null && (Z(this.registeredEvents), this.registeredEvents = Q({
			updaterMap: af,
			eventMap: rf,
			prevProps: e,
			nextProps: this.props,
			instance: this.state.directionsRenderer
		}));
	}
	componentWillUnmount() {
		this.state.directionsRenderer !== null && (this.props.onUnmount && this.props.onUnmount(this.state.directionsRenderer), Z(this.registeredEvents), this.state.directionsRenderer && this.state.directionsRenderer.setMap(null));
	}
	render() {
		return null;
	}
}, "contextType", X);
var of = { onPlacesChanged: "places_changed" }, sf = { bounds(e, t) {
	e.setBounds(t);
} };
Y(class extends t {
	constructor() {
		super(...arguments), Y(this, "registeredEvents", []), Y(this, "containerElement", i()), Y(this, "state", { searchBox: null }), Y(this, "setSearchBoxCallback", () => {
			this.state.searchBox !== null && this.props.onLoad && this.props.onLoad(this.state.searchBox);
		});
	}
	componentDidMount() {
		if (Pc(!!google.maps.places, "You need to provide libraries={[\"places\"]} prop to <LoadScript /> component %s", google.maps.places), this.containerElement !== null && this.containerElement.current !== null) {
			var e = this.containerElement.current.querySelector("input");
			if (e !== null) {
				var t = new google.maps.places.SearchBox(e, this.props.options);
				this.registeredEvents = Q({
					updaterMap: sf,
					eventMap: of,
					prevProps: {},
					nextProps: this.props,
					instance: t
				}), this.setState(function() {
					return { searchBox: t };
				}, this.setSearchBoxCallback);
			}
		}
	}
	componentDidUpdate(e) {
		this.state.searchBox !== null && (Z(this.registeredEvents), this.registeredEvents = Q({
			updaterMap: sf,
			eventMap: of,
			prevProps: e,
			nextProps: this.props,
			instance: this.state.searchBox
		}));
	}
	componentWillUnmount() {
		this.state.searchBox !== null && (this.props.onUnmount && this.props.onUnmount(this.state.searchBox), Z(this.registeredEvents));
	}
	render() {
		return p("div", {
			ref: this.containerElement,
			children: e.only(this.props.children)
		});
	}
}, "contextType", X);
var cf = { onPlaceChanged: "place_changed" }, lf = {
	bounds(e, t) {
		e.setBounds(t);
	},
	restrictions(e, t) {
		e.setComponentRestrictions(t);
	},
	fields(e, t) {
		e.setFields(t);
	},
	options(e, t) {
		e.setOptions(t);
	},
	types(e, t) {
		e.setTypes(t);
	}
}, uf = class extends t {
	constructor() {
		super(...arguments), Y(this, "registeredEvents", []), Y(this, "containerElement", i()), Y(this, "state", { autocomplete: null }), Y(this, "setAutocompleteCallback", () => {
			this.state.autocomplete !== null && this.props.onLoad && this.props.onLoad(this.state.autocomplete);
		});
	}
	componentDidMount() {
		Pc(!!google.maps.places, "You need to provide libraries={[\"places\"]} prop to <LoadScript /> component %s", google.maps.places);
		var e = this.containerElement.current?.querySelector("input");
		if (e) {
			var t = new google.maps.places.Autocomplete(e, this.props.options);
			this.registeredEvents = Q({
				updaterMap: lf,
				eventMap: cf,
				prevProps: {},
				nextProps: this.props,
				instance: t
			}), this.setState(() => ({ autocomplete: t }), this.setAutocompleteCallback);
		}
	}
	componentDidUpdate(e) {
		Z(this.registeredEvents), this.registeredEvents = Q({
			updaterMap: lf,
			eventMap: cf,
			prevProps: e,
			nextProps: this.props,
			instance: this.state.autocomplete
		});
	}
	componentWillUnmount() {
		this.state.autocomplete !== null && Z(this.registeredEvents);
	}
	render() {
		return p("div", {
			ref: this.containerElement,
			className: this.props.className,
			children: e.only(this.props.children)
		});
	}
};
Y(uf, "defaultProps", { className: "" }), Y(uf, "contextType", X);
// src/components/SellerListing/Map/MapLoader.tsx
function df({ children: e, ...t }) {
	let [n] = d(() => typeof window.google?.maps?.Map == "function");
	return /* @__PURE__ */ p(f, { children: n ? e : /* @__PURE__ */ p(tl, {
		...t,
		children: e
	}) });
}
// src/domain/sellerSearch.service.ts
var ff = 1 / .621371;
function pf(e) {
	return [e.category, ...e.categories ?? []];
}
function mf(e) {
	return e.some((e) => e.categories?.length) ? [...new Set(e.flatMap(pf))].sort((e, t) => e.localeCompare(t)) : [];
}
var hf = class {
	dataset;
	mapSearch;
	constructor(e, t) {
		this.dataset = e, this.mapSearch = t;
	}
	async search(e, t, n, r = "") {
		let i = r ? this.dataset.sellers.filter((e) => pf(e).includes(r)) : this.dataset.sellers;
		if (!e.trim()) return {
			sellers: i.map((e) => ({
				...e,
				distance: null
			})),
			center: this.dataset.defaultCenter
		};
		let a = await this.mapSearch.geocodePostcode(e, n);
		if (!a) return null;
		let o = (n.toLowerCase() === "gb" ? "mi" : "km") == "mi" ? t * ff : t;
		return {
			sellers: i.map((e) => ({
				...e,
				distance: this.mapSearch.calculateDistanceKm(a.lat, a.lng, e.lat, e.lng)
			})).filter((e) => e.distance <= o).sort((e, t) => e.distance - t.distance),
			center: a
		};
	}
};
function gf(e) {
	let t = e.toLowerCase() === "gb", n = t ? "mi" : "km";
	return (t ? cc : sc).map((e) => ({
		value: e,
		label: `${e} ${n}`
	}));
}
function _f(e) {
	return e.toLowerCase() === "gb" ? "miles" : "km";
}
// src/components/SellerListing/Map/mapThemes.ts
var vf = "#F7F4EE", yf = "#233F78", bf = "#8B304A", xf = "#FF782D", Sf = "#9C554E", Cf = {
	backgroundColor: vf,
	mapTypeControl: !1,
	streetViewControl: !1,
	styles: [
		{
			elementType: "geometry",
			stylers: [{ color: vf }]
		},
		{
			elementType: "labels.text.fill",
			stylers: [{ color: "#525B69" }]
		},
		{
			elementType: "labels.text.stroke",
			stylers: [{ color: vf }]
		},
		{
			featureType: "landscape.natural",
			elementType: "geometry",
			stylers: [{ color: "#E5EADD" }]
		},
		{
			featureType: "road",
			elementType: "geometry.fill",
			stylers: [{ color: "#FFFFFF" }]
		},
		{
			featureType: "road.highway",
			elementType: "geometry",
			stylers: [{ color: "#D9CFBD" }]
		},
		{
			featureType: "administrative",
			elementType: "geometry.stroke",
			stylers: [{ color: "#BCC1BA" }]
		},
		{
			featureType: "administrative.locality",
			elementType: "labels.text.fill",
			stylers: [{ color: yf }]
		},
		{
			featureType: "water",
			elementType: "geometry",
			stylers: [{ color: "#C9DDE5" }]
		},
		{
			featureType: "water",
			elementType: "labels.text.fill",
			stylers: [{ color: "#536E80" }]
		},
		{
			featureType: "poi",
			stylers: [{ visibility: "off" }]
		},
		{
			featureType: "transit",
			stylers: [{ visibility: "off" }]
		}
	]
}, wf = {
	artist: {
		options: Cf,
		markerOptions: Ef(Sf),
		appearance: "muted"
	},
	cafe: {
		options: Cf,
		markerOptions: Ef(bf),
		appearance: "muted"
	},
	tradesman: {
		options: Cf,
		markerOptions: Ef(xf),
		appearance: "muted"
	}
};
function Tf(e) {
	return e ? wf[e] : void 0;
}
function Ef(e) {
	let t = `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="28" viewBox="0 0 28 36">
    <path d="M14 34C11 30 1 21 1 14a13 13 0 1 1 26 0c0 7-10 16-13 20Z" fill="${e}" stroke="white" stroke-width="2"/>
    <circle cx="14" cy="14" r="5" fill="${vf}"/>
</svg>`;
	return { icon: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(t)}` };
}
// src/components/SellerListing/Map/SellerInfo.tsx
function Df({ seller: e, unitLabel: t, onClose: n }) {
	return /* @__PURE__ */ p(qu, {
		position: {
			lat: e.lat,
			lng: e.lng
		},
		onCloseClick: n,
		children: /* @__PURE__ */ m("div", {
			className: "sellerInfoWindow",
			children: [
				/* @__PURE__ */ p("h4", { children: e.name }),
				/* @__PURE__ */ p("p", { children: e.category }),
				/* @__PURE__ */ p("p", { children: e.description }),
				typeof e.rating == "number" && /* @__PURE__ */ m("p", { children: ["⭐ ", e.rating.toFixed(1)] }),
				typeof e.distance == "number" && /* @__PURE__ */ m("p", { children: [
					e.distance.toFixed(1),
					" ",
					t,
					" away"
				] }),
				e.website && /* @__PURE__ */ p("p", { children: /* @__PURE__ */ p("a", {
					href: e.website,
					target: "_blank",
					rel: "noopener noreferrer",
					children: "Visit website"
				}) })
			]
		})
	});
}
// src/components/SellerListing/Map/SellerMarkers.tsx
function Of({ sellers: e, config: t }) {
	let [n, r] = d(null), i = e.find((e) => e.id === n), a = Tf(t.data.mapTheme)?.markerOptions;
	return /* @__PURE__ */ m(f, { children: [e.map((e, t) => /* @__PURE__ */ p(Ol, {
		options: {
			...a,
			optimized: !1,
			title: e.name.trim() || `Seller ${t + 1}`
		},
		position: {
			lat: e.lat,
			lng: e.lng
		},
		onClick: () => r(e.id)
	}, e.id)), i && /* @__PURE__ */ p(Df, {
		seller: i,
		unitLabel: _f(t.data.country),
		onClose: () => r(null)
	})] });
}
// src/state/Translation/useTranslationState.ts
function kf() {
	let e = s(Sc);
	if (!e) throw Error("useTranslationState must be used within TranslationStateProvider");
	return e;
}
// src/components/SellerListing/Map.tsx
function Af({ sellers: e, currentCenter: t, config: n }) {
	let [r, i] = d(!1), a = n.integrations.googleMaps?.apiKey, { t: o } = kf(), s = Tf(n.data.mapTheme);
	if (a === void 0) return null;
	let c = r ? /* @__PURE__ */ p("p", {
		role: "alert",
		children: o("Map unavailable")
	}) : /* @__PURE__ */ p(Ec, { t: o });
	return /* @__PURE__ */ p(df, {
		googleMapsApiKey: a,
		loadingElement: c,
		onError: () => i(!0),
		children: /* @__PURE__ */ m("section", {
			className: "sellerMap",
			"data-theme": s?.appearance,
			children: [/* @__PURE__ */ p("output", {
				className: "sellerMap__title",
				children: e.length === 1 ? o("%1 seller found", e.length) : o("%1 sellers found", e.length)
			}), /* @__PURE__ */ p(Wc, {
				...s && { options: s.options },
				mapContainerStyle: {
					width: "100%",
					height: "400px"
				},
				center: t,
				zoom: n.data.zoom,
				children: /* @__PURE__ */ p(Of, {
					sellers: e,
					config: n
				})
			}, e.length)]
		})
	});
}
// src/components/SellerListing/SellerSearch.tsx
function jf({ onSearch: e, config: t }) {
	let n = l(() => mf(t.data.sellers), [t.data.sellers]), [r, i] = d(""), [a, o] = d(""), [s, c] = d(sc[0]), [u, f] = d(!1), [h, g] = d(null), { t: _ } = kf();
	async function v(t) {
		if (t.preventDefault(), !(u || !n.length && !a.trim())) {
			f(!0), g(null);
			try {
				await e(a.trim(), s, r) || g(_("Postcode not found"));
			} catch {
				g(_("Postcode search is unavailable. Please try again later."));
			} finally {
				f(!1);
			}
		}
	}
	return /* @__PURE__ */ m("form", {
		className: "sellerSearchForm",
		onSubmit: v,
		children: [
			/* @__PURE__ */ p("input", {
				placeholder: _(n.length ? "Postcode (optional)" : "Enter postcode"),
				value: a,
				onChange: (e) => o(e.target.value),
				"aria-label": _("Postcode"),
				required: !n.length,
				className: "sellerSearchForm__input"
			}),
			/* @__PURE__ */ p("select", {
				"aria-label": _("Search radius"),
				disabled: n.length > 0 && !a.trim(),
				value: s,
				onChange: (e) => c(Number(e.target.value)),
				className: "sellerSearchForm__select",
				children: gf(t.data.country).map((e) => /* @__PURE__ */ p("option", {
					value: e.value,
					children: e.label
				}, e.value))
			}),
			n.length > 0 && /* @__PURE__ */ m("select", {
				className: "sellerSearchForm__select",
				"aria-label": _("Business speciality"),
				value: r,
				onChange: (e) => i(e.target.value),
				children: [/* @__PURE__ */ p("option", {
					value: "",
					children: _("All specialities")
				}), n.map((e) => /* @__PURE__ */ p("option", {
					value: e,
					children: e
				}, e))]
			}),
			/* @__PURE__ */ p("button", {
				type: "submit",
				className: "sellerSearchForm__button",
				disabled: u,
				children: _("Search")
			}),
			h && /* @__PURE__ */ p("span", {
				role: "alert",
				children: h
			})
		]
	});
}
// src/components/SellerListing/SellerResultsCards.tsx
function Mf({ sellers: e, config: t }) {
	let { t: n } = kf();
	return e.length === 0 ? /* @__PURE__ */ p("p", {
		className: "sellerResults__empty",
		children: n("No sellers found within the selected distance.")
	}) : /* @__PURE__ */ p("div", {
		className: "sellerResults",
		children: e.map((e) => /* @__PURE__ */ m("div", {
			className: "sellerCard",
			"data-seller-card": !0,
			children: [/* @__PURE__ */ m("div", {
				className: "sellerCard__header",
				children: [/* @__PURE__ */ p("h4", {
					className: "sellerCard__title",
					children: e.name
				}), /* @__PURE__ */ p("p", {
					className: "sellerCard__category",
					children: e.category
				})]
			}), /* @__PURE__ */ m("div", {
				className: "sellerCard__body",
				children: [
					/* @__PURE__ */ p("p", {
						className: "sellerCard__description",
						children: e.description
					}),
					typeof e.rating == "number" && /* @__PURE__ */ m("p", {
						className: "sellerCard__rating",
						children: [
							"Rating: ",
							e.rating.toFixed(1),
							" ★"
						]
					}),
					e.website && /* @__PURE__ */ p("p", {
						className: "sellerCard__website",
						children: /* @__PURE__ */ p("a", {
							href: e.website,
							target: "_blank",
							rel: "noopener noreferrer",
							children: "Visit website"
						})
					}),
					typeof e.distance == "number" && Number.isFinite(e.distance) && /* @__PURE__ */ m("p", {
						className: "sellerCard__distance",
						children: [
							"Distance: ",
							e.distance.toFixed(1),
							" ",
							_f(t.data.country)
						]
					})
				]
			})]
		}, e.id))
	});
}
// src/components/SellerListing/specialityIcon.ts
var Nf = /* @__PURE__ */ new Map();
function Pf(e, t) {
	for (let n of e) Nf.set(n.toLowerCase(), t);
}
Pf(["Plumbers", "Bathrooms"], "M2 12h20M4 12V6a3 3 0 0 1 6 0M3 12l2 7h14l2-7M6 19v2m12-2v2"), Pf(["Kitchens"], "M3 9h18M5 9v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M7 6h10m-7 0V4h4v2"), Pf(["Boilers", "Central heating"], "M12 2c1 6-7 8-7 13a7 7 0 0 0 14 0c0-3-1-5-3-7l-1 4c0-5-1-8-3-10Zm0 20q-6-2 0-9 6 7 0 9Z"), Pf([
	"Electricians",
	"Rewiring",
	"Electrical fault finding"
], "M14 2 4 14h7l-1 8 10-12h-7Z"), Pf(["Solar panels"], "M12 2v2m-7 0 2 2m12-2-2 2M8 10a4 4 0 0 1 8 0M5 11h14l3 10H2ZM10 11 9 21m5-10 1 10M4 16h16"), Pf(["Battery storage"], "M2 6h18v12H2ZM22 10v4M5 12h4m-2-2v4m6-2h4"), Pf(["Sockets"], "M8 3v5m8-5v5M5 8h14v3a7 7 0 0 1-14 0ZM12 18v4"), Pf(["Lighting"], "M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 21h4"), Pf([
	"Carpenters",
	"Carpentry",
	"Woodwork"
], "m3 20 10-11 3 3L6 23ZM8 5l3-3 5 1 6 6-4 4Z"), Pf([
	"Roofers",
	"Pitched roofs",
	"Outbuildings",
	"Leadwork"
], "M2 12 12 3l10 9M5 10v11h14V10M10 21v-7h4v7"), Pf([
	"Slating",
	"Tiling",
	"Patios",
	"Paving"
], "M3 3h18v18H3ZM3 9h18M3 15h18M12 3v6m0 6v6M7 9v6m10-6v6"), Pf([
	"Decorators",
	"Painting",
	"Spray finishes"
], "M3 3h15v6H3ZM18 6h3v7h-9v3m-2 0h4v6h-4Z"), Pf(["Landscapers", "Garden design"], "M20 3C14 6 4 3 4 14a6 6 0 0 0 6 6C21 20 19 9 20 3ZM3 21l12-12"), Pf(["Fencing", "Decking"], "M4 21V6l2-3 2 3v15Zm12 0V6l2-3 2 3v15ZM8 9h8m-8 7h8"), Pf(["Dustless sanding"], "M3 14h18v6H3ZM6 14V9h12v5M9 9V5h6v4");
function Ff(e) {
	return Nf.get(e.toLowerCase()) ?? "M3 3h9l10 10-9 9L3 12ZM8 8h.1";
}
// src/components/SellerListing/SpecialityButtons.tsx
function If({ sellers: e, selected: t, onSelect: n }) {
	let { t: r } = kf(), i = mf(e);
	return i.length > 0 && /* @__PURE__ */ p("section", {
		className: "sellerSpecialities",
		"aria-label": r("Filter results by speciality"),
		children: i.map((e) => /* @__PURE__ */ m("button", {
			type: "button",
			"aria-pressed": e === t,
			onClick: () => n(e === t ? "" : e),
			children: [/* @__PURE__ */ p("svg", {
				viewBox: "0 0 24 24",
				width: "18",
				height: "18",
				"aria-hidden": "true",
				children: /* @__PURE__ */ p("path", { d: Ff(e) })
			}), e]
		}, e))
	});
}
// src/Model/SellerResultsPublisher.ts
var Lf = class {
	latest = null;
	publish(e) {
		this.latest = e, this.dispatchLatest();
	}
	listenForRequests() {
		let e = () => this.dispatchLatest();
		return window.addEventListener("reactedge:request-seller-results", e), () => window.removeEventListener("reactedge:request-seller-results", e);
	}
	dispatchLatest() {
		this.latest !== null && window.dispatchEvent(new CustomEvent("reactedge:seller-results", { detail: { sellers: this.latest } }));
	}
}, Rf = class {
	async geocodePostcode(e, t) {
		let n = new google.maps.Geocoder(), r = t.toLowerCase() === "gb" ? e.toUpperCase().replace(/\s/g, "").replace(/^([A-Z]{1,2}\d[A-Z\d]?)(\d[A-Z]{2})$/, "$1 $2") : e.trim();
		return new Promise((e, i) => {
			n.geocode({
				address: r,
				componentRestrictions: { country: t }
			}, (t, n) => {
				if (n === "ZERO_RESULTS") {
					e(null);
					return;
				}
				let r = t?.[0]?.geometry.location;
				n !== "OK" || !r ? i(/* @__PURE__ */ Error(`Postcode lookup failed (${n})`)) : e({
					lat: r.lat(),
					lng: r.lng()
				});
			});
		});
	}
	calculateDistanceKm(e, t, n, r) {
		let i = (n - e) * Math.PI / 180, a = (r - t) * Math.PI / 180, o = Math.sin(i / 2) ** 2 + Math.cos(e * Math.PI / 180) * Math.cos(n * Math.PI / 180) * Math.sin(a / 2) ** 2;
		return 12742 * Math.atan2(Math.sqrt(o), Math.sqrt(1 - o));
	}
};
// src/hooks/useSellerSearch.ts
function zf(e) {
	let t = l(() => new Rf(), []), [n, r] = d(e.data.sellers), [i] = d(() => new Lf());
	c(() => i.listenForRequests(), [i]);
	let [a, o] = d(""), s = l(() => a ? n.filter((e) => pf(e).includes(a)) : n, [n, a]), [u, f] = d(e.data.defaultCenter), p = l(() => new hf(e.data, t), [t, e.data]);
	return {
		listedSellers: s,
		selected: a,
		setSelected: o,
		currentCenter: u,
		handleSearch: async (t, n, a) => {
			let s = await p.search(t, n, e.data.country, a);
			return s ? (o(""), r(s.sellers), f(s.center), i.publish(s.sellers), !0) : !1;
		}
	};
}
// src/components/WidgetSellerFinder.tsx
function Bf({ config: e }) {
	let { listedSellers: t, selected: n, setSelected: r, currentCenter: i, handleSearch: a } = zf(e), { showListing: o, collapsedListingLabel: s } = e.data, c = /* @__PURE__ */ p(Mf, {
		sellers: t,
		config: e
	});
	return /* @__PURE__ */ m(f, { children: [
		/* @__PURE__ */ p(jf, {
			onSearch: a,
			config: e
		}),
		/* @__PURE__ */ p(Af, {
			sellers: t,
			currentCenter: i,
			config: e
		}),
		o !== !1 && (s ? /* @__PURE__ */ m("details", {
			className: "sellerListing",
			children: [
				/* @__PURE__ */ m("summary", { children: [
					s,
					" (",
					t.length,
					")"
				] }),
				/* @__PURE__ */ p(If, {
					sellers: t,
					selected: n,
					onSelect: r
				}),
				c
			]
		}) : c)
	] });
}
// src/bootstrap/WidgetWrapper.tsx
function Vf({ contract: e, runtime: t }) {
	let n = mc(e, t, xc());
	return /* @__PURE__ */ p(Tc, {
		translations: n.translations,
		children: /* @__PURE__ */ p(Bf, { config: n })
	});
}
// src/bootstrap/widget-root.tsx
function Hf({ contract: e, runtime: t, hostElement: n }) {
	return /* @__PURE__ */ p("div", {
		className: `reactedge-${pc}`,
		children: /* @__PURE__ */ p(bc, {
			...n ? { hostElement: n } : {},
			children: /* @__PURE__ */ p(Vf, {
				contract: e,
				runtime: t
			})
		})
	});
}
// ../../packages/widget-build/shared-resources/framework/host.ts
var Uf = class {
	styles;
	constructor(e) {
		this.styles = e;
	}
	getMountedHost(e) {
		let t = e.shadowRoot ?? e.attachShadow({ mode: "open" });
		if (Array.isArray(this.styles)) for (let e of this.styles) this.injectStyle(t, e);
		return t;
	}
	injectStyle(e, t) {
		let n = document.createElement("style");
		n.textContent = t, e.appendChild(n);
	}
}, Wf = [
	":host,:root{--widget-font-family:system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;--widget-space-xs:4px;--widget-space-sm:8px;--widget-space-md:16px;--widget-space-lg:24px;--widget-color-text:#222;--widget-color-muted:#555;--widget-color-border:#ddd;--widget-color-bg:#fff;--widget-color-accent:#0793d1;--widget-shadow-sm:0 1px 3px #00000014;--widget-shadow-md:0 2px 6px #0000001f;--widget-radius-sm:4px;--widget-radius-md:8px}",
	".sellerMap{width:100%;position:relative}.sellerMap__title{background:var(--widget-color-bg);color:var(--widget-color-text);box-shadow:var(--widget-shadow-card);z-index:5;pointer-events:none;border-radius:2px;padding:6px 12px;font-size:13px;font-weight:600;position:absolute;top:100px;left:12px}.sellerMap[data-theme=muted]{border:1px solid #dce1e8;border-radius:12px;overflow:hidden}.sellerMap[data-theme=muted] .sellerMap__title{font-family:var(--widget-font-family);color:#233f78;background:#f7f4ee;border-radius:20px;padding:8px 14px;top:12px;box-shadow:0 2px 6px #233f7826}",
	".sellerFinderLoading{background:var(--background,#f7f4ee);min-height:400px;color:var(--primary,#233f78);border-radius:12px;flex-direction:column;justify-content:center;align-items:center;gap:14px;font:600 1rem/1.5 system-ui,sans-serif;display:flex}@media (prefers-reduced-motion:no-preference){.sellerFinderLoading svg path:first-of-type{transform-origin:50%;animation:1s linear infinite sellerFinderSpin}}@keyframes sellerFinderSpin{to{transform:rotate(360deg)}}",
	".sellerListing{margin-top:var(--widget-space-md)}.sellerListing>summary{cursor:pointer;padding:var(--widget-space-md);border:1px solid var(--widget-color-border);border-radius:var(--widget-radius-md);font-weight:600}",
	".sellerSpecialities{gap:var(--widget-space-sm);margin-block:var(--widget-space-md);flex-wrap:wrap;display:flex}.sellerSpecialities button{align-items:center;gap:var(--widget-space-sm);color:#155677;max-width:100%;min-height:36px;font:500 14px/1.4 var(--widget-font-family);overflow-wrap:anywhere;cursor:pointer;background:#f5faff;border:1px solid #bdd5e3;border-radius:20px;padding:6px 12px;display:inline-flex}.sellerSpecialities svg{fill:none;stroke:currentColor;stroke-width:1.8px;stroke-linejoin:round;stroke-linecap:round;flex:none}.sellerSpecialities button:hover{background:#e2f2fc;border-color:currentColor}.sellerSpecialities button[aria-pressed=true]{color:#fff;background:#155677;border-color:#155677}.sellerSpecialities button:focus-visible{outline-offset:2px;outline:2px solid #155677}",
	".sellerResults{margin-top:var(--widget-space-lg);gap:var(--widget-space-lg);grid-template-columns:repeat(auto-fit,minmax(280px,1fr));display:grid}.sellerCard{border:1px solid var(--widget-color-border);padding:var(--widget-space-md);background:var(--widget-color-bg);box-shadow:var(--widget-shadow-card);border-radius:6px;flex-direction:column;justify-content:space-between;display:flex}.sellerCard__header{margin-bottom:var(--widget-space-sm)}.sellerCard__title{color:var(--widget-color-text);margin:0;font-size:18px;font-weight:600}.sellerCard__body{margin-bottom:var(--widget-space-md)}.sellerCard__line{color:var(--widget-color-muted);margin:4px 0;font-size:14px}.sellerCard__distance{color:var(--widget-color-primary);margin:4px 0;font-size:14px;font-weight:600}.sellerResults__empty{margin-top:var(--widget-space-lg)}",
	".sellerTable{margin-top:var(--widget-space-lg)}.sellerTable__title{margin:0}.sellerTable__table{border-collapse:collapse;width:100%;margin-top:var(--widget-space-sm)}.sellerTable__headRow{background:#f4f4f4}.sellerTable__th{padding:var(--widget-space-sm);text-align:left;border-bottom:2px solid #ccc}.sellerTable__row{border-bottom:1px solid var(--widget-color-border)}.sellerTable__td{padding:var(--widget-space-sm)}.sellerTable__empty{margin-top:var(--widget-space-lg)}",
	".sellerSearchForm{align-items:center;gap:var(--widget-space-sm);margin-bottom:var(--widget-space-lg);flex-wrap:wrap;display:flex}.sellerSearchForm:has(~.sellerListing[open]){display:none}.sellerSearchForm [role=alert]{flex-basis:100%}.sellerSearchForm__input{padding:var(--widget-space-sm);width:140px;font-size:14px}.sellerSearchForm__select{padding:var(--widget-space-sm);font-size:14px}.sellerSearchForm__button{cursor:pointer;padding:8px 14px;font-size:14px}"
];
// src/bootstrap/mountHost.ts
function Gf(e) {
	let t = new Uf(Wf).getMountedHost(e);
	return e.querySelectorAll(".sellerFinderLoading").forEach((e) => e.remove()), t;
}
// src/bootstrap/view/Widget.tsx
function Kf({ container: e, contract: t, runtime: n }) {
	let r = Gf(e);
	_(r).render(/* @__PURE__ */ p(Hf, {
		contract: t,
		runtime: n
	}));
}
export { Kf as Widget };
