var e = Object.create
  , t = Object.defineProperty
  , n = Object.getOwnPropertyDescriptor
  , r = Object.getOwnPropertyNames
  , i = Object.getPrototypeOf
  , a = Object.prototype.hasOwnProperty
  , o = (e, t) => () => (t || e((t = {
    exports: {}
  }).exports, t),
    t.exports)
  , s = (e, n) => {
    let r = {};
    for (var i in e)
      t(r, i, {
        get: e[i],
        enumerable: !0
      });
    return n || t(r, Symbol.toStringTag, {
      value: `Module`
    }),
      r
  }
  , c = (e, i, o, s) => {
    if (i && typeof i == `object` || typeof i == `function`)
      for (var c = r(i), l = 0, u = c.length, d; l < u; l++)
        d = c[l],
          !a.call(e, d) && d !== o && t(e, d, {
            get: (e => i[e]).bind(null, d),
            enumerable: !(s = n(i, d)) || s.enumerable
          });
    return e
  }
  , l = (n, r, a) => (a = n == null ? {} : e(i(n)),
    c(r || !n || !n.__esModule ? t(a, `default`, {
      value: n,
      enumerable: !0
    }) : a, n))
  , u = `modulepreload`
  , d = function (e) {
    return `/preview/4e7e6e29-eedf-45eb-b7a6-3073680c86bc/9202164/` + e
  }
  , f = {}
  , p = function (e, t, n) {
    let r = Promise.resolve();
    if (t && t.length > 0) {
      let e = document.getElementsByTagName(`link`)
        , i = document.querySelector(`meta[property=csp-nonce]`)
        , a = i?.nonce || i?.getAttribute(`nonce`);
      function o(e) {
        return Promise.all(e.map(e => Promise.resolve(e).then(e => ({
          status: `fulfilled`,
          value: e
        }), e => ({
          status: `rejected`,
          reason: e
        }))))
      }
      r = o(t.map(t => {
        if (t = d(t, n),
          t in f)
          return;
        f[t] = !0;
        let r = t.endsWith(`.css`)
          , i = r ? `[rel="stylesheet"]` : ``;
        if (n)
          for (let n = e.length - 1; n >= 0; n--) {
            let i = e[n];
            if (i.href === t && (!r || i.rel === `stylesheet`))
              return
          }
        else if (document.querySelector(`link[href="${t}"]${i}`))
          return;
        let o = document.createElement(`link`);
        if (o.rel = r ? `stylesheet` : u,
          r || (o.as = `script`),
          o.crossOrigin = ``,
          o.href = t,
          a && o.setAttribute(`nonce`, a),
          document.head.appendChild(o),
          r)
          return new Promise((e, n) => {
            o.addEventListener(`load`, e),
              o.addEventListener(`error`, () => n(Error(`Unable to preload CSS for ${t}`)))
          }
          )
      }
      ))
    }
    function i(e) {
      let t = new Event(`vite:preloadError`, {
        cancelable: !0
      });
      if (t.payload = e,
        window.dispatchEvent(t),
        !t.defaultPrevented)
        throw e
    }
    return r.then(t => {
      for (let e of t || [])
        e.status === `rejected` && i(e.reason);
      return e().catch(i)
    }
    )
  }
  , m = o((e => {
    var t = Symbol.for(`react.transitional.element`)
      , n = Symbol.for(`react.portal`)
      , r = Symbol.for(`react.fragment`)
      , i = Symbol.for(`react.strict_mode`)
      , a = Symbol.for(`react.profiler`)
      , o = Symbol.for(`react.consumer`)
      , s = Symbol.for(`react.context`)
      , c = Symbol.for(`react.forward_ref`)
      , l = Symbol.for(`react.suspense`)
      , u = Symbol.for(`react.memo`)
      , d = Symbol.for(`react.lazy`)
      , f = Symbol.for(`react.activity`)
      , p = Symbol.iterator;
    function m(e) {
      return typeof e != `object` || !e ? null : (e = p && e[p] || e[`@@iterator`],
        typeof e == `function` ? e : null)
    }
    var h = {
      isMounted: function () {
        return !1
      },
      enqueueForceUpdate: function () { },
      enqueueReplaceState: function () { },
      enqueueSetState: function () { }
    }
      , g = Object.assign
      , _ = {};
    function v(e, t, n) {
      this.props = e,
        this.context = t,
        this.refs = _,
        this.updater = n || h
    }
    v.prototype.isReactComponent = {},
      v.prototype.setState = function (e, t) {
        if (typeof e != `object` && typeof e != `function` && e != null)
          throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);
        this.updater.enqueueSetState(this, e, t, `setState`)
      }
      ,
      v.prototype.forceUpdate = function (e) {
        this.updater.enqueueForceUpdate(this, e, `forceUpdate`)
      }
      ;
    function y() { }
    y.prototype = v.prototype;
    function b(e, t, n) {
      this.props = e,
        this.context = t,
        this.refs = _,
        this.updater = n || h
    }
    var x = b.prototype = new y;
    x.constructor = b,
      g(x, v.prototype),
      x.isPureReactComponent = !0;
    var S = Array.isArray;
    function C() { }
    var w = {
      H: null,
      A: null,
      T: null,
      S: null
    }
      , T = Object.prototype.hasOwnProperty;
    function E(e, n, r) {
      var i = r.ref;
      return {
        $$typeof: t,
        type: e,
        key: n,
        ref: i === void 0 ? null : i,
        props: r
      }
    }
    function D(e, t) {
      return E(e.type, t, e.props)
    }
    function O(e) {
      return typeof e == `object` && !!e && e.$$typeof === t
    }
    function ee(e) {
      var t = {
        "=": `=0`,
        ":": `=2`
      };
      return `$` + e.replace(/[=:]/g, function (e) {
        return t[e]
      })
    }
    var k = /\/+/g;
    function A(e, t) {
      return typeof e == `object` && e && e.key != null ? ee(`` + e.key) : t.toString(36)
    }
    function te(e) {
      switch (e.status) {
        case `fulfilled`:
          return e.value;
        case `rejected`:
          throw e.reason;
        default:
          switch (typeof e.status == `string` ? e.then(C, C) : (e.status = `pending`,
            e.then(function (t) {
              e.status === `pending` && (e.status = `fulfilled`,
                e.value = t)
            }, function (t) {
              e.status === `pending` && (e.status = `rejected`,
                e.reason = t)
            })),
          e.status) {
            case `fulfilled`:
              return e.value;
            case `rejected`:
              throw e.reason
          }
      }
      throw e
    }
    function j(e, r, i, a, o) {
      var s = typeof e;
      (s === `undefined` || s === `boolean`) && (e = null);
      var c = !1;
      if (e === null)
        c = !0;
      else
        switch (s) {
          case `bigint`:
          case `string`:
          case `number`:
            c = !0;
            break;
          case `object`:
            switch (e.$$typeof) {
              case t:
              case n:
                c = !0;
                break;
              case d:
                return c = e._init,
                  j(c(e._payload), r, i, a, o)
            }
        }
      if (c)
        return o = o(e),
          c = a === `` ? `.` + A(e, 0) : a,
          S(o) ? (i = ``,
            c != null && (i = c.replace(k, `$&/`) + `/`),
            j(o, r, i, ``, function (e) {
              return e
            })) : o != null && (O(o) && (o = D(o, i + (o.key == null || e && e.key === o.key ? `` : (`` + o.key).replace(k, `$&/`) + `/`) + c)),
              r.push(o)),
          1;
      c = 0;
      var l = a === `` ? `.` : a + `:`;
      if (S(e))
        for (var u = 0; u < e.length; u++)
          a = e[u],
            s = l + A(a, u),
            c += j(a, r, i, s, o);
      else if (u = m(e),
        typeof u == `function`)
        for (e = u.call(e),
          u = 0; !(a = e.next()).done;)
          a = a.value,
            s = l + A(a, u++),
            c += j(a, r, i, s, o);
      else if (s === `object`) {
        if (typeof e.then == `function`)
          return j(te(e), r, i, a, o);
        throw r = String(e),
        Error(`Objects are not valid as a React child (found: ` + (r === `[object Object]` ? `object with keys {` + Object.keys(e).join(`, `) + `}` : r) + `). If you meant to render a collection of children, use an array instead.`)
      }
      return c
    }
    function M(e, t, n) {
      if (e == null)
        return e;
      var r = []
        , i = 0;
      return j(e, r, ``, ``, function (e) {
        return t.call(n, e, i++)
      }),
        r
    }
    function ne(e) {
      if (e._status === -1) {
        var t = e._result;
        t = t(),
          t.then(function (t) {
            (e._status === 0 || e._status === -1) && (e._status = 1,
              e._result = t)
          }, function (t) {
            (e._status === 0 || e._status === -1) && (e._status = 2,
              e._result = t)
          }),
          e._status === -1 && (e._status = 0,
            e._result = t)
      }
      if (e._status === 1)
        return e._result.default;
      throw e._result
    }
    var re = typeof reportError == `function` ? reportError : function (e) {
      if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
        var t = new window.ErrorEvent(`error`, {
          bubbles: !0,
          cancelable: !0,
          message: typeof e == `object` && e && typeof e.message == `string` ? String(e.message) : String(e),
          error: e
        });
        if (!window.dispatchEvent(t))
          return
      } else if (typeof process == `object` && typeof process.emit == `function`) {
        process.emit(`uncaughtException`, e);
        return
      }
      console.error(e)
    }
      , ie = {
        map: M,
        forEach: function (e, t, n) {
          M(e, function () {
            t.apply(this, arguments)
          }, n)
        },
        count: function (e) {
          var t = 0;
          return M(e, function () {
            t++
          }),
            t
        },
        toArray: function (e) {
          return M(e, function (e) {
            return e
          }) || []
        },
        only: function (e) {
          if (!O(e))
            throw Error(`React.Children.only expected to receive a single React element child.`);
          return e
        }
      };
    e.Activity = f,
      e.Children = ie,
      e.Component = v,
      e.Fragment = r,
      e.Profiler = a,
      e.PureComponent = b,
      e.StrictMode = i,
      e.Suspense = l,
      e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w,
      e.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function (e) {
          return w.H.useMemoCache(e)
        }
      },
      e.cache = function (e) {
        return function () {
          return e.apply(null, arguments)
        }
      }
      ,
      e.cacheSignal = function () {
        return null
      }
      ,
      e.cloneElement = function (e, t, n) {
        if (e == null)
          throw Error(`The argument must be a React element, but you passed ` + e + `.`);
        var r = g({}, e.props)
          , i = e.key;
        if (t != null)
          for (a in t.key !== void 0 && (i = `` + t.key),
            t)
            !T.call(t, a) || a === `key` || a === `__self` || a === `__source` || a === `ref` && t.ref === void 0 || (r[a] = t[a]);
        var a = arguments.length - 2;
        if (a === 1)
          r.children = n;
        else if (1 < a) {
          for (var o = Array(a), s = 0; s < a; s++)
            o[s] = arguments[s + 2];
          r.children = o
        }
        return E(e.type, i, r)
      }
      ,
      e.createContext = function (e) {
        return e = {
          $$typeof: s,
          _currentValue: e,
          _currentValue2: e,
          _threadCount: 0,
          Provider: null,
          Consumer: null
        },
          e.Provider = e,
          e.Consumer = {
            $$typeof: o,
            _context: e
          },
          e
      }
      ,
      e.createElement = function (e, t, n) {
        var r, i = {}, a = null;
        if (t != null)
          for (r in t.key !== void 0 && (a = `` + t.key),
            t)
            T.call(t, r) && r !== `key` && r !== `__self` && r !== `__source` && (i[r] = t[r]);
        var o = arguments.length - 2;
        if (o === 1)
          i.children = n;
        else if (1 < o) {
          for (var s = Array(o), c = 0; c < o; c++)
            s[c] = arguments[c + 2];
          i.children = s
        }
        if (e && e.defaultProps)
          for (r in o = e.defaultProps,
            o)
            i[r] === void 0 && (i[r] = o[r]);
        return E(e, a, i)
      }
      ,
      e.createRef = function () {
        return {
          current: null
        }
      }
      ,
      e.forwardRef = function (e) {
        return {
          $$typeof: c,
          render: e
        }
      }
      ,
      e.isValidElement = O,
      e.lazy = function (e) {
        return {
          $$typeof: d,
          _payload: {
            _status: -1,
            _result: e
          },
          _init: ne
        }
      }
      ,
      e.memo = function (e, t) {
        return {
          $$typeof: u,
          type: e,
          compare: t === void 0 ? null : t
        }
      }
      ,
      e.startTransition = function (e) {
        var t = w.T
          , n = {};
        w.T = n;
        try {
          var r = e()
            , i = w.S;
          i !== null && i(n, r),
            typeof r == `object` && r && typeof r.then == `function` && r.then(C, re)
        } catch (e) {
          re(e)
        } finally {
          t !== null && n.types !== null && (t.types = n.types),
            w.T = t
        }
      }
      ,
      e.unstable_useCacheRefresh = function () {
        return w.H.useCacheRefresh()
      }
      ,
      e.use = function (e) {
        return w.H.use(e)
      }
      ,
      e.useActionState = function (e, t, n) {
        return w.H.useActionState(e, t, n)
      }
      ,
      e.useCallback = function (e, t) {
        return w.H.useCallback(e, t)
      }
      ,
      e.useContext = function (e) {
        return w.H.useContext(e)
      }
      ,
      e.useDebugValue = function () { }
      ,
      e.useDeferredValue = function (e, t) {
        return w.H.useDeferredValue(e, t)
      }
      ,
      e.useEffect = function (e, t) {
        return w.H.useEffect(e, t)
      }
      ,
      e.useEffectEvent = function (e) {
        return w.H.useEffectEvent(e)
      }
      ,
      e.useId = function () {
        return w.H.useId()
      }
      ,
      e.useImperativeHandle = function (e, t, n) {
        return w.H.useImperativeHandle(e, t, n)
      }
      ,
      e.useInsertionEffect = function (e, t) {
        return w.H.useInsertionEffect(e, t)
      }
      ,
      e.useLayoutEffect = function (e, t) {
        return w.H.useLayoutEffect(e, t)
      }
      ,
      e.useMemo = function (e, t) {
        return w.H.useMemo(e, t)
      }
      ,
      e.useOptimistic = function (e, t) {
        return w.H.useOptimistic(e, t)
      }
      ,
      e.useReducer = function (e, t, n) {
        return w.H.useReducer(e, t, n)
      }
      ,
      e.useRef = function (e) {
        return w.H.useRef(e)
      }
      ,
      e.useState = function (e) {
        return w.H.useState(e)
      }
      ,
      e.useSyncExternalStore = function (e, t, n) {
        return w.H.useSyncExternalStore(e, t, n)
      }
      ,
      e.useTransition = function () {
        return w.H.useTransition()
      }
      ,
      e.version = `19.2.5`
  }
  ))
  , h = o(((e, t) => {
    t.exports = m()
  }
  ))
  , g = o((e => {
    var t = Symbol.for(`react.transitional.element`)
      , n = Symbol.for(`react.fragment`);
    function r(e, n, r) {
      var i = null;
      if (r !== void 0 && (i = `` + r),
        n.key !== void 0 && (i = `` + n.key),
        `key` in n)
        for (var a in r = {},
          n)
          a !== `key` && (r[a] = n[a]);
      else
        r = n;
      return n = r.ref,
      {
        $$typeof: t,
        type: e,
        key: i,
        ref: n === void 0 ? null : n,
        props: r
      }
    }
    e.Fragment = n,
      e.jsx = r,
      e.jsxs = r
  }
  ))
  , _ = o(((e, t) => {
    t.exports = g()
  }
  ))
  , v = l(h(), 1)
  , y = `popstate`;
function b(e) {
  return typeof e == `object` && !!e && `pathname` in e && `search` in e && `hash` in e && `state` in e && `key` in e
}
function x(e = {}) {
  function t(e, t) {
    let n = t.state?.masked
      , { pathname: r, search: i, hash: a } = n || e.location;
    return E(``, {
      pathname: r,
      search: i,
      hash: a
    }, t.state && t.state.usr || null, t.state && t.state.key || `default`, n ? {
      pathname: e.location.pathname,
      search: e.location.search,
      hash: e.location.hash
    } : void 0)
  }
  function n(e, t) {
    return typeof t == `string` ? t : D(t)
  }
  return ee(t, n, null, e)
}
function S(e, t) {
  if (e === !1 || e == null)
    throw Error(t)
}
function C(e, t) {
  if (!e) {
    typeof console < `u` && console.warn(t);
    try {
      throw Error(t)
    } catch { }
  }
}
function w() {
  return Math.random().toString(36).substring(2, 10)
}
function T(e, t) {
  return {
    usr: e.state,
    key: e.key,
    idx: t,
    masked: e.unstable_mask ? {
      pathname: e.pathname,
      search: e.search,
      hash: e.hash
    } : void 0
  }
}
function E(e, t, n = null, r, i) {
  return {
    pathname: typeof e == `string` ? e : e.pathname,
    search: ``,
    hash: ``,
    ...typeof t == `string` ? O(t) : t,
    state: n,
    key: t && t.key || r || w(),
    unstable_mask: i
  }
}
function D({ pathname: e = `/`, search: t = ``, hash: n = `` }) {
  return t && t !== `?` && (e += t.charAt(0) === `?` ? t : `?` + t),
    n && n !== `#` && (e += n.charAt(0) === `#` ? n : `#` + n),
    e
}
function O(e) {
  let t = {};
  if (e) {
    let n = e.indexOf(`#`);
    n >= 0 && (t.hash = e.substring(n),
      e = e.substring(0, n));
    let r = e.indexOf(`?`);
    r >= 0 && (t.search = e.substring(r),
      e = e.substring(0, r)),
      e && (t.pathname = e)
  }
  return t
}
function ee(e, t, n, r = {}) {
  let { window: i = document.defaultView, v5Compat: a = !1 } = r
    , o = i.history
    , s = `POP`
    , c = null
    , l = u();
  l ?? (l = 0,
    o.replaceState({
      ...o.state,
      idx: l
    }, ``));
  function u() {
    return (o.state || {
      idx: null
    }).idx
  }
  function d() {
    s = `POP`;
    let e = u()
      , t = e == null ? null : e - l;
    l = e,
      c && c({
        action: s,
        location: h.location,
        delta: t
      })
  }
  function f(e, t) {
    s = `PUSH`;
    let r = b(e) ? e : E(h.location, e, t);
    n && n(r, e),
      l = u() + 1;
    let d = T(r, l)
      , f = h.createHref(r.unstable_mask || r);
    try {
      o.pushState(d, ``, f)
    } catch (e) {
      if (e instanceof DOMException && e.name === `DataCloneError`)
        throw e;
      i.location.assign(f)
    }
    a && c && c({
      action: s,
      location: h.location,
      delta: 1
    })
  }
  function p(e, t) {
    s = `REPLACE`;
    let r = b(e) ? e : E(h.location, e, t);
    n && n(r, e),
      l = u();
    let i = T(r, l)
      , d = h.createHref(r.unstable_mask || r);
    o.replaceState(i, ``, d),
      a && c && c({
        action: s,
        location: h.location,
        delta: 0
      })
  }
  function m(e) {
    return k(e)
  }
  let h = {
    get action() {
      return s
    },
    get location() {
      return e(i, o)
    },
    listen(e) {
      if (c)
        throw Error(`A history only accepts one active listener`);
      return i.addEventListener(y, d),
        c = e,
        () => {
          i.removeEventListener(y, d),
            c = null
        }
    },
    createHref(e) {
      return t(i, e)
    },
    createURL: m,
    encodeLocation(e) {
      let t = m(e);
      return {
        pathname: t.pathname,
        search: t.search,
        hash: t.hash
      }
    },
    push: f,
    replace: p,
    go(e) {
      return o.go(e)
    }
  };
  return h
}
function k(e, t = !1) {
  let n = `http://localhost`;
  typeof window < `u` && (n = window.location.origin === `null` ? window.location.href : window.location.origin),
    S(n, `No window.location.(origin|href) available to create URL`);
  let r = typeof e == `string` ? e : D(e);
  return r = r.replace(/ $/, `%20`),
    !t && r.startsWith(`//`) && (r = n + r),
    new URL(r, n)
}
function A(e, t, n = `/`) {
  return te(e, t, n, !1)
}
function te(e, t, n, r) {
  let i = P((typeof t == `string` ? O(t) : t).pathname || `/`, n);
  if (i == null)
    return null;
  let a = M(e);
  re(a);
  let o = null;
  for (let e = 0; o == null && e < a.length; ++e) {
    let t = he(i);
    o = pe(a[e], t, r)
  }
  return o
}
function j(e, t) {
  let { route: n, pathname: r, params: i } = e;
  return {
    id: n.id,
    pathname: r,
    params: i,
    data: t[n.id],
    loaderData: t[n.id],
    handle: n.handle
  }
}
function M(e, t = [], n = [], r = ``, i = !1) {
  let a = (e, a, o = i, s) => {
    let c = {
      relativePath: s === void 0 ? e.path || `` : s,
      caseSensitive: e.caseSensitive === !0,
      childrenIndex: a,
      route: e
    };
    if (c.relativePath.startsWith(`/`)) {
      if (!c.relativePath.startsWith(r) && o)
        return;
      S(c.relativePath.startsWith(r), `Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),
        c.relativePath = c.relativePath.slice(r.length)
    }
    let l = F([r, c.relativePath])
      , u = n.concat(c);
    e.children && e.children.length > 0 && (S(e.index !== !0, `Index routes must not have child routes. Please remove all child routes from route path "${l}".`),
      M(e.children, t, u, l, o)),
      !(e.path == null && !e.index) && t.push({
        path: l,
        score: de(l, e.index),
        routesMeta: u
      })
  }
    ;
  return e.forEach((e, t) => {
    if (e.path === `` || !e.path?.includes(`?`))
      a(e, t);
    else
      for (let n of ne(e.path))
        a(e, t, !0, n)
  }
  ),
    t
}
function ne(e) {
  let t = e.split(`/`);
  if (t.length === 0)
    return [];
  let [n, ...r] = t
    , i = n.endsWith(`?`)
    , a = n.replace(/\?$/, ``);
  if (r.length === 0)
    return i ? [a, ``] : [a];
  let o = ne(r.join(`/`))
    , s = [];
  return s.push(...o.map(e => e === `` ? a : [a, e].join(`/`))),
    i && s.push(...o),
    s.map(t => e.startsWith(`/`) && t === `` ? `/` : t)
}
function re(e) {
  e.sort((e, t) => e.score === t.score ? fe(e.routesMeta.map(e => e.childrenIndex), t.routesMeta.map(e => e.childrenIndex)) : t.score - e.score)
}
var ie = /^:[\w-]+$/
  , ae = 3
  , oe = 2
  , se = 1
  , ce = 10
  , le = -2
  , ue = e => e === `*`;
function de(e, t) {
  let n = e.split(`/`)
    , r = n.length;
  return n.some(ue) && (r += le),
    t && (r += oe),
    n.filter(e => !ue(e)).reduce((e, t) => e + (ie.test(t) ? ae : t === `` ? se : ce), r)
}
function fe(e, t) {
  return e.length === t.length && e.slice(0, -1).every((e, n) => e === t[n]) ? e[e.length - 1] - t[t.length - 1] : 0
}
function pe(e, t, n = !1) {
  let { routesMeta: r } = e
    , i = {}
    , a = `/`
    , o = [];
  for (let e = 0; e < r.length; ++e) {
    let s = r[e]
      , c = e === r.length - 1
      , l = a === `/` ? t : t.slice(a.length) || `/`
      , u = N({
        path: s.relativePath,
        caseSensitive: s.caseSensitive,
        end: c
      }, l)
      , d = s.route;
    if (!u && c && n && !r[r.length - 1].route.index && (u = N({
      path: s.relativePath,
      caseSensitive: s.caseSensitive,
      end: !1
    }, l)),
      !u)
      return null;
    Object.assign(i, u.params),
      o.push({
        params: i,
        pathname: F([a, u.pathname]),
        pathnameBase: Te(F([a, u.pathnameBase])),
        route: d
      }),
      u.pathnameBase !== `/` && (a = F([a, u.pathnameBase]))
  }
  return o
}
function N(e, t) {
  typeof e == `string` && (e = {
    path: e,
    caseSensitive: !1,
    end: !0
  });
  let [n, r] = me(e.path, e.caseSensitive, e.end)
    , i = t.match(n);
  if (!i)
    return null;
  let a = i[0]
    , o = a.replace(/(.)\/+$/, `$1`)
    , s = i.slice(1);
  return {
    params: r.reduce((e, { paramName: t, isOptional: n }, r) => {
      if (t === `*`) {
        let e = s[r] || ``;
        o = a.slice(0, a.length - e.length).replace(/(.)\/+$/, `$1`)
      }
      let i = s[r];
      return n && !i ? e[t] = void 0 : e[t] = (i || ``).replace(/%2F/g, `/`),
        e
    }
      , {}),
    pathname: a,
    pathnameBase: o,
    pattern: e
  }
}
function me(e, t = !1, n = !0) {
  C(e === `*` || !e.endsWith(`*`) || e.endsWith(`/*`), `Route path "${e}" will be treated as if it were "${e.replace(/\*$/, `/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/, `/*`)}".`);
  let r = []
    , i = `^` + e.replace(/\/*\*?$/, ``).replace(/^\/*/, `/`).replace(/[\\.*+^${}|()[\]]/g, `\\$&`).replace(/\/:([\w-]+)(\?)?/g, (e, t, n, i, a) => {
      if (r.push({
        paramName: t,
        isOptional: n != null
      }),
        n) {
        let t = a.charAt(i + e.length);
        return t && t !== `/` ? `/([^\\/]*)` : `(?:/([^\\/]*))?`
      }
      return `/([^\\/]+)`
    }
    ).replace(/\/([\w-]+)\?(\/|$)/g, `(/$1)?$2`);
  return e.endsWith(`*`) ? (r.push({
    paramName: `*`
  }),
    i += e === `*` || e === `/*` ? `(.*)$` : `(?:\\/(.+)|\\/*)$`) : n ? i += `\\/*$` : e !== `` && e !== `/` && (i += `(?:(?=\\/|$))`),
    [new RegExp(i, t ? void 0 : `i`), r]
}
function he(e) {
  try {
    return e.split(`/`).map(e => decodeURIComponent(e).replace(/\//g, `%2F`)).join(`/`)
  } catch (t) {
    return C(!1, `The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),
      e
  }
}
function P(e, t) {
  if (t === `/`)
    return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase()))
    return null;
  let n = t.endsWith(`/`) ? t.length - 1 : t.length
    , r = e.charAt(n);
  return r && r !== `/` ? null : e.slice(n) || `/`
}
var ge = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
function _e(e, t = `/`) {
  let { pathname: n, search: r = ``, hash: i = `` } = typeof e == `string` ? O(e) : e, a;
  return n ? (n = Ce(n),
    a = n.startsWith(`/`) ? ve(n.substring(1), `/`) : ve(n, t)) : a = t,
  {
    pathname: a,
    search: Ee(r),
    hash: De(i)
  }
}
function ve(e, t) {
  let n = we(t).split(`/`);
  return e.split(`/`).forEach(e => {
    e === `..` ? n.length > 1 && n.pop() : e !== `.` && n.push(e)
  }
  ),
    n.length > 1 ? n.join(`/`) : `/`
}
function ye(e, t, n, r) {
  return `Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`
}
function be(e) {
  return e.filter((e, t) => t === 0 || e.route.path && e.route.path.length > 0)
}
function xe(e) {
  let t = be(e);
  return t.map((e, n) => n === t.length - 1 ? e.pathname : e.pathnameBase)
}
function Se(e, t, n, r = !1) {
  let i;
  typeof e == `string` ? i = O(e) : (i = {
    ...e
  },
    S(!i.pathname || !i.pathname.includes(`?`), ye(`?`, `pathname`, `search`, i)),
    S(!i.pathname || !i.pathname.includes(`#`), ye(`#`, `pathname`, `hash`, i)),
    S(!i.search || !i.search.includes(`#`), ye(`#`, `search`, `hash`, i)));
  let a = e === `` || i.pathname === ``, o = a ? `/` : i.pathname, s;
  if (o == null)
    s = n;
  else {
    let e = t.length - 1;
    if (!r && o.startsWith(`..`)) {
      let t = o.split(`/`);
      for (; t[0] === `..`;)
        t.shift(),
          --e;
      i.pathname = t.join(`/`)
    }
    s = e >= 0 ? t[e] : `/`
  }
  let c = _e(i, s)
    , l = o && o !== `/` && o.endsWith(`/`)
    , u = (a || o === `.`) && n.endsWith(`/`);
  return !c.pathname.endsWith(`/`) && (l || u) && (c.pathname += `/`),
    c
}
var Ce = e => e.replace(/\/\/+/g, `/`)
  , F = e => Ce(e.join(`/`))
  , we = e => e.replace(/\/+$/, ``)
  , Te = e => we(e).replace(/^\/*/, `/`)
  , Ee = e => !e || e === `?` ? `` : e.startsWith(`?`) ? e : `?` + e
  , De = e => !e || e === `#` ? `` : e.startsWith(`#`) ? e : `#` + e
  , Oe = class {
    constructor(e, t, n, r = !1) {
      this.status = e,
        this.statusText = t || ``,
        this.internal = r,
        n instanceof Error ? (this.data = n.toString(),
          this.error = n) : this.data = n
    }
  }
  ;
function ke(e) {
  return e != null && typeof e.status == `number` && typeof e.statusText == `string` && typeof e.internal == `boolean` && `data` in e
}
function Ae(e) {
  return F(e.map(e => e.route.path).filter(Boolean)) || `/`
}
var je = typeof window < `u` && window.document !== void 0 && window.document.createElement !== void 0;
function Me(e, t) {
  let n = e;
  if (typeof n != `string` || !ge.test(n))
    return {
      absoluteURL: void 0,
      isExternal: !1,
      to: n
    };
  let r = n
    , i = !1;
  if (je)
    try {
      let e = new URL(window.location.href)
        , r = n.startsWith(`//`) ? new URL(e.protocol + n) : new URL(n)
        , a = P(r.pathname, t);
      r.origin === e.origin && a != null ? n = a + r.search + r.hash : i = !0
    } catch {
      C(!1, `<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)
    }
  return {
    absoluteURL: r,
    isExternal: i,
    to: n
  }
}
Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);
var Ne = [`POST`, `PUT`, `PATCH`, `DELETE`];
new Set(Ne);
var Pe = [`GET`, ...Ne];
new Set(Pe);
var I = v.createContext(null);
I.displayName = `DataRouter`;
var L = v.createContext(null);
L.displayName = `DataRouterState`;
var Fe = v.createContext(!1);
function Ie() {
  return v.useContext(Fe)
}
var Le = v.createContext({
  isTransitioning: !1
});
Le.displayName = `ViewTransition`;
var Re = v.createContext(new Map);
Re.displayName = `Fetchers`;
var ze = v.createContext(null);
ze.displayName = `Await`;
var R = v.createContext(null);
R.displayName = `Navigation`;
var z = v.createContext(null);
z.displayName = `Location`;
var B = v.createContext({
  outlet: null,
  matches: [],
  isDataRoute: !1
});
B.displayName = `Route`;
var Be = v.createContext(null);
Be.displayName = `RouteError`;
var Ve = `REACT_ROUTER_ERROR`
  , He = `REDIRECT`
  , Ue = `ROUTE_ERROR_RESPONSE`;
function We(e) {
  if (e.startsWith(`${Ve}:${He}:{`))
    try {
      let t = JSON.parse(e.slice(28));
      if (typeof t == `object` && t && typeof t.status == `number` && typeof t.statusText == `string` && typeof t.location == `string` && typeof t.reloadDocument == `boolean` && typeof t.replace == `boolean`)
        return t
    } catch { }
}
function Ge(e) {
  if (e.startsWith(`${Ve}:${Ue}:{`))
    try {
      let t = JSON.parse(e.slice(40));
      if (typeof t == `object` && t && typeof t.status == `number` && typeof t.statusText == `string`)
        return new Oe(t.status, t.statusText, t.data)
    } catch { }
}
function Ke(e, { relative: t } = {}) {
  S(V(), `useHref() may be used only in the context of a <Router> component.`);
  let { basename: n, navigator: r } = v.useContext(R)
    , { hash: i, pathname: a, search: o } = U(e, {
      relative: t
    })
    , s = a;
  return n !== `/` && (s = a === `/` ? n : F([n, a])),
    r.createHref({
      pathname: s,
      search: o,
      hash: i
    })
}
function V() {
  return v.useContext(z) != null
}
function H() {
  return S(V(), `useLocation() may be used only in the context of a <Router> component.`),
    v.useContext(z).location
}
var qe = `You should call navigate() in a React.useEffect(), not when your component is first rendered.`;
function Je(e) {
  v.useContext(R).static || v.useLayoutEffect(e)
}
function Ye() {
  let { isDataRoute: e } = v.useContext(B);
  return e ? ht() : Xe()
}
function Xe() {
  S(V(), `useNavigate() may be used only in the context of a <Router> component.`);
  let e = v.useContext(I)
    , { basename: t, navigator: n } = v.useContext(R)
    , { matches: r } = v.useContext(B)
    , { pathname: i } = H()
    , a = JSON.stringify(xe(r))
    , o = v.useRef(!1);
  return Je(() => {
    o.current = !0
  }
  ),
    v.useCallback((r, s = {}) => {
      if (C(o.current, qe),
        !o.current)
        return;
      if (typeof r == `number`) {
        n.go(r);
        return
      }
      let c = Se(r, JSON.parse(a), i, s.relative === `path`);
      e == null && t !== `/` && (c.pathname = c.pathname === `/` ? t : F([t, c.pathname])),
        (s.replace ? n.replace : n.push)(c, s.state, s)
    }
      , [t, n, a, i, e])
}
v.createContext(null);
function U(e, { relative: t } = {}) {
  let { matches: n } = v.useContext(B)
    , { pathname: r } = H()
    , i = JSON.stringify(xe(n));
  return v.useMemo(() => Se(e, JSON.parse(i), r, t === `path`), [e, i, r, t])
}
function Ze(e, t) {
  return Qe(e, t)
}
function Qe(e, t, n) {
  S(V(), `useRoutes() may be used only in the context of a <Router> component.`);
  let { navigator: r } = v.useContext(R)
    , { matches: i } = v.useContext(B)
    , a = i[i.length - 1]
    , o = a ? a.params : {}
    , s = a ? a.pathname : `/`
    , c = a ? a.pathnameBase : `/`
    , l = a && a.route;
  {
    let e = l && l.path || ``;
    _t(s, !l || e.endsWith(`*`) || e.endsWith(`*?`), `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e === `/` ? `*` : `${e}/*`}">.`)
  }
  let u = H(), d;
  if (t) {
    let e = typeof t == `string` ? O(t) : t;
    S(c === `/` || e.pathname?.startsWith(c), `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),
      d = e
  } else
    d = u;
  let f = d.pathname || `/`
    , p = f;
  if (c !== `/`) {
    let e = c.replace(/^\//, ``).split(`/`);
    p = `/` + f.replace(/^\//, ``).split(`/`).slice(e.length).join(`/`)
  }
  let m = A(e, {
    pathname: p
  });
  C(l || m != null, `No routes matched location "${d.pathname}${d.search}${d.hash}" `),
    C(m == null || m[m.length - 1].route.element !== void 0 || m[m.length - 1].route.Component !== void 0 || m[m.length - 1].route.lazy !== void 0, `Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);
  let h = at(m && m.map(e => Object.assign({}, e, {
    params: Object.assign({}, o, e.params),
    pathname: F([c, r.encodeLocation ? r.encodeLocation(e.pathname.replace(/%/g, `%25`).replace(/\?/g, `%3F`).replace(/#/g, `%23`)).pathname : e.pathname]),
    pathnameBase: e.pathnameBase === `/` ? c : F([c, r.encodeLocation ? r.encodeLocation(e.pathnameBase.replace(/%/g, `%25`).replace(/\?/g, `%3F`).replace(/#/g, `%23`)).pathname : e.pathnameBase])
  })), i, n);
  return t && h ? v.createElement(z.Provider, {
    value: {
      location: {
        pathname: `/`,
        search: ``,
        hash: ``,
        state: null,
        key: `default`,
        unstable_mask: void 0,
        ...d
      },
      navigationType: `POP`
    }
  }, h) : h
}
function $e() {
  let e = mt()
    , t = ke(e) ? `${e.status} ${e.statusText}` : e instanceof Error ? e.message : JSON.stringify(e)
    , n = e instanceof Error ? e.stack : null
    , r = `rgba(200,200,200, 0.5)`
    , i = {
      padding: `0.5rem`,
      backgroundColor: r
    }
    , a = {
      padding: `2px 4px`,
      backgroundColor: r
    }
    , o = null;
  return console.error(`Error handled by React Router default ErrorBoundary:`, e),
    o = v.createElement(v.Fragment, null, v.createElement(`p`, null, `💿 Hey developer 👋`), v.createElement(`p`, null, `You can provide a way better UX than this when your app throws errors by providing your own `, v.createElement(`code`, {
      style: a
    }, `ErrorBoundary`), ` or`, ` `, v.createElement(`code`, {
      style: a
    }, `errorElement`), ` prop on your route.`)),
    v.createElement(v.Fragment, null, v.createElement(`h2`, null, `Unexpected Application Error!`), v.createElement(`h3`, {
      style: {
        fontStyle: `italic`
      }
    }, t), n ? v.createElement(`pre`, {
      style: i
    }, n) : null, o)
}
var et = v.createElement($e, null)
  , tt = class extends v.Component {
    constructor(e) {
      super(e),
        this.state = {
          location: e.location,
          revalidation: e.revalidation,
          error: e.error
        }
    }
    static getDerivedStateFromError(e) {
      return {
        error: e
      }
    }
    static getDerivedStateFromProps(e, t) {
      return t.location !== e.location || t.revalidation !== `idle` && e.revalidation === `idle` ? {
        error: e.error,
        location: e.location,
        revalidation: e.revalidation
      } : {
        error: e.error === void 0 ? t.error : e.error,
        location: t.location,
        revalidation: e.revalidation || t.revalidation
      }
    }
    componentDidCatch(e, t) {
      this.props.onError ? this.props.onError(e, t) : console.error(`React Router caught the following error during render`, e)
    }
    render() {
      let e = this.state.error;
      if (this.context && typeof e == `object` && e && `digest` in e && typeof e.digest == `string`) {
        let t = Ge(e.digest);
        t && (e = t)
      }
      let t = e === void 0 ? this.props.children : v.createElement(B.Provider, {
        value: this.props.routeContext
      }, v.createElement(Be.Provider, {
        value: e,
        children: this.props.component
      }));
      return this.context ? v.createElement(rt, {
        error: e
      }, t) : t
    }
  }
  ;
tt.contextType = Fe;
var nt = new WeakMap;
function rt({ children: e, error: t }) {
  let { basename: n } = v.useContext(R);
  if (typeof t == `object` && t && `digest` in t && typeof t.digest == `string`) {
    let e = We(t.digest);
    if (e) {
      let r = nt.get(t);
      if (r)
        throw r;
      let i = Me(e.location, n);
      if (je && !nt.get(t))
        if (i.isExternal || e.reloadDocument)
          window.location.href = i.absoluteURL || i.to;
        else {
          let n = Promise.resolve().then(() => window.__reactRouterDataRouter.navigate(i.to, {
            replace: e.replace
          }));
          throw nt.set(t, n),
          n
        }
      return v.createElement(`meta`, {
        httpEquiv: `refresh`,
        content: `0;url=${i.absoluteURL || i.to}`
      })
    }
  }
  return e
}
function it({ routeContext: e, match: t, children: n }) {
  let r = v.useContext(I);
  return r && r.static && r.staticContext && (t.route.errorElement || t.route.ErrorBoundary) && (r.staticContext._deepestRenderedBoundaryId = t.route.id),
    v.createElement(B.Provider, {
      value: e
    }, n)
}
function at(e, t = [], n) {
  let r = n?.state;
  if (e == null) {
    if (!r)
      return null;
    if (r.errors)
      e = r.matches;
    else if (t.length === 0 && !r.initialized && r.matches.length > 0)
      e = r.matches;
    else
      return null
  }
  let i = e
    , a = r?.errors;
  if (a != null) {
    let e = i.findIndex(e => e.route.id && a?.[e.route.id] !== void 0);
    S(e >= 0, `Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),
      i = i.slice(0, Math.min(i.length, e + 1))
  }
  let o = !1
    , s = -1;
  if (n && r) {
    o = r.renderFallback;
    for (let e = 0; e < i.length; e++) {
      let t = i[e];
      if ((t.route.HydrateFallback || t.route.hydrateFallbackElement) && (s = e),
        t.route.id) {
        let { loaderData: e, errors: a } = r
          , c = t.route.loader && !e.hasOwnProperty(t.route.id) && (!a || a[t.route.id] === void 0);
        if (t.route.lazy || c) {
          n.isStatic && (o = !0),
            i = s >= 0 ? i.slice(0, s + 1) : [i[0]];
          break
        }
      }
    }
  }
  let c = n?.onError
    , l = r && c ? (e, t) => {
      c(e, {
        location: r.location,
        params: r.matches?.[0]?.params ?? {},
        unstable_pattern: Ae(r.matches),
        errorInfo: t
      })
    }
      : void 0;
  return i.reduceRight((e, n, c) => {
    let u, d = !1, f = null, p = null;
    r && (u = a && n.route.id ? a[n.route.id] : void 0,
      f = n.route.errorElement || et,
      o && (s < 0 && c === 0 ? (_t(`route-fallback`, !1, "No `HydrateFallback` element provided to render during initial hydration"),
        d = !0,
        p = null) : s === c && (d = !0,
          p = n.route.hydrateFallbackElement || null)));
    let m = t.concat(i.slice(0, c + 1))
      , h = () => {
        let t;
        return t = u ? f : d ? p : n.route.Component ? v.createElement(n.route.Component, null) : n.route.element ? n.route.element : e,
          v.createElement(it, {
            match: n,
            routeContext: {
              outlet: e,
              matches: m,
              isDataRoute: r != null
            },
            children: t
          })
      }
      ;
    return r && (n.route.ErrorBoundary || n.route.errorElement || c === 0) ? v.createElement(tt, {
      location: r.location,
      revalidation: r.revalidation,
      component: f,
      error: u,
      children: h(),
      routeContext: {
        outlet: null,
        matches: m,
        isDataRoute: !0
      },
      onError: l
    }) : h()
  }
    , null)
}
function ot(e) {
  return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}
function st(e) {
  let t = v.useContext(I);
  return S(t, ot(e)),
    t
}
function ct(e) {
  let t = v.useContext(L);
  return S(t, ot(e)),
    t
}
function lt(e) {
  let t = v.useContext(B);
  return S(t, ot(e)),
    t
}
function ut(e) {
  let t = lt(e)
    , n = t.matches[t.matches.length - 1];
  return S(n.route.id, `${e} can only be used on routes that contain a unique "id"`),
    n.route.id
}
function dt() {
  return ut(`useRouteId`)
}
function ft() {
  return ct(`useNavigation`).navigation
}
function pt() {
  let { matches: e, loaderData: t } = ct(`useMatches`);
  return v.useMemo(() => e.map(e => j(e, t)), [e, t])
}
function mt() {
  let e = v.useContext(Be)
    , t = ct(`useRouteError`)
    , n = ut(`useRouteError`);
  return e === void 0 ? t.errors?.[n] : e
}
function ht() {
  let { router: e } = st(`useNavigate`)
    , t = ut(`useNavigate`)
    , n = v.useRef(!1);
  return Je(() => {
    n.current = !0
  }
  ),
    v.useCallback(async (r, i = {}) => {
      C(n.current, qe),
        n.current && (typeof r == `number` ? await e.navigate(r) : await e.navigate(r, {
          fromRouteId: t,
          ...i
        }))
    }
      , [e, t])
}
var gt = {};
function _t(e, t, n) {
  !t && !gt[e] && (gt[e] = !0,
    C(!1, n))
}
v.useOptimistic,
  v.memo(vt);
function vt({ routes: e, future: t, state: n, isStatic: r, onError: i }) {
  return Qe(e, void 0, {
    state: n,
    isStatic: r,
    onError: i,
    future: t
  })
}
function yt({ basename: e = `/`, children: t = null, location: n, navigationType: r = `POP`, navigator: i, static: a = !1, unstable_useTransitions: o }) {
  S(!V(), `You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);
  let s = e.replace(/^\/*/, `/`)
    , c = v.useMemo(() => ({
      basename: s,
      navigator: i,
      static: a,
      unstable_useTransitions: o,
      future: {}
    }), [s, i, a, o]);
  typeof n == `string` && (n = O(n));
  let { pathname: l = `/`, search: u = ``, hash: d = ``, state: f = null, key: p = `default`, unstable_mask: m } = n
    , h = v.useMemo(() => {
      let e = P(l, s);
      return e == null ? null : {
        location: {
          pathname: e,
          search: u,
          hash: d,
          state: f,
          key: p,
          unstable_mask: m
        },
        navigationType: r
      }
    }
      , [s, l, u, d, f, p, r, m]);
  return C(h != null, `<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),
    h == null ? null : v.createElement(R.Provider, {
      value: c
    }, v.createElement(z.Provider, {
      children: t,
      value: h
    }))
}
v.Component;
var bt = `get`
  , xt = `application/x-www-form-urlencoded`;
function St(e) {
  return typeof HTMLElement < `u` && e instanceof HTMLElement
}
function Ct(e) {
  return St(e) && e.tagName.toLowerCase() === `button`
}
function wt(e) {
  return St(e) && e.tagName.toLowerCase() === `form`
}
function Tt(e) {
  return St(e) && e.tagName.toLowerCase() === `input`
}
function Et(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey)
}
function Dt(e, t) {
  return e.button === 0 && (!t || t === `_self`) && !Et(e)
}
var Ot = null;
function kt() {
  if (Ot === null)
    try {
      new FormData(document.createElement(`form`), 0),
        Ot = !1
    } catch {
      Ot = !0
    }
  return Ot
}
var At = new Set([`application/x-www-form-urlencoded`, `multipart/form-data`, `text/plain`]);
function jt(e) {
  return e != null && !At.has(e) ? (C(!1, `"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${xt}"`),
    null) : e
}
function Mt(e, t) {
  let n, r, i, a, o;
  if (wt(e)) {
    let o = e.getAttribute(`action`);
    r = o ? P(o, t) : null,
      n = e.getAttribute(`method`) || bt,
      i = jt(e.getAttribute(`enctype`)) || xt,
      a = new FormData(e)
  } else if (Ct(e) || Tt(e) && (e.type === `submit` || e.type === `image`)) {
    let o = e.form;
    if (o == null)
      throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);
    let s = e.getAttribute(`formaction`) || o.getAttribute(`action`);
    if (r = s ? P(s, t) : null,
      n = e.getAttribute(`formmethod`) || o.getAttribute(`method`) || bt,
      i = jt(e.getAttribute(`formenctype`)) || jt(o.getAttribute(`enctype`)) || xt,
      a = new FormData(o, e),
      !kt()) {
      let { name: t, type: n, value: r } = e;
      if (n === `image`) {
        let e = t ? `${t}.` : ``;
        a.append(`${e}x`, `0`),
          a.append(`${e}y`, `0`)
      } else
        t && a.append(t, r)
    }
  } else if (St(e))
    throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);
  else
    n = bt,
      r = null,
      i = xt,
      o = e;
  return a && i === `text/plain` && (o = a,
    a = void 0),
  {
    action: r,
    method: n.toLowerCase(),
    encType: i,
    formData: a,
    body: o
  }
}
Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);
var Nt = {
  "&": `\\u0026`,
  ">": `\\u003e`,
  "<": `\\u003c`,
  "\u2028": `\\u2028`,
  "\u2029": `\\u2029`
}
  , Pt = /[&><\u2028\u2029]/g;
function Ft(e) {
  return e.replace(Pt, e => Nt[e])
}
function It(e, t) {
  if (e === !1 || e == null)
    throw Error(t)
}
function Lt(e, t, n, r) {
  let i = typeof e == `string` ? new URL(e, typeof window > `u` ? `server://singlefetch/` : window.location.origin) : e;
  return n ? i.pathname.endsWith(`/`) ? i.pathname = `${i.pathname}_.${r}` : i.pathname = `${i.pathname}.${r}` : i.pathname === `/` ? i.pathname = `_root.${r}` : t && P(i.pathname, t) === `/` ? i.pathname = `${we(t)}/_root.${r}` : i.pathname = `${we(i.pathname)}.${r}`,
    i
}
async function Rt(e, t) {
  if (e.id in t)
    return t[e.id];
  try {
    let n = await p(() => import(e.module), []);
    return t[e.id] = n,
      n
  } catch (t) {
    return console.error(`Error loading route module \`${e.module}\`, reloading page...`),
      console.error(t),
      window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
      window.location.reload(),
      new Promise(() => { }
      )
  }
}
function zt(e) {
  return e != null && typeof e.page == `string`
}
function Bt(e) {
  return e == null ? !1 : e.href == null ? e.rel === `preload` && typeof e.imageSrcSet == `string` && typeof e.imageSizes == `string` : typeof e.rel == `string` && typeof e.href == `string`
}
async function Vt(e, t, n) {
  return Kt((await Promise.all(e.map(async e => {
    let r = t.routes[e.route.id];
    if (r) {
      let e = await Rt(r, n);
      return e.links ? e.links() : []
    }
    return []
  }
  ))).flat(1).filter(Bt).filter(e => e.rel === `stylesheet` || e.rel === `preload`).map(e => e.rel === `stylesheet` ? {
    ...e,
    rel: `prefetch`,
    as: `style`
  } : {
    ...e,
    rel: `prefetch`
  }))
}
function Ht(e, t, n, r, i, a) {
  let o = (e, t) => n[t] ? e.route.id !== n[t].route.id : !0
    , s = (e, t) => n[t].pathname !== e.pathname || n[t].route.path?.endsWith(`*`) && n[t].params[`*`] !== e.params[`*`];
  return a === `assets` ? t.filter((e, t) => o(e, t) || s(e, t)) : a === `data` ? t.filter((t, a) => {
    let c = r.routes[t.route.id];
    if (!c || !c.hasLoader)
      return !1;
    if (o(t, a) || s(t, a))
      return !0;
    if (t.route.shouldRevalidate) {
      let r = t.route.shouldRevalidate({
        currentUrl: new URL(i.pathname + i.search + i.hash, window.origin),
        currentParams: n[0]?.params || {},
        nextUrl: new URL(e, window.origin),
        nextParams: t.params,
        defaultShouldRevalidate: !0
      });
      if (typeof r == `boolean`)
        return r
    }
    return !0
  }
  ) : []
}
function Ut(e, t, { includeHydrateFallback: n } = {}) {
  return Wt(e.map(e => {
    let r = t.routes[e.route.id];
    if (!r)
      return [];
    let i = [r.module];
    return r.clientActionModule && (i = i.concat(r.clientActionModule)),
      r.clientLoaderModule && (i = i.concat(r.clientLoaderModule)),
      n && r.hydrateFallbackModule && (i = i.concat(r.hydrateFallbackModule)),
      r.imports && (i = i.concat(r.imports)),
      i
  }
  ).flat(1))
}
function Wt(e) {
  return [...new Set(e)]
}
function Gt(e) {
  let t = {}
    , n = Object.keys(e).sort();
  for (let r of n)
    t[r] = e[r];
  return t
}
function Kt(e, t) {
  let n = new Set
    , r = new Set(t);
  return e.reduce((e, i) => {
    if (t && !zt(i) && i.as === `script` && i.href && r.has(i.href))
      return e;
    let a = JSON.stringify(Gt(i));
    return n.has(a) || (n.add(a),
      e.push({
        key: a,
        link: i
      })),
      e
  }
    , [])
}
function qt() {
  let e = v.useContext(I);
  return It(e, `You must render this element inside a <DataRouterContext.Provider> element`),
    e
}
function Jt() {
  let e = v.useContext(L);
  return It(e, `You must render this element inside a <DataRouterStateContext.Provider> element`),
    e
}
var Yt = v.createContext(void 0);
Yt.displayName = `FrameworkContext`;
function Xt() {
  let e = v.useContext(Yt);
  return It(e, `You must render this element inside a <HydratedRouter> element`),
    e
}
function Zt(e, t) {
  let n = v.useContext(Yt)
    , [r, i] = v.useState(!1)
    , [a, o] = v.useState(!1)
    , { onFocus: s, onBlur: c, onMouseEnter: l, onMouseLeave: u, onTouchStart: d } = t
    , f = v.useRef(null);
  v.useEffect(() => {
    if (e === `render` && o(!0),
      e === `viewport`) {
      let e = new IntersectionObserver(e => {
        e.forEach(e => {
          o(e.isIntersecting)
        }
        )
      }
        , {
          threshold: .5
        });
      return f.current && e.observe(f.current),
        () => {
          e.disconnect()
        }
    }
  }
    , [e]),
    v.useEffect(() => {
      if (r) {
        let e = setTimeout(() => {
          o(!0)
        }
          , 100);
        return () => {
          clearTimeout(e)
        }
      }
    }
      , [r]);
  let p = () => {
    i(!0)
  }
    , m = () => {
      i(!1),
        o(!1)
    }
    ;
  return n ? e === `intent` ? [a, f, {
    onFocus: W(s, p),
    onBlur: W(c, m),
    onMouseEnter: W(l, p),
    onMouseLeave: W(u, m),
    onTouchStart: W(d, p)
  }] : [a, f, {}] : [!1, f, {}]
}
function W(e, t) {
  return n => {
    e && e(n),
      n.defaultPrevented || t(n)
  }
}
function Qt({ page: e, ...t }) {
  let n = Ie()
    , { router: r } = qt()
    , i = v.useMemo(() => A(r.routes, e, r.basename), [r.routes, e, r.basename]);
  return i ? n ? v.createElement(en, {
    page: e,
    matches: i,
    ...t
  }) : v.createElement(tn, {
    page: e,
    matches: i,
    ...t
  }) : null
}
function $t(e) {
  let { manifest: t, routeModules: n } = Xt()
    , [r, i] = v.useState([]);
  return v.useEffect(() => {
    let r = !1;
    return Vt(e, t, n).then(e => {
      r || i(e)
    }
    ),
      () => {
        r = !0
      }
  }
    , [e, t, n]),
    r
}
function en({ page: e, matches: t, ...n }) {
  let r = H()
    , { future: i } = Xt()
    , { basename: a } = qt()
    , o = v.useMemo(() => {
      if (e === r.pathname + r.search + r.hash)
        return [];
      let n = Lt(e, a, i.unstable_trailingSlashAwareDataRequests, `rsc`)
        , o = !1
        , s = [];
      for (let e of t)
        typeof e.route.shouldRevalidate == `function` ? o = !0 : s.push(e.route.id);
      return o && s.length > 0 && n.searchParams.set(`_routes`, s.join(`,`)),
        [n.pathname + n.search]
    }
      , [a, i.unstable_trailingSlashAwareDataRequests, e, r, t]);
  return v.createElement(v.Fragment, null, o.map(e => v.createElement(`link`, {
    key: e,
    rel: `prefetch`,
    as: `fetch`,
    href: e,
    ...n
  })))
}
function tn({ page: e, matches: t, ...n }) {
  let r = H()
    , { future: i, manifest: a, routeModules: o } = Xt()
    , { basename: s } = qt()
    , { loaderData: c, matches: l } = Jt()
    , u = v.useMemo(() => Ht(e, t, l, a, r, `data`), [e, t, l, a, r])
    , d = v.useMemo(() => Ht(e, t, l, a, r, `assets`), [e, t, l, a, r])
    , f = v.useMemo(() => {
      if (e === r.pathname + r.search + r.hash)
        return [];
      let n = new Set
        , l = !1;
      if (t.forEach(e => {
        let t = a.routes[e.route.id];
        !t || !t.hasLoader || (!u.some(t => t.route.id === e.route.id) && e.route.id in c && o[e.route.id]?.shouldRevalidate || t.hasClientLoader ? l = !0 : n.add(e.route.id))
      }
      ),
        n.size === 0)
        return [];
      let d = Lt(e, s, i.unstable_trailingSlashAwareDataRequests, `data`);
      return l && n.size > 0 && d.searchParams.set(`_routes`, t.filter(e => n.has(e.route.id)).map(e => e.route.id).join(`,`)),
        [d.pathname + d.search]
    }
      , [s, i.unstable_trailingSlashAwareDataRequests, c, r, a, u, t, e, o])
    , p = v.useMemo(() => Ut(d, a), [d, a])
    , m = $t(d);
  return v.createElement(v.Fragment, null, f.map(e => v.createElement(`link`, {
    key: e,
    rel: `prefetch`,
    as: `fetch`,
    href: e,
    ...n
  })), p.map(e => v.createElement(`link`, {
    key: e,
    rel: `modulepreload`,
    href: e,
    ...n
  })), m.map(({ key: e, link: t }) => v.createElement(`link`, {
    key: e,
    nonce: n.nonce,
    ...t,
    crossOrigin: t.crossOrigin ?? n.crossOrigin
  })))
}
function nn(...e) {
  return t => {
    e.forEach(e => {
      typeof e == `function` ? e(t) : e != null && (e.current = t)
    }
    )
  }
}
v.Component;
var rn = typeof window < `u` && window.document !== void 0 && window.document.createElement !== void 0;
try {
  rn && (window.__reactRouterVersion = `7.14.2`)
} catch { }
function an({ basename: e, children: t, unstable_useTransitions: n, window: r }) {
  let i = v.useRef();
  i.current ??= x({
    window: r,
    v5Compat: !0
  });
  let a = i.current
    , [o, s] = v.useState({
      action: a.action,
      location: a.location
    })
    , c = v.useCallback(e => {
      n === !1 ? s(e) : v.startTransition(() => s(e))
    }
      , [n]);
  return v.useLayoutEffect(() => a.listen(c), [a, c]),
    v.createElement(yt, {
      basename: e,
      children: t,
      location: o.location,
      navigationType: o.action,
      navigator: a,
      unstable_useTransitions: n
    })
}
function on({ basename: e, children: t, history: n, unstable_useTransitions: r }) {
  let [i, a] = v.useState({
    action: n.action,
    location: n.location
  })
    , o = v.useCallback(e => {
      r === !1 ? a(e) : v.startTransition(() => a(e))
    }
      , [r]);
  return v.useLayoutEffect(() => n.listen(o), [n, o]),
    v.createElement(yt, {
      basename: e,
      children: t,
      location: i.location,
      navigationType: i.action,
      navigator: n,
      unstable_useTransitions: r
    })
}
on.displayName = `unstable_HistoryRouter`;
var sn = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i
  , G = v.forwardRef(function ({ onClick: e, discover: t = `render`, prefetch: n = `none`, relative: r, reloadDocument: i, replace: a, unstable_mask: o, state: s, target: c, to: l, preventScrollReset: u, viewTransition: d, unstable_defaultShouldRevalidate: f, ...p }, m) {
    let { basename: h, navigator: g, unstable_useTransitions: _ } = v.useContext(R)
      , y = typeof l == `string` && sn.test(l)
      , b = Me(l, h);
    l = b.to;
    let x = Ke(l, {
      relative: r
    })
      , S = H()
      , C = null;
    if (o) {
      let e = Se(o, [], S.unstable_mask ? S.unstable_mask.pathname : `/`, !0);
      h !== `/` && (e.pathname = e.pathname === `/` ? h : F([h, e.pathname])),
        C = g.createHref(e)
    }
    let [w, T, E] = Zt(n, p)
      , D = mn(l, {
        replace: a,
        unstable_mask: o,
        state: s,
        target: c,
        preventScrollReset: u,
        relative: r,
        viewTransition: d,
        unstable_defaultShouldRevalidate: f,
        unstable_useTransitions: _
      });
    function O(t) {
      e && e(t),
        t.defaultPrevented || D(t)
    }
    let ee = !(b.isExternal || i)
      , k = v.createElement(`a`, {
        ...p,
        ...E,
        href: (ee ? C : void 0) || b.absoluteURL || x,
        onClick: ee ? O : e,
        ref: nn(m, T),
        target: c,
        "data-discover": !y && t === `render` ? `true` : void 0
      });
    return w && !y ? v.createElement(v.Fragment, null, k, v.createElement(Qt, {
      page: x
    })) : k
  });
G.displayName = `Link`;
var cn = v.forwardRef(function ({ "aria-current": e = `page`, caseSensitive: t = !1, className: n = ``, end: r = !1, style: i, to: a, viewTransition: o, children: s, ...c }, l) {
  let u = U(a, {
    relative: c.relative
  })
    , d = H()
    , f = v.useContext(L)
    , { navigator: p, basename: m } = v.useContext(R)
    , h = f != null && wn(u) && o === !0
    , g = p.encodeLocation ? p.encodeLocation(u).pathname : u.pathname
    , _ = d.pathname
    , y = f && f.navigation && f.navigation.location ? f.navigation.location.pathname : null;
  t || (_ = _.toLowerCase(),
    y = y ? y.toLowerCase() : null,
    g = g.toLowerCase()),
    y && m && (y = P(y, m) || y);
  let b = g !== `/` && g.endsWith(`/`) ? g.length - 1 : g.length, x = _ === g || !r && _.startsWith(g) && _.charAt(b) === `/`, S = y != null && (y === g || !r && y.startsWith(g) && y.charAt(g.length) === `/`), C = {
    isActive: x,
    isPending: S,
    isTransitioning: h
  }, w = x ? e : void 0, T;
  T = typeof n == `function` ? n(C) : [n, x ? `active` : null, S ? `pending` : null, h ? `transitioning` : null].filter(Boolean).join(` `);
  let E = typeof i == `function` ? i(C) : i;
  return v.createElement(G, {
    ...c,
    "aria-current": w,
    className: T,
    ref: l,
    style: E,
    to: a,
    viewTransition: o
  }, typeof s == `function` ? s(C) : s)
});
cn.displayName = `NavLink`;
var ln = v.forwardRef(({ discover: e = `render`, fetcherKey: t, navigate: n, reloadDocument: r, replace: i, state: a, method: o = bt, action: s, onSubmit: c, relative: l, preventScrollReset: u, viewTransition: d, unstable_defaultShouldRevalidate: f, ...p }, m) => {
  let { unstable_useTransitions: h } = v.useContext(R)
    , g = _n()
    , _ = vn(s, {
      relative: l
    })
    , y = o.toLowerCase() === `get` ? `get` : `post`
    , b = typeof s == `string` && sn.test(s);
  return v.createElement(`form`, {
    ref: m,
    method: y,
    action: _,
    onSubmit: r ? c : e => {
      if (c && c(e),
        e.defaultPrevented)
        return;
      e.preventDefault();
      let r = e.nativeEvent.submitter
        , s = r?.getAttribute(`formmethod`) || o
        , p = () => g(r || e.currentTarget, {
          fetcherKey: t,
          method: s,
          navigate: n,
          replace: i,
          state: a,
          relative: l,
          preventScrollReset: u,
          viewTransition: d,
          unstable_defaultShouldRevalidate: f
        });
      h && n !== !1 ? v.startTransition(() => p()) : p()
    }
    ,
    ...p,
    "data-discover": !b && e === `render` ? `true` : void 0
  })
}
);
ln.displayName = `Form`;
function un({ getKey: e, storageKey: t, ...n }) {
  let r = v.useContext(Yt)
    , { basename: i } = v.useContext(R)
    , a = H()
    , o = pt();
  Sn({
    getKey: e,
    storageKey: t
  });
  let s = v.useMemo(() => {
    if (!r || !e)
      return null;
    let t = xn(a, o, i, e);
    return t === a.key ? null : t
  }
    , []);
  if (!r || r.isSpaMode)
    return null;
  let c = ((e, t) => {
    if (!window.history.state || !window.history.state.key) {
      let e = Math.random().toString(32).slice(2);
      window.history.replaceState({
        key: e
      }, ``)
    }
    try {
      let n = JSON.parse(sessionStorage.getItem(e) || `{}`)[t || window.history.state.key];
      typeof n == `number` && window.scrollTo(0, n)
    } catch (t) {
      console.error(t),
        sessionStorage.removeItem(e)
    }
  }
  ).toString();
  return v.createElement(`script`, {
    ...n,
    suppressHydrationWarning: !0,
    dangerouslySetInnerHTML: {
      __html: `(${c})(${Ft(JSON.stringify(t || yn))}, ${Ft(JSON.stringify(s))})`
    }
  })
}
un.displayName = `ScrollRestoration`;
function dn(e) {
  return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}
function fn(e) {
  let t = v.useContext(I);
  return S(t, dn(e)),
    t
}
function pn(e) {
  let t = v.useContext(L);
  return S(t, dn(e)),
    t
}
function mn(e, { target: t, replace: n, unstable_mask: r, state: i, preventScrollReset: a, relative: o, viewTransition: s, unstable_defaultShouldRevalidate: c, unstable_useTransitions: l } = {}) {
  let u = Ye()
    , d = H()
    , f = U(e, {
      relative: o
    });
  return v.useCallback(p => {
    if (Dt(p, t)) {
      p.preventDefault();
      let t = n === void 0 ? D(d) === D(f) : n
        , m = () => u(e, {
          replace: t,
          unstable_mask: r,
          state: i,
          preventScrollReset: a,
          relative: o,
          viewTransition: s,
          unstable_defaultShouldRevalidate: c
        });
      l ? v.startTransition(() => m()) : m()
    }
  }
    , [d, u, f, n, r, i, t, e, a, o, s, c, l])
}
var hn = 0
  , gn = () => `__${String(++hn)}__`;
function _n() {
  let { router: e } = fn(`useSubmit`)
    , { basename: t } = v.useContext(R)
    , n = dt()
    , r = e.fetch
    , i = e.navigate;
  return v.useCallback(async (e, a = {}) => {
    let { action: o, method: s, encType: c, formData: l, body: u } = Mt(e, t);
    a.navigate === !1 ? await r(a.fetcherKey || gn(), n, a.action || o, {
      unstable_defaultShouldRevalidate: a.unstable_defaultShouldRevalidate,
      preventScrollReset: a.preventScrollReset,
      formData: l,
      body: u,
      formMethod: a.method || s,
      formEncType: a.encType || c,
      flushSync: a.flushSync
    }) : await i(a.action || o, {
      unstable_defaultShouldRevalidate: a.unstable_defaultShouldRevalidate,
      preventScrollReset: a.preventScrollReset,
      formData: l,
      body: u,
      formMethod: a.method || s,
      formEncType: a.encType || c,
      replace: a.replace,
      state: a.state,
      fromRouteId: n,
      flushSync: a.flushSync,
      viewTransition: a.viewTransition
    })
  }
    , [r, i, t, n])
}
function vn(e, { relative: t } = {}) {
  let { basename: n } = v.useContext(R)
    , r = v.useContext(B);
  S(r, `useFormAction must be used inside a RouteContext`);
  let [i] = r.matches.slice(-1)
    , a = {
      ...U(e || `.`, {
        relative: t
      })
    }
    , o = H();
  if (e == null) {
    a.search = o.search;
    let e = new URLSearchParams(a.search)
      , t = e.getAll(`index`);
    if (t.some(e => e === ``)) {
      e.delete(`index`),
        t.filter(e => e).forEach(t => e.append(`index`, t));
      let n = e.toString();
      a.search = n ? `?${n}` : ``
    }
  }
  return (!e || e === `.`) && i.route.index && (a.search = a.search ? a.search.replace(/^\?/, `?index&`) : `?index`),
    n !== `/` && (a.pathname = a.pathname === `/` ? n : F([n, a.pathname])),
    D(a)
}
var yn = `react-router-scroll-positions`
  , bn = {};
function xn(e, t, n, r) {
  let i = null;
  return r && (i = r(n === `/` ? e : {
    ...e,
    pathname: P(e.pathname, n) || e.pathname
  }, t)),
    i ??= e.key,
    i
}
function Sn({ getKey: e, storageKey: t } = {}) {
  let { router: n } = fn(`useScrollRestoration`)
    , { restoreScrollPosition: r, preventScrollReset: i } = pn(`useScrollRestoration`)
    , { basename: a } = v.useContext(R)
    , o = H()
    , s = pt()
    , c = ft();
  v.useEffect(() => (window.history.scrollRestoration = `manual`,
    () => {
      window.history.scrollRestoration = `auto`
    }
  ), []),
    Cn(v.useCallback(() => {
      if (c.state === `idle`) {
        let t = xn(o, s, a, e);
        bn[t] = window.scrollY
      }
      try {
        sessionStorage.setItem(t || yn, JSON.stringify(bn))
      } catch (e) {
        C(!1, `Failed to save scroll positions in sessionStorage, <ScrollRestoration /> will not work properly (${e}).`)
      }
      window.history.scrollRestoration = `auto`
    }
      , [c.state, e, a, o, s, t])),
    typeof document < `u` && (v.useLayoutEffect(() => {
      try {
        let e = sessionStorage.getItem(t || yn);
        e && (bn = JSON.parse(e))
      } catch { }
    }
      , [t]),
      v.useLayoutEffect(() => {
        let t = n?.enableScrollRestoration(bn, () => window.scrollY, e ? (t, n) => xn(t, n, a, e) : void 0);
        return () => t && t()
      }
        , [n, a, e]),
      v.useLayoutEffect(() => {
        if (r !== !1) {
          if (typeof r == `number`) {
            window.scrollTo(0, r);
            return
          }
          try {
            if (o.hash) {
              let e = document.getElementById(decodeURIComponent(o.hash.slice(1)));
              if (e) {
                e.scrollIntoView();
                return
              }
            }
          } catch {
            C(!1, `"${o.hash.slice(1)}" is not a decodable element ID. The view will not scroll to it.`)
          }
          i !== !0 && window.scrollTo(0, 0)
        }
      }
        , [o, r, i]))
}
function Cn(e, t) {
  let { capture: n } = t || {};
  v.useEffect(() => {
    let t = n == null ? void 0 : {
      capture: n
    };
    return window.addEventListener(`pagehide`, e, t),
      () => {
        window.removeEventListener(`pagehide`, e, t)
      }
  }
    , [e, n])
}
function wn(e, { relative: t } = {}) {
  let n = v.useContext(Le);
  S(n != null, "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");
  let { basename: r } = fn(`useViewTransitionState`)
    , i = U(e, {
      relative: t
    });
  if (!n.isTransitioning)
    return !1;
  let a = P(n.currentLocation.pathname, r) || n.currentLocation.pathname
    , o = P(n.nextLocation.pathname, r) || n.nextLocation.pathname;
  return N(i.pathname, o) != null || N(i.pathname, a) != null
}
var K = l(_(), 1);
function Tn() {
  let e = H();
  return (0,
    K.jsxs)(`div`, {
      className: `relative flex flex-col items-center justify-center h-screen text-center px-4`,
      children: [(0,
        K.jsx)(`h1`, {
          className: `absolute bottom-0 text-9xl md:text-[12rem] font-black text-gray-50 select-none pointer-events-none z-0`,
          children: `404`
        }), (0,
          K.jsxs)(`div`, {
            className: `relative z-10`,
            children: [(0,
              K.jsx)(`h1`, {
                className: `text-xl md:text-2xl font-semibold mt-6`,
                children: `This page has not been generated`
              }), (0,
                K.jsx)(`p`, {
                  className: `mt-2 text-base text-gray-400 font-mono`,
                  children: e.pathname
                }), (0,
                  K.jsx)(`p`, {
                    className: `mt-4 text-lg md:text-xl text-gray-500`,
                    children: `Tell me more about this page, so I can generate it`
                  })]
          })]
    })
}
var En = [{
  label: `Boosting Revenue`,
  value: `2X to 6X`,
  subtitle: `Proven growth results`,
  icon: `ri-bar-chart-grouped-line`
}, {
  label: `Improved Leads`,
  value: `3X to 8X`,
  subtitle: `Quality lead generation`,
  icon: `ri-user-follow-line`
}, {
  label: `Social Media Engagement`,
  value: `4X to 8X`,
  subtitle: `Enhanced audience reach`,
  icon: `ri-share-line`
}, {
  label: `Brand Exposure`,
  value: `100 to 1000%`,
  subtitle: `Massive visibility boost`,
  icon: `ri-eye-line`
}]
  , Dn = [{
    number: `9.4X`,
    description: `Average ROAS across all paid campaigns`
  }, {
    number: `162%`,
    description: `Year-over-Year Growth in Online Revenue`
  }, {
    number: `127%`,
    description: `Growth in High-Intent MQLs (Marketing Qualified Leads)`
  }]
  , On = [`https://readdy.ai/api/search-image?query=A%20professional%20corporate%20logo%20on%20a%20clean%20white%20background%20for%20a%20premium%20health%20and%20wellness%20brand%2C%20modern%20minimalist%20design%20with%20green%20and%20gold%20colors%2C%20vector%20style%2C%20crisp%20edges%2C%20flat%20design&width=200&height=80&seq=1&orientation=landscape`, `https://readdy.ai/api/search-image?query=A%20sleek%20ceramic%20and%20home%20improvement%20brand%20logo%20on%20a%20clean%20white%20background%2C%20modern%20geometric%20design%20with%20earthy%20brown%20and%20terracotta%20tones%2C%20professional%20corporate%20identity%2C%20flat%20vector&width=200&height=80&seq=2&orientation=landscape`, `https://readdy.ai/api/search-image?query=A%20modern%20technology%20startup%20logo%20on%20a%20clean%20white%20background%2C%20minimalist%20abstract%20geometric%20design%20with%20blue%20and%20orange%20gradient%20colors%2C%20professional%20SaaS%20company%20branding%20style%2C%20flat%20design&width=200&height=80&seq=3&orientation=landscape`, `https://readdy.ai/api/search-image?query=A%20professional%20insurance%20and%20finance%20company%20logo%20on%20a%20clean%20white%20background%2C%20modern%20shield%20or%20checkmark%20symbol%20with%20navy%20blue%20and%20silver%20colors%2C%20trustworthy%20corporate%20design%2C%20flat%20vector&width=200&height=80&seq=4&orientation=landscape`, `https://readdy.ai/api/search-image?query=A%20travel%20and%20tourism%20brand%20logo%20on%20a%20clean%20white%20background%2C%20stylized%20airplane%20or%20compass%20design%20with%20vibrant%20orange%20and%20teal%20colors%2C%20modern%20holiday%20company%20identity%2C%20flat%20vector%20illustration&width=200&height=80&seq=5&orientation=landscape`, `https://readdy.ai/api/search-image?query=A%20healthcare%20and%20medical%20services%20logo%20on%20a%20clean%20white%20background%2C%20modern%20cross%20or%20heartbeat%20symbol%20with%20soft%20blue%20and%20white%20colors%2C%20clean%20professional%20medical%20branding%20design%2C%20flat%20vector&width=200&height=80&seq=6&orientation=landscape`]
  , kn = [`https://readdy.ai/api/search-image?query=A%20construction%20and%20building%20materials%20brand%20logo%20on%20a%20clean%20white%20background%2C%20modern%20brick%20or%20tile%20pattern%20design%20with%20red%20and%20gray%20colors%2C%20professional%20industrial%20corporate%20identity%2C%20flat%20vector&width=200&height=80&seq=7&orientation=landscape`, `https://readdy.ai/api/search-image?query=A%20smart%20home%20technology%20and%20automation%20brand%20logo%20on%20a%20clean%20white%20background%2C%20modern%20house%20with%20wifi%20symbol%20design%2C%20sleek%20dark%20gray%20and%20cyan%20colors%2C%20professional%20tech%20branding%2C%20flat%20vector&width=200&height=80&seq=8&orientation=landscape`, `https://readdy.ai/api/search-image?query=A%20boutique%20hotel%20and%20hospitality%20brand%20logo%20on%20a%20clean%20white%20background%2C%20elegant%20building%20silhouette%20with%20gold%20and%20burgundy%20colors%2C%20luxury%20accommodation%20identity%2C%20sophisticated%20flat%20vector%20design&width=200&height=80&seq=9&orientation=landscape`, `https://readdy.ai/api/search-image?query=A%20bathroom%20renovation%20and%20home%20services%20logo%20on%20a%20clean%20white%20background%2C%20modern%20water%20droplet%20or%20tile%20design%20with%20aqua%20blue%20and%20silver%20colors%2C%20clean%20professional%20plumbing%20branding%2C%20flat%20vector&width=200&height=80&seq=10&orientation=landscape`, `https://readdy.ai/api/search-image?query=A%20smart%20home%20blinds%20and%20interior%20design%20logo%20on%20a%20clean%20white%20background%2C%20stylized%20window%20shade%20symbol%20with%20charcoal%20and%20cream%20colors%2C%20modern%20minimalist%20home%20decor%20branding%2C%20flat%20vector&width=200&height=80&seq=11&orientation=landscape`, `https://readdy.ai/api/search-image?query=A%20creative%20digital%20agency%20and%20media%20production%20logo%20on%20a%20clean%20white%20background%2C%20abstract%20camera%20or%20play%20button%20design%20with%20purple%20and%20white%20colors%2C%20modern%20entertainment%20branding%2C%20flat%20vector&width=200&height=80&seq=12&orientation=landscape`]
  , An = {
    title: `Marketing Solutions`,
    badge: `Marketing`,
    description: `We help brands build stronger search visibility, attract high-intent traffic, and generate predictable leads with smart, data-powered digital strategies. KeksinTech creates customised growth solutions that strengthen your online presence and support long-term business success.`,
    coreServices: [`SEO Services`, `Local SEO`, `Ecommerce SEO`, `Amazon SEO`, `Google Map Marketing`, `Social Media Marketing`, `PPC Advertising`, `Bing Ads Management`, `Meta Ads`],
    tools: [`Google Analytics`, `Google Search Console`, `Heatmap Analysis`, `AHREFs`, `SEMRUSH`, `Screamingfrog`, `Meta Business Suite`, `Hootsuite`],
    image: `https://readdy.ai/api/search-image?query=A%20vibrant%20digital%20marketing%20workspace%20with%20multiple%20computer%20screens%20showing%20colorful%20analytics%20dashboards%2C%20social%20media%20growth%20graphs%2C%20and%20SEO%20metrics%2C%20modern%20bright%20office%20environment%20with%20warm%20orange%20accent%20lighting%2C%20professional%20business%20photography%2C%20high%20quality&width=600&height=400&seq=13&orientation=landscape`
  }
  , jn = {
    title: `Branding Solutions`,
    badge: `Branding`,
    description: `We help businesses communicate their value, create a strong visual identity, and build trust through consistent branding. From shaping audience perception to strengthening long-term recall, we ensure your brand stands out with confidence.`,
    coreServices: [`Online Reputation Management`, `Content Marketing`, `Review Management`, `Rebranding`, `Logo Designing`, `Creative Graphic Design`, `Crisis Management`],
    tools: [`Adobe Creative Cloud`, `SEMrush`, `Brand Monitoring`, `Google Alerts`, `Brand Mention`, `Brandwatch`, `Screamingfrog`, `Trustpilot`, `Hootsuite`, `Canva`],
    image: `https://readdy.ai/api/search-image?query=A%20creative%20branding%20and%20design%20studio%20with%20brand%20identity%20materials%20spread%20on%20a%20modern%20desk%2C%20including%20logo%20sketches%2C%20color%20palette%20swatches%2C%20and%20business%20cards%2C%20warm%20natural%20lighting%20from%20window%2C%20professional%20overhead%20flat%20lay%20photography%2C%20high%20quality&width=600&height=400&seq=14&orientation=landscape`
  }
  , Mn = {
    title: `Website & App Development`,
    badge: `Website / Apps`,
    description: `Create fast, modern, and user-friendly websites or apps. We design and build digital platforms that look great, perform smoothly, and turn visitors into customers. Every element is optimized for growth and scalability.`,
    coreServices: [`Website Design`, `Website Development`, `App Store Marketing`, `UI/UX Design`, `Custom Web Applications`, `Mobile App Development`, `Shopify Development`],
    tools: [`PHP`, `Adobe Commerce`, `WooCommerce`, `PrestaShop`, `Drupal`, `Flutter`, `React Native`, `Java`, `Shopify`, `React`, `Angular`],
    image: `https://readdy.ai/api/search-image?query=A%20modern%20website%20development%20setup%20with%20programming%20code%20on%20multiple%20ultrawide%20monitors%2C%20mobile%20app%20prototypes%20on%20tablet%2C%20and%20UI%20wireframes%20on%20paper%2C%20sleek%20dark%20themed%20developer%20workspace%20with%20subtle%20neon%20accents%2C%20professional%20tech%20photography%2C%20high%20quality&width=600&height=400&seq=15&orientation=landscape`
  }
  , Nn = [{
    number: `01`,
    title: `Not Getting Results from Your Marketing`,
    description: `You may be running campaigns, posting content, or boosting ads, but the traffic is not turning into leads or sales. We help fix the gaps that stop your marketing from performing.`,
    badge: `Boost ROI by 250%`,
    icon: `ri-bar-chart-line`
  }, {
    number: `02`,
    title: `Getting Traffic, But Not Leads`,
    description: `Your website may get visitors, but if they aren't converting, you're missing qualified inquiries, sales, and real business results. We optimise your funnel to turn interest into action.`,
    badge: `3x Conversion Rate`,
    icon: `ri-user-unfollow-line`
  }, {
    number: `03`,
    title: `No Clear Digital Strategy`,
    description: `Trying SEO, social media, paid ads, or content without a plan leads to wasted effort and slow progress. We create data-driven, goal-oriented strategies that guide your long-term growth.`,
    badge: `Strategic Clarity`,
    icon: `ri-route-line`
  }, {
    number: `04`,
    title: `Low Visibility in AI-Powered Search`,
    description: `AI platforms are reshaping how customers discover brands. If your business is not optimised for AI-driven search & LLM visibility, you risk being overlooked. We ensure your brand stays visible.`,
    badge: `AI-Ready Brand`,
    icon: `ri-robot-line`
  }]
  , Pn = [{
    id: `travel`,
    label: `Travel Industry`,
    icon: `ri-plane-line`,
    client: `EASE TRAVELS | USA & INDIA`,
    challenge: `Over-reliance on OTAs (72%) increased commission costs. Organic traffic stalled at 18K/month, while paid ads delivered a weak 1.4x ROAS, limiting scalable growth.`,
    solution: `Destination-based search strategy, high-conversion landing pages for US travellers, Performance Max with Meta retargeting, and GA4-driven conversion tracking.`,
    image: `https://readdy.ai/api/search-image?query=A%20stunning%20tropical%20travel%20destination%20landscape%20with%20pristine%20white%20sand%20beach%2C%20crystal%20clear%20turquoise%20ocean%20water%2C%20tall%20green%20palm%20trees%20swaying%2C%20golden%20hour%20sunset%20lighting%2C%20professional%20tourism%20and%20vacation%20photography%2C%20vibrant%20saturated%20colors%2C%20high%20quality&width=600&height=400&seq=16&orientation=landscape`,
    metrics: [{
      value: `+189%`,
      label: `Organic Traffic`,
      change: `18K → 52K/month`,
      icon: `ri-bar-chart-line`
    }, {
      value: `+259%`,
      label: `Direct Bookings`,
      change: `320 → 1,150/month`,
      icon: `ri-calendar-check-line`
    }, {
      value: `4.1x`,
      label: `Paid Ads ROAS`,
      change: `from 1.4x`,
      icon: `ri-money-dollar-circle-line`
    }, {
      value: `3.5x`,
      label: `Revenue Growth`,
      change: `OTA dependency → 38%`,
      icon: `ri-arrow-up-line`
    }],
    resultBadge: `3.5× Revenue Growth & OTA dependency reduced to 38%`
  }, {
    id: `ecommerce`,
    label: `E-commerce`,
    icon: `ri-shopping-cart-line`,
    client: `THREAD CO. | UK & CANADA`,
    challenge: `Despite steady traffic, conversions remained low at 0.9% with 74% cart abandonment. Weak branded search presence and inefficient paid spend limited scalable revenue growth.`,
    solution: `Funnel-based SEO across category and product intent, Google Shopping restructuring, site speed and checkout UX optimization, supported by email and paid retargeting loops.`,
    image: `https://readdy.ai/api/search-image?query=A%20modern%20ecommerce%20fashion%20boutique%20store%20interior%20with%20neatly%20arranged%20designer%20clothing%20on%20racks%20and%20shelves%2C%20minimalist%20retail%20space%20with%20warm%20ambient%20lighting%2C%20professional%20commercial%20product%20photography%2C%20clean%20and%20organized%2C%20high%20quality&width=600&height=400&seq=17&orientation=landscape`,
    metrics: [{
      value: `3x`,
      label: `Conversion Rate`,
      change: `0.9% → 2.7%`,
      icon: `ri-percent-line`
    }, {
      value: `3.0x`,
      label: `Monthly Revenue`,
      change: `£68K → £210K`,
      icon: `ri-bar-chart-line`
    }, {
      value: `5.3x`,
      label: `Paid ROAS`,
      change: `up from 2.2x`,
      icon: `ri-advertisement-line`
    }, {
      value: `49%`,
      label: `Cart Abandonment`,
      change: `reduced from 74%`,
      icon: `ri-shopping-cart-line`
    }],
    resultBadge: `Conversion rate tripled with 3.0x revenue growth`
  }, {
    id: `b2b`,
    label: `B2B Sales`,
    icon: `ri-exchange-line`,
    client: `FOAM INDUSTRIES | INDIA & DUBAI`,
    challenge: `The website functioned only as a brochure with zero inbound leads. Sales relied heavily on exhibitions and referrals, limiting international reach and slowing the sales cycle.`,
    solution: `High-intent B2B keyword targeting, industry-specific landing pages, LinkedIn ABM campaigns for procurement decision-makers, and CRM-led lead scoring.`,
    image: `https://readdy.ai/api/search-image?query=A%20professional%20B2B%20business%20meeting%20scene%20in%20a%20modern%20glass%20conference%20room%20with%20executives%20shaking%20hands%20over%20a%20signed%20contract%20document%2C%20contemporary%20corporate%20office%20with%20panoramic%20city%20skyline%20view%20through%20windows%2C%20high%20quality%20photography&width=600&height=400&seq=18&orientation=landscape`,
    metrics: [{
      value: `48-62`,
      label: `Qualified Leads/Month`,
      change: `from 0-3`,
      icon: `ri-user-line`
    }, {
      value: `65%`,
      label: `SQL Conversion`,
      change: `high-intent inquiries`,
      icon: `ri-percent-line`
    }, {
      value: `₹2,100`,
      label: `Cost Per Lead`,
      change: `highly efficient`,
      icon: `ri-coins-line`
    }, {
      value: `₹3.8 Cr`,
      label: `Pipeline Generated`,
      change: `6 deals/month`,
      icon: `ri-bar-chart-line`
    }],
    resultBadge: `₹3.8 Cr pipeline with 6 deals/month`
  }, {
    id: `photography`,
    label: `Photography`,
    icon: `ri-camera-line`,
    client: `FRAME STUDIOS | USA`,
    challenge: `Bookings were inconsistent and heavily Instagram-dependent. Low Google visibility restricted local discovery and made revenue unpredictable.`,
    solution: `Local SEO and Google Business optimization, portfolio-driven landing pages, wedding and corporate photography ad funnels, supported by WhatsApp and form automation.`,
    image: `https://readdy.ai/api/search-image?query=A%20professional%20wedding%20photographer%20at%20work%20outdoors%20during%20golden%20hour%2C%20holding%20a%20professional%20DSLR%20camera%2C%20beautiful%20natural%20bokeh%20background%20with%20warm%20sunset%20light%2C%20artistic%20and%20creative%20photography%20portrait%20style%2C%20high%20quality&width=600&height=400&seq=19&orientation=landscape`,
    metrics: [{
      value: `32-38`,
      label: `Bookings/Month`,
      change: `from 8-10`,
      icon: `ri-calendar-check-line`
    }, {
      value: `65`,
      label: `Organic Leads/Month`,
      change: `from 12`,
      icon: `ri-user-line`
    }, {
      value: `$28`,
      label: `Cost Per Lead`,
      change: `down from $92`,
      icon: `ri-money-dollar-circle-line`
    }, {
      value: `4x`,
      label: `Booking Growth`,
      change: `70% organic contribution`,
      icon: `ri-bar-chart-line`
    }],
    resultBadge: `4× booking growth with 70% organic contribution`
  }, {
    id: `education`,
    label: `Education`,
    icon: `ri-graduation-cap-line`,
    client: `SKILLS ACADEMY | INDIA & UK`,
    challenge: `Despite high traffic, enrollments remained low due to funnel drop-offs and poor lead quality, resulting in high acquisition costs and inefficient growth.`,
    solution: `Course-intent keyword mapping, webinar-led and lead magnet funnels, stage-based retargeting, and funnel optimisation using heatmap insights.`,
    image: `https://readdy.ai/api/search-image?query=A%20modern%20online%20education%20classroom%20setting%20with%20diverse%20students%20learning%20on%20laptops%2C%20large%20digital%20whiteboard%20showing%20course%20content%20and%20charts%2C%20bright%20and%20inspiring%20academic%20university%20environment%20with%20natural%20light%2C%20high%20quality%20photography&width=600&height=400&seq=20&orientation=landscape`,
    metrics: [{
      value: `₹420`,
      label: `Cost Per Lead`,
      change: `down from ₹1,450`,
      icon: `ri-money-rupee-circle-line`
    }, {
      value: `410`,
      label: `Monthly Enrollments`,
      change: `from 120`,
      icon: `ri-user-line`
    }, {
      value: `3.9%`,
      label: `Conversion Rate`,
      change: `up from 1.2%`,
      icon: `ri-percent-line`
    }, {
      value: `240%`,
      label: `Revenue Growth`,
      change: `improved lead quality`,
      icon: `ri-bar-chart-line`
    }],
    resultBadge: `410 monthly enrollments with 240% revenue growth`
  }, {
    id: `saas`,
    label: `SaaS`,
    icon: `ri-cloud-line`,
    client: `CLOUD | USA`,
    challenge: `Paid campaigns were inefficient, burning budget with low-quality demos. SEO had no meaningful contribution, and demo-to-paid conversion remained weak, limiting predictable ARR growth.`,
    solution: `BOFU keyword targeting, high-intent comparison pages, demo funnel optimization, and aligned paid–organic acquisition strategy.`,
    image: `https://readdy.ai/api/search-image?query=A%20futuristic%20cloud%20computing%20and%20SaaS%20technology%20concept%20visualization%20with%20abstract%20floating%20data%20points%2C%20holographic%20application%20dashboards%2C%20and%20connected%20network%20nodes%2C%20blue%20and%20white%20futuristic%20tech%20aesthetic%20on%20dark%20background%2C%20high%20quality%20digital%20art&width=600&height=400&seq=21&orientation=landscape`,
    metrics: [{
      value: `310`,
      label: `Demos/Month`,
      change: `up from 95`,
      icon: `ri-computer-line`
    }, {
      value: `$420`,
      label: `CAC`,
      change: `down from $1,180`,
      icon: `ri-money-dollar-circle-line`
    }, {
      value: `21%`,
      label: `Demo-to-Paid`,
      change: `from 8%`,
      icon: `ri-percent-line`
    }, {
      value: `+$1.2M`,
      label: `ARR Impact`,
      change: `predictable growth`,
      icon: `ri-bar-chart-line`
    }],
    resultBadge: `+$1.2M ARR with predictable growth`
  }, {
    id: `healthcare`,
    label: `Healthcare`,
    icon: `ri-heart-pulse-line`,
    client: `CLINICS | INDIA & DUBAI`,
    challenge: `Low online trust and weak reviews limited patient acquisition in a highly competitive market, resulting in high booking costs and heavy walk-in dependence.`,
    solution: `Google reviews and ORM strategy, location-wise landing pages, appointment-focused ad campaigns, and call tracking with performance analytics.`,
    image: `https://readdy.ai/api/search-image?query=A%20modern%20healthcare%20clinic%20interior%20with%20friendly%20doctors%20and%20nurses%20providing%20patient%20care%2C%20clean%20white%20medical%20environment%20with%20state%20of%20the%20art%20diagnostic%20equipment%2C%20bright%20sterile%20lighting%2C%20professional%20hospital%20and%20medical%20photography%2C%20high%20quality&width=600&height=400&seq=22&orientation=landscape`,
    metrics: [{
      value: `4.8★`,
      label: `Review Rating`,
      change: `trust-led scaling`,
      icon: `ri-star-line`
    }, {
      value: `285`,
      label: `Patient Bookings/Month`,
      change: `significant growth`,
      icon: `ri-user-line`
    }, {
      value: `-60%`,
      label: `Booking Cost`,
      change: `reduced significantly`,
      icon: `ri-money-dollar-circle-line`
    }, {
      value: `75%`,
      label: `Online Acquisition`,
      change: `from walk-in dependence`,
      icon: `ri-bar-chart-line`
    }],
    resultBadge: `Scaled patient acquisition through trust-led digital presence`
  }, {
    id: `local`,
    label: `Local Service`,
    icon: `ri-map-pin-line`,
    client: `MOLD SOLUTIONS | USA`,
    challenge: `Lead generation relied heavily on referrals with poor Google Maps visibility. High ad CPCs delivered low call volume, limiting emergency job bookings.`,
    solution: `Local SEO targeting emergency-intent keywords, service-area Google Business optimization, call-only and local service ads, supported by heatmap and call tracking.`,
    image: `https://readdy.ai/api/search-image?query=A%20friendly%20local%20home%20service%20professional%20wearing%20a%20branded%20uniform%20and%20holding%20tools%2C%20standing%20confidently%20in%20front%20of%20a%20white%20service%20van%20in%20a%20sunny%20suburban%20neighborhood%2C%20approachable%20professional%20portrait%20style%2C%20high%20quality%20photography&width=600&height=400&seq=23&orientation=landscape`,
    metrics: [{
      value: `120-145`,
      label: `Calls/Month`,
      change: `from 25-30`,
      icon: `ri-phone-line`
    }, {
      value: `Top 3`,
      label: `Google Maps Rankings`,
      change: `from page 2-3`,
      icon: `ri-map-pin-line`
    }, {
      value: `$48`,
      label: `Cost Per Lead`,
      change: `down from $180`,
      icon: `ri-money-dollar-circle-line`
    }, {
      value: `4.5x`,
      label: `Booked Jobs`,
      change: `emergency remediation`,
      icon: `ri-bar-chart-line`
    }],
    resultBadge: `Dominated local search to drive emergency service demand`
  }, {
    id: `construction`,
    label: `Construction`,
    icon: `ri-building-line`,
    client: `PROJECTS | UK`,
    challenge: `The website generated inquiries but lacked qualified leads, resulting in long sales cycles, low close rates, and time spent on low-value projects. Visibility for commercial contractor searches was weak.`,
    solution: `Project-value-based keyword segmentation, construction-type landing pages, high-intent Google and LinkedIn ads, and CRM-driven lead qualification logic.`,
    image: `https://readdy.ai/api/search-image?query=A%20large%20modern%20construction%20site%20with%20towering%20cranes%20and%20steel%20building%20framework%2C%20construction%20workers%20in%20bright%20orange%20safety%20gear%20and%20hard%20hats%2C%20clear%20blue%20sky%20background%2C%20professional%20industrial%20and%20engineering%20photography%2C%20high%20quality&width=600&height=400&seq=24&orientation=landscape`,
    metrics: [{
      value: `72%`,
      label: `Lead Qualification Rate`,
      change: `from 38%`,
      icon: `ri-percent-line`
    }, {
      value: `65`,
      label: `Leads/Month`,
      change: `up from 18`,
      icon: `ri-user-line`
    }, {
      value: `£95`,
      label: `Cost Per Qualified Lead`,
      change: `down from £310`,
      icon: `ri-coins-line`
    }, {
      value: `£240K`,
      label: `Avg Project Value`,
      change: `up from £85K`,
      icon: `ri-bar-chart-line`
    }],
    resultBadge: `Attracted higher-value construction opportunities`
  }, {
    id: `realestate`,
    label: `Real Estate`,
    icon: `ri-home-line`,
    client: `REAL ESTATE | CANADA`,
    challenge: `The website generated inquiries but lacked qualified buyers and sellers, resulting in longer deal cycles, lower conversion rates, and time spent on unqualified prospects. Visibility for high-intent property searches and local real estate queries was limited.`,
    solution: `Intent-based keyword segmentation, property-type and location-specific landing pages, high-conversion Google and social media ads, and CRM-driven lead qualification and nurturing workflows.`,
    image: `https://readdy.ai/api/search-image?query=A%20luxury%20modern%20real%20estate%20property%20exterior%20with%20a%20beautiful%20two%20story%20house%2C%20manicured%20green%20lawn%2C%20and%20colorful%20sunset%20sky%20in%20background%2C%20professional%20architectural%20photography%20for%20property%20listing%20and%20home%20sale%2C%20high%20quality&width=600&height=400&seq=25&orientation=landscape`,
    metrics: [{
      value: `$24`,
      label: `Cost Per Lead`,
      change: `down from $72`,
      icon: `ri-money-dollar-circle-line`
    }, {
      value: `11-14`,
      label: `Closings/Month`,
      change: `up from 3-4`,
      icon: `ri-exchange-line`
    }, {
      value: `165`,
      label: `Leads/Month`,
      change: `from 45`,
      icon: `ri-user-line`
    }, {
      value: `42%`,
      label: `Portal Dependency`,
      change: `reduced from 78%`,
      icon: `ri-bar-chart-line`
    }],
    resultBadge: `Reduced portal dependency by building direct buyer demand`
  }]
  , Fn = [{
    name: `Ecommerce`,
    icon: `ri-shopping-bag-line`
  }, {
    name: `Real Estate`,
    icon: `ri-home-line`
  }, {
    name: `Healthcare`,
    icon: `ri-hospital-line`
  }, {
    name: `Fashion & Apparel`,
    icon: `ri-t-shirt-line`
  }, {
    name: `Jewelry & Luxury Brands`,
    icon: `ri-vip-diamond-line`
  }, {
    name: `Automotive`,
    icon: `ri-car-line`
  }, {
    name: `B2B Brand`,
    icon: `ri-building-2-line`
  }, {
    name: `Home Services`,
    icon: `ri-tools-line`
  }, {
    name: `Consumer Goods`,
    icon: `ri-archive-line`
  }, {
    name: `Education & EdTech`,
    icon: `ri-graduation-cap-line`
  }, {
    name: `Manufacturing`,
    icon: `ri-settings-line`
  }, {
    name: `D2C Brands`,
    icon: `ri-store-line`
  }, {
    name: `SaaS & Technology`,
    icon: `ri-macbook-line`
  }, {
    name: `Food & Beverage`,
    icon: `ri-restaurant-line`
  }, {
    name: `Finance`,
    icon: `ri-bank-card-line`
  }]
  , In = [{
    title: `Omnichannel Digital Visibility`,
    content: `At KeksinTech, the best digital marketing company, we make sure your brand is easy to find across all major online platforms. We help you stay visible on Google Search, Google Maps, social media channels, PPC ads, Amazon, AI-powered platforms, LLM-based search and through content and reputation-building channels. This gives your brand a strong and consistent presence wherever your audience is active.`
  }, {
    title: `High-Intent MQLs (Marketing Qualified Leads)`,
    content: `Traffic alone does not help a business grow. You need people who are genuinely interested in what you offer. As the best digital marketing agency in India, KeksinTech focuses on generating high-intent MQLs, helping you connect with leads who are more likely to become paying customers.`
  }, {
    title: `Performance-Driven Results`,
    content: `At KeksinTech, we focus on results that truly matter for your business. As the best digital marketing company, we design strategies that are guided by data, performance insights and real user behavior. Our goal is not just to run campaigns but to ensure every effort contributes to measurable growth.`
  }, {
    title: `Guaranteed ROAS (Based on Industry and Budget)*`,
    content: `As the best digital performance marketing agency, we set clear performance benchmarks and work toward delivering a guaranteed ROAS (Return on Ad Spend) that aligns with your industry and budget. This guarantees that your investment is aligned with transparent performance goals and proven results.`
  }, {
    title: `LLM-Optimized Search and Brand Visibility`,
    content: `As search behaviour shifts toward AI and large language models (LLMs), brands must be discoverable beyond traditional search engines. At KeksinTech, the best digital marketing agency, we help your business stay visible across AI-driven platforms like ChatGPT, Gemini, Perplexity, Copilot and AI Overview summaries where customers now look for answers, recommendations and solutions.`
  }]
  , q = [{
    name: `Sanjiv Nanda`,
    position: `Director, Smarthead Consulting`,
    avatar: `https://readdy.ai/api/search-image?query=A%20professional%20headshot%20portrait%20of%20a%20confident%20Indian%20businessman%20in%20his%20forties%20wearing%20a%20tailored%20navy%20blue%20suit%20and%20tie%2C%20warm%20genuine%20smile%2C%20clean%20neutral%20gray%20studio%20background%2C%20corporate%20executive%20photography%20style%2C%20high%20quality%20portrait&width=150&height=150&seq=26&orientation=squarish`,
    text: `I, Sanjiv Nanda, Director of Smarthead Consulting wish to record my appreciation and acknowledgment, for KeksinTech team. The company has given excellent services to our clients in the sphere of making websites for our Real Estate Clients and Defence Sector Clients in record time and at very reasonable costs.`,
    stars: 5
  }, {
    name: `Ray Adams`,
    position: `MD, Alliant Web`,
    avatar: `https://readdy.ai/api/search-image?query=A%20professional%20headshot%20portrait%20of%20a%20middle%20aged%20Caucasian%20businessman%20with%20modern%20rectangular%20glasses%2C%20friendly%20approachable%20expression%2C%20wearing%20a%20dark%20blazer%20over%20a%20light%20shirt%2C%20clean%20gray%20studio%20background%2C%20corporate%20photography%2C%20high%20quality&width=150&height=150&seq=27&orientation=squarish`,
    text: `Thank you for a great experience in working on this project to a successful completion. Your pricing matched the value we received. The site is beautiful and functional and has already received response from those looking for our services.`,
    stars: 5
  }, {
    name: `Kristin & Jared`,
    position: `Clients, Digital Marketing`,
    avatar: `https://readdy.ai/api/search-image?query=A%20professional%20headshot%20portrait%20of%20a%20smiling%20young%20professional%20couple%20standing%20together%2C%20both%20in%20smart%20business%20casual%20attire%2C%20warm%20friendly%20expressions%2C%20clean%20white%20studio%20background%20with%20soft%20natural%20lighting%2C%20corporate%20photography%2C%20high%20quality&width=150&height=150&seq=28&orientation=squarish`,
    text: `Our experience with KeksinTech has been incredible - they have surpassed expectations with great quality, whether that is design work, SEO work and development work. Their hard work, dedication and commitment to delivering exceptional quality have really surpassed our expectations.`,
    stars: 5
  }]
  , Ln = [{
    question: `How do I get started with digital marketing at KeksinTech?`,
    answer: `Getting started with the best digital marketing agency, KeksinTech, is simple. Book a free consultation with our experts to discuss your business goals, target audience, and challenges. We then recommend a strategy tailored to your objectives and start executing a structured plan for measurable growth.`
  }, {
    question: `How is your performance-driven strategy different from other agencies?`,
    answer: `Unlike other digital marketing agencies, we build strategies based on data, past learnings, and realistic business goals. Our focus is performance that scales over time, not just flashy dashboards.`
  }, {
    question: `How do I know which digital marketing channels are right for my business?`,
    answer: `We evaluate business goals, customer behaviour, competition, and budget to select the right channels. Some businesses benefit from search visibility, others from content or social. We recommend channels based on results, not trends.`
  }, {
    question: `How do AI and LLMs improve digital marketing performance?`,
    answer: `AI and LLMs like ChatGPT and Gemini improve targeting, reach, and high-intent traffic. KeksinTech leverages these tools to enhance search visibility, content engagement, and overall marketing performance.`
  }, {
    question: `What KPIs do you track in performance marketing campaigns?`,
    answer: `We focus on ROI, ROAS, efficiency, conversion quality, cost optimization, and long-term growth impact. Our reports provide actionable insights beyond numbers.`
  }, {
    question: `Can performance marketing work with a limited budget?`,
    answer: `Small budgets limit testing and optimization. Performance marketing works best with sufficient data to make informed decisions.`
  }, {
    question: `Do you support LLM-based search visibility like ChatGPT and Gemini?`,
    answer: `Yes. We integrate LLM visibility into your digital strategy, ensuring discoverability across AI-driven search platforms.`
  }, {
    question: `How much does digital marketing cost?`,
    answer: `Our services typically start at $2,000/month. The final cost depends on business goals, channels, competition, and strategy depth. We deliver customized strategies for long-term impact.`
  }]
  , Rn = [{
    title: `Digital Marketing Strategy for 2026`,
    image: `https://readdy.ai/api/search-image?query=A%20futuristic%20digital%20marketing%20strategy%20concept%20illustration%20with%20holographic%20floating%20graphs%2C%20artificial%20intelligence%20icons%2C%20and%20advanced%20data%20analytics%20visualizations%20hovering%20above%20a%20modern%20laptop%2C%20neon%20orange%20and%20dark%20tech%20background%2C%20creative%20forward%20looking%20digital%20art%2C%20high%20quality&width=400&height=300&seq=29&orientation=landscape`,
    date: `Published on December 17th, 2025`,
    link: `#`
  }, {
    title: `Top Digital Marketing Companies in India 2026`,
    image: `https://readdy.ai/api/search-image?query=A%20diverse%20team%20of%20digital%20marketing%20professionals%20collaborating%20together%20in%20a%20modern%20bright%20open%20plan%20office%20space%2C%20multiple%20computer%20screens%20showing%20colorful%20campaign%20dashboards%20and%20charts%2C%20energetic%20and%20productive%20creative%20agency%20atmosphere%2C%20high%20quality%20photography&width=400&height=300&seq=30&orientation=landscape`,
    date: `December 22nd, 2025`,
    link: `#`
  }, {
    title: `Digital Marketing for Higher Education`,
    image: `https://readdy.ai/api/search-image?query=A%20modern%20university%20campus%20library%20with%20students%20using%20laptops%20and%20tablets%20for%20online%20learning%20and%20digital%20education%2C%20bookshelves%20and%20modern%20furniture%2C%20bright%20inspiring%20academic%20environment%20with%20large%20windows%20and%20natural%20light%2C%20high%20quality%20photography&width=400&height=300&seq=31&orientation=landscape`,
    date: `Published on November 5th, 2024`,
    link: `#`
  }]
  , zn = [{
    label: `Services`,
    href: `#`,
    mega: !0,
    columns: [{
      title: `Marketing`,
      links: [{
        label: `Best SEO Company`,
        href: `/seo-services`
      }, {
        label: `SEO Services`,
        href: `/seo-services`
      }, {
        label: `Local SEO`,
        href: `/seo-services`
      }, {
        label: `Ecommerce SEO`,
        href: `/seo-services`
      }, {
        label: `Amazon SEO`,
        href: `/seo-services`
      }, {
        label: `Apps Marketing`,
        href: `/social-media-services`
      }, {
        label: `Organic Social`,
        href: `/social-media-services`
      }, {
        label: `Social Media Marketing`,
        href: `/social-media-services`
      }]
    }, {
      title: `Paid Advertising`,
      links: [{
        label: `PPC Ads`,
        href: `/ppc-services`
      }, {
        label: `Meta Ads`,
        href: `/ppc-services`
      }, {
        label: `Instagram Ads`,
        href: `/ppc-services`
      }, {
        label: `Ecommerce PPC`,
        href: `/ppc-services`
      }, {
        label: `Bing Ads`,
        href: `/ppc-services`
      }, {
        label: `Conversion Optimization`,
        href: `/ppc-services`
      }]
    }, {
      title: `Development`,
      links: [{
        label: `Web Development`,
        href: `/web-development`
      }, {
        label: `WordPress`,
        href: `/web-development`
      }, {
        label: `PHP`,
        href: `/web-development`
      }, {
        label: `CMS`,
        href: `/web-development`
      }, {
        label: `Shopify`,
        href: `/web-development`
      }, {
        label: `Magento`,
        href: `/web-development`
      }, {
        label: `Asp .Net`,
        href: `/web-development`
      }, {
        label: `Laravel`,
        href: `/web-development`
      }]
    }, {
      title: `Branding`,
      links: [{
        label: `Brand Management`,
        href: `/branding-services`
      }, {
        label: `Logo Design`,
        href: `/branding-services`
      }, {
        label: `Packaging Design`,
        href: `/branding-services`
      }, {
        label: `Brand Identity`,
        href: `/branding-services`
      }, {
        label: `Graphic Design`,
        href: `/branding-services`
      }, {
        label: `Brand Guidelines`,
        href: `/branding-services`
      }]
    }]
  }, {
    label: `White Label`,
    href: `/white-label`,
    dropdown: [{
      label: `White Label SEO`,
      href: `/white-label`
    }, {
      label: `White Label PPC`,
      href: `/white-label`
    }, {
      label: `White Label Social Media`,
      href: `/white-label`
    }, {
      label: `SEO Reseller Program`,
      href: `/white-label`
    }, {
      label: `Outsource SEO Services`,
      href: `/white-label`
    }, {
      label: `SEO Reseller Plan`,
      href: `/white-label`
    }]
  }, {
    label: `Industry`,
    href: `/industries`,
    dropdown: [{
      label: `Real Estate`,
      href: `/industries`
    }, {
      label: `Healthcare`,
      href: `/industries`
    }, {
      label: `Dental`,
      href: `/industries`
    }, {
      label: `B2B`,
      href: `/industries`
    }, {
      label: `Automotive`,
      href: `/industries`
    }, {
      label: `Law Firm`,
      href: `/industries`
    }, {
      label: `Education`,
      href: `/industries`
    }, {
      label: `Roofing`,
      href: `/industries`
    }, {
      label: `Plumber`,
      href: `/industries`
    }, {
      label: `Photographer`,
      href: `/industries`
    }]
  }, {
    label: `Our Work`,
    href: `#`,
    dropdown: [{
      label: `Case Studies`,
      href: `/case-studies`
    }, {
      label: `Our Portfolio`,
      href: `/case-studies`
    }, {
      label: `Client Testimonials`,
      href: `/testimonials`
    }]
  }, {
    label: `About`,
    href: `#`,
    mega: !0,
    columns: [{
      title: `Company`,
      links: [{
        label: `About Us`,
        href: `/about`
      }, {
        label: `Our Team`,
        href: `/team`
      }, {
        label: `Awards & Recognition`,
        href: `/about`
      }, {
        label: `Careers`,
        href: `/contact`
      }, {
        label: `Help Center (FAQs)`,
        href: `/faqs`
      }, {
        label: `Write For Us`,
        href: `/blog`
      }]
    }, {
      title: `Marketing Packages`,
      links: [{
        label: `Digital Marketing`,
        href: `/ppc-services`
      }, {
        label: `SEO Packages`,
        href: `/seo-services`
      }, {
        label: `Local SEO Packages`,
        href: `/seo-services`
      }, {
        label: `Ecommerce SEO Packages`,
        href: `/seo-services`
      }, {
        label: `PPC Packages`,
        href: `/ppc-services`
      }, {
        label: `Social Media Packages`,
        href: `/social-media-services`
      }, {
        label: `CRO Packages`,
        href: `/ppc-services`
      }, {
        label: `ASO Packages`,
        href: `/social-media-services`
      }]
    }, {
      title: `Design & Development`,
      links: [{
        label: `Website Design Packages`,
        href: `/web-development`
      }]
    }, {
      title: `Resources`,
      links: [{
        label: `Our Blog`,
        href: `/blog`
      }, {
        label: `Digital Strategy Guides`,
        href: `/ppc-services`
      }, {
        label: `PPC Strategy`,
        href: `/ppc-services`
      }, {
        label: `SEO Strategy`,
        href: `/seo-services`
      }, {
        label: `Social Media Strategy`,
        href: `/social-media-services`
      }]
    }]
  }]
  , Bn = {
    services: [{
      label: `AI SEO Services`,
      href: `#`
    }, {
      label: `SEM Services`,
      href: `#`
    }, {
      label: `Link Building Services`,
      href: `#`
    }, {
      label: `Link Building Package`,
      href: `#`
    }, {
      label: `Blogging Outreach`,
      href: `#`
    }, {
      label: `Content Marketing`,
      href: `#`
    }],
    resources: [{
      label: `Industry Insight`,
      href: `#`
    }, {
      label: `Answer Engine Optimization`,
      href: `#`
    }, {
      label: `Awards & Recognition`,
      href: `#`
    }, {
      label: `Listen Podcast`,
      href: `#`
    }, {
      label: `Shopping Ads Management`,
      href: `#`
    }, {
      label: `Small Business SEO`,
      href: `#`
    }],
    about: [{
      label: `Join Our Team`,
      href: `#`
    }, {
      label: `Help Center`,
      href: `#`
    }, {
      label: `Offers & Discount`,
      href: `#`
    }, {
      label: `Credit Card Payment`,
      href: `#`
    }, {
      label: `INR Payment Link`,
      href: `#`
    }, {
      label: `Refund Policy`,
      href: `#`
    }]
  };
function J({ href: e, children: t, className: n, onClick: r }) {
  return e.startsWith(`/`) ? (0,
    K.jsx)(G, {
      to: e,
      className: n,
      onClick: r,
      children: t
    }) : (0,
      K.jsx)(`a`, {
        href: e,
        className: n,
        onClick: r,
        children: t
      })
}
function Y() {
  let [e, t] = (0,
    v.useState)(!1)
    , [n, r] = (0,
      v.useState)(!1)
    , [i, a] = (0,
      v.useState)(null)
    , o = H();
  (0,
    v.useEffect)(() => {
      let e = () => t(window.scrollY > 60);
      return window.addEventListener(`scroll`, e, {
        passive: !0
      }),
        () => window.removeEventListener(`scroll`, e)
    }
      , []),
    (0,
      v.useEffect)(() => {
        r(!1),
          a(null)
      }
        , [o.pathname]),
    (0,
      v.useEffect)(() => (n ? document.body.style.overflow = `hidden` : document.body.style.overflow = ``,
        () => {
          document.body.style.overflow = ``
        }
      ), [n]);
  let s = e => {
    a(i === e ? null : e)
  }
    ;
  return (0,
    K.jsxs)(K.Fragment, {
      children: [(0,
        K.jsx)(`div`, {
          className: `bg-[#1b1b1b] text-white text-xs`,
          children: (0,
            K.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-2`,
              children: [(0,
                K.jsxs)(`div`, {
                  className: `flex items-center gap-2`,
                  children: [(0,
                    K.jsx)(`i`, {
                      className: `ri-phone-line`
                    }), (0,
                      K.jsx)(`a`, {
                        href: `tel:+91-9560133711`,
                        className: `hover:text-primary-light transition-colors whitespace-nowrap`,
                        children: `+91-9560133711`
                      })]
                }), (0,
                  K.jsx)(`span`, {
                    className: `hidden md:inline text-white/40`,
                    children: `|`
                  }), (0,
                    K.jsxs)(`div`, {
                      className: `flex items-center gap-2`,
                      children: [(0,
                        K.jsx)(`i`, {
                          className: `ri-phone-line`
                        }), (0,
                          K.jsx)(`a`, {
                            href: `tel:+1-855-763-0320`,
                            className: `hover:text-primary-light transition-colors whitespace-nowrap`,
                            children: `+1-855-763-0320`
                          })]
                    }), (0,
                      K.jsx)(`span`, {
                        className: `hidden md:inline text-white/40`,
                        children: `|`
                      }), (0,
                        K.jsxs)(`div`, {
                          className: `flex items-center gap-2`,
                          children: [(0,
                            K.jsx)(`i`, {
                              className: `ri-mail-line`
                            }), (0,
                              K.jsx)(`a`, {
                                href: `mailto:contact@keskintech.com`,
                                className: `hover:text-primary-light transition-colors whitespace-nowrap`,
                                children: `contact@keskintech.com`
                              })]
                        }), (0,
                          K.jsx)(`span`, {
                            className: `hidden md:inline text-white/40`,
                            children: `|`
                          }), (0,
                            K.jsxs)(`div`, {
                              className: `flex items-center gap-2`,
                              children: [(0,
                                K.jsx)(`i`, {
                                  className: `ri-whatsapp-line`
                                }), (0,
                                  K.jsx)(`a`, {
                                    href: `https://wa.me/919560133711`,
                                    target: `_blank`,
                                    rel: `noreferrer`,
                                    className: `hover:text-primary-light transition-colors whitespace-nowrap`,
                                    children: `WhatsApp`
                                  })]
                            })]
            })
        }), (0,
          K.jsxs)(`nav`, {
            className: `w-full z-50 transition-all duration-300 ${e ? `fixed top-0 left-0 bg-white shadow-sm` : `relative bg-white`}`,
            children: [(0,
              K.jsxs)(`div`, {
                className: `flex items-center justify-between px-4 md:px-8 py-3`,
                children: [(0,
                  K.jsx)(G, {
                    to: `/`,
                    className: `flex items-center gap-2 shrink-0`,
                    children: (0,
                      K.jsx)(`img`, {
                        src: `https://storage.readdy-site.link/project_files/4e7e6e29-eedf-45eb-b7a6-3073680c86bc/6cecfb14-1ca2-41fc-bb8d-0e9c8f4ef6a3_kt-website-logo.png?v=fe003560ed89a91a266047294469e680`,
                        alt: `KeksinTech`,
                        className: `h-10 w-auto`
                      })
                  }), (0,
                    K.jsxs)(`div`, {
                      className: `hidden lg:flex items-center gap-1`,
                      children: [zn.map(e => (0,
                        K.jsx)(`div`, {
                          className: `relative group`,
                          children: e.mega ? (0,
                            K.jsxs)(K.Fragment, {
                              children: [(0,
                                K.jsxs)(`button`, {
                                  onClick: () => s(e.label),
                                  className: `flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary-dark transition-colors whitespace-nowrap`,
                                  children: [e.label, (0,
                                    K.jsx)(`i`, {
                                      className: `ri-arrow-down-s-line text-xs`
                                    })]
                                }), (0,
                                  K.jsx)(`div`, {
                                    className: `absolute top-full left-1/2 -translate-x-1/2 bg-white shadow-lg rounded-lg border border-gray-100 p-6 w-[900px] max-w-[95vw] grid grid-cols-4 gap-6 transition-all duration-200 ${i === e.label || `group-hover:block hidden`}`,
                                    style: {
                                      display: i === e.label ? `grid` : void 0
                                    },
                                    children: e.columns?.map(e => (0,
                                      K.jsxs)(`div`, {
                                        children: [(0,
                                          K.jsx)(`h6`, {
                                            className: `text-sm font-semibold text-gray-800 mb-3`,
                                            children: e.title
                                          }), (0,
                                            K.jsx)(`ul`, {
                                              className: `space-y-2`,
                                              children: e.links.map(e => (0,
                                                K.jsx)(`li`, {
                                                  children: (0,
                                                    K.jsx)(J, {
                                                      href: e.href,
                                                      className: `text-sm text-gray-500 hover:text-primary-dark transition-colors`,
                                                      children: e.label
                                                    })
                                                }, e.label))
                                            })]
                                      }, e.title))
                                  })]
                            }) : e.dropdown ? (0,
                              K.jsxs)(K.Fragment, {
                                children: [(0,
                                  K.jsxs)(`button`, {
                                    onClick: () => s(e.label),
                                    className: `flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary-dark transition-colors whitespace-nowrap`,
                                    children: [e.label, (0,
                                      K.jsx)(`i`, {
                                        className: `ri-arrow-down-s-line text-xs`
                                      })]
                                  }), (0,
                                    K.jsx)(`div`, {
                                      className: `absolute top-full left-0 bg-white shadow-lg rounded-lg border border-gray-100 py-2 min-w-[220px] transition-all duration-200 ${i === e.label || `group-hover:block hidden`}`,
                                      style: {
                                        display: i === e.label ? `block` : void 0
                                      },
                                      children: e.dropdown.map(e => (0,
                                        K.jsx)(J, {
                                          href: e.href,
                                          className: `block px-4 py-2 text-sm text-gray-600 hover:text-primary-dark hover:bg-gray-50 transition-colors`,
                                          children: e.label
                                        }, e.label))
                                    })]
                              }) : (0,
                                K.jsx)(J, {
                                  href: e.href,
                                  className: `px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary-dark transition-colors whitespace-nowrap`,
                                  children: e.label
                                })
                        }, e.label)), (0,
                          K.jsxs)(`a`, {
                            href: `#contact`,
                            className: `ml-3 flex items-center gap-2 bg-primary hover:bg-primary-dark text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors whitespace-nowrap`,
                            children: [(0,
                              K.jsx)(`span`, {
                                children: `Get Free AI Visibility Audit`
                              }), (0,
                                K.jsx)(`i`, {
                                  className: `ri-arrow-right-line text-xs`
                                })]
                          })]
                    }), (0,
                      K.jsx)(`button`, {
                        onClick: () => r(!n),
                        className: `lg:hidden w-10 h-10 flex items-center justify-center text-gray-700`,
                        "aria-label": `Toggle menu`,
                        children: (0,
                          K.jsx)(`i`, {
                            className: `ri-${n ? `close` : `menu`}-line text-xl`
                          })
                      })]
              }), n && (0,
                K.jsxs)(K.Fragment, {
                  children: [(0,
                    K.jsx)(`div`, {
                      className: `fixed inset-0 bg-black/30 z-40 lg:hidden`,
                      onClick: () => r(!1)
                    }), (0,
                      K.jsxs)(`div`, {
                        className: `fixed inset-x-0 top-[120px] bottom-0 z-50 bg-white border-t border-gray-100 px-4 py-4 overflow-y-auto lg:hidden`,
                        children: [zn.map(e => (0,
                          K.jsxs)(`div`, {
                            className: `border-b border-gray-50 last:border-0`,
                            children: [(0,
                              K.jsxs)(`button`, {
                                onClick: () => s(e.label),
                                className: `w-full flex items-center justify-between py-3 text-sm font-medium text-gray-700`,
                                children: [e.label, (e.dropdown || e.mega) && (0,
                                  K.jsx)(`i`, {
                                    className: `ri-arrow-down-s-line transition-transform ${i === e.label ? `rotate-180` : ``}`
                                  })]
                              }), i === e.label && (e.dropdown || e.mega) && (0,
                                K.jsx)(`div`, {
                                  className: `pb-3 pl-4 space-y-2`,
                                  children: e.mega ? e.columns?.flatMap(e => e.links).map(e => (0,
                                    K.jsx)(J, {
                                      href: e.href,
                                      className: `block text-sm text-gray-500 py-1`,
                                      onClick: () => r(!1),
                                      children: e.label
                                    }, e.label)) : e.dropdown?.map(e => (0,
                                      K.jsx)(J, {
                                        href: e.href,
                                        className: `block text-sm text-gray-500 py-1`,
                                        onClick: () => r(!1),
                                        children: e.label
                                      }, e.label))
                                })]
                          }, e.label)), (0,
                            K.jsx)(`a`, {
                              href: `#contact`,
                              className: `mt-3 block text-center bg-primary text-white text-sm font-medium px-5 py-3 rounded-full`,
                              onClick: () => r(!1),
                              children: `Get Free AI Visibility Audit`
                            })]
                      })]
                })]
          })]
    })
}
function X() {
  return (0,
    K.jsxs)(`footer`, {
      className: `bg-[#1b1b1b] text-white`,
      role: `contentinfo`,
      children: [(0,
        K.jsx)(`div`, {
          className: `bg-[#252540] py-8`,
          children: (0,
            K.jsx)(`div`, {
              className: `px-4 md:px-8`,
              children: (0,
                K.jsxs)(`div`, {
                  className: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto`,
                  children: [(0,
                    K.jsxs)(`div`, {
                      className: `bg-[#1b1b1b] rounded-lg p-5`,
                      children: [(0,
                        K.jsxs)(`div`, {
                          className: `flex items-center gap-3 mb-3`,
                          children: [(0,
                            K.jsx)(`div`, {
                              className: `w-8 h-8 flex items-center justify-center rounded bg-primary/20 text-primary-light shrink-0`,
                              children: (0,
                                K.jsx)(`i`, {
                                  className: `ri-building-line text-sm`
                                })
                            }), (0,
                              K.jsx)(`span`, {
                                className: `font-semibold text-sm`,
                                children: `Head Office`
                              })]
                        }), (0,
                          K.jsxs)(`p`, {
                            className: `text-sm text-gray-400 flex items-start gap-2`,
                            children: [(0,
                              K.jsx)(`i`, {
                                className: `ri-map-pin-line mt-0.5 text-primary-light shrink-0`
                              }), (0,
                                K.jsxs)(`span`, {
                                  children: [`A-74, 2nd Floor, Sector-2`, (0,
                                    K.jsx)(`br`, {}), `Noida-U.P 201301, India`]
                                })]
                          }), (0,
                            K.jsxs)(`p`, {
                              className: `text-sm text-gray-400 flex items-center gap-2 mt-2`,
                              children: [(0,
                                K.jsx)(`i`, {
                                  className: `ri-phone-line text-primary-light shrink-0`
                                }), (0,
                                  K.jsx)(`a`, {
                                    href: `tel:+91-9560133711`,
                                    className: `hover:text-primary-light transition-colors`,
                                    children: `+91-9560133711`
                                  })]
                            })]
                    }), (0,
                      K.jsxs)(`div`, {
                        className: `bg-[#1b1b1b] rounded-lg p-5`,
                        children: [(0,
                          K.jsxs)(`div`, {
                            className: `flex items-center gap-3 mb-3`,
                            children: [(0,
                              K.jsx)(`div`, {
                                className: `w-8 h-8 flex items-center justify-center rounded bg-primary/20 text-primary-light shrink-0`,
                                children: (0,
                                  K.jsx)(`i`, {
                                    className: `ri-global-line text-sm`
                                  })
                              }), (0,
                                K.jsx)(`span`, {
                                  className: `font-semibold text-sm`,
                                  children: `Satellite Office`
                                })]
                          }), (0,
                            K.jsxs)(`p`, {
                              className: `text-sm text-gray-400 flex items-start gap-2`,
                              children: [(0,
                                K.jsx)(`i`, {
                                  className: `ri-map-pin-line mt-0.5 text-primary-light shrink-0`
                                }), (0,
                                  K.jsxs)(`span`, {
                                    children: [`7201 Frankford Ave #974`, (0,
                                      K.jsx)(`br`, {}), `Philadelphia PA 19135-1010`]
                                  })]
                            }), (0,
                              K.jsxs)(`p`, {
                                className: `text-sm text-gray-400 flex items-center gap-2 mt-2`,
                                children: [(0,
                                  K.jsx)(`i`, {
                                    className: `ri-phone-line text-primary-light shrink-0`
                                  }), (0,
                                    K.jsx)(`a`, {
                                      href: `tel:+1-855-763-0320`,
                                      className: `hover:text-primary-light transition-colors`,
                                      children: `+1-855-763-0320`
                                    })]
                              })]
                      }), (0,
                        K.jsxs)(`div`, {
                          className: `bg-[#1b1b1b] rounded-lg p-5`,
                          children: [(0,
                            K.jsxs)(`div`, {
                              className: `flex items-center gap-3 mb-3`,
                              children: [(0,
                                K.jsx)(`div`, {
                                  className: `w-8 h-8 flex items-center justify-center rounded bg-primary/20 text-primary-light shrink-0`,
                                  children: (0,
                                    K.jsx)(`i`, {
                                      className: `ri-customer-service-line text-sm`
                                    })
                                }), (0,
                                  K.jsx)(`span`, {
                                    className: `font-semibold text-sm`,
                                    children: `Quick Contact`
                                  })]
                            }), (0,
                              K.jsx)(`p`, {
                                className: `text-sm text-gray-400 mb-3`,
                                children: `Get in touch with us instantly through WhatsApp or Email`
                              }), (0,
                                K.jsxs)(`div`, {
                                  className: `flex flex-wrap gap-3`,
                                  children: [(0,
                                    K.jsxs)(`a`, {
                                      href: `https://wa.me/919560133711`,
                                      target: `_blank`,
                                      rel: `noreferrer`,
                                      className: `flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm px-4 py-2 rounded-lg transition-colors`,
                                      children: [(0,
                                        K.jsx)(`i`, {
                                          className: `ri-whatsapp-line`
                                        }), (0,
                                          K.jsx)(`span`, {
                                            children: `WhatsApp`
                                          })]
                                    }), (0,
                                      K.jsxs)(`a`, {
                                        href: `mailto:contact@keskintech.com`,
                                        className: `flex items-center gap-2 bg-primary hover:bg-primary-dark text-white text-sm px-4 py-2 rounded-lg transition-colors`,
                                        children: [(0,
                                          K.jsx)(`i`, {
                                            className: `ri-mail-line`
                                          }), (0,
                                            K.jsx)(`span`, {
                                              children: `Email`
                                            })]
                                      })]
                                })]
                        })]
                })
            })
        }), (0,
          K.jsx)(`div`, {
            className: `px-4 md:px-8 py-8`,
            children: (0,
              K.jsxs)(`div`, {
                className: `max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8`,
                children: [(0,
                  K.jsxs)(`div`, {
                    children: [(0,
                      K.jsx)(`img`, {
                        src: `https://storage.readdy-site.link/project_files/4e7e6e29-eedf-45eb-b7a6-3073680c86bc/6cecfb14-1ca2-41fc-bb8d-0e9c8f4ef6a3_kt-website-logo.png?v=fe003560ed89a91a266047294469e680`,
                        alt: `KeksinTech`,
                        className: `h-10 w-auto mb-4`
                      }), (0,
                        K.jsx)(`p`, {
                          className: `text-sm text-gray-400 mb-4`,
                          children: `A digital marketing agency focused on full-funnel business growth. Connecting branding with visibility, traffic, lead generation, and revenue growth.`
                        }), (0,
                          K.jsx)(`div`, {
                            className: `flex gap-2`,
                            children: [`facebook`, `instagram`, `linkedin`, `twitter`, `youtube`].map(e => (0,
                              K.jsx)(`a`, {
                                href: `#`,
                                target: `_blank`,
                                rel: `noreferrer`,
                                className: `w-8 h-8 flex items-center justify-center rounded bg-white/10 hover:bg-primary text-white hover:text-white transition-colors`,
                                "aria-label": e,
                                children: (0,
                                  K.jsx)(`i`, {
                                    className: `ri-${e === `twitter` ? `twitter-x` : e}-line text-sm`
                                  })
                              }, e))
                          })]
                  }), (0,
                    K.jsxs)(`div`, {
                      children: [(0,
                        K.jsx)(`h5`, {
                          className: `font-semibold text-sm mb-4`,
                          children: `Services`
                        }), (0,
                          K.jsx)(`ul`, {
                            className: `space-y-2`,
                            children: Bn.services.map(e => (0,
                              K.jsx)(`li`, {
                                children: (0,
                                  K.jsx)(G, {
                                    to: e.href,
                                    className: `text-sm text-gray-400 hover:text-primary-light transition-colors`,
                                    children: e.label
                                  })
                              }, e.label))
                          })]
                    }), (0,
                      K.jsxs)(`div`, {
                        children: [(0,
                          K.jsx)(`h5`, {
                            className: `font-semibold text-sm mb-4`,
                            children: `Resources`
                          }), (0,
                            K.jsx)(`ul`, {
                              className: `space-y-2`,
                              children: Bn.resources.map(e => (0,
                                K.jsx)(`li`, {
                                  children: (0,
                                    K.jsx)(G, {
                                      to: e.href,
                                      className: `text-sm text-gray-400 hover:text-primary-light transition-colors`,
                                      children: e.label
                                    })
                                }, e.label))
                            })]
                      }), (0,
                        K.jsxs)(`div`, {
                          children: [(0,
                            K.jsx)(`h5`, {
                              className: `font-semibold text-sm mb-4`,
                              children: `About`
                            }), (0,
                              K.jsx)(`ul`, {
                                className: `space-y-2`,
                                children: Bn.about.map(e => (0,
                                  K.jsx)(`li`, {
                                    children: (0,
                                      K.jsx)(G, {
                                        to: e.href,
                                        className: `text-sm text-gray-400 hover:text-primary-light transition-colors`,
                                        children: e.label
                                      })
                                  }, e.label))
                              })]
                        })]
              })
          }), (0,
            K.jsx)(`div`, {
              className: `border-t border-white/10 px-4 md:px-8 py-4`,
              children: (0,
                K.jsxs)(`div`, {
                  className: `max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4`,
                  children: [(0,
                    K.jsx)(`p`, {
                      className: `text-xs text-gray-500 text-center sm:text-left`,
                      children: `© 2026 KeksinTech. All Rights Reserved.`
                    }), (0,
                      K.jsx)(`ul`, {
                        className: `flex gap-4`,
                        children: [`Privacy`, `Terms`, `Sitemap`].map(e => (0,
                          K.jsx)(`li`, {
                            children: (0,
                              K.jsx)(`a`, {
                                href: `#`,
                                className: `text-xs text-gray-500 hover:text-primary-light transition-colors`,
                                children: e
                              })
                          }, e))
                      })]
                })
            })]
    })
}
function Z() {
  let [e, t] = (0,
    v.useState)(!1);
  return (0,
    K.jsx)(K.Fragment, {
      children: (0,
        K.jsxs)(`div`, {
          className: `fixed bottom-6 right-6 z-50`,
          children: [e && (0,
            K.jsxs)(`div`, {
              className: `mb-3 bg-white rounded-xl shadow-xl border border-gray-100 w-[300px] overflow-hidden`,
              children: [(0,
                K.jsxs)(`div`, {
                  className: `bg-[#25D366] text-white px-4 py-3 flex items-center gap-3`,
                  children: [(0,
                    K.jsx)(`div`, {
                      className: `w-10 h-10 rounded-full bg-white/20 flex items-center justify-center`,
                      children: (0,
                        K.jsx)(`i`, {
                          className: `ri-whatsapp-line text-xl`
                        })
                    }), (0,
                      K.jsxs)(`div`, {
                        children: [(0,
                          K.jsx)(`h4`, {
                            className: `text-sm font-semibold`,
                            children: `KeksinTech`
                          }), (0,
                            K.jsx)(`p`, {
                              className: `text-xs text-white/80`,
                              children: `Typically replies instantly`
                            })]
                      }), (0,
                        K.jsx)(`button`, {
                          onClick: () => t(!1),
                          className: `ml-auto text-white/80 hover:text-white`,
                          children: (0,
                            K.jsx)(`i`, {
                              className: `ri-close-line`
                            })
                        })]
                }), (0,
                  K.jsx)(`div`, {
                    className: `p-4 bg-gray-50`,
                    children: (0,
                      K.jsxs)(`div`, {
                        className: `bg-white rounded-lg p-3 shadow-sm`,
                        children: [(0,
                          K.jsx)(`p`, {
                            className: `text-sm text-gray-700 mb-1`,
                            children: `👋 Hi there! Welcome to KeksinTech Pvt Ltd.`
                          }), (0,
                            K.jsx)(`p`, {
                              className: `text-sm text-gray-700`,
                              children: `How can we help you today?`
                            }), (0,
                              K.jsx)(`p`, {
                                className: `text-xs text-gray-400 mt-2 text-right`,
                                children: `Just now`
                              })]
                      })
                  }), (0,
                    K.jsxs)(`div`, {
                      className: `p-3 border-t border-gray-100 flex gap-2`,
                      children: [(0,
                        K.jsx)(`input`, {
                          type: `text`,
                          placeholder: `Type a message...`,
                          className: `flex-1 text-sm border border-gray-200 rounded-full px-3 py-2 focus:outline-none focus:border-[#25D366]`
                        }), (0,
                          K.jsx)(`button`, {
                            className: `w-9 h-9 flex items-center justify-center rounded-full bg-[#25D366] text-white`,
                            children: (0,
                              K.jsx)(`i`, {
                                className: `ri-send-plane-fill text-sm`
                              })
                          })]
                    })]
            }), (0,
              K.jsxs)(`button`, {
                onClick: () => t(!e),
                className: `w-14 h-14 flex items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:scale-105 transition-transform relative`,
                "aria-label": `Open WhatsApp Chat`,
                children: [e ? (0,
                  K.jsx)(`i`, {
                    className: `ri-close-line text-xl`
                  }) : (0,
                    K.jsx)(`i`, {
                      className: `ri-whatsapp-line text-2xl`
                    }), !e && (0,
                      K.jsx)(`span`, {
                        className: `absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full`,
                        children: `1`
                      })]
              })]
        })
    })
}
function Q() {
  let [e, t] = (0,
    v.useState)(!1);
  return (0,
    v.useEffect)(() => {
      let e = () => t(window.scrollY > 400);
      return window.addEventListener(`scroll`, e, {
        passive: !0
      }),
        () => window.removeEventListener(`scroll`, e)
    }
      , []),
    e ? (0,
      K.jsx)(`button`, {
        onClick: () => window.scrollTo({
          top: 0,
          behavior: `smooth`
        }),
        className: `fixed bottom-6 left-6 z-50 w-10 h-10 flex items-center justify-center rounded-full bg-primary text-white shadow-lg hover:bg-primary-dark transition-colors`,
        "aria-label": `Scroll to top`,
        children: (0,
          K.jsx)(`i`, {
            className: `ri-arrow-up-line`
          })
      }) : null
}
function Vn() {
  let e = (0,
    v.useRef)(null);
  return (0,
    v.useEffect)(() => {
      let t = e.current;
      if (!t)
        return;
      let n = t.querySelectorAll(`[data-reveal]`)
        , r = new IntersectionObserver(e => {
          e.forEach(e => {
            if (e.isIntersecting) {
              let t = e.target.dataset.delay || `0`;
              setTimeout(() => {
                e.target.classList.remove(`opacity-0`, `translate-y-8`),
                  e.target.classList.add(`opacity-100`, `translate-y-0`)
              }
                , parseInt(t)),
                r.unobserve(e.target)
            }
          }
          )
        }
          , {
            threshold: .1
          });
      return n.forEach(e => r.observe(e)),
        () => r.disconnect()
    }
      , []),
    (0,
      K.jsxs)(`section`, {
        ref: e,
        className: `relative bg-[#0f0f23] text-white overflow-hidden min-h-[600px] sm:min-h-[700px] md:min-h-[800px] flex items-center isolate`,
        children: [(0,
          K.jsx)(`div`, {
            className: `absolute inset-0 bg-gradient-to-br from-[#0f0f23] via-[#1a1a3e] to-[#16213e] animate-gradient-shift z-0`
          }), (0,
            K.jsx)(`div`, {
              className: `absolute -top-20 -left-20 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[100px] animate-float-orb-1 z-0 pointer-events-none`
            }), (0,
              K.jsx)(`div`, {
                className: `absolute top-1/2 -right-32 w-[400px] h-[400px] bg-primary-light/10 rounded-full blur-[120px] animate-float-orb-2 z-0 pointer-events-none`
              }), (0,
                K.jsx)(`div`, {
                  className: `absolute -bottom-32 left-1/4 w-[300px] h-[300px] bg-primary/6 rounded-full blur-[80px] animate-float-orb-3 z-0 pointer-events-none`
                }), (0,
                  K.jsx)(`div`, {
                    className: `absolute inset-0 z-[1] opacity-[0.03]`,
                    style: {
                      backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                      backgroundSize: `80px 80px`
                    }
                  }), (0,
                    K.jsx)(`div`, {
                      className: `absolute top-0 right-0 w-[45%] h-full z-[1] opacity-[0.04] overflow-hidden pointer-events-none`,
                      children: (0,
                        K.jsx)(`div`, {
                          className: `absolute inset-0`,
                          style: {
                            background: `linear-gradient(135deg, transparent 49.5%, rgba(255,255,255,0.4) 49.5%, rgba(255,255,255,0.4) 50.5%, transparent 50.5%)`,
                            backgroundSize: `60px 60px`
                          }
                        })
                    }), (0,
                      K.jsx)(`div`, {
                        className: `hidden xl:block absolute top-24 right-[12%] z-20 animate-float-card-1 opacity-0 translate-y-8 transition-all duration-700 ease-out`,
                        "data-reveal": !0,
                        "data-delay": `600`,
                        children: (0,
                          K.jsx)(`div`, {
                            className: `bg-white/8 backdrop-blur-xl border border-white/10 rounded-2xl px-5 py-4 shadow-xl shadow-primary/5`,
                            children: (0,
                              K.jsxs)(`div`, {
                                className: `flex items-center gap-3`,
                                children: [(0,
                                  K.jsx)(`div`, {
                                    className: `w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center`,
                                    children: (0,
                                      K.jsx)(`i`, {
                                        className: `ri-trophy-line text-primary-light text-lg`
                                      })
                                  }), (0,
                                    K.jsxs)(`div`, {
                                      children: [(0,
                                        K.jsx)(`p`, {
                                          className: `text-xl font-bold text-white`,
                                          children: `16K+`
                                        }), (0,
                                          K.jsx)(`p`, {
                                            className: `text-xs text-gray-400`,
                                            children: `Clients Served`
                                          })]
                                    })]
                              })
                          })
                      }), (0,
                        K.jsx)(`div`, {
                          className: `hidden xl:block absolute top-52 right-[5%] z-20 animate-float-card-2 opacity-0 translate-y-8 transition-all duration-700 ease-out`,
                          "data-reveal": !0,
                          "data-delay": `800`,
                          children: (0,
                            K.jsx)(`div`, {
                              className: `bg-white/8 backdrop-blur-xl border border-white/10 rounded-2xl px-5 py-4 shadow-xl shadow-primary/5`,
                              children: (0,
                                K.jsxs)(`div`, {
                                  className: `flex items-center gap-3`,
                                  children: [(0,
                                    K.jsx)(`div`, {
                                      className: `w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center`,
                                      children: (0,
                                        K.jsx)(`i`, {
                                          className: `ri-arrow-up-circle-line text-emerald-400 text-lg`
                                        })
                                    }), (0,
                                      K.jsxs)(`div`, {
                                        children: [(0,
                                          K.jsx)(`p`, {
                                            className: `text-xl font-bold text-white`,
                                            children: `312%`
                                          }), (0,
                                            K.jsx)(`p`, {
                                              className: `text-xs text-gray-400`,
                                              children: `Avg. Traffic Boost`
                                            })]
                                      })]
                                })
                            })
                        }), (0,
                          K.jsx)(`div`, {
                            className: `hidden xl:block absolute bottom-40 right-[15%] z-20 animate-float-card-3 opacity-0 translate-y-8 transition-all duration-700 ease-out`,
                            "data-reveal": !0,
                            "data-delay": `1000`,
                            children: (0,
                              K.jsx)(`div`, {
                                className: `bg-white/8 backdrop-blur-xl border border-white/10 rounded-2xl px-5 py-4 shadow-xl shadow-primary/5`,
                                children: (0,
                                  K.jsxs)(`div`, {
                                    className: `flex items-center gap-3`,
                                    children: [(0,
                                      K.jsx)(`div`, {
                                        className: `w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center`,
                                        children: (0,
                                          K.jsx)(`i`, {
                                            className: `ri-star-fill text-amber-400 text-lg`
                                          })
                                      }), (0,
                                        K.jsxs)(`div`, {
                                          children: [(0,
                                            K.jsx)(`p`, {
                                              className: `text-xl font-bold text-white`,
                                              children: `5.0`
                                            }), (0,
                                              K.jsx)(`p`, {
                                                className: `text-xs text-gray-400`,
                                                children: `Client Rating`
                                              })]
                                        })]
                                  })
                              })
                          }), (0,
                            K.jsx)(`div`, {
                              className: `relative z-10 w-full px-4 sm:px-6 md:px-8 py-16 sm:py-20 md:py-28`,
                              children: (0,
                                K.jsx)(`div`, {
                                  className: `max-w-7xl mx-auto`,
                                  children: (0,
                                    K.jsxs)(`div`, {
                                      className: `grid lg:grid-cols-2 gap-10 lg:gap-16 items-center`,
                                      children: [(0,
                                        K.jsxs)(`div`, {
                                          className: `order-2 lg:order-1`,
                                          children: [(0,
                                            K.jsxs)(`div`, {
                                              className: `inline-flex items-center gap-2 bg-white/8 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2 mb-6 sm:mb-8 opacity-0 translate-y-8 transition-all duration-700 ease-out`,
                                              "data-reveal": !0,
                                              "data-delay": `0`,
                                              children: [(0,
                                                K.jsxs)(`span`, {
                                                  className: `relative flex h-2.5 w-2.5`,
                                                  children: [(0,
                                                    K.jsx)(`span`, {
                                                      className: `animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-light opacity-75`
                                                    }), (0,
                                                      K.jsx)(`span`, {
                                                        className: `relative inline-flex rounded-full h-2.5 w-2.5 bg-primary-light`
                                                      })]
                                                }), (0,
                                                  K.jsx)(`span`, {
                                                    className: `text-xs sm:text-sm font-medium text-gray-200`,
                                                    children: `16+ Years of Proven Results`
                                                  })]
                                            }), (0,
                                              K.jsxs)(`h1`, {
                                                className: `text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem] xl:text-[5rem] font-extrabold leading-[1.1] mb-4 sm:mb-5 opacity-0 translate-y-8 transition-all duration-700 ease-out`,
                                                "data-reveal": !0,
                                                "data-delay": `150`,
                                                children: [(0,
                                                  K.jsx)(`span`, {
                                                    className: `text-white`,
                                                    children: `We Drive`
                                                  }), (0,
                                                    K.jsx)(`br`, {}), (0,
                                                      K.jsx)(`span`, {
                                                        className: `bg-gradient-to-r from-primary-light via-primary to-primary-dark bg-clip-text text-transparent`,
                                                        children: `AI-Enabled`
                                                      }), (0,
                                                        K.jsx)(`br`, {}), (0,
                                                          K.jsx)(`span`, {
                                                            className: `text-white`,
                                                            children: `Growth`
                                                          })]
                                              }), (0,
                                                K.jsxs)(`p`, {
                                                  className: `text-base sm:text-lg md:text-xl text-gray-400 max-w-xl mb-8 sm:mb-10 leading-relaxed opacity-0 translate-y-8 transition-all duration-700 ease-out`,
                                                  "data-reveal": !0,
                                                  "data-delay": `300`,
                                                  children: [`Redefining digital marketing with the perfect blend of`, ` `, (0,
                                                    K.jsx)(`span`, {
                                                      className: `text-white font-medium`,
                                                      children: `AI precision`
                                                    }), ` and`, ` `, (0,
                                                      K.jsx)(`span`, {
                                                        className: `text-white font-medium`,
                                                        children: `human creativity`
                                                      }), `. We do not just run campaigns — we engineer scalable revenue engines.`]
                                                }), (0,
                                                  K.jsxs)(`div`, {
                                                    className: `flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8 sm:mb-10 opacity-0 translate-y-8 transition-all duration-700 ease-out`,
                                                    "data-reveal": !0,
                                                    "data-delay": `450`,
                                                    children: [(0,
                                                      K.jsxs)(`a`, {
                                                        href: `#contact`,
                                                        className: `group inline-flex items-center gap-3 bg-primary hover:bg-primary-dark text-white font-bold px-8 py-4 rounded-full text-sm sm:text-base transition-all duration-300 hover:shadow-[0_0_40px_rgba(231,72,28,0.3)] whitespace-nowrap`,
                                                        children: [(0,
                                                          K.jsx)(`span`, {
                                                            children: `Get Your Free AI Strategy`
                                                          }), (0,
                                                            K.jsx)(`span`, {
                                                              className: `flex items-center justify-center w-7 h-7 rounded-full bg-white/15 group-hover:bg-white/25 transition-colors`,
                                                              children: (0,
                                                                K.jsx)(`i`, {
                                                                  className: `ri-arrow-right-line text-sm group-hover:translate-x-0.5 transition-transform`
                                                                })
                                                            })]
                                                      }), (0,
                                                        K.jsxs)(`a`, {
                                                          href: `#services`,
                                                          className: `group inline-flex items-center gap-2 text-gray-300 hover:text-white font-medium text-sm sm:text-base transition-colors whitespace-nowrap`,
                                                          children: [(0,
                                                            K.jsx)(`span`, {
                                                              className: `flex items-center justify-center w-10 h-10 rounded-full border border-white/20 group-hover:border-white/40 group-hover:bg-white/5 transition-all`,
                                                              children: (0,
                                                                K.jsx)(`i`, {
                                                                  className: `ri-play-circle-line text-lg`
                                                                })
                                                            }), (0,
                                                              K.jsx)(`span`, {
                                                                children: `See How It Works`
                                                              })]
                                                        })]
                                                  }), (0,
                                                    K.jsxs)(`div`, {
                                                      className: `flex flex-wrap items-center gap-4 sm:gap-6 opacity-0 translate-y-8 transition-all duration-700 ease-out`,
                                                      "data-reveal": !0,
                                                      "data-delay": `600`,
                                                      children: [(0,
                                                        K.jsxs)(`div`, {
                                                          className: `flex items-center gap-1.5`,
                                                          children: [[1, 2, 3, 4, 5].map(e => (0,
                                                            K.jsx)(`i`, {
                                                              className: `ri-star-fill text-amber-400 text-sm`
                                                            }, e)), (0,
                                                              K.jsx)(`span`, {
                                                                className: `ml-1.5 text-xs sm:text-sm text-gray-400 font-medium`,
                                                                children: `600+ Verified Reviews`
                                                              })]
                                                        }), (0,
                                                          K.jsx)(`div`, {
                                                            className: `hidden sm:block w-px h-5 bg-white/15`
                                                          }), (0,
                                                            K.jsxs)(`div`, {
                                                              className: `flex items-center gap-2`,
                                                              children: [(0,
                                                                K.jsx)(`i`, {
                                                                  className: `ri-shield-check-line text-emerald-400 text-sm`
                                                                }), (0,
                                                                  K.jsx)(`span`, {
                                                                    className: `text-xs sm:text-sm text-gray-400`,
                                                                    children: `16K+ Global Clients`
                                                                  })]
                                                            })]
                                                    })]
                                        }), (0,
                                          K.jsx)(`div`, {
                                            className: `order-1 lg:order-2 flex justify-center lg:justify-end opacity-0 translate-y-8 transition-all duration-700 ease-out`,
                                            "data-reveal": !0,
                                            "data-delay": `300`,
                                            children: (0,
                                              K.jsxs)(`div`, {
                                                className: `relative w-full max-w-[420px] xl:max-w-[480px]`,
                                                children: [(0,
                                                  K.jsx)(`div`, {
                                                    className: `absolute inset-0 bg-gradient-to-br from-primary/20 via-primary-light/10 to-transparent rounded-3xl blur-3xl scale-110`
                                                  }), (0,
                                                    K.jsxs)(`div`, {
                                                      className: `relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-3 sm:p-4`,
                                                      children: [(0,
                                                        K.jsx)(`img`, {
                                                          src: `https://readdy.ai/api/search-image?query=A%20sophisticated%20dark-themed%20dashboard%20interface%20with%20glowing%20orange-red%20data%20visualizations%2C%20analytics%20charts%2C%20neural%20network%20nodes%2C%20floating%20holographic%20UI%20cards%2C%20futuristic%20marketing%20command%20center%20aesthetic%2C%20subtle%20grid%20lines%2C%20high%20quality%20digital%20art%20illustration%2C%20deep%20navy%20and%20charcoal%20background%20with%20vibrant%20orange-red%20accent%20lighting&width=520&height=420&seq=55&orientation=landscape`,
                                                          alt: `AI Marketing Command Center Dashboard`,
                                                          className: `w-full h-auto rounded-2xl object-cover`,
                                                          loading: `eager`
                                                        }), (0,
                                                          K.jsxs)(`div`, {
                                                            className: `absolute bottom-6 left-6 bg-white/10 backdrop-blur-xl border border-white/15 rounded-xl px-4 py-3 flex items-center gap-3 animate-pulse-glow`,
                                                            children: [(0,
                                                              K.jsx)(`div`, {
                                                                className: `w-8 h-8 rounded-lg bg-primary/25 flex items-center justify-center`,
                                                                children: (0,
                                                                  K.jsx)(`i`, {
                                                                    className: `ri-robot-2-line text-primary-light`
                                                                  })
                                                              }), (0,
                                                                K.jsxs)(`div`, {
                                                                  children: [(0,
                                                                    K.jsx)(`p`, {
                                                                      className: `text-xs text-gray-300`,
                                                                      children: `AI Optimization`
                                                                    }), (0,
                                                                      K.jsx)(`p`, {
                                                                        className: `text-sm font-bold text-white`,
                                                                        children: `Active`
                                                                      })]
                                                                })]
                                                          })]
                                                    }), (0,
                                                      K.jsx)(`div`, {
                                                        className: `absolute -top-3 -right-3 w-24 h-24 border-2 border-dashed border-primary/25 rounded-full animate-float-orb-3 pointer-events-none`
                                                      }), (0,
                                                        K.jsx)(`div`, {
                                                          className: `absolute -bottom-4 -left-4 w-16 h-16 border-2 border-dashed border-primary-light/20 rounded-full animate-float-orb-1 pointer-events-none`
                                                        })]
                                              })
                                          })]
                                    })
                                })
                            }), (0,
                              K.jsx)(`div`, {
                                className: `relative z-10 w-full bg-white/[0.03] border-t border-white/[0.06] py-3 sm:py-4 overflow-hidden backdrop-blur-sm`,
                                children: (0,
                                  K.jsx)(`div`, {
                                    className: `animate-marquee flex whitespace-nowrap`,
                                    children: [...[, ,]].map((e, t) => (0,
                                      K.jsx)(`div`, {
                                        className: `flex items-center gap-8 sm:gap-12 px-4 sm:px-6`,
                                        children: [{
                                          icon: `ri-google-line`,
                                          label: `Google Premier Partner`
                                        }, {
                                          icon: `ri-meta-line`,
                                          label: `Meta Business Partner`
                                        }, {
                                          icon: `ri-amazon-line`,
                                          label: `Amazon Ads Verified`
                                        }, {
                                          icon: `ri-bar-chart-grouped-line`,
                                          label: `312% Avg. Traffic Boost`
                                        }, {
                                          icon: `ri-global-line`,
                                          label: `45+ Countries Served`
                                        }, {
                                          icon: `ri-award-line`,
                                          label: `Clutch Top 100 Agency`
                                        }, {
                                          icon: `ri-verified-badge-line`,
                                          label: `ISO 27001 Certified`
                                        }, {
                                          icon: `ri-team-line`,
                                          label: `120+ AI & Marketing Experts`
                                        }].map((e, t) => (0,
                                          K.jsxs)(`div`, {
                                            className: `flex items-center gap-2 text-xs sm:text-sm text-gray-400 shrink-0`,
                                            children: [(0,
                                              K.jsx)(`i`, {
                                                className: `${e.icon} text-primary-light/70`
                                              }), (0,
                                                K.jsx)(`span`, {
                                                  className: `font-medium`,
                                                  children: e.label
                                                }), (0,
                                                  K.jsx)(`span`, {
                                                    className: `text-white/20 mx-2`,
                                                    children: `|`
                                                  })]
                                          }, t))
                                      }, t))
                                  })
                              })]
      })
}
function Hn() {
  return (0,
    K.jsx)(`section`, {
      className: `bg-white py-8 sm:py-10 md:py-16`,
      children: (0,
        K.jsx)(`div`, {
          className: `px-4 sm:px-6 md:px-8`,
          children: (0,
            K.jsx)(`div`, {
              className: `max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6`,
              children: En.map((e, t) => (0,
                K.jsxs)(`div`, {
                  className: `relative bg-gradient-to-br from-[#1b1b1b] to-[#252540] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 text-white overflow-hidden group hover:shadow-lg transition-shadow`,
                  children: [(0,
                    K.jsx)(`div`, {
                      className: `absolute -bottom-6 -right-6 sm:-bottom-8 sm:-right-8 w-16 h-16 sm:w-24 sm:h-24 bg-primary/10 rounded-full`
                    }), (0,
                      K.jsx)(`div`, {
                        className: `w-8 h-8 sm:w-10 flex items-center justify-center rounded-lg bg-primary/20 text-primary-light mb-2 sm:mb-3`,
                        children: (0,
                          K.jsx)(`i`, {
                            className: `${e.icon} text-base sm:text-lg`
                          })
                      }), (0,
                        K.jsx)(`p`, {
                          className: `text-xs text-gray-400 mb-1`,
                          children: e.label
                        }), (0,
                          K.jsx)(`p`, {
                            className: `text-lg sm:text-xl md:text-2xl font-bold text-primary-light mb-1`,
                            children: e.value
                          }), (0,
                            K.jsx)(`p`, {
                              className: `text-xs text-gray-500`,
                              children: e.subtitle
                            })]
                }, t))
            })
        })
    })
}
function Un() {
  return (0,
    K.jsx)(`section`, {
      id: `about`,
      className: `bg-white py-10 sm:py-12 md:py-20`,
      children: (0,
        K.jsx)(`div`, {
          className: `px-4 sm:px-6 md:px-8`,
          children: (0,
            K.jsxs)(`div`, {
              className: `max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-8 sm:gap-10`,
              children: [(0,
                K.jsxs)(`div`, {
                  className: `flex-1 order-2 lg:order-1`,
                  children: [(0,
                    K.jsx)(`span`, {
                      className: `inline-block bg-primary/10 text-primary-dark text-xs font-semibold px-4 py-1.5 rounded-full mb-4`,
                      children: `About Us`
                    }), (0,
                      K.jsxs)(`h2`, {
                        className: `text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4`,
                        children: [(0,
                          K.jsx)(`span`, {
                            className: `text-primary`,
                            children: `Best Digital Marketing Agency`
                          }), ` — Driving Results and Growth`]
                      }), (0,
                        K.jsx)(`p`, {
                          className: `text-gray-600 text-sm sm:text-base mb-4 sm:mb-6 leading-relaxed`,
                          children: `KeksinTech, known as the best digital marketing agency, delivers measurable outcomes through data-driven strategies. With full-funnel digital marketing audits, we help you find growth gaps and key opportunities to maximise conversions across all touchpoints.`
                        }), (0,
                          K.jsx)(`h3`, {
                            className: `text-sm sm:text-base md:text-lg font-semibold text-gray-800 mb-3`,
                            children: `Our Strategic Approach Includes:`
                          }), (0,
                            K.jsx)(`ul`, {
                              className: `space-y-2 mb-5 sm:mb-6`,
                              children: [`AI-Driven, Performance-Focused Marketing`, `Full-Funnel Digital Solutions for Higher ROI`, `Personalized, Multi-Platform Growth Strategies`].map(e => (0,
                                K.jsxs)(`li`, {
                                  className: `flex items-start gap-2 text-sm text-gray-600`,
                                  children: [(0,
                                    K.jsx)(`i`, {
                                      className: `ri-check-line text-primary mt-0.5 shrink-0`
                                    }), (0,
                                      K.jsx)(`span`, {
                                        children: e
                                      })]
                                }, e))
                            }), (0,
                              K.jsx)(`button`, {
                                className: `bg-primary hover:bg-primary-dark text-white font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm transition-colors whitespace-nowrap`,
                                children: `Explore How We Drive Growth`
                              })]
                }), (0,
                  K.jsx)(`div`, {
                    className: `w-full sm:w-[80%] lg:w-[450px] shrink-0 order-1 lg:order-2 mx-auto lg:mx-0`,
                    children: (0,
                      K.jsxs)(`div`, {
                        className: `relative`,
                        children: [(0,
                          K.jsx)(`div`, {
                            className: `absolute -top-3 sm:-top-4 -left-3 sm:-left-4 w-full h-full bg-primary/10 rounded-2xl`
                          }), (0,
                            K.jsx)(`img`, {
                              src: `https://readdy.ai/api/search-image?query=A%20dynamic%20digital%20marketing%20agency%20team%20working%20together%20in%20a%20modern%20bright%20open%20office%2C%20creative%20brainstorming%20session%20with%20colorful%20sticky%20notes%20on%20whiteboards%2C%20diverse%20group%20of%20professionals%20collaborating%20and%20smiling%2C%20energetic%20startup%20workplace%20atmosphere%2C%20high%20quality%20photography&width=500&height=500&seq=32&orientation=squarish`,
                              alt: `Best Digital Marketing Agency For Driving Growth`,
                              className: `relative rounded-2xl w-full h-auto object-cover`
                            })]
                      })
                  })]
            })
        })
    })
}
function Wn() {
  return (0,
    K.jsx)(`section`, {
      id: `banner_form`,
      className: `bg-[#1b1b1b] text-white py-10 sm:py-12 md:py-16`,
      children: (0,
        K.jsxs)(`div`, {
          className: `px-4 sm:px-6 md:px-8`,
          children: [(0,
            K.jsxs)(`div`, {
              className: `max-w-5xl mx-auto text-center mb-6 sm:mb-8`,
              children: [(0,
                K.jsxs)(`h2`, {
                  className: `text-xl sm:text-2xl md:text-3xl font-bold mb-2`,
                  children: [`Ready to Improve Your `, (0,
                    K.jsx)(`span`, {
                      className: `text-primary-light`,
                      children: `Digital Performance?`
                    })]
                }), (0,
                  K.jsx)(`p`, {
                    className: `text-gray-400 text-sm sm:text-base`,
                    children: `Get a free consultation and learn how we optimise every channel for growth`
                  })]
            }), (0,
              K.jsx)(`form`, {
                "data-readdy-form": !0,
                action: `https://readdy.ai/api/form/d7s71vcdj3knvn2p2pe0`,
                method: `POST`,
                className: `max-w-5xl mx-auto`,
                id: `cta-form`,
                children: (0,
                  K.jsxs)(`div`, {
                    className: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-5 sm:mb-6`,
                    children: [(0,
                      K.jsx)(`input`, {
                        type: `text`,
                        name: `name`,
                        placeholder: `Your Name`,
                        required: !0,
                        className: `bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-primary-light`
                      }), (0,
                        K.jsx)(`input`, {
                          type: `email`,
                          name: `email`,
                          placeholder: `Email Address`,
                          required: !0,
                          className: `bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-primary-light`
                        }), (0,
                          K.jsx)(`input`, {
                            type: `tel`,
                            name: `phone`,
                            placeholder: `Phone Number`,
                            required: !0,
                            className: `bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-primary-light`
                          }), (0,
                            K.jsx)(`input`, {
                              type: `url`,
                              name: `website`,
                              placeholder: `Website (Optional)`,
                              className: `bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-primary-light`
                            }), (0,
                              K.jsx)(`button`, {
                                type: `submit`,
                                className: `bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-lg text-sm transition-colors whitespace-nowrap`,
                                children: `Submit`
                              })]
                  })
              }), (0,
                K.jsx)(`div`, {
                  className: `max-w-4xl mx-auto flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-8`,
                  children: [{
                    icon: `ri-emotion-happy-line`,
                    text: `16000+ Happy Clients`
                  }, {
                    icon: `ri-trophy-line`,
                    text: `Award Winning Agency`
                  }, {
                    icon: `ri-rocket-line`,
                    text: `16+ Years Experience`
                  }].map(e => (0,
                    K.jsxs)(`div`, {
                      className: `flex items-center gap-2 text-xs sm:text-sm text-gray-300`,
                      children: [(0,
                        K.jsx)(`i`, {
                          className: `${e.icon} text-primary-light`
                        }), (0,
                          K.jsx)(`span`, {
                            children: e.text
                          })]
                    }, e.text))
                })]
        })
    })
}
function Gn() {
  return (0,
    K.jsx)(`section`, {
      className: `bg-white py-10 sm:py-12 md:py-20`,
      children: (0,
        K.jsxs)(`div`, {
          className: `px-4 sm:px-6 md:px-8`,
          children: [(0,
            K.jsxs)(`div`, {
              className: `max-w-3xl mx-auto text-center mb-8 sm:mb-10`,
              children: [(0,
                K.jsx)(`span`, {
                  className: `inline-block bg-primary/10 text-primary-dark text-xs font-semibold px-4 py-1.5 rounded-full mb-3`,
                  children: `Numbers That Prove Our Impact`
                }), (0,
                  K.jsx)(`h2`, {
                    className: `text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2`,
                    children: `Stats That Define KeksinTech`
                  }), (0,
                    K.jsx)(`p`, {
                      className: `text-gray-500 text-sm sm:text-base`,
                      children: `Data-Driven Results That Speak For Themselves`
                    })]
            }), (0,
              K.jsx)(`div`, {
                className: `max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6`,
                children: Dn.map((e, t) => (0,
                  K.jsxs)(`div`, {
                    className: `text-center p-5 sm:p-6 md:p-8 ${t === 1 ? `sm:border-x sm:border-gray-100` : ``}`,
                    children: [(0,
                      K.jsx)(`p`, {
                        className: `text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-2 sm:mb-3`,
                        children: e.number
                      }), (0,
                        K.jsx)(`p`, {
                          className: `text-sm text-gray-600`,
                          children: e.description
                        })]
                  }, t))
              })]
        })
    })
}
function Kn() {
  return (0,
    K.jsxs)(`section`, {
      className: `bg-gray-50 py-10 sm:py-12 md:py-20 overflow-hidden`,
      children: [(0,
        K.jsx)(`div`, {
          className: `px-4 sm:px-6 md:px-8 mb-8 sm:mb-10`,
          children: (0,
            K.jsxs)(`div`, {
              className: `max-w-3xl mx-auto text-center`,
              children: [(0,
                K.jsx)(`h2`, {
                  className: `text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2`,
                  children: `Trusted by Global Brands`
                }), (0,
                  K.jsx)(`p`, {
                    className: `text-gray-500 text-xs sm:text-sm md:text-base`,
                    children: `As a leading digital marketing company, KeksinTech works with global brands to deliver consistent, growth-focused digital results.`
                  })]
            })
        }), (0,
          K.jsx)(`div`, {
            className: `relative mb-5 sm:mb-6 overflow-hidden`,
            children: (0,
              K.jsx)(`div`, {
                className: `flex animate-scroll-left gap-6 sm:gap-8 w-max`,
                children: [...On, ...On, ...On].map((e, t) => (0,
                  K.jsx)(`div`, {
                    className: `flex items-center justify-center h-20 sm:h-24 w-[170px] sm:w-[220px] shrink-0 grayscale hover:grayscale-0 transition-all opacity-70 hover:opacity-100`,
                    children: (0,
                      K.jsx)(`img`, {
                        src: e,
                        alt: `Partner`,
                        className: `max-h-20 sm:max-h-20 w-auto object-contain`
                      })
                  }, t))
              })
          }), (0,
            K.jsx)(`div`, {
              className: `relative overflow-hidden`,
              children: (0,
                K.jsx)(`div`, {
                  className: `flex animate-scroll-right gap-6 sm:gap-8 w-max`,
                  children: [...kn, ...kn, ...kn].map((e, t) => (0,
                    K.jsx)(`div`, {
                      className: `flex items-center justify-center h-20 sm:h-24 w-[170px] sm:w-[220px] shrink-0 grayscale hover:grayscale-0 transition-all opacity-70 hover:opacity-100`,
                      children: (0,
                        K.jsx)(`img`, {
                          src: e,
                          alt: `Partner`,
                          className: `max-h-20 sm:max-h-20 w-auto object-contain`
                        })
                    }, t))
                })
            })]
    })
}
function qn({ data: e, reverse: t = !1 }) {
  let [n, r] = (0,
    v.useState)(!1)
    , i = n ? e.tools : e.tools.slice(0, 6);
  return (0,
    K.jsxs)(`div`, {
      className: `flex flex-col ${t ? `lg:flex-row-reverse` : `lg:flex-row`} gap-6 md:gap-8 lg:gap-12 items-start`,
      children: [(0,
        K.jsx)(`div`, {
          className: `w-full lg:w-[380px] shrink-0`,
          children: (0,
            K.jsxs)(`div`, {
              className: `relative`,
              children: [(0,
                K.jsx)(`div`, {
                  className: `absolute -top-3 -left-3 w-full h-full bg-primary/10 rounded-xl`
                }), (0,
                  K.jsx)(`img`, {
                    src: e.image,
                    alt: e.title,
                    className: `relative rounded-xl w-full h-[220px] sm:h-[260px] lg:h-[280px] object-cover`
                  })]
            })
        }), (0,
          K.jsxs)(`div`, {
            className: `flex-1 min-w-0`,
            children: [(0,
              K.jsxs)(`div`, {
                className: `flex items-center gap-2 mb-3`,
                children: [(0,
                  K.jsx)(`i`, {
                    className: `ri-checkbox-circle-line text-primary`
                  }), (0,
                    K.jsx)(`span`, {
                      className: `text-sm font-semibold text-primary-dark`,
                      children: e.badge
                    })]
              }), (0,
                K.jsxs)(`h2`, {
                  className: `text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4`,
                  children: [e.title.split(` `).slice(0, -1).join(` `), ` `, (0,
                    K.jsx)(`span`, {
                      className: `text-primary`,
                      children: e.title.split(` `).pop()
                    })]
                }), (0,
                  K.jsx)(`p`, {
                    className: `text-sm text-gray-600 mb-5 sm:mb-6 leading-relaxed`,
                    children: e.description
                  }), (0,
                    K.jsxs)(`div`, {
                      className: `bg-gray-50 rounded-xl p-4 sm:p-5 mb-4 sm:mb-5`,
                      children: [(0,
                        K.jsxs)(`h3`, {
                          className: `flex items-center gap-2 text-sm font-semibold text-gray-800 mb-3`,
                          children: [(0,
                            K.jsx)(`i`, {
                              className: `ri-rocket-line text-primary`
                            }), `Core Services`]
                        }), (0,
                          K.jsx)(`div`, {
                            className: `flex flex-wrap gap-2`,
                            children: e.coreServices.map(e => (0,
                              K.jsx)(`span`, {
                                className: `bg-white border border-gray-200 text-gray-700 text-xs px-3 py-1.5 rounded-full`,
                                children: e
                              }, e))
                          })]
                    }), (0,
                      K.jsxs)(`div`, {
                        className: `bg-gray-50 rounded-xl p-4 sm:p-5 mb-4 sm:mb-5`,
                        children: [(0,
                          K.jsxs)(`h3`, {
                            className: `flex items-center gap-2 text-sm font-semibold text-gray-800 mb-3`,
                            children: [(0,
                              K.jsx)(`i`, {
                                className: `ri-tools-line text-primary`
                              }), `Key Tools`]
                          }), (0,
                            K.jsx)(`div`, {
                              className: `flex flex-wrap gap-2`,
                              children: i.map(e => (0,
                                K.jsx)(`span`, {
                                  className: `bg-white border border-gray-200 text-gray-700 text-xs px-3 py-1.5 rounded-full`,
                                  children: e
                                }, e))
                            }), e.tools.length > 6 && (0,
                              K.jsxs)(`button`, {
                                onClick: () => r(!n),
                                className: `mt-3 text-xs text-primary-dark hover:text-primary-dark font-medium flex items-center gap-1`,
                                children: [n ? `Show Less` : `Read More`, (0,
                                  K.jsx)(`i`, {
                                    className: n ? `ri-arrow-up-s-line` : `ri-arrow-down-s-line`
                                  })]
                              })]
                      }), (0,
                        K.jsxs)(`a`, {
                          href: `#contact`,
                          className: `inline-flex items-center gap-2 btn-hover-effect bg-primary hover:bg-primary-dark text-white font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm transition-colors whitespace-nowrap`,
                          children: [(0,
                            K.jsx)(`span`, {
                              children: `Start Marketing Growth`
                            }), (0,
                              K.jsx)(`i`, {
                                className: `ri-arrow-right-line`
                              })]
                        })]
          })]
    })
}
function Jn() {
  return (0,
    K.jsx)(`section`, {
      id: `services`,
      className: `bg-white py-10 sm:py-12 md:py-20`,
      children: (0,
        K.jsx)(`div`, {
          className: `px-4 sm:px-6 md:px-8`,
          children: (0,
            K.jsxs)(`div`, {
              className: `max-w-6xl mx-auto space-y-12 sm:space-y-16 md:space-y-24`,
              children: [(0,
                K.jsx)(qn, {
                  data: An
                }), (0,
                  K.jsx)(qn, {
                    data: jn,
                    reverse: !0
                  }), (0,
                    K.jsx)(qn, {
                      data: Mn
                    })]
            })
        })
    })
}
function Yn() {
  return (0,
    K.jsxs)(`section`, {
      className: `bg-[#0f0f23] text-white py-10 sm:py-12 md:py-20 relative overflow-hidden`,
      children: [(0,
        K.jsx)(`div`, {
          className: `absolute top-0 left-0 w-1 h-full bg-primary`
        }), (0,
          K.jsx)(`div`, {
            className: `px-4 sm:px-6 md:px-8`,
            children: (0,
              K.jsxs)(`div`, {
                className: `max-w-6xl mx-auto`,
                children: [(0,
                  K.jsxs)(`div`, {
                    className: `text-center mb-8 sm:mb-10`,
                    children: [(0,
                      K.jsx)(`span`, {
                        className: `inline-block bg-primary/20 text-primary-light text-xs font-semibold px-4 py-1.5 rounded-full mb-3`,
                        children: `Problem We Solve`
                      }), (0,
                        K.jsx)(`h2`, {
                          className: `text-xl sm:text-2xl md:text-3xl font-bold`,
                          children: `For SMBs to Large Enterprises`
                        })]
                  }), (0,
                    K.jsx)(`div`, {
                      className: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6`,
                      children: Nn.map(e => (0,
                        K.jsxs)(`div`, {
                          className: `bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-4 sm:p-5 md:p-6 transition-all group`,
                          children: [(0,
                            K.jsxs)(`div`, {
                              className: `flex items-center justify-between mb-3 sm:mb-4`,
                              children: [(0,
                                K.jsx)(`span`, {
                                  className: `text-2xl sm:text-3xl font-bold text-primary-light/30`,
                                  children: e.number
                                }), (0,
                                  K.jsx)(`div`, {
                                    className: `w-8 h-8 sm:w-10 flex items-center justify-center rounded-lg bg-primary/20 text-primary-light`,
                                    children: (0,
                                      K.jsx)(`i`, {
                                        className: `${e.icon} text-base sm:text-lg`
                                      })
                                  })]
                            }), (0,
                              K.jsx)(`h3`, {
                                className: `text-sm sm:text-base font-semibold mb-2`,
                                children: e.title
                              }), (0,
                                K.jsx)(`p`, {
                                  className: `text-xs sm:text-sm text-gray-400 mb-3 sm:mb-4 leading-relaxed`,
                                  children: e.description
                                }), (0,
                                  K.jsxs)(`div`, {
                                    className: `inline-flex items-center gap-2 bg-primary/20 text-primary-light text-xs font-medium px-3 py-1.5 rounded-full`,
                                    children: [(0,
                                      K.jsx)(`i`, {
                                        className: `ri-arrow-up-line`
                                      }), (0,
                                        K.jsx)(`span`, {
                                          children: e.badge
                                        })]
                                  })]
                        }, e.number))
                    })]
              })
          })]
    })
}
function Xn() {
  let [e, t] = (0,
    v.useState)(`travel`)
    , n = Pn.find(t => t.id === e);
  return (0,
    K.jsx)(`section`, {
      id: `case-studies`,
      className: `bg-white py-10 sm:py-12 md:py-20`,
      children: (0,
        K.jsx)(`div`, {
          className: `px-4 sm:px-6 md:px-8`,
          children: (0,
            K.jsxs)(`div`, {
              className: `max-w-6xl mx-auto`,
              children: [(0,
                K.jsxs)(`div`, {
                  className: `text-center mb-6 sm:mb-8`,
                  children: [(0,
                    K.jsx)(`h2`, {
                      className: `text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2`,
                      children: `Growth You Can Measure + Results You Can Trust`
                    }), (0,
                      K.jsx)(`p`, {
                        className: `text-gray-500 text-sm sm:text-base max-w-2xl mx-auto`,
                        children: `Explore the challenges our clients faced and how our data-driven digital marketing services delivered clear, measurable improvements.`
                      })]
                }), (0,
                  K.jsx)(`div`, {
                    className: `flex flex-wrap justify-center gap-2 sm:gap-3 mb-6 sm:mb-8`,
                    children: Pn.map(n => (0,
                      K.jsxs)(`button`, {
                        onClick: () => t(n.id),
                        className: `flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${e === n.id ? `bg-primary text-white` : `bg-gray-100 text-gray-600 hover:bg-gray-200`}`,
                        children: [(0,
                          K.jsx)(`i`, {
                            className: `${n.icon} text-xs`
                          }), (0,
                            K.jsx)(`span`, {
                              children: n.label
                            })]
                      }, n.id))
                  }), (0,
                    K.jsxs)(`div`, {
                      className: `bg-gray-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8`,
                      children: [(0,
                        K.jsxs)(`div`, {
                          className: `flex flex-col lg:flex-row gap-6 sm:gap-8`,
                          children: [(0,
                            K.jsxs)(`div`, {
                              className: `flex-1`,
                              children: [(0,
                                K.jsx)(`span`, {
                                  className: `inline-block bg-primary/10 text-primary-dark text-xs font-semibold px-3 py-1 rounded-full mb-3 sm:mb-4`,
                                  children: n.client
                                }), (0,
                                  K.jsxs)(`div`, {
                                    className: `mb-4 sm:mb-5`,
                                    children: [(0,
                                      K.jsxs)(`h3`, {
                                        className: `flex items-center gap-2 text-sm font-semibold text-gray-800 mb-2`,
                                        children: [(0,
                                          K.jsx)(`i`, {
                                            className: `ri-error-warning-line text-red-500`
                                          }), `The Challenge`]
                                      }), (0,
                                        K.jsx)(`p`, {
                                          className: `text-sm text-gray-600 leading-relaxed`,
                                          children: n.challenge
                                        })]
                                  }), (0,
                                    K.jsxs)(`div`, {
                                      className: `mb-4 sm:mb-6`,
                                      children: [(0,
                                        K.jsxs)(`h3`, {
                                          className: `flex items-center gap-2 text-sm font-semibold text-gray-800 mb-2`,
                                          children: [(0,
                                            K.jsx)(`i`, {
                                              className: `ri-lightbulb-line text-primary`
                                            }), `The Solution`]
                                        }), (0,
                                          K.jsx)(`p`, {
                                            className: `text-sm text-gray-600 leading-relaxed`,
                                            children: n.solution
                                          })]
                                    })]
                            }), (0,
                              K.jsx)(`div`, {
                                className: `w-full lg:w-[320px] shrink-0`,
                                children: (0,
                                  K.jsx)(`img`, {
                                    src: n.image,
                                    alt: n.label,
                                    className: `rounded-xl w-full h-[180px] sm:h-[200px] lg:h-[280px] object-cover`
                                  })
                              })]
                        }), (0,
                          K.jsxs)(`div`, {
                            className: `mt-6 sm:mt-8`,
                            children: [(0,
                              K.jsx)(`h3`, {
                                className: `text-sm sm:text-base font-semibold text-gray-800 mb-3 sm:mb-4`,
                                children: `Impact & Results`
                              }), (0,
                                K.jsx)(`div`, {
                                  className: `grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4`,
                                  children: n.metrics.map((e, t) => (0,
                                    K.jsxs)(`div`, {
                                      className: `bg-white rounded-xl p-3 sm:p-4 text-center border border-gray-100`,
                                      children: [(0,
                                        K.jsx)(`div`, {
                                          className: `w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-lg bg-primary/10 text-primary mx-auto mb-2`,
                                          children: (0,
                                            K.jsx)(`i`, {
                                              className: `${e.icon} text-xs sm:text-sm`
                                            })
                                        }), (0,
                                          K.jsx)(`p`, {
                                            className: `text-base sm:text-lg md:text-xl font-bold text-primary mb-1`,
                                            children: e.value
                                          }), (0,
                                            K.jsx)(`p`, {
                                              className: `text-xs text-gray-600 mb-1`,
                                              children: e.label
                                            }), (0,
                                              K.jsx)(`p`, {
                                                className: `text-xs text-gray-400`,
                                                children: e.change
                                              })]
                                    }, t))
                                }), (0,
                                  K.jsxs)(`div`, {
                                    className: `mt-3 sm:mt-4 inline-flex items-center gap-2 bg-primary/10 text-primary-dark text-xs sm:text-sm font-medium px-3 sm:px-4 py-2 rounded-full`,
                                    children: [(0,
                                      K.jsx)(`i`, {
                                        className: `ri-trophy-line`
                                      }), (0,
                                        K.jsx)(`span`, {
                                          children: n.resultBadge
                                        })]
                                  })]
                          })]
                    })]
            })
        })
    })
}
function Zn() {
  return (0,
    K.jsx)(`section`, {
      id: `industries`,
      className: `bg-gray-50 py-10 sm:py-12 md:py-20`,
      children: (0,
        K.jsxs)(`div`, {
          className: `px-4 sm:px-6 md:px-8`,
          children: [(0,
            K.jsxs)(`div`, {
              className: `max-w-5xl mx-auto text-center mb-8 sm:mb-10`,
              children: [(0,
                K.jsx)(`h2`, {
                  className: `text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3`,
                  children: `Industry-Focused Digital Expertise`
                }), (0,
                  K.jsx)(`p`, {
                    className: `text-gray-500 text-sm sm:text-base`,
                    children: `We understand the unique challenges businesses face across industries. Using data, market insights, and user behavior, we build campaigns that increase visibility, attract high-quality leads, and accelerate digital growth.`
                  })]
            }), (0,
              K.jsx)(`div`, {
                className: `max-w-5xl mx-auto flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4`,
                children: Fn.map(e => (0,
                  K.jsxs)(`div`, {
                    className: `flex items-center gap-2 bg-white border border-gray-200 hover:border-primary-light hover:shadow-sm text-gray-700 text-xs sm:text-sm px-3 sm:px-4 py-2 sm:py-2.5 rounded-full transition-all cursor-pointer`,
                    children: [(0,
                      K.jsx)(`i`, {
                        className: `${e.icon} text-primary`
                      }), (0,
                        K.jsx)(`span`, {
                          children: e.name
                        })]
                  }, e.name))
              })]
        })
    })
}
function Qn() {
  let [e, t] = (0,
    v.useState)(0);
  return (0,
    K.jsx)(`section`, {
      id: `results`,
      className: `bg-white py-10 sm:py-12 md:py-20`,
      children: (0,
        K.jsx)(`div`, {
          className: `px-4 sm:px-6 md:px-8`,
          children: (0,
            K.jsxs)(`div`, {
              className: `max-w-6xl mx-auto flex flex-col lg:flex-row gap-8 sm:gap-10`,
              children: [(0,
                K.jsxs)(`div`, {
                  className: `lg:w-[380px] shrink-0`,
                  children: [(0,
                    K.jsxs)(`h2`, {
                      className: `text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4`,
                      children: [`The Results You Need`, (0,
                        K.jsx)(`br`, {}), (0,
                          K.jsx)(`span`, {
                            className: `text-primary`,
                            children: `From the Best Digital Marketing Services`
                          })]
                    }), (0,
                      K.jsx)(`p`, {
                        className: `text-sm text-gray-600 leading-relaxed`,
                        children: `At KeksinTech, we provide the best digital marketing services that help you achieve your business goals quickly and efficiently. Using AI insights, LLM-based optimization, and proven strategies, we give your brand the support it needs to grow. Our work with top technology platforms helps us deliver strong results across every channel.`
                      })]
                }), (0,
                  K.jsx)(`div`, {
                    className: `flex-1 space-y-2 sm:space-y-3`,
                    children: In.map((n, r) => (0,
                      K.jsxs)(`div`, {
                        className: `border border-gray-200 rounded-xl overflow-hidden`,
                        children: [(0,
                          K.jsxs)(`button`, {
                            onClick: () => t(e === r ? null : r),
                            className: `w-full flex items-center justify-between px-4 sm:px-5 py-3 sm:py-4 text-left hover:bg-gray-50 transition-colors`,
                            children: [(0,
                              K.jsx)(`span`, {
                                className: `text-sm sm:text-base font-semibold text-gray-800`,
                                children: n.title
                              }), (0,
                                K.jsx)(`span`, {
                                  className: `w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center rounded-full bg-primary text-white text-xs sm:text-sm transition-transform ${e === r ? `rotate-45` : ``}`,
                                  children: `+`
                                })]
                          }), e === r && (0,
                            K.jsx)(`div`, {
                              className: `px-4 sm:px-5 pb-3 sm:pb-4`,
                              children: (0,
                                K.jsx)(`p`, {
                                  className: `text-sm text-gray-600 leading-relaxed`,
                                  children: n.content
                                })
                            })]
                      }, r))
                  })]
            })
        })
    })
}
function $n() {
  let [e, t] = (0,
    v.useState)(0);
  return (0,
    K.jsx)(`section`, {
      id: `testimonials`,
      className: `bg-gray-50 py-10 sm:py-12 md:py-20`,
      children: (0,
        K.jsx)(`div`, {
          className: `px-4 sm:px-6 md:px-8`,
          children: (0,
            K.jsxs)(`div`, {
              className: `max-w-6xl mx-auto`,
              children: [(0,
                K.jsxs)(`div`, {
                  className: `text-center mb-8 sm:mb-10`,
                  children: [(0,
                    K.jsx)(`h2`, {
                      className: `text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2`,
                      children: `What Our Clients Have To Say`
                    }), (0,
                      K.jsx)(`p`, {
                        className: `text-gray-500 text-sm sm:text-base max-w-2xl mx-auto`,
                        children: `We've partnered with more than 16K clients, and we truly value every relationship. Here's what they share about our digital marketing services.`
                      })]
                }), (0,
                  K.jsxs)(`div`, {
                    className: `flex flex-col lg:flex-row gap-4 sm:gap-6`,
                    children: [(0,
                      K.jsxs)(`div`, {
                        className: `lg:w-[260px] xl:w-[280px] shrink-0 bg-[#1b1b1b] text-white rounded-xl sm:rounded-2xl p-5 sm:p-6 flex flex-col justify-between`,
                        children: [(0,
                          K.jsxs)(`div`, {
                            children: [(0,
                              K.jsx)(`p`, {
                                className: `text-base sm:text-lg font-semibold mb-3`,
                                children: `Join us and become our next success story`
                              }), (0,
                                K.jsx)(`div`, {
                                  className: `flex text-primary-light mb-4`,
                                  children: [1, 2, 3, 4, 5].map(e => (0,
                                    K.jsx)(`i`, {
                                      className: `ri-star-fill text-sm`
                                    }, e))
                                }), (0,
                                  K.jsxs)(`a`, {
                                    href: `#`,
                                    className: `inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white text-xs sm:text-sm font-medium px-4 py-2 sm:py-2.5 rounded-full transition-colors`,
                                    children: [`View Verified Reviews`, (0,
                                      K.jsx)(`i`, {
                                        className: `ri-arrow-right-line`
                                      })]
                                  })]
                          }), (0,
                            K.jsxs)(`div`, {
                              className: `mt-4 sm:mt-6 flex items-center gap-2 text-sm text-gray-400`,
                              children: [(0,
                                K.jsx)(`div`, {
                                  className: `w-8 h-8 flex items-center justify-center rounded bg-white/10 text-white font-bold text-xs`,
                                  children: `C`
                                }), (0,
                                  K.jsx)(`span`, {
                                    children: `600+ reviews`
                                  })]
                            })]
                      }), (0,
                        K.jsxs)(`div`, {
                          className: `flex-1 relative`,
                          children: [(0,
                            K.jsxs)(`div`, {
                              className: `flex gap-2 mb-3 sm:mb-4 justify-end`,
                              children: [(0,
                                K.jsx)(`button`, {
                                  onClick: () => t(e => (e - 1 + q.length) % q.length),
                                  className: `w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-600 hover:bg-primary hover:text-white hover:border-primary transition-colors`,
                                  children: (0,
                                    K.jsx)(`i`, {
                                      className: `ri-arrow-left-s-line`
                                    })
                                }), (0,
                                  K.jsx)(`button`, {
                                    onClick: () => t(e => (e + 1) % q.length),
                                    className: `w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-600 hover:bg-primary hover:text-white hover:border-primary transition-colors`,
                                    children: (0,
                                      K.jsx)(`i`, {
                                        className: `ri-arrow-right-s-line`
                                      })
                                  })]
                            }), (0,
                              K.jsxs)(`div`, {
                                className: `bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 border border-gray-100 shadow-sm`,
                                children: [(0,
                                  K.jsxs)(`div`, {
                                    className: `flex items-center gap-3 mb-4`,
                                    children: [(0,
                                      K.jsx)(`img`, {
                                        src: q[e].avatar,
                                        alt: q[e].name,
                                        className: `w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover`
                                      }), (0,
                                        K.jsxs)(`div`, {
                                          children: [(0,
                                            K.jsx)(`h4`, {
                                              className: `text-sm font-semibold text-gray-800`,
                                              children: q[e].name
                                            }), (0,
                                              K.jsx)(`p`, {
                                                className: `text-xs text-gray-500`,
                                                children: q[e].position
                                              }), (0,
                                                K.jsx)(`div`, {
                                                  className: `flex text-primary-light mt-0.5`,
                                                  children: Array.from({
                                                    length: q[e].stars
                                                  }).map((e, t) => (0,
                                                    K.jsx)(`i`, {
                                                      className: `ri-star-fill text-xs`
                                                    }, t))
                                                })]
                                        })]
                                  }), (0,
                                    K.jsx)(`div`, {
                                      className: `w-full h-px bg-gray-100 mb-3 sm:mb-4`
                                    }), (0,
                                      K.jsxs)(`p`, {
                                        className: `text-sm text-gray-600 leading-relaxed italic`,
                                        children: [`“`, q[e].text, `”`]
                                      })]
                              })]
                        })]
                  })]
            })
        })
    })
}
function er() {
  let [e, t] = (0,
    v.useState)(null)
    , n = Ln.slice(0, 4)
    , r = Ln.slice(4);
  return (0,
    K.jsx)(`section`, {
      id: `faqs`,
      className: `bg-white py-10 sm:py-12 md:py-20`,
      children: (0,
        K.jsx)(`div`, {
          className: `px-4 sm:px-6 md:px-8`,
          children: (0,
            K.jsxs)(`div`, {
              className: `max-w-5xl mx-auto`,
              children: [(0,
                K.jsxs)(`div`, {
                  className: `text-center mb-8 sm:mb-10`,
                  children: [(0,
                    K.jsx)(`h2`, {
                      className: `text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2`,
                      children: `FAQs (Frequently Asked Questions)`
                    }), (0,
                      K.jsx)(`p`, {
                        className: `text-gray-500 text-sm sm:text-base`,
                        children: `Clear answers to help you understand our digital marketing solutions better.`
                      })]
                }), (0,
                  K.jsx)(`div`, {
                    className: `grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3 md:gap-4`,
                    children: [n, r].map((n, r) => (0,
                      K.jsx)(`div`, {
                        className: `space-y-2 sm:space-y-3`,
                        children: n.map((n, i) => {
                          let a = r * 4 + i;
                          return (0,
                            K.jsxs)(`div`, {
                              className: `border border-gray-200 rounded-xl overflow-hidden`,
                              children: [(0,
                                K.jsxs)(`button`, {
                                  onClick: () => t(e === a ? null : a),
                                  className: `w-full flex items-start justify-between gap-3 px-4 sm:px-5 py-3 sm:py-4 text-left hover:bg-gray-50 transition-colors`,
                                  children: [(0,
                                    K.jsx)(`span`, {
                                      className: `text-sm font-medium text-gray-800`,
                                      children: n.question
                                    }), (0,
                                      K.jsx)(`span`, {
                                        className: `shrink-0 w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center rounded-full bg-primary text-white text-xs sm:text-sm`,
                                        children: e === a ? `−` : `+`
                                      })]
                                }), e === a && (0,
                                  K.jsx)(`div`, {
                                    className: `px-4 sm:px-5 pb-3 sm:pb-4`,
                                    children: (0,
                                      K.jsx)(`p`, {
                                        className: `text-sm text-gray-600 leading-relaxed`,
                                        children: n.answer
                                      })
                                  })]
                            }, a)
                        }
                        )
                      }, r))
                  })]
            })
        })
    })
}
function tr() {
  return (0,
    K.jsx)(`section`, {
      id: `blog`,
      className: `bg-gray-50 py-10 sm:py-12 md:py-20`,
      children: (0,
        K.jsx)(`div`, {
          className: `px-4 sm:px-6 md:px-8`,
          children: (0,
            K.jsxs)(`div`, {
              className: `max-w-6xl mx-auto`,
              children: [(0,
                K.jsx)(`h2`, {
                  className: `text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8 sm:mb-10`,
                  children: `What to Read Next`
                }), (0,
                  K.jsx)(`div`, {
                    className: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6`,
                    children: Rn.map((e, t) => (0,
                      K.jsxs)(`article`, {
                        className: `bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow`,
                        children: [(0,
                          K.jsxs)(`div`, {
                            className: `relative h-[180px] sm:h-[200px] overflow-hidden`,
                            children: [(0,
                              K.jsx)(`img`, {
                                src: e.image,
                                alt: e.title,
                                className: `w-full h-full object-cover`
                              }), (0,
                                K.jsx)(`div`, {
                                  className: `absolute inset-0 bg-gradient-to-t from-black/40 to-transparent`
                                })]
                          }), (0,
                            K.jsxs)(`div`, {
                              className: `p-4 sm:p-5`,
                              children: [(0,
                                K.jsx)(`h3`, {
                                  className: `text-sm sm:text-base font-semibold text-gray-800 mb-2 line-clamp-2`,
                                  children: e.title
                                }), (0,
                                  K.jsx)(`p`, {
                                    className: `text-xs text-gray-500 mb-3 sm:mb-4`,
                                    children: e.date
                                  }), (0,
                                    K.jsxs)(`a`, {
                                      href: e.link,
                                      className: `inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white text-xs font-medium px-4 py-2 rounded-full transition-colors`,
                                      children: [(0,
                                        K.jsx)(`span`, {
                                          children: `Read More`
                                        }), (0,
                                          K.jsx)(`i`, {
                                            className: `ri-arrow-right-line`
                                          })]
                                    })]
                            })]
                      }, t))
                  })]
            })
        })
    })
}
function nr() {
  return (0,
    K.jsx)(`section`, {
      id: `contact`,
      className: `bg-[#0f0f23] text-white py-10 sm:py-12 md:py-20`,
      children: (0,
        K.jsx)(`div`, {
          className: `px-4 sm:px-6 md:px-8`,
          children: (0,
            K.jsxs)(`div`, {
              className: `max-w-6xl mx-auto`,
              children: [(0,
                K.jsxs)(`div`, {
                  className: `text-center mb-8 sm:mb-10`,
                  children: [(0,
                    K.jsx)(`h2`, {
                      className: `text-xl sm:text-2xl md:text-3xl font-bold mb-2`,
                      children: `Let's talk about you`
                    }), (0,
                      K.jsx)(`p`, {
                        className: `text-gray-400 text-sm sm:text-base`,
                        children: `Our team looks forward to hearing from you and these details will help us to get back`
                      })]
                }), (0,
                  K.jsxs)(`div`, {
                    className: `flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-10`,
                    children: [(0,
                      K.jsxs)(`div`, {
                        className: `lg:w-[320px] shrink-0 bg-white/5 rounded-xl sm:rounded-2xl p-5 sm:p-6`,
                        children: [(0,
                          K.jsxs)(`div`, {
                            className: `flex -space-x-3 mb-4`,
                            children: [(0,
                              K.jsx)(`div`, {
                                className: `w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-300 border-2 border-[#0f0f23] overflow-hidden`,
                                children: (0,
                                  K.jsx)(`img`, {
                                    src: `https://readdy.ai/api/search-image?query=A%20professional%20headshot%20portrait%20of%20a%20confident%20male%20marketing%20executive%20in%20his%20thirties%20wearing%20a%20modern%20suit%2C%20warm%20smile%2C%20clean%20gray%20studio%20background%2C%20corporate%20team%20member%20photography%2C%20high%20quality&width=100&height=100&seq=35&orientation=squarish`,
                                    alt: `Expert`,
                                    className: `w-full h-full object-cover`
                                  })
                              }), (0,
                                K.jsx)(`div`, {
                                  className: `w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-300 border-2 border-[#0f0f23] overflow-hidden`,
                                  children: (0,
                                    K.jsx)(`img`, {
                                      src: `https://readdy.ai/api/search-image?query=A%20professional%20headshot%20portrait%20of%20a%20confident%20businesswoman%20in%20her%20thirties%20wearing%20elegant%20business%20attire%2C%20warm%20approachable%20smile%2C%20clean%20gray%20studio%20background%2C%20corporate%20team%20member%20photography%2C%20high%20quality&width=100&height=100&seq=36&orientation=squarish`,
                                      alt: `Expert`,
                                      className: `w-full h-full object-cover`
                                    })
                                })]
                          }), (0,
                            K.jsx)(`h3`, {
                              className: `text-base sm:text-lg font-semibold mb-2`,
                              children: `Talk to our experts`
                            }), (0,
                              K.jsx)(`p`, {
                                className: `text-sm text-gray-400 mb-4`,
                                children: `Get expert guidance to build the right strategy for your online business growth.`
                              }), (0,
                                K.jsxs)(`a`, {
                                  href: `#`,
                                  className: `inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white text-xs sm:text-sm font-medium px-4 py-2 sm:py-2.5 rounded-full transition-colors mb-3 sm:mb-4`,
                                  children: [(0,
                                    K.jsx)(`span`, {
                                      children: `Schedule a call`
                                    }), (0,
                                      K.jsx)(`i`, {
                                        className: `ri-arrow-right-line`
                                      })]
                                }), (0,
                                  K.jsxs)(`a`, {
                                    href: `https://wa.me/919560133711`,
                                    target: `_blank`,
                                    rel: `noreferrer`,
                                    className: `flex items-center gap-2 text-xs sm:text-sm text-gray-400 hover:text-green-400 transition-colors mb-5 sm:mb-6`,
                                    children: [(0,
                                      K.jsx)(`i`, {
                                        className: `ri-whatsapp-line text-lg`
                                      }), (0,
                                        K.jsx)(`span`, {
                                          children: `WhatsApp Us`
                                        })]
                                  }), (0,
                                    K.jsxs)(`div`, {
                                      children: [(0,
                                        K.jsxs)(`p`, {
                                          className: `text-xs text-gray-500 mb-2 flex items-center gap-2`,
                                          children: [(0,
                                            K.jsx)(`i`, {
                                              className: `ri-phone-line`
                                            }), (0,
                                              K.jsx)(`span`, {
                                                children: `Call us at:`
                                              })]
                                        }), (0,
                                          K.jsxs)(`div`, {
                                            className: `space-y-1`,
                                            children: [(0,
                                              K.jsxs)(`a`, {
                                                href: `tel:+91-9560133711`,
                                                className: `flex items-center gap-2 text-xs sm:text-sm text-gray-300 hover:text-primary-light transition-colors`,
                                                children: [(0,
                                                  K.jsx)(`span`, {
                                                    className: `text-sm sm:text-base`,
                                                    children: `🇮🇳`
                                                  }), (0,
                                                    K.jsx)(`span`, {
                                                      children: `+91-9560133711`
                                                    })]
                                              }), (0,
                                                K.jsxs)(`a`, {
                                                  href: `tel:+1-855-763-0320`,
                                                  className: `flex items-center gap-2 text-xs sm:text-sm text-gray-300 hover:text-primary-light transition-colors`,
                                                  children: [(0,
                                                    K.jsx)(`span`, {
                                                      className: `text-sm sm:text-base`,
                                                      children: `🇺🇸`
                                                    }), (0,
                                                      K.jsx)(`span`, {
                                                        children: `+1-855-763-0320`
                                                      })]
                                                })]
                                          })]
                                    })]
                      }), (0,
                        K.jsx)(`div`, {
                          className: `flex-1 bg-white/5 rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8`,
                          children: (0,
                            K.jsxs)(`form`, {
                              "data-readdy-form": !0,
                              action: `https://readdy.ai/api/form/d7s71vcdj3knvn2p2pe0`,
                              method: `POST`,
                              className: `space-y-4`,
                              id: `contact-form`,
                              children: [(0,
                                K.jsxs)(`div`, {
                                  className: `grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4`,
                                  children: [(0,
                                    K.jsx)(`input`, {
                                      type: `text`,
                                      name: `name`,
                                      placeholder: `Full Name*`,
                                      required: !0,
                                      className: `bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-primary-light`
                                    }), (0,
                                      K.jsx)(`input`, {
                                        type: `email`,
                                        name: `email`,
                                        placeholder: `Email ID*`,
                                        required: !0,
                                        className: `bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-primary-light`
                                      })]
                                }), (0,
                                  K.jsxs)(`div`, {
                                    className: `grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4`,
                                    children: [(0,
                                      K.jsx)(`input`, {
                                        type: `tel`,
                                        name: `phone`,
                                        placeholder: `Phone No*`,
                                        required: !0,
                                        className: `bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-primary-light`
                                      }), (0,
                                        K.jsxs)(`select`, {
                                          name: `budget`,
                                          required: !0,
                                          className: `bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-sm text-gray-400 focus:outline-none focus:border-primary-light`,
                                          children: [(0,
                                            K.jsx)(`option`, {
                                              value: ``,
                                              children: `Budget (select a range)`
                                            }), (0,
                                              K.jsx)(`option`, {
                                                value: `$500 - $1,000`,
                                                children: `$500 - $1,000`
                                              }), (0,
                                                K.jsx)(`option`, {
                                                  value: `$1,000 - $5,000`,
                                                  children: `$1,000 - $5,000`
                                                }), (0,
                                                  K.jsx)(`option`, {
                                                    value: `$5,000 - $10,000`,
                                                    children: `$5,000 - $10,000`
                                                  }), (0,
                                                    K.jsx)(`option`, {
                                                      value: `$10,000 - $25,000`,
                                                      children: `$10,000 - $25,000`
                                                    }), (0,
                                                      K.jsx)(`option`, {
                                                        value: `$25,000+`,
                                                        children: `$25,000+`
                                                      })]
                                        })]
                                  }), (0,
                                    K.jsx)(`textarea`, {
                                      name: `message`,
                                      placeholder: `Description`,
                                      rows: 4,
                                      className: `w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-primary-light resize-none`
                                    }), (0,
                                      K.jsxs)(`div`, {
                                        className: `flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4`,
                                        children: [(0,
                                          K.jsx)(`button`, {
                                            type: `submit`,
                                            className: `bg-primary hover:bg-primary-dark text-white font-semibold px-6 sm:px-8 py-3 rounded-lg text-sm transition-colors whitespace-nowrap`,
                                            children: `Submit`
                                          }), (0,
                                            K.jsxs)(`div`, {
                                              className: `text-xs sm:text-sm text-gray-400`,
                                              children: [`Or directly email us at`, (0,
                                                K.jsx)(`br`, {}), (0,
                                                  K.jsx)(`a`, {
                                                    href: `mailto:contact@keskintech.com`,
                                                    className: `text-primary-light hover:text-primary`,
                                                    children: `contact@keskintech.com`
                                                  })]
                                            })]
                                      }), (0,
                                        K.jsxs)(`p`, {
                                          className: `text-xs text-gray-500 flex items-center gap-1`,
                                          children: [(0,
                                            K.jsx)(`i`, {
                                              className: `ri-circle-fill text-[6px]`
                                            }), `For Job Opportunities: `, (0,
                                              K.jsx)(`a`, {
                                                href: `mailto:jobs@keskintech.com`,
                                                className: `text-primary-light hover:text-primary`,
                                                children: `jobs@keskintech.com`
                                              }), `, or visit our `, (0,
                                                K.jsx)(`a`, {
                                                  href: `#`,
                                                  className: `text-primary-light hover:text-primary`,
                                                  children: `careers page`
                                                })]
                                        })]
                            })
                        })]
                  })]
            })
        })
    })
}
function rr() {
  return (0,
    K.jsxs)(`div`, {
      className: `min-h-screen bg-white`,
      children: [(0,
        K.jsx)(Y, {}), (0,
          K.jsxs)(`main`, {
            children: [(0,
              K.jsx)(Vn, {}), (0,
                K.jsx)(Hn, {}), (0,
                  K.jsx)(Un, {}), (0,
                    K.jsx)(Wn, {}), (0,
                      K.jsx)(Gn, {}), (0,
                        K.jsx)(Kn, {}), (0,
                          K.jsx)(Jn, {}), (0,
                            K.jsx)(Yn, {}), (0,
                              K.jsx)(Xn, {}), (0,
                                K.jsx)(Zn, {}), (0,
                                  K.jsx)(Qn, {}), (0,
                                    K.jsx)($n, {}), (0,
                                      K.jsx)(er, {}), (0,
                                        K.jsx)(tr, {}), (0,
                                          K.jsx)(nr, {})]
          }), (0,
            K.jsx)(X, {}), (0,
              K.jsx)(Z, {}), (0,
                K.jsx)(Q, {})]
    })
}
function $({ data: e }) {
  return (0,
    v.useEffect)(() => {
      window.scrollTo(0, 0)
    }
      , []),
    (0,
      K.jsxs)(`div`, {
        className: `min-h-screen bg-white`,
        children: [(0,
          K.jsx)(Y, {}), (0,
            K.jsxs)(`main`, {
              children: [(0,
                K.jsxs)(`section`, {
                  className: `relative bg-gradient-to-br from-[#0f0f23] via-[#1a1a3e] to-[#16213e] text-white overflow-hidden`,
                  children: [(0,
                    K.jsx)(`div`, {
                      className: `absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5`
                    }), (0,
                      K.jsx)(`div`, {
                        className: `px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-24 relative z-10`,
                        children: (0,
                          K.jsxs)(`div`, {
                            className: `max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-8 sm:gap-10`,
                            children: [(0,
                              K.jsxs)(`div`, {
                                className: `flex-1 text-center lg:text-left`,
                                children: [(0,
                                  K.jsxs)(`div`, {
                                    className: `flex items-center gap-2 mb-3 sm:mb-4 justify-center lg:justify-start`,
                                    children: [(0,
                                      K.jsx)(`div`, {
                                        className: `w-9 h-9 sm:w-10 flex items-center justify-center rounded-lg bg-primary/20 text-primary`,
                                        children: (0,
                                          K.jsx)(`i`, {
                                            className: `${e.icon} text-lg sm:text-xl`
                                          })
                                      }), (0,
                                        K.jsx)(`span`, {
                                          className: `text-sm font-medium text-primary-light`,
                                          children: e.title
                                        })]
                                  }), (0,
                                    K.jsxs)(`h1`, {
                                      className: `text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 leading-tight`,
                                      children: [e.subtitle.split(` `).slice(0, -1).join(` `), ` `, (0,
                                        K.jsx)(`span`, {
                                          className: `text-primary`,
                                          children: e.subtitle.split(` `).pop()
                                        })]
                                    }), (0,
                                      K.jsx)(`p`, {
                                        className: `text-gray-300 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 max-w-xl mx-auto lg:mx-0`,
                                        children: e.description
                                      }), (0,
                                        K.jsxs)(`div`, {
                                          className: `flex flex-col sm:flex-row gap-3 justify-center lg:justify-start`,
                                          children: [(0,
                                            K.jsxs)(`a`, {
                                              href: `#contact`,
                                              className: `inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm transition-colors whitespace-nowrap`,
                                              children: [(0,
                                                K.jsx)(`span`, {
                                                  children: `Get a Free Consultation`
                                                }), (0,
                                                  K.jsx)(`i`, {
                                                    className: `ri-arrow-right-line`
                                                  })]
                                            }), (0,
                                              K.jsxs)(G, {
                                                to: `/`,
                                                className: `inline-flex items-center justify-center gap-2 border border-white/30 hover:bg-white/10 text-white font-medium px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm transition-colors whitespace-nowrap`,
                                                children: [(0,
                                                  K.jsx)(`i`, {
                                                    className: `ri-arrow-left-line`
                                                  }), (0,
                                                    K.jsx)(`span`, {
                                                      children: `Back to Home`
                                                    })]
                                              })]
                                        })]
                              }), (0,
                                K.jsx)(`div`, {
                                  className: `w-full sm:w-[80%] lg:w-[420px] xl:w-[450px] shrink-0 mx-auto lg:mx-0`,
                                  children: (0,
                                    K.jsx)(`img`, {
                                      src: e.image,
                                      alt: e.title,
                                      className: `rounded-xl sm:rounded-2xl w-full h-[240px] sm:h-[280px] md:h-[340px] object-cover shadow-2xl`
                                    })
                                })]
                          })
                      })]
                }), (0,
                  K.jsx)(`section`, {
                    className: `bg-white py-8 sm:py-10 md:py-14 border-b border-gray-100`,
                    children: (0,
                      K.jsx)(`div`, {
                        className: `px-4 sm:px-6 md:px-8`,
                        children: (0,
                          K.jsx)(`div`, {
                            className: `max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6`,
                            children: e.stats.map((e, t) => (0,
                              K.jsxs)(`div`, {
                                className: `bg-gray-50 rounded-xl p-5 sm:p-6 text-center border border-gray-100`,
                                children: [(0,
                                  K.jsx)(`p`, {
                                    className: `text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-2`,
                                    children: e.value
                                  }), (0,
                                    K.jsx)(`p`, {
                                      className: `text-sm text-gray-600`,
                                      children: e.label
                                    })]
                              }, t))
                          })
                      })
                  }), (0,
                    K.jsx)(`section`, {
                      className: `bg-gray-50 py-10 sm:py-12 md:py-20`,
                      children: (0,
                        K.jsx)(`div`, {
                          className: `px-4 sm:px-6 md:px-8`,
                          children: (0,
                            K.jsxs)(`div`, {
                              className: `max-w-5xl mx-auto`,
                              children: [(0,
                                K.jsxs)(`h2`, {
                                  className: `text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8 sm:mb-10`,
                                  children: [`Why Businesses Choose Our `, e.title]
                                }), (0,
                                  K.jsx)(`div`, {
                                    className: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4`,
                                    children: e.benefits.map((e, t) => (0,
                                      K.jsxs)(`div`, {
                                        className: `bg-white rounded-xl p-4 sm:p-5 border border-gray-100 flex items-start gap-3`,
                                        children: [(0,
                                          K.jsx)(`div`, {
                                            className: `w-7 h-7 sm:w-8 flex items-center justify-center rounded-full bg-primary/10 text-primary shrink-0 mt-0.5`,
                                            children: (0,
                                              K.jsx)(`i`, {
                                                className: `ri-check-line text-xs sm:text-sm`
                                              })
                                          }), (0,
                                            K.jsx)(`p`, {
                                              className: `text-sm text-gray-700 leading-relaxed`,
                                              children: e
                                            })]
                                      }, t))
                                  })]
                            })
                        })
                    }), (0,
                      K.jsx)(`section`, {
                        className: `bg-white py-10 sm:py-12 md:py-20`,
                        children: (0,
                          K.jsx)(`div`, {
                            className: `px-4 sm:px-6 md:px-8`,
                            children: (0,
                              K.jsxs)(`div`, {
                                className: `max-w-6xl mx-auto`,
                                children: [(0,
                                  K.jsxs)(`h2`, {
                                    className: `text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8 sm:mb-10`,
                                    children: [`What's Included in Our `, e.title]
                                  }), (0,
                                    K.jsx)(`div`, {
                                      className: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6`,
                                      children: e.features.map((e, t) => (0,
                                        K.jsxs)(`div`, {
                                          className: `bg-white rounded-xl p-5 sm:p-6 border border-gray-100 hover:border-primary-light hover:shadow-sm transition-all`,
                                          children: [(0,
                                            K.jsx)(`div`, {
                                              className: `w-9 h-9 sm:w-10 flex items-center justify-center rounded-lg bg-primary/10 text-primary mb-3 sm:mb-4`,
                                              children: (0,
                                                K.jsx)(`i`, {
                                                  className: `${e.icon} text-base sm:text-lg`
                                                })
                                            }), (0,
                                              K.jsx)(`h3`, {
                                                className: `text-sm sm:text-base font-semibold text-gray-800 mb-2`,
                                                children: e.title
                                              }), (0,
                                                K.jsx)(`p`, {
                                                  className: `text-sm text-gray-600 leading-relaxed`,
                                                  children: e.description
                                                })]
                                        }, t))
                                    })]
                              })
                          })
                      }), (0,
                        K.jsx)(`section`, {
                          className: `bg-gray-50 py-10 sm:py-12 md:py-20`,
                          children: (0,
                            K.jsx)(`div`, {
                              className: `px-4 sm:px-6 md:px-8`,
                              children: (0,
                                K.jsxs)(`div`, {
                                  className: `max-w-5xl mx-auto`,
                                  children: [(0,
                                    K.jsxs)(`h2`, {
                                      className: `text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8 sm:mb-10`,
                                      children: [`Our `, e.title, ` Process`]
                                    }), (0,
                                      K.jsx)(`div`, {
                                        className: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6`,
                                        children: e.process.map((t, n) => (0,
                                          K.jsxs)(`div`, {
                                            className: `relative`,
                                            children: [(0,
                                              K.jsxs)(`div`, {
                                                className: `bg-white rounded-xl p-4 sm:p-6 border border-gray-100 h-full`,
                                                children: [(0,
                                                  K.jsxs)(`span`, {
                                                    className: `inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-3 sm:mb-4`,
                                                    children: [`Step `, t.step]
                                                  }), (0,
                                                    K.jsx)(`h3`, {
                                                      className: `text-sm sm:text-base font-semibold text-gray-800 mb-2`,
                                                      children: t.title
                                                    }), (0,
                                                      K.jsx)(`p`, {
                                                        className: `text-sm text-gray-600 leading-relaxed`,
                                                        children: t.description
                                                      })]
                                              }), n < e.process.length - 1 && (0,
                                                K.jsx)(`div`, {
                                                  className: `hidden lg:block absolute top-1/2 -right-3 w-6 text-primary/40`,
                                                  children: (0,
                                                    K.jsx)(`i`, {
                                                      className: `ri-arrow-right-line text-xl`
                                                    })
                                                })]
                                          }, n))
                                      })]
                                })
                            })
                        }), (0,
                          K.jsx)(`section`, {
                            id: `contact`,
                            className: `bg-[#1b1b1b] text-white py-10 sm:py-12 md:py-16 lg:py-20`,
                            children: (0,
                              K.jsx)(`div`, {
                                className: `px-4 sm:px-6 md:px-8`,
                                children: (0,
                                  K.jsxs)(`div`, {
                                    className: `max-w-3xl mx-auto text-center`,
                                    children: [(0,
                                      K.jsx)(`h2`, {
                                        className: `text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4`,
                                        children: e.ctaTitle
                                      }), (0,
                                        K.jsx)(`p`, {
                                          className: `text-gray-400 text-sm sm:text-base mb-6 sm:mb-8`,
                                          children: e.ctaSubtitle
                                        }), (0,
                                          K.jsxs)(`div`, {
                                            className: `flex flex-col sm:flex-row gap-3 justify-center`,
                                            children: [(0,
                                              K.jsxs)(`a`, {
                                                href: `mailto:contact@keskintech.com`,
                                                className: `btn-hover-effect bg-primary hover:bg-primary-dark text-white font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm transition-colors whitespace-nowrap`,
                                                children: [(0,
                                                  K.jsx)(`span`, {
                                                    children: `Schedule a Free Call`
                                                  }), (0,
                                                    K.jsx)(`i`, {
                                                      className: `ri-arrow-right-line`
                                                    })]
                                              }), (0,
                                                K.jsxs)(G, {
                                                  to: `/`,
                                                  className: `inline-flex items-center justify-center gap-2 border border-white/30 hover:bg-white/10 text-white font-medium px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-sm transition-colors whitespace-nowrap`,
                                                  children: [(0,
                                                    K.jsx)(`i`, {
                                                      className: `ri-arrow-left-line`
                                                    }), (0,
                                                      K.jsx)(`span`, {
                                                        children: `Explore More Services`
                                                      })]
                                                })]
                                          })]
                                  })
                              })
                          })]
            }), (0,
              K.jsx)(X, {}), (0,
                K.jsx)(Z, {}), (0,
                  K.jsx)(Q, {})]
      })
}
var ir = {
  title: `SEO Services`,
  subtitle: `Rank Higher. Drive Organic Growth.`,
  description: `Our data-driven SEO strategies help your website rank higher on Google, attract qualified organic traffic, and convert visitors into customers. From technical audits to content optimization, we handle every aspect of search engine optimization.`,
  image: `https://readdy.ai/api/search-image?query=A%20professional%20SEO%20and%20search%20engine%20optimization%20concept%20visualization%20with%20a%20laptop%20screen%20showing%20Google%20search%20results%20rankings%2C%20colorful%20upward%20trending%20charts%20and%20graphs%2C%20magnifying%20glass%20over%20keywords%2C%20modern%20bright%20office%20desk%20workspace%20with%20warm%20orange%20accent%20lighting%2C%20clean%20minimalist%20digital%20marketing%20photography%2C%20high%20quality&width=700&height=450&seq=50&orientation=landscape`,
  icon: `ri-search-line`,
  benefits: [`Higher organic rankings for high-intent keywords`, `Improved website crawlability and indexability`, `Content that earns backlinks naturally`, `Technical SEO fixes that boost Core Web Vitals`, `Local SEO dominance in your service area`],
  features: [{
    title: `Technical SEO Audit`,
    description: `Deep crawl analysis of your site's architecture, speed, mobile-friendliness, and indexability. We fix issues that block Google from ranking you.`,
    icon: `ri-tools-line`
  }, {
    title: `On-Page Optimization`,
    description: `Strategic title tags, meta descriptions, header structure, and content optimization to match search intent and outrank competitors.`,
    icon: `ri-file-list-line`
  }, {
    title: `Content Strategy`,
    description: `AI-assisted topic research, content briefs, and editorial calendars that target keywords your audience actually searches for.`,
    icon: `ri-article-line`
  }, {
    title: `Link Building`,
    description: `Ethical outreach campaigns that earn high-authority backlinks through guest posts, digital PR, and industry partnerships.`,
    icon: `ri-link`
  }, {
    title: `Local SEO`,
    description: `Google Business Profile optimization, local citation building, and geo-targeted content to dominate your area.`,
    icon: `ri-map-pin-line`
  }, {
    title: `Analytics & Reporting`,
    description: `Custom dashboards tracking keyword positions, organic traffic, and conversion metrics so you see the ROI clearly.`,
    icon: `ri-bar-chart-line`
  }],
  process: [{
    step: `01`,
    title: `Audit & Discovery`,
    description: `We analyze your current SEO health, competitor landscape, and keyword opportunities.`
  }, {
    step: `02`,
    title: `Strategy & Planning`,
    description: `A custom roadmap with prioritized fixes, content plans, and backlink targets.`
  }, {
    step: `03`,
    title: `Execution & Optimization`,
    description: `On-page fixes, content creation, and outreach deployed with precision.`
  }, {
    step: `04`,
    title: `Monitor & Scale`,
    description: `Ongoing tracking, reporting, and iterative improvements to sustain growth.`
  }],
  stats: [{
    value: `+189%`,
    label: `Avg Organic Traffic Growth`
  }, {
    value: `Top 3`,
    label: `Keyword Positions Achieved`
  }, {
    value: `3.5x`,
    label: `Avg ROI on SEO Spend`
  }],
  ctaTitle: `Ready to Dominate Search Rankings?`,
  ctaSubtitle: `Get a free SEO audit and discover your ranking opportunities in 48 hours.`
}
  , ar = {
    title: `PPC Advertising`,
    subtitle: `Paid Campaigns That Actually Convert.`,
    description: `We build and manage high-performing Google Ads, Meta Ads, and Bing campaigns focused on one thing: converting clicks into revenue. Every dollar is tracked, optimized, and scaled with precision.`,
    image: `https://readdy.ai/api/search-image?query=A%20modern%20digital%20advertising%20and%20PPC%20campaign%20management%20concept%2C%20laptop%20screen%20showing%20Google%20Ads%20dashboard%20with%20colorful%20performance%20metrics%20and%20click%20through%20rate%20graphs%2C%20floating%20dollar%20signs%20and%20ad%20icons%2C%20warm%20orange%20and%20white%20color%20palette%2C%20professional%20marketing%20technology%20photography%2C%20clean%20desk%20workspace%2C%20high%20quality&width=700&height=450&seq=51&orientation=landscape`,
    icon: `ri-advertisement-line`,
    benefits: [`Lower cost-per-acquisition than industry average`, `AI-powered bidding and audience targeting`, `High-converting landing page design included`, `Transparent reporting with real revenue attribution`, `Rapid campaign scaling without budget waste`],
    features: [{
      title: `Google Ads Management`,
      description: `Search, Display, Shopping, and Performance Max campaigns optimized for your business goals and target ROAS.`,
      icon: `ri-google-line`
    }, {
      title: `Meta Ads (Facebook & Instagram)`,
      description: `Audience segmentation, creative testing, and retargeting funnels that turn scrollers into buyers.`,
      icon: `ri-facebook-circle-line`
    }, {
      title: `Bing Ads`,
      description: `Often overlooked, Bing delivers lower CPC and higher B2B conversion rates. We make it work for you.`,
      icon: `ri-microsoft-line`
    }, {
      title: `Landing Page Design`,
      description: `Custom, conversion-optimized landing pages that match your ad copy and maximize quality score.`,
      icon: `ri-pages-line`
    }, {
      title: `Retargeting & Remarketing`,
      description: `Win back lost visitors with smart retargeting across Google, Meta, and the display network.`,
      icon: `ri-restart-line`
    }, {
      title: `Conversion Tracking`,
      description: `Full-funnel attribution setup so you know exactly which keywords, ads, and audiences drive revenue.`,
      icon: `ri-fingerprint-line`
    }],
    process: [{
      step: `01`,
      title: `Goal Mapping`,
      description: `We define what success looks like: leads, sales, signups, or calls.`
    }, {
      step: `02`,
      title: `Account & Creative Build`,
      description: `Campaigns, ad groups, audiences, and creatives built from the ground up.`
    }, {
      step: `03`,
      title: `Launch & Monitor`,
      description: `Live campaigns with real-time monitoring and bid adjustments.`
    }, {
      step: `04`,
      title: `Optimize & Scale`,
      description: `Weekly A/B testing, budget reallocation, and scaling winning campaigns.`
    }],
    stats: [{
      value: `9.4x`,
      label: `Average ROAS`
    }, {
      value: `-40%`,
      label: `Cost Per Lead Reduction`
    }, {
      value: `3x`,
      label: `Conversion Rate Improvement`
    }],
    ctaTitle: `Ready to Turn Ad Spend Into Revenue?`,
    ctaSubtitle: `Book a free PPC audit and see how we can improve your campaigns.`
  }
  , or = {
    title: `Social Media Marketing`,
    subtitle: `Build a Brand People Actually Follow.`,
    description: `We create and manage social media strategies that grow your audience, build trust, and drive measurable engagement across Instagram, Facebook, LinkedIn, and more.`,
    image: `https://readdy.ai/api/search-image?query=A%20vibrant%20social%20media%20marketing%20workspace%20with%20colorful%20Instagram%20and%20Facebook%20content%20calendars%20on%20screens%2C%20creative%20team%20designing%20carousel%20posts%20and%20reels%2C%20smartphone%20showing%20trending%20social%20media%20feeds%2C%20modern%20bright%20creative%20agency%20office%20with%20warm%20orange%20decor%2C%20high%20quality%20professional%20photography&width=700&height=450&seq=52&orientation=landscape`,
    icon: `ri-share-line`,
    benefits: [`Consistent brand voice across all platforms`, `Engaging content that drives organic reach`, `Community management that builds loyalty`, `Paid social campaigns with precise targeting`, `Influencer collaboration and UGC strategies`],
    features: [{
      title: `Content Creation`,
      description: `Custom graphics, carousels, reels, and videos designed to stop the scroll and spark engagement.`,
      icon: `ri-image-line`
    }, {
      title: `Social Strategy`,
      description: `Platform-specific strategies based on your audience behavior, industry trends, and competitor analysis.`,
      icon: `ri-lightbulb-line`
    }, {
      title: `Paid Social Ads`,
      description: `Facebook, Instagram, and LinkedIn ad campaigns built to generate leads, sales, and brand awareness.`,
      icon: `ri-currency-line`
    }, {
      title: `Community Management`,
      description: `Real-time engagement, comment moderation, and DM responses that make your audience feel heard.`,
      icon: `ri-message-3-line`
    }, {
      title: `Analytics & Insights`,
      description: `Monthly performance reports tracking reach, engagement, follower growth, and conversions.`,
      icon: `ri-pie-chart-line`
    }, {
      title: `Influencer Marketing`,
      description: `We identify, vet, and manage influencer partnerships that align with your brand and deliver ROI.`,
      icon: `ri-user-star-line`
    }],
    process: [{
      step: `01`,
      title: `Brand & Audience Audit`,
      description: `We analyze your current social presence, audience, and competitor landscape.`
    }, {
      step: `02`,
      title: `Content & Campaign Plan`,
      description: `A monthly calendar of posts, stories, and ad campaigns tailored to your goals.`
    }, {
      step: `03`,
      title: `Create & Publish`,
      description: `Professional content creation, scheduling, and live community management.`
    }, {
      step: `04`,
      title: `Report & Optimize`,
      description: `Data-driven insights that refine strategy and maximize engagement month over month.`
    }],
    stats: [{
      value: `4x`,
      label: `Avg Engagement Increase`
    }, {
      value: `+150%`,
      label: `Follower Growth Rate`
    }, {
      value: `3x`,
      label: `Lead Gen From Social`
    }],
    ctaTitle: `Ready to Build a Social Brand That Converts?`,
    ctaSubtitle: `Get a free social media strategy session with our team.`
  }
  , sr = {
    title: `Website Development`,
    subtitle: `Fast. Modern. Built to Convert.`,
    description: `We design and develop high-performance websites and web applications that load fast, look stunning, and turn visitors into customers. From custom builds to Shopify stores, we do it all.`,
    image: `https://readdy.ai/api/search-image?query=A%20modern%20website%20development%20studio%20with%20multiple%20monitors%20showing%20clean%20responsive%20web%20designs%2C%20code%20editors%20with%20colorful%20syntax%20highlighting%2C%20UI%20wireframes%20on%20paper%20and%20tablets%2C%20modern%20minimal%20developer%20workspace%20with%20warm%20ambient%20lighting%2C%20professional%20tech%20photography%2C%20high%20quality&width=700&height=450&seq=53&orientation=landscape`,
    icon: `ri-code-s-slash-line`,
    benefits: [`Lightning-fast page load speeds (under 2 seconds)`, `Mobile-first responsive design`, `SEO-optimized code structure from day one`, `Conversion-focused UX and UI design`, `Scalable architecture for future growth`],
    features: [{
      title: `Custom Website Development`,
      description: `Bespoke websites built with React, Next.js, or your preferred stack. Fully tailored to your brand and business goals.`,
      icon: `ri-braces-line`
    }, {
      title: `E-commerce Development`,
      description: `Shopify, WooCommerce, and custom e-commerce solutions with optimized checkout flows and payment integrations.`,
      icon: `ri-shopping-cart-line`
    }, {
      title: `UI/UX Design`,
      description: `User-centered design that guides visitors through a clear journey from first click to conversion.`,
      icon: `ri-palette-line`
    }, {
      title: `CMS Integration`,
      description: `WordPress, Drupal, or headless CMS setups that make content management easy for your team.`,
      icon: `ri-layout-masonry-line`
    }, {
      title: `App Development`,
      description: `React Native and Flutter mobile apps that extend your digital presence to iOS and Android.`,
      icon: `ri-smartphone-line`
    }, {
      title: `Performance Optimization`,
      description: `Core Web Vitals optimization, image compression, and code splitting for blazing-fast experiences.`,
      icon: `ri-speed-line`
    }],
    process: [{
      step: `01`,
      title: `Discovery & Wireframing`,
      description: `We map user flows, sitemaps, and wireframes aligned with your business objectives.`
    }, {
      step: `02`,
      title: `Design & Prototyping`,
      description: `High-fidelity designs and interactive prototypes for your approval before build.`
    }, {
      step: `03`,
      title: `Development & Testing`,
      description: `Clean code, responsive testing, cross-browser QA, and security hardening.`
    }, {
      step: `04`,
      title: `Launch & Support`,
      description: `Go-live deployment, monitoring, and ongoing maintenance with real support.`
    }],
    stats: [{
      value: `1.2s`,
      label: `Average Page Load Time`
    }, {
      value: `100%`,
      label: `Mobile Responsive`
    }, {
      value: `2.7x`,
      label: `Conversion Rate Uplift`
    }],
    ctaTitle: `Ready for a Website That Actually Works?`,
    ctaSubtitle: `Get a free development quote and timeline estimate.`
  }
  , cr = {
    title: `Branding Solutions`,
    subtitle: `A Brand That People Remember.`,
    description: `From visual identity to brand voice, we create cohesive branding that tells your story, builds trust, and differentiates you from competitors across every customer touchpoint.`,
    image: `https://readdy.ai/api/search-image?query=A%20professional%20branding%20and%20identity%20design%20studio%20workspace%20with%20brand%20guidelines%20spread%20on%20a%20desk%2C%20colorful%20logo%20variations%2C%20typography%20sheets%2C%20business%20card%20mockups%2C%20and%20brand%20color%20palettes%2C%20creative%20flat%20lay%20photography%20with%20warm%20natural%20lighting%2C%20high%20quality&width=700&height=450&seq=54&orientation=landscape`,
    icon: `ri-vip-diamond-line`,
    benefits: [`Distinctive visual identity that stands out`, `Consistent brand messaging across channels`, `Reputation management and review strategies`, `Rebranding for companies at growth stages`, `Brand guidelines that keep teams aligned`],
    features: [{
      title: `Logo & Visual Identity`,
      description: `Custom logo design, color systems, typography, and visual assets that make your brand instantly recognizable.`,
      icon: `ri-shapes-line`
    }, {
      title: `Brand Strategy`,
      description: `Positioning, messaging, and audience research that defines who you are and why customers should care.`,
      icon: `ri-compass-line`
    }, {
      title: `Online Reputation Management`,
      description: `Review generation, monitoring, and crisis response strategies that protect and enhance your brand image.`,
      icon: `ri-shield-star-line`
    }, {
      title: `Content Marketing`,
      description: `Blogs, videos, and thought leadership that position your brand as an authority in your industry.`,
      icon: `ri-article-line`
    }, {
      title: `Rebranding Services`,
      description: `Full or partial rebranding for businesses evolving their offering, audience, or market position.`,
      icon: `ri-refresh-line`
    }, {
      title: `Brand Guidelines`,
      description: `Comprehensive brand books that ensure consistency across your team, vendors, and partners.`,
      icon: `ri-book-open-line`
    }],
    process: [{
      step: `01`,
      title: `Brand Discovery`,
      description: `Deep dive into your audience, competitors, values, and market positioning.`
    }, {
      step: `02`,
      title: `Strategy & Direction`,
      description: `Defining brand voice, visual direction, and messaging frameworks.`
    }, {
      step: `03`,
      title: `Design & Development`,
      description: `Logo, assets, collateral, and guidelines created and refined together.`
    }, {
      step: `04`,
      title: `Launch & Rollout`,
      description: `Applying the brand across digital, print, and environmental touchpoints.`
    }],
    stats: [{
      value: `100+`,
      label: `Brands Built`
    }, {
      value: `4.8★`,
      label: `Client Satisfaction`
    }, {
      value: `3x`,
      label: `Brand Recall Increase`
    }],
    ctaTitle: `Ready to Build a Brand People Trust?`,
    ctaSubtitle: `Get a free brand discovery session and see the possibilities.`
  }
  , lr = {
    title: `White Label Digital Marketing`,
    subtitle: `Scale Your Agency. We Do the Work.`,
    description: `Offer premium SEO, PPC, social media, and web development services under your own brand. We handle delivery; you take the credit. Perfect for agencies looking to expand without hiring.`,
    image: `https://readdy.ai/api/search-image?query=A%20professional%20partnership%20and%20white%20label%20business%20concept%2C%20two%20business%20people%20shaking%20hands%20over%20a%20desk%20with%20branded%20laptops%20and%20documents%2C%20modern%20corporate%20office%20with%20glass%20walls%20and%20warm%20lighting%2C%20trust%20and%20collaboration%20atmosphere%2C%20high%20quality%20professional%20photography&width=700&height=450&seq=55&orientation=landscape`,
    icon: `ri-team-line`,
    benefits: [`Deliver premium services under your brand name`, `No need to hire or manage an in-house team`, `Scalable capacity for unlimited client growth`, `White-label reports branded with your logo`, `NDA-protected confidentiality at every step`],
    features: [{
      title: `White Label SEO`,
      description: `Full SEO services delivered under your brand: audits, on-page, link building, and monthly reports with your logo.`,
      icon: `ri-search-line`
    }, {
      title: `White Label PPC`,
      description: `Google and Meta ad management with white-label dashboards and client-facing reports that look like yours.`,
      icon: `ri-advertisement-line`
    }, {
      title: `White Label Social Media`,
      description: `Content creation, scheduling, and community management delivered as your own service offering.`,
      icon: `ri-share-line`
    }, {
      title: `White Label Web Development`,
      description: `Custom websites and e-commerce builds with your branding, client communication handled by us.`,
      icon: `ri-code-s-slash-line`
    }, {
      title: `Reseller Pricing`,
      description: `Competitive wholesale pricing with healthy margins so you can scale profitably.`,
      icon: `ri-price-tag-3-line`
    }, {
      title: `Dedicated Account Manager`,
      description: `A single point of contact for all projects, updates, and escalations under your agency banner.`,
      icon: `ri-customer-service-line`
    }],
    process: [{
      step: `01`,
      title: `Partner Onboarding`,
      description: `We set up your branded reporting, communication channels, and workflow.`
    }, {
      step: `02`,
      title: `Client Briefing`,
      description: `You share client requirements; we scope and quote under your brand.`
    }, {
      step: `03`,
      title: `Silent Delivery`,
      description: `We execute all work behind the scenes with your branding on everything.`
    }, {
      step: `04`,
      title: `Branded Reporting`,
      description: `Monthly results delivered in white-label reports your clients will love.`
    }],
    stats: [{
      value: `200+`,
      label: `Agency Partners`
    }, {
      value: `85%`,
      label: `Profit Margins`
    }, {
      value: `4.9★`,
      label: `Partner Satisfaction`
    }],
    ctaTitle: `Ready to White Label Your Next Service?`,
    ctaSubtitle: `Apply to become a partner and unlock wholesale pricing today.`
  };
function ur() {
  return (0,
    K.jsx)($, {
      data: ir
    })
}
function dr() {
  return (0,
    K.jsx)($, {
      data: ar
    })
}
function fr() {
  return (0,
    K.jsx)($, {
      data: or
    })
}
function pr() {
  return (0,
    K.jsx)($, {
      data: sr
    })
}
function mr() {
  return (0,
    K.jsx)($, {
      data: cr
    })
}
function hr() {
  return (0,
    K.jsx)($, {
      data: lr
    })
}
function gr() {
  return (0,
    v.useEffect)(() => {
      window.scrollTo(0, 0)
    }
      , []),
    (0,
      K.jsxs)(`div`, {
        className: `min-h-screen bg-white`,
        children: [(0,
          K.jsx)(Y, {}), (0,
            K.jsxs)(`main`, {
              children: [(0,
                K.jsxs)(`section`, {
                  className: `relative bg-gradient-to-br from-[#0f0f23] via-[#1a1a3e] to-[#16213e] text-white overflow-hidden`,
                  children: [(0,
                    K.jsx)(`div`, {
                      className: `absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5`
                    }), (0,
                      K.jsx)(`div`, {
                        className: `px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-24 relative z-10`,
                        children: (0,
                          K.jsxs)(`div`, {
                            className: `max-w-6xl mx-auto text-center`,
                            children: [(0,
                              K.jsxs)(`div`, {
                                className: `flex items-center gap-2 justify-center mb-3 sm:mb-4`,
                                children: [(0,
                                  K.jsx)(`div`, {
                                    className: `w-9 h-9 sm:w-10 flex items-center justify-center rounded-lg bg-primary/20 text-primary`,
                                    children: (0,
                                      K.jsx)(`i`, {
                                        className: `ri-building-line text-lg sm:text-xl`
                                      })
                                  }), (0,
                                    K.jsx)(`span`, {
                                      className: `text-sm font-medium text-primary-light`,
                                      children: `About Us`
                                    })]
                              }), (0,
                                K.jsxs)(`h1`, {
                                  className: `text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 leading-tight`,
                                  children: [`Best Digital Marketing Agency — `, (0,
                                    K.jsx)(`span`, {
                                      className: `text-primary`,
                                      children: `Driving Results and Growth`
                                    })]
                                }), (0,
                                  K.jsx)(`p`, {
                                    className: `text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto`,
                                    children: `KeksinTech, known as the best digital marketing agency, delivers measurable outcomes through data-driven strategies. With full-funnel digital marketing audits, we help you find growth gaps and key opportunities to maximise conversions across all touchpoints.`
                                  })]
                          })
                      })]
                }), (0,
                  K.jsx)(`section`, {
                    className: `bg-white py-10 sm:py-12 md:py-20`,
                    children: (0,
                      K.jsx)(`div`, {
                        className: `px-4 sm:px-6 md:px-8`,
                        children: (0,
                          K.jsxs)(`div`, {
                            className: `max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-8 sm:gap-10`,
                            children: [(0,
                              K.jsxs)(`div`, {
                                className: `flex-1 order-2 lg:order-1`,
                                children: [(0,
                                  K.jsx)(`h2`, {
                                    className: `text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4`,
                                    children: (0,
                                      K.jsx)(`span`, {
                                        className: `text-primary`,
                                        children: `Who We Are`
                                      })
                                  }), (0,
                                    K.jsx)(`p`, {
                                      className: `text-gray-600 text-sm sm:text-base mb-3 sm:mb-4 leading-relaxed`,
                                      children: `KeksinTech is a full-funnel digital marketing agency built for businesses that want real, measurable growth. We combine AI-powered insights, proven performance strategies, and deep industry expertise to help brands rank higher, convert better, and scale faster.`
                                    }), (0,
                                      K.jsx)(`p`, {
                                        className: `text-gray-600 text-sm sm:text-base mb-5 sm:mb-6 leading-relaxed`,
                                        children: `Founded with a vision to transform how businesses approach digital marketing, we have grown from a small team of passionate marketers to a trusted partner for over 16,000 clients worldwide. Our team of strategists, designers, developers, and data analysts work together to deliver campaigns that don't just look good — they perform.`
                                      }), (0,
                                        K.jsx)(`h3`, {
                                          className: `text-sm sm:text-base md:text-lg font-semibold text-gray-800 mb-3`,
                                          children: `Our Strategic Approach Includes:`
                                        }), (0,
                                          K.jsx)(`ul`, {
                                            className: `space-y-2 mb-5 sm:mb-6`,
                                            children: [`AI-Driven, Performance-Focused Marketing`, `Full-Funnel Digital Solutions for Higher ROI`, `Personalized, Multi-Platform Growth Strategies`, `Data-Driven Decision Making at Every Step`, `Transparent Reporting and Measurable Outcomes`, `Continuous Optimization and Iterative Testing`].map(e => (0,
                                              K.jsxs)(`li`, {
                                                className: `flex items-start gap-2 text-sm text-gray-600`,
                                                children: [(0,
                                                  K.jsx)(`i`, {
                                                    className: `ri-check-line text-primary mt-0.5 shrink-0`
                                                  }), (0,
                                                    K.jsx)(`span`, {
                                                      children: e
                                                    })]
                                              }, e))
                                          }), (0,
                                            K.jsxs)(`a`, {
                                              href: `#contact`,
                                              className: `inline-flex items-center gap-2 btn-hover-effect bg-primary hover:bg-primary-dark text-white font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm transition-colors whitespace-nowrap`,
                                              children: [(0,
                                                K.jsx)(`span`, {
                                                  children: `Explore How We Drive Growth`
                                                }), (0,
                                                  K.jsx)(`i`, {
                                                    className: `ri-arrow-right-line`
                                                  })]
                                            })]
                              }), (0,
                                K.jsx)(`div`, {
                                  className: `w-full sm:w-[80%] lg:w-[450px] shrink-0 order-1 lg:order-2 mx-auto lg:mx-0`,
                                  children: (0,
                                    K.jsxs)(`div`, {
                                      className: `relative`,
                                      children: [(0,
                                        K.jsx)(`div`, {
                                          className: `absolute -top-3 sm:-top-4 -left-3 sm:-left-4 w-full h-full bg-primary/10 rounded-2xl`
                                        }), (0,
                                          K.jsx)(`img`, {
                                            src: `https://readdy.ai/api/search-image?query=A%20dynamic%20digital%20marketing%20agency%20team%20working%20together%20in%20a%20modern%20bright%20open%20office%2C%20creative%20brainstorming%20session%20with%20colorful%20sticky%20notes%20on%20whiteboards%2C%20diverse%20group%20of%20professionals%20collaborating%20and%20smiling%2C%20energetic%20startup%20workplace%20atmosphere%2C%20high%20quality%20photography&width=500&height=500&seq=32&orientation=squarish`,
                                            alt: `KeksinTech Team`,
                                            className: `relative rounded-2xl w-full h-auto object-cover`
                                          })]
                                    })
                                })]
                          })
                      })
                  }), (0,
                    K.jsx)(`section`, {
                      className: `bg-gray-50 py-10 sm:py-12 md:py-20`,
                      children: (0,
                        K.jsx)(`div`, {
                          className: `px-4 sm:px-6 md:px-8`,
                          children: (0,
                            K.jsxs)(`div`, {
                              className: `max-w-6xl mx-auto`,
                              children: [(0,
                                K.jsxs)(`h2`, {
                                  className: `text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8 sm:mb-10`,
                                  children: [`Why Businesses Trust `, (0,
                                    K.jsx)(`span`, {
                                      className: `text-primary`,
                                      children: `KeksinTech`
                                    })]
                                }), (0,
                                  K.jsx)(`div`, {
                                    className: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4`,
                                    children: [{
                                      title: `16K+ Clients Served`,
                                      desc: `A proven track record across industries and geographies.`,
                                      icon: `ri-user-follow-line`
                                    }, {
                                      title: `AI-Enabled Strategies`,
                                      desc: `We leverage the latest AI and LLM tools for smarter marketing.`,
                                      icon: `ri-robot-line`
                                    }, {
                                      title: `Performance Guarantee`,
                                      desc: `Clear KPIs and measurable results from day one.`,
                                      icon: `ri-shield-check-line`
                                    }, {
                                      title: `Full-Funnel Expertise`,
                                      desc: `SEO, PPC, social, branding, and development under one roof.`,
                                      icon: `ri-stack-line`
                                    }, {
                                      title: `Dedicated Teams`,
                                      desc: `Every client gets a dedicated strategist and account manager.`,
                                      icon: `ri-team-line`
                                    }, {
                                      title: `Transparent Reporting`,
                                      desc: `Real-time dashboards and monthly performance reviews.`,
                                      icon: `ri-bar-chart-line`
                                    }].map((e, t) => (0,
                                      K.jsxs)(`div`, {
                                        className: `bg-white rounded-xl p-5 sm:p-6 border border-gray-100`,
                                        children: [(0,
                                          K.jsx)(`div`, {
                                            className: `w-9 h-9 sm:w-10 flex items-center justify-center rounded-lg bg-primary/10 text-primary mb-3 sm:mb-4`,
                                            children: (0,
                                              K.jsx)(`i`, {
                                                className: `${e.icon} text-base sm:text-lg`
                                              })
                                          }), (0,
                                            K.jsx)(`h3`, {
                                              className: `text-sm sm:text-base font-semibold text-gray-800 mb-2`,
                                              children: e.title
                                            }), (0,
                                              K.jsx)(`p`, {
                                                className: `text-sm text-gray-600 leading-relaxed`,
                                                children: e.desc
                                              })]
                                      }, t))
                                  })]
                            })
                        })
                    }), (0,
                      K.jsx)(`section`, {
                        id: `contact`,
                        className: `bg-[#1b1b1b] text-white py-10 sm:py-12 md:py-16 lg:py-20`,
                        children: (0,
                          K.jsx)(`div`, {
                            className: `px-4 sm:px-6 md:px-8`,
                            children: (0,
                              K.jsxs)(`div`, {
                                className: `max-w-3xl mx-auto text-center`,
                                children: [(0,
                                  K.jsx)(`h2`, {
                                    className: `text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4`,
                                    children: `Ready to Work With Us?`
                                  }), (0,
                                    K.jsx)(`p`, {
                                      className: `text-gray-400 text-sm sm:text-base mb-6 sm:mb-8`,
                                      children: `Get a free consultation and discover how KeksinTech can accelerate your digital growth.`
                                    }), (0,
                                      K.jsxs)(`a`, {
                                        href: `mailto:contact@keskintech.com`,
                                        className: `inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-sm transition-colors whitespace-nowrap`,
                                        children: [(0,
                                          K.jsx)(`span`, {
                                            children: `Schedule a Free Call`
                                          }), (0,
                                            K.jsx)(`i`, {
                                              className: `ri-arrow-right-line`
                                            })]
                                      })]
                              })
                          })
                      })]
            }), (0,
              K.jsx)(X, {}), (0,
                K.jsx)(Z, {}), (0,
                  K.jsx)(Q, {})]
      })
}
function _r() {
  let [e, t] = (0,
    v.useState)(`travel`)
    , n = Pn.find(t => t.id === e);
  return (0,
    v.useEffect)(() => {
      window.scrollTo(0, 0)
    }
      , []),
    (0,
      K.jsxs)(`div`, {
        className: `min-h-screen bg-white`,
        children: [(0,
          K.jsx)(Y, {}), (0,
            K.jsxs)(`main`, {
              children: [(0,
                K.jsx)(`section`, {
                  className: `relative bg-gradient-to-br from-[#0f0f23] via-[#1a1a3e] to-[#16213e] text-white overflow-hidden`,
                  children: (0,
                    K.jsx)(`div`, {
                      className: `px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-24 relative z-10`,
                      children: (0,
                        K.jsxs)(`div`, {
                          className: `max-w-6xl mx-auto text-center`,
                          children: [(0,
                            K.jsxs)(`h1`, {
                              className: `text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 leading-tight`,
                              children: [`Growth You Can Measure + `, (0,
                                K.jsx)(`span`, {
                                  className: `text-primary`,
                                  children: `Results You Can Trust`
                                })]
                            }), (0,
                              K.jsx)(`p`, {
                                className: `text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto`,
                                children: `Explore the challenges our clients faced and how our data-driven digital marketing services delivered clear, measurable improvements across every industry.`
                              })]
                        })
                    })
                }), (0,
                  K.jsx)(`section`, {
                    className: `bg-white py-10 sm:py-12 md:py-20`,
                    children: (0,
                      K.jsx)(`div`, {
                        className: `px-4 sm:px-6 md:px-8`,
                        children: (0,
                          K.jsxs)(`div`, {
                            className: `max-w-6xl mx-auto`,
                            children: [(0,
                              K.jsx)(`div`, {
                                className: `flex flex-wrap justify-center gap-2 sm:gap-3 mb-6 sm:mb-8`,
                                children: Pn.map(n => (0,
                                  K.jsxs)(`button`, {
                                    onClick: () => t(n.id),
                                    className: `flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${e === n.id ? `bg-primary text-white` : `bg-gray-100 text-gray-600 hover:bg-gray-200`}`,
                                    children: [(0,
                                      K.jsx)(`i`, {
                                        className: `${n.icon} text-xs`
                                      }), (0,
                                        K.jsx)(`span`, {
                                          children: n.label
                                        })]
                                  }, n.id))
                              }), (0,
                                K.jsxs)(`div`, {
                                  className: `bg-gray-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8`,
                                  children: [(0,
                                    K.jsxs)(`div`, {
                                      className: `flex flex-col lg:flex-row gap-6 sm:gap-8`,
                                      children: [(0,
                                        K.jsxs)(`div`, {
                                          className: `flex-1`,
                                          children: [(0,
                                            K.jsx)(`span`, {
                                              className: `inline-block bg-primary/10 text-primary-dark text-xs font-semibold px-3 py-1 rounded-full mb-3 sm:mb-4`,
                                              children: n.client
                                            }), (0,
                                              K.jsxs)(`div`, {
                                                className: `mb-4 sm:mb-5`,
                                                children: [(0,
                                                  K.jsxs)(`h3`, {
                                                    className: `flex items-center gap-2 text-sm font-semibold text-gray-800 mb-2`,
                                                    children: [(0,
                                                      K.jsx)(`i`, {
                                                        className: `ri-error-warning-line text-red-500`
                                                      }), `The Challenge`]
                                                  }), (0,
                                                    K.jsx)(`p`, {
                                                      className: `text-sm text-gray-600 leading-relaxed`,
                                                      children: n.challenge
                                                    })]
                                              }), (0,
                                                K.jsxs)(`div`, {
                                                  className: `mb-4 sm:mb-6`,
                                                  children: [(0,
                                                    K.jsxs)(`h3`, {
                                                      className: `flex items-center gap-2 text-sm font-semibold text-gray-800 mb-2`,
                                                      children: [(0,
                                                        K.jsx)(`i`, {
                                                          className: `ri-lightbulb-line text-primary`
                                                        }), `The Solution`]
                                                    }), (0,
                                                      K.jsx)(`p`, {
                                                        className: `text-sm text-gray-600 leading-relaxed`,
                                                        children: n.solution
                                                      })]
                                                })]
                                        }), (0,
                                          K.jsx)(`div`, {
                                            className: `w-full lg:w-[320px] shrink-0`,
                                            children: (0,
                                              K.jsx)(`img`, {
                                                src: n.image,
                                                alt: n.label,
                                                className: `rounded-xl w-full h-[180px] sm:h-[200px] lg:h-[280px] object-cover`
                                              })
                                          })]
                                    }), (0,
                                      K.jsxs)(`div`, {
                                        className: `mt-6 sm:mt-8`,
                                        children: [(0,
                                          K.jsx)(`h3`, {
                                            className: `text-sm sm:text-base font-semibold text-gray-800 mb-3 sm:mb-4`,
                                            children: `Impact & Results`
                                          }), (0,
                                            K.jsx)(`div`, {
                                              className: `grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4`,
                                              children: n.metrics.map((e, t) => (0,
                                                K.jsxs)(`div`, {
                                                  className: `bg-white rounded-xl p-3 sm:p-4 text-center border border-gray-100`,
                                                  children: [(0,
                                                    K.jsx)(`div`, {
                                                      className: `w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-lg bg-primary/10 text-primary mx-auto mb-2`,
                                                      children: (0,
                                                        K.jsx)(`i`, {
                                                          className: `${e.icon} text-xs sm:text-sm`
                                                        })
                                                    }), (0,
                                                      K.jsx)(`p`, {
                                                        className: `text-base sm:text-lg md:text-xl font-bold text-primary mb-1`,
                                                        children: e.value
                                                      }), (0,
                                                        K.jsx)(`p`, {
                                                          className: `text-xs text-gray-600 mb-1`,
                                                          children: e.label
                                                        }), (0,
                                                          K.jsx)(`p`, {
                                                            className: `text-xs text-gray-400`,
                                                            children: e.change
                                                          })]
                                                }, t))
                                            }), (0,
                                              K.jsxs)(`div`, {
                                                className: `mt-3 sm:mt-4 inline-flex items-center gap-2 bg-primary/10 text-primary-dark text-xs sm:text-sm font-medium px-3 sm:px-4 py-2 rounded-full`,
                                                children: [(0,
                                                  K.jsx)(`i`, {
                                                    className: `ri-trophy-line`
                                                  }), (0,
                                                    K.jsx)(`span`, {
                                                      children: n.resultBadge
                                                    })]
                                              })]
                                      })]
                                })]
                          })
                      })
                  }), (0,
                    K.jsx)(`section`, {
                      id: `contact`,
                      className: `bg-[#1b1b1b] text-white py-10 sm:py-12 md:py-16 lg:py-20`,
                      children: (0,
                        K.jsx)(`div`, {
                          className: `px-4 sm:px-6 md:px-8`,
                          children: (0,
                            K.jsxs)(`div`, {
                              className: `max-w-3xl mx-auto text-center`,
                              children: [(0,
                                K.jsx)(`h2`, {
                                  className: `text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4`,
                                  children: `Want Results Like These?`
                                }), (0,
                                  K.jsx)(`p`, {
                                    className: `text-gray-400 text-sm sm:text-base mb-6 sm:mb-8`,
                                    children: `Get a free strategy audit and see how we can achieve similar outcomes for your business.`
                                  }), (0,
                                    K.jsxs)(`a`, {
                                      href: `mailto:contact@keskintech.com`,
                                      className: `inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-sm transition-colors whitespace-nowrap`,
                                      children: [(0,
                                        K.jsx)(`span`, {
                                          children: `Get Your Free Audit`
                                        }), (0,
                                          K.jsx)(`i`, {
                                            className: `ri-arrow-right-line`
                                          })]
                                    })]
                            })
                        })
                    })]
            }), (0,
              K.jsx)(X, {}), (0,
                K.jsx)(Z, {}), (0,
                  K.jsx)(Q, {})]
      })
}
function vr() {
  let [e, t] = (0,
    v.useState)(0);
  return (0,
    v.useEffect)(() => {
      window.scrollTo(0, 0)
    }
      , []),
    (0,
      K.jsxs)(`div`, {
        className: `min-h-screen bg-white`,
        children: [(0,
          K.jsx)(Y, {}), (0,
            K.jsxs)(`main`, {
              children: [(0,
                K.jsx)(`section`, {
                  className: `relative bg-gradient-to-br from-[#0f0f23] via-[#1a1a3e] to-[#16213e] text-white overflow-hidden`,
                  children: (0,
                    K.jsx)(`div`, {
                      className: `px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-24 relative z-10`,
                      children: (0,
                        K.jsxs)(`div`, {
                          className: `max-w-6xl mx-auto text-center`,
                          children: [(0,
                            K.jsxs)(`h1`, {
                              className: `text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 leading-tight`,
                              children: [`What Our Clients `, (0,
                                K.jsx)(`span`, {
                                  className: `text-primary`,
                                  children: `Have To Say`
                                })]
                            }), (0,
                              K.jsx)(`p`, {
                                className: `text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto`,
                                children: `We have partnered with more than 16K clients, and we truly value every relationship. Here is what they share about working with KeksinTech.`
                              })]
                        })
                    })
                }), (0,
                  K.jsx)(`section`, {
                    className: `bg-gray-50 py-10 sm:py-12 md:py-20`,
                    children: (0,
                      K.jsx)(`div`, {
                        className: `px-4 sm:px-6 md:px-8`,
                        children: (0,
                          K.jsxs)(`div`, {
                            className: `max-w-4xl mx-auto`,
                            children: [(0,
                              K.jsxs)(`div`, {
                                className: `bg-[#1b1b1b] text-white rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 mb-6 sm:mb-8`,
                                children: [(0,
                                  K.jsxs)(`div`, {
                                    className: `flex items-center gap-3 mb-4`,
                                    children: [(0,
                                      K.jsx)(`div`, {
                                        className: `w-10 h-10 sm:w-12 flex items-center justify-center rounded bg-white/10 text-white font-bold text-base sm:text-lg`,
                                        children: `C`
                                      }), (0,
                                        K.jsxs)(`div`, {
                                          children: [(0,
                                            K.jsx)(`h3`, {
                                              className: `text-sm sm:text-base md:text-lg font-semibold`,
                                              children: `Join us and become our next success story`
                                            }), (0,
                                              K.jsx)(`div`, {
                                                className: `flex text-primary-light mt-0.5`,
                                                children: [1, 2, 3, 4, 5].map(e => (0,
                                                  K.jsx)(`i`, {
                                                    className: `ri-star-fill text-xs sm:text-sm`
                                                  }, e))
                                              })]
                                        })]
                                  }), (0,
                                    K.jsx)(`p`, {
                                      className: `text-xs sm:text-sm text-gray-400`,
                                      children: `600+ verified reviews from clients across 20+ countries.`
                                    })]
                              }), (0,
                                K.jsxs)(`div`, {
                                  className: `relative`,
                                  children: [(0,
                                    K.jsxs)(`div`, {
                                      className: `flex gap-2 mb-3 sm:mb-4 justify-end`,
                                      children: [(0,
                                        K.jsx)(`button`, {
                                          onClick: () => t(e => (e - 1 + q.length) % q.length),
                                          className: `w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-600 hover:bg-primary hover:text-white hover:border-primary transition-colors`,
                                          children: (0,
                                            K.jsx)(`i`, {
                                              className: `ri-arrow-left-s-line`
                                            })
                                        }), (0,
                                          K.jsx)(`button`, {
                                            onClick: () => t(e => (e + 1) % q.length),
                                            className: `w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-600 hover:bg-primary hover:text-white hover:border-primary transition-colors`,
                                            children: (0,
                                              K.jsx)(`i`, {
                                                className: `ri-arrow-right-s-line`
                                              })
                                          })]
                                    }), (0,
                                      K.jsxs)(`div`, {
                                        className: `bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 border border-gray-100 shadow-sm`,
                                        children: [(0,
                                          K.jsxs)(`div`, {
                                            className: `flex items-center gap-3 mb-4`,
                                            children: [(0,
                                              K.jsx)(`img`, {
                                                src: q[e].avatar,
                                                alt: q[e].name,
                                                className: `w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover`
                                              }), (0,
                                                K.jsxs)(`div`, {
                                                  children: [(0,
                                                    K.jsx)(`h4`, {
                                                      className: `text-sm font-semibold text-gray-800`,
                                                      children: q[e].name
                                                    }), (0,
                                                      K.jsx)(`p`, {
                                                        className: `text-xs text-gray-500`,
                                                        children: q[e].position
                                                      }), (0,
                                                        K.jsx)(`div`, {
                                                          className: `flex text-primary-light mt-0.5`,
                                                          children: Array.from({
                                                            length: q[e].stars
                                                          }).map((e, t) => (0,
                                                            K.jsx)(`i`, {
                                                              className: `ri-star-fill text-xs`
                                                            }, t))
                                                        })]
                                                })]
                                          }), (0,
                                            K.jsx)(`div`, {
                                              className: `w-full h-px bg-gray-100 mb-3 sm:mb-4`
                                            }), (0,
                                              K.jsxs)(`p`, {
                                                className: `text-sm text-gray-600 leading-relaxed italic`,
                                                children: [`“`, q[e].text, `”`]
                                              })]
                                      }), (0,
                                        K.jsx)(`div`, {
                                          className: `flex justify-center gap-2 mt-5 sm:mt-6`,
                                          children: q.map((n, r) => (0,
                                            K.jsx)(`button`, {
                                              onClick: () => t(r),
                                              className: `w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-colors ${r === e ? `bg-primary` : `bg-gray-300`}`
                                            }, r))
                                        })]
                                })]
                          })
                      })
                  }), (0,
                    K.jsx)(`section`, {
                      id: `contact`,
                      className: `bg-[#1b1b1b] text-white py-10 sm:py-12 md:py-16 lg:py-20`,
                      children: (0,
                        K.jsx)(`div`, {
                          className: `px-4 sm:px-6 md:px-8`,
                          children: (0,
                            K.jsxs)(`div`, {
                              className: `max-w-3xl mx-auto text-center`,
                              children: [(0,
                                K.jsx)(`h2`, {
                                  className: `text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4`,
                                  children: `Want Results Like Our Clients?`
                                }), (0,
                                  K.jsx)(`p`, {
                                    className: `text-gray-400 text-sm sm:text-base mb-6 sm:mb-8`,
                                    children: `Get a free consultation and join thousands of satisfied businesses working with KeksinTech.`
                                  }), (0,
                                    K.jsxs)(`a`, {
                                      href: `mailto:contact@keskintech.com`,
                                      className: `inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-sm transition-colors whitespace-nowrap`,
                                      children: [(0,
                                        K.jsx)(`span`, {
                                          children: `Get Started Today`
                                        }), (0,
                                          K.jsx)(`i`, {
                                            className: `ri-arrow-right-line`
                                          })]
                                    })]
                            })
                        })
                    })]
            }), (0,
              K.jsx)(X, {}), (0,
                K.jsx)(Z, {}), (0,
                  K.jsx)(Q, {})]
      })
}
function yr() {
  return (0,
    v.useEffect)(() => {
      window.scrollTo(0, 0)
    }
      , []),
    (0,
      K.jsxs)(`div`, {
        className: `min-h-screen bg-white`,
        children: [(0,
          K.jsx)(Y, {}), (0,
            K.jsxs)(`main`, {
              children: [(0,
                K.jsx)(`section`, {
                  className: `relative bg-gradient-to-br from-[#0f0f23] via-[#1a1a3e] to-[#16213e] text-white overflow-hidden`,
                  children: (0,
                    K.jsx)(`div`, {
                      className: `px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-24 relative z-10`,
                      children: (0,
                        K.jsxs)(`div`, {
                          className: `max-w-6xl mx-auto text-center`,
                          children: [(0,
                            K.jsxs)(`h1`, {
                              className: `text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 leading-tight`,
                              children: [`Industry-Focused `, (0,
                                K.jsx)(`span`, {
                                  className: `text-primary`,
                                  children: `Digital Expertise`
                                })]
                            }), (0,
                              K.jsx)(`p`, {
                                className: `text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto`,
                                children: `We understand the unique challenges businesses face across industries. Using data, market insights, and user behavior, we build campaigns that increase visibility, attract high-quality leads, and accelerate digital growth.`
                              })]
                        })
                    })
                }), (0,
                  K.jsx)(`section`, {
                    className: `bg-gray-50 py-10 sm:py-12 md:py-20`,
                    children: (0,
                      K.jsx)(`div`, {
                        className: `px-4 sm:px-6 md:px-8`,
                        children: (0,
                          K.jsxs)(`div`, {
                            className: `max-w-5xl mx-auto`,
                            children: [(0,
                              K.jsx)(`h2`, {
                                className: `text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8 sm:mb-10`,
                                children: `Industries We Serve`
                              }), (0,
                                K.jsx)(`div`, {
                                  className: `grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4`,
                                  children: Fn.map(e => (0,
                                    K.jsxs)(`div`, {
                                      className: `bg-white border border-gray-200 hover:border-primary-light hover:shadow-sm text-gray-700 rounded-xl p-4 sm:p-5 transition-all cursor-pointer flex items-center gap-3`,
                                      children: [(0,
                                        K.jsx)(`div`, {
                                          className: `w-8 h-8 sm:w-10 flex items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0`,
                                          children: (0,
                                            K.jsx)(`i`, {
                                              className: `${e.icon} text-base sm:text-lg`
                                            })
                                        }), (0,
                                          K.jsx)(`span`, {
                                            className: `text-sm font-medium`,
                                            children: e.name
                                          })]
                                    }, e.name))
                                })]
                          })
                      })
                  }), (0,
                    K.jsx)(`section`, {
                      className: `bg-white py-8 sm:py-10 md:py-14 border-b border-gray-100`,
                      children: (0,
                        K.jsx)(`div`, {
                          className: `px-4 sm:px-6 md:px-8`,
                          children: (0,
                            K.jsx)(`div`, {
                              className: `max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6`,
                              children: [{
                                value: `16K+`,
                                label: `Clients Worldwide`
                              }, {
                                value: `20+`,
                                label: `Industries Served`
                              }, {
                                value: `50+`,
                                label: `Countries Covered`
                              }, {
                                value: `9.4x`,
                                label: `Average ROAS`
                              }].map((e, t) => (0,
                                K.jsxs)(`div`, {
                                  className: `bg-gray-50 rounded-xl p-5 sm:p-6 text-center border border-gray-100`,
                                  children: [(0,
                                    K.jsx)(`p`, {
                                      className: `text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-2`,
                                      children: e.value
                                    }), (0,
                                      K.jsx)(`p`, {
                                        className: `text-xs sm:text-sm text-gray-600`,
                                        children: e.label
                                      })]
                                }, t))
                            })
                        })
                    }), (0,
                      K.jsx)(`section`, {
                        id: `contact`,
                        className: `bg-[#1b1b1b] text-white py-10 sm:py-12 md:py-16 lg:py-20`,
                        children: (0,
                          K.jsx)(`div`, {
                            className: `px-4 sm:px-6 md:px-8`,
                            children: (0,
                              K.jsxs)(`div`, {
                                className: `max-w-3xl mx-auto text-center`,
                                children: [(0,
                                  K.jsx)(`h2`, {
                                    className: `text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4`,
                                    children: `Is Your Industry on the List?`
                                  }), (0,
                                    K.jsx)(`p`, {
                                      className: `text-gray-400 text-sm sm:text-base mb-6 sm:mb-8`,
                                      children: `Even if you do not see your industry here, we can still help. Every business is unique, and our strategies are tailored to fit.`
                                    }), (0,
                                      K.jsxs)(`a`, {
                                        href: `mailto:contact@keskintech.com`,
                                        className: `inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-sm transition-colors whitespace-nowrap`,
                                        children: [(0,
                                          K.jsx)(`span`, {
                                            children: `Get a Custom Strategy`
                                          }), (0,
                                            K.jsx)(`i`, {
                                              className: `ri-arrow-right-line`
                                            })]
                                      })]
                              })
                          })
                      })]
            }), (0,
              K.jsx)(X, {}), (0,
                K.jsx)(Z, {}), (0,
                  K.jsx)(Q, {})]
      })
}
function br() {
  return (0,
    v.useEffect)(() => {
      window.scrollTo(0, 0)
    }
      , []),
    (0,
      K.jsxs)(`div`, {
        className: `min-h-screen bg-white`,
        children: [(0,
          K.jsx)(Y, {}), (0,
            K.jsxs)(`main`, {
              children: [(0,
                K.jsx)(`section`, {
                  className: `relative bg-gradient-to-br from-[#0f0f23] via-[#1a1a3e] to-[#16213e] text-white overflow-hidden`,
                  children: (0,
                    K.jsx)(`div`, {
                      className: `px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-24 relative z-10`,
                      children: (0,
                        K.jsxs)(`div`, {
                          className: `max-w-6xl mx-auto text-center`,
                          children: [(0,
                            K.jsxs)(`h1`, {
                              className: `text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 leading-tight`,
                              children: [`Insights From the `, (0,
                                K.jsx)(`span`, {
                                  className: `text-primary`,
                                  children: `Best Digital Marketing Agency`
                                })]
                            }), (0,
                              K.jsx)(`p`, {
                                className: `text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto`,
                                children: `Stay ahead with expert strategies, industry trends, and actionable tips from the KeksinTech team.`
                              })]
                        })
                    })
                }), (0,
                  K.jsx)(`section`, {
                    className: `bg-gray-50 py-10 sm:py-12 md:py-20`,
                    children: (0,
                      K.jsx)(`div`, {
                        className: `px-4 sm:px-6 md:px-8`,
                        children: (0,
                          K.jsx)(`div`, {
                            className: `max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6`,
                            children: Rn.map((e, t) => (0,
                              K.jsxs)(`article`, {
                                className: `bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow`,
                                children: [(0,
                                  K.jsxs)(`div`, {
                                    className: `relative h-[180px] sm:h-[200px] overflow-hidden`,
                                    children: [(0,
                                      K.jsx)(`img`, {
                                        src: e.image,
                                        alt: e.title,
                                        className: `w-full h-full object-cover`
                                      }), (0,
                                        K.jsx)(`div`, {
                                          className: `absolute inset-0 bg-gradient-to-t from-black/40 to-transparent`
                                        })]
                                  }), (0,
                                    K.jsxs)(`div`, {
                                      className: `p-4 sm:p-5`,
                                      children: [(0,
                                        K.jsx)(`h3`, {
                                          className: `text-sm sm:text-base font-semibold text-gray-800 mb-2 line-clamp-2`,
                                          children: e.title
                                        }), (0,
                                          K.jsx)(`p`, {
                                            className: `text-xs text-gray-500 mb-3 sm:mb-4`,
                                            children: e.date
                                          }), (0,
                                            K.jsxs)(`a`, {
                                              href: e.link,
                                              className: `inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white text-xs font-medium px-4 py-2 rounded-full transition-colors`,
                                              children: [(0,
                                                K.jsx)(`span`, {
                                                  children: `Read More`
                                                }), (0,
                                                  K.jsx)(`i`, {
                                                    className: `ri-arrow-right-line`
                                                  })]
                                            })]
                                    })]
                              }, t))
                          })
                      })
                  }), (0,
                    K.jsx)(`section`, {
                      id: `contact`,
                      className: `bg-[#1b1b1b] text-white py-10 sm:py-12 md:py-16 lg:py-20`,
                      children: (0,
                        K.jsx)(`div`, {
                          className: `px-4 sm:px-6 md:px-8`,
                          children: (0,
                            K.jsxs)(`div`, {
                              className: `max-w-3xl mx-auto text-center`,
                              children: [(0,
                                K.jsx)(`h2`, {
                                  className: `text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4`,
                                  children: `Want Us to Write for You?`
                                }), (0,
                                  K.jsx)(`p`, {
                                    className: `text-gray-400 text-sm sm:text-base mb-6 sm:mb-8`,
                                    children: `Our content marketing team can create blog posts, guides, and thought leadership pieces for your brand.`
                                  }), (0,
                                    K.jsxs)(`a`, {
                                      href: `mailto:contact@keskintech.com`,
                                      className: `inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-sm transition-colors whitespace-nowrap`,
                                      children: [(0,
                                        K.jsx)(`span`, {
                                          children: `Get a Content Strategy`
                                        }), (0,
                                          K.jsx)(`i`, {
                                            className: `ri-arrow-right-line`
                                          })]
                                    })]
                            })
                        })
                    })]
            }), (0,
              K.jsx)(X, {}), (0,
                K.jsx)(Z, {}), (0,
                  K.jsx)(Q, {})]
      })
}
function xr() {
  let [e, t] = (0,
    v.useState)(null);
  (0,
    v.useEffect)(() => {
      window.scrollTo(0, 0)
    }
      , []);
  let n = Ln.slice(0, 4)
    , r = Ln.slice(4);
  return (0,
    K.jsxs)(`div`, {
      className: `min-h-screen bg-white`,
      children: [(0,
        K.jsx)(Y, {}), (0,
          K.jsxs)(`main`, {
            children: [(0,
              K.jsx)(`section`, {
                className: `relative bg-gradient-to-br from-[#0f0f23] via-[#1a1a3e] to-[#16213e] text-white overflow-hidden`,
                children: (0,
                  K.jsx)(`div`, {
                    className: `px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-24 relative z-10`,
                    children: (0,
                      K.jsxs)(`div`, {
                        className: `max-w-6xl mx-auto text-center`,
                        children: [(0,
                          K.jsxs)(`h1`, {
                            className: `text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 leading-tight`,
                            children: [`FAQs — `, (0,
                              K.jsx)(`span`, {
                                className: `text-primary`,
                                children: `Frequently Asked Questions`
                              })]
                          }), (0,
                            K.jsx)(`p`, {
                              className: `text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto`,
                              children: `Clear answers to help you understand our digital marketing solutions better.`
                            })]
                      })
                  })
              }), (0,
                K.jsx)(`section`, {
                  className: `bg-white py-10 sm:py-12 md:py-20`,
                  children: (0,
                    K.jsx)(`div`, {
                      className: `px-4 sm:px-6 md:px-8`,
                      children: (0,
                        K.jsx)(`div`, {
                          className: `max-w-5xl mx-auto`,
                          children: (0,
                            K.jsx)(`div`, {
                              className: `grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3 md:gap-4`,
                              children: [n, r].map((n, r) => (0,
                                K.jsx)(`div`, {
                                  className: `space-y-2 sm:space-y-3`,
                                  children: n.map((n, i) => {
                                    let a = r * 4 + i;
                                    return (0,
                                      K.jsxs)(`div`, {
                                        className: `border border-gray-200 rounded-xl overflow-hidden`,
                                        children: [(0,
                                          K.jsxs)(`button`, {
                                            onClick: () => t(e === a ? null : a),
                                            className: `w-full flex items-start justify-between gap-3 px-4 sm:px-5 py-3 sm:py-4 text-left hover:bg-gray-50 transition-colors`,
                                            children: [(0,
                                              K.jsx)(`span`, {
                                                className: `text-sm font-medium text-gray-800`,
                                                children: n.question
                                              }), (0,
                                                K.jsx)(`span`, {
                                                  className: `shrink-0 w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center rounded-full bg-primary text-white text-xs sm:text-sm`,
                                                  children: e === a ? `−` : `+`
                                                })]
                                          }), e === a && (0,
                                            K.jsx)(`div`, {
                                              className: `px-4 sm:px-5 pb-3 sm:pb-4`,
                                              children: (0,
                                                K.jsx)(`p`, {
                                                  className: `text-sm text-gray-600 leading-relaxed`,
                                                  children: n.answer
                                                })
                                            })]
                                      }, a)
                                  }
                                  )
                                }, r))
                            })
                        })
                    })
                }), (0,
                  K.jsx)(`section`, {
                    id: `contact`,
                    className: `bg-[#1b1b1b] text-white py-10 sm:py-12 md:py-16 lg:py-20`,
                    children: (0,
                      K.jsx)(`div`, {
                        className: `px-4 sm:px-6 md:px-8`,
                        children: (0,
                          K.jsxs)(`div`, {
                            className: `max-w-3xl mx-auto text-center`,
                            children: [(0,
                              K.jsx)(`h2`, {
                                className: `text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4`,
                                children: `Still Have Questions?`
                              }), (0,
                                K.jsx)(`p`, {
                                  className: `text-gray-400 text-sm sm:text-base mb-6 sm:mb-8`,
                                  children: `Our team is here to help. Reach out and we will get back to you within 24 hours.`
                                }), (0,
                                  K.jsxs)(`a`, {
                                    href: `mailto:contact@keskintech.com`,
                                    className: `inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-sm transition-colors whitespace-nowrap`,
                                    children: [(0,
                                      K.jsx)(`span`, {
                                        children: `Talk to an Expert`
                                      }), (0,
                                        K.jsx)(`i`, {
                                          className: `ri-arrow-right-line`
                                        })]
                                  })]
                          })
                      })
                  })]
          }), (0,
            K.jsx)(X, {}), (0,
              K.jsx)(Z, {}), (0,
                K.jsx)(Q, {})]
    })
}
function Sr() {
  return (0,
    v.useEffect)(() => {
      window.scrollTo(0, 0)
    }
      , []),
    (0,
      K.jsxs)(`div`, {
        className: `min-h-screen bg-white`,
        children: [(0,
          K.jsx)(Y, {}), (0,
            K.jsxs)(`main`, {
              children: [(0,
                K.jsx)(`section`, {
                  className: `relative bg-gradient-to-br from-[#0f0f23] via-[#1a1a3e] to-[#16213e] text-white overflow-hidden`,
                  children: (0,
                    K.jsx)(`div`, {
                      className: `px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-24 relative z-10`,
                      children: (0,
                        K.jsxs)(`div`, {
                          className: `max-w-6xl mx-auto text-center`,
                          children: [(0,
                            K.jsxs)(`h1`, {
                              className: `text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 leading-tight`,
                              children: [`Let's Start a `, (0,
                                K.jsx)(`span`, {
                                  className: `text-primary`,
                                  children: `Conversation`
                                })]
                            }), (0,
                              K.jsx)(`p`, {
                                className: `text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto`,
                                children: `Whether you have a question, need a quote, or just want to say hello — our team is ready to help you grow.`
                              })]
                        })
                    })
                }), (0,
                  K.jsx)(`section`, {
                    className: `bg-white py-10 sm:py-12 md:py-20`,
                    children: (0,
                      K.jsx)(`div`, {
                        className: `px-4 sm:px-6 md:px-8`,
                        children: (0,
                          K.jsxs)(`div`, {
                            className: `max-w-6xl mx-auto flex flex-col lg:flex-row gap-8 sm:gap-10`,
                            children: [(0,
                              K.jsxs)(`div`, {
                                className: `lg:w-[380px] shrink-0`,
                                children: [(0,
                                  K.jsx)(`h2`, {
                                    className: `text-xl sm:text-2xl font-bold text-gray-900 mb-5 sm:mb-6`,
                                    children: `Get in Touch`
                                  }), (0,
                                    K.jsxs)(`div`, {
                                      className: `space-y-5 sm:space-y-6`,
                                      children: [(0,
                                        K.jsxs)(`div`, {
                                          className: `flex items-start gap-3`,
                                          children: [(0,
                                            K.jsx)(`div`, {
                                              className: `w-9 h-9 sm:w-10 flex items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0`,
                                              children: (0,
                                                K.jsx)(`i`, {
                                                  className: `ri-phone-line text-base sm:text-lg`
                                                })
                                            }), (0,
                                              K.jsxs)(`div`, {
                                                children: [(0,
                                                  K.jsx)(`h4`, {
                                                    className: `text-sm font-semibold text-gray-800`,
                                                    children: `Phone`
                                                  }), (0,
                                                    K.jsx)(`a`, {
                                                      href: `tel:+91-9560133711`,
                                                      className: `text-sm text-gray-600 hover:text-primary transition-colors`,
                                                      children: `+91-9560133711`
                                                    }), (0,
                                                      K.jsx)(`br`, {}), (0,
                                                        K.jsx)(`a`, {
                                                          href: `tel:+1-855-763-0320`,
                                                          className: `text-sm text-gray-600 hover:text-primary transition-colors`,
                                                          children: `+1-855-763-0320`
                                                        })]
                                              })]
                                        }), (0,
                                          K.jsxs)(`div`, {
                                            className: `flex items-start gap-3`,
                                            children: [(0,
                                              K.jsx)(`div`, {
                                                className: `w-9 h-9 sm:w-10 flex items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0`,
                                                children: (0,
                                                  K.jsx)(`i`, {
                                                    className: `ri-mail-line text-base sm:text-lg`
                                                  })
                                              }), (0,
                                                K.jsxs)(`div`, {
                                                  children: [(0,
                                                    K.jsx)(`h4`, {
                                                      className: `text-sm font-semibold text-gray-800`,
                                                      children: `Email`
                                                    }), (0,
                                                      K.jsx)(`a`, {
                                                        href: `mailto:contact@keskintech.com`,
                                                        className: `text-sm text-gray-600 hover:text-primary transition-colors`,
                                                        children: `contact@keskintech.com`
                                                      })]
                                                })]
                                          }), (0,
                                            K.jsxs)(`div`, {
                                              className: `flex items-start gap-3`,
                                              children: [(0,
                                                K.jsx)(`div`, {
                                                  className: `w-9 h-9 sm:w-10 flex items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0`,
                                                  children: (0,
                                                    K.jsx)(`i`, {
                                                      className: `ri-map-pin-line text-base sm:text-lg`
                                                    })
                                                }), (0,
                                                  K.jsxs)(`div`, {
                                                    children: [(0,
                                                      K.jsx)(`h4`, {
                                                        className: `text-sm font-semibold text-gray-800`,
                                                        children: `Offices`
                                                      }), (0,
                                                        K.jsx)(`p`, {
                                                          className: `text-sm text-gray-600`,
                                                          children: `India, USA, UK, Dubai`
                                                        })]
                                                  })]
                                            }), (0,
                                              K.jsxs)(`div`, {
                                                className: `flex items-start gap-3`,
                                                children: [(0,
                                                  K.jsx)(`div`, {
                                                    className: `w-9 h-9 sm:w-10 flex items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0`,
                                                    children: (0,
                                                      K.jsx)(`i`, {
                                                        className: `ri-whatsapp-line text-base sm:text-lg`
                                                      })
                                                  }), (0,
                                                    K.jsxs)(`div`, {
                                                      children: [(0,
                                                        K.jsx)(`h4`, {
                                                          className: `text-sm font-semibold text-gray-800`,
                                                          children: `WhatsApp`
                                                        }), (0,
                                                          K.jsx)(`a`, {
                                                            href: `https://wa.me/919560133711`,
                                                            target: `_blank`,
                                                            rel: `noreferrer`,
                                                            className: `text-sm text-gray-600 hover:text-primary transition-colors`,
                                                            children: `Chat with us`
                                                          })]
                                                    })]
                                              })]
                                    })]
                              }), (0,
                                K.jsxs)(`div`, {
                                  className: `flex-1 bg-gray-50 rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 border border-gray-100`,
                                  children: [(0,
                                    K.jsx)(`h3`, {
                                      className: `text-base sm:text-lg font-semibold text-gray-800 mb-4`,
                                      children: `Send Us a Message`
                                    }), (0,
                                      K.jsxs)(`form`, {
                                        className: `space-y-4`,
                                        "data-readdy-form": !0,
                                        children: [(0,
                                          K.jsxs)(`div`, {
                                            className: `grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4`,
                                            children: [(0,
                                              K.jsxs)(`div`, {
                                                children: [(0,
                                                  K.jsx)(`label`, {
                                                    className: `text-xs text-gray-600 mb-1 block`,
                                                    children: `Name`
                                                  }), (0,
                                                    K.jsx)(`input`, {
                                                      type: `text`,
                                                      name: `name`,
                                                      className: `w-full bg-white border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary`,
                                                      placeholder: `Your name`
                                                    })]
                                              }), (0,
                                                K.jsxs)(`div`, {
                                                  children: [(0,
                                                    K.jsx)(`label`, {
                                                      className: `text-xs text-gray-600 mb-1 block`,
                                                      children: `Email`
                                                    }), (0,
                                                      K.jsx)(`input`, {
                                                        type: `email`,
                                                        name: `email`,
                                                        className: `w-full bg-white border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary`,
                                                        placeholder: `you@company.com`
                                                      })]
                                                })]
                                          }), (0,
                                            K.jsxs)(`div`, {
                                              className: `grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4`,
                                              children: [(0,
                                                K.jsxs)(`div`, {
                                                  children: [(0,
                                                    K.jsx)(`label`, {
                                                      className: `text-xs text-gray-600 mb-1 block`,
                                                      children: `Phone`
                                                    }), (0,
                                                      K.jsx)(`input`, {
                                                        type: `tel`,
                                                        name: `phone`,
                                                        className: `w-full bg-white border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary`,
                                                        placeholder: `+1 234 567 890`
                                                      })]
                                                }), (0,
                                                  K.jsxs)(`div`, {
                                                    children: [(0,
                                                      K.jsx)(`label`, {
                                                        className: `text-xs text-gray-600 mb-1 block`,
                                                        children: `Service Interested In`
                                                      }), (0,
                                                        K.jsxs)(`select`, {
                                                          name: `service`,
                                                          className: `w-full bg-white border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary`,
                                                          children: [(0,
                                                            K.jsx)(`option`, {
                                                              children: `SEO Services`
                                                            }), (0,
                                                              K.jsx)(`option`, {
                                                                children: `PPC Advertising`
                                                              }), (0,
                                                                K.jsx)(`option`, {
                                                                  children: `Social Media Marketing`
                                                                }), (0,
                                                                  K.jsx)(`option`, {
                                                                    children: `Web Development`
                                                                  }), (0,
                                                                    K.jsx)(`option`, {
                                                                      children: `Branding Solutions`
                                                                    }), (0,
                                                                      K.jsx)(`option`, {
                                                                        children: `White Label Services`
                                                                      }), (0,
                                                                        K.jsx)(`option`, {
                                                                          children: `Other`
                                                                        })]
                                                        })]
                                                  })]
                                            }), (0,
                                              K.jsxs)(`div`, {
                                                children: [(0,
                                                  K.jsx)(`label`, {
                                                    className: `text-xs text-gray-600 mb-1 block`,
                                                    children: `Message`
                                                  }), (0,
                                                    K.jsx)(`textarea`, {
                                                      name: `message`,
                                                      rows: 4,
                                                      maxLength: 500,
                                                      className: `w-full bg-white border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary resize-none`,
                                                      placeholder: `Tell us about your project...`
                                                    }), (0,
                                                      K.jsx)(`p`, {
                                                        className: `text-xs text-gray-400 mt-1`,
                                                        children: `Maximum 500 characters`
                                                      })]
                                              }), (0,
                                                K.jsx)(`button`, {
                                                  type: `submit`,
                                                  className: `w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-full text-sm transition-colors`,
                                                  children: `Send Message`
                                                })]
                                      })]
                                })]
                          })
                      })
                  }), (0,
                    K.jsx)(`section`, {
                      className: `bg-gray-50 py-8 sm:py-10 md:py-14`,
                      children: (0,
                        K.jsx)(`div`, {
                          className: `px-4 sm:px-6 md:px-8`,
                          children: (0,
                            K.jsxs)(`div`, {
                              className: `max-w-6xl mx-auto`,
                              children: [(0,
                                K.jsx)(`h2`, {
                                  className: `text-lg sm:text-xl md:text-2xl font-bold text-gray-900 text-center mb-4 sm:mb-6`,
                                  children: `Our Global Presence`
                                }), (0,
                                  K.jsx)(`div`, {
                                    className: `bg-white rounded-xl sm:rounded-2xl border border-gray-100 overflow-hidden h-[240px] sm:h-[300px] md:h-[400px] flex items-center justify-center`,
                                    children: (0,
                                      K.jsxs)(`div`, {
                                        className: `text-center px-4`,
                                        children: [(0,
                                          K.jsx)(`div`, {
                                            className: `w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center rounded-full bg-primary/10 text-primary mx-auto mb-3`,
                                            children: (0,
                                              K.jsx)(`i`, {
                                                className: `ri-map-pin-line text-xl sm:text-2xl`
                                              })
                                          }), (0,
                                            K.jsx)(`p`, {
                                              className: `text-sm text-gray-600`,
                                              children: `Serving clients across India, USA, UK, Dubai, and more.`
                                            })]
                                      })
                                  })]
                            })
                        })
                    })]
            }), (0,
              K.jsx)(X, {}), (0,
                K.jsx)(Z, {}), (0,
                  K.jsx)(Q, {})]
      })
}
var Cr = [{
  name: `Rohit Sharma`,
  role: `Founder & CEO`,
  bio: `Visionary leader with 15+ years in digital marketing. Built KeksinTech from a small consultancy into a global agency serving 16,000+ clients.`,
  image: `https://readdy.ai/api/search-image?query=A%20professional%20headshot%20portrait%20of%20a%20confident%20Indian%20businessman%20in%20his%20late%20thirties%20with%20a%20warm%20genuine%20smile%2C%20wearing%20a%20tailored%20charcoal%20suit%20jacket%20over%20a%20white%20shirt%2C%20clean%20neutral%20light%20gray%20studio%20background%2C%20modern%20corporate%20executive%20photography%2C%20warm%20natural%20lighting%2C%20high%20quality&width=350&height=420&seq=101&orientation=portrait`,
  linkedin: `#`
}, {
  name: `Priya Malhotra`,
  role: `Chief Marketing Officer`,
  bio: `Ex-Google strategist driving AI-powered campaign innovation. Leads our performance marketing division with a focus on ROAS optimization.`,
  image: `https://readdy.ai/api/search-image?query=A%20professional%20headshot%20portrait%20of%20an%20elegant%20Indian%20businesswoman%20in%20her%20early%20forties%20with%20confident%20expression%2C%20wearing%20a%20sophisticated%20navy%20blazer%2C%20clean%20neutral%20light%20gray%20studio%20background%2C%20modern%20corporate%20executive%20photography%2C%20soft%20natural%20lighting%2C%20high%20quality&width=350&height=420&seq=102&orientation=portrait`,
  linkedin: `#`
}, {
  name: `James Wilson`,
  role: `Head of SEO`,
  bio: `Technical SEO expert who has led organic growth strategies for Fortune 500 brands. Specializes in LLM search optimization and AI visibility.`,
  image: `https://readdy.ai/api/search-image?query=A%20professional%20headshot%20portrait%20of%20a%20Caucasian%20man%20in%20his%20mid%20thirties%20with%20short%20dark%20hair%20and%20friendly%20expression%2C%20wearing%20a%20casual%20dark%20polo%20shirt%2C%20clean%20neutral%20light%20gray%20studio%20background%2C%20modern%20corporate%20photography%2C%20natural%20lighting%2C%20high%20quality&width=350&height=420&seq=103&orientation=portrait`,
  linkedin: `#`
}, {
  name: `Ananya Desai`,
  role: `Creative Director`,
  bio: `Award-winning brand strategist and visual designer. Oversees branding, UI/UX, and content creation across all client portfolios.`,
  image: `https://readdy.ai/api/search-image?query=A%20professional%20headshot%20portrait%20of%20a%20stylish%20young%20Indian%20woman%20in%20her%20late%20twenties%20with%20confident%20creative%20energy%2C%20wearing%20a%20minimalist%20black%20top%2C%20clean%20neutral%20light%20gray%20studio%20background%2C%20modern%20creative%20director%20photography%2C%20soft%20lighting%2C%20high%20quality&width=350&height=420&seq=104&orientation=portrait`,
  linkedin: `#`
}, {
  name: `Michael Chen`,
  role: `Head of Paid Media`,
  bio: `PPC veteran managing $50M+ in ad spend annually. Expert in cross-platform attribution and performance max campaign architecture.`,
  image: `https://readdy.ai/api/search-image?query=A%20professional%20headshot%20portrait%20of%20an%20Asian%20businessman%20in%20his%20late%20thirties%20with%20modern%20rectangular%20glasses%20and%20confident%20smile%2C%20wearing%20a%20smart%20casual%20dark%20jacket%20over%20a%20light%20shirt%2C%20clean%20neutral%20light%20gray%20studio%20background%2C%20modern%20corporate%20photography%2C%20natural%20lighting%2C%20high%20quality&width=350&height=420&seq=105&orientation=portrait`,
  linkedin: `#`
}, {
  name: `Sarah Thompson`,
  role: `Head of Client Success`,
  bio: `Client relations expert ensuring 94% retention rate. Designs onboarding flows and quarterly business review frameworks for enterprise accounts.`,
  image: `https://readdy.ai/api/search-image?query=A%20professional%20headshot%20portrait%20of%20a%20friendly%20Caucasian%20woman%20in%20her%20early%20forties%20with%20warm%20approachable%20smile%20and%20auburn%20hair%2C%20wearing%20a%20professional%20teal%20blouse%2C%20clean%20neutral%20light%20gray%20studio%20background%2C%20modern%20corporate%20photography%2C%20soft%20natural%20lighting%2C%20high%20quality&width=350&height=420&seq=106&orientation=portrait`,
  linkedin: `#`
}, {
  name: `Vikram Patel`,
  role: `Lead Developer`,
  bio: `Full-stack architect building the proprietary analytics dashboard. 10+ years across Shopify, Magento, React, and headless CMS platforms.`,
  image: `https://readdy.ai/api/search-image?query=A%20professional%20headshot%20portrait%20of%20a%20young%20Indian%20software%20developer%20in%20his%20early%20thirties%20with%20short%20hair%20and%20confident%20smile%2C%20wearing%20a%20casual%20denim%20shirt%2C%20clean%20neutral%20light%20gray%20studio%20background%2C%20modern%20tech%20professional%20photography%2C%20natural%20lighting%2C%20high%20quality&width=350&height=420&seq=107&orientation=portrait`,
  linkedin: `#`
}, {
  name: `Emma Rodriguez`,
  role: `Social Media Director`,
  bio: `TikTok and Instagram growth specialist. Has grown brand accounts from zero to 500K+ followers using viral content frameworks.`,
  image: `https://readdy.ai/api/search-image?query=A%20professional%20headshot%20portrait%20of%20a%20vibrant%20young%20Latina%20woman%20in%20her%20late%20twenties%20with%20warm%20energetic%20smile%20and%20dark%20wavy%20hair%2C%20wearing%20a%20stylish%20burgundy%20blazer%2C%20clean%20neutral%20light%20gray%20studio%20background%2C%20modern%20creative%20professional%20photography%2C%20soft%20natural%20lighting%2C%20high%20quality&width=350&height=420&seq=108&orientation=portrait`,
  linkedin: `#`
}]
  , wr = [{
    id: `seo-specialist`,
    title: `Senior SEO Specialist`,
    department: `Marketing`,
    location: `Remote / Delhi NCR`,
    type: `Full-time`,
    description: `Lead SEO strategies for enterprise clients across ecommerce, SaaS, and local service verticals. You will own technical audits, content roadmaps, and link-building campaigns.`,
    requirements: [`5+ years of hands-on SEO experience`, `Expert in technical SEO, schema markup, and Core Web Vitals`, `Proficient with Ahrefs, SEMrush, Screaming Frog, and Google Search Console`, `Experience with LLM/AI search optimization is a plus`]
  }, {
    id: `ppc-manager`,
    title: `PPC Campaign Manager`,
    department: `Paid Media`,
    location: `Remote / Gurgaon`,
    type: `Full-time`,
    description: `Manage high-budget paid campaigns across Google Ads, Meta, Bing, and programmatic platforms. Optimize for ROAS and scale winning campaigns.`,
    requirements: [`4+ years managing $500K+ annual ad spend`, `Google Ads & Meta Blueprint certified`, `Strong Excel and data analysis skills`, `Experience with Performance Max and shopping campaigns`]
  }, {
    id: `content-writer`,
    title: `Senior Content Writer`,
    department: `Creative`,
    location: `Remote`,
    type: `Full-time`,
    description: `Create high-converting long-form content, case studies, whitepapers, and blog content for our clients in B2B tech, healthcare, and finance.`,
    requirements: [`4+ years of professional content writing experience`, `Portfolio of published articles and long-form content`, `Understanding of SEO content frameworks and keyword research`, `Ability to write for both technical and consumer audiences`]
  }, {
    id: `frontend-dev`,
    title: `Frontend Developer (React)`,
    department: `Engineering`,
    location: `Remote / Noida`,
    type: `Full-time`,
    description: `Build and maintain client-facing marketing dashboards, landing pages, and internal tools using React, TypeScript, and Tailwind CSS.`,
    requirements: [`3+ years of React & TypeScript experience`, `Strong understanding of responsive design and accessibility`, `Experience with Next.js and headless CMS integrations`, `Familiarity with analytics APIs and data visualization libraries`]
  }, {
    id: `account-manager`,
    title: `Client Account Manager`,
    department: `Client Success`,
    location: `Remote / Delhi NCR`,
    type: `Full-time`,
    description: `Serve as the primary point of contact for 8–12 enterprise accounts. Drive quarterly business reviews, renewals, and upsell opportunities.`,
    requirements: [`3+ years in digital marketing account management`, `Strong presentation and stakeholder communication skills`, `Experience with CRM tools like HubSpot or Salesforce`, `Proven track record of client retention and revenue growth`]
  }, {
    id: `social-media`,
    title: `Social Media Strategist`,
    department: `Creative`,
    location: `Remote`,
    type: `Full-time`,
    description: `Develop and execute organic and paid social strategies across Instagram, LinkedIn, TikTok, and Twitter for B2B and D2C brands.`,
    requirements: [`3+ years managing brand social media accounts`, `Experience with Meta Business Suite, Hootsuite, and Buffer`, `Strong eye for visual content and trending formats`, `Influencer outreach and partnership experience preferred`]
  }];
function Tr() {
  (0,
    v.useEffect)(() => {
      window.scrollTo(0, 0)
    }
      , []);
  let [e, t] = (0,
    v.useState)(null)
    , [n, r] = (0,
      v.useState)(null)
    , [i, a] = (0,
      v.useState)(`idle`)
    , o = n => {
      t(e === n ? null : n),
        r(null)
    }
    , s = e => {
      r(e),
        setTimeout(() => {
          let e = document.getElementById(`apply-section`);
          e && e.scrollIntoView({
            behavior: `smooth`,
            block: `start`
          })
        }
          , 100)
    }
    ;
  return (0,
    K.jsxs)(`div`, {
      className: `min-h-screen bg-white`,
      children: [(0,
        K.jsx)(Y, {}), (0,
          K.jsxs)(`main`, {
            children: [(0,
              K.jsxs)(`section`, {
                className: `relative bg-gradient-to-br from-[#0f0f23] via-[#1a1a3e] to-[#16213e] text-white overflow-hidden`,
                children: [(0,
                  K.jsx)(`div`, {
                    className: `absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5`
                  }), (0,
                    K.jsx)(`div`, {
                      className: `px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-24 relative z-10`,
                      children: (0,
                        K.jsxs)(`div`, {
                          className: `max-w-4xl mx-auto text-center`,
                          children: [(0,
                            K.jsxs)(`div`, {
                              className: `flex items-center gap-2 justify-center mb-3 sm:mb-4`,
                              children: [(0,
                                K.jsx)(`div`, {
                                  className: `w-9 h-9 sm:w-10 flex items-center justify-center rounded-lg bg-primary/20 text-primary`,
                                  children: (0,
                                    K.jsx)(`i`, {
                                      className: `ri-team-line text-lg sm:text-xl`
                                    })
                                }), (0,
                                  K.jsx)(`span`, {
                                    className: `text-sm font-medium text-primary-light`,
                                    children: `Our Team`
                                  })]
                            }), (0,
                              K.jsxs)(`h1`, {
                                className: `text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 leading-tight`,
                                children: [`Meet the `, (0,
                                  K.jsx)(`span`, {
                                    className: `text-primary`,
                                    children: `People`
                                  }), ` Behind KeksinTech`]
                              }), (0,
                                K.jsx)(`p`, {
                                  className: `text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto`,
                                  children: `A diverse team of strategists, creatives, developers, and data analysts united by one mission — delivering measurable digital growth for every client we serve.`
                                })]
                        })
                    })]
              }), (0,
                K.jsx)(`section`, {
                  className: `bg-white py-8 sm:py-10 md:py-14`,
                  children: (0,
                    K.jsx)(`div`, {
                      className: `px-4 sm:px-6 md:px-8`,
                      children: (0,
                        K.jsx)(`div`, {
                          className: `max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6`,
                          children: [{
                            value: `120+`,
                            label: `Team Members`,
                            icon: `ri-team-line`
                          }, {
                            value: `12`,
                            label: `Countries`,
                            icon: `ri-global-line`
                          }, {
                            value: `85%`,
                            label: `Retention Rate`,
                            icon: `ri-heart-3-line`
                          }, {
                            value: `8`,
                            label: `Avg. Years Experience`,
                            icon: `ri-briefcase-line`
                          }].map((e, t) => (0,
                            K.jsxs)(`div`, {
                              className: `text-center`,
                              children: [(0,
                                K.jsx)(`div`, {
                                  className: `w-10 h-10 sm:w-12 flex items-center justify-center rounded-full bg-primary/10 text-primary mx-auto mb-2 sm:mb-3`,
                                  children: (0,
                                    K.jsx)(`i`, {
                                      className: `${e.icon} text-lg sm:text-xl`
                                    })
                                }), (0,
                                  K.jsx)(`div`, {
                                    className: `text-xl sm:text-2xl md:text-3xl font-bold text-gray-900`,
                                    children: e.value
                                  }), (0,
                                    K.jsx)(`div`, {
                                      className: `text-xs sm:text-sm text-gray-500 mt-1`,
                                      children: e.label
                                    })]
                            }, t))
                        })
                    })
                }), (0,
                  K.jsx)(`section`, {
                    className: `bg-gray-50 py-10 sm:py-12 md:py-20`,
                    children: (0,
                      K.jsx)(`div`, {
                        className: `px-4 sm:px-6 md:px-8`,
                        children: (0,
                          K.jsxs)(`div`, {
                            className: `max-w-6xl mx-auto`,
                            children: [(0,
                              K.jsxs)(`div`, {
                                className: `text-center mb-8 sm:mb-10`,
                                children: [(0,
                                  K.jsxs)(`h2`, {
                                    className: `text-xl sm:text-2xl md:text-3xl font-bold text-gray-900`,
                                    children: [`Leadership & `, (0,
                                      K.jsx)(`span`, {
                                        className: `text-primary`,
                                        children: `Core Team`
                                      })]
                                  }), (0,
                                    K.jsx)(`p`, {
                                      className: `text-gray-500 text-sm sm:text-base mt-2 max-w-xl mx-auto`,
                                      children: `The experts who steer strategy, creativity, and execution across every client engagement.`
                                    })]
                              }), (0,
                                K.jsx)(`div`, {
                                  className: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5`,
                                  children: Cr.map(e => (0,
                                    K.jsxs)(`div`, {
                                      className: `bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-primary/30 transition-colors group`,
                                      children: [(0,
                                        K.jsxs)(`div`, {
                                          className: `relative w-full h-[280px] sm:h-[300px] lg:h-[320px] overflow-hidden`,
                                          children: [(0,
                                            K.jsx)(`img`, {
                                              src: e.image,
                                              alt: e.name,
                                              className: `w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500`
                                            }), (0,
                                              K.jsx)(`div`, {
                                                className: `absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent`
                                              }), (0,
                                                K.jsxs)(`div`, {
                                                  className: `absolute bottom-0 left-0 right-0 p-3 sm:p-4`,
                                                  children: [(0,
                                                    K.jsx)(`h3`, {
                                                      className: `text-white font-semibold text-sm sm:text-base`,
                                                      children: e.name
                                                    }), (0,
                                                      K.jsx)(`p`, {
                                                        className: `text-primary-light text-xs sm:text-sm`,
                                                        children: e.role
                                                      })]
                                                })]
                                        }), (0,
                                          K.jsxs)(`div`, {
                                            className: `p-3 sm:p-4`,
                                            children: [(0,
                                              K.jsx)(`p`, {
                                                className: `text-gray-600 text-xs sm:text-sm leading-relaxed`,
                                                children: e.bio
                                              }), e.linkedin && (0,
                                                K.jsxs)(`a`, {
                                                  href: e.linkedin,
                                                  target: `_blank`,
                                                  rel: `noreferrer`,
                                                  className: `inline-flex items-center gap-1.5 text-xs sm:text-sm text-primary hover:text-primary-dark mt-2 sm:mt-3 transition-colors`,
                                                  children: [(0,
                                                    K.jsx)(`i`, {
                                                      className: `ri-linkedin-box-line text-base`
                                                    }), (0,
                                                      K.jsx)(`span`, {
                                                        children: `LinkedIn`
                                                      })]
                                                })]
                                          })]
                                    }, e.name))
                                })]
                          })
                      })
                  }), (0,
                    K.jsx)(`section`, {
                      className: `bg-white py-10 sm:py-12 md:py-20`,
                      children: (0,
                        K.jsx)(`div`, {
                          className: `px-4 sm:px-6 md:px-8`,
                          children: (0,
                            K.jsxs)(`div`, {
                              className: `max-w-6xl mx-auto`,
                              children: [(0,
                                K.jsxs)(`div`, {
                                  className: `text-center mb-8 sm:mb-10`,
                                  children: [(0,
                                    K.jsxs)(`h2`, {
                                      className: `text-xl sm:text-2xl md:text-3xl font-bold text-gray-900`,
                                      children: [`What It Is Like to `, (0,
                                        K.jsx)(`span`, {
                                          className: `text-primary`,
                                          children: `Work Here`
                                        })]
                                    }), (0,
                                      K.jsx)(`p`, {
                                        className: `text-gray-500 text-sm sm:text-base mt-2 max-w-xl mx-auto`,
                                        children: `We believe great results come from great people. Here is how we support ours.`
                                      })]
                                }), (0,
                                  K.jsx)(`div`, {
                                    className: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5`,
                                    children: [{
                                      title: `Flexible & Remote-First`,
                                      desc: `Work from anywhere. We are built async with regular team syncs and quarterly meetups.`,
                                      icon: `ri-wifi-line`
                                    }, {
                                      title: `Growth Budget`,
                                      desc: `$2,000/year for courses, certifications, conferences, and books. We invest in your skills.`,
                                      icon: `ri-graduation-cap-line`
                                    }, {
                                      title: `Performance Bonuses`,
                                      desc: `Quarterly profit-sharing tied to client results. When our clients win, you win.`,
                                      icon: `ri-trophy-line`
                                    }, {
                                      title: `Health & Wellness`,
                                      desc: `Comprehensive health insurance, mental wellness stipend, and unlimited PTO policy.`,
                                      icon: `ri-heart-pulse-line`
                                    }, {
                                      title: `Modern Stack`,
                                      desc: `Work with the latest tools — AI-powered workflows, real-time dashboards, and collaborative platforms.`,
                                      icon: `ri-rocket-line`
                                    }, {
                                      title: `No Micromanagement`,
                                      desc: `Clear goals, full ownership, and the freedom to execute your way. Results matter more than hours.`,
                                      icon: `ri-shield-check-line`
                                    }].map((e, t) => (0,
                                      K.jsxs)(`div`, {
                                        className: `bg-gray-50 rounded-xl p-5 sm:p-6 border border-gray-100`,
                                        children: [(0,
                                          K.jsx)(`div`, {
                                            className: `w-9 h-9 sm:w-10 flex items-center justify-center rounded-lg bg-primary/10 text-primary mb-3 sm:mb-4`,
                                            children: (0,
                                              K.jsx)(`i`, {
                                                className: `${e.icon} text-base sm:text-lg`
                                              })
                                          }), (0,
                                            K.jsx)(`h3`, {
                                              className: `text-sm sm:text-base font-semibold text-gray-800 mb-2`,
                                              children: e.title
                                            }), (0,
                                              K.jsx)(`p`, {
                                                className: `text-sm text-gray-600 leading-relaxed`,
                                                children: e.desc
                                              })]
                                      }, t))
                                  })]
                            })
                        })
                    }), (0,
                      K.jsx)(`section`, {
                        className: `bg-gray-50 py-10 sm:py-12 md:py-20`,
                        children: (0,
                          K.jsx)(`div`, {
                            className: `px-4 sm:px-6 md:px-8`,
                            children: (0,
                              K.jsxs)(`div`, {
                                className: `max-w-4xl mx-auto`,
                                children: [(0,
                                  K.jsxs)(`div`, {
                                    className: `text-center mb-8 sm:mb-10`,
                                    children: [(0,
                                      K.jsxs)(`h2`, {
                                        className: `text-xl sm:text-2xl md:text-3xl font-bold text-gray-900`,
                                        children: [`Open `, (0,
                                          K.jsx)(`span`, {
                                            className: `text-primary`,
                                            children: `Positions`
                                          })]
                                      }), (0,
                                        K.jsx)(`p`, {
                                          className: `text-gray-500 text-sm sm:text-base mt-2 max-w-xl mx-auto`,
                                          children: `Join a team that moves fast, celebrates wins, and builds things that matter.`
                                        })]
                                  }), (0,
                                    K.jsx)(`div`, {
                                      className: `space-y-2 sm:space-y-3`,
                                      children: wr.map(t => (0,
                                        K.jsxs)(`div`, {
                                          className: `bg-white rounded-xl border border-gray-100 overflow-hidden`,
                                          children: [(0,
                                            K.jsxs)(`button`, {
                                              onClick: () => o(t.id),
                                              className: `w-full flex items-center justify-between p-4 sm:p-5 text-left hover:bg-gray-50 transition-colors`,
                                              children: [(0,
                                                K.jsxs)(`div`, {
                                                  className: `flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 min-w-0`,
                                                  children: [(0,
                                                    K.jsx)(`span`, {
                                                      className: `font-semibold text-gray-800 text-sm sm:text-base`,
                                                      children: t.title
                                                    }), (0,
                                                      K.jsxs)(`div`, {
                                                        className: `flex items-center gap-2 flex-wrap`,
                                                        children: [(0,
                                                          K.jsxs)(`span`, {
                                                            className: `inline-flex items-center gap-1 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full`,
                                                            children: [(0,
                                                              K.jsx)(`i`, {
                                                                className: `ri-building-line`
                                                              }), t.department]
                                                          }), (0,
                                                            K.jsxs)(`span`, {
                                                              className: `inline-flex items-center gap-1 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full`,
                                                              children: [(0,
                                                                K.jsx)(`i`, {
                                                                  className: `ri-map-pin-line`
                                                                }), t.location]
                                                            }), (0,
                                                              K.jsxs)(`span`, {
                                                                className: `inline-flex items-center gap-1 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full`,
                                                                children: [(0,
                                                                  K.jsx)(`i`, {
                                                                    className: `ri-time-line`
                                                                  }), t.type]
                                                              })]
                                                      })]
                                                }), (0,
                                                  K.jsx)(`i`, {
                                                    className: `ri-arrow-down-s-line text-xl text-gray-400 transition-transform shrink-0 ml-3 ${e === t.id ? `rotate-180` : ``}`
                                                  })]
                                            }), e === t.id && (0,
                                              K.jsx)(`div`, {
                                                className: `px-4 sm:px-5 pb-4 sm:pb-5 pt-0`,
                                                children: (0,
                                                  K.jsxs)(`div`, {
                                                    className: `border-t border-gray-100 pt-3 sm:pt-4`,
                                                    children: [(0,
                                                      K.jsx)(`p`, {
                                                        className: `text-sm text-gray-600 leading-relaxed mb-3 sm:mb-4`,
                                                        children: t.description
                                                      }), (0,
                                                        K.jsx)(`h4`, {
                                                          className: `text-sm font-semibold text-gray-800 mb-2`,
                                                          children: `Requirements:`
                                                        }), (0,
                                                          K.jsx)(`ul`, {
                                                            className: `space-y-1.5 mb-4 sm:mb-5`,
                                                            children: t.requirements.map((e, t) => (0,
                                                              K.jsxs)(`li`, {
                                                                className: `flex items-start gap-2 text-sm text-gray-600`,
                                                                children: [(0,
                                                                  K.jsx)(`i`, {
                                                                    className: `ri-check-line text-primary mt-0.5 shrink-0`
                                                                  }), (0,
                                                                    K.jsx)(`span`, {
                                                                      children: e
                                                                    })]
                                                              }, t))
                                                          }), (0,
                                                            K.jsxs)(`button`, {
                                                              onClick: () => s(t.id),
                                                              className: `inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-sm transition-colors whitespace-nowrap`,
                                                              children: [(0,
                                                                K.jsx)(`span`, {
                                                                  children: `Apply for this Role`
                                                                }), (0,
                                                                  K.jsx)(`i`, {
                                                                    className: `ri-arrow-right-line`
                                                                  })]
                                                            })]
                                                  })
                                              })]
                                        }, t.id))
                                    })]
                              })
                          })
                      }), (0,
                        K.jsx)(`section`, {
                          id: `apply-section`,
                          className: `bg-white py-10 sm:py-12 md:py-20`,
                          children: (0,
                            K.jsx)(`div`, {
                              className: `px-4 sm:px-6 md:px-8`,
                              children: (0,
                                K.jsxs)(`div`, {
                                  className: `max-w-2xl mx-auto`,
                                  children: [(0,
                                    K.jsxs)(`div`, {
                                      className: `text-center mb-6 sm:mb-8`,
                                      children: [(0,
                                        K.jsxs)(`h2`, {
                                          className: `text-xl sm:text-2xl md:text-3xl font-bold text-gray-900`,
                                          children: [`Apply `, (0,
                                            K.jsx)(`span`, {
                                              className: `text-primary`,
                                              children: `Now`
                                            })]
                                        }), (0,
                                          K.jsx)(`p`, {
                                            className: `text-gray-500 text-sm sm:text-base mt-2`,
                                            children: `Tell us about yourself and why you would be a great fit for the team.`
                                          })]
                                    }), i === `success` ? (0,
                                      K.jsxs)(`div`, {
                                        className: `bg-green-50 border border-green-200 rounded-xl p-6 sm:p-8 text-center`,
                                        children: [(0,
                                          K.jsx)(`div`, {
                                            className: `w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-full bg-green-100 text-green-600 mx-auto mb-4`,
                                            children: (0,
                                              K.jsx)(`i`, {
                                                className: `ri-check-line text-xl sm:text-2xl`
                                              })
                                          }), (0,
                                            K.jsx)(`h3`, {
                                              className: `text-base sm:text-lg font-semibold text-gray-800 mb-2`,
                                              children: `Application Submitted!`
                                            }), (0,
                                              K.jsx)(`p`, {
                                                className: `text-sm text-gray-600`,
                                                children: `Thanks for your interest. Our hiring team will review your application and reach out within 3–5 business days.`
                                              }), (0,
                                                K.jsxs)(`button`, {
                                                  onClick: () => {
                                                    a(`idle`),
                                                      r(null)
                                                  }
                                                  ,
                                                  className: `mt-4 sm:mt-5 inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-sm transition-colors`,
                                                  children: [(0,
                                                    K.jsx)(`span`, {
                                                      children: `Submit Another`
                                                    }), (0,
                                                      K.jsx)(`i`, {
                                                        className: `ri-refresh-line`
                                                      })]
                                                })]
                                      }) : (0,
                                        K.jsxs)(`form`, {
                                          "data-readdy-form": !0,
                                          onSubmit: async e => {
                                            e.preventDefault(),
                                              a(`submitting`);
                                            let t = e.currentTarget
                                              , n = new FormData(t);
                                            try {
                                              (await fetch(`https://readdy.ai/api/form/d7s7olcdj3knvn2p2pqg`, {
                                                method: `POST`,
                                                body: new URLSearchParams(n),
                                                headers: {
                                                  "Content-Type": `application/x-www-form-urlencoded`
                                                }
                                              })).ok ? (a(`success`),
                                                t.reset()) : a(`error`)
                                            } catch {
                                              a(`error`)
                                            }
                                          }
                                          ,
                                          className: `bg-gray-50 rounded-xl border border-gray-100 p-5 sm:p-6 md:p-8 space-y-4 sm:space-y-5`,
                                          children: [(0,
                                            K.jsxs)(`div`, {
                                              className: `grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5`,
                                              children: [(0,
                                                K.jsxs)(`div`, {
                                                  children: [(0,
                                                    K.jsx)(`label`, {
                                                      htmlFor: `fullName`,
                                                      className: `block text-sm font-medium text-gray-700 mb-1.5`,
                                                      children: `Full Name`
                                                    }), (0,
                                                      K.jsx)(`input`, {
                                                        type: `text`,
                                                        id: `fullName`,
                                                        name: `fullName`,
                                                        required: !0,
                                                        className: `w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors`,
                                                        placeholder: `Your full name`
                                                      })]
                                                }), (0,
                                                  K.jsxs)(`div`, {
                                                    children: [(0,
                                                      K.jsx)(`label`, {
                                                        htmlFor: `email`,
                                                        className: `block text-sm font-medium text-gray-700 mb-1.5`,
                                                        children: `Email Address`
                                                      }), (0,
                                                        K.jsx)(`input`, {
                                                          type: `email`,
                                                          id: `email`,
                                                          name: `email`,
                                                          required: !0,
                                                          className: `w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors`,
                                                          placeholder: `you@example.com`
                                                        })]
                                                  })]
                                            }), (0,
                                              K.jsxs)(`div`, {
                                                className: `grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5`,
                                                children: [(0,
                                                  K.jsxs)(`div`, {
                                                    children: [(0,
                                                      K.jsx)(`label`, {
                                                        htmlFor: `phone`,
                                                        className: `block text-sm font-medium text-gray-700 mb-1.5`,
                                                        children: `Phone Number`
                                                      }), (0,
                                                        K.jsx)(`input`, {
                                                          type: `tel`,
                                                          id: `phone`,
                                                          name: `phone`,
                                                          required: !0,
                                                          className: `w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors`,
                                                          placeholder: `+1 (555) 000-0000`
                                                        })]
                                                  }), (0,
                                                    K.jsxs)(`div`, {
                                                      children: [(0,
                                                        K.jsx)(`label`, {
                                                          htmlFor: `position`,
                                                          className: `block text-sm font-medium text-gray-700 mb-1.5`,
                                                          children: `Position Applying For`
                                                        }), (0,
                                                          K.jsxs)(`select`, {
                                                            id: `position`,
                                                            name: `position`,
                                                            required: !0,
                                                            value: n ?? ``,
                                                            onChange: e => r(e.target.value || null),
                                                            className: `w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors`,
                                                            children: [(0,
                                                              K.jsx)(`option`, {
                                                                value: ``,
                                                                children: `Select a position...`
                                                              }), wr.map(e => (0,
                                                                K.jsx)(`option`, {
                                                                  value: e.id,
                                                                  children: e.title
                                                                }, e.id))]
                                                          })]
                                                    })]
                                              }), (0,
                                                K.jsxs)(`div`, {
                                                  children: [(0,
                                                    K.jsxs)(`label`, {
                                                      htmlFor: `linkedin`,
                                                      className: `block text-sm font-medium text-gray-700 mb-1.5`,
                                                      children: [`LinkedIn Profile `, (0,
                                                        K.jsx)(`span`, {
                                                          className: `text-gray-400 font-normal`,
                                                          children: `(optional)`
                                                        })]
                                                    }), (0,
                                                      K.jsx)(`input`, {
                                                        type: `url`,
                                                        id: `linkedin`,
                                                        name: `linkedin`,
                                                        className: `w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors`,
                                                        placeholder: `https://linkedin.com/in/yourprofile`
                                                      })]
                                                }), (0,
                                                  K.jsxs)(`div`, {
                                                    children: [(0,
                                                      K.jsxs)(`label`, {
                                                        htmlFor: `portfolio`,
                                                        className: `block text-sm font-medium text-gray-700 mb-1.5`,
                                                        children: [`Portfolio / Website `, (0,
                                                          K.jsx)(`span`, {
                                                            className: `text-gray-400 font-normal`,
                                                            children: `(optional)`
                                                          })]
                                                      }), (0,
                                                        K.jsx)(`input`, {
                                                          type: `url`,
                                                          id: `portfolio`,
                                                          name: `portfolio`,
                                                          className: `w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors`,
                                                          placeholder: `https://yourportfolio.com`
                                                        })]
                                                  }), (0,
                                                    K.jsxs)(`div`, {
                                                      children: [(0,
                                                        K.jsx)(`label`, {
                                                          htmlFor: `message`,
                                                          className: `block text-sm font-medium text-gray-700 mb-1.5`,
                                                          children: `Why Should We Hire You?`
                                                        }), (0,
                                                          K.jsx)(`textarea`, {
                                                            id: `message`,
                                                            name: `message`,
                                                            required: !0,
                                                            maxLength: 500,
                                                            rows: 4,
                                                            className: `w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none`,
                                                            placeholder: `Tell us about your experience, skills, and what excites you about this role...`
                                                          }), (0,
                                                            K.jsx)(`p`, {
                                                              className: `text-xs text-gray-400 mt-1`,
                                                              children: `Max 500 characters`
                                                            })]
                                                    }), i === `error` && (0,
                                                      K.jsxs)(`div`, {
                                                        className: `flex items-center gap-2 text-sm text-red-600 bg-red-50 px-4 py-2.5 rounded-lg`,
                                                        children: [(0,
                                                          K.jsx)(`i`, {
                                                            className: `ri-error-warning-line`
                                                          }), (0,
                                                            K.jsx)(`span`, {
                                                              children: `Something went wrong. Please try again.`
                                                            })]
                                                      }), (0,
                                                        K.jsx)(`button`, {
                                                          type: `submit`,
                                                          disabled: i === `submitting`,
                                                          className: `w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark disabled:bg-gray-300 text-white font-semibold px-6 py-3 rounded-full text-sm transition-colors whitespace-nowrap`,
                                                          children: i === `submitting` ? (0,
                                                            K.jsxs)(K.Fragment, {
                                                              children: [(0,
                                                                K.jsx)(`i`, {
                                                                  className: `ri-loader-4-line animate-spin`
                                                                }), (0,
                                                                  K.jsx)(`span`, {
                                                                    children: `Submitting...`
                                                                  })]
                                                            }) : (0,
                                                              K.jsxs)(K.Fragment, {
                                                                children: [(0,
                                                                  K.jsx)(`span`, {
                                                                    children: `Submit Application`
                                                                  }), (0,
                                                                    K.jsx)(`i`, {
                                                                      className: `ri-send-plane-line`
                                                                    })]
                                                              })
                                                        })]
                                        })]
                                })
                            })
                        })]
          }), (0,
            K.jsx)(X, {}), (0,
              K.jsx)(Z, {}), (0,
                K.jsx)(Q, {})]
    })
}
var Er = s({
  default: () => Dr
})
  , Dr = [{
    path: `/`,
    element: (0,
      K.jsx)(rr, {})
  }, {
    path: `/seo-services`,
    element: (0,
      K.jsx)(ur, {})
  }, {
    path: `/ppc-services`,
    element: (0,
      K.jsx)(dr, {})
  }, {
    path: `/social-media-services`,
    element: (0,
      K.jsx)(fr, {})
  }, {
    path: `/web-development`,
    element: (0,
      K.jsx)(pr, {})
  }, {
    path: `/branding-services`,
    element: (0,
      K.jsx)(mr, {})
  }, {
    path: `/white-label`,
    element: (0,
      K.jsx)(hr, {})
  }, {
    path: `/about`,
    element: (0,
      K.jsx)(gr, {})
  }, {
    path: `/team`,
    element: (0,
      K.jsx)(Tr, {})
  }, {
    path: `/case-studies`,
    element: (0,
      K.jsx)(_r, {})
  }, {
    path: `/testimonials`,
    element: (0,
      K.jsx)(vr, {})
  }, {
    path: `/industries`,
    element: (0,
      K.jsx)(yr, {})
  }, {
    path: `/blog`,
    element: (0,
      K.jsx)(br, {})
  }, {
    path: `/faqs`,
    element: (0,
      K.jsx)(xr, {})
  }, {
    path: `/contact`,
    element: (0,
      K.jsx)(Sr, {})
  }, {
    path: `*`,
    element: (0,
      K.jsx)(Tn, {})
  }];
export { Ze as a, p as c, l as d, Ye as i, o as l, Dr as n, _ as o, an as r, h as s, Er as t, s as u };
//# sourceMappingURL=config-C9eE5jHH.js.map


