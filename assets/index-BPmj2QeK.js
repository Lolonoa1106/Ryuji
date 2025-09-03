var It = Object.defineProperty;
var Dt = (i, e, s) =>
  e in i
    ? It(i, e, { enumerable: !0, configurable: !0, writable: !0, value: s })
    : (i[e] = s);
var St = (i, e, s) => Dt(i, typeof e != "symbol" ? e + "" : e, s);
(function () {
  const e = document.createElement("link").relList;
  if (e && e.supports && e.supports("modulepreload")) return;
  for (const a of document.querySelectorAll('link[rel="modulepreload"]')) o(a);
  new MutationObserver((a) => {
    for (const c of a)
      if (c.type === "childList")
        for (const d of c.addedNodes)
          d.tagName === "LINK" && d.rel === "modulepreload" && o(d);
  }).observe(document, { childList: !0, subtree: !0 });
  function s(a) {
    const c = {};
    return (
      a.integrity && (c.integrity = a.integrity),
      a.referrerPolicy && (c.referrerPolicy = a.referrerPolicy),
      a.crossOrigin === "use-credentials"
        ? (c.credentials = "include")
        : a.crossOrigin === "anonymous"
        ? (c.credentials = "omit")
        : (c.credentials = "same-origin"),
      c
    );
  }
  function o(a) {
    if (a.ep) return;
    a.ep = !0;
    const c = s(a);
    fetch(a.href, c);
  }
})();
var commonjsGlobal =
  typeof globalThis < "u"
    ? globalThis
    : typeof window < "u"
    ? window
    : typeof global < "u"
    ? global
    : typeof self < "u"
    ? self
    : {};
function getDefaultExportFromCjs(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default")
    ? i.default
    : i;
}
var jsxRuntime = { exports: {} },
  reactJsxRuntime_production_min = {},
  react = { exports: {} },
  react_production_min = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var l$1 = Symbol.for("react.element"),
  n$1 = Symbol.for("react.portal"),
  p$2 = Symbol.for("react.fragment"),
  q$1 = Symbol.for("react.strict_mode"),
  r = Symbol.for("react.profiler"),
  t = Symbol.for("react.provider"),
  u = Symbol.for("react.context"),
  v$1 = Symbol.for("react.forward_ref"),
  w = Symbol.for("react.suspense"),
  x = Symbol.for("react.memo"),
  y = Symbol.for("react.lazy"),
  z$1 = Symbol.iterator;
function A$1(i) {
  return i === null || typeof i != "object"
    ? null
    : ((i = (z$1 && i[z$1]) || i["@@iterator"]),
      typeof i == "function" ? i : null);
}
var B$1 = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {},
  },
  C$1 = Object.assign,
  D$1 = {};
function E$1(i, e, s) {
  (this.props = i),
    (this.context = e),
    (this.refs = D$1),
    (this.updater = s || B$1);
}
E$1.prototype.isReactComponent = {};
E$1.prototype.setState = function (i, e) {
  if (typeof i != "object" && typeof i != "function" && i != null)
    throw Error(
      "setState(...): takes an object of state variables to update or a function which returns an object of state variables."
    );
  this.updater.enqueueSetState(this, i, e, "setState");
};
E$1.prototype.forceUpdate = function (i) {
  this.updater.enqueueForceUpdate(this, i, "forceUpdate");
};
function F() {}
F.prototype = E$1.prototype;
function G$1(i, e, s) {
  (this.props = i),
    (this.context = e),
    (this.refs = D$1),
    (this.updater = s || B$1);
}
var H$1 = (G$1.prototype = new F());
H$1.constructor = G$1;
C$1(H$1, E$1.prototype);
H$1.isPureReactComponent = !0;
var I$1 = Array.isArray,
  J = Object.prototype.hasOwnProperty,
  K$1 = { current: null },
  L$1 = { key: !0, ref: !0, __self: !0, __source: !0 };
function M$1(i, e, s) {
  var o,
    a = {},
    c = null,
    d = null;
  if (e != null)
    for (o in (e.ref !== void 0 && (d = e.ref),
    e.key !== void 0 && (c = "" + e.key),
    e))
      J.call(e, o) && !L$1.hasOwnProperty(o) && (a[o] = e[o]);
  var h = arguments.length - 2;
  if (h === 1) a.children = s;
  else if (1 < h) {
    for (var g = Array(h), b = 0; b < h; b++) g[b] = arguments[b + 2];
    a.children = g;
  }
  if (i && i.defaultProps)
    for (o in ((h = i.defaultProps), h)) a[o] === void 0 && (a[o] = h[o]);
  return {
    $$typeof: l$1,
    type: i,
    key: c,
    ref: d,
    props: a,
    _owner: K$1.current,
  };
}
function N$1(i, e) {
  return {
    $$typeof: l$1,
    type: i.type,
    key: e,
    ref: i.ref,
    props: i.props,
    _owner: i._owner,
  };
}
function O$1(i) {
  return typeof i == "object" && i !== null && i.$$typeof === l$1;
}
function escape(i) {
  var e = { "=": "=0", ":": "=2" };
  return (
    "$" +
    i.replace(/[=:]/g, function (s) {
      return e[s];
    })
  );
}
var P$1 = /\/+/g;
function Q$1(i, e) {
  return typeof i == "object" && i !== null && i.key != null
    ? escape("" + i.key)
    : e.toString(36);
}
function R$1(i, e, s, o, a) {
  var c = typeof i;
  (c === "undefined" || c === "boolean") && (i = null);
  var d = !1;
  if (i === null) d = !0;
  else
    switch (c) {
      case "string":
      case "number":
        d = !0;
        break;
      case "object":
        switch (i.$$typeof) {
          case l$1:
          case n$1:
            d = !0;
        }
    }
  if (d)
    return (
      (d = i),
      (a = a(d)),
      (i = o === "" ? "." + Q$1(d, 0) : o),
      I$1(a)
        ? ((s = ""),
          i != null && (s = i.replace(P$1, "$&/") + "/"),
          R$1(a, e, s, "", function (b) {
            return b;
          }))
        : a != null &&
          (O$1(a) &&
            (a = N$1(
              a,
              s +
                (!a.key || (d && d.key === a.key)
                  ? ""
                  : ("" + a.key).replace(P$1, "$&/") + "/") +
                i
            )),
          e.push(a)),
      1
    );
  if (((d = 0), (o = o === "" ? "." : o + ":"), I$1(i)))
    for (var h = 0; h < i.length; h++) {
      c = i[h];
      var g = o + Q$1(c, h);
      d += R$1(c, e, s, g, a);
    }
  else if (((g = A$1(i)), typeof g == "function"))
    for (i = g.call(i), h = 0; !(c = i.next()).done; )
      (c = c.value), (g = o + Q$1(c, h++)), (d += R$1(c, e, s, g, a));
  else if (c === "object")
    throw (
      ((e = String(i)),
      Error(
        "Objects are not valid as a React child (found: " +
          (e === "[object Object]"
            ? "object with keys {" + Object.keys(i).join(", ") + "}"
            : e) +
          "). If you meant to render a collection of children, use an array instead."
      ))
    );
  return d;
}
function S$1(i, e, s) {
  if (i == null) return i;
  var o = [],
    a = 0;
  return (
    R$1(i, o, "", "", function (c) {
      return e.call(s, c, a++);
    }),
    o
  );
}
function T$1(i) {
  if (i._status === -1) {
    var e = i._result;
    (e = e()),
      e.then(
        function (s) {
          (i._status === 0 || i._status === -1) &&
            ((i._status = 1), (i._result = s));
        },
        function (s) {
          (i._status === 0 || i._status === -1) &&
            ((i._status = 2), (i._result = s));
        }
      ),
      i._status === -1 && ((i._status = 0), (i._result = e));
  }
  if (i._status === 1) return i._result.default;
  throw i._result;
}
var U$1 = { current: null },
  V$1 = { transition: null },
  W$1 = {
    ReactCurrentDispatcher: U$1,
    ReactCurrentBatchConfig: V$1,
    ReactCurrentOwner: K$1,
  };
function X$1() {
  throw Error("act(...) is not supported in production builds of React.");
}
react_production_min.Children = {
  map: S$1,
  forEach: function (i, e, s) {
    S$1(
      i,
      function () {
        e.apply(this, arguments);
      },
      s
    );
  },
  count: function (i) {
    var e = 0;
    return (
      S$1(i, function () {
        e++;
      }),
      e
    );
  },
  toArray: function (i) {
    return (
      S$1(i, function (e) {
        return e;
      }) || []
    );
  },
  only: function (i) {
    if (!O$1(i))
      throw Error(
        "React.Children.only expected to receive a single React element child."
      );
    return i;
  },
};
react_production_min.Component = E$1;
react_production_min.Fragment = p$2;
react_production_min.Profiler = r;
react_production_min.PureComponent = G$1;
react_production_min.StrictMode = q$1;
react_production_min.Suspense = w;
react_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W$1;
react_production_min.act = X$1;
react_production_min.cloneElement = function (i, e, s) {
  if (i == null)
    throw Error(
      "React.cloneElement(...): The argument must be a React element, but you passed " +
        i +
        "."
    );
  var o = C$1({}, i.props),
    a = i.key,
    c = i.ref,
    d = i._owner;
  if (e != null) {
    if (
      (e.ref !== void 0 && ((c = e.ref), (d = K$1.current)),
      e.key !== void 0 && (a = "" + e.key),
      i.type && i.type.defaultProps)
    )
      var h = i.type.defaultProps;
    for (g in e)
      J.call(e, g) &&
        !L$1.hasOwnProperty(g) &&
        (o[g] = e[g] === void 0 && h !== void 0 ? h[g] : e[g]);
  }
  var g = arguments.length - 2;
  if (g === 1) o.children = s;
  else if (1 < g) {
    h = Array(g);
    for (var b = 0; b < g; b++) h[b] = arguments[b + 2];
    o.children = h;
  }
  return { $$typeof: l$1, type: i.type, key: a, ref: c, props: o, _owner: d };
};
react_production_min.createContext = function (i) {
  return (
    (i = {
      $$typeof: u,
      _currentValue: i,
      _currentValue2: i,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null,
    }),
    (i.Provider = { $$typeof: t, _context: i }),
    (i.Consumer = i)
  );
};
react_production_min.createElement = M$1;
react_production_min.createFactory = function (i) {
  var e = M$1.bind(null, i);
  return (e.type = i), e;
};
react_production_min.createRef = function () {
  return { current: null };
};
react_production_min.forwardRef = function (i) {
  return { $$typeof: v$1, render: i };
};
react_production_min.isValidElement = O$1;
react_production_min.lazy = function (i) {
  return { $$typeof: y, _payload: { _status: -1, _result: i }, _init: T$1 };
};
react_production_min.memo = function (i, e) {
  return { $$typeof: x, type: i, compare: e === void 0 ? null : e };
};
react_production_min.startTransition = function (i) {
  var e = V$1.transition;
  V$1.transition = {};
  try {
    i();
  } finally {
    V$1.transition = e;
  }
};
react_production_min.unstable_act = X$1;
react_production_min.useCallback = function (i, e) {
  return U$1.current.useCallback(i, e);
};
react_production_min.useContext = function (i) {
  return U$1.current.useContext(i);
};
react_production_min.useDebugValue = function () {};
react_production_min.useDeferredValue = function (i) {
  return U$1.current.useDeferredValue(i);
};
react_production_min.useEffect = function (i, e) {
  return U$1.current.useEffect(i, e);
};
react_production_min.useId = function () {
  return U$1.current.useId();
};
react_production_min.useImperativeHandle = function (i, e, s) {
  return U$1.current.useImperativeHandle(i, e, s);
};
react_production_min.useInsertionEffect = function (i, e) {
  return U$1.current.useInsertionEffect(i, e);
};
react_production_min.useLayoutEffect = function (i, e) {
  return U$1.current.useLayoutEffect(i, e);
};
react_production_min.useMemo = function (i, e) {
  return U$1.current.useMemo(i, e);
};
react_production_min.useReducer = function (i, e, s) {
  return U$1.current.useReducer(i, e, s);
};
react_production_min.useRef = function (i) {
  return U$1.current.useRef(i);
};
react_production_min.useState = function (i) {
  return U$1.current.useState(i);
};
react_production_min.useSyncExternalStore = function (i, e, s) {
  return U$1.current.useSyncExternalStore(i, e, s);
};
react_production_min.useTransition = function () {
  return U$1.current.useTransition();
};
react_production_min.version = "18.3.1";
react.exports = react_production_min;
var reactExports = react.exports;
const React$2 = getDefaultExportFromCjs(reactExports);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var f = reactExports,
  k = Symbol.for("react.element"),
  l = Symbol.for("react.fragment"),
  m$1 = Object.prototype.hasOwnProperty,
  n = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  p$1 = { key: !0, ref: !0, __self: !0, __source: !0 };
function q(i, e, s) {
  var o,
    a = {},
    c = null,
    d = null;
  s !== void 0 && (c = "" + s),
    e.key !== void 0 && (c = "" + e.key),
    e.ref !== void 0 && (d = e.ref);
  for (o in e) m$1.call(e, o) && !p$1.hasOwnProperty(o) && (a[o] = e[o]);
  if (i && i.defaultProps)
    for (o in ((e = i.defaultProps), e)) a[o] === void 0 && (a[o] = e[o]);
  return { $$typeof: k, type: i, key: c, ref: d, props: a, _owner: n.current };
}
reactJsxRuntime_production_min.Fragment = l;
reactJsxRuntime_production_min.jsx = q;
reactJsxRuntime_production_min.jsxs = q;
jsxRuntime.exports = reactJsxRuntime_production_min;
var jsxRuntimeExports = jsxRuntime.exports,
  reactDom = { exports: {} },
  reactDom_production_min = {},
  scheduler = { exports: {} },
  scheduler_production_min = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ (function (i) {
  function e(ht, gt) {
    var yt = ht.length;
    ht.push(gt);
    e: for (; 0 < yt; ) {
      var At = (yt - 1) >>> 1,
        Et = ht[At];
      if (0 < a(Et, gt)) (ht[At] = gt), (ht[yt] = Et), (yt = At);
      else break e;
    }
  }
  function s(ht) {
    return ht.length === 0 ? null : ht[0];
  }
  function o(ht) {
    if (ht.length === 0) return null;
    var gt = ht[0],
      yt = ht.pop();
    if (yt !== gt) {
      ht[0] = yt;
      e: for (var At = 0, Et = ht.length, Rt = Et >>> 1; At < Rt; ) {
        var Ct = 2 * (At + 1) - 1,
          Mt = ht[Ct],
          Tt = Ct + 1,
          Ot = ht[Tt];
        if (0 > a(Mt, yt))
          Tt < Et && 0 > a(Ot, Mt)
            ? ((ht[At] = Ot), (ht[Tt] = yt), (At = Tt))
            : ((ht[At] = Mt), (ht[Ct] = yt), (At = Ct));
        else if (Tt < Et && 0 > a(Ot, yt))
          (ht[At] = Ot), (ht[Tt] = yt), (At = Tt);
        else break e;
      }
    }
    return gt;
  }
  function a(ht, gt) {
    var yt = ht.sortIndex - gt.sortIndex;
    return yt !== 0 ? yt : ht.id - gt.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var c = performance;
    i.unstable_now = function () {
      return c.now();
    };
  } else {
    var d = Date,
      h = d.now();
    i.unstable_now = function () {
      return d.now() - h;
    };
  }
  var g = [],
    b = [],
    j = 1,
    _ = null,
    $ = 3,
    _e = !1,
    nt = !1,
    it = !1,
    st = typeof setTimeout == "function" ? setTimeout : null,
    et = typeof clearTimeout == "function" ? clearTimeout : null,
    tt = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function rt(ht) {
    for (var gt = s(b); gt !== null; ) {
      if (gt.callback === null) o(b);
      else if (gt.startTime <= ht)
        o(b), (gt.sortIndex = gt.expirationTime), e(g, gt);
      else break;
      gt = s(b);
    }
  }
  function ot(ht) {
    if (((it = !1), rt(ht), !nt))
      if (s(g) !== null) (nt = !0), bt(at);
      else {
        var gt = s(b);
        gt !== null && kt(ot, gt.startTime - ht);
      }
  }
  function at(ht, gt) {
    (nt = !1), it && ((it = !1), et(ut), (ut = -1)), (_e = !0);
    var yt = $;
    try {
      for (
        rt(gt), _ = s(g);
        _ !== null && (!(_.expirationTime > gt) || (ht && !pt()));

      ) {
        var At = _.callback;
        if (typeof At == "function") {
          (_.callback = null), ($ = _.priorityLevel);
          var Et = At(_.expirationTime <= gt);
          (gt = i.unstable_now()),
            typeof Et == "function" ? (_.callback = Et) : _ === s(g) && o(g),
            rt(gt);
        } else o(g);
        _ = s(g);
      }
      if (_ !== null) var Rt = !0;
      else {
        var Ct = s(b);
        Ct !== null && kt(ot, Ct.startTime - gt), (Rt = !1);
      }
      return Rt;
    } finally {
      (_ = null), ($ = yt), (_e = !1);
    }
  }
  var lt = !1,
    dt = null,
    ut = -1,
    ft = 5,
    ct = -1;
  function pt() {
    return !(i.unstable_now() - ct < ft);
  }
  function mt() {
    if (dt !== null) {
      var ht = i.unstable_now();
      ct = ht;
      var gt = !0;
      try {
        gt = dt(!0, ht);
      } finally {
        gt ? vt() : ((lt = !1), (dt = null));
      }
    } else lt = !1;
  }
  var vt;
  if (typeof tt == "function")
    vt = function () {
      tt(mt);
    };
  else if (typeof MessageChannel < "u") {
    var wt = new MessageChannel(),
      xt = wt.port2;
    (wt.port1.onmessage = mt),
      (vt = function () {
        xt.postMessage(null);
      });
  } else
    vt = function () {
      st(mt, 0);
    };
  function bt(ht) {
    (dt = ht), lt || ((lt = !0), vt());
  }
  function kt(ht, gt) {
    ut = st(function () {
      ht(i.unstable_now());
    }, gt);
  }
  (i.unstable_IdlePriority = 5),
    (i.unstable_ImmediatePriority = 1),
    (i.unstable_LowPriority = 4),
    (i.unstable_NormalPriority = 3),
    (i.unstable_Profiling = null),
    (i.unstable_UserBlockingPriority = 2),
    (i.unstable_cancelCallback = function (ht) {
      ht.callback = null;
    }),
    (i.unstable_continueExecution = function () {
      nt || _e || ((nt = !0), bt(at));
    }),
    (i.unstable_forceFrameRate = function (ht) {
      0 > ht || 125 < ht
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
          )
        : (ft = 0 < ht ? Math.floor(1e3 / ht) : 5);
    }),
    (i.unstable_getCurrentPriorityLevel = function () {
      return $;
    }),
    (i.unstable_getFirstCallbackNode = function () {
      return s(g);
    }),
    (i.unstable_next = function (ht) {
      switch ($) {
        case 1:
        case 2:
        case 3:
          var gt = 3;
          break;
        default:
          gt = $;
      }
      var yt = $;
      $ = gt;
      try {
        return ht();
      } finally {
        $ = yt;
      }
    }),
    (i.unstable_pauseExecution = function () {}),
    (i.unstable_requestPaint = function () {}),
    (i.unstable_runWithPriority = function (ht, gt) {
      switch (ht) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          ht = 3;
      }
      var yt = $;
      $ = ht;
      try {
        return gt();
      } finally {
        $ = yt;
      }
    }),
    (i.unstable_scheduleCallback = function (ht, gt, yt) {
      var At = i.unstable_now();
      switch (
        (typeof yt == "object" && yt !== null
          ? ((yt = yt.delay),
            (yt = typeof yt == "number" && 0 < yt ? At + yt : At))
          : (yt = At),
        ht)
      ) {
        case 1:
          var Et = -1;
          break;
        case 2:
          Et = 250;
          break;
        case 5:
          Et = 1073741823;
          break;
        case 4:
          Et = 1e4;
          break;
        default:
          Et = 5e3;
      }
      return (
        (Et = yt + Et),
        (ht = {
          id: j++,
          callback: gt,
          priorityLevel: ht,
          startTime: yt,
          expirationTime: Et,
          sortIndex: -1,
        }),
        yt > At
          ? ((ht.sortIndex = yt),
            e(b, ht),
            s(g) === null &&
              ht === s(b) &&
              (it ? (et(ut), (ut = -1)) : (it = !0), kt(ot, yt - At)))
          : ((ht.sortIndex = Et), e(g, ht), nt || _e || ((nt = !0), bt(at))),
        ht
      );
    }),
    (i.unstable_shouldYield = pt),
    (i.unstable_wrapCallback = function (ht) {
      var gt = $;
      return function () {
        var yt = $;
        $ = gt;
        try {
          return ht.apply(this, arguments);
        } finally {
          $ = yt;
        }
      };
    });
})(scheduler_production_min);
scheduler.exports = scheduler_production_min;
var schedulerExports = scheduler.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var aa = reactExports,
  ca = schedulerExports;
function p(i) {
  for (
    var e = "https://reactjs.org/docs/error-decoder.html?invariant=" + i, s = 1;
    s < arguments.length;
    s++
  )
    e += "&args[]=" + encodeURIComponent(arguments[s]);
  return (
    "Minified React error #" +
    i +
    "; visit " +
    e +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
var da = new Set(),
  ea = {};
function fa(i, e) {
  ha(i, e), ha(i + "Capture", e);
}
function ha(i, e) {
  for (ea[i] = e, i = 0; i < e.length; i++) da.add(e[i]);
}
var ia = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
  ja = Object.prototype.hasOwnProperty,
  ka =
    /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
  la = {},
  ma = {};
function oa(i) {
  return ja.call(ma, i)
    ? !0
    : ja.call(la, i)
    ? !1
    : ka.test(i)
    ? (ma[i] = !0)
    : ((la[i] = !0), !1);
}
function pa(i, e, s, o) {
  if (s !== null && s.type === 0) return !1;
  switch (typeof e) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return o
        ? !1
        : s !== null
        ? !s.acceptsBooleans
        : ((i = i.toLowerCase().slice(0, 5)), i !== "data-" && i !== "aria-");
    default:
      return !1;
  }
}
function qa(i, e, s, o) {
  if (e === null || typeof e > "u" || pa(i, e, s, o)) return !0;
  if (o) return !1;
  if (s !== null)
    switch (s.type) {
      case 3:
        return !e;
      case 4:
        return e === !1;
      case 5:
        return isNaN(e);
      case 6:
        return isNaN(e) || 1 > e;
    }
  return !1;
}
function v(i, e, s, o, a, c, d) {
  (this.acceptsBooleans = e === 2 || e === 3 || e === 4),
    (this.attributeName = o),
    (this.attributeNamespace = a),
    (this.mustUseProperty = s),
    (this.propertyName = i),
    (this.type = e),
    (this.sanitizeURL = c),
    (this.removeEmptyString = d);
}
var z = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
  .split(" ")
  .forEach(function (i) {
    z[i] = new v(i, 0, !1, i, null, !1, !1);
  });
[
  ["acceptCharset", "accept-charset"],
  ["className", "class"],
  ["htmlFor", "for"],
  ["httpEquiv", "http-equiv"],
].forEach(function (i) {
  var e = i[0];
  z[e] = new v(e, 1, !1, i[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function (i) {
  z[i] = new v(i, 2, !1, i.toLowerCase(), null, !1, !1);
});
[
  "autoReverse",
  "externalResourcesRequired",
  "focusable",
  "preserveAlpha",
].forEach(function (i) {
  z[i] = new v(i, 2, !1, i, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
  .split(" ")
  .forEach(function (i) {
    z[i] = new v(i, 3, !1, i.toLowerCase(), null, !1, !1);
  });
["checked", "multiple", "muted", "selected"].forEach(function (i) {
  z[i] = new v(i, 3, !0, i, null, !1, !1);
});
["capture", "download"].forEach(function (i) {
  z[i] = new v(i, 4, !1, i, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function (i) {
  z[i] = new v(i, 6, !1, i, null, !1, !1);
});
["rowSpan", "start"].forEach(function (i) {
  z[i] = new v(i, 5, !1, i.toLowerCase(), null, !1, !1);
});
var ra = /[\-:]([a-z])/g;
function sa(i) {
  return i[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
  .split(" ")
  .forEach(function (i) {
    var e = i.replace(ra, sa);
    z[e] = new v(e, 1, !1, i, null, !1, !1);
  });
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
  .split(" ")
  .forEach(function (i) {
    var e = i.replace(ra, sa);
    z[e] = new v(e, 1, !1, i, "http://www.w3.org/1999/xlink", !1, !1);
  });
["xml:base", "xml:lang", "xml:space"].forEach(function (i) {
  var e = i.replace(ra, sa);
  z[e] = new v(e, 1, !1, i, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function (i) {
  z[i] = new v(i, 1, !1, i.toLowerCase(), null, !1, !1);
});
z.xlinkHref = new v(
  "xlinkHref",
  1,
  !1,
  "xlink:href",
  "http://www.w3.org/1999/xlink",
  !0,
  !1
);
["src", "href", "action", "formAction"].forEach(function (i) {
  z[i] = new v(i, 1, !1, i.toLowerCase(), null, !0, !0);
});
function ta(i, e, s, o) {
  var a = z.hasOwnProperty(e) ? z[e] : null;
  (a !== null
    ? a.type !== 0
    : o ||
      !(2 < e.length) ||
      (e[0] !== "o" && e[0] !== "O") ||
      (e[1] !== "n" && e[1] !== "N")) &&
    (qa(e, s, a, o) && (s = null),
    o || a === null
      ? oa(e) && (s === null ? i.removeAttribute(e) : i.setAttribute(e, "" + s))
      : a.mustUseProperty
      ? (i[a.propertyName] = s === null ? (a.type === 3 ? !1 : "") : s)
      : ((e = a.attributeName),
        (o = a.attributeNamespace),
        s === null
          ? i.removeAttribute(e)
          : ((a = a.type),
            (s = a === 3 || (a === 4 && s === !0) ? "" : "" + s),
            o ? i.setAttributeNS(o, e, s) : i.setAttribute(e, s))));
}
var ua = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
  va = Symbol.for("react.element"),
  wa = Symbol.for("react.portal"),
  ya = Symbol.for("react.fragment"),
  za = Symbol.for("react.strict_mode"),
  Aa = Symbol.for("react.profiler"),
  Ba = Symbol.for("react.provider"),
  Ca = Symbol.for("react.context"),
  Da = Symbol.for("react.forward_ref"),
  Ea = Symbol.for("react.suspense"),
  Fa = Symbol.for("react.suspense_list"),
  Ga = Symbol.for("react.memo"),
  Ha = Symbol.for("react.lazy"),
  Ia = Symbol.for("react.offscreen"),
  Ja = Symbol.iterator;
function Ka(i) {
  return i === null || typeof i != "object"
    ? null
    : ((i = (Ja && i[Ja]) || i["@@iterator"]),
      typeof i == "function" ? i : null);
}
var A = Object.assign,
  La;
function Ma(i) {
  if (La === void 0)
    try {
      throw Error();
    } catch (s) {
      var e = s.stack.trim().match(/\n( *(at )?)/);
      La = (e && e[1]) || "";
    }
  return (
    `
` +
    La +
    i
  );
}
var Na = !1;
function Oa(i, e) {
  if (!i || Na) return "";
  Na = !0;
  var s = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (e)
      if (
        ((e = function () {
          throw Error();
        }),
        Object.defineProperty(e.prototype, "props", {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect == "object" && Reflect.construct)
      ) {
        try {
          Reflect.construct(e, []);
        } catch (b) {
          var o = b;
        }
        Reflect.construct(i, [], e);
      } else {
        try {
          e.call();
        } catch (b) {
          o = b;
        }
        i.call(e.prototype);
      }
    else {
      try {
        throw Error();
      } catch (b) {
        o = b;
      }
      i();
    }
  } catch (b) {
    if (b && o && typeof b.stack == "string") {
      for (
        var a = b.stack.split(`
`),
          c = o.stack.split(`
`),
          d = a.length - 1,
          h = c.length - 1;
        1 <= d && 0 <= h && a[d] !== c[h];

      )
        h--;
      for (; 1 <= d && 0 <= h; d--, h--)
        if (a[d] !== c[h]) {
          if (d !== 1 || h !== 1)
            do
              if ((d--, h--, 0 > h || a[d] !== c[h])) {
                var g =
                  `
` + a[d].replace(" at new ", " at ");
                return (
                  i.displayName &&
                    g.includes("<anonymous>") &&
                    (g = g.replace("<anonymous>", i.displayName)),
                  g
                );
              }
            while (1 <= d && 0 <= h);
          break;
        }
    }
  } finally {
    (Na = !1), (Error.prepareStackTrace = s);
  }
  return (i = i ? i.displayName || i.name : "") ? Ma(i) : "";
}
function Pa(i) {
  switch (i.tag) {
    case 5:
      return Ma(i.type);
    case 16:
      return Ma("Lazy");
    case 13:
      return Ma("Suspense");
    case 19:
      return Ma("SuspenseList");
    case 0:
    case 2:
    case 15:
      return (i = Oa(i.type, !1)), i;
    case 11:
      return (i = Oa(i.type.render, !1)), i;
    case 1:
      return (i = Oa(i.type, !0)), i;
    default:
      return "";
  }
}
function Qa(i) {
  if (i == null) return null;
  if (typeof i == "function") return i.displayName || i.name || null;
  if (typeof i == "string") return i;
  switch (i) {
    case ya:
      return "Fragment";
    case wa:
      return "Portal";
    case Aa:
      return "Profiler";
    case za:
      return "StrictMode";
    case Ea:
      return "Suspense";
    case Fa:
      return "SuspenseList";
  }
  if (typeof i == "object")
    switch (i.$$typeof) {
      case Ca:
        return (i.displayName || "Context") + ".Consumer";
      case Ba:
        return (i._context.displayName || "Context") + ".Provider";
      case Da:
        var e = i.render;
        return (
          (i = i.displayName),
          i ||
            ((i = e.displayName || e.name || ""),
            (i = i !== "" ? "ForwardRef(" + i + ")" : "ForwardRef")),
          i
        );
      case Ga:
        return (
          (e = i.displayName || null), e !== null ? e : Qa(i.type) || "Memo"
        );
      case Ha:
        (e = i._payload), (i = i._init);
        try {
          return Qa(i(e));
        } catch {}
    }
  return null;
}
function Ra(i) {
  var e = i.type;
  switch (i.tag) {
    case 24:
      return "Cache";
    case 9:
      return (e.displayName || "Context") + ".Consumer";
    case 10:
      return (e._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return (
        (i = e.render),
        (i = i.displayName || i.name || ""),
        e.displayName || (i !== "" ? "ForwardRef(" + i + ")" : "ForwardRef")
      );
    case 7:
      return "Fragment";
    case 5:
      return e;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return Qa(e);
    case 8:
      return e === za ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof e == "function") return e.displayName || e.name || null;
      if (typeof e == "string") return e;
  }
  return null;
}
function Sa(i) {
  switch (typeof i) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return i;
    case "object":
      return i;
    default:
      return "";
  }
}
function Ta(i) {
  var e = i.type;
  return (
    (i = i.nodeName) &&
    i.toLowerCase() === "input" &&
    (e === "checkbox" || e === "radio")
  );
}
function Ua(i) {
  var e = Ta(i) ? "checked" : "value",
    s = Object.getOwnPropertyDescriptor(i.constructor.prototype, e),
    o = "" + i[e];
  if (
    !i.hasOwnProperty(e) &&
    typeof s < "u" &&
    typeof s.get == "function" &&
    typeof s.set == "function"
  ) {
    var a = s.get,
      c = s.set;
    return (
      Object.defineProperty(i, e, {
        configurable: !0,
        get: function () {
          return a.call(this);
        },
        set: function (d) {
          (o = "" + d), c.call(this, d);
        },
      }),
      Object.defineProperty(i, e, { enumerable: s.enumerable }),
      {
        getValue: function () {
          return o;
        },
        setValue: function (d) {
          o = "" + d;
        },
        stopTracking: function () {
          (i._valueTracker = null), delete i[e];
        },
      }
    );
  }
}
function Va(i) {
  i._valueTracker || (i._valueTracker = Ua(i));
}
function Wa(i) {
  if (!i) return !1;
  var e = i._valueTracker;
  if (!e) return !0;
  var s = e.getValue(),
    o = "";
  return (
    i && (o = Ta(i) ? (i.checked ? "true" : "false") : i.value),
    (i = o),
    i !== s ? (e.setValue(i), !0) : !1
  );
}
function Xa(i) {
  if (((i = i || (typeof document < "u" ? document : void 0)), typeof i > "u"))
    return null;
  try {
    return i.activeElement || i.body;
  } catch {
    return i.body;
  }
}
function Ya(i, e) {
  var s = e.checked;
  return A({}, e, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: s ?? i._wrapperState.initialChecked,
  });
}
function Za(i, e) {
  var s = e.defaultValue == null ? "" : e.defaultValue,
    o = e.checked != null ? e.checked : e.defaultChecked;
  (s = Sa(e.value != null ? e.value : s)),
    (i._wrapperState = {
      initialChecked: o,
      initialValue: s,
      controlled:
        e.type === "checkbox" || e.type === "radio"
          ? e.checked != null
          : e.value != null,
    });
}
function ab(i, e) {
  (e = e.checked), e != null && ta(i, "checked", e, !1);
}
function bb(i, e) {
  ab(i, e);
  var s = Sa(e.value),
    o = e.type;
  if (s != null)
    o === "number"
      ? ((s === 0 && i.value === "") || i.value != s) && (i.value = "" + s)
      : i.value !== "" + s && (i.value = "" + s);
  else if (o === "submit" || o === "reset") {
    i.removeAttribute("value");
    return;
  }
  e.hasOwnProperty("value")
    ? cb(i, e.type, s)
    : e.hasOwnProperty("defaultValue") && cb(i, e.type, Sa(e.defaultValue)),
    e.checked == null &&
      e.defaultChecked != null &&
      (i.defaultChecked = !!e.defaultChecked);
}
function db(i, e, s) {
  if (e.hasOwnProperty("value") || e.hasOwnProperty("defaultValue")) {
    var o = e.type;
    if (
      !(
        (o !== "submit" && o !== "reset") ||
        (e.value !== void 0 && e.value !== null)
      )
    )
      return;
    (e = "" + i._wrapperState.initialValue),
      s || e === i.value || (i.value = e),
      (i.defaultValue = e);
  }
  (s = i.name),
    s !== "" && (i.name = ""),
    (i.defaultChecked = !!i._wrapperState.initialChecked),
    s !== "" && (i.name = s);
}
function cb(i, e, s) {
  (e !== "number" || Xa(i.ownerDocument) !== i) &&
    (s == null
      ? (i.defaultValue = "" + i._wrapperState.initialValue)
      : i.defaultValue !== "" + s && (i.defaultValue = "" + s));
}
var eb = Array.isArray;
function fb(i, e, s, o) {
  if (((i = i.options), e)) {
    e = {};
    for (var a = 0; a < s.length; a++) e["$" + s[a]] = !0;
    for (s = 0; s < i.length; s++)
      (a = e.hasOwnProperty("$" + i[s].value)),
        i[s].selected !== a && (i[s].selected = a),
        a && o && (i[s].defaultSelected = !0);
  } else {
    for (s = "" + Sa(s), e = null, a = 0; a < i.length; a++) {
      if (i[a].value === s) {
        (i[a].selected = !0), o && (i[a].defaultSelected = !0);
        return;
      }
      e !== null || i[a].disabled || (e = i[a]);
    }
    e !== null && (e.selected = !0);
  }
}
function gb(i, e) {
  if (e.dangerouslySetInnerHTML != null) throw Error(p(91));
  return A({}, e, {
    value: void 0,
    defaultValue: void 0,
    children: "" + i._wrapperState.initialValue,
  });
}
function hb(i, e) {
  var s = e.value;
  if (s == null) {
    if (((s = e.children), (e = e.defaultValue), s != null)) {
      if (e != null) throw Error(p(92));
      if (eb(s)) {
        if (1 < s.length) throw Error(p(93));
        s = s[0];
      }
      e = s;
    }
    e == null && (e = ""), (s = e);
  }
  i._wrapperState = { initialValue: Sa(s) };
}
function ib(i, e) {
  var s = Sa(e.value),
    o = Sa(e.defaultValue);
  s != null &&
    ((s = "" + s),
    s !== i.value && (i.value = s),
    e.defaultValue == null && i.defaultValue !== s && (i.defaultValue = s)),
    o != null && (i.defaultValue = "" + o);
}
function jb(i) {
  var e = i.textContent;
  e === i._wrapperState.initialValue && e !== "" && e !== null && (i.value = e);
}
function kb(i) {
  switch (i) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function lb(i, e) {
  return i == null || i === "http://www.w3.org/1999/xhtml"
    ? kb(e)
    : i === "http://www.w3.org/2000/svg" && e === "foreignObject"
    ? "http://www.w3.org/1999/xhtml"
    : i;
}
var mb,
  nb = (function (i) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
      ? function (e, s, o, a) {
          MSApp.execUnsafeLocalFunction(function () {
            return i(e, s, o, a);
          });
        }
      : i;
  })(function (i, e) {
    if (i.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in i)
      i.innerHTML = e;
    else {
      for (
        mb = mb || document.createElement("div"),
          mb.innerHTML = "<svg>" + e.valueOf().toString() + "</svg>",
          e = mb.firstChild;
        i.firstChild;

      )
        i.removeChild(i.firstChild);
      for (; e.firstChild; ) i.appendChild(e.firstChild);
    }
  });
function ob(i, e) {
  if (e) {
    var s = i.firstChild;
    if (s && s === i.lastChild && s.nodeType === 3) {
      s.nodeValue = e;
      return;
    }
  }
  i.textContent = e;
}
var pb = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0,
  },
  qb = ["Webkit", "ms", "Moz", "O"];
Object.keys(pb).forEach(function (i) {
  qb.forEach(function (e) {
    (e = e + i.charAt(0).toUpperCase() + i.substring(1)), (pb[e] = pb[i]);
  });
});
function rb(i, e, s) {
  return e == null || typeof e == "boolean" || e === ""
    ? ""
    : s || typeof e != "number" || e === 0 || (pb.hasOwnProperty(i) && pb[i])
    ? ("" + e).trim()
    : e + "px";
}
function sb(i, e) {
  i = i.style;
  for (var s in e)
    if (e.hasOwnProperty(s)) {
      var o = s.indexOf("--") === 0,
        a = rb(s, e[s], o);
      s === "float" && (s = "cssFloat"), o ? i.setProperty(s, a) : (i[s] = a);
    }
}
var tb = A(
  { menuitem: !0 },
  {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0,
  }
);
function ub(i, e) {
  if (e) {
    if (tb[i] && (e.children != null || e.dangerouslySetInnerHTML != null))
      throw Error(p(137, i));
    if (e.dangerouslySetInnerHTML != null) {
      if (e.children != null) throw Error(p(60));
      if (
        typeof e.dangerouslySetInnerHTML != "object" ||
        !("__html" in e.dangerouslySetInnerHTML)
      )
        throw Error(p(61));
    }
    if (e.style != null && typeof e.style != "object") throw Error(p(62));
  }
}
function vb(i, e) {
  if (i.indexOf("-") === -1) return typeof e.is == "string";
  switch (i) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var wb = null;
function xb(i) {
  return (
    (i = i.target || i.srcElement || window),
    i.correspondingUseElement && (i = i.correspondingUseElement),
    i.nodeType === 3 ? i.parentNode : i
  );
}
var yb = null,
  zb = null,
  Ab = null;
function Bb(i) {
  if ((i = Cb(i))) {
    if (typeof yb != "function") throw Error(p(280));
    var e = i.stateNode;
    e && ((e = Db(e)), yb(i.stateNode, i.type, e));
  }
}
function Eb(i) {
  zb ? (Ab ? Ab.push(i) : (Ab = [i])) : (zb = i);
}
function Fb() {
  if (zb) {
    var i = zb,
      e = Ab;
    if (((Ab = zb = null), Bb(i), e)) for (i = 0; i < e.length; i++) Bb(e[i]);
  }
}
function Gb(i, e) {
  return i(e);
}
function Hb() {}
var Ib = !1;
function Jb(i, e, s) {
  if (Ib) return i(e, s);
  Ib = !0;
  try {
    return Gb(i, e, s);
  } finally {
    (Ib = !1), (zb !== null || Ab !== null) && (Hb(), Fb());
  }
}
function Kb(i, e) {
  var s = i.stateNode;
  if (s === null) return null;
  var o = Db(s);
  if (o === null) return null;
  s = o[e];
  e: switch (e) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      (o = !o.disabled) ||
        ((i = i.type),
        (o = !(
          i === "button" ||
          i === "input" ||
          i === "select" ||
          i === "textarea"
        ))),
        (i = !o);
      break e;
    default:
      i = !1;
  }
  if (i) return null;
  if (s && typeof s != "function") throw Error(p(231, e, typeof s));
  return s;
}
var Lb = !1;
if (ia)
  try {
    var Mb = {};
    Object.defineProperty(Mb, "passive", {
      get: function () {
        Lb = !0;
      },
    }),
      window.addEventListener("test", Mb, Mb),
      window.removeEventListener("test", Mb, Mb);
  } catch {
    Lb = !1;
  }
function Nb(i, e, s, o, a, c, d, h, g) {
  var b = Array.prototype.slice.call(arguments, 3);
  try {
    e.apply(s, b);
  } catch (j) {
    this.onError(j);
  }
}
var Ob = !1,
  Pb = null,
  Qb = !1,
  Rb = null,
  Sb = {
    onError: function (i) {
      (Ob = !0), (Pb = i);
    },
  };
function Tb(i, e, s, o, a, c, d, h, g) {
  (Ob = !1), (Pb = null), Nb.apply(Sb, arguments);
}
function Ub(i, e, s, o, a, c, d, h, g) {
  if ((Tb.apply(this, arguments), Ob)) {
    if (Ob) {
      var b = Pb;
      (Ob = !1), (Pb = null);
    } else throw Error(p(198));
    Qb || ((Qb = !0), (Rb = b));
  }
}
function Vb(i) {
  var e = i,
    s = i;
  if (i.alternate) for (; e.return; ) e = e.return;
  else {
    i = e;
    do (e = i), e.flags & 4098 && (s = e.return), (i = e.return);
    while (i);
  }
  return e.tag === 3 ? s : null;
}
function Wb(i) {
  if (i.tag === 13) {
    var e = i.memoizedState;
    if (
      (e === null && ((i = i.alternate), i !== null && (e = i.memoizedState)),
      e !== null)
    )
      return e.dehydrated;
  }
  return null;
}
function Xb(i) {
  if (Vb(i) !== i) throw Error(p(188));
}
function Yb(i) {
  var e = i.alternate;
  if (!e) {
    if (((e = Vb(i)), e === null)) throw Error(p(188));
    return e !== i ? null : i;
  }
  for (var s = i, o = e; ; ) {
    var a = s.return;
    if (a === null) break;
    var c = a.alternate;
    if (c === null) {
      if (((o = a.return), o !== null)) {
        s = o;
        continue;
      }
      break;
    }
    if (a.child === c.child) {
      for (c = a.child; c; ) {
        if (c === s) return Xb(a), i;
        if (c === o) return Xb(a), e;
        c = c.sibling;
      }
      throw Error(p(188));
    }
    if (s.return !== o.return) (s = a), (o = c);
    else {
      for (var d = !1, h = a.child; h; ) {
        if (h === s) {
          (d = !0), (s = a), (o = c);
          break;
        }
        if (h === o) {
          (d = !0), (o = a), (s = c);
          break;
        }
        h = h.sibling;
      }
      if (!d) {
        for (h = c.child; h; ) {
          if (h === s) {
            (d = !0), (s = c), (o = a);
            break;
          }
          if (h === o) {
            (d = !0), (o = c), (s = a);
            break;
          }
          h = h.sibling;
        }
        if (!d) throw Error(p(189));
      }
    }
    if (s.alternate !== o) throw Error(p(190));
  }
  if (s.tag !== 3) throw Error(p(188));
  return s.stateNode.current === s ? i : e;
}
function Zb(i) {
  return (i = Yb(i)), i !== null ? $b(i) : null;
}
function $b(i) {
  if (i.tag === 5 || i.tag === 6) return i;
  for (i = i.child; i !== null; ) {
    var e = $b(i);
    if (e !== null) return e;
    i = i.sibling;
  }
  return null;
}
var ac = ca.unstable_scheduleCallback,
  bc = ca.unstable_cancelCallback,
  cc = ca.unstable_shouldYield,
  dc = ca.unstable_requestPaint,
  B = ca.unstable_now,
  ec = ca.unstable_getCurrentPriorityLevel,
  fc = ca.unstable_ImmediatePriority,
  gc = ca.unstable_UserBlockingPriority,
  hc = ca.unstable_NormalPriority,
  ic = ca.unstable_LowPriority,
  jc = ca.unstable_IdlePriority,
  kc = null,
  lc = null;
function mc(i) {
  if (lc && typeof lc.onCommitFiberRoot == "function")
    try {
      lc.onCommitFiberRoot(kc, i, void 0, (i.current.flags & 128) === 128);
    } catch {}
}
var oc = Math.clz32 ? Math.clz32 : nc,
  pc = Math.log,
  qc = Math.LN2;
function nc(i) {
  return (i >>>= 0), i === 0 ? 32 : (31 - ((pc(i) / qc) | 0)) | 0;
}
var rc = 64,
  sc = 4194304;
function tc(i) {
  switch (i & -i) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return i & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return i & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return i;
  }
}
function uc(i, e) {
  var s = i.pendingLanes;
  if (s === 0) return 0;
  var o = 0,
    a = i.suspendedLanes,
    c = i.pingedLanes,
    d = s & 268435455;
  if (d !== 0) {
    var h = d & ~a;
    h !== 0 ? (o = tc(h)) : ((c &= d), c !== 0 && (o = tc(c)));
  } else (d = s & ~a), d !== 0 ? (o = tc(d)) : c !== 0 && (o = tc(c));
  if (o === 0) return 0;
  if (
    e !== 0 &&
    e !== o &&
    !(e & a) &&
    ((a = o & -o), (c = e & -e), a >= c || (a === 16 && (c & 4194240) !== 0))
  )
    return e;
  if ((o & 4 && (o |= s & 16), (e = i.entangledLanes), e !== 0))
    for (i = i.entanglements, e &= o; 0 < e; )
      (s = 31 - oc(e)), (a = 1 << s), (o |= i[s]), (e &= ~a);
  return o;
}
function vc(i, e) {
  switch (i) {
    case 1:
    case 2:
    case 4:
      return e + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function wc(i, e) {
  for (
    var s = i.suspendedLanes,
      o = i.pingedLanes,
      a = i.expirationTimes,
      c = i.pendingLanes;
    0 < c;

  ) {
    var d = 31 - oc(c),
      h = 1 << d,
      g = a[d];
    g === -1
      ? (!(h & s) || h & o) && (a[d] = vc(h, e))
      : g <= e && (i.expiredLanes |= h),
      (c &= ~h);
  }
}
function xc(i) {
  return (
    (i = i.pendingLanes & -1073741825),
    i !== 0 ? i : i & 1073741824 ? 1073741824 : 0
  );
}
function yc() {
  var i = rc;
  return (rc <<= 1), !(rc & 4194240) && (rc = 64), i;
}
function zc(i) {
  for (var e = [], s = 0; 31 > s; s++) e.push(i);
  return e;
}
function Ac(i, e, s) {
  (i.pendingLanes |= e),
    e !== 536870912 && ((i.suspendedLanes = 0), (i.pingedLanes = 0)),
    (i = i.eventTimes),
    (e = 31 - oc(e)),
    (i[e] = s);
}
function Bc(i, e) {
  var s = i.pendingLanes & ~e;
  (i.pendingLanes = e),
    (i.suspendedLanes = 0),
    (i.pingedLanes = 0),
    (i.expiredLanes &= e),
    (i.mutableReadLanes &= e),
    (i.entangledLanes &= e),
    (e = i.entanglements);
  var o = i.eventTimes;
  for (i = i.expirationTimes; 0 < s; ) {
    var a = 31 - oc(s),
      c = 1 << a;
    (e[a] = 0), (o[a] = -1), (i[a] = -1), (s &= ~c);
  }
}
function Cc(i, e) {
  var s = (i.entangledLanes |= e);
  for (i = i.entanglements; s; ) {
    var o = 31 - oc(s),
      a = 1 << o;
    (a & e) | (i[o] & e) && (i[o] |= e), (s &= ~a);
  }
}
var C = 0;
function Dc(i) {
  return (i &= -i), 1 < i ? (4 < i ? (i & 268435455 ? 16 : 536870912) : 4) : 1;
}
var Ec,
  Fc,
  Gc,
  Hc,
  Ic,
  Jc = !1,
  Kc = [],
  Lc = null,
  Mc = null,
  Nc = null,
  Oc = new Map(),
  Pc = new Map(),
  Qc = [],
  Rc =
    "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
      " "
    );
function Sc(i, e) {
  switch (i) {
    case "focusin":
    case "focusout":
      Lc = null;
      break;
    case "dragenter":
    case "dragleave":
      Mc = null;
      break;
    case "mouseover":
    case "mouseout":
      Nc = null;
      break;
    case "pointerover":
    case "pointerout":
      Oc.delete(e.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Pc.delete(e.pointerId);
  }
}
function Tc(i, e, s, o, a, c) {
  return i === null || i.nativeEvent !== c
    ? ((i = {
        blockedOn: e,
        domEventName: s,
        eventSystemFlags: o,
        nativeEvent: c,
        targetContainers: [a],
      }),
      e !== null && ((e = Cb(e)), e !== null && Fc(e)),
      i)
    : ((i.eventSystemFlags |= o),
      (e = i.targetContainers),
      a !== null && e.indexOf(a) === -1 && e.push(a),
      i);
}
function Uc(i, e, s, o, a) {
  switch (e) {
    case "focusin":
      return (Lc = Tc(Lc, i, e, s, o, a)), !0;
    case "dragenter":
      return (Mc = Tc(Mc, i, e, s, o, a)), !0;
    case "mouseover":
      return (Nc = Tc(Nc, i, e, s, o, a)), !0;
    case "pointerover":
      var c = a.pointerId;
      return Oc.set(c, Tc(Oc.get(c) || null, i, e, s, o, a)), !0;
    case "gotpointercapture":
      return (
        (c = a.pointerId), Pc.set(c, Tc(Pc.get(c) || null, i, e, s, o, a)), !0
      );
  }
  return !1;
}
function Vc(i) {
  var e = Wc(i.target);
  if (e !== null) {
    var s = Vb(e);
    if (s !== null) {
      if (((e = s.tag), e === 13)) {
        if (((e = Wb(s)), e !== null)) {
          (i.blockedOn = e),
            Ic(i.priority, function () {
              Gc(s);
            });
          return;
        }
      } else if (e === 3 && s.stateNode.current.memoizedState.isDehydrated) {
        i.blockedOn = s.tag === 3 ? s.stateNode.containerInfo : null;
        return;
      }
    }
  }
  i.blockedOn = null;
}
function Xc(i) {
  if (i.blockedOn !== null) return !1;
  for (var e = i.targetContainers; 0 < e.length; ) {
    var s = Yc(i.domEventName, i.eventSystemFlags, e[0], i.nativeEvent);
    if (s === null) {
      s = i.nativeEvent;
      var o = new s.constructor(s.type, s);
      (wb = o), s.target.dispatchEvent(o), (wb = null);
    } else return (e = Cb(s)), e !== null && Fc(e), (i.blockedOn = s), !1;
    e.shift();
  }
  return !0;
}
function Zc(i, e, s) {
  Xc(i) && s.delete(e);
}
function $c() {
  (Jc = !1),
    Lc !== null && Xc(Lc) && (Lc = null),
    Mc !== null && Xc(Mc) && (Mc = null),
    Nc !== null && Xc(Nc) && (Nc = null),
    Oc.forEach(Zc),
    Pc.forEach(Zc);
}
function ad(i, e) {
  i.blockedOn === e &&
    ((i.blockedOn = null),
    Jc ||
      ((Jc = !0),
      ca.unstable_scheduleCallback(ca.unstable_NormalPriority, $c)));
}
function bd(i) {
  function e(a) {
    return ad(a, i);
  }
  if (0 < Kc.length) {
    ad(Kc[0], i);
    for (var s = 1; s < Kc.length; s++) {
      var o = Kc[s];
      o.blockedOn === i && (o.blockedOn = null);
    }
  }
  for (
    Lc !== null && ad(Lc, i),
      Mc !== null && ad(Mc, i),
      Nc !== null && ad(Nc, i),
      Oc.forEach(e),
      Pc.forEach(e),
      s = 0;
    s < Qc.length;
    s++
  )
    (o = Qc[s]), o.blockedOn === i && (o.blockedOn = null);
  for (; 0 < Qc.length && ((s = Qc[0]), s.blockedOn === null); )
    Vc(s), s.blockedOn === null && Qc.shift();
}
var cd = ua.ReactCurrentBatchConfig,
  dd = !0;
function ed(i, e, s, o) {
  var a = C,
    c = cd.transition;
  cd.transition = null;
  try {
    (C = 1), fd(i, e, s, o);
  } finally {
    (C = a), (cd.transition = c);
  }
}
function gd(i, e, s, o) {
  var a = C,
    c = cd.transition;
  cd.transition = null;
  try {
    (C = 4), fd(i, e, s, o);
  } finally {
    (C = a), (cd.transition = c);
  }
}
function fd(i, e, s, o) {
  if (dd) {
    var a = Yc(i, e, s, o);
    if (a === null) hd(i, e, o, id, s), Sc(i, o);
    else if (Uc(a, i, e, s, o)) o.stopPropagation();
    else if ((Sc(i, o), e & 4 && -1 < Rc.indexOf(i))) {
      for (; a !== null; ) {
        var c = Cb(a);
        if (
          (c !== null && Ec(c),
          (c = Yc(i, e, s, o)),
          c === null && hd(i, e, o, id, s),
          c === a)
        )
          break;
        a = c;
      }
      a !== null && o.stopPropagation();
    } else hd(i, e, o, null, s);
  }
}
var id = null;
function Yc(i, e, s, o) {
  if (((id = null), (i = xb(o)), (i = Wc(i)), i !== null))
    if (((e = Vb(i)), e === null)) i = null;
    else if (((s = e.tag), s === 13)) {
      if (((i = Wb(e)), i !== null)) return i;
      i = null;
    } else if (s === 3) {
      if (e.stateNode.current.memoizedState.isDehydrated)
        return e.tag === 3 ? e.stateNode.containerInfo : null;
      i = null;
    } else e !== i && (i = null);
  return (id = i), null;
}
function jd(i) {
  switch (i) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (ec()) {
        case fc:
          return 1;
        case gc:
          return 4;
        case hc:
        case ic:
          return 16;
        case jc:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var kd = null,
  ld = null,
  md = null;
function nd() {
  if (md) return md;
  var i,
    e = ld,
    s = e.length,
    o,
    a = "value" in kd ? kd.value : kd.textContent,
    c = a.length;
  for (i = 0; i < s && e[i] === a[i]; i++);
  var d = s - i;
  for (o = 1; o <= d && e[s - o] === a[c - o]; o++);
  return (md = a.slice(i, 1 < o ? 1 - o : void 0));
}
function od(i) {
  var e = i.keyCode;
  return (
    "charCode" in i
      ? ((i = i.charCode), i === 0 && e === 13 && (i = 13))
      : (i = e),
    i === 10 && (i = 13),
    32 <= i || i === 13 ? i : 0
  );
}
function pd() {
  return !0;
}
function qd() {
  return !1;
}
function rd(i) {
  function e(s, o, a, c, d) {
    (this._reactName = s),
      (this._targetInst = a),
      (this.type = o),
      (this.nativeEvent = c),
      (this.target = d),
      (this.currentTarget = null);
    for (var h in i)
      i.hasOwnProperty(h) && ((s = i[h]), (this[h] = s ? s(c) : c[h]));
    return (
      (this.isDefaultPrevented = (
        c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1
      )
        ? pd
        : qd),
      (this.isPropagationStopped = qd),
      this
    );
  }
  return (
    A(e.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var s = this.nativeEvent;
        s &&
          (s.preventDefault
            ? s.preventDefault()
            : typeof s.returnValue != "unknown" && (s.returnValue = !1),
          (this.isDefaultPrevented = pd));
      },
      stopPropagation: function () {
        var s = this.nativeEvent;
        s &&
          (s.stopPropagation
            ? s.stopPropagation()
            : typeof s.cancelBubble != "unknown" && (s.cancelBubble = !0),
          (this.isPropagationStopped = pd));
      },
      persist: function () {},
      isPersistent: pd,
    }),
    e
  );
}
var sd = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (i) {
      return i.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
  td = rd(sd),
  ud = A({}, sd, { view: 0, detail: 0 }),
  vd = rd(ud),
  wd,
  xd,
  yd,
  Ad = A({}, ud, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: zd,
    button: 0,
    buttons: 0,
    relatedTarget: function (i) {
      return i.relatedTarget === void 0
        ? i.fromElement === i.srcElement
          ? i.toElement
          : i.fromElement
        : i.relatedTarget;
    },
    movementX: function (i) {
      return "movementX" in i
        ? i.movementX
        : (i !== yd &&
            (yd && i.type === "mousemove"
              ? ((wd = i.screenX - yd.screenX), (xd = i.screenY - yd.screenY))
              : (xd = wd = 0),
            (yd = i)),
          wd);
    },
    movementY: function (i) {
      return "movementY" in i ? i.movementY : xd;
    },
  }),
  Bd = rd(Ad),
  Cd = A({}, Ad, { dataTransfer: 0 }),
  Dd = rd(Cd),
  Ed = A({}, ud, { relatedTarget: 0 }),
  Fd = rd(Ed),
  Gd = A({}, sd, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
  Hd = rd(Gd),
  Id = A({}, sd, {
    clipboardData: function (i) {
      return "clipboardData" in i ? i.clipboardData : window.clipboardData;
    },
  }),
  Jd = rd(Id),
  Kd = A({}, sd, { data: 0 }),
  Ld = rd(Kd),
  Md = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified",
  },
  Nd = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta",
  },
  Od = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey",
  };
function Pd(i) {
  var e = this.nativeEvent;
  return e.getModifierState ? e.getModifierState(i) : (i = Od[i]) ? !!e[i] : !1;
}
function zd() {
  return Pd;
}
var Qd = A({}, ud, {
    key: function (i) {
      if (i.key) {
        var e = Md[i.key] || i.key;
        if (e !== "Unidentified") return e;
      }
      return i.type === "keypress"
        ? ((i = od(i)), i === 13 ? "Enter" : String.fromCharCode(i))
        : i.type === "keydown" || i.type === "keyup"
        ? Nd[i.keyCode] || "Unidentified"
        : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: zd,
    charCode: function (i) {
      return i.type === "keypress" ? od(i) : 0;
    },
    keyCode: function (i) {
      return i.type === "keydown" || i.type === "keyup" ? i.keyCode : 0;
    },
    which: function (i) {
      return i.type === "keypress"
        ? od(i)
        : i.type === "keydown" || i.type === "keyup"
        ? i.keyCode
        : 0;
    },
  }),
  Rd = rd(Qd),
  Sd = A({}, Ad, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0,
  }),
  Td = rd(Sd),
  Ud = A({}, ud, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: zd,
  }),
  Vd = rd(Ud),
  Wd = A({}, sd, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
  Xd = rd(Wd),
  Yd = A({}, Ad, {
    deltaX: function (i) {
      return "deltaX" in i ? i.deltaX : "wheelDeltaX" in i ? -i.wheelDeltaX : 0;
    },
    deltaY: function (i) {
      return "deltaY" in i
        ? i.deltaY
        : "wheelDeltaY" in i
        ? -i.wheelDeltaY
        : "wheelDelta" in i
        ? -i.wheelDelta
        : 0;
    },
    deltaZ: 0,
    deltaMode: 0,
  }),
  Zd = rd(Yd),
  $d = [9, 13, 27, 32],
  ae = ia && "CompositionEvent" in window,
  be = null;
ia && "documentMode" in document && (be = document.documentMode);
var ce = ia && "TextEvent" in window && !be,
  de = ia && (!ae || (be && 8 < be && 11 >= be)),
  ee = " ",
  fe = !1;
function ge(i, e) {
  switch (i) {
    case "keyup":
      return $d.indexOf(e.keyCode) !== -1;
    case "keydown":
      return e.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function he(i) {
  return (i = i.detail), typeof i == "object" && "data" in i ? i.data : null;
}
var ie = !1;
function je(i, e) {
  switch (i) {
    case "compositionend":
      return he(e);
    case "keypress":
      return e.which !== 32 ? null : ((fe = !0), ee);
    case "textInput":
      return (i = e.data), i === ee && fe ? null : i;
    default:
      return null;
  }
}
function ke(i, e) {
  if (ie)
    return i === "compositionend" || (!ae && ge(i, e))
      ? ((i = nd()), (md = ld = kd = null), (ie = !1), i)
      : null;
  switch (i) {
    case "paste":
      return null;
    case "keypress":
      if (!(e.ctrlKey || e.altKey || e.metaKey) || (e.ctrlKey && e.altKey)) {
        if (e.char && 1 < e.char.length) return e.char;
        if (e.which) return String.fromCharCode(e.which);
      }
      return null;
    case "compositionend":
      return de && e.locale !== "ko" ? null : e.data;
    default:
      return null;
  }
}
var le = {
  color: !0,
  date: !0,
  datetime: !0,
  "datetime-local": !0,
  email: !0,
  month: !0,
  number: !0,
  password: !0,
  range: !0,
  search: !0,
  tel: !0,
  text: !0,
  time: !0,
  url: !0,
  week: !0,
};
function me(i) {
  var e = i && i.nodeName && i.nodeName.toLowerCase();
  return e === "input" ? !!le[i.type] : e === "textarea";
}
function ne(i, e, s, o) {
  Eb(o),
    (e = oe(e, "onChange")),
    0 < e.length &&
      ((s = new td("onChange", "change", null, s, o)),
      i.push({ event: s, listeners: e }));
}
var pe = null,
  qe = null;
function re(i) {
  se(i, 0);
}
function te(i) {
  var e = ue(i);
  if (Wa(e)) return i;
}
function ve(i, e) {
  if (i === "change") return e;
}
var we = !1;
if (ia) {
  var xe;
  if (ia) {
    var ye = "oninput" in document;
    if (!ye) {
      var ze = document.createElement("div");
      ze.setAttribute("oninput", "return;"),
        (ye = typeof ze.oninput == "function");
    }
    xe = ye;
  } else xe = !1;
  we = xe && (!document.documentMode || 9 < document.documentMode);
}
function Ae() {
  pe && (pe.detachEvent("onpropertychange", Be), (qe = pe = null));
}
function Be(i) {
  if (i.propertyName === "value" && te(qe)) {
    var e = [];
    ne(e, qe, i, xb(i)), Jb(re, e);
  }
}
function Ce(i, e, s) {
  i === "focusin"
    ? (Ae(), (pe = e), (qe = s), pe.attachEvent("onpropertychange", Be))
    : i === "focusout" && Ae();
}
function De(i) {
  if (i === "selectionchange" || i === "keyup" || i === "keydown")
    return te(qe);
}
function Ee(i, e) {
  if (i === "click") return te(e);
}
function Fe(i, e) {
  if (i === "input" || i === "change") return te(e);
}
function Ge(i, e) {
  return (i === e && (i !== 0 || 1 / i === 1 / e)) || (i !== i && e !== e);
}
var He = typeof Object.is == "function" ? Object.is : Ge;
function Ie(i, e) {
  if (He(i, e)) return !0;
  if (typeof i != "object" || i === null || typeof e != "object" || e === null)
    return !1;
  var s = Object.keys(i),
    o = Object.keys(e);
  if (s.length !== o.length) return !1;
  for (o = 0; o < s.length; o++) {
    var a = s[o];
    if (!ja.call(e, a) || !He(i[a], e[a])) return !1;
  }
  return !0;
}
function Je(i) {
  for (; i && i.firstChild; ) i = i.firstChild;
  return i;
}
function Ke(i, e) {
  var s = Je(i);
  i = 0;
  for (var o; s; ) {
    if (s.nodeType === 3) {
      if (((o = i + s.textContent.length), i <= e && o >= e))
        return { node: s, offset: e - i };
      i = o;
    }
    e: {
      for (; s; ) {
        if (s.nextSibling) {
          s = s.nextSibling;
          break e;
        }
        s = s.parentNode;
      }
      s = void 0;
    }
    s = Je(s);
  }
}
function Le(i, e) {
  return i && e
    ? i === e
      ? !0
      : i && i.nodeType === 3
      ? !1
      : e && e.nodeType === 3
      ? Le(i, e.parentNode)
      : "contains" in i
      ? i.contains(e)
      : i.compareDocumentPosition
      ? !!(i.compareDocumentPosition(e) & 16)
      : !1
    : !1;
}
function Me() {
  for (var i = window, e = Xa(); e instanceof i.HTMLIFrameElement; ) {
    try {
      var s = typeof e.contentWindow.location.href == "string";
    } catch {
      s = !1;
    }
    if (s) i = e.contentWindow;
    else break;
    e = Xa(i.document);
  }
  return e;
}
function Ne(i) {
  var e = i && i.nodeName && i.nodeName.toLowerCase();
  return (
    e &&
    ((e === "input" &&
      (i.type === "text" ||
        i.type === "search" ||
        i.type === "tel" ||
        i.type === "url" ||
        i.type === "password")) ||
      e === "textarea" ||
      i.contentEditable === "true")
  );
}
function Oe(i) {
  var e = Me(),
    s = i.focusedElem,
    o = i.selectionRange;
  if (
    e !== s &&
    s &&
    s.ownerDocument &&
    Le(s.ownerDocument.documentElement, s)
  ) {
    if (o !== null && Ne(s)) {
      if (
        ((e = o.start),
        (i = o.end),
        i === void 0 && (i = e),
        "selectionStart" in s)
      )
        (s.selectionStart = e), (s.selectionEnd = Math.min(i, s.value.length));
      else if (
        ((i = ((e = s.ownerDocument || document) && e.defaultView) || window),
        i.getSelection)
      ) {
        i = i.getSelection();
        var a = s.textContent.length,
          c = Math.min(o.start, a);
        (o = o.end === void 0 ? c : Math.min(o.end, a)),
          !i.extend && c > o && ((a = o), (o = c), (c = a)),
          (a = Ke(s, c));
        var d = Ke(s, o);
        a &&
          d &&
          (i.rangeCount !== 1 ||
            i.anchorNode !== a.node ||
            i.anchorOffset !== a.offset ||
            i.focusNode !== d.node ||
            i.focusOffset !== d.offset) &&
          ((e = e.createRange()),
          e.setStart(a.node, a.offset),
          i.removeAllRanges(),
          c > o
            ? (i.addRange(e), i.extend(d.node, d.offset))
            : (e.setEnd(d.node, d.offset), i.addRange(e)));
      }
    }
    for (e = [], i = s; (i = i.parentNode); )
      i.nodeType === 1 &&
        e.push({ element: i, left: i.scrollLeft, top: i.scrollTop });
    for (typeof s.focus == "function" && s.focus(), s = 0; s < e.length; s++)
      (i = e[s]),
        (i.element.scrollLeft = i.left),
        (i.element.scrollTop = i.top);
  }
}
var Pe = ia && "documentMode" in document && 11 >= document.documentMode,
  Qe = null,
  Re = null,
  Se = null,
  Te = !1;
function Ue(i, e, s) {
  var o = s.window === s ? s.document : s.nodeType === 9 ? s : s.ownerDocument;
  Te ||
    Qe == null ||
    Qe !== Xa(o) ||
    ((o = Qe),
    "selectionStart" in o && Ne(o)
      ? (o = { start: o.selectionStart, end: o.selectionEnd })
      : ((o = (
          (o.ownerDocument && o.ownerDocument.defaultView) ||
          window
        ).getSelection()),
        (o = {
          anchorNode: o.anchorNode,
          anchorOffset: o.anchorOffset,
          focusNode: o.focusNode,
          focusOffset: o.focusOffset,
        })),
    (Se && Ie(Se, o)) ||
      ((Se = o),
      (o = oe(Re, "onSelect")),
      0 < o.length &&
        ((e = new td("onSelect", "select", null, e, s)),
        i.push({ event: e, listeners: o }),
        (e.target = Qe))));
}
function Ve(i, e) {
  var s = {};
  return (
    (s[i.toLowerCase()] = e.toLowerCase()),
    (s["Webkit" + i] = "webkit" + e),
    (s["Moz" + i] = "moz" + e),
    s
  );
}
var We = {
    animationend: Ve("Animation", "AnimationEnd"),
    animationiteration: Ve("Animation", "AnimationIteration"),
    animationstart: Ve("Animation", "AnimationStart"),
    transitionend: Ve("Transition", "TransitionEnd"),
  },
  Xe = {},
  Ye = {};
ia &&
  ((Ye = document.createElement("div").style),
  "AnimationEvent" in window ||
    (delete We.animationend.animation,
    delete We.animationiteration.animation,
    delete We.animationstart.animation),
  "TransitionEvent" in window || delete We.transitionend.transition);
function Ze(i) {
  if (Xe[i]) return Xe[i];
  if (!We[i]) return i;
  var e = We[i],
    s;
  for (s in e) if (e.hasOwnProperty(s) && s in Ye) return (Xe[i] = e[s]);
  return i;
}
var $e = Ze("animationend"),
  af = Ze("animationiteration"),
  bf = Ze("animationstart"),
  cf = Ze("transitionend"),
  df = new Map(),
  ef =
    "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " "
    );
function ff(i, e) {
  df.set(i, e), fa(e, [i]);
}
for (var gf = 0; gf < ef.length; gf++) {
  var hf = ef[gf],
    jf = hf.toLowerCase(),
    kf = hf[0].toUpperCase() + hf.slice(1);
  ff(jf, "on" + kf);
}
ff($e, "onAnimationEnd");
ff(af, "onAnimationIteration");
ff(bf, "onAnimationStart");
ff("dblclick", "onDoubleClick");
ff("focusin", "onFocus");
ff("focusout", "onBlur");
ff(cf, "onTransitionEnd");
ha("onMouseEnter", ["mouseout", "mouseover"]);
ha("onMouseLeave", ["mouseout", "mouseover"]);
ha("onPointerEnter", ["pointerout", "pointerover"]);
ha("onPointerLeave", ["pointerout", "pointerover"]);
fa(
  "onChange",
  "change click focusin focusout input keydown keyup selectionchange".split(" ")
);
fa(
  "onSelect",
  "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
    " "
  )
);
fa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
fa(
  "onCompositionEnd",
  "compositionend focusout keydown keypress keyup mousedown".split(" ")
);
fa(
  "onCompositionStart",
  "compositionstart focusout keydown keypress keyup mousedown".split(" ")
);
fa(
  "onCompositionUpdate",
  "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
);
var lf =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ),
  mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
function nf(i, e, s) {
  var o = i.type || "unknown-event";
  (i.currentTarget = s), Ub(o, e, void 0, i), (i.currentTarget = null);
}
function se(i, e) {
  e = (e & 4) !== 0;
  for (var s = 0; s < i.length; s++) {
    var o = i[s],
      a = o.event;
    o = o.listeners;
    e: {
      var c = void 0;
      if (e)
        for (var d = o.length - 1; 0 <= d; d--) {
          var h = o[d],
            g = h.instance,
            b = h.currentTarget;
          if (((h = h.listener), g !== c && a.isPropagationStopped())) break e;
          nf(a, h, b), (c = g);
        }
      else
        for (d = 0; d < o.length; d++) {
          if (
            ((h = o[d]),
            (g = h.instance),
            (b = h.currentTarget),
            (h = h.listener),
            g !== c && a.isPropagationStopped())
          )
            break e;
          nf(a, h, b), (c = g);
        }
    }
  }
  if (Qb) throw ((i = Rb), (Qb = !1), (Rb = null), i);
}
function D(i, e) {
  var s = e[of];
  s === void 0 && (s = e[of] = new Set());
  var o = i + "__bubble";
  s.has(o) || (pf(e, i, 2, !1), s.add(o));
}
function qf(i, e, s) {
  var o = 0;
  e && (o |= 4), pf(s, i, o, e);
}
var rf = "_reactListening" + Math.random().toString(36).slice(2);
function sf(i) {
  if (!i[rf]) {
    (i[rf] = !0),
      da.forEach(function (s) {
        s !== "selectionchange" && (mf.has(s) || qf(s, !1, i), qf(s, !0, i));
      });
    var e = i.nodeType === 9 ? i : i.ownerDocument;
    e === null || e[rf] || ((e[rf] = !0), qf("selectionchange", !1, e));
  }
}
function pf(i, e, s, o) {
  switch (jd(e)) {
    case 1:
      var a = ed;
      break;
    case 4:
      a = gd;
      break;
    default:
      a = fd;
  }
  (s = a.bind(null, e, s, i)),
    (a = void 0),
    !Lb ||
      (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
      (a = !0),
    o
      ? a !== void 0
        ? i.addEventListener(e, s, { capture: !0, passive: a })
        : i.addEventListener(e, s, !0)
      : a !== void 0
      ? i.addEventListener(e, s, { passive: a })
      : i.addEventListener(e, s, !1);
}
function hd(i, e, s, o, a) {
  var c = o;
  if (!(e & 1) && !(e & 2) && o !== null)
    e: for (;;) {
      if (o === null) return;
      var d = o.tag;
      if (d === 3 || d === 4) {
        var h = o.stateNode.containerInfo;
        if (h === a || (h.nodeType === 8 && h.parentNode === a)) break;
        if (d === 4)
          for (d = o.return; d !== null; ) {
            var g = d.tag;
            if (
              (g === 3 || g === 4) &&
              ((g = d.stateNode.containerInfo),
              g === a || (g.nodeType === 8 && g.parentNode === a))
            )
              return;
            d = d.return;
          }
        for (; h !== null; ) {
          if (((d = Wc(h)), d === null)) return;
          if (((g = d.tag), g === 5 || g === 6)) {
            o = c = d;
            continue e;
          }
          h = h.parentNode;
        }
      }
      o = o.return;
    }
  Jb(function () {
    var b = c,
      j = xb(s),
      _ = [];
    e: {
      var $ = df.get(i);
      if ($ !== void 0) {
        var _e = td,
          nt = i;
        switch (i) {
          case "keypress":
            if (od(s) === 0) break e;
          case "keydown":
          case "keyup":
            _e = Rd;
            break;
          case "focusin":
            (nt = "focus"), (_e = Fd);
            break;
          case "focusout":
            (nt = "blur"), (_e = Fd);
            break;
          case "beforeblur":
          case "afterblur":
            _e = Fd;
            break;
          case "click":
            if (s.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            _e = Bd;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            _e = Dd;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            _e = Vd;
            break;
          case $e:
          case af:
          case bf:
            _e = Hd;
            break;
          case cf:
            _e = Xd;
            break;
          case "scroll":
            _e = vd;
            break;
          case "wheel":
            _e = Zd;
            break;
          case "copy":
          case "cut":
          case "paste":
            _e = Jd;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            _e = Td;
        }
        var it = (e & 4) !== 0,
          st = !it && i === "scroll",
          et = it ? ($ !== null ? $ + "Capture" : null) : $;
        it = [];
        for (var tt = b, rt; tt !== null; ) {
          rt = tt;
          var ot = rt.stateNode;
          if (
            (rt.tag === 5 &&
              ot !== null &&
              ((rt = ot),
              et !== null &&
                ((ot = Kb(tt, et)), ot != null && it.push(tf(tt, ot, rt)))),
            st)
          )
            break;
          tt = tt.return;
        }
        0 < it.length &&
          (($ = new _e($, nt, null, s, j)),
          _.push({ event: $, listeners: it }));
      }
    }
    if (!(e & 7)) {
      e: {
        if (
          (($ = i === "mouseover" || i === "pointerover"),
          (_e = i === "mouseout" || i === "pointerout"),
          $ &&
            s !== wb &&
            (nt = s.relatedTarget || s.fromElement) &&
            (Wc(nt) || nt[uf]))
        )
          break e;
        if (
          (_e || $) &&
          (($ =
            j.window === j
              ? j
              : ($ = j.ownerDocument)
              ? $.defaultView || $.parentWindow
              : window),
          _e
            ? ((nt = s.relatedTarget || s.toElement),
              (_e = b),
              (nt = nt ? Wc(nt) : null),
              nt !== null &&
                ((st = Vb(nt)), nt !== st || (nt.tag !== 5 && nt.tag !== 6)) &&
                (nt = null))
            : ((_e = null), (nt = b)),
          _e !== nt)
        ) {
          if (
            ((it = Bd),
            (ot = "onMouseLeave"),
            (et = "onMouseEnter"),
            (tt = "mouse"),
            (i === "pointerout" || i === "pointerover") &&
              ((it = Td),
              (ot = "onPointerLeave"),
              (et = "onPointerEnter"),
              (tt = "pointer")),
            (st = _e == null ? $ : ue(_e)),
            (rt = nt == null ? $ : ue(nt)),
            ($ = new it(ot, tt + "leave", _e, s, j)),
            ($.target = st),
            ($.relatedTarget = rt),
            (ot = null),
            Wc(j) === b &&
              ((it = new it(et, tt + "enter", nt, s, j)),
              (it.target = rt),
              (it.relatedTarget = st),
              (ot = it)),
            (st = ot),
            _e && nt)
          )
            t: {
              for (it = _e, et = nt, tt = 0, rt = it; rt; rt = vf(rt)) tt++;
              for (rt = 0, ot = et; ot; ot = vf(ot)) rt++;
              for (; 0 < tt - rt; ) (it = vf(it)), tt--;
              for (; 0 < rt - tt; ) (et = vf(et)), rt--;
              for (; tt--; ) {
                if (it === et || (et !== null && it === et.alternate)) break t;
                (it = vf(it)), (et = vf(et));
              }
              it = null;
            }
          else it = null;
          _e !== null && wf(_, $, _e, it, !1),
            nt !== null && st !== null && wf(_, st, nt, it, !0);
        }
      }
      e: {
        if (
          (($ = b ? ue(b) : window),
          (_e = $.nodeName && $.nodeName.toLowerCase()),
          _e === "select" || (_e === "input" && $.type === "file"))
        )
          var at = ve;
        else if (me($))
          if (we) at = Fe;
          else {
            at = De;
            var lt = Ce;
          }
        else
          (_e = $.nodeName) &&
            _e.toLowerCase() === "input" &&
            ($.type === "checkbox" || $.type === "radio") &&
            (at = Ee);
        if (at && (at = at(i, b))) {
          ne(_, at, s, j);
          break e;
        }
        lt && lt(i, $, b),
          i === "focusout" &&
            (lt = $._wrapperState) &&
            lt.controlled &&
            $.type === "number" &&
            cb($, "number", $.value);
      }
      switch (((lt = b ? ue(b) : window), i)) {
        case "focusin":
          (me(lt) || lt.contentEditable === "true") &&
            ((Qe = lt), (Re = b), (Se = null));
          break;
        case "focusout":
          Se = Re = Qe = null;
          break;
        case "mousedown":
          Te = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          (Te = !1), Ue(_, s, j);
          break;
        case "selectionchange":
          if (Pe) break;
        case "keydown":
        case "keyup":
          Ue(_, s, j);
      }
      var dt;
      if (ae)
        e: {
          switch (i) {
            case "compositionstart":
              var ut = "onCompositionStart";
              break e;
            case "compositionend":
              ut = "onCompositionEnd";
              break e;
            case "compositionupdate":
              ut = "onCompositionUpdate";
              break e;
          }
          ut = void 0;
        }
      else
        ie
          ? ge(i, s) && (ut = "onCompositionEnd")
          : i === "keydown" && s.keyCode === 229 && (ut = "onCompositionStart");
      ut &&
        (de &&
          s.locale !== "ko" &&
          (ie || ut !== "onCompositionStart"
            ? ut === "onCompositionEnd" && ie && (dt = nd())
            : ((kd = j),
              (ld = "value" in kd ? kd.value : kd.textContent),
              (ie = !0))),
        (lt = oe(b, ut)),
        0 < lt.length &&
          ((ut = new Ld(ut, i, null, s, j)),
          _.push({ event: ut, listeners: lt }),
          dt ? (ut.data = dt) : ((dt = he(s)), dt !== null && (ut.data = dt)))),
        (dt = ce ? je(i, s) : ke(i, s)) &&
          ((b = oe(b, "onBeforeInput")),
          0 < b.length &&
            ((j = new Ld("onBeforeInput", "beforeinput", null, s, j)),
            _.push({ event: j, listeners: b }),
            (j.data = dt)));
    }
    se(_, e);
  });
}
function tf(i, e, s) {
  return { instance: i, listener: e, currentTarget: s };
}
function oe(i, e) {
  for (var s = e + "Capture", o = []; i !== null; ) {
    var a = i,
      c = a.stateNode;
    a.tag === 5 &&
      c !== null &&
      ((a = c),
      (c = Kb(i, s)),
      c != null && o.unshift(tf(i, c, a)),
      (c = Kb(i, e)),
      c != null && o.push(tf(i, c, a))),
      (i = i.return);
  }
  return o;
}
function vf(i) {
  if (i === null) return null;
  do i = i.return;
  while (i && i.tag !== 5);
  return i || null;
}
function wf(i, e, s, o, a) {
  for (var c = e._reactName, d = []; s !== null && s !== o; ) {
    var h = s,
      g = h.alternate,
      b = h.stateNode;
    if (g !== null && g === o) break;
    h.tag === 5 &&
      b !== null &&
      ((h = b),
      a
        ? ((g = Kb(s, c)), g != null && d.unshift(tf(s, g, h)))
        : a || ((g = Kb(s, c)), g != null && d.push(tf(s, g, h)))),
      (s = s.return);
  }
  d.length !== 0 && i.push({ event: e, listeners: d });
}
var xf = /\r\n?/g,
  yf = /\u0000|\uFFFD/g;
function zf(i) {
  return (typeof i == "string" ? i : "" + i)
    .replace(
      xf,
      `
`
    )
    .replace(yf, "");
}
function Af(i, e, s) {
  if (((e = zf(e)), zf(i) !== e && s)) throw Error(p(425));
}
function Bf() {}
var Cf = null,
  Df = null;
function Ef(i, e) {
  return (
    i === "textarea" ||
    i === "noscript" ||
    typeof e.children == "string" ||
    typeof e.children == "number" ||
    (typeof e.dangerouslySetInnerHTML == "object" &&
      e.dangerouslySetInnerHTML !== null &&
      e.dangerouslySetInnerHTML.__html != null)
  );
}
var Ff = typeof setTimeout == "function" ? setTimeout : void 0,
  Gf = typeof clearTimeout == "function" ? clearTimeout : void 0,
  Hf = typeof Promise == "function" ? Promise : void 0,
  Jf =
    typeof queueMicrotask == "function"
      ? queueMicrotask
      : typeof Hf < "u"
      ? function (i) {
          return Hf.resolve(null).then(i).catch(If);
        }
      : Ff;
function If(i) {
  setTimeout(function () {
    throw i;
  });
}
function Kf(i, e) {
  var s = e,
    o = 0;
  do {
    var a = s.nextSibling;
    if ((i.removeChild(s), a && a.nodeType === 8))
      if (((s = a.data), s === "/$")) {
        if (o === 0) {
          i.removeChild(a), bd(e);
          return;
        }
        o--;
      } else (s !== "$" && s !== "$?" && s !== "$!") || o++;
    s = a;
  } while (s);
  bd(e);
}
function Lf(i) {
  for (; i != null; i = i.nextSibling) {
    var e = i.nodeType;
    if (e === 1 || e === 3) break;
    if (e === 8) {
      if (((e = i.data), e === "$" || e === "$!" || e === "$?")) break;
      if (e === "/$") return null;
    }
  }
  return i;
}
function Mf(i) {
  i = i.previousSibling;
  for (var e = 0; i; ) {
    if (i.nodeType === 8) {
      var s = i.data;
      if (s === "$" || s === "$!" || s === "$?") {
        if (e === 0) return i;
        e--;
      } else s === "/$" && e++;
    }
    i = i.previousSibling;
  }
  return null;
}
var Nf = Math.random().toString(36).slice(2),
  Of = "__reactFiber$" + Nf,
  Pf = "__reactProps$" + Nf,
  uf = "__reactContainer$" + Nf,
  of = "__reactEvents$" + Nf,
  Qf = "__reactListeners$" + Nf,
  Rf = "__reactHandles$" + Nf;
function Wc(i) {
  var e = i[Of];
  if (e) return e;
  for (var s = i.parentNode; s; ) {
    if ((e = s[uf] || s[Of])) {
      if (
        ((s = e.alternate),
        e.child !== null || (s !== null && s.child !== null))
      )
        for (i = Mf(i); i !== null; ) {
          if ((s = i[Of])) return s;
          i = Mf(i);
        }
      return e;
    }
    (i = s), (s = i.parentNode);
  }
  return null;
}
function Cb(i) {
  return (
    (i = i[Of] || i[uf]),
    !i || (i.tag !== 5 && i.tag !== 6 && i.tag !== 13 && i.tag !== 3) ? null : i
  );
}
function ue(i) {
  if (i.tag === 5 || i.tag === 6) return i.stateNode;
  throw Error(p(33));
}
function Db(i) {
  return i[Pf] || null;
}
var Sf = [],
  Tf = -1;
function Uf(i) {
  return { current: i };
}
function E(i) {
  0 > Tf || ((i.current = Sf[Tf]), (Sf[Tf] = null), Tf--);
}
function G(i, e) {
  Tf++, (Sf[Tf] = i.current), (i.current = e);
}
var Vf = {},
  H = Uf(Vf),
  Wf = Uf(!1),
  Xf = Vf;
function Yf(i, e) {
  var s = i.type.contextTypes;
  if (!s) return Vf;
  var o = i.stateNode;
  if (o && o.__reactInternalMemoizedUnmaskedChildContext === e)
    return o.__reactInternalMemoizedMaskedChildContext;
  var a = {},
    c;
  for (c in s) a[c] = e[c];
  return (
    o &&
      ((i = i.stateNode),
      (i.__reactInternalMemoizedUnmaskedChildContext = e),
      (i.__reactInternalMemoizedMaskedChildContext = a)),
    a
  );
}
function Zf(i) {
  return (i = i.childContextTypes), i != null;
}
function $f() {
  E(Wf), E(H);
}
function ag(i, e, s) {
  if (H.current !== Vf) throw Error(p(168));
  G(H, e), G(Wf, s);
}
function bg(i, e, s) {
  var o = i.stateNode;
  if (((e = e.childContextTypes), typeof o.getChildContext != "function"))
    return s;
  o = o.getChildContext();
  for (var a in o) if (!(a in e)) throw Error(p(108, Ra(i) || "Unknown", a));
  return A({}, s, o);
}
function cg(i) {
  return (
    (i =
      ((i = i.stateNode) && i.__reactInternalMemoizedMergedChildContext) || Vf),
    (Xf = H.current),
    G(H, i),
    G(Wf, Wf.current),
    !0
  );
}
function dg(i, e, s) {
  var o = i.stateNode;
  if (!o) throw Error(p(169));
  s
    ? ((i = bg(i, e, Xf)),
      (o.__reactInternalMemoizedMergedChildContext = i),
      E(Wf),
      E(H),
      G(H, i))
    : E(Wf),
    G(Wf, s);
}
var eg = null,
  fg = !1,
  gg = !1;
function hg(i) {
  eg === null ? (eg = [i]) : eg.push(i);
}
function ig(i) {
  (fg = !0), hg(i);
}
function jg() {
  if (!gg && eg !== null) {
    gg = !0;
    var i = 0,
      e = C;
    try {
      var s = eg;
      for (C = 1; i < s.length; i++) {
        var o = s[i];
        do o = o(!0);
        while (o !== null);
      }
      (eg = null), (fg = !1);
    } catch (a) {
      throw (eg !== null && (eg = eg.slice(i + 1)), ac(fc, jg), a);
    } finally {
      (C = e), (gg = !1);
    }
  }
  return null;
}
var kg = [],
  lg = 0,
  mg = null,
  ng = 0,
  og = [],
  pg = 0,
  qg = null,
  rg = 1,
  sg = "";
function tg(i, e) {
  (kg[lg++] = ng), (kg[lg++] = mg), (mg = i), (ng = e);
}
function ug(i, e, s) {
  (og[pg++] = rg), (og[pg++] = sg), (og[pg++] = qg), (qg = i);
  var o = rg;
  i = sg;
  var a = 32 - oc(o) - 1;
  (o &= ~(1 << a)), (s += 1);
  var c = 32 - oc(e) + a;
  if (30 < c) {
    var d = a - (a % 5);
    (c = (o & ((1 << d) - 1)).toString(32)),
      (o >>= d),
      (a -= d),
      (rg = (1 << (32 - oc(e) + a)) | (s << a) | o),
      (sg = c + i);
  } else (rg = (1 << c) | (s << a) | o), (sg = i);
}
function vg(i) {
  i.return !== null && (tg(i, 1), ug(i, 1, 0));
}
function wg(i) {
  for (; i === mg; )
    (mg = kg[--lg]), (kg[lg] = null), (ng = kg[--lg]), (kg[lg] = null);
  for (; i === qg; )
    (qg = og[--pg]),
      (og[pg] = null),
      (sg = og[--pg]),
      (og[pg] = null),
      (rg = og[--pg]),
      (og[pg] = null);
}
var xg = null,
  yg = null,
  I = !1,
  zg = null;
function Ag(i, e) {
  var s = Bg(5, null, null, 0);
  (s.elementType = "DELETED"),
    (s.stateNode = e),
    (s.return = i),
    (e = i.deletions),
    e === null ? ((i.deletions = [s]), (i.flags |= 16)) : e.push(s);
}
function Cg(i, e) {
  switch (i.tag) {
    case 5:
      var s = i.type;
      return (
        (e =
          e.nodeType !== 1 || s.toLowerCase() !== e.nodeName.toLowerCase()
            ? null
            : e),
        e !== null
          ? ((i.stateNode = e), (xg = i), (yg = Lf(e.firstChild)), !0)
          : !1
      );
    case 6:
      return (
        (e = i.pendingProps === "" || e.nodeType !== 3 ? null : e),
        e !== null ? ((i.stateNode = e), (xg = i), (yg = null), !0) : !1
      );
    case 13:
      return (
        (e = e.nodeType !== 8 ? null : e),
        e !== null
          ? ((s = qg !== null ? { id: rg, overflow: sg } : null),
            (i.memoizedState = {
              dehydrated: e,
              treeContext: s,
              retryLane: 1073741824,
            }),
            (s = Bg(18, null, null, 0)),
            (s.stateNode = e),
            (s.return = i),
            (i.child = s),
            (xg = i),
            (yg = null),
            !0)
          : !1
      );
    default:
      return !1;
  }
}
function Dg(i) {
  return (i.mode & 1) !== 0 && (i.flags & 128) === 0;
}
function Eg(i) {
  if (I) {
    var e = yg;
    if (e) {
      var s = e;
      if (!Cg(i, e)) {
        if (Dg(i)) throw Error(p(418));
        e = Lf(s.nextSibling);
        var o = xg;
        e && Cg(i, e)
          ? Ag(o, s)
          : ((i.flags = (i.flags & -4097) | 2), (I = !1), (xg = i));
      }
    } else {
      if (Dg(i)) throw Error(p(418));
      (i.flags = (i.flags & -4097) | 2), (I = !1), (xg = i);
    }
  }
}
function Fg(i) {
  for (i = i.return; i !== null && i.tag !== 5 && i.tag !== 3 && i.tag !== 13; )
    i = i.return;
  xg = i;
}
function Gg(i) {
  if (i !== xg) return !1;
  if (!I) return Fg(i), (I = !0), !1;
  var e;
  if (
    ((e = i.tag !== 3) &&
      !(e = i.tag !== 5) &&
      ((e = i.type),
      (e = e !== "head" && e !== "body" && !Ef(i.type, i.memoizedProps))),
    e && (e = yg))
  ) {
    if (Dg(i)) throw (Hg(), Error(p(418)));
    for (; e; ) Ag(i, e), (e = Lf(e.nextSibling));
  }
  if ((Fg(i), i.tag === 13)) {
    if (((i = i.memoizedState), (i = i !== null ? i.dehydrated : null), !i))
      throw Error(p(317));
    e: {
      for (i = i.nextSibling, e = 0; i; ) {
        if (i.nodeType === 8) {
          var s = i.data;
          if (s === "/$") {
            if (e === 0) {
              yg = Lf(i.nextSibling);
              break e;
            }
            e--;
          } else (s !== "$" && s !== "$!" && s !== "$?") || e++;
        }
        i = i.nextSibling;
      }
      yg = null;
    }
  } else yg = xg ? Lf(i.stateNode.nextSibling) : null;
  return !0;
}
function Hg() {
  for (var i = yg; i; ) i = Lf(i.nextSibling);
}
function Ig() {
  (yg = xg = null), (I = !1);
}
function Jg(i) {
  zg === null ? (zg = [i]) : zg.push(i);
}
var Kg = ua.ReactCurrentBatchConfig;
function Lg(i, e, s) {
  if (
    ((i = s.ref), i !== null && typeof i != "function" && typeof i != "object")
  ) {
    if (s._owner) {
      if (((s = s._owner), s)) {
        if (s.tag !== 1) throw Error(p(309));
        var o = s.stateNode;
      }
      if (!o) throw Error(p(147, i));
      var a = o,
        c = "" + i;
      return e !== null &&
        e.ref !== null &&
        typeof e.ref == "function" &&
        e.ref._stringRef === c
        ? e.ref
        : ((e = function (d) {
            var h = a.refs;
            d === null ? delete h[c] : (h[c] = d);
          }),
          (e._stringRef = c),
          e);
    }
    if (typeof i != "string") throw Error(p(284));
    if (!s._owner) throw Error(p(290, i));
  }
  return i;
}
function Mg(i, e) {
  throw (
    ((i = Object.prototype.toString.call(e)),
    Error(
      p(
        31,
        i === "[object Object]"
          ? "object with keys {" + Object.keys(e).join(", ") + "}"
          : i
      )
    ))
  );
}
function Ng(i) {
  var e = i._init;
  return e(i._payload);
}
function Og(i) {
  function e(et, tt) {
    if (i) {
      var rt = et.deletions;
      rt === null ? ((et.deletions = [tt]), (et.flags |= 16)) : rt.push(tt);
    }
  }
  function s(et, tt) {
    if (!i) return null;
    for (; tt !== null; ) e(et, tt), (tt = tt.sibling);
    return null;
  }
  function o(et, tt) {
    for (et = new Map(); tt !== null; )
      tt.key !== null ? et.set(tt.key, tt) : et.set(tt.index, tt),
        (tt = tt.sibling);
    return et;
  }
  function a(et, tt) {
    return (et = Pg(et, tt)), (et.index = 0), (et.sibling = null), et;
  }
  function c(et, tt, rt) {
    return (
      (et.index = rt),
      i
        ? ((rt = et.alternate),
          rt !== null
            ? ((rt = rt.index), rt < tt ? ((et.flags |= 2), tt) : rt)
            : ((et.flags |= 2), tt))
        : ((et.flags |= 1048576), tt)
    );
  }
  function d(et) {
    return i && et.alternate === null && (et.flags |= 2), et;
  }
  function h(et, tt, rt, ot) {
    return tt === null || tt.tag !== 6
      ? ((tt = Qg(rt, et.mode, ot)), (tt.return = et), tt)
      : ((tt = a(tt, rt)), (tt.return = et), tt);
  }
  function g(et, tt, rt, ot) {
    var at = rt.type;
    return at === ya
      ? j(et, tt, rt.props.children, ot, rt.key)
      : tt !== null &&
        (tt.elementType === at ||
          (typeof at == "object" &&
            at !== null &&
            at.$$typeof === Ha &&
            Ng(at) === tt.type))
      ? ((ot = a(tt, rt.props)),
        (ot.ref = Lg(et, tt, rt)),
        (ot.return = et),
        ot)
      : ((ot = Rg(rt.type, rt.key, rt.props, null, et.mode, ot)),
        (ot.ref = Lg(et, tt, rt)),
        (ot.return = et),
        ot);
  }
  function b(et, tt, rt, ot) {
    return tt === null ||
      tt.tag !== 4 ||
      tt.stateNode.containerInfo !== rt.containerInfo ||
      tt.stateNode.implementation !== rt.implementation
      ? ((tt = Sg(rt, et.mode, ot)), (tt.return = et), tt)
      : ((tt = a(tt, rt.children || [])), (tt.return = et), tt);
  }
  function j(et, tt, rt, ot, at) {
    return tt === null || tt.tag !== 7
      ? ((tt = Tg(rt, et.mode, ot, at)), (tt.return = et), tt)
      : ((tt = a(tt, rt)), (tt.return = et), tt);
  }
  function _(et, tt, rt) {
    if ((typeof tt == "string" && tt !== "") || typeof tt == "number")
      return (tt = Qg("" + tt, et.mode, rt)), (tt.return = et), tt;
    if (typeof tt == "object" && tt !== null) {
      switch (tt.$$typeof) {
        case va:
          return (
            (rt = Rg(tt.type, tt.key, tt.props, null, et.mode, rt)),
            (rt.ref = Lg(et, null, tt)),
            (rt.return = et),
            rt
          );
        case wa:
          return (tt = Sg(tt, et.mode, rt)), (tt.return = et), tt;
        case Ha:
          var ot = tt._init;
          return _(et, ot(tt._payload), rt);
      }
      if (eb(tt) || Ka(tt))
        return (tt = Tg(tt, et.mode, rt, null)), (tt.return = et), tt;
      Mg(et, tt);
    }
    return null;
  }
  function $(et, tt, rt, ot) {
    var at = tt !== null ? tt.key : null;
    if ((typeof rt == "string" && rt !== "") || typeof rt == "number")
      return at !== null ? null : h(et, tt, "" + rt, ot);
    if (typeof rt == "object" && rt !== null) {
      switch (rt.$$typeof) {
        case va:
          return rt.key === at ? g(et, tt, rt, ot) : null;
        case wa:
          return rt.key === at ? b(et, tt, rt, ot) : null;
        case Ha:
          return (at = rt._init), $(et, tt, at(rt._payload), ot);
      }
      if (eb(rt) || Ka(rt)) return at !== null ? null : j(et, tt, rt, ot, null);
      Mg(et, rt);
    }
    return null;
  }
  function _e(et, tt, rt, ot, at) {
    if ((typeof ot == "string" && ot !== "") || typeof ot == "number")
      return (et = et.get(rt) || null), h(tt, et, "" + ot, at);
    if (typeof ot == "object" && ot !== null) {
      switch (ot.$$typeof) {
        case va:
          return (
            (et = et.get(ot.key === null ? rt : ot.key) || null),
            g(tt, et, ot, at)
          );
        case wa:
          return (
            (et = et.get(ot.key === null ? rt : ot.key) || null),
            b(tt, et, ot, at)
          );
        case Ha:
          var lt = ot._init;
          return _e(et, tt, rt, lt(ot._payload), at);
      }
      if (eb(ot) || Ka(ot))
        return (et = et.get(rt) || null), j(tt, et, ot, at, null);
      Mg(tt, ot);
    }
    return null;
  }
  function nt(et, tt, rt, ot) {
    for (
      var at = null, lt = null, dt = tt, ut = (tt = 0), ft = null;
      dt !== null && ut < rt.length;
      ut++
    ) {
      dt.index > ut ? ((ft = dt), (dt = null)) : (ft = dt.sibling);
      var ct = $(et, dt, rt[ut], ot);
      if (ct === null) {
        dt === null && (dt = ft);
        break;
      }
      i && dt && ct.alternate === null && e(et, dt),
        (tt = c(ct, tt, ut)),
        lt === null ? (at = ct) : (lt.sibling = ct),
        (lt = ct),
        (dt = ft);
    }
    if (ut === rt.length) return s(et, dt), I && tg(et, ut), at;
    if (dt === null) {
      for (; ut < rt.length; ut++)
        (dt = _(et, rt[ut], ot)),
          dt !== null &&
            ((tt = c(dt, tt, ut)),
            lt === null ? (at = dt) : (lt.sibling = dt),
            (lt = dt));
      return I && tg(et, ut), at;
    }
    for (dt = o(et, dt); ut < rt.length; ut++)
      (ft = _e(dt, et, ut, rt[ut], ot)),
        ft !== null &&
          (i &&
            ft.alternate !== null &&
            dt.delete(ft.key === null ? ut : ft.key),
          (tt = c(ft, tt, ut)),
          lt === null ? (at = ft) : (lt.sibling = ft),
          (lt = ft));
    return (
      i &&
        dt.forEach(function (pt) {
          return e(et, pt);
        }),
      I && tg(et, ut),
      at
    );
  }
  function it(et, tt, rt, ot) {
    var at = Ka(rt);
    if (typeof at != "function") throw Error(p(150));
    if (((rt = at.call(rt)), rt == null)) throw Error(p(151));
    for (
      var lt = (at = null), dt = tt, ut = (tt = 0), ft = null, ct = rt.next();
      dt !== null && !ct.done;
      ut++, ct = rt.next()
    ) {
      dt.index > ut ? ((ft = dt), (dt = null)) : (ft = dt.sibling);
      var pt = $(et, dt, ct.value, ot);
      if (pt === null) {
        dt === null && (dt = ft);
        break;
      }
      i && dt && pt.alternate === null && e(et, dt),
        (tt = c(pt, tt, ut)),
        lt === null ? (at = pt) : (lt.sibling = pt),
        (lt = pt),
        (dt = ft);
    }
    if (ct.done) return s(et, dt), I && tg(et, ut), at;
    if (dt === null) {
      for (; !ct.done; ut++, ct = rt.next())
        (ct = _(et, ct.value, ot)),
          ct !== null &&
            ((tt = c(ct, tt, ut)),
            lt === null ? (at = ct) : (lt.sibling = ct),
            (lt = ct));
      return I && tg(et, ut), at;
    }
    for (dt = o(et, dt); !ct.done; ut++, ct = rt.next())
      (ct = _e(dt, et, ut, ct.value, ot)),
        ct !== null &&
          (i &&
            ct.alternate !== null &&
            dt.delete(ct.key === null ? ut : ct.key),
          (tt = c(ct, tt, ut)),
          lt === null ? (at = ct) : (lt.sibling = ct),
          (lt = ct));
    return (
      i &&
        dt.forEach(function (mt) {
          return e(et, mt);
        }),
      I && tg(et, ut),
      at
    );
  }
  function st(et, tt, rt, ot) {
    if (
      (typeof rt == "object" &&
        rt !== null &&
        rt.type === ya &&
        rt.key === null &&
        (rt = rt.props.children),
      typeof rt == "object" && rt !== null)
    ) {
      switch (rt.$$typeof) {
        case va:
          e: {
            for (var at = rt.key, lt = tt; lt !== null; ) {
              if (lt.key === at) {
                if (((at = rt.type), at === ya)) {
                  if (lt.tag === 7) {
                    s(et, lt.sibling),
                      (tt = a(lt, rt.props.children)),
                      (tt.return = et),
                      (et = tt);
                    break e;
                  }
                } else if (
                  lt.elementType === at ||
                  (typeof at == "object" &&
                    at !== null &&
                    at.$$typeof === Ha &&
                    Ng(at) === lt.type)
                ) {
                  s(et, lt.sibling),
                    (tt = a(lt, rt.props)),
                    (tt.ref = Lg(et, lt, rt)),
                    (tt.return = et),
                    (et = tt);
                  break e;
                }
                s(et, lt);
                break;
              } else e(et, lt);
              lt = lt.sibling;
            }
            rt.type === ya
              ? ((tt = Tg(rt.props.children, et.mode, ot, rt.key)),
                (tt.return = et),
                (et = tt))
              : ((ot = Rg(rt.type, rt.key, rt.props, null, et.mode, ot)),
                (ot.ref = Lg(et, tt, rt)),
                (ot.return = et),
                (et = ot));
          }
          return d(et);
        case wa:
          e: {
            for (lt = rt.key; tt !== null; ) {
              if (tt.key === lt)
                if (
                  tt.tag === 4 &&
                  tt.stateNode.containerInfo === rt.containerInfo &&
                  tt.stateNode.implementation === rt.implementation
                ) {
                  s(et, tt.sibling),
                    (tt = a(tt, rt.children || [])),
                    (tt.return = et),
                    (et = tt);
                  break e;
                } else {
                  s(et, tt);
                  break;
                }
              else e(et, tt);
              tt = tt.sibling;
            }
            (tt = Sg(rt, et.mode, ot)), (tt.return = et), (et = tt);
          }
          return d(et);
        case Ha:
          return (lt = rt._init), st(et, tt, lt(rt._payload), ot);
      }
      if (eb(rt)) return nt(et, tt, rt, ot);
      if (Ka(rt)) return it(et, tt, rt, ot);
      Mg(et, rt);
    }
    return (typeof rt == "string" && rt !== "") || typeof rt == "number"
      ? ((rt = "" + rt),
        tt !== null && tt.tag === 6
          ? (s(et, tt.sibling), (tt = a(tt, rt)), (tt.return = et), (et = tt))
          : (s(et, tt),
            (tt = Qg(rt, et.mode, ot)),
            (tt.return = et),
            (et = tt)),
        d(et))
      : s(et, tt);
  }
  return st;
}
var Ug = Og(!0),
  Vg = Og(!1),
  Wg = Uf(null),
  Xg = null,
  Yg = null,
  Zg = null;
function $g() {
  Zg = Yg = Xg = null;
}
function ah(i) {
  var e = Wg.current;
  E(Wg), (i._currentValue = e);
}
function bh(i, e, s) {
  for (; i !== null; ) {
    var o = i.alternate;
    if (
      ((i.childLanes & e) !== e
        ? ((i.childLanes |= e), o !== null && (o.childLanes |= e))
        : o !== null && (o.childLanes & e) !== e && (o.childLanes |= e),
      i === s)
    )
      break;
    i = i.return;
  }
}
function ch(i, e) {
  (Xg = i),
    (Zg = Yg = null),
    (i = i.dependencies),
    i !== null &&
      i.firstContext !== null &&
      (i.lanes & e && (dh = !0), (i.firstContext = null));
}
function eh(i) {
  var e = i._currentValue;
  if (Zg !== i)
    if (((i = { context: i, memoizedValue: e, next: null }), Yg === null)) {
      if (Xg === null) throw Error(p(308));
      (Yg = i), (Xg.dependencies = { lanes: 0, firstContext: i });
    } else Yg = Yg.next = i;
  return e;
}
var fh = null;
function gh(i) {
  fh === null ? (fh = [i]) : fh.push(i);
}
function hh(i, e, s, o) {
  var a = e.interleaved;
  return (
    a === null ? ((s.next = s), gh(e)) : ((s.next = a.next), (a.next = s)),
    (e.interleaved = s),
    ih(i, o)
  );
}
function ih(i, e) {
  i.lanes |= e;
  var s = i.alternate;
  for (s !== null && (s.lanes |= e), s = i, i = i.return; i !== null; )
    (i.childLanes |= e),
      (s = i.alternate),
      s !== null && (s.childLanes |= e),
      (s = i),
      (i = i.return);
  return s.tag === 3 ? s.stateNode : null;
}
var jh = !1;
function kh(i) {
  i.updateQueue = {
    baseState: i.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, interleaved: null, lanes: 0 },
    effects: null,
  };
}
function lh(i, e) {
  (i = i.updateQueue),
    e.updateQueue === i &&
      (e.updateQueue = {
        baseState: i.baseState,
        firstBaseUpdate: i.firstBaseUpdate,
        lastBaseUpdate: i.lastBaseUpdate,
        shared: i.shared,
        effects: i.effects,
      });
}
function mh(i, e) {
  return {
    eventTime: i,
    lane: e,
    tag: 0,
    payload: null,
    callback: null,
    next: null,
  };
}
function nh(i, e, s) {
  var o = i.updateQueue;
  if (o === null) return null;
  if (((o = o.shared), K & 2)) {
    var a = o.pending;
    return (
      a === null ? (e.next = e) : ((e.next = a.next), (a.next = e)),
      (o.pending = e),
      ih(i, s)
    );
  }
  return (
    (a = o.interleaved),
    a === null ? ((e.next = e), gh(o)) : ((e.next = a.next), (a.next = e)),
    (o.interleaved = e),
    ih(i, s)
  );
}
function oh(i, e, s) {
  if (
    ((e = e.updateQueue), e !== null && ((e = e.shared), (s & 4194240) !== 0))
  ) {
    var o = e.lanes;
    (o &= i.pendingLanes), (s |= o), (e.lanes = s), Cc(i, s);
  }
}
function ph(i, e) {
  var s = i.updateQueue,
    o = i.alternate;
  if (o !== null && ((o = o.updateQueue), s === o)) {
    var a = null,
      c = null;
    if (((s = s.firstBaseUpdate), s !== null)) {
      do {
        var d = {
          eventTime: s.eventTime,
          lane: s.lane,
          tag: s.tag,
          payload: s.payload,
          callback: s.callback,
          next: null,
        };
        c === null ? (a = c = d) : (c = c.next = d), (s = s.next);
      } while (s !== null);
      c === null ? (a = c = e) : (c = c.next = e);
    } else a = c = e;
    (s = {
      baseState: o.baseState,
      firstBaseUpdate: a,
      lastBaseUpdate: c,
      shared: o.shared,
      effects: o.effects,
    }),
      (i.updateQueue = s);
    return;
  }
  (i = s.lastBaseUpdate),
    i === null ? (s.firstBaseUpdate = e) : (i.next = e),
    (s.lastBaseUpdate = e);
}
function qh(i, e, s, o) {
  var a = i.updateQueue;
  jh = !1;
  var c = a.firstBaseUpdate,
    d = a.lastBaseUpdate,
    h = a.shared.pending;
  if (h !== null) {
    a.shared.pending = null;
    var g = h,
      b = g.next;
    (g.next = null), d === null ? (c = b) : (d.next = b), (d = g);
    var j = i.alternate;
    j !== null &&
      ((j = j.updateQueue),
      (h = j.lastBaseUpdate),
      h !== d &&
        (h === null ? (j.firstBaseUpdate = b) : (h.next = b),
        (j.lastBaseUpdate = g)));
  }
  if (c !== null) {
    var _ = a.baseState;
    (d = 0), (j = b = g = null), (h = c);
    do {
      var $ = h.lane,
        _e = h.eventTime;
      if ((o & $) === $) {
        j !== null &&
          (j = j.next =
            {
              eventTime: _e,
              lane: 0,
              tag: h.tag,
              payload: h.payload,
              callback: h.callback,
              next: null,
            });
        e: {
          var nt = i,
            it = h;
          switch ((($ = e), (_e = s), it.tag)) {
            case 1:
              if (((nt = it.payload), typeof nt == "function")) {
                _ = nt.call(_e, _, $);
                break e;
              }
              _ = nt;
              break e;
            case 3:
              nt.flags = (nt.flags & -65537) | 128;
            case 0:
              if (
                ((nt = it.payload),
                ($ = typeof nt == "function" ? nt.call(_e, _, $) : nt),
                $ == null)
              )
                break e;
              _ = A({}, _, $);
              break e;
            case 2:
              jh = !0;
          }
        }
        h.callback !== null &&
          h.lane !== 0 &&
          ((i.flags |= 64),
          ($ = a.effects),
          $ === null ? (a.effects = [h]) : $.push(h));
      } else
        (_e = {
          eventTime: _e,
          lane: $,
          tag: h.tag,
          payload: h.payload,
          callback: h.callback,
          next: null,
        }),
          j === null ? ((b = j = _e), (g = _)) : (j = j.next = _e),
          (d |= $);
      if (((h = h.next), h === null)) {
        if (((h = a.shared.pending), h === null)) break;
        ($ = h),
          (h = $.next),
          ($.next = null),
          (a.lastBaseUpdate = $),
          (a.shared.pending = null);
      }
    } while (!0);
    if (
      (j === null && (g = _),
      (a.baseState = g),
      (a.firstBaseUpdate = b),
      (a.lastBaseUpdate = j),
      (e = a.shared.interleaved),
      e !== null)
    ) {
      a = e;
      do (d |= a.lane), (a = a.next);
      while (a !== e);
    } else c === null && (a.shared.lanes = 0);
    (rh |= d), (i.lanes = d), (i.memoizedState = _);
  }
}
function sh(i, e, s) {
  if (((i = e.effects), (e.effects = null), i !== null))
    for (e = 0; e < i.length; e++) {
      var o = i[e],
        a = o.callback;
      if (a !== null) {
        if (((o.callback = null), (o = s), typeof a != "function"))
          throw Error(p(191, a));
        a.call(o);
      }
    }
}
var th = {},
  uh = Uf(th),
  vh = Uf(th),
  wh = Uf(th);
function xh(i) {
  if (i === th) throw Error(p(174));
  return i;
}
function yh(i, e) {
  switch ((G(wh, e), G(vh, i), G(uh, th), (i = e.nodeType), i)) {
    case 9:
    case 11:
      e = (e = e.documentElement) ? e.namespaceURI : lb(null, "");
      break;
    default:
      (i = i === 8 ? e.parentNode : e),
        (e = i.namespaceURI || null),
        (i = i.tagName),
        (e = lb(e, i));
  }
  E(uh), G(uh, e);
}
function zh() {
  E(uh), E(vh), E(wh);
}
function Ah(i) {
  xh(wh.current);
  var e = xh(uh.current),
    s = lb(e, i.type);
  e !== s && (G(vh, i), G(uh, s));
}
function Bh(i) {
  vh.current === i && (E(uh), E(vh));
}
var L = Uf(0);
function Ch(i) {
  for (var e = i; e !== null; ) {
    if (e.tag === 13) {
      var s = e.memoizedState;
      if (
        s !== null &&
        ((s = s.dehydrated), s === null || s.data === "$?" || s.data === "$!")
      )
        return e;
    } else if (e.tag === 19 && e.memoizedProps.revealOrder !== void 0) {
      if (e.flags & 128) return e;
    } else if (e.child !== null) {
      (e.child.return = e), (e = e.child);
      continue;
    }
    if (e === i) break;
    for (; e.sibling === null; ) {
      if (e.return === null || e.return === i) return null;
      e = e.return;
    }
    (e.sibling.return = e.return), (e = e.sibling);
  }
  return null;
}
var Dh = [];
function Eh() {
  for (var i = 0; i < Dh.length; i++)
    Dh[i]._workInProgressVersionPrimary = null;
  Dh.length = 0;
}
var Fh = ua.ReactCurrentDispatcher,
  Gh = ua.ReactCurrentBatchConfig,
  Hh = 0,
  M = null,
  N = null,
  O = null,
  Ih = !1,
  Jh = !1,
  Kh = 0,
  Lh = 0;
function P() {
  throw Error(p(321));
}
function Mh(i, e) {
  if (e === null) return !1;
  for (var s = 0; s < e.length && s < i.length; s++)
    if (!He(i[s], e[s])) return !1;
  return !0;
}
function Nh(i, e, s, o, a, c) {
  if (
    ((Hh = c),
    (M = e),
    (e.memoizedState = null),
    (e.updateQueue = null),
    (e.lanes = 0),
    (Fh.current = i === null || i.memoizedState === null ? Oh : Ph),
    (i = s(o, a)),
    Jh)
  ) {
    c = 0;
    do {
      if (((Jh = !1), (Kh = 0), 25 <= c)) throw Error(p(301));
      (c += 1),
        (O = N = null),
        (e.updateQueue = null),
        (Fh.current = Qh),
        (i = s(o, a));
    } while (Jh);
  }
  if (
    ((Fh.current = Rh),
    (e = N !== null && N.next !== null),
    (Hh = 0),
    (O = N = M = null),
    (Ih = !1),
    e)
  )
    throw Error(p(300));
  return i;
}
function Sh() {
  var i = Kh !== 0;
  return (Kh = 0), i;
}
function Th() {
  var i = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null,
  };
  return O === null ? (M.memoizedState = O = i) : (O = O.next = i), O;
}
function Uh() {
  if (N === null) {
    var i = M.alternate;
    i = i !== null ? i.memoizedState : null;
  } else i = N.next;
  var e = O === null ? M.memoizedState : O.next;
  if (e !== null) (O = e), (N = i);
  else {
    if (i === null) throw Error(p(310));
    (N = i),
      (i = {
        memoizedState: N.memoizedState,
        baseState: N.baseState,
        baseQueue: N.baseQueue,
        queue: N.queue,
        next: null,
      }),
      O === null ? (M.memoizedState = O = i) : (O = O.next = i);
  }
  return O;
}
function Vh(i, e) {
  return typeof e == "function" ? e(i) : e;
}
function Wh(i) {
  var e = Uh(),
    s = e.queue;
  if (s === null) throw Error(p(311));
  s.lastRenderedReducer = i;
  var o = N,
    a = o.baseQueue,
    c = s.pending;
  if (c !== null) {
    if (a !== null) {
      var d = a.next;
      (a.next = c.next), (c.next = d);
    }
    (o.baseQueue = a = c), (s.pending = null);
  }
  if (a !== null) {
    (c = a.next), (o = o.baseState);
    var h = (d = null),
      g = null,
      b = c;
    do {
      var j = b.lane;
      if ((Hh & j) === j)
        g !== null &&
          (g = g.next =
            {
              lane: 0,
              action: b.action,
              hasEagerState: b.hasEagerState,
              eagerState: b.eagerState,
              next: null,
            }),
          (o = b.hasEagerState ? b.eagerState : i(o, b.action));
      else {
        var _ = {
          lane: j,
          action: b.action,
          hasEagerState: b.hasEagerState,
          eagerState: b.eagerState,
          next: null,
        };
        g === null ? ((h = g = _), (d = o)) : (g = g.next = _),
          (M.lanes |= j),
          (rh |= j);
      }
      b = b.next;
    } while (b !== null && b !== c);
    g === null ? (d = o) : (g.next = h),
      He(o, e.memoizedState) || (dh = !0),
      (e.memoizedState = o),
      (e.baseState = d),
      (e.baseQueue = g),
      (s.lastRenderedState = o);
  }
  if (((i = s.interleaved), i !== null)) {
    a = i;
    do (c = a.lane), (M.lanes |= c), (rh |= c), (a = a.next);
    while (a !== i);
  } else a === null && (s.lanes = 0);
  return [e.memoizedState, s.dispatch];
}
function Xh(i) {
  var e = Uh(),
    s = e.queue;
  if (s === null) throw Error(p(311));
  s.lastRenderedReducer = i;
  var o = s.dispatch,
    a = s.pending,
    c = e.memoizedState;
  if (a !== null) {
    s.pending = null;
    var d = (a = a.next);
    do (c = i(c, d.action)), (d = d.next);
    while (d !== a);
    He(c, e.memoizedState) || (dh = !0),
      (e.memoizedState = c),
      e.baseQueue === null && (e.baseState = c),
      (s.lastRenderedState = c);
  }
  return [c, o];
}
function Yh() {}
function Zh(i, e) {
  var s = M,
    o = Uh(),
    a = e(),
    c = !He(o.memoizedState, a);
  if (
    (c && ((o.memoizedState = a), (dh = !0)),
    (o = o.queue),
    $h(ai.bind(null, s, o, i), [i]),
    o.getSnapshot !== e || c || (O !== null && O.memoizedState.tag & 1))
  ) {
    if (
      ((s.flags |= 2048),
      bi(9, ci.bind(null, s, o, a, e), void 0, null),
      Q === null)
    )
      throw Error(p(349));
    Hh & 30 || di(s, e, a);
  }
  return a;
}
function di(i, e, s) {
  (i.flags |= 16384),
    (i = { getSnapshot: e, value: s }),
    (e = M.updateQueue),
    e === null
      ? ((e = { lastEffect: null, stores: null }),
        (M.updateQueue = e),
        (e.stores = [i]))
      : ((s = e.stores), s === null ? (e.stores = [i]) : s.push(i));
}
function ci(i, e, s, o) {
  (e.value = s), (e.getSnapshot = o), ei(e) && fi(i);
}
function ai(i, e, s) {
  return s(function () {
    ei(e) && fi(i);
  });
}
function ei(i) {
  var e = i.getSnapshot;
  i = i.value;
  try {
    var s = e();
    return !He(i, s);
  } catch {
    return !0;
  }
}
function fi(i) {
  var e = ih(i, 1);
  e !== null && gi(e, i, 1, -1);
}
function hi(i) {
  var e = Th();
  return (
    typeof i == "function" && (i = i()),
    (e.memoizedState = e.baseState = i),
    (i = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Vh,
      lastRenderedState: i,
    }),
    (e.queue = i),
    (i = i.dispatch = ii.bind(null, M, i)),
    [e.memoizedState, i]
  );
}
function bi(i, e, s, o) {
  return (
    (i = { tag: i, create: e, destroy: s, deps: o, next: null }),
    (e = M.updateQueue),
    e === null
      ? ((e = { lastEffect: null, stores: null }),
        (M.updateQueue = e),
        (e.lastEffect = i.next = i))
      : ((s = e.lastEffect),
        s === null
          ? (e.lastEffect = i.next = i)
          : ((o = s.next), (s.next = i), (i.next = o), (e.lastEffect = i))),
    i
  );
}
function ji() {
  return Uh().memoizedState;
}
function ki(i, e, s, o) {
  var a = Th();
  (M.flags |= i),
    (a.memoizedState = bi(1 | e, s, void 0, o === void 0 ? null : o));
}
function li(i, e, s, o) {
  var a = Uh();
  o = o === void 0 ? null : o;
  var c = void 0;
  if (N !== null) {
    var d = N.memoizedState;
    if (((c = d.destroy), o !== null && Mh(o, d.deps))) {
      a.memoizedState = bi(e, s, c, o);
      return;
    }
  }
  (M.flags |= i), (a.memoizedState = bi(1 | e, s, c, o));
}
function mi(i, e) {
  return ki(8390656, 8, i, e);
}
function $h(i, e) {
  return li(2048, 8, i, e);
}
function ni(i, e) {
  return li(4, 2, i, e);
}
function oi(i, e) {
  return li(4, 4, i, e);
}
function pi(i, e) {
  if (typeof e == "function")
    return (
      (i = i()),
      e(i),
      function () {
        e(null);
      }
    );
  if (e != null)
    return (
      (i = i()),
      (e.current = i),
      function () {
        e.current = null;
      }
    );
}
function qi(i, e, s) {
  return (
    (s = s != null ? s.concat([i]) : null), li(4, 4, pi.bind(null, e, i), s)
  );
}
function ri() {}
function si(i, e) {
  var s = Uh();
  e = e === void 0 ? null : e;
  var o = s.memoizedState;
  return o !== null && e !== null && Mh(e, o[1])
    ? o[0]
    : ((s.memoizedState = [i, e]), i);
}
function ti(i, e) {
  var s = Uh();
  e = e === void 0 ? null : e;
  var o = s.memoizedState;
  return o !== null && e !== null && Mh(e, o[1])
    ? o[0]
    : ((i = i()), (s.memoizedState = [i, e]), i);
}
function ui(i, e, s) {
  return Hh & 21
    ? (He(s, e) || ((s = yc()), (M.lanes |= s), (rh |= s), (i.baseState = !0)),
      e)
    : (i.baseState && ((i.baseState = !1), (dh = !0)), (i.memoizedState = s));
}
function vi(i, e) {
  var s = C;
  (C = s !== 0 && 4 > s ? s : 4), i(!0);
  var o = Gh.transition;
  Gh.transition = {};
  try {
    i(!1), e();
  } finally {
    (C = s), (Gh.transition = o);
  }
}
function wi() {
  return Uh().memoizedState;
}
function xi(i, e, s) {
  var o = yi(i);
  if (
    ((s = {
      lane: o,
      action: s,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
    zi(i))
  )
    Ai(e, s);
  else if (((s = hh(i, e, s, o)), s !== null)) {
    var a = R();
    gi(s, i, o, a), Bi(s, e, o);
  }
}
function ii(i, e, s) {
  var o = yi(i),
    a = { lane: o, action: s, hasEagerState: !1, eagerState: null, next: null };
  if (zi(i)) Ai(e, a);
  else {
    var c = i.alternate;
    if (
      i.lanes === 0 &&
      (c === null || c.lanes === 0) &&
      ((c = e.lastRenderedReducer), c !== null)
    )
      try {
        var d = e.lastRenderedState,
          h = c(d, s);
        if (((a.hasEagerState = !0), (a.eagerState = h), He(h, d))) {
          var g = e.interleaved;
          g === null
            ? ((a.next = a), gh(e))
            : ((a.next = g.next), (g.next = a)),
            (e.interleaved = a);
          return;
        }
      } catch {
      } finally {
      }
    (s = hh(i, e, a, o)),
      s !== null && ((a = R()), gi(s, i, o, a), Bi(s, e, o));
  }
}
function zi(i) {
  var e = i.alternate;
  return i === M || (e !== null && e === M);
}
function Ai(i, e) {
  Jh = Ih = !0;
  var s = i.pending;
  s === null ? (e.next = e) : ((e.next = s.next), (s.next = e)),
    (i.pending = e);
}
function Bi(i, e, s) {
  if (s & 4194240) {
    var o = e.lanes;
    (o &= i.pendingLanes), (s |= o), (e.lanes = s), Cc(i, s);
  }
}
var Rh = {
    readContext: eh,
    useCallback: P,
    useContext: P,
    useEffect: P,
    useImperativeHandle: P,
    useInsertionEffect: P,
    useLayoutEffect: P,
    useMemo: P,
    useReducer: P,
    useRef: P,
    useState: P,
    useDebugValue: P,
    useDeferredValue: P,
    useTransition: P,
    useMutableSource: P,
    useSyncExternalStore: P,
    useId: P,
    unstable_isNewReconciler: !1,
  },
  Oh = {
    readContext: eh,
    useCallback: function (i, e) {
      return (Th().memoizedState = [i, e === void 0 ? null : e]), i;
    },
    useContext: eh,
    useEffect: mi,
    useImperativeHandle: function (i, e, s) {
      return (
        (s = s != null ? s.concat([i]) : null),
        ki(4194308, 4, pi.bind(null, e, i), s)
      );
    },
    useLayoutEffect: function (i, e) {
      return ki(4194308, 4, i, e);
    },
    useInsertionEffect: function (i, e) {
      return ki(4, 2, i, e);
    },
    useMemo: function (i, e) {
      var s = Th();
      return (
        (e = e === void 0 ? null : e), (i = i()), (s.memoizedState = [i, e]), i
      );
    },
    useReducer: function (i, e, s) {
      var o = Th();
      return (
        (e = s !== void 0 ? s(e) : e),
        (o.memoizedState = o.baseState = e),
        (i = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: i,
          lastRenderedState: e,
        }),
        (o.queue = i),
        (i = i.dispatch = xi.bind(null, M, i)),
        [o.memoizedState, i]
      );
    },
    useRef: function (i) {
      var e = Th();
      return (i = { current: i }), (e.memoizedState = i);
    },
    useState: hi,
    useDebugValue: ri,
    useDeferredValue: function (i) {
      return (Th().memoizedState = i);
    },
    useTransition: function () {
      var i = hi(!1),
        e = i[0];
      return (i = vi.bind(null, i[1])), (Th().memoizedState = i), [e, i];
    },
    useMutableSource: function () {},
    useSyncExternalStore: function (i, e, s) {
      var o = M,
        a = Th();
      if (I) {
        if (s === void 0) throw Error(p(407));
        s = s();
      } else {
        if (((s = e()), Q === null)) throw Error(p(349));
        Hh & 30 || di(o, e, s);
      }
      a.memoizedState = s;
      var c = { value: s, getSnapshot: e };
      return (
        (a.queue = c),
        mi(ai.bind(null, o, c, i), [i]),
        (o.flags |= 2048),
        bi(9, ci.bind(null, o, c, s, e), void 0, null),
        s
      );
    },
    useId: function () {
      var i = Th(),
        e = Q.identifierPrefix;
      if (I) {
        var s = sg,
          o = rg;
        (s = (o & ~(1 << (32 - oc(o) - 1))).toString(32) + s),
          (e = ":" + e + "R" + s),
          (s = Kh++),
          0 < s && (e += "H" + s.toString(32)),
          (e += ":");
      } else (s = Lh++), (e = ":" + e + "r" + s.toString(32) + ":");
      return (i.memoizedState = e);
    },
    unstable_isNewReconciler: !1,
  },
  Ph = {
    readContext: eh,
    useCallback: si,
    useContext: eh,
    useEffect: $h,
    useImperativeHandle: qi,
    useInsertionEffect: ni,
    useLayoutEffect: oi,
    useMemo: ti,
    useReducer: Wh,
    useRef: ji,
    useState: function () {
      return Wh(Vh);
    },
    useDebugValue: ri,
    useDeferredValue: function (i) {
      var e = Uh();
      return ui(e, N.memoizedState, i);
    },
    useTransition: function () {
      var i = Wh(Vh)[0],
        e = Uh().memoizedState;
      return [i, e];
    },
    useMutableSource: Yh,
    useSyncExternalStore: Zh,
    useId: wi,
    unstable_isNewReconciler: !1,
  },
  Qh = {
    readContext: eh,
    useCallback: si,
    useContext: eh,
    useEffect: $h,
    useImperativeHandle: qi,
    useInsertionEffect: ni,
    useLayoutEffect: oi,
    useMemo: ti,
    useReducer: Xh,
    useRef: ji,
    useState: function () {
      return Xh(Vh);
    },
    useDebugValue: ri,
    useDeferredValue: function (i) {
      var e = Uh();
      return N === null ? (e.memoizedState = i) : ui(e, N.memoizedState, i);
    },
    useTransition: function () {
      var i = Xh(Vh)[0],
        e = Uh().memoizedState;
      return [i, e];
    },
    useMutableSource: Yh,
    useSyncExternalStore: Zh,
    useId: wi,
    unstable_isNewReconciler: !1,
  };
function Ci(i, e) {
  if (i && i.defaultProps) {
    (e = A({}, e)), (i = i.defaultProps);
    for (var s in i) e[s] === void 0 && (e[s] = i[s]);
    return e;
  }
  return e;
}
function Di(i, e, s, o) {
  (e = i.memoizedState),
    (s = s(o, e)),
    (s = s == null ? e : A({}, e, s)),
    (i.memoizedState = s),
    i.lanes === 0 && (i.updateQueue.baseState = s);
}
var Ei = {
  isMounted: function (i) {
    return (i = i._reactInternals) ? Vb(i) === i : !1;
  },
  enqueueSetState: function (i, e, s) {
    i = i._reactInternals;
    var o = R(),
      a = yi(i),
      c = mh(o, a);
    (c.payload = e),
      s != null && (c.callback = s),
      (e = nh(i, c, a)),
      e !== null && (gi(e, i, a, o), oh(e, i, a));
  },
  enqueueReplaceState: function (i, e, s) {
    i = i._reactInternals;
    var o = R(),
      a = yi(i),
      c = mh(o, a);
    (c.tag = 1),
      (c.payload = e),
      s != null && (c.callback = s),
      (e = nh(i, c, a)),
      e !== null && (gi(e, i, a, o), oh(e, i, a));
  },
  enqueueForceUpdate: function (i, e) {
    i = i._reactInternals;
    var s = R(),
      o = yi(i),
      a = mh(s, o);
    (a.tag = 2),
      e != null && (a.callback = e),
      (e = nh(i, a, o)),
      e !== null && (gi(e, i, o, s), oh(e, i, o));
  },
};
function Fi(i, e, s, o, a, c, d) {
  return (
    (i = i.stateNode),
    typeof i.shouldComponentUpdate == "function"
      ? i.shouldComponentUpdate(o, c, d)
      : e.prototype && e.prototype.isPureReactComponent
      ? !Ie(s, o) || !Ie(a, c)
      : !0
  );
}
function Gi(i, e, s) {
  var o = !1,
    a = Vf,
    c = e.contextType;
  return (
    typeof c == "object" && c !== null
      ? (c = eh(c))
      : ((a = Zf(e) ? Xf : H.current),
        (o = e.contextTypes),
        (c = (o = o != null) ? Yf(i, a) : Vf)),
    (e = new e(s, c)),
    (i.memoizedState = e.state !== null && e.state !== void 0 ? e.state : null),
    (e.updater = Ei),
    (i.stateNode = e),
    (e._reactInternals = i),
    o &&
      ((i = i.stateNode),
      (i.__reactInternalMemoizedUnmaskedChildContext = a),
      (i.__reactInternalMemoizedMaskedChildContext = c)),
    e
  );
}
function Hi(i, e, s, o) {
  (i = e.state),
    typeof e.componentWillReceiveProps == "function" &&
      e.componentWillReceiveProps(s, o),
    typeof e.UNSAFE_componentWillReceiveProps == "function" &&
      e.UNSAFE_componentWillReceiveProps(s, o),
    e.state !== i && Ei.enqueueReplaceState(e, e.state, null);
}
function Ii(i, e, s, o) {
  var a = i.stateNode;
  (a.props = s), (a.state = i.memoizedState), (a.refs = {}), kh(i);
  var c = e.contextType;
  typeof c == "object" && c !== null
    ? (a.context = eh(c))
    : ((c = Zf(e) ? Xf : H.current), (a.context = Yf(i, c))),
    (a.state = i.memoizedState),
    (c = e.getDerivedStateFromProps),
    typeof c == "function" && (Di(i, e, c, s), (a.state = i.memoizedState)),
    typeof e.getDerivedStateFromProps == "function" ||
      typeof a.getSnapshotBeforeUpdate == "function" ||
      (typeof a.UNSAFE_componentWillMount != "function" &&
        typeof a.componentWillMount != "function") ||
      ((e = a.state),
      typeof a.componentWillMount == "function" && a.componentWillMount(),
      typeof a.UNSAFE_componentWillMount == "function" &&
        a.UNSAFE_componentWillMount(),
      e !== a.state && Ei.enqueueReplaceState(a, a.state, null),
      qh(i, s, a, o),
      (a.state = i.memoizedState)),
    typeof a.componentDidMount == "function" && (i.flags |= 4194308);
}
function Ji(i, e) {
  try {
    var s = "",
      o = e;
    do (s += Pa(o)), (o = o.return);
    while (o);
    var a = s;
  } catch (c) {
    a =
      `
Error generating stack: ` +
      c.message +
      `
` +
      c.stack;
  }
  return { value: i, source: e, stack: a, digest: null };
}
function Ki(i, e, s) {
  return { value: i, source: null, stack: s ?? null, digest: e ?? null };
}
function Li(i, e) {
  try {
    console.error(e.value);
  } catch (s) {
    setTimeout(function () {
      throw s;
    });
  }
}
var Mi = typeof WeakMap == "function" ? WeakMap : Map;
function Ni(i, e, s) {
  (s = mh(-1, s)), (s.tag = 3), (s.payload = { element: null });
  var o = e.value;
  return (
    (s.callback = function () {
      Oi || ((Oi = !0), (Pi = o)), Li(i, e);
    }),
    s
  );
}
function Qi(i, e, s) {
  (s = mh(-1, s)), (s.tag = 3);
  var o = i.type.getDerivedStateFromError;
  if (typeof o == "function") {
    var a = e.value;
    (s.payload = function () {
      return o(a);
    }),
      (s.callback = function () {
        Li(i, e);
      });
  }
  var c = i.stateNode;
  return (
    c !== null &&
      typeof c.componentDidCatch == "function" &&
      (s.callback = function () {
        Li(i, e),
          typeof o != "function" &&
            (Ri === null ? (Ri = new Set([this])) : Ri.add(this));
        var d = e.stack;
        this.componentDidCatch(e.value, {
          componentStack: d !== null ? d : "",
        });
      }),
    s
  );
}
function Si(i, e, s) {
  var o = i.pingCache;
  if (o === null) {
    o = i.pingCache = new Mi();
    var a = new Set();
    o.set(e, a);
  } else (a = o.get(e)), a === void 0 && ((a = new Set()), o.set(e, a));
  a.has(s) || (a.add(s), (i = Ti.bind(null, i, e, s)), e.then(i, i));
}
function Ui(i) {
  do {
    var e;
    if (
      ((e = i.tag === 13) &&
        ((e = i.memoizedState), (e = e !== null ? e.dehydrated !== null : !0)),
      e)
    )
      return i;
    i = i.return;
  } while (i !== null);
  return null;
}
function Vi(i, e, s, o, a) {
  return i.mode & 1
    ? ((i.flags |= 65536), (i.lanes = a), i)
    : (i === e
        ? (i.flags |= 65536)
        : ((i.flags |= 128),
          (s.flags |= 131072),
          (s.flags &= -52805),
          s.tag === 1 &&
            (s.alternate === null
              ? (s.tag = 17)
              : ((e = mh(-1, 1)), (e.tag = 2), nh(s, e, 1))),
          (s.lanes |= 1)),
      i);
}
var Wi = ua.ReactCurrentOwner,
  dh = !1;
function Xi(i, e, s, o) {
  e.child = i === null ? Vg(e, null, s, o) : Ug(e, i.child, s, o);
}
function Yi(i, e, s, o, a) {
  s = s.render;
  var c = e.ref;
  return (
    ch(e, a),
    (o = Nh(i, e, s, o, c, a)),
    (s = Sh()),
    i !== null && !dh
      ? ((e.updateQueue = i.updateQueue),
        (e.flags &= -2053),
        (i.lanes &= ~a),
        Zi(i, e, a))
      : (I && s && vg(e), (e.flags |= 1), Xi(i, e, o, a), e.child)
  );
}
function $i(i, e, s, o, a) {
  if (i === null) {
    var c = s.type;
    return typeof c == "function" &&
      !aj(c) &&
      c.defaultProps === void 0 &&
      s.compare === null &&
      s.defaultProps === void 0
      ? ((e.tag = 15), (e.type = c), bj(i, e, c, o, a))
      : ((i = Rg(s.type, null, o, e, e.mode, a)),
        (i.ref = e.ref),
        (i.return = e),
        (e.child = i));
  }
  if (((c = i.child), !(i.lanes & a))) {
    var d = c.memoizedProps;
    if (
      ((s = s.compare), (s = s !== null ? s : Ie), s(d, o) && i.ref === e.ref)
    )
      return Zi(i, e, a);
  }
  return (
    (e.flags |= 1),
    (i = Pg(c, o)),
    (i.ref = e.ref),
    (i.return = e),
    (e.child = i)
  );
}
function bj(i, e, s, o, a) {
  if (i !== null) {
    var c = i.memoizedProps;
    if (Ie(c, o) && i.ref === e.ref)
      if (((dh = !1), (e.pendingProps = o = c), (i.lanes & a) !== 0))
        i.flags & 131072 && (dh = !0);
      else return (e.lanes = i.lanes), Zi(i, e, a);
  }
  return cj(i, e, s, o, a);
}
function dj(i, e, s) {
  var o = e.pendingProps,
    a = o.children,
    c = i !== null ? i.memoizedState : null;
  if (o.mode === "hidden")
    if (!(e.mode & 1))
      (e.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        G(ej, fj),
        (fj |= s);
    else {
      if (!(s & 1073741824))
        return (
          (i = c !== null ? c.baseLanes | s : s),
          (e.lanes = e.childLanes = 1073741824),
          (e.memoizedState = {
            baseLanes: i,
            cachePool: null,
            transitions: null,
          }),
          (e.updateQueue = null),
          G(ej, fj),
          (fj |= i),
          null
        );
      (e.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        (o = c !== null ? c.baseLanes : s),
        G(ej, fj),
        (fj |= o);
    }
  else
    c !== null ? ((o = c.baseLanes | s), (e.memoizedState = null)) : (o = s),
      G(ej, fj),
      (fj |= o);
  return Xi(i, e, a, s), e.child;
}
function gj(i, e) {
  var s = e.ref;
  ((i === null && s !== null) || (i !== null && i.ref !== s)) &&
    ((e.flags |= 512), (e.flags |= 2097152));
}
function cj(i, e, s, o, a) {
  var c = Zf(s) ? Xf : H.current;
  return (
    (c = Yf(e, c)),
    ch(e, a),
    (s = Nh(i, e, s, o, c, a)),
    (o = Sh()),
    i !== null && !dh
      ? ((e.updateQueue = i.updateQueue),
        (e.flags &= -2053),
        (i.lanes &= ~a),
        Zi(i, e, a))
      : (I && o && vg(e), (e.flags |= 1), Xi(i, e, s, a), e.child)
  );
}
function hj(i, e, s, o, a) {
  if (Zf(s)) {
    var c = !0;
    cg(e);
  } else c = !1;
  if ((ch(e, a), e.stateNode === null))
    ij(i, e), Gi(e, s, o), Ii(e, s, o, a), (o = !0);
  else if (i === null) {
    var d = e.stateNode,
      h = e.memoizedProps;
    d.props = h;
    var g = d.context,
      b = s.contextType;
    typeof b == "object" && b !== null
      ? (b = eh(b))
      : ((b = Zf(s) ? Xf : H.current), (b = Yf(e, b)));
    var j = s.getDerivedStateFromProps,
      _ =
        typeof j == "function" ||
        typeof d.getSnapshotBeforeUpdate == "function";
    _ ||
      (typeof d.UNSAFE_componentWillReceiveProps != "function" &&
        typeof d.componentWillReceiveProps != "function") ||
      ((h !== o || g !== b) && Hi(e, d, o, b)),
      (jh = !1);
    var $ = e.memoizedState;
    (d.state = $),
      qh(e, o, d, a),
      (g = e.memoizedState),
      h !== o || $ !== g || Wf.current || jh
        ? (typeof j == "function" && (Di(e, s, j, o), (g = e.memoizedState)),
          (h = jh || Fi(e, s, h, o, $, g, b))
            ? (_ ||
                (typeof d.UNSAFE_componentWillMount != "function" &&
                  typeof d.componentWillMount != "function") ||
                (typeof d.componentWillMount == "function" &&
                  d.componentWillMount(),
                typeof d.UNSAFE_componentWillMount == "function" &&
                  d.UNSAFE_componentWillMount()),
              typeof d.componentDidMount == "function" && (e.flags |= 4194308))
            : (typeof d.componentDidMount == "function" && (e.flags |= 4194308),
              (e.memoizedProps = o),
              (e.memoizedState = g)),
          (d.props = o),
          (d.state = g),
          (d.context = b),
          (o = h))
        : (typeof d.componentDidMount == "function" && (e.flags |= 4194308),
          (o = !1));
  } else {
    (d = e.stateNode),
      lh(i, e),
      (h = e.memoizedProps),
      (b = e.type === e.elementType ? h : Ci(e.type, h)),
      (d.props = b),
      (_ = e.pendingProps),
      ($ = d.context),
      (g = s.contextType),
      typeof g == "object" && g !== null
        ? (g = eh(g))
        : ((g = Zf(s) ? Xf : H.current), (g = Yf(e, g)));
    var _e = s.getDerivedStateFromProps;
    (j =
      typeof _e == "function" ||
      typeof d.getSnapshotBeforeUpdate == "function") ||
      (typeof d.UNSAFE_componentWillReceiveProps != "function" &&
        typeof d.componentWillReceiveProps != "function") ||
      ((h !== _ || $ !== g) && Hi(e, d, o, g)),
      (jh = !1),
      ($ = e.memoizedState),
      (d.state = $),
      qh(e, o, d, a);
    var nt = e.memoizedState;
    h !== _ || $ !== nt || Wf.current || jh
      ? (typeof _e == "function" && (Di(e, s, _e, o), (nt = e.memoizedState)),
        (b = jh || Fi(e, s, b, o, $, nt, g) || !1)
          ? (j ||
              (typeof d.UNSAFE_componentWillUpdate != "function" &&
                typeof d.componentWillUpdate != "function") ||
              (typeof d.componentWillUpdate == "function" &&
                d.componentWillUpdate(o, nt, g),
              typeof d.UNSAFE_componentWillUpdate == "function" &&
                d.UNSAFE_componentWillUpdate(o, nt, g)),
            typeof d.componentDidUpdate == "function" && (e.flags |= 4),
            typeof d.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024))
          : (typeof d.componentDidUpdate != "function" ||
              (h === i.memoizedProps && $ === i.memoizedState) ||
              (e.flags |= 4),
            typeof d.getSnapshotBeforeUpdate != "function" ||
              (h === i.memoizedProps && $ === i.memoizedState) ||
              (e.flags |= 1024),
            (e.memoizedProps = o),
            (e.memoizedState = nt)),
        (d.props = o),
        (d.state = nt),
        (d.context = g),
        (o = b))
      : (typeof d.componentDidUpdate != "function" ||
          (h === i.memoizedProps && $ === i.memoizedState) ||
          (e.flags |= 4),
        typeof d.getSnapshotBeforeUpdate != "function" ||
          (h === i.memoizedProps && $ === i.memoizedState) ||
          (e.flags |= 1024),
        (o = !1));
  }
  return jj(i, e, s, o, c, a);
}
function jj(i, e, s, o, a, c) {
  gj(i, e);
  var d = (e.flags & 128) !== 0;
  if (!o && !d) return a && dg(e, s, !1), Zi(i, e, c);
  (o = e.stateNode), (Wi.current = e);
  var h =
    d && typeof s.getDerivedStateFromError != "function" ? null : o.render();
  return (
    (e.flags |= 1),
    i !== null && d
      ? ((e.child = Ug(e, i.child, null, c)), (e.child = Ug(e, null, h, c)))
      : Xi(i, e, h, c),
    (e.memoizedState = o.state),
    a && dg(e, s, !0),
    e.child
  );
}
function kj(i) {
  var e = i.stateNode;
  e.pendingContext
    ? ag(i, e.pendingContext, e.pendingContext !== e.context)
    : e.context && ag(i, e.context, !1),
    yh(i, e.containerInfo);
}
function lj(i, e, s, o, a) {
  return Ig(), Jg(a), (e.flags |= 256), Xi(i, e, s, o), e.child;
}
var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
function nj(i) {
  return { baseLanes: i, cachePool: null, transitions: null };
}
function oj(i, e, s) {
  var o = e.pendingProps,
    a = L.current,
    c = !1,
    d = (e.flags & 128) !== 0,
    h;
  if (
    ((h = d) ||
      (h = i !== null && i.memoizedState === null ? !1 : (a & 2) !== 0),
    h
      ? ((c = !0), (e.flags &= -129))
      : (i === null || i.memoizedState !== null) && (a |= 1),
    G(L, a & 1),
    i === null)
  )
    return (
      Eg(e),
      (i = e.memoizedState),
      i !== null && ((i = i.dehydrated), i !== null)
        ? (e.mode & 1
            ? i.data === "$!"
              ? (e.lanes = 8)
              : (e.lanes = 1073741824)
            : (e.lanes = 1),
          null)
        : ((d = o.children),
          (i = o.fallback),
          c
            ? ((o = e.mode),
              (c = e.child),
              (d = { mode: "hidden", children: d }),
              !(o & 1) && c !== null
                ? ((c.childLanes = 0), (c.pendingProps = d))
                : (c = pj(d, o, 0, null)),
              (i = Tg(i, o, s, null)),
              (c.return = e),
              (i.return = e),
              (c.sibling = i),
              (e.child = c),
              (e.child.memoizedState = nj(s)),
              (e.memoizedState = mj),
              i)
            : qj(e, d))
    );
  if (((a = i.memoizedState), a !== null && ((h = a.dehydrated), h !== null)))
    return rj(i, e, d, o, h, a, s);
  if (c) {
    (c = o.fallback), (d = e.mode), (a = i.child), (h = a.sibling);
    var g = { mode: "hidden", children: o.children };
    return (
      !(d & 1) && e.child !== a
        ? ((o = e.child),
          (o.childLanes = 0),
          (o.pendingProps = g),
          (e.deletions = null))
        : ((o = Pg(a, g)), (o.subtreeFlags = a.subtreeFlags & 14680064)),
      h !== null ? (c = Pg(h, c)) : ((c = Tg(c, d, s, null)), (c.flags |= 2)),
      (c.return = e),
      (o.return = e),
      (o.sibling = c),
      (e.child = o),
      (o = c),
      (c = e.child),
      (d = i.child.memoizedState),
      (d =
        d === null
          ? nj(s)
          : {
              baseLanes: d.baseLanes | s,
              cachePool: null,
              transitions: d.transitions,
            }),
      (c.memoizedState = d),
      (c.childLanes = i.childLanes & ~s),
      (e.memoizedState = mj),
      o
    );
  }
  return (
    (c = i.child),
    (i = c.sibling),
    (o = Pg(c, { mode: "visible", children: o.children })),
    !(e.mode & 1) && (o.lanes = s),
    (o.return = e),
    (o.sibling = null),
    i !== null &&
      ((s = e.deletions),
      s === null ? ((e.deletions = [i]), (e.flags |= 16)) : s.push(i)),
    (e.child = o),
    (e.memoizedState = null),
    o
  );
}
function qj(i, e) {
  return (
    (e = pj({ mode: "visible", children: e }, i.mode, 0, null)),
    (e.return = i),
    (i.child = e)
  );
}
function sj(i, e, s, o) {
  return (
    o !== null && Jg(o),
    Ug(e, i.child, null, s),
    (i = qj(e, e.pendingProps.children)),
    (i.flags |= 2),
    (e.memoizedState = null),
    i
  );
}
function rj(i, e, s, o, a, c, d) {
  if (s)
    return e.flags & 256
      ? ((e.flags &= -257), (o = Ki(Error(p(422)))), sj(i, e, d, o))
      : e.memoizedState !== null
      ? ((e.child = i.child), (e.flags |= 128), null)
      : ((c = o.fallback),
        (a = e.mode),
        (o = pj({ mode: "visible", children: o.children }, a, 0, null)),
        (c = Tg(c, a, d, null)),
        (c.flags |= 2),
        (o.return = e),
        (c.return = e),
        (o.sibling = c),
        (e.child = o),
        e.mode & 1 && Ug(e, i.child, null, d),
        (e.child.memoizedState = nj(d)),
        (e.memoizedState = mj),
        c);
  if (!(e.mode & 1)) return sj(i, e, d, null);
  if (a.data === "$!") {
    if (((o = a.nextSibling && a.nextSibling.dataset), o)) var h = o.dgst;
    return (o = h), (c = Error(p(419))), (o = Ki(c, o, void 0)), sj(i, e, d, o);
  }
  if (((h = (d & i.childLanes) !== 0), dh || h)) {
    if (((o = Q), o !== null)) {
      switch (d & -d) {
        case 4:
          a = 2;
          break;
        case 16:
          a = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          a = 32;
          break;
        case 536870912:
          a = 268435456;
          break;
        default:
          a = 0;
      }
      (a = a & (o.suspendedLanes | d) ? 0 : a),
        a !== 0 &&
          a !== c.retryLane &&
          ((c.retryLane = a), ih(i, a), gi(o, i, a, -1));
    }
    return tj(), (o = Ki(Error(p(421)))), sj(i, e, d, o);
  }
  return a.data === "$?"
    ? ((e.flags |= 128),
      (e.child = i.child),
      (e = uj.bind(null, i)),
      (a._reactRetry = e),
      null)
    : ((i = c.treeContext),
      (yg = Lf(a.nextSibling)),
      (xg = e),
      (I = !0),
      (zg = null),
      i !== null &&
        ((og[pg++] = rg),
        (og[pg++] = sg),
        (og[pg++] = qg),
        (rg = i.id),
        (sg = i.overflow),
        (qg = e)),
      (e = qj(e, o.children)),
      (e.flags |= 4096),
      e);
}
function vj(i, e, s) {
  i.lanes |= e;
  var o = i.alternate;
  o !== null && (o.lanes |= e), bh(i.return, e, s);
}
function wj(i, e, s, o, a) {
  var c = i.memoizedState;
  c === null
    ? (i.memoizedState = {
        isBackwards: e,
        rendering: null,
        renderingStartTime: 0,
        last: o,
        tail: s,
        tailMode: a,
      })
    : ((c.isBackwards = e),
      (c.rendering = null),
      (c.renderingStartTime = 0),
      (c.last = o),
      (c.tail = s),
      (c.tailMode = a));
}
function xj(i, e, s) {
  var o = e.pendingProps,
    a = o.revealOrder,
    c = o.tail;
  if ((Xi(i, e, o.children, s), (o = L.current), o & 2))
    (o = (o & 1) | 2), (e.flags |= 128);
  else {
    if (i !== null && i.flags & 128)
      e: for (i = e.child; i !== null; ) {
        if (i.tag === 13) i.memoizedState !== null && vj(i, s, e);
        else if (i.tag === 19) vj(i, s, e);
        else if (i.child !== null) {
          (i.child.return = i), (i = i.child);
          continue;
        }
        if (i === e) break e;
        for (; i.sibling === null; ) {
          if (i.return === null || i.return === e) break e;
          i = i.return;
        }
        (i.sibling.return = i.return), (i = i.sibling);
      }
    o &= 1;
  }
  if ((G(L, o), !(e.mode & 1))) e.memoizedState = null;
  else
    switch (a) {
      case "forwards":
        for (s = e.child, a = null; s !== null; )
          (i = s.alternate),
            i !== null && Ch(i) === null && (a = s),
            (s = s.sibling);
        (s = a),
          s === null
            ? ((a = e.child), (e.child = null))
            : ((a = s.sibling), (s.sibling = null)),
          wj(e, !1, a, s, c);
        break;
      case "backwards":
        for (s = null, a = e.child, e.child = null; a !== null; ) {
          if (((i = a.alternate), i !== null && Ch(i) === null)) {
            e.child = a;
            break;
          }
          (i = a.sibling), (a.sibling = s), (s = a), (a = i);
        }
        wj(e, !0, s, null, c);
        break;
      case "together":
        wj(e, !1, null, null, void 0);
        break;
      default:
        e.memoizedState = null;
    }
  return e.child;
}
function ij(i, e) {
  !(e.mode & 1) &&
    i !== null &&
    ((i.alternate = null), (e.alternate = null), (e.flags |= 2));
}
function Zi(i, e, s) {
  if (
    (i !== null && (e.dependencies = i.dependencies),
    (rh |= e.lanes),
    !(s & e.childLanes))
  )
    return null;
  if (i !== null && e.child !== i.child) throw Error(p(153));
  if (e.child !== null) {
    for (
      i = e.child, s = Pg(i, i.pendingProps), e.child = s, s.return = e;
      i.sibling !== null;

    )
      (i = i.sibling), (s = s.sibling = Pg(i, i.pendingProps)), (s.return = e);
    s.sibling = null;
  }
  return e.child;
}
function yj(i, e, s) {
  switch (e.tag) {
    case 3:
      kj(e), Ig();
      break;
    case 5:
      Ah(e);
      break;
    case 1:
      Zf(e.type) && cg(e);
      break;
    case 4:
      yh(e, e.stateNode.containerInfo);
      break;
    case 10:
      var o = e.type._context,
        a = e.memoizedProps.value;
      G(Wg, o._currentValue), (o._currentValue = a);
      break;
    case 13:
      if (((o = e.memoizedState), o !== null))
        return o.dehydrated !== null
          ? (G(L, L.current & 1), (e.flags |= 128), null)
          : s & e.child.childLanes
          ? oj(i, e, s)
          : (G(L, L.current & 1),
            (i = Zi(i, e, s)),
            i !== null ? i.sibling : null);
      G(L, L.current & 1);
      break;
    case 19:
      if (((o = (s & e.childLanes) !== 0), i.flags & 128)) {
        if (o) return xj(i, e, s);
        e.flags |= 128;
      }
      if (
        ((a = e.memoizedState),
        a !== null &&
          ((a.rendering = null), (a.tail = null), (a.lastEffect = null)),
        G(L, L.current),
        o)
      )
        break;
      return null;
    case 22:
    case 23:
      return (e.lanes = 0), dj(i, e, s);
  }
  return Zi(i, e, s);
}
var zj, Aj, Bj, Cj;
zj = function (i, e) {
  for (var s = e.child; s !== null; ) {
    if (s.tag === 5 || s.tag === 6) i.appendChild(s.stateNode);
    else if (s.tag !== 4 && s.child !== null) {
      (s.child.return = s), (s = s.child);
      continue;
    }
    if (s === e) break;
    for (; s.sibling === null; ) {
      if (s.return === null || s.return === e) return;
      s = s.return;
    }
    (s.sibling.return = s.return), (s = s.sibling);
  }
};
Aj = function () {};
Bj = function (i, e, s, o) {
  var a = i.memoizedProps;
  if (a !== o) {
    (i = e.stateNode), xh(uh.current);
    var c = null;
    switch (s) {
      case "input":
        (a = Ya(i, a)), (o = Ya(i, o)), (c = []);
        break;
      case "select":
        (a = A({}, a, { value: void 0 })),
          (o = A({}, o, { value: void 0 })),
          (c = []);
        break;
      case "textarea":
        (a = gb(i, a)), (o = gb(i, o)), (c = []);
        break;
      default:
        typeof a.onClick != "function" &&
          typeof o.onClick == "function" &&
          (i.onclick = Bf);
    }
    ub(s, o);
    var d;
    s = null;
    for (b in a)
      if (!o.hasOwnProperty(b) && a.hasOwnProperty(b) && a[b] != null)
        if (b === "style") {
          var h = a[b];
          for (d in h) h.hasOwnProperty(d) && (s || (s = {}), (s[d] = ""));
        } else
          b !== "dangerouslySetInnerHTML" &&
            b !== "children" &&
            b !== "suppressContentEditableWarning" &&
            b !== "suppressHydrationWarning" &&
            b !== "autoFocus" &&
            (ea.hasOwnProperty(b)
              ? c || (c = [])
              : (c = c || []).push(b, null));
    for (b in o) {
      var g = o[b];
      if (
        ((h = a != null ? a[b] : void 0),
        o.hasOwnProperty(b) && g !== h && (g != null || h != null))
      )
        if (b === "style")
          if (h) {
            for (d in h)
              !h.hasOwnProperty(d) ||
                (g && g.hasOwnProperty(d)) ||
                (s || (s = {}), (s[d] = ""));
            for (d in g)
              g.hasOwnProperty(d) &&
                h[d] !== g[d] &&
                (s || (s = {}), (s[d] = g[d]));
          } else s || (c || (c = []), c.push(b, s)), (s = g);
        else
          b === "dangerouslySetInnerHTML"
            ? ((g = g ? g.__html : void 0),
              (h = h ? h.__html : void 0),
              g != null && h !== g && (c = c || []).push(b, g))
            : b === "children"
            ? (typeof g != "string" && typeof g != "number") ||
              (c = c || []).push(b, "" + g)
            : b !== "suppressContentEditableWarning" &&
              b !== "suppressHydrationWarning" &&
              (ea.hasOwnProperty(b)
                ? (g != null && b === "onScroll" && D("scroll", i),
                  c || h === g || (c = []))
                : (c = c || []).push(b, g));
    }
    s && (c = c || []).push("style", s);
    var b = c;
    (e.updateQueue = b) && (e.flags |= 4);
  }
};
Cj = function (i, e, s, o) {
  s !== o && (e.flags |= 4);
};
function Dj(i, e) {
  if (!I)
    switch (i.tailMode) {
      case "hidden":
        e = i.tail;
        for (var s = null; e !== null; )
          e.alternate !== null && (s = e), (e = e.sibling);
        s === null ? (i.tail = null) : (s.sibling = null);
        break;
      case "collapsed":
        s = i.tail;
        for (var o = null; s !== null; )
          s.alternate !== null && (o = s), (s = s.sibling);
        o === null
          ? e || i.tail === null
            ? (i.tail = null)
            : (i.tail.sibling = null)
          : (o.sibling = null);
    }
}
function S(i) {
  var e = i.alternate !== null && i.alternate.child === i.child,
    s = 0,
    o = 0;
  if (e)
    for (var a = i.child; a !== null; )
      (s |= a.lanes | a.childLanes),
        (o |= a.subtreeFlags & 14680064),
        (o |= a.flags & 14680064),
        (a.return = i),
        (a = a.sibling);
  else
    for (a = i.child; a !== null; )
      (s |= a.lanes | a.childLanes),
        (o |= a.subtreeFlags),
        (o |= a.flags),
        (a.return = i),
        (a = a.sibling);
  return (i.subtreeFlags |= o), (i.childLanes = s), e;
}
function Ej(i, e, s) {
  var o = e.pendingProps;
  switch ((wg(e), e.tag)) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return S(e), null;
    case 1:
      return Zf(e.type) && $f(), S(e), null;
    case 3:
      return (
        (o = e.stateNode),
        zh(),
        E(Wf),
        E(H),
        Eh(),
        o.pendingContext &&
          ((o.context = o.pendingContext), (o.pendingContext = null)),
        (i === null || i.child === null) &&
          (Gg(e)
            ? (e.flags |= 4)
            : i === null ||
              (i.memoizedState.isDehydrated && !(e.flags & 256)) ||
              ((e.flags |= 1024), zg !== null && (Fj(zg), (zg = null)))),
        Aj(i, e),
        S(e),
        null
      );
    case 5:
      Bh(e);
      var a = xh(wh.current);
      if (((s = e.type), i !== null && e.stateNode != null))
        Bj(i, e, s, o, a),
          i.ref !== e.ref && ((e.flags |= 512), (e.flags |= 2097152));
      else {
        if (!o) {
          if (e.stateNode === null) throw Error(p(166));
          return S(e), null;
        }
        if (((i = xh(uh.current)), Gg(e))) {
          (o = e.stateNode), (s = e.type);
          var c = e.memoizedProps;
          switch (((o[Of] = e), (o[Pf] = c), (i = (e.mode & 1) !== 0), s)) {
            case "dialog":
              D("cancel", o), D("close", o);
              break;
            case "iframe":
            case "object":
            case "embed":
              D("load", o);
              break;
            case "video":
            case "audio":
              for (a = 0; a < lf.length; a++) D(lf[a], o);
              break;
            case "source":
              D("error", o);
              break;
            case "img":
            case "image":
            case "link":
              D("error", o), D("load", o);
              break;
            case "details":
              D("toggle", o);
              break;
            case "input":
              Za(o, c), D("invalid", o);
              break;
            case "select":
              (o._wrapperState = { wasMultiple: !!c.multiple }),
                D("invalid", o);
              break;
            case "textarea":
              hb(o, c), D("invalid", o);
          }
          ub(s, c), (a = null);
          for (var d in c)
            if (c.hasOwnProperty(d)) {
              var h = c[d];
              d === "children"
                ? typeof h == "string"
                  ? o.textContent !== h &&
                    (c.suppressHydrationWarning !== !0 &&
                      Af(o.textContent, h, i),
                    (a = ["children", h]))
                  : typeof h == "number" &&
                    o.textContent !== "" + h &&
                    (c.suppressHydrationWarning !== !0 &&
                      Af(o.textContent, h, i),
                    (a = ["children", "" + h]))
                : ea.hasOwnProperty(d) &&
                  h != null &&
                  d === "onScroll" &&
                  D("scroll", o);
            }
          switch (s) {
            case "input":
              Va(o), db(o, c, !0);
              break;
            case "textarea":
              Va(o), jb(o);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof c.onClick == "function" && (o.onclick = Bf);
          }
          (o = a), (e.updateQueue = o), o !== null && (e.flags |= 4);
        } else {
          (d = a.nodeType === 9 ? a : a.ownerDocument),
            i === "http://www.w3.org/1999/xhtml" && (i = kb(s)),
            i === "http://www.w3.org/1999/xhtml"
              ? s === "script"
                ? ((i = d.createElement("div")),
                  (i.innerHTML = "<script></script>"),
                  (i = i.removeChild(i.firstChild)))
                : typeof o.is == "string"
                ? (i = d.createElement(s, { is: o.is }))
                : ((i = d.createElement(s)),
                  s === "select" &&
                    ((d = i),
                    o.multiple
                      ? (d.multiple = !0)
                      : o.size && (d.size = o.size)))
              : (i = d.createElementNS(i, s)),
            (i[Of] = e),
            (i[Pf] = o),
            zj(i, e, !1, !1),
            (e.stateNode = i);
          e: {
            switch (((d = vb(s, o)), s)) {
              case "dialog":
                D("cancel", i), D("close", i), (a = o);
                break;
              case "iframe":
              case "object":
              case "embed":
                D("load", i), (a = o);
                break;
              case "video":
              case "audio":
                for (a = 0; a < lf.length; a++) D(lf[a], i);
                a = o;
                break;
              case "source":
                D("error", i), (a = o);
                break;
              case "img":
              case "image":
              case "link":
                D("error", i), D("load", i), (a = o);
                break;
              case "details":
                D("toggle", i), (a = o);
                break;
              case "input":
                Za(i, o), (a = Ya(i, o)), D("invalid", i);
                break;
              case "option":
                a = o;
                break;
              case "select":
                (i._wrapperState = { wasMultiple: !!o.multiple }),
                  (a = A({}, o, { value: void 0 })),
                  D("invalid", i);
                break;
              case "textarea":
                hb(i, o), (a = gb(i, o)), D("invalid", i);
                break;
              default:
                a = o;
            }
            ub(s, a), (h = a);
            for (c in h)
              if (h.hasOwnProperty(c)) {
                var g = h[c];
                c === "style"
                  ? sb(i, g)
                  : c === "dangerouslySetInnerHTML"
                  ? ((g = g ? g.__html : void 0), g != null && nb(i, g))
                  : c === "children"
                  ? typeof g == "string"
                    ? (s !== "textarea" || g !== "") && ob(i, g)
                    : typeof g == "number" && ob(i, "" + g)
                  : c !== "suppressContentEditableWarning" &&
                    c !== "suppressHydrationWarning" &&
                    c !== "autoFocus" &&
                    (ea.hasOwnProperty(c)
                      ? g != null && c === "onScroll" && D("scroll", i)
                      : g != null && ta(i, c, g, d));
              }
            switch (s) {
              case "input":
                Va(i), db(i, o, !1);
                break;
              case "textarea":
                Va(i), jb(i);
                break;
              case "option":
                o.value != null && i.setAttribute("value", "" + Sa(o.value));
                break;
              case "select":
                (i.multiple = !!o.multiple),
                  (c = o.value),
                  c != null
                    ? fb(i, !!o.multiple, c, !1)
                    : o.defaultValue != null &&
                      fb(i, !!o.multiple, o.defaultValue, !0);
                break;
              default:
                typeof a.onClick == "function" && (i.onclick = Bf);
            }
            switch (s) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                o = !!o.autoFocus;
                break e;
              case "img":
                o = !0;
                break e;
              default:
                o = !1;
            }
          }
          o && (e.flags |= 4);
        }
        e.ref !== null && ((e.flags |= 512), (e.flags |= 2097152));
      }
      return S(e), null;
    case 6:
      if (i && e.stateNode != null) Cj(i, e, i.memoizedProps, o);
      else {
        if (typeof o != "string" && e.stateNode === null) throw Error(p(166));
        if (((s = xh(wh.current)), xh(uh.current), Gg(e))) {
          if (
            ((o = e.stateNode),
            (s = e.memoizedProps),
            (o[Of] = e),
            (c = o.nodeValue !== s) && ((i = xg), i !== null))
          )
            switch (i.tag) {
              case 3:
                Af(o.nodeValue, s, (i.mode & 1) !== 0);
                break;
              case 5:
                i.memoizedProps.suppressHydrationWarning !== !0 &&
                  Af(o.nodeValue, s, (i.mode & 1) !== 0);
            }
          c && (e.flags |= 4);
        } else
          (o = (s.nodeType === 9 ? s : s.ownerDocument).createTextNode(o)),
            (o[Of] = e),
            (e.stateNode = o);
      }
      return S(e), null;
    case 13:
      if (
        (E(L),
        (o = e.memoizedState),
        i === null ||
          (i.memoizedState !== null && i.memoizedState.dehydrated !== null))
      ) {
        if (I && yg !== null && e.mode & 1 && !(e.flags & 128))
          Hg(), Ig(), (e.flags |= 98560), (c = !1);
        else if (((c = Gg(e)), o !== null && o.dehydrated !== null)) {
          if (i === null) {
            if (!c) throw Error(p(318));
            if (
              ((c = e.memoizedState),
              (c = c !== null ? c.dehydrated : null),
              !c)
            )
              throw Error(p(317));
            c[Of] = e;
          } else
            Ig(), !(e.flags & 128) && (e.memoizedState = null), (e.flags |= 4);
          S(e), (c = !1);
        } else zg !== null && (Fj(zg), (zg = null)), (c = !0);
        if (!c) return e.flags & 65536 ? e : null;
      }
      return e.flags & 128
        ? ((e.lanes = s), e)
        : ((o = o !== null),
          o !== (i !== null && i.memoizedState !== null) &&
            o &&
            ((e.child.flags |= 8192),
            e.mode & 1 &&
              (i === null || L.current & 1 ? T === 0 && (T = 3) : tj())),
          e.updateQueue !== null && (e.flags |= 4),
          S(e),
          null);
    case 4:
      return (
        zh(), Aj(i, e), i === null && sf(e.stateNode.containerInfo), S(e), null
      );
    case 10:
      return ah(e.type._context), S(e), null;
    case 17:
      return Zf(e.type) && $f(), S(e), null;
    case 19:
      if ((E(L), (c = e.memoizedState), c === null)) return S(e), null;
      if (((o = (e.flags & 128) !== 0), (d = c.rendering), d === null))
        if (o) Dj(c, !1);
        else {
          if (T !== 0 || (i !== null && i.flags & 128))
            for (i = e.child; i !== null; ) {
              if (((d = Ch(i)), d !== null)) {
                for (
                  e.flags |= 128,
                    Dj(c, !1),
                    o = d.updateQueue,
                    o !== null && ((e.updateQueue = o), (e.flags |= 4)),
                    e.subtreeFlags = 0,
                    o = s,
                    s = e.child;
                  s !== null;

                )
                  (c = s),
                    (i = o),
                    (c.flags &= 14680066),
                    (d = c.alternate),
                    d === null
                      ? ((c.childLanes = 0),
                        (c.lanes = i),
                        (c.child = null),
                        (c.subtreeFlags = 0),
                        (c.memoizedProps = null),
                        (c.memoizedState = null),
                        (c.updateQueue = null),
                        (c.dependencies = null),
                        (c.stateNode = null))
                      : ((c.childLanes = d.childLanes),
                        (c.lanes = d.lanes),
                        (c.child = d.child),
                        (c.subtreeFlags = 0),
                        (c.deletions = null),
                        (c.memoizedProps = d.memoizedProps),
                        (c.memoizedState = d.memoizedState),
                        (c.updateQueue = d.updateQueue),
                        (c.type = d.type),
                        (i = d.dependencies),
                        (c.dependencies =
                          i === null
                            ? null
                            : {
                                lanes: i.lanes,
                                firstContext: i.firstContext,
                              })),
                    (s = s.sibling);
                return G(L, (L.current & 1) | 2), e.child;
              }
              i = i.sibling;
            }
          c.tail !== null &&
            B() > Gj &&
            ((e.flags |= 128), (o = !0), Dj(c, !1), (e.lanes = 4194304));
        }
      else {
        if (!o)
          if (((i = Ch(d)), i !== null)) {
            if (
              ((e.flags |= 128),
              (o = !0),
              (s = i.updateQueue),
              s !== null && ((e.updateQueue = s), (e.flags |= 4)),
              Dj(c, !0),
              c.tail === null && c.tailMode === "hidden" && !d.alternate && !I)
            )
              return S(e), null;
          } else
            2 * B() - c.renderingStartTime > Gj &&
              s !== 1073741824 &&
              ((e.flags |= 128), (o = !0), Dj(c, !1), (e.lanes = 4194304));
        c.isBackwards
          ? ((d.sibling = e.child), (e.child = d))
          : ((s = c.last),
            s !== null ? (s.sibling = d) : (e.child = d),
            (c.last = d));
      }
      return c.tail !== null
        ? ((e = c.tail),
          (c.rendering = e),
          (c.tail = e.sibling),
          (c.renderingStartTime = B()),
          (e.sibling = null),
          (s = L.current),
          G(L, o ? (s & 1) | 2 : s & 1),
          e)
        : (S(e), null);
    case 22:
    case 23:
      return (
        Hj(),
        (o = e.memoizedState !== null),
        i !== null && (i.memoizedState !== null) !== o && (e.flags |= 8192),
        o && e.mode & 1
          ? fj & 1073741824 && (S(e), e.subtreeFlags & 6 && (e.flags |= 8192))
          : S(e),
        null
      );
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(p(156, e.tag));
}
function Ij(i, e) {
  switch ((wg(e), e.tag)) {
    case 1:
      return (
        Zf(e.type) && $f(),
        (i = e.flags),
        i & 65536 ? ((e.flags = (i & -65537) | 128), e) : null
      );
    case 3:
      return (
        zh(),
        E(Wf),
        E(H),
        Eh(),
        (i = e.flags),
        i & 65536 && !(i & 128) ? ((e.flags = (i & -65537) | 128), e) : null
      );
    case 5:
      return Bh(e), null;
    case 13:
      if ((E(L), (i = e.memoizedState), i !== null && i.dehydrated !== null)) {
        if (e.alternate === null) throw Error(p(340));
        Ig();
      }
      return (
        (i = e.flags), i & 65536 ? ((e.flags = (i & -65537) | 128), e) : null
      );
    case 19:
      return E(L), null;
    case 4:
      return zh(), null;
    case 10:
      return ah(e.type._context), null;
    case 22:
    case 23:
      return Hj(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Jj = !1,
  U = !1,
  Kj = typeof WeakSet == "function" ? WeakSet : Set,
  V = null;
function Lj(i, e) {
  var s = i.ref;
  if (s !== null)
    if (typeof s == "function")
      try {
        s(null);
      } catch (o) {
        W(i, e, o);
      }
    else s.current = null;
}
function Mj(i, e, s) {
  try {
    s();
  } catch (o) {
    W(i, e, o);
  }
}
var Nj = !1;
function Oj(i, e) {
  if (((Cf = dd), (i = Me()), Ne(i))) {
    if ("selectionStart" in i)
      var s = { start: i.selectionStart, end: i.selectionEnd };
    else
      e: {
        s = ((s = i.ownerDocument) && s.defaultView) || window;
        var o = s.getSelection && s.getSelection();
        if (o && o.rangeCount !== 0) {
          s = o.anchorNode;
          var a = o.anchorOffset,
            c = o.focusNode;
          o = o.focusOffset;
          try {
            s.nodeType, c.nodeType;
          } catch {
            s = null;
            break e;
          }
          var d = 0,
            h = -1,
            g = -1,
            b = 0,
            j = 0,
            _ = i,
            $ = null;
          t: for (;;) {
            for (
              var _e;
              _ !== s || (a !== 0 && _.nodeType !== 3) || (h = d + a),
                _ !== c || (o !== 0 && _.nodeType !== 3) || (g = d + o),
                _.nodeType === 3 && (d += _.nodeValue.length),
                (_e = _.firstChild) !== null;

            )
              ($ = _), (_ = _e);
            for (;;) {
              if (_ === i) break t;
              if (
                ($ === s && ++b === a && (h = d),
                $ === c && ++j === o && (g = d),
                (_e = _.nextSibling) !== null)
              )
                break;
              (_ = $), ($ = _.parentNode);
            }
            _ = _e;
          }
          s = h === -1 || g === -1 ? null : { start: h, end: g };
        } else s = null;
      }
    s = s || { start: 0, end: 0 };
  } else s = null;
  for (Df = { focusedElem: i, selectionRange: s }, dd = !1, V = e; V !== null; )
    if (((e = V), (i = e.child), (e.subtreeFlags & 1028) !== 0 && i !== null))
      (i.return = e), (V = i);
    else
      for (; V !== null; ) {
        e = V;
        try {
          var nt = e.alternate;
          if (e.flags & 1024)
            switch (e.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (nt !== null) {
                  var it = nt.memoizedProps,
                    st = nt.memoizedState,
                    et = e.stateNode,
                    tt = et.getSnapshotBeforeUpdate(
                      e.elementType === e.type ? it : Ci(e.type, it),
                      st
                    );
                  et.__reactInternalSnapshotBeforeUpdate = tt;
                }
                break;
              case 3:
                var rt = e.stateNode.containerInfo;
                rt.nodeType === 1
                  ? (rt.textContent = "")
                  : rt.nodeType === 9 &&
                    rt.documentElement &&
                    rt.removeChild(rt.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(p(163));
            }
        } catch (ot) {
          W(e, e.return, ot);
        }
        if (((i = e.sibling), i !== null)) {
          (i.return = e.return), (V = i);
          break;
        }
        V = e.return;
      }
  return (nt = Nj), (Nj = !1), nt;
}
function Pj(i, e, s) {
  var o = e.updateQueue;
  if (((o = o !== null ? o.lastEffect : null), o !== null)) {
    var a = (o = o.next);
    do {
      if ((a.tag & i) === i) {
        var c = a.destroy;
        (a.destroy = void 0), c !== void 0 && Mj(e, s, c);
      }
      a = a.next;
    } while (a !== o);
  }
}
function Qj(i, e) {
  if (
    ((e = e.updateQueue), (e = e !== null ? e.lastEffect : null), e !== null)
  ) {
    var s = (e = e.next);
    do {
      if ((s.tag & i) === i) {
        var o = s.create;
        s.destroy = o();
      }
      s = s.next;
    } while (s !== e);
  }
}
function Rj(i) {
  var e = i.ref;
  if (e !== null) {
    var s = i.stateNode;
    switch (i.tag) {
      case 5:
        i = s;
        break;
      default:
        i = s;
    }
    typeof e == "function" ? e(i) : (e.current = i);
  }
}
function Sj(i) {
  var e = i.alternate;
  e !== null && ((i.alternate = null), Sj(e)),
    (i.child = null),
    (i.deletions = null),
    (i.sibling = null),
    i.tag === 5 &&
      ((e = i.stateNode),
      e !== null &&
        (delete e[Of], delete e[Pf], delete e[of], delete e[Qf], delete e[Rf])),
    (i.stateNode = null),
    (i.return = null),
    (i.dependencies = null),
    (i.memoizedProps = null),
    (i.memoizedState = null),
    (i.pendingProps = null),
    (i.stateNode = null),
    (i.updateQueue = null);
}
function Tj(i) {
  return i.tag === 5 || i.tag === 3 || i.tag === 4;
}
function Uj(i) {
  e: for (;;) {
    for (; i.sibling === null; ) {
      if (i.return === null || Tj(i.return)) return null;
      i = i.return;
    }
    for (
      i.sibling.return = i.return, i = i.sibling;
      i.tag !== 5 && i.tag !== 6 && i.tag !== 18;

    ) {
      if (i.flags & 2 || i.child === null || i.tag === 4) continue e;
      (i.child.return = i), (i = i.child);
    }
    if (!(i.flags & 2)) return i.stateNode;
  }
}
function Vj(i, e, s) {
  var o = i.tag;
  if (o === 5 || o === 6)
    (i = i.stateNode),
      e
        ? s.nodeType === 8
          ? s.parentNode.insertBefore(i, e)
          : s.insertBefore(i, e)
        : (s.nodeType === 8
            ? ((e = s.parentNode), e.insertBefore(i, s))
            : ((e = s), e.appendChild(i)),
          (s = s._reactRootContainer),
          s != null || e.onclick !== null || (e.onclick = Bf));
  else if (o !== 4 && ((i = i.child), i !== null))
    for (Vj(i, e, s), i = i.sibling; i !== null; ) Vj(i, e, s), (i = i.sibling);
}
function Wj(i, e, s) {
  var o = i.tag;
  if (o === 5 || o === 6)
    (i = i.stateNode), e ? s.insertBefore(i, e) : s.appendChild(i);
  else if (o !== 4 && ((i = i.child), i !== null))
    for (Wj(i, e, s), i = i.sibling; i !== null; ) Wj(i, e, s), (i = i.sibling);
}
var X = null,
  Xj = !1;
function Yj(i, e, s) {
  for (s = s.child; s !== null; ) Zj(i, e, s), (s = s.sibling);
}
function Zj(i, e, s) {
  if (lc && typeof lc.onCommitFiberUnmount == "function")
    try {
      lc.onCommitFiberUnmount(kc, s);
    } catch {}
  switch (s.tag) {
    case 5:
      U || Lj(s, e);
    case 6:
      var o = X,
        a = Xj;
      (X = null),
        Yj(i, e, s),
        (X = o),
        (Xj = a),
        X !== null &&
          (Xj
            ? ((i = X),
              (s = s.stateNode),
              i.nodeType === 8 ? i.parentNode.removeChild(s) : i.removeChild(s))
            : X.removeChild(s.stateNode));
      break;
    case 18:
      X !== null &&
        (Xj
          ? ((i = X),
            (s = s.stateNode),
            i.nodeType === 8
              ? Kf(i.parentNode, s)
              : i.nodeType === 1 && Kf(i, s),
            bd(i))
          : Kf(X, s.stateNode));
      break;
    case 4:
      (o = X),
        (a = Xj),
        (X = s.stateNode.containerInfo),
        (Xj = !0),
        Yj(i, e, s),
        (X = o),
        (Xj = a);
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (
        !U &&
        ((o = s.updateQueue), o !== null && ((o = o.lastEffect), o !== null))
      ) {
        a = o = o.next;
        do {
          var c = a,
            d = c.destroy;
          (c = c.tag),
            d !== void 0 && (c & 2 || c & 4) && Mj(s, e, d),
            (a = a.next);
        } while (a !== o);
      }
      Yj(i, e, s);
      break;
    case 1:
      if (
        !U &&
        (Lj(s, e),
        (o = s.stateNode),
        typeof o.componentWillUnmount == "function")
      )
        try {
          (o.props = s.memoizedProps),
            (o.state = s.memoizedState),
            o.componentWillUnmount();
        } catch (h) {
          W(s, e, h);
        }
      Yj(i, e, s);
      break;
    case 21:
      Yj(i, e, s);
      break;
    case 22:
      s.mode & 1
        ? ((U = (o = U) || s.memoizedState !== null), Yj(i, e, s), (U = o))
        : Yj(i, e, s);
      break;
    default:
      Yj(i, e, s);
  }
}
function ak(i) {
  var e = i.updateQueue;
  if (e !== null) {
    i.updateQueue = null;
    var s = i.stateNode;
    s === null && (s = i.stateNode = new Kj()),
      e.forEach(function (o) {
        var a = bk.bind(null, i, o);
        s.has(o) || (s.add(o), o.then(a, a));
      });
  }
}
function ck(i, e) {
  var s = e.deletions;
  if (s !== null)
    for (var o = 0; o < s.length; o++) {
      var a = s[o];
      try {
        var c = i,
          d = e,
          h = d;
        e: for (; h !== null; ) {
          switch (h.tag) {
            case 5:
              (X = h.stateNode), (Xj = !1);
              break e;
            case 3:
              (X = h.stateNode.containerInfo), (Xj = !0);
              break e;
            case 4:
              (X = h.stateNode.containerInfo), (Xj = !0);
              break e;
          }
          h = h.return;
        }
        if (X === null) throw Error(p(160));
        Zj(c, d, a), (X = null), (Xj = !1);
        var g = a.alternate;
        g !== null && (g.return = null), (a.return = null);
      } catch (b) {
        W(a, e, b);
      }
    }
  if (e.subtreeFlags & 12854)
    for (e = e.child; e !== null; ) dk(e, i), (e = e.sibling);
}
function dk(i, e) {
  var s = i.alternate,
    o = i.flags;
  switch (i.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((ck(e, i), ek(i), o & 4)) {
        try {
          Pj(3, i, i.return), Qj(3, i);
        } catch (it) {
          W(i, i.return, it);
        }
        try {
          Pj(5, i, i.return);
        } catch (it) {
          W(i, i.return, it);
        }
      }
      break;
    case 1:
      ck(e, i), ek(i), o & 512 && s !== null && Lj(s, s.return);
      break;
    case 5:
      if (
        (ck(e, i),
        ek(i),
        o & 512 && s !== null && Lj(s, s.return),
        i.flags & 32)
      ) {
        var a = i.stateNode;
        try {
          ob(a, "");
        } catch (it) {
          W(i, i.return, it);
        }
      }
      if (o & 4 && ((a = i.stateNode), a != null)) {
        var c = i.memoizedProps,
          d = s !== null ? s.memoizedProps : c,
          h = i.type,
          g = i.updateQueue;
        if (((i.updateQueue = null), g !== null))
          try {
            h === "input" && c.type === "radio" && c.name != null && ab(a, c),
              vb(h, d);
            var b = vb(h, c);
            for (d = 0; d < g.length; d += 2) {
              var j = g[d],
                _ = g[d + 1];
              j === "style"
                ? sb(a, _)
                : j === "dangerouslySetInnerHTML"
                ? nb(a, _)
                : j === "children"
                ? ob(a, _)
                : ta(a, j, _, b);
            }
            switch (h) {
              case "input":
                bb(a, c);
                break;
              case "textarea":
                ib(a, c);
                break;
              case "select":
                var $ = a._wrapperState.wasMultiple;
                a._wrapperState.wasMultiple = !!c.multiple;
                var _e = c.value;
                _e != null
                  ? fb(a, !!c.multiple, _e, !1)
                  : $ !== !!c.multiple &&
                    (c.defaultValue != null
                      ? fb(a, !!c.multiple, c.defaultValue, !0)
                      : fb(a, !!c.multiple, c.multiple ? [] : "", !1));
            }
            a[Pf] = c;
          } catch (it) {
            W(i, i.return, it);
          }
      }
      break;
    case 6:
      if ((ck(e, i), ek(i), o & 4)) {
        if (i.stateNode === null) throw Error(p(162));
        (a = i.stateNode), (c = i.memoizedProps);
        try {
          a.nodeValue = c;
        } catch (it) {
          W(i, i.return, it);
        }
      }
      break;
    case 3:
      if (
        (ck(e, i), ek(i), o & 4 && s !== null && s.memoizedState.isDehydrated)
      )
        try {
          bd(e.containerInfo);
        } catch (it) {
          W(i, i.return, it);
        }
      break;
    case 4:
      ck(e, i), ek(i);
      break;
    case 13:
      ck(e, i),
        ek(i),
        (a = i.child),
        a.flags & 8192 &&
          ((c = a.memoizedState !== null),
          (a.stateNode.isHidden = c),
          !c ||
            (a.alternate !== null && a.alternate.memoizedState !== null) ||
            (fk = B())),
        o & 4 && ak(i);
      break;
    case 22:
      if (
        ((j = s !== null && s.memoizedState !== null),
        i.mode & 1 ? ((U = (b = U) || j), ck(e, i), (U = b)) : ck(e, i),
        ek(i),
        o & 8192)
      ) {
        if (
          ((b = i.memoizedState !== null),
          (i.stateNode.isHidden = b) && !j && i.mode & 1)
        )
          for (V = i, j = i.child; j !== null; ) {
            for (_ = V = j; V !== null; ) {
              switch ((($ = V), (_e = $.child), $.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Pj(4, $, $.return);
                  break;
                case 1:
                  Lj($, $.return);
                  var nt = $.stateNode;
                  if (typeof nt.componentWillUnmount == "function") {
                    (o = $), (s = $.return);
                    try {
                      (e = o),
                        (nt.props = e.memoizedProps),
                        (nt.state = e.memoizedState),
                        nt.componentWillUnmount();
                    } catch (it) {
                      W(o, s, it);
                    }
                  }
                  break;
                case 5:
                  Lj($, $.return);
                  break;
                case 22:
                  if ($.memoizedState !== null) {
                    gk(_);
                    continue;
                  }
              }
              _e !== null ? ((_e.return = $), (V = _e)) : gk(_);
            }
            j = j.sibling;
          }
        e: for (j = null, _ = i; ; ) {
          if (_.tag === 5) {
            if (j === null) {
              j = _;
              try {
                (a = _.stateNode),
                  b
                    ? ((c = a.style),
                      typeof c.setProperty == "function"
                        ? c.setProperty("display", "none", "important")
                        : (c.display = "none"))
                    : ((h = _.stateNode),
                      (g = _.memoizedProps.style),
                      (d =
                        g != null && g.hasOwnProperty("display")
                          ? g.display
                          : null),
                      (h.style.display = rb("display", d)));
              } catch (it) {
                W(i, i.return, it);
              }
            }
          } else if (_.tag === 6) {
            if (j === null)
              try {
                _.stateNode.nodeValue = b ? "" : _.memoizedProps;
              } catch (it) {
                W(i, i.return, it);
              }
          } else if (
            ((_.tag !== 22 && _.tag !== 23) ||
              _.memoizedState === null ||
              _ === i) &&
            _.child !== null
          ) {
            (_.child.return = _), (_ = _.child);
            continue;
          }
          if (_ === i) break e;
          for (; _.sibling === null; ) {
            if (_.return === null || _.return === i) break e;
            j === _ && (j = null), (_ = _.return);
          }
          j === _ && (j = null), (_.sibling.return = _.return), (_ = _.sibling);
        }
      }
      break;
    case 19:
      ck(e, i), ek(i), o & 4 && ak(i);
      break;
    case 21:
      break;
    default:
      ck(e, i), ek(i);
  }
}
function ek(i) {
  var e = i.flags;
  if (e & 2) {
    try {
      e: {
        for (var s = i.return; s !== null; ) {
          if (Tj(s)) {
            var o = s;
            break e;
          }
          s = s.return;
        }
        throw Error(p(160));
      }
      switch (o.tag) {
        case 5:
          var a = o.stateNode;
          o.flags & 32 && (ob(a, ""), (o.flags &= -33));
          var c = Uj(i);
          Wj(i, c, a);
          break;
        case 3:
        case 4:
          var d = o.stateNode.containerInfo,
            h = Uj(i);
          Vj(i, h, d);
          break;
        default:
          throw Error(p(161));
      }
    } catch (g) {
      W(i, i.return, g);
    }
    i.flags &= -3;
  }
  e & 4096 && (i.flags &= -4097);
}
function hk(i, e, s) {
  (V = i), ik(i);
}
function ik(i, e, s) {
  for (var o = (i.mode & 1) !== 0; V !== null; ) {
    var a = V,
      c = a.child;
    if (a.tag === 22 && o) {
      var d = a.memoizedState !== null || Jj;
      if (!d) {
        var h = a.alternate,
          g = (h !== null && h.memoizedState !== null) || U;
        h = Jj;
        var b = U;
        if (((Jj = d), (U = g) && !b))
          for (V = a; V !== null; )
            (d = V),
              (g = d.child),
              d.tag === 22 && d.memoizedState !== null
                ? jk(a)
                : g !== null
                ? ((g.return = d), (V = g))
                : jk(a);
        for (; c !== null; ) (V = c), ik(c), (c = c.sibling);
        (V = a), (Jj = h), (U = b);
      }
      kk(i);
    } else
      a.subtreeFlags & 8772 && c !== null ? ((c.return = a), (V = c)) : kk(i);
  }
}
function kk(i) {
  for (; V !== null; ) {
    var e = V;
    if (e.flags & 8772) {
      var s = e.alternate;
      try {
        if (e.flags & 8772)
          switch (e.tag) {
            case 0:
            case 11:
            case 15:
              U || Qj(5, e);
              break;
            case 1:
              var o = e.stateNode;
              if (e.flags & 4 && !U)
                if (s === null) o.componentDidMount();
                else {
                  var a =
                    e.elementType === e.type
                      ? s.memoizedProps
                      : Ci(e.type, s.memoizedProps);
                  o.componentDidUpdate(
                    a,
                    s.memoizedState,
                    o.__reactInternalSnapshotBeforeUpdate
                  );
                }
              var c = e.updateQueue;
              c !== null && sh(e, c, o);
              break;
            case 3:
              var d = e.updateQueue;
              if (d !== null) {
                if (((s = null), e.child !== null))
                  switch (e.child.tag) {
                    case 5:
                      s = e.child.stateNode;
                      break;
                    case 1:
                      s = e.child.stateNode;
                  }
                sh(e, d, s);
              }
              break;
            case 5:
              var h = e.stateNode;
              if (s === null && e.flags & 4) {
                s = h;
                var g = e.memoizedProps;
                switch (e.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    g.autoFocus && s.focus();
                    break;
                  case "img":
                    g.src && (s.src = g.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (e.memoizedState === null) {
                var b = e.alternate;
                if (b !== null) {
                  var j = b.memoizedState;
                  if (j !== null) {
                    var _ = j.dehydrated;
                    _ !== null && bd(_);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(p(163));
          }
        U || (e.flags & 512 && Rj(e));
      } catch ($) {
        W(e, e.return, $);
      }
    }
    if (e === i) {
      V = null;
      break;
    }
    if (((s = e.sibling), s !== null)) {
      (s.return = e.return), (V = s);
      break;
    }
    V = e.return;
  }
}
function gk(i) {
  for (; V !== null; ) {
    var e = V;
    if (e === i) {
      V = null;
      break;
    }
    var s = e.sibling;
    if (s !== null) {
      (s.return = e.return), (V = s);
      break;
    }
    V = e.return;
  }
}
function jk(i) {
  for (; V !== null; ) {
    var e = V;
    try {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          var s = e.return;
          try {
            Qj(4, e);
          } catch (g) {
            W(e, s, g);
          }
          break;
        case 1:
          var o = e.stateNode;
          if (typeof o.componentDidMount == "function") {
            var a = e.return;
            try {
              o.componentDidMount();
            } catch (g) {
              W(e, a, g);
            }
          }
          var c = e.return;
          try {
            Rj(e);
          } catch (g) {
            W(e, c, g);
          }
          break;
        case 5:
          var d = e.return;
          try {
            Rj(e);
          } catch (g) {
            W(e, d, g);
          }
      }
    } catch (g) {
      W(e, e.return, g);
    }
    if (e === i) {
      V = null;
      break;
    }
    var h = e.sibling;
    if (h !== null) {
      (h.return = e.return), (V = h);
      break;
    }
    V = e.return;
  }
}
var lk = Math.ceil,
  mk = ua.ReactCurrentDispatcher,
  nk = ua.ReactCurrentOwner,
  ok = ua.ReactCurrentBatchConfig,
  K = 0,
  Q = null,
  Y = null,
  Z = 0,
  fj = 0,
  ej = Uf(0),
  T = 0,
  pk = null,
  rh = 0,
  qk = 0,
  rk = 0,
  sk = null,
  tk = null,
  fk = 0,
  Gj = 1 / 0,
  uk = null,
  Oi = !1,
  Pi = null,
  Ri = null,
  vk = !1,
  wk = null,
  xk = 0,
  yk = 0,
  zk = null,
  Ak = -1,
  Bk = 0;
function R() {
  return K & 6 ? B() : Ak !== -1 ? Ak : (Ak = B());
}
function yi(i) {
  return i.mode & 1
    ? K & 2 && Z !== 0
      ? Z & -Z
      : Kg.transition !== null
      ? (Bk === 0 && (Bk = yc()), Bk)
      : ((i = C),
        i !== 0 || ((i = window.event), (i = i === void 0 ? 16 : jd(i.type))),
        i)
    : 1;
}
function gi(i, e, s, o) {
  if (50 < yk) throw ((yk = 0), (zk = null), Error(p(185)));
  Ac(i, s, o),
    (!(K & 2) || i !== Q) &&
      (i === Q && (!(K & 2) && (qk |= s), T === 4 && Ck(i, Z)),
      Dk(i, o),
      s === 1 && K === 0 && !(e.mode & 1) && ((Gj = B() + 500), fg && jg()));
}
function Dk(i, e) {
  var s = i.callbackNode;
  wc(i, e);
  var o = uc(i, i === Q ? Z : 0);
  if (o === 0)
    s !== null && bc(s), (i.callbackNode = null), (i.callbackPriority = 0);
  else if (((e = o & -o), i.callbackPriority !== e)) {
    if ((s != null && bc(s), e === 1))
      i.tag === 0 ? ig(Ek.bind(null, i)) : hg(Ek.bind(null, i)),
        Jf(function () {
          !(K & 6) && jg();
        }),
        (s = null);
    else {
      switch (Dc(o)) {
        case 1:
          s = fc;
          break;
        case 4:
          s = gc;
          break;
        case 16:
          s = hc;
          break;
        case 536870912:
          s = jc;
          break;
        default:
          s = hc;
      }
      s = Fk(s, Gk.bind(null, i));
    }
    (i.callbackPriority = e), (i.callbackNode = s);
  }
}
function Gk(i, e) {
  if (((Ak = -1), (Bk = 0), K & 6)) throw Error(p(327));
  var s = i.callbackNode;
  if (Hk() && i.callbackNode !== s) return null;
  var o = uc(i, i === Q ? Z : 0);
  if (o === 0) return null;
  if (o & 30 || o & i.expiredLanes || e) e = Ik(i, o);
  else {
    e = o;
    var a = K;
    K |= 2;
    var c = Jk();
    (Q !== i || Z !== e) && ((uk = null), (Gj = B() + 500), Kk(i, e));
    do
      try {
        Lk();
        break;
      } catch (h) {
        Mk(i, h);
      }
    while (!0);
    $g(),
      (mk.current = c),
      (K = a),
      Y !== null ? (e = 0) : ((Q = null), (Z = 0), (e = T));
  }
  if (e !== 0) {
    if (
      (e === 2 && ((a = xc(i)), a !== 0 && ((o = a), (e = Nk(i, a)))), e === 1)
    )
      throw ((s = pk), Kk(i, 0), Ck(i, o), Dk(i, B()), s);
    if (e === 6) Ck(i, o);
    else {
      if (
        ((a = i.current.alternate),
        !(o & 30) &&
          !Ok(a) &&
          ((e = Ik(i, o)),
          e === 2 && ((c = xc(i)), c !== 0 && ((o = c), (e = Nk(i, c)))),
          e === 1))
      )
        throw ((s = pk), Kk(i, 0), Ck(i, o), Dk(i, B()), s);
      switch (((i.finishedWork = a), (i.finishedLanes = o), e)) {
        case 0:
        case 1:
          throw Error(p(345));
        case 2:
          Pk(i, tk, uk);
          break;
        case 3:
          if (
            (Ck(i, o), (o & 130023424) === o && ((e = fk + 500 - B()), 10 < e))
          ) {
            if (uc(i, 0) !== 0) break;
            if (((a = i.suspendedLanes), (a & o) !== o)) {
              R(), (i.pingedLanes |= i.suspendedLanes & a);
              break;
            }
            i.timeoutHandle = Ff(Pk.bind(null, i, tk, uk), e);
            break;
          }
          Pk(i, tk, uk);
          break;
        case 4:
          if ((Ck(i, o), (o & 4194240) === o)) break;
          for (e = i.eventTimes, a = -1; 0 < o; ) {
            var d = 31 - oc(o);
            (c = 1 << d), (d = e[d]), d > a && (a = d), (o &= ~c);
          }
          if (
            ((o = a),
            (o = B() - o),
            (o =
              (120 > o
                ? 120
                : 480 > o
                ? 480
                : 1080 > o
                ? 1080
                : 1920 > o
                ? 1920
                : 3e3 > o
                ? 3e3
                : 4320 > o
                ? 4320
                : 1960 * lk(o / 1960)) - o),
            10 < o)
          ) {
            i.timeoutHandle = Ff(Pk.bind(null, i, tk, uk), o);
            break;
          }
          Pk(i, tk, uk);
          break;
        case 5:
          Pk(i, tk, uk);
          break;
        default:
          throw Error(p(329));
      }
    }
  }
  return Dk(i, B()), i.callbackNode === s ? Gk.bind(null, i) : null;
}
function Nk(i, e) {
  var s = sk;
  return (
    i.current.memoizedState.isDehydrated && (Kk(i, e).flags |= 256),
    (i = Ik(i, e)),
    i !== 2 && ((e = tk), (tk = s), e !== null && Fj(e)),
    i
  );
}
function Fj(i) {
  tk === null ? (tk = i) : tk.push.apply(tk, i);
}
function Ok(i) {
  for (var e = i; ; ) {
    if (e.flags & 16384) {
      var s = e.updateQueue;
      if (s !== null && ((s = s.stores), s !== null))
        for (var o = 0; o < s.length; o++) {
          var a = s[o],
            c = a.getSnapshot;
          a = a.value;
          try {
            if (!He(c(), a)) return !1;
          } catch {
            return !1;
          }
        }
    }
    if (((s = e.child), e.subtreeFlags & 16384 && s !== null))
      (s.return = e), (e = s);
    else {
      if (e === i) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === i) return !0;
        e = e.return;
      }
      (e.sibling.return = e.return), (e = e.sibling);
    }
  }
  return !0;
}
function Ck(i, e) {
  for (
    e &= ~rk,
      e &= ~qk,
      i.suspendedLanes |= e,
      i.pingedLanes &= ~e,
      i = i.expirationTimes;
    0 < e;

  ) {
    var s = 31 - oc(e),
      o = 1 << s;
    (i[s] = -1), (e &= ~o);
  }
}
function Ek(i) {
  if (K & 6) throw Error(p(327));
  Hk();
  var e = uc(i, 0);
  if (!(e & 1)) return Dk(i, B()), null;
  var s = Ik(i, e);
  if (i.tag !== 0 && s === 2) {
    var o = xc(i);
    o !== 0 && ((e = o), (s = Nk(i, o)));
  }
  if (s === 1) throw ((s = pk), Kk(i, 0), Ck(i, e), Dk(i, B()), s);
  if (s === 6) throw Error(p(345));
  return (
    (i.finishedWork = i.current.alternate),
    (i.finishedLanes = e),
    Pk(i, tk, uk),
    Dk(i, B()),
    null
  );
}
function Qk(i, e) {
  var s = K;
  K |= 1;
  try {
    return i(e);
  } finally {
    (K = s), K === 0 && ((Gj = B() + 500), fg && jg());
  }
}
function Rk(i) {
  wk !== null && wk.tag === 0 && !(K & 6) && Hk();
  var e = K;
  K |= 1;
  var s = ok.transition,
    o = C;
  try {
    if (((ok.transition = null), (C = 1), i)) return i();
  } finally {
    (C = o), (ok.transition = s), (K = e), !(K & 6) && jg();
  }
}
function Hj() {
  (fj = ej.current), E(ej);
}
function Kk(i, e) {
  (i.finishedWork = null), (i.finishedLanes = 0);
  var s = i.timeoutHandle;
  if ((s !== -1 && ((i.timeoutHandle = -1), Gf(s)), Y !== null))
    for (s = Y.return; s !== null; ) {
      var o = s;
      switch ((wg(o), o.tag)) {
        case 1:
          (o = o.type.childContextTypes), o != null && $f();
          break;
        case 3:
          zh(), E(Wf), E(H), Eh();
          break;
        case 5:
          Bh(o);
          break;
        case 4:
          zh();
          break;
        case 13:
          E(L);
          break;
        case 19:
          E(L);
          break;
        case 10:
          ah(o.type._context);
          break;
        case 22:
        case 23:
          Hj();
      }
      s = s.return;
    }
  if (
    ((Q = i),
    (Y = i = Pg(i.current, null)),
    (Z = fj = e),
    (T = 0),
    (pk = null),
    (rk = qk = rh = 0),
    (tk = sk = null),
    fh !== null)
  ) {
    for (e = 0; e < fh.length; e++)
      if (((s = fh[e]), (o = s.interleaved), o !== null)) {
        s.interleaved = null;
        var a = o.next,
          c = s.pending;
        if (c !== null) {
          var d = c.next;
          (c.next = a), (o.next = d);
        }
        s.pending = o;
      }
    fh = null;
  }
  return i;
}
function Mk(i, e) {
  do {
    var s = Y;
    try {
      if (($g(), (Fh.current = Rh), Ih)) {
        for (var o = M.memoizedState; o !== null; ) {
          var a = o.queue;
          a !== null && (a.pending = null), (o = o.next);
        }
        Ih = !1;
      }
      if (
        ((Hh = 0),
        (O = N = M = null),
        (Jh = !1),
        (Kh = 0),
        (nk.current = null),
        s === null || s.return === null)
      ) {
        (T = 1), (pk = e), (Y = null);
        break;
      }
      e: {
        var c = i,
          d = s.return,
          h = s,
          g = e;
        if (
          ((e = Z),
          (h.flags |= 32768),
          g !== null && typeof g == "object" && typeof g.then == "function")
        ) {
          var b = g,
            j = h,
            _ = j.tag;
          if (!(j.mode & 1) && (_ === 0 || _ === 11 || _ === 15)) {
            var $ = j.alternate;
            $
              ? ((j.updateQueue = $.updateQueue),
                (j.memoizedState = $.memoizedState),
                (j.lanes = $.lanes))
              : ((j.updateQueue = null), (j.memoizedState = null));
          }
          var _e = Ui(d);
          if (_e !== null) {
            (_e.flags &= -257),
              Vi(_e, d, h, c, e),
              _e.mode & 1 && Si(c, b, e),
              (e = _e),
              (g = b);
            var nt = e.updateQueue;
            if (nt === null) {
              var it = new Set();
              it.add(g), (e.updateQueue = it);
            } else nt.add(g);
            break e;
          } else {
            if (!(e & 1)) {
              Si(c, b, e), tj();
              break e;
            }
            g = Error(p(426));
          }
        } else if (I && h.mode & 1) {
          var st = Ui(d);
          if (st !== null) {
            !(st.flags & 65536) && (st.flags |= 256),
              Vi(st, d, h, c, e),
              Jg(Ji(g, h));
            break e;
          }
        }
        (c = g = Ji(g, h)),
          T !== 4 && (T = 2),
          sk === null ? (sk = [c]) : sk.push(c),
          (c = d);
        do {
          switch (c.tag) {
            case 3:
              (c.flags |= 65536), (e &= -e), (c.lanes |= e);
              var et = Ni(c, g, e);
              ph(c, et);
              break e;
            case 1:
              h = g;
              var tt = c.type,
                rt = c.stateNode;
              if (
                !(c.flags & 128) &&
                (typeof tt.getDerivedStateFromError == "function" ||
                  (rt !== null &&
                    typeof rt.componentDidCatch == "function" &&
                    (Ri === null || !Ri.has(rt))))
              ) {
                (c.flags |= 65536), (e &= -e), (c.lanes |= e);
                var ot = Qi(c, h, e);
                ph(c, ot);
                break e;
              }
          }
          c = c.return;
        } while (c !== null);
      }
      Sk(s);
    } catch (at) {
      (e = at), Y === s && s !== null && (Y = s = s.return);
      continue;
    }
    break;
  } while (!0);
}
function Jk() {
  var i = mk.current;
  return (mk.current = Rh), i === null ? Rh : i;
}
function tj() {
  (T === 0 || T === 3 || T === 2) && (T = 4),
    Q === null || (!(rh & 268435455) && !(qk & 268435455)) || Ck(Q, Z);
}
function Ik(i, e) {
  var s = K;
  K |= 2;
  var o = Jk();
  (Q !== i || Z !== e) && ((uk = null), Kk(i, e));
  do
    try {
      Tk();
      break;
    } catch (a) {
      Mk(i, a);
    }
  while (!0);
  if (($g(), (K = s), (mk.current = o), Y !== null)) throw Error(p(261));
  return (Q = null), (Z = 0), T;
}
function Tk() {
  for (; Y !== null; ) Uk(Y);
}
function Lk() {
  for (; Y !== null && !cc(); ) Uk(Y);
}
function Uk(i) {
  var e = Vk(i.alternate, i, fj);
  (i.memoizedProps = i.pendingProps),
    e === null ? Sk(i) : (Y = e),
    (nk.current = null);
}
function Sk(i) {
  var e = i;
  do {
    var s = e.alternate;
    if (((i = e.return), e.flags & 32768)) {
      if (((s = Ij(s, e)), s !== null)) {
        (s.flags &= 32767), (Y = s);
        return;
      }
      if (i !== null)
        (i.flags |= 32768), (i.subtreeFlags = 0), (i.deletions = null);
      else {
        (T = 6), (Y = null);
        return;
      }
    } else if (((s = Ej(s, e, fj)), s !== null)) {
      Y = s;
      return;
    }
    if (((e = e.sibling), e !== null)) {
      Y = e;
      return;
    }
    Y = e = i;
  } while (e !== null);
  T === 0 && (T = 5);
}
function Pk(i, e, s) {
  var o = C,
    a = ok.transition;
  try {
    (ok.transition = null), (C = 1), Wk(i, e, s, o);
  } finally {
    (ok.transition = a), (C = o);
  }
  return null;
}
function Wk(i, e, s, o) {
  do Hk();
  while (wk !== null);
  if (K & 6) throw Error(p(327));
  s = i.finishedWork;
  var a = i.finishedLanes;
  if (s === null) return null;
  if (((i.finishedWork = null), (i.finishedLanes = 0), s === i.current))
    throw Error(p(177));
  (i.callbackNode = null), (i.callbackPriority = 0);
  var c = s.lanes | s.childLanes;
  if (
    (Bc(i, c),
    i === Q && ((Y = Q = null), (Z = 0)),
    (!(s.subtreeFlags & 2064) && !(s.flags & 2064)) ||
      vk ||
      ((vk = !0),
      Fk(hc, function () {
        return Hk(), null;
      })),
    (c = (s.flags & 15990) !== 0),
    s.subtreeFlags & 15990 || c)
  ) {
    (c = ok.transition), (ok.transition = null);
    var d = C;
    C = 1;
    var h = K;
    (K |= 4),
      (nk.current = null),
      Oj(i, s),
      dk(s, i),
      Oe(Df),
      (dd = !!Cf),
      (Df = Cf = null),
      (i.current = s),
      hk(s),
      dc(),
      (K = h),
      (C = d),
      (ok.transition = c);
  } else i.current = s;
  if (
    (vk && ((vk = !1), (wk = i), (xk = a)),
    (c = i.pendingLanes),
    c === 0 && (Ri = null),
    mc(s.stateNode),
    Dk(i, B()),
    e !== null)
  )
    for (o = i.onRecoverableError, s = 0; s < e.length; s++)
      (a = e[s]), o(a.value, { componentStack: a.stack, digest: a.digest });
  if (Oi) throw ((Oi = !1), (i = Pi), (Pi = null), i);
  return (
    xk & 1 && i.tag !== 0 && Hk(),
    (c = i.pendingLanes),
    c & 1 ? (i === zk ? yk++ : ((yk = 0), (zk = i))) : (yk = 0),
    jg(),
    null
  );
}
function Hk() {
  if (wk !== null) {
    var i = Dc(xk),
      e = ok.transition,
      s = C;
    try {
      if (((ok.transition = null), (C = 16 > i ? 16 : i), wk === null))
        var o = !1;
      else {
        if (((i = wk), (wk = null), (xk = 0), K & 6)) throw Error(p(331));
        var a = K;
        for (K |= 4, V = i.current; V !== null; ) {
          var c = V,
            d = c.child;
          if (V.flags & 16) {
            var h = c.deletions;
            if (h !== null) {
              for (var g = 0; g < h.length; g++) {
                var b = h[g];
                for (V = b; V !== null; ) {
                  var j = V;
                  switch (j.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pj(8, j, c);
                  }
                  var _ = j.child;
                  if (_ !== null) (_.return = j), (V = _);
                  else
                    for (; V !== null; ) {
                      j = V;
                      var $ = j.sibling,
                        _e = j.return;
                      if ((Sj(j), j === b)) {
                        V = null;
                        break;
                      }
                      if ($ !== null) {
                        ($.return = _e), (V = $);
                        break;
                      }
                      V = _e;
                    }
                }
              }
              var nt = c.alternate;
              if (nt !== null) {
                var it = nt.child;
                if (it !== null) {
                  nt.child = null;
                  do {
                    var st = it.sibling;
                    (it.sibling = null), (it = st);
                  } while (it !== null);
                }
              }
              V = c;
            }
          }
          if (c.subtreeFlags & 2064 && d !== null) (d.return = c), (V = d);
          else
            e: for (; V !== null; ) {
              if (((c = V), c.flags & 2048))
                switch (c.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Pj(9, c, c.return);
                }
              var et = c.sibling;
              if (et !== null) {
                (et.return = c.return), (V = et);
                break e;
              }
              V = c.return;
            }
        }
        var tt = i.current;
        for (V = tt; V !== null; ) {
          d = V;
          var rt = d.child;
          if (d.subtreeFlags & 2064 && rt !== null) (rt.return = d), (V = rt);
          else
            e: for (d = tt; V !== null; ) {
              if (((h = V), h.flags & 2048))
                try {
                  switch (h.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Qj(9, h);
                  }
                } catch (at) {
                  W(h, h.return, at);
                }
              if (h === d) {
                V = null;
                break e;
              }
              var ot = h.sibling;
              if (ot !== null) {
                (ot.return = h.return), (V = ot);
                break e;
              }
              V = h.return;
            }
        }
        if (
          ((K = a), jg(), lc && typeof lc.onPostCommitFiberRoot == "function")
        )
          try {
            lc.onPostCommitFiberRoot(kc, i);
          } catch {}
        o = !0;
      }
      return o;
    } finally {
      (C = s), (ok.transition = e);
    }
  }
  return !1;
}
function Xk(i, e, s) {
  (e = Ji(s, e)),
    (e = Ni(i, e, 1)),
    (i = nh(i, e, 1)),
    (e = R()),
    i !== null && (Ac(i, 1, e), Dk(i, e));
}
function W(i, e, s) {
  if (i.tag === 3) Xk(i, i, s);
  else
    for (; e !== null; ) {
      if (e.tag === 3) {
        Xk(e, i, s);
        break;
      } else if (e.tag === 1) {
        var o = e.stateNode;
        if (
          typeof e.type.getDerivedStateFromError == "function" ||
          (typeof o.componentDidCatch == "function" &&
            (Ri === null || !Ri.has(o)))
        ) {
          (i = Ji(s, i)),
            (i = Qi(e, i, 1)),
            (e = nh(e, i, 1)),
            (i = R()),
            e !== null && (Ac(e, 1, i), Dk(e, i));
          break;
        }
      }
      e = e.return;
    }
}
function Ti(i, e, s) {
  var o = i.pingCache;
  o !== null && o.delete(e),
    (e = R()),
    (i.pingedLanes |= i.suspendedLanes & s),
    Q === i &&
      (Z & s) === s &&
      (T === 4 || (T === 3 && (Z & 130023424) === Z && 500 > B() - fk)
        ? Kk(i, 0)
        : (rk |= s)),
    Dk(i, e);
}
function Yk(i, e) {
  e === 0 &&
    (i.mode & 1
      ? ((e = sc), (sc <<= 1), !(sc & 130023424) && (sc = 4194304))
      : (e = 1));
  var s = R();
  (i = ih(i, e)), i !== null && (Ac(i, e, s), Dk(i, s));
}
function uj(i) {
  var e = i.memoizedState,
    s = 0;
  e !== null && (s = e.retryLane), Yk(i, s);
}
function bk(i, e) {
  var s = 0;
  switch (i.tag) {
    case 13:
      var o = i.stateNode,
        a = i.memoizedState;
      a !== null && (s = a.retryLane);
      break;
    case 19:
      o = i.stateNode;
      break;
    default:
      throw Error(p(314));
  }
  o !== null && o.delete(e), Yk(i, s);
}
var Vk;
Vk = function (i, e, s) {
  if (i !== null)
    if (i.memoizedProps !== e.pendingProps || Wf.current) dh = !0;
    else {
      if (!(i.lanes & s) && !(e.flags & 128)) return (dh = !1), yj(i, e, s);
      dh = !!(i.flags & 131072);
    }
  else (dh = !1), I && e.flags & 1048576 && ug(e, ng, e.index);
  switch (((e.lanes = 0), e.tag)) {
    case 2:
      var o = e.type;
      ij(i, e), (i = e.pendingProps);
      var a = Yf(e, H.current);
      ch(e, s), (a = Nh(null, e, o, i, a, s));
      var c = Sh();
      return (
        (e.flags |= 1),
        typeof a == "object" &&
        a !== null &&
        typeof a.render == "function" &&
        a.$$typeof === void 0
          ? ((e.tag = 1),
            (e.memoizedState = null),
            (e.updateQueue = null),
            Zf(o) ? ((c = !0), cg(e)) : (c = !1),
            (e.memoizedState =
              a.state !== null && a.state !== void 0 ? a.state : null),
            kh(e),
            (a.updater = Ei),
            (e.stateNode = a),
            (a._reactInternals = e),
            Ii(e, o, i, s),
            (e = jj(null, e, o, !0, c, s)))
          : ((e.tag = 0), I && c && vg(e), Xi(null, e, a, s), (e = e.child)),
        e
      );
    case 16:
      o = e.elementType;
      e: {
        switch (
          (ij(i, e),
          (i = e.pendingProps),
          (a = o._init),
          (o = a(o._payload)),
          (e.type = o),
          (a = e.tag = Zk(o)),
          (i = Ci(o, i)),
          a)
        ) {
          case 0:
            e = cj(null, e, o, i, s);
            break e;
          case 1:
            e = hj(null, e, o, i, s);
            break e;
          case 11:
            e = Yi(null, e, o, i, s);
            break e;
          case 14:
            e = $i(null, e, o, Ci(o.type, i), s);
            break e;
        }
        throw Error(p(306, o, ""));
      }
      return e;
    case 0:
      return (
        (o = e.type),
        (a = e.pendingProps),
        (a = e.elementType === o ? a : Ci(o, a)),
        cj(i, e, o, a, s)
      );
    case 1:
      return (
        (o = e.type),
        (a = e.pendingProps),
        (a = e.elementType === o ? a : Ci(o, a)),
        hj(i, e, o, a, s)
      );
    case 3:
      e: {
        if ((kj(e), i === null)) throw Error(p(387));
        (o = e.pendingProps),
          (c = e.memoizedState),
          (a = c.element),
          lh(i, e),
          qh(e, o, null, s);
        var d = e.memoizedState;
        if (((o = d.element), c.isDehydrated))
          if (
            ((c = {
              element: o,
              isDehydrated: !1,
              cache: d.cache,
              pendingSuspenseBoundaries: d.pendingSuspenseBoundaries,
              transitions: d.transitions,
            }),
            (e.updateQueue.baseState = c),
            (e.memoizedState = c),
            e.flags & 256)
          ) {
            (a = Ji(Error(p(423)), e)), (e = lj(i, e, o, s, a));
            break e;
          } else if (o !== a) {
            (a = Ji(Error(p(424)), e)), (e = lj(i, e, o, s, a));
            break e;
          } else
            for (
              yg = Lf(e.stateNode.containerInfo.firstChild),
                xg = e,
                I = !0,
                zg = null,
                s = Vg(e, null, o, s),
                e.child = s;
              s;

            )
              (s.flags = (s.flags & -3) | 4096), (s = s.sibling);
        else {
          if ((Ig(), o === a)) {
            e = Zi(i, e, s);
            break e;
          }
          Xi(i, e, o, s);
        }
        e = e.child;
      }
      return e;
    case 5:
      return (
        Ah(e),
        i === null && Eg(e),
        (o = e.type),
        (a = e.pendingProps),
        (c = i !== null ? i.memoizedProps : null),
        (d = a.children),
        Ef(o, a) ? (d = null) : c !== null && Ef(o, c) && (e.flags |= 32),
        gj(i, e),
        Xi(i, e, d, s),
        e.child
      );
    case 6:
      return i === null && Eg(e), null;
    case 13:
      return oj(i, e, s);
    case 4:
      return (
        yh(e, e.stateNode.containerInfo),
        (o = e.pendingProps),
        i === null ? (e.child = Ug(e, null, o, s)) : Xi(i, e, o, s),
        e.child
      );
    case 11:
      return (
        (o = e.type),
        (a = e.pendingProps),
        (a = e.elementType === o ? a : Ci(o, a)),
        Yi(i, e, o, a, s)
      );
    case 7:
      return Xi(i, e, e.pendingProps, s), e.child;
    case 8:
      return Xi(i, e, e.pendingProps.children, s), e.child;
    case 12:
      return Xi(i, e, e.pendingProps.children, s), e.child;
    case 10:
      e: {
        if (
          ((o = e.type._context),
          (a = e.pendingProps),
          (c = e.memoizedProps),
          (d = a.value),
          G(Wg, o._currentValue),
          (o._currentValue = d),
          c !== null)
        )
          if (He(c.value, d)) {
            if (c.children === a.children && !Wf.current) {
              e = Zi(i, e, s);
              break e;
            }
          } else
            for (c = e.child, c !== null && (c.return = e); c !== null; ) {
              var h = c.dependencies;
              if (h !== null) {
                d = c.child;
                for (var g = h.firstContext; g !== null; ) {
                  if (g.context === o) {
                    if (c.tag === 1) {
                      (g = mh(-1, s & -s)), (g.tag = 2);
                      var b = c.updateQueue;
                      if (b !== null) {
                        b = b.shared;
                        var j = b.pending;
                        j === null
                          ? (g.next = g)
                          : ((g.next = j.next), (j.next = g)),
                          (b.pending = g);
                      }
                    }
                    (c.lanes |= s),
                      (g = c.alternate),
                      g !== null && (g.lanes |= s),
                      bh(c.return, s, e),
                      (h.lanes |= s);
                    break;
                  }
                  g = g.next;
                }
              } else if (c.tag === 10) d = c.type === e.type ? null : c.child;
              else if (c.tag === 18) {
                if (((d = c.return), d === null)) throw Error(p(341));
                (d.lanes |= s),
                  (h = d.alternate),
                  h !== null && (h.lanes |= s),
                  bh(d, s, e),
                  (d = c.sibling);
              } else d = c.child;
              if (d !== null) d.return = c;
              else
                for (d = c; d !== null; ) {
                  if (d === e) {
                    d = null;
                    break;
                  }
                  if (((c = d.sibling), c !== null)) {
                    (c.return = d.return), (d = c);
                    break;
                  }
                  d = d.return;
                }
              c = d;
            }
        Xi(i, e, a.children, s), (e = e.child);
      }
      return e;
    case 9:
      return (
        (a = e.type),
        (o = e.pendingProps.children),
        ch(e, s),
        (a = eh(a)),
        (o = o(a)),
        (e.flags |= 1),
        Xi(i, e, o, s),
        e.child
      );
    case 14:
      return (
        (o = e.type),
        (a = Ci(o, e.pendingProps)),
        (a = Ci(o.type, a)),
        $i(i, e, o, a, s)
      );
    case 15:
      return bj(i, e, e.type, e.pendingProps, s);
    case 17:
      return (
        (o = e.type),
        (a = e.pendingProps),
        (a = e.elementType === o ? a : Ci(o, a)),
        ij(i, e),
        (e.tag = 1),
        Zf(o) ? ((i = !0), cg(e)) : (i = !1),
        ch(e, s),
        Gi(e, o, a),
        Ii(e, o, a, s),
        jj(null, e, o, !0, i, s)
      );
    case 19:
      return xj(i, e, s);
    case 22:
      return dj(i, e, s);
  }
  throw Error(p(156, e.tag));
};
function Fk(i, e) {
  return ac(i, e);
}
function $k(i, e, s, o) {
  (this.tag = i),
    (this.key = s),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = e),
    (this.dependencies =
      this.memoizedState =
      this.updateQueue =
      this.memoizedProps =
        null),
    (this.mode = o),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null);
}
function Bg(i, e, s, o) {
  return new $k(i, e, s, o);
}
function aj(i) {
  return (i = i.prototype), !(!i || !i.isReactComponent);
}
function Zk(i) {
  if (typeof i == "function") return aj(i) ? 1 : 0;
  if (i != null) {
    if (((i = i.$$typeof), i === Da)) return 11;
    if (i === Ga) return 14;
  }
  return 2;
}
function Pg(i, e) {
  var s = i.alternate;
  return (
    s === null
      ? ((s = Bg(i.tag, e, i.key, i.mode)),
        (s.elementType = i.elementType),
        (s.type = i.type),
        (s.stateNode = i.stateNode),
        (s.alternate = i),
        (i.alternate = s))
      : ((s.pendingProps = e),
        (s.type = i.type),
        (s.flags = 0),
        (s.subtreeFlags = 0),
        (s.deletions = null)),
    (s.flags = i.flags & 14680064),
    (s.childLanes = i.childLanes),
    (s.lanes = i.lanes),
    (s.child = i.child),
    (s.memoizedProps = i.memoizedProps),
    (s.memoizedState = i.memoizedState),
    (s.updateQueue = i.updateQueue),
    (e = i.dependencies),
    (s.dependencies =
      e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
    (s.sibling = i.sibling),
    (s.index = i.index),
    (s.ref = i.ref),
    s
  );
}
function Rg(i, e, s, o, a, c) {
  var d = 2;
  if (((o = i), typeof i == "function")) aj(i) && (d = 1);
  else if (typeof i == "string") d = 5;
  else
    e: switch (i) {
      case ya:
        return Tg(s.children, a, c, e);
      case za:
        (d = 8), (a |= 8);
        break;
      case Aa:
        return (
          (i = Bg(12, s, e, a | 2)), (i.elementType = Aa), (i.lanes = c), i
        );
      case Ea:
        return (i = Bg(13, s, e, a)), (i.elementType = Ea), (i.lanes = c), i;
      case Fa:
        return (i = Bg(19, s, e, a)), (i.elementType = Fa), (i.lanes = c), i;
      case Ia:
        return pj(s, a, c, e);
      default:
        if (typeof i == "object" && i !== null)
          switch (i.$$typeof) {
            case Ba:
              d = 10;
              break e;
            case Ca:
              d = 9;
              break e;
            case Da:
              d = 11;
              break e;
            case Ga:
              d = 14;
              break e;
            case Ha:
              (d = 16), (o = null);
              break e;
          }
        throw Error(p(130, i == null ? i : typeof i, ""));
    }
  return (
    (e = Bg(d, s, e, a)), (e.elementType = i), (e.type = o), (e.lanes = c), e
  );
}
function Tg(i, e, s, o) {
  return (i = Bg(7, i, o, e)), (i.lanes = s), i;
}
function pj(i, e, s, o) {
  return (
    (i = Bg(22, i, o, e)),
    (i.elementType = Ia),
    (i.lanes = s),
    (i.stateNode = { isHidden: !1 }),
    i
  );
}
function Qg(i, e, s) {
  return (i = Bg(6, i, null, e)), (i.lanes = s), i;
}
function Sg(i, e, s) {
  return (
    (e = Bg(4, i.children !== null ? i.children : [], i.key, e)),
    (e.lanes = s),
    (e.stateNode = {
      containerInfo: i.containerInfo,
      pendingChildren: null,
      implementation: i.implementation,
    }),
    e
  );
}
function al(i, e, s, o, a) {
  (this.tag = e),
    (this.containerInfo = i),
    (this.finishedWork =
      this.pingCache =
      this.current =
      this.pendingChildren =
        null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = zc(0)),
    (this.expirationTimes = zc(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = zc(0)),
    (this.identifierPrefix = o),
    (this.onRecoverableError = a),
    (this.mutableSourceEagerHydrationData = null);
}
function bl(i, e, s, o, a, c, d, h, g) {
  return (
    (i = new al(i, e, s, h, g)),
    e === 1 ? ((e = 1), c === !0 && (e |= 8)) : (e = 0),
    (c = Bg(3, null, null, e)),
    (i.current = c),
    (c.stateNode = i),
    (c.memoizedState = {
      element: o,
      isDehydrated: s,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null,
    }),
    kh(c),
    i
  );
}
function cl(i, e, s) {
  var o = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: wa,
    key: o == null ? null : "" + o,
    children: i,
    containerInfo: e,
    implementation: s,
  };
}
function dl(i) {
  if (!i) return Vf;
  i = i._reactInternals;
  e: {
    if (Vb(i) !== i || i.tag !== 1) throw Error(p(170));
    var e = i;
    do {
      switch (e.tag) {
        case 3:
          e = e.stateNode.context;
          break e;
        case 1:
          if (Zf(e.type)) {
            e = e.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      e = e.return;
    } while (e !== null);
    throw Error(p(171));
  }
  if (i.tag === 1) {
    var s = i.type;
    if (Zf(s)) return bg(i, s, e);
  }
  return e;
}
function el(i, e, s, o, a, c, d, h, g) {
  return (
    (i = bl(s, o, !0, i, a, c, d, h, g)),
    (i.context = dl(null)),
    (s = i.current),
    (o = R()),
    (a = yi(s)),
    (c = mh(o, a)),
    (c.callback = e ?? null),
    nh(s, c, a),
    (i.current.lanes = a),
    Ac(i, a, o),
    Dk(i, o),
    i
  );
}
function fl(i, e, s, o) {
  var a = e.current,
    c = R(),
    d = yi(a);
  return (
    (s = dl(s)),
    e.context === null ? (e.context = s) : (e.pendingContext = s),
    (e = mh(c, d)),
    (e.payload = { element: i }),
    (o = o === void 0 ? null : o),
    o !== null && (e.callback = o),
    (i = nh(a, e, d)),
    i !== null && (gi(i, a, d, c), oh(i, a, d)),
    d
  );
}
function gl(i) {
  if (((i = i.current), !i.child)) return null;
  switch (i.child.tag) {
    case 5:
      return i.child.stateNode;
    default:
      return i.child.stateNode;
  }
}
function hl(i, e) {
  if (((i = i.memoizedState), i !== null && i.dehydrated !== null)) {
    var s = i.retryLane;
    i.retryLane = s !== 0 && s < e ? s : e;
  }
}
function il(i, e) {
  hl(i, e), (i = i.alternate) && hl(i, e);
}
function jl() {
  return null;
}
var kl =
  typeof reportError == "function"
    ? reportError
    : function (i) {
        console.error(i);
      };
function ll(i) {
  this._internalRoot = i;
}
ml.prototype.render = ll.prototype.render = function (i) {
  var e = this._internalRoot;
  if (e === null) throw Error(p(409));
  fl(i, e, null, null);
};
ml.prototype.unmount = ll.prototype.unmount = function () {
  var i = this._internalRoot;
  if (i !== null) {
    this._internalRoot = null;
    var e = i.containerInfo;
    Rk(function () {
      fl(null, i, null, null);
    }),
      (e[uf] = null);
  }
};
function ml(i) {
  this._internalRoot = i;
}
ml.prototype.unstable_scheduleHydration = function (i) {
  if (i) {
    var e = Hc();
    i = { blockedOn: null, target: i, priority: e };
    for (var s = 0; s < Qc.length && e !== 0 && e < Qc[s].priority; s++);
    Qc.splice(s, 0, i), s === 0 && Vc(i);
  }
};
function nl(i) {
  return !(!i || (i.nodeType !== 1 && i.nodeType !== 9 && i.nodeType !== 11));
}
function ol(i) {
  return !(
    !i ||
    (i.nodeType !== 1 &&
      i.nodeType !== 9 &&
      i.nodeType !== 11 &&
      (i.nodeType !== 8 || i.nodeValue !== " react-mount-point-unstable "))
  );
}
function pl() {}
function ql(i, e, s, o, a) {
  if (a) {
    if (typeof o == "function") {
      var c = o;
      o = function () {
        var b = gl(d);
        c.call(b);
      };
    }
    var d = el(e, o, i, 0, null, !1, !1, "", pl);
    return (
      (i._reactRootContainer = d),
      (i[uf] = d.current),
      sf(i.nodeType === 8 ? i.parentNode : i),
      Rk(),
      d
    );
  }
  for (; (a = i.lastChild); ) i.removeChild(a);
  if (typeof o == "function") {
    var h = o;
    o = function () {
      var b = gl(g);
      h.call(b);
    };
  }
  var g = bl(i, 0, !1, null, null, !1, !1, "", pl);
  return (
    (i._reactRootContainer = g),
    (i[uf] = g.current),
    sf(i.nodeType === 8 ? i.parentNode : i),
    Rk(function () {
      fl(e, g, s, o);
    }),
    g
  );
}
function rl(i, e, s, o, a) {
  var c = s._reactRootContainer;
  if (c) {
    var d = c;
    if (typeof a == "function") {
      var h = a;
      a = function () {
        var g = gl(d);
        h.call(g);
      };
    }
    fl(e, d, i, a);
  } else d = ql(s, e, i, a, o);
  return gl(d);
}
Ec = function (i) {
  switch (i.tag) {
    case 3:
      var e = i.stateNode;
      if (e.current.memoizedState.isDehydrated) {
        var s = tc(e.pendingLanes);
        s !== 0 &&
          (Cc(e, s | 1), Dk(e, B()), !(K & 6) && ((Gj = B() + 500), jg()));
      }
      break;
    case 13:
      Rk(function () {
        var o = ih(i, 1);
        if (o !== null) {
          var a = R();
          gi(o, i, 1, a);
        }
      }),
        il(i, 1);
  }
};
Fc = function (i) {
  if (i.tag === 13) {
    var e = ih(i, 134217728);
    if (e !== null) {
      var s = R();
      gi(e, i, 134217728, s);
    }
    il(i, 134217728);
  }
};
Gc = function (i) {
  if (i.tag === 13) {
    var e = yi(i),
      s = ih(i, e);
    if (s !== null) {
      var o = R();
      gi(s, i, e, o);
    }
    il(i, e);
  }
};
Hc = function () {
  return C;
};
Ic = function (i, e) {
  var s = C;
  try {
    return (C = i), e();
  } finally {
    C = s;
  }
};
yb = function (i, e, s) {
  switch (e) {
    case "input":
      if ((bb(i, s), (e = s.name), s.type === "radio" && e != null)) {
        for (s = i; s.parentNode; ) s = s.parentNode;
        for (
          s = s.querySelectorAll(
            "input[name=" + JSON.stringify("" + e) + '][type="radio"]'
          ),
            e = 0;
          e < s.length;
          e++
        ) {
          var o = s[e];
          if (o !== i && o.form === i.form) {
            var a = Db(o);
            if (!a) throw Error(p(90));
            Wa(o), bb(o, a);
          }
        }
      }
      break;
    case "textarea":
      ib(i, s);
      break;
    case "select":
      (e = s.value), e != null && fb(i, !!s.multiple, e, !1);
  }
};
Gb = Qk;
Hb = Rk;
var sl = { usingClientEntryPoint: !1, Events: [Cb, ue, Db, Eb, Fb, Qk] },
  tl = {
    findFiberByHostInstance: Wc,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom",
  },
  ul = {
    bundleType: tl.bundleType,
    version: tl.version,
    rendererPackageName: tl.rendererPackageName,
    rendererConfig: tl.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: ua.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (i) {
      return (i = Zb(i)), i === null ? null : i.stateNode;
    },
    findFiberByHostInstance: tl.findFiberByHostInstance || jl,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
  };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var vl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!vl.isDisabled && vl.supportsFiber)
    try {
      (kc = vl.inject(ul)), (lc = vl);
    } catch {}
}
reactDom_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl;
reactDom_production_min.createPortal = function (i, e) {
  var s = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!nl(e)) throw Error(p(200));
  return cl(i, e, null, s);
};
reactDom_production_min.createRoot = function (i, e) {
  if (!nl(i)) throw Error(p(299));
  var s = !1,
    o = "",
    a = kl;
  return (
    e != null &&
      (e.unstable_strictMode === !0 && (s = !0),
      e.identifierPrefix !== void 0 && (o = e.identifierPrefix),
      e.onRecoverableError !== void 0 && (a = e.onRecoverableError)),
    (e = bl(i, 1, !1, null, null, s, !1, o, a)),
    (i[uf] = e.current),
    sf(i.nodeType === 8 ? i.parentNode : i),
    new ll(e)
  );
};
reactDom_production_min.findDOMNode = function (i) {
  if (i == null) return null;
  if (i.nodeType === 1) return i;
  var e = i._reactInternals;
  if (e === void 0)
    throw typeof i.render == "function"
      ? Error(p(188))
      : ((i = Object.keys(i).join(",")), Error(p(268, i)));
  return (i = Zb(e)), (i = i === null ? null : i.stateNode), i;
};
reactDom_production_min.flushSync = function (i) {
  return Rk(i);
};
reactDom_production_min.hydrate = function (i, e, s) {
  if (!ol(e)) throw Error(p(200));
  return rl(null, i, e, !0, s);
};
reactDom_production_min.hydrateRoot = function (i, e, s) {
  if (!nl(i)) throw Error(p(405));
  var o = (s != null && s.hydratedSources) || null,
    a = !1,
    c = "",
    d = kl;
  if (
    (s != null &&
      (s.unstable_strictMode === !0 && (a = !0),
      s.identifierPrefix !== void 0 && (c = s.identifierPrefix),
      s.onRecoverableError !== void 0 && (d = s.onRecoverableError)),
    (e = el(e, null, i, 1, s ?? null, a, !1, c, d)),
    (i[uf] = e.current),
    sf(i),
    o)
  )
    for (i = 0; i < o.length; i++)
      (s = o[i]),
        (a = s._getVersion),
        (a = a(s._source)),
        e.mutableSourceEagerHydrationData == null
          ? (e.mutableSourceEagerHydrationData = [s, a])
          : e.mutableSourceEagerHydrationData.push(s, a);
  return new ml(e);
};
reactDom_production_min.render = function (i, e, s) {
  if (!ol(e)) throw Error(p(200));
  return rl(null, i, e, !1, s);
};
reactDom_production_min.unmountComponentAtNode = function (i) {
  if (!ol(i)) throw Error(p(40));
  return i._reactRootContainer
    ? (Rk(function () {
        rl(null, null, i, !1, function () {
          (i._reactRootContainer = null), (i[uf] = null);
        });
      }),
      !0)
    : !1;
};
reactDom_production_min.unstable_batchedUpdates = Qk;
reactDom_production_min.unstable_renderSubtreeIntoContainer = function (
  i,
  e,
  s,
  o
) {
  if (!ol(s)) throw Error(p(200));
  if (i == null || i._reactInternals === void 0) throw Error(p(38));
  return rl(i, e, s, !1, o);
};
reactDom_production_min.version = "18.3.1-next-f1338f8080-20240426";
function checkDCE() {
  if (
    !(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    )
  )
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
    } catch (i) {
      console.error(i);
    }
}
checkDCE(), (reactDom.exports = reactDom_production_min);
var reactDomExports = reactDom.exports,
  createRoot,
  m = reactDomExports;
(createRoot = m.createRoot), m.hydrateRoot;
function Container({ children: i, className: e = "", fluid: s = !1 }) {
  return jsxRuntimeExports.jsx("div", {
    className: `${s ? "w-full" : "container"} px-3 ${e}`,
    children: i,
  });
}
function Row({ children: i, className: e = "" }) {
  return jsxRuntimeExports.jsx("div", {
    className: `flex flex-wrap -mx-3 ${e}`,
    children: i,
  });
}
function Col({
  children: i,
  className: e = "",
  xs: s,
  md: o,
  lg: a,
  xl: c,
  xxl: d,
  xxxl: h,
  ...g
}) {
  let b = "";
  s === 1
    ? (b = "w-1/12")
    : s === 2
    ? (b = "w-2/12")
    : s === 3
    ? (b = "w-3/12")
    : s === 4
    ? (b = "w-4/12")
    : s === 5
    ? (b = "w-5/12")
    : s === 6
    ? (b = "w-6/12")
    : s === 7
    ? (b = "w-7/12")
    : s === 8
    ? (b = "w-8/12")
    : s === 9
    ? (b = "w-9/12")
    : s === 10
    ? (b = "w-10/12")
    : s === 11
    ? (b = "w-11/12")
    : s === 12 && (b = "w-full");
  let j = "";
  o === 1
    ? (j = "md:w-1/12")
    : o === 2
    ? (j = "md:w-2/12")
    : o === 3
    ? (j = "md:w-3/12")
    : o === 4
    ? (j = "md:w-4/12")
    : o === 5
    ? (j = "md:w-5/12")
    : o === 6
    ? (j = "md:w-6/12")
    : o === 7
    ? (j = "md:w-7/12")
    : o === 8
    ? (j = "md:w-8/12")
    : o === 9
    ? (j = "md:w-9/12")
    : o === 10
    ? (j = "md:w-10/12")
    : o === 11
    ? (j = "md:w-11/12")
    : o === 12 && (j = "md:w-full");
  let _ = "";
  a === 1
    ? (_ = "lg:w-1/12")
    : a === 2
    ? (_ = "lg:w-2/12")
    : a === 3
    ? (_ = "lg:w-3/12")
    : a === 4
    ? (_ = "lg:w-4/12")
    : a === 5
    ? (_ = "lg:w-5/12")
    : a === 6
    ? (_ = "lg:w-6/12")
    : a === 7
    ? (_ = "lg:w-7/12")
    : a === 8
    ? (_ = "lg:w-8/12")
    : a === 9
    ? (_ = "lg:w-9/12")
    : a === 10
    ? (_ = "lg:w-10/12")
    : a === 11
    ? (_ = "lg:w-11/12")
    : a === 12 && (_ = "lg:w-full");
  let $ = "";
  c === 1
    ? ($ = "xl:w-1/12")
    : c === 2
    ? ($ = "xl:w-2/12")
    : c === 3
    ? ($ = "xl:w-3/12")
    : c === 4
    ? ($ = "xl:w-4/12")
    : c === 5
    ? ($ = "xl:w-5/12")
    : c === 6
    ? ($ = "xl:w-6/12")
    : c === 7
    ? ($ = "xl:w-7/12")
    : c === 8
    ? ($ = "xl:w-8/12")
    : c === 9
    ? ($ = "xl:w-9/12")
    : c === 10
    ? ($ = "xl:w-10/12")
    : c === 11
    ? ($ = "xl:w-11/12")
    : c === 12 && ($ = "xl:w-full");
  let _e = "";
  d === 1
    ? (_e = "2xl:w-1/12")
    : d === 2
    ? (_e = "2xl:w-2/12")
    : d === 3
    ? (_e = "2xl:w-3/12")
    : d === 4
    ? (_e = "2xl:w-4/12")
    : d === 5
    ? (_e = "2xl:w-5/12")
    : d === 6
    ? (_e = "2xl:w-6/12")
    : d === 7
    ? (_e = "2xl:w-7/12")
    : d === 8
    ? (_e = "2xl:w-8/12")
    : d === 9
    ? (_e = "2xl:w-9/12")
    : d === 10
    ? (_e = "2xl:w-10/12")
    : d === 11
    ? (_e = "2xl:w-11/12")
    : d === 12 && (_e = "2xl:w-full");
  let nt = "";
  return (
    h === 1
      ? (nt = "3xl:w-1/12")
      : h === 2
      ? (nt = "3xl:w-2/12")
      : h === 3
      ? (nt = "3xl:w-3/12")
      : h === 4
      ? (nt = "3xl:w-4/12")
      : h === 5
      ? (nt = "3xl:w-5/12")
      : h === 6
      ? (nt = "3xl:w-6/12")
      : h === 7
      ? (nt = "3xl:w-7/12")
      : h === 8
      ? (nt = "3xl:w-8/12")
      : h === 9
      ? (nt = "3xl:w-9/12")
      : h === 10
      ? (nt = "3xl:w-10/12")
      : h === 11
      ? (nt = "3xl:w-11/12")
      : h === 12 && (nt = "3xl:w-full"),
    jsxRuntimeExports.jsx("div", {
      className: `px-3 ${b} ${j} ${_} ${$} ${_e} ${nt} ${e}`,
      ...g,
      children: i,
    })
  );
}
const playerlogo = "/assets/logo.png";
var modules = {},
  Link$1 = {},
  scrollLink = {},
  scrollSpy$2 = {},
  FUNC_ERROR_TEXT = "Expected a function",
  NAN = NaN,
  symbolTag = "[object Symbol]",
  reTrim = /^\s+|\s+$/g,
  reIsBadHex = /^[-+]0x[0-9a-f]+$/i,
  reIsBinary = /^0b[01]+$/i,
  reIsOctal = /^0o[0-7]+$/i,
  freeParseInt = parseInt,
  freeGlobal =
    typeof commonjsGlobal == "object" &&
    commonjsGlobal &&
    commonjsGlobal.Object === Object &&
    commonjsGlobal,
  freeSelf = typeof self == "object" && self && self.Object === Object && self,
  root = freeGlobal || freeSelf || Function("return this")(),
  objectProto = Object.prototype,
  objectToString = objectProto.toString,
  nativeMax = Math.max,
  nativeMin = Math.min,
  now$1 = function () {
    return root.Date.now();
  };
function debounce$1(i, e, s) {
  var o,
    a,
    c,
    d,
    h,
    g,
    b = 0,
    j = !1,
    _ = !1,
    $ = !0;
  if (typeof i != "function") throw new TypeError(FUNC_ERROR_TEXT);
  (e = toNumber(e) || 0),
    isObject$4(s) &&
      ((j = !!s.leading),
      (_ = "maxWait" in s),
      (c = _ ? nativeMax(toNumber(s.maxWait) || 0, e) : c),
      ($ = "trailing" in s ? !!s.trailing : $));
  function _e(lt) {
    var dt = o,
      ut = a;
    return (o = a = void 0), (b = lt), (d = i.apply(ut, dt)), d;
  }
  function nt(lt) {
    return (b = lt), (h = setTimeout(et, e)), j ? _e(lt) : d;
  }
  function it(lt) {
    var dt = lt - g,
      ut = lt - b,
      ft = e - dt;
    return _ ? nativeMin(ft, c - ut) : ft;
  }
  function st(lt) {
    var dt = lt - g,
      ut = lt - b;
    return g === void 0 || dt >= e || dt < 0 || (_ && ut >= c);
  }
  function et() {
    var lt = now$1();
    if (st(lt)) return tt(lt);
    h = setTimeout(et, it(lt));
  }
  function tt(lt) {
    return (h = void 0), $ && o ? _e(lt) : ((o = a = void 0), d);
  }
  function rt() {
    h !== void 0 && clearTimeout(h), (b = 0), (o = g = a = h = void 0);
  }
  function ot() {
    return h === void 0 ? d : tt(now$1());
  }
  function at() {
    var lt = now$1(),
      dt = st(lt);
    if (((o = arguments), (a = this), (g = lt), dt)) {
      if (h === void 0) return nt(g);
      if (_) return (h = setTimeout(et, e)), _e(g);
    }
    return h === void 0 && (h = setTimeout(et, e)), d;
  }
  return (at.cancel = rt), (at.flush = ot), at;
}
function throttle(i, e, s) {
  var o = !0,
    a = !0;
  if (typeof i != "function") throw new TypeError(FUNC_ERROR_TEXT);
  return (
    isObject$4(s) &&
      ((o = "leading" in s ? !!s.leading : o),
      (a = "trailing" in s ? !!s.trailing : a)),
    debounce$1(i, e, { leading: o, maxWait: e, trailing: a })
  );
}
function isObject$4(i) {
  var e = typeof i;
  return !!i && (e == "object" || e == "function");
}
function isObjectLike(i) {
  return !!i && typeof i == "object";
}
function isSymbol(i) {
  return (
    typeof i == "symbol" ||
    (isObjectLike(i) && objectToString.call(i) == symbolTag)
  );
}
function toNumber(i) {
  if (typeof i == "number") return i;
  if (isSymbol(i)) return NAN;
  if (isObject$4(i)) {
    var e = typeof i.valueOf == "function" ? i.valueOf() : i;
    i = isObject$4(e) ? e + "" : e;
  }
  if (typeof i != "string") return i === 0 ? i : +i;
  i = i.replace(reTrim, "");
  var s = reIsBinary.test(i);
  return s || reIsOctal.test(i)
    ? freeParseInt(i.slice(2), s ? 2 : 8)
    : reIsBadHex.test(i)
    ? NAN
    : +i;
}
var lodash_throttle = throttle,
  passiveEventListeners = {};
Object.defineProperty(passiveEventListeners, "__esModule", { value: !0 });
passiveEventListeners.addPassiveEventListener = function (e, s, o) {
  var a = o.name;
  a || ((a = s), console.warn("Listener must be a named function.")),
    attachedListeners.has(s) || attachedListeners.set(s, new Set());
  var c = attachedListeners.get(s);
  if (!c.has(a)) {
    var d = (function () {
      var h = !1;
      try {
        var g = Object.defineProperty({}, "passive", {
          get: function () {
            h = !0;
          },
        });
        window.addEventListener("test", null, g);
      } catch {}
      return h;
    })();
    e.addEventListener(s, o, d ? { passive: !0 } : !1), c.add(a);
  }
};
passiveEventListeners.removePassiveEventListener = function (e, s, o) {
  e.removeEventListener(s, o), attachedListeners.get(s).delete(o.name || s);
};
var attachedListeners = new Map();
Object.defineProperty(scrollSpy$2, "__esModule", { value: !0 });
var _lodash = lodash_throttle,
  _lodash2 = _interopRequireDefault$9(_lodash),
  _passiveEventListeners$1 = passiveEventListeners;
function _interopRequireDefault$9(i) {
  return i && i.__esModule ? i : { default: i };
}
var eventThrottler = function (e) {
    var s = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 66;
    return (0, _lodash2.default)(e, s);
  },
  scrollSpy$1 = {
    spyCallbacks: [],
    spySetState: [],
    scrollSpyContainers: [],
    mount: function (e, s) {
      if (e) {
        var o = eventThrottler(function (a) {
          scrollSpy$1.scrollHandler(e);
        }, s);
        scrollSpy$1.scrollSpyContainers.push(e),
          (0, _passiveEventListeners$1.addPassiveEventListener)(e, "scroll", o);
      }
    },
    isMounted: function (e) {
      return scrollSpy$1.scrollSpyContainers.indexOf(e) !== -1;
    },
    currentPositionX: function (e) {
      if (e === document) {
        var s = window.pageYOffset !== void 0,
          o = (document.compatMode || "") === "CSS1Compat";
        return s
          ? window.pageXOffset
          : o
          ? document.documentElement.scrollLeft
          : document.body.scrollLeft;
      } else return e.scrollLeft;
    },
    currentPositionY: function (e) {
      if (e === document) {
        var s = window.pageXOffset !== void 0,
          o = (document.compatMode || "") === "CSS1Compat";
        return s
          ? window.pageYOffset
          : o
          ? document.documentElement.scrollTop
          : document.body.scrollTop;
      } else return e.scrollTop;
    },
    scrollHandler: function (e) {
      var s =
        scrollSpy$1.scrollSpyContainers[
          scrollSpy$1.scrollSpyContainers.indexOf(e)
        ].spyCallbacks || [];
      s.forEach(function (o) {
        return o(
          scrollSpy$1.currentPositionX(e),
          scrollSpy$1.currentPositionY(e)
        );
      });
    },
    addStateHandler: function (e) {
      scrollSpy$1.spySetState.push(e);
    },
    addSpyHandler: function (e, s) {
      var o =
        scrollSpy$1.scrollSpyContainers[
          scrollSpy$1.scrollSpyContainers.indexOf(s)
        ];
      o.spyCallbacks || (o.spyCallbacks = []),
        o.spyCallbacks.push(e),
        e(scrollSpy$1.currentPositionX(s), scrollSpy$1.currentPositionY(s));
    },
    updateStates: function () {
      scrollSpy$1.spySetState.forEach(function (e) {
        return e();
      });
    },
    unmount: function (e, s) {
      scrollSpy$1.scrollSpyContainers.forEach(function (o) {
        return (
          o.spyCallbacks &&
          o.spyCallbacks.length &&
          o.spyCallbacks.indexOf(s) > -1 &&
          o.spyCallbacks.splice(o.spyCallbacks.indexOf(s), 1)
        );
      }),
        scrollSpy$1.spySetState &&
          scrollSpy$1.spySetState.length &&
          scrollSpy$1.spySetState.indexOf(e) > -1 &&
          scrollSpy$1.spySetState.splice(scrollSpy$1.spySetState.indexOf(e), 1),
        document.removeEventListener("scroll", scrollSpy$1.scrollHandler);
    },
    update: function () {
      return scrollSpy$1.scrollSpyContainers.forEach(function (e) {
        return scrollSpy$1.scrollHandler(e);
      });
    },
  };
scrollSpy$2.default = scrollSpy$1;
var scroller = {},
  utils = {};
Object.defineProperty(utils, "__esModule", { value: !0 });
var updateHash = function (e, s) {
    var o = e.indexOf("#") === 0 ? e.substring(1) : e,
      a = o ? "#" + o : "",
      c = window && window.location,
      d = a ? c.pathname + c.search + a : c.pathname + c.search;
    s
      ? history.pushState(history.state, "", d)
      : history.replaceState(history.state, "", d);
  },
  getHash = function () {
    return window.location.hash.replace(/^#/, "");
  },
  filterElementInContainer = function (e) {
    return function (s) {
      return e.contains
        ? e != s && e.contains(s)
        : !!(e.compareDocumentPosition(s) & 16);
    };
  },
  isPositioned = function (e) {
    return getComputedStyle(e).position !== "static";
  },
  getElementOffsetInfoUntil = function (e, s) {
    for (var o = e.offsetTop, a = e.offsetParent; a && !s(a); )
      (o += a.offsetTop), (a = a.offsetParent);
    return { offsetTop: o, offsetParent: a };
  },
  scrollOffset = function (e, s, o) {
    if (o)
      return e === document
        ? s.getBoundingClientRect().left +
            (window.scrollX || window.pageXOffset)
        : getComputedStyle(e).position !== "static"
        ? s.offsetLeft
        : s.offsetLeft - e.offsetLeft;
    if (e === document)
      return (
        s.getBoundingClientRect().top + (window.scrollY || window.pageYOffset)
      );
    if (isPositioned(e)) {
      if (s.offsetParent !== e) {
        var a = function (j) {
            return j === e || j === document;
          },
          c = getElementOffsetInfoUntil(s, a),
          d = c.offsetTop,
          h = c.offsetParent;
        if (h !== e)
          throw new Error(
            "Seems containerElement is not an ancestor of the Element"
          );
        return d;
      }
      return s.offsetTop;
    }
    if (s.offsetParent === e.offsetParent) return s.offsetTop - e.offsetTop;
    var g = function (j) {
      return j === document;
    };
    return (
      getElementOffsetInfoUntil(s, g).offsetTop -
      getElementOffsetInfoUntil(e, g).offsetTop
    );
  };
utils.default = { updateHash, getHash, filterElementInContainer, scrollOffset };
var animateScroll$1 = {},
  smooth = {};
Object.defineProperty(smooth, "__esModule", { value: !0 });
smooth.default = {
  defaultEasing: function (e) {
    return e < 0.5 ? Math.pow(e * 2, 2) / 2 : 1 - Math.pow((1 - e) * 2, 2) / 2;
  },
  linear: function (e) {
    return e;
  },
  easeInQuad: function (e) {
    return e * e;
  },
  easeOutQuad: function (e) {
    return e * (2 - e);
  },
  easeInOutQuad: function (e) {
    return e < 0.5 ? 2 * e * e : -1 + (4 - 2 * e) * e;
  },
  easeInCubic: function (e) {
    return e * e * e;
  },
  easeOutCubic: function (e) {
    return --e * e * e + 1;
  },
  easeInOutCubic: function (e) {
    return e < 0.5 ? 4 * e * e * e : (e - 1) * (2 * e - 2) * (2 * e - 2) + 1;
  },
  easeInQuart: function (e) {
    return e * e * e * e;
  },
  easeOutQuart: function (e) {
    return 1 - --e * e * e * e;
  },
  easeInOutQuart: function (e) {
    return e < 0.5 ? 8 * e * e * e * e : 1 - 8 * --e * e * e * e;
  },
  easeInQuint: function (e) {
    return e * e * e * e * e;
  },
  easeOutQuint: function (e) {
    return 1 + --e * e * e * e * e;
  },
  easeInOutQuint: function (e) {
    return e < 0.5 ? 16 * e * e * e * e * e : 1 + 16 * --e * e * e * e * e;
  },
};
var cancelEvents = {};
Object.defineProperty(cancelEvents, "__esModule", { value: !0 });
var _passiveEventListeners = passiveEventListeners,
  events$2 = ["mousedown", "mousewheel", "touchmove", "keydown"];
cancelEvents.default = {
  subscribe: function (e) {
    return (
      typeof document < "u" &&
      events$2.forEach(function (s) {
        return (0,
        _passiveEventListeners.addPassiveEventListener)(document, s, e);
      })
    );
  },
};
var scrollEvents = {};
Object.defineProperty(scrollEvents, "__esModule", { value: !0 });
var Events = {
  registered: {},
  scrollEvent: {
    register: function (e, s) {
      Events.registered[e] = s;
    },
    remove: function (e) {
      Events.registered[e] = null;
    },
  },
};
scrollEvents.default = Events;
Object.defineProperty(animateScroll$1, "__esModule", { value: !0 });
var _extends$7 =
    Object.assign ||
    function (i) {
      for (var e = 1; e < arguments.length; e++) {
        var s = arguments[e];
        for (var o in s)
          Object.prototype.hasOwnProperty.call(s, o) && (i[o] = s[o]);
      }
      return i;
    },
  _utils$2 = utils;
_interopRequireDefault$8(_utils$2);
var _smooth = smooth,
  _smooth2 = _interopRequireDefault$8(_smooth),
  _cancelEvents = cancelEvents,
  _cancelEvents2 = _interopRequireDefault$8(_cancelEvents),
  _scrollEvents$2 = scrollEvents,
  _scrollEvents2$2 = _interopRequireDefault$8(_scrollEvents$2);
function _interopRequireDefault$8(i) {
  return i && i.__esModule ? i : { default: i };
}
var getAnimationType = function (e) {
    return _smooth2.default[e.smooth] || _smooth2.default.defaultEasing;
  },
  functionWrapper = function (e) {
    return typeof e == "function"
      ? e
      : function () {
          return e;
        };
  },
  currentWindowProperties = function () {
    if (typeof window < "u")
      return window.requestAnimationFrame || window.webkitRequestAnimationFrame;
  },
  requestAnimationFrameHelper = (function () {
    return (
      currentWindowProperties() ||
      function (i, e, s) {
        window.setTimeout(i, s || 1e3 / 60, new Date().getTime());
      }
    );
  })(),
  makeData = function () {
    return {
      currentPosition: 0,
      startPosition: 0,
      targetPosition: 0,
      progress: 0,
      duration: 0,
      cancel: !1,
      target: null,
      containerElement: null,
      to: null,
      start: null,
      delta: null,
      percent: null,
      delayTimeout: null,
    };
  },
  currentPositionX = function (e) {
    var s = e.data.containerElement;
    if (s && s !== document && s !== document.body) return s.scrollLeft;
    var o = window.pageXOffset !== void 0,
      a = (document.compatMode || "") === "CSS1Compat";
    return o
      ? window.pageXOffset
      : a
      ? document.documentElement.scrollLeft
      : document.body.scrollLeft;
  },
  currentPositionY = function (e) {
    var s = e.data.containerElement;
    if (s && s !== document && s !== document.body) return s.scrollTop;
    var o = window.pageXOffset !== void 0,
      a = (document.compatMode || "") === "CSS1Compat";
    return o
      ? window.pageYOffset
      : a
      ? document.documentElement.scrollTop
      : document.body.scrollTop;
  },
  scrollContainerWidth = function (e) {
    var s = e.data.containerElement;
    if (s && s !== document && s !== document.body)
      return s.scrollWidth - s.offsetWidth;
    var o = document.body,
      a = document.documentElement;
    return Math.max(
      o.scrollWidth,
      o.offsetWidth,
      a.clientWidth,
      a.scrollWidth,
      a.offsetWidth
    );
  },
  scrollContainerHeight = function (e) {
    var s = e.data.containerElement;
    if (s && s !== document && s !== document.body)
      return s.scrollHeight - s.offsetHeight;
    var o = document.body,
      a = document.documentElement;
    return Math.max(
      o.scrollHeight,
      o.offsetHeight,
      a.clientHeight,
      a.scrollHeight,
      a.offsetHeight
    );
  },
  animateScroll = function i(e, s, o) {
    var a = s.data;
    if (!s.ignoreCancelEvents && a.cancel) {
      _scrollEvents2$2.default.registered.end &&
        _scrollEvents2$2.default.registered.end(
          a.to,
          a.target,
          a.currentPositionY
        );
      return;
    }
    if (
      ((a.delta = Math.round(a.targetPosition - a.startPosition)),
      a.start === null && (a.start = o),
      (a.progress = o - a.start),
      (a.percent = a.progress >= a.duration ? 1 : e(a.progress / a.duration)),
      (a.currentPosition = a.startPosition + Math.ceil(a.delta * a.percent)),
      a.containerElement &&
      a.containerElement !== document &&
      a.containerElement !== document.body
        ? s.horizontal
          ? (a.containerElement.scrollLeft = a.currentPosition)
          : (a.containerElement.scrollTop = a.currentPosition)
        : s.horizontal
        ? window.scrollTo(a.currentPosition, 0)
        : window.scrollTo(0, a.currentPosition),
      a.percent < 1)
    ) {
      var c = i.bind(null, e, s);
      requestAnimationFrameHelper.call(window, c);
      return;
    }
    _scrollEvents2$2.default.registered.end &&
      _scrollEvents2$2.default.registered.end(
        a.to,
        a.target,
        a.currentPosition
      );
  },
  setContainer = function (e) {
    e.data.containerElement = e
      ? e.containerId
        ? document.getElementById(e.containerId)
        : e.container && e.container.nodeType
        ? e.container
        : document
      : null;
  },
  animateTopScroll = function (e, s, o, a) {
    (s.data = s.data || makeData()), window.clearTimeout(s.data.delayTimeout);
    var c = function () {
      s.data.cancel = !0;
    };
    if (
      (_cancelEvents2.default.subscribe(c),
      setContainer(s),
      (s.data.start = null),
      (s.data.cancel = !1),
      (s.data.startPosition = s.horizontal
        ? currentPositionX(s)
        : currentPositionY(s)),
      (s.data.targetPosition = s.absolute ? e : e + s.data.startPosition),
      s.data.startPosition === s.data.targetPosition)
    ) {
      _scrollEvents2$2.default.registered.end &&
        _scrollEvents2$2.default.registered.end(
          s.data.to,
          s.data.target,
          s.data.currentPosition
        );
      return;
    }
    (s.data.delta = Math.round(s.data.targetPosition - s.data.startPosition)),
      (s.data.duration = functionWrapper(s.duration)(s.data.delta)),
      (s.data.duration = isNaN(parseFloat(s.data.duration))
        ? 1e3
        : parseFloat(s.data.duration)),
      (s.data.to = o),
      (s.data.target = a);
    var d = getAnimationType(s),
      h = animateScroll.bind(null, d, s);
    if (s && s.delay > 0) {
      s.data.delayTimeout = window.setTimeout(function () {
        _scrollEvents2$2.default.registered.begin &&
          _scrollEvents2$2.default.registered.begin(s.data.to, s.data.target),
          requestAnimationFrameHelper.call(window, h);
      }, s.delay);
      return;
    }
    _scrollEvents2$2.default.registered.begin &&
      _scrollEvents2$2.default.registered.begin(s.data.to, s.data.target),
      requestAnimationFrameHelper.call(window, h);
  },
  proceedOptions = function (e) {
    return (
      (e = _extends$7({}, e)),
      (e.data = e.data || makeData()),
      (e.absolute = !0),
      e
    );
  },
  scrollToTop = function (e) {
    animateTopScroll(0, proceedOptions(e));
  },
  scrollTo = function (e, s) {
    animateTopScroll(e, proceedOptions(s));
  },
  scrollToBottom = function (e) {
    (e = proceedOptions(e)),
      setContainer(e),
      animateTopScroll(
        e.horizontal ? scrollContainerWidth(e) : scrollContainerHeight(e),
        e
      );
  },
  scrollMore = function (e, s) {
    (s = proceedOptions(s)), setContainer(s);
    var o = s.horizontal ? currentPositionX(s) : currentPositionY(s);
    animateTopScroll(e + o, s);
  };
animateScroll$1.default = {
  animateTopScroll,
  getAnimationType,
  scrollToTop,
  scrollToBottom,
  scrollTo,
  scrollMore,
};
Object.defineProperty(scroller, "__esModule", { value: !0 });
var _extends$6 =
    Object.assign ||
    function (i) {
      for (var e = 1; e < arguments.length; e++) {
        var s = arguments[e];
        for (var o in s)
          Object.prototype.hasOwnProperty.call(s, o) && (i[o] = s[o]);
      }
      return i;
    },
  _utils$1 = utils,
  _utils2$1 = _interopRequireDefault$7(_utils$1),
  _animateScroll$1 = animateScroll$1,
  _animateScroll2$1 = _interopRequireDefault$7(_animateScroll$1),
  _scrollEvents$1 = scrollEvents,
  _scrollEvents2$1 = _interopRequireDefault$7(_scrollEvents$1);
function _interopRequireDefault$7(i) {
  return i && i.__esModule ? i : { default: i };
}
var __mapped = {},
  __activeLink = void 0;
scroller.default = {
  unmount: function () {
    __mapped = {};
  },
  register: function (e, s) {
    __mapped[e] = s;
  },
  unregister: function (e) {
    delete __mapped[e];
  },
  get: function (e) {
    return (
      __mapped[e] ||
      document.getElementById(e) ||
      document.getElementsByName(e)[0] ||
      document.getElementsByClassName(e)[0]
    );
  },
  setActiveLink: function (e) {
    return (__activeLink = e);
  },
  getActiveLink: function () {
    return __activeLink;
  },
  scrollTo: function (e, s) {
    var o = this.get(e);
    if (!o) {
      console.warn("target Element not found");
      return;
    }
    s = _extends$6({}, s, { absolute: !1 });
    var a = s.containerId,
      c = s.container,
      d = void 0;
    a
      ? (d = document.getElementById(a))
      : c && c.nodeType
      ? (d = c)
      : (d = document),
      (s.absolute = !0);
    var h = s.horizontal,
      g = _utils2$1.default.scrollOffset(d, o, h) + (s.offset || 0);
    if (!s.smooth) {
      _scrollEvents2$1.default.registered.begin &&
        _scrollEvents2$1.default.registered.begin(e, o),
        d === document
          ? s.horizontal
            ? window.scrollTo(g, 0)
            : window.scrollTo(0, g)
          : (d.scrollTop = g),
        _scrollEvents2$1.default.registered.end &&
          _scrollEvents2$1.default.registered.end(e, o);
      return;
    }
    _animateScroll2$1.default.animateTopScroll(g, s, e, o);
  },
};
var propTypes = { exports: {} },
  ReactPropTypesSecret$1 = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED",
  ReactPropTypesSecret_1 = ReactPropTypesSecret$1,
  ReactPropTypesSecret = ReactPropTypesSecret_1;
function emptyFunction() {}
function emptyFunctionWithReset() {}
emptyFunctionWithReset.resetWarningCache = emptyFunction;
var factoryWithThrowingShims = function () {
  function i(o, a, c, d, h, g) {
    if (g !== ReactPropTypesSecret) {
      var b = new Error(
        "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
      );
      throw ((b.name = "Invariant Violation"), b);
    }
  }
  i.isRequired = i;
  function e() {
    return i;
  }
  var s = {
    array: i,
    bigint: i,
    bool: i,
    func: i,
    number: i,
    object: i,
    string: i,
    symbol: i,
    any: i,
    arrayOf: e,
    element: i,
    elementType: i,
    instanceOf: e,
    node: i,
    objectOf: e,
    oneOf: e,
    oneOfType: e,
    shape: e,
    exact: e,
    checkPropTypes: emptyFunctionWithReset,
    resetWarningCache: emptyFunction,
  };
  return (s.PropTypes = s), s;
};
propTypes.exports = factoryWithThrowingShims();
var propTypesExports = propTypes.exports,
  scrollHash$2 = {};
Object.defineProperty(scrollHash$2, "__esModule", { value: !0 });
var _utils = utils,
  _utils2 = _interopRequireDefault$6(_utils);
function _interopRequireDefault$6(i) {
  return i && i.__esModule ? i : { default: i };
}
var scrollHash$1 = {
  mountFlag: !1,
  initialized: !1,
  scroller: null,
  containers: {},
  mount: function (e) {
    (this.scroller = e),
      (this.handleHashChange = this.handleHashChange.bind(this)),
      window.addEventListener("hashchange", this.handleHashChange),
      this.initStateFromHash(),
      (this.mountFlag = !0);
  },
  mapContainer: function (e, s) {
    this.containers[e] = s;
  },
  isMounted: function () {
    return this.mountFlag;
  },
  isInitialized: function () {
    return this.initialized;
  },
  initStateFromHash: function () {
    var e = this,
      s = this.getHash();
    s
      ? window.setTimeout(function () {
          e.scrollTo(s, !0), (e.initialized = !0);
        }, 10)
      : (this.initialized = !0);
  },
  scrollTo: function (e, s) {
    var o = this.scroller,
      a = o.get(e);
    if (a && (s || e !== o.getActiveLink())) {
      var c = this.containers[e] || document;
      o.scrollTo(e, { container: c });
    }
  },
  getHash: function () {
    return _utils2.default.getHash();
  },
  changeHash: function (e, s) {
    this.isInitialized() &&
      _utils2.default.getHash() !== e &&
      _utils2.default.updateHash(e, s);
  },
  handleHashChange: function () {
    this.scrollTo(this.getHash());
  },
  unmount: function () {
    (this.scroller = null),
      (this.containers = null),
      window.removeEventListener("hashchange", this.handleHashChange);
  },
};
scrollHash$2.default = scrollHash$1;
Object.defineProperty(scrollLink, "__esModule", { value: !0 });
var _extends$5 =
    Object.assign ||
    function (i) {
      for (var e = 1; e < arguments.length; e++) {
        var s = arguments[e];
        for (var o in s)
          Object.prototype.hasOwnProperty.call(s, o) && (i[o] = s[o]);
      }
      return i;
    },
  _createClass$4 = (function () {
    function i(e, s) {
      for (var o = 0; o < s.length; o++) {
        var a = s[o];
        (a.enumerable = a.enumerable || !1),
          (a.configurable = !0),
          "value" in a && (a.writable = !0),
          Object.defineProperty(e, a.key, a);
      }
    }
    return function (e, s, o) {
      return s && i(e.prototype, s), o && i(e, o), e;
    };
  })(),
  _react$4 = reactExports,
  _react2$4 = _interopRequireDefault$5(_react$4),
  _scrollSpy$1 = scrollSpy$2,
  _scrollSpy2$1 = _interopRequireDefault$5(_scrollSpy$1),
  _scroller$2 = scroller,
  _scroller2$2 = _interopRequireDefault$5(_scroller$2),
  _propTypes$2 = propTypesExports,
  _propTypes2$2 = _interopRequireDefault$5(_propTypes$2),
  _scrollHash = scrollHash$2,
  _scrollHash2 = _interopRequireDefault$5(_scrollHash);
function _interopRequireDefault$5(i) {
  return i && i.__esModule ? i : { default: i };
}
function _classCallCheck$5(i, e) {
  if (!(i instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function _possibleConstructorReturn$5(i, e) {
  if (!i)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called"
    );
  return e && (typeof e == "object" || typeof e == "function") ? e : i;
}
function _inherits$5(i, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError(
      "Super expression must either be null or a function, not " + typeof e
    );
  (i.prototype = Object.create(e && e.prototype, {
    constructor: { value: i, enumerable: !1, writable: !0, configurable: !0 },
  })),
    e &&
      (Object.setPrototypeOf ? Object.setPrototypeOf(i, e) : (i.__proto__ = e));
}
var protoTypes$1 = {
  to: _propTypes2$2.default.string.isRequired,
  containerId: _propTypes2$2.default.string,
  container: _propTypes2$2.default.object,
  activeClass: _propTypes2$2.default.string,
  activeStyle: _propTypes2$2.default.object,
  spy: _propTypes2$2.default.bool,
  horizontal: _propTypes2$2.default.bool,
  smooth: _propTypes2$2.default.oneOfType([
    _propTypes2$2.default.bool,
    _propTypes2$2.default.string,
  ]),
  offset: _propTypes2$2.default.number,
  delay: _propTypes2$2.default.number,
  isDynamic: _propTypes2$2.default.bool,
  onClick: _propTypes2$2.default.func,
  duration: _propTypes2$2.default.oneOfType([
    _propTypes2$2.default.number,
    _propTypes2$2.default.func,
  ]),
  absolute: _propTypes2$2.default.bool,
  onSetActive: _propTypes2$2.default.func,
  onSetInactive: _propTypes2$2.default.func,
  ignoreCancelEvents: _propTypes2$2.default.bool,
  hashSpy: _propTypes2$2.default.bool,
  saveHashHistory: _propTypes2$2.default.bool,
  spyThrottle: _propTypes2$2.default.number,
};
scrollLink.default = function (i, e) {
  var s = e || _scroller2$2.default,
    o = (function (c) {
      _inherits$5(d, c);
      function d(h) {
        _classCallCheck$5(this, d);
        var g = _possibleConstructorReturn$5(
          this,
          (d.__proto__ || Object.getPrototypeOf(d)).call(this, h)
        );
        return a.call(g), (g.state = { active: !1 }), g;
      }
      return (
        _createClass$4(d, [
          {
            key: "getScrollSpyContainer",
            value: function () {
              var g = this.props.containerId,
                b = this.props.container;
              return g && !b
                ? document.getElementById(g)
                : b && b.nodeType
                ? b
                : document;
            },
          },
          {
            key: "componentDidMount",
            value: function () {
              if (this.props.spy || this.props.hashSpy) {
                var g = this.getScrollSpyContainer();
                _scrollSpy2$1.default.isMounted(g) ||
                  _scrollSpy2$1.default.mount(g, this.props.spyThrottle),
                  this.props.hashSpy &&
                    (_scrollHash2.default.isMounted() ||
                      _scrollHash2.default.mount(s),
                    _scrollHash2.default.mapContainer(this.props.to, g)),
                  _scrollSpy2$1.default.addSpyHandler(this.spyHandler, g),
                  this.setState({ container: g });
              }
            },
          },
          {
            key: "componentWillUnmount",
            value: function () {
              _scrollSpy2$1.default.unmount(this.stateHandler, this.spyHandler);
            },
          },
          {
            key: "render",
            value: function () {
              var g = "";
              this.state && this.state.active
                ? (g = (
                    (this.props.className || "") +
                    " " +
                    (this.props.activeClass || "active")
                  ).trim())
                : (g = this.props.className);
              var b = {};
              this.state && this.state.active
                ? (b = _extends$5({}, this.props.style, this.props.activeStyle))
                : (b = _extends$5({}, this.props.style));
              var j = _extends$5({}, this.props);
              for (var _ in protoTypes$1) j.hasOwnProperty(_) && delete j[_];
              return (
                (j.className = g),
                (j.style = b),
                (j.onClick = this.handleClick),
                _react2$4.default.createElement(i, j)
              );
            },
          },
        ]),
        d
      );
    })(_react2$4.default.PureComponent),
    a = function () {
      var d = this;
      (this.scrollTo = function (h, g) {
        s.scrollTo(h, _extends$5({}, d.state, g));
      }),
        (this.handleClick = function (h) {
          d.props.onClick && d.props.onClick(h),
            h.stopPropagation && h.stopPropagation(),
            h.preventDefault && h.preventDefault(),
            d.scrollTo(d.props.to, d.props);
        }),
        (this.spyHandler = function (h, g) {
          var b = d.getScrollSpyContainer();
          if (
            !(
              _scrollHash2.default.isMounted() &&
              !_scrollHash2.default.isInitialized()
            )
          ) {
            var j = d.props.horizontal,
              _ = d.props.to,
              $ = null,
              _e = void 0,
              nt = void 0;
            if (j) {
              var it = 0,
                st = 0,
                et = 0;
              if (b.getBoundingClientRect) {
                var tt = b.getBoundingClientRect();
                et = tt.left;
              }
              if (!$ || d.props.isDynamic) {
                if ((($ = s.get(_)), !$)) return;
                var rt = $.getBoundingClientRect();
                (it = rt.left - et + h), (st = it + rt.width);
              }
              var ot = h - d.props.offset;
              (_e = ot >= Math.floor(it) && ot < Math.floor(st)),
                (nt = ot < Math.floor(it) || ot >= Math.floor(st));
            } else {
              var at = 0,
                lt = 0,
                dt = 0;
              if (b.getBoundingClientRect) {
                var ut = b.getBoundingClientRect();
                dt = ut.top;
              }
              if (!$ || d.props.isDynamic) {
                if ((($ = s.get(_)), !$)) return;
                var ft = $.getBoundingClientRect();
                (at = ft.top - dt + g), (lt = at + ft.height);
              }
              var ct = g - d.props.offset;
              (_e = ct >= Math.floor(at) && ct < Math.floor(lt)),
                (nt = ct < Math.floor(at) || ct >= Math.floor(lt));
            }
            var pt = s.getActiveLink();
            if (nt) {
              if (
                (_ === pt && s.setActiveLink(void 0),
                d.props.hashSpy && _scrollHash2.default.getHash() === _)
              ) {
                var mt = d.props.saveHashHistory,
                  vt = mt === void 0 ? !1 : mt;
                _scrollHash2.default.changeHash("", vt);
              }
              d.props.spy &&
                d.state.active &&
                (d.setState({ active: !1 }),
                d.props.onSetInactive && d.props.onSetInactive(_, $));
            }
            if (_e && (pt !== _ || d.state.active === !1)) {
              s.setActiveLink(_);
              var wt = d.props.saveHashHistory,
                xt = wt === void 0 ? !1 : wt;
              d.props.hashSpy && _scrollHash2.default.changeHash(_, xt),
                d.props.spy &&
                  (d.setState({ active: !0 }),
                  d.props.onSetActive && d.props.onSetActive(_, $));
            }
          }
        });
    };
  return (o.propTypes = protoTypes$1), (o.defaultProps = { offset: 0 }), o;
};
Object.defineProperty(Link$1, "__esModule", { value: !0 });
var _react$3 = reactExports,
  _react2$3 = _interopRequireDefault$4(_react$3),
  _scrollLink$2 = scrollLink,
  _scrollLink2$2 = _interopRequireDefault$4(_scrollLink$2);
function _interopRequireDefault$4(i) {
  return i && i.__esModule ? i : { default: i };
}
function _classCallCheck$4(i, e) {
  if (!(i instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function _possibleConstructorReturn$4(i, e) {
  if (!i)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called"
    );
  return e && (typeof e == "object" || typeof e == "function") ? e : i;
}
function _inherits$4(i, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError(
      "Super expression must either be null or a function, not " + typeof e
    );
  (i.prototype = Object.create(e && e.prototype, {
    constructor: { value: i, enumerable: !1, writable: !0, configurable: !0 },
  })),
    e &&
      (Object.setPrototypeOf ? Object.setPrototypeOf(i, e) : (i.__proto__ = e));
}
var LinkElement = (function (i) {
  _inherits$4(e, i);
  function e() {
    var s, o, a, c;
    _classCallCheck$4(this, e);
    for (var d = arguments.length, h = Array(d), g = 0; g < d; g++)
      h[g] = arguments[g];
    return (
      (c =
        ((o =
          ((a = _possibleConstructorReturn$4(
            this,
            (s = e.__proto__ || Object.getPrototypeOf(e)).call.apply(
              s,
              [this].concat(h)
            )
          )),
          a)),
        (a.render = function () {
          return _react2$3.default.createElement(
            "a",
            a.props,
            a.props.children
          );
        }),
        o)),
      _possibleConstructorReturn$4(a, c)
    );
  }
  return e;
})(_react2$3.default.Component);
Link$1.default = (0, _scrollLink2$2.default)(LinkElement);
var Button = {};
Object.defineProperty(Button, "__esModule", { value: !0 });
var _createClass$3 = (function () {
    function i(e, s) {
      for (var o = 0; o < s.length; o++) {
        var a = s[o];
        (a.enumerable = a.enumerable || !1),
          (a.configurable = !0),
          "value" in a && (a.writable = !0),
          Object.defineProperty(e, a.key, a);
      }
    }
    return function (e, s, o) {
      return s && i(e.prototype, s), o && i(e, o), e;
    };
  })(),
  _react$2 = reactExports,
  _react2$2 = _interopRequireDefault$3(_react$2),
  _scrollLink$1 = scrollLink,
  _scrollLink2$1 = _interopRequireDefault$3(_scrollLink$1);
function _interopRequireDefault$3(i) {
  return i && i.__esModule ? i : { default: i };
}
function _classCallCheck$3(i, e) {
  if (!(i instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function _possibleConstructorReturn$3(i, e) {
  if (!i)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called"
    );
  return e && (typeof e == "object" || typeof e == "function") ? e : i;
}
function _inherits$3(i, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError(
      "Super expression must either be null or a function, not " + typeof e
    );
  (i.prototype = Object.create(e && e.prototype, {
    constructor: { value: i, enumerable: !1, writable: !0, configurable: !0 },
  })),
    e &&
      (Object.setPrototypeOf ? Object.setPrototypeOf(i, e) : (i.__proto__ = e));
}
var ButtonElement = (function (i) {
  _inherits$3(e, i);
  function e() {
    return (
      _classCallCheck$3(this, e),
      _possibleConstructorReturn$3(
        this,
        (e.__proto__ || Object.getPrototypeOf(e)).apply(this, arguments)
      )
    );
  }
  return (
    _createClass$3(e, [
      {
        key: "render",
        value: function () {
          return _react2$2.default.createElement(
            "button",
            this.props,
            this.props.children
          );
        },
      },
    ]),
    e
  );
})(_react2$2.default.Component);
Button.default = (0, _scrollLink2$1.default)(ButtonElement);
var Element$1 = {},
  scrollElement = {};
Object.defineProperty(scrollElement, "__esModule", { value: !0 });
var _extends$4 =
    Object.assign ||
    function (i) {
      for (var e = 1; e < arguments.length; e++) {
        var s = arguments[e];
        for (var o in s)
          Object.prototype.hasOwnProperty.call(s, o) && (i[o] = s[o]);
      }
      return i;
    },
  _createClass$2 = (function () {
    function i(e, s) {
      for (var o = 0; o < s.length; o++) {
        var a = s[o];
        (a.enumerable = a.enumerable || !1),
          (a.configurable = !0),
          "value" in a && (a.writable = !0),
          Object.defineProperty(e, a.key, a);
      }
    }
    return function (e, s, o) {
      return s && i(e.prototype, s), o && i(e, o), e;
    };
  })(),
  _react$1 = reactExports,
  _react2$1 = _interopRequireDefault$2(_react$1),
  _reactDom = reactDomExports;
_interopRequireDefault$2(_reactDom);
var _scroller$1 = scroller,
  _scroller2$1 = _interopRequireDefault$2(_scroller$1),
  _propTypes$1 = propTypesExports,
  _propTypes2$1 = _interopRequireDefault$2(_propTypes$1);
function _interopRequireDefault$2(i) {
  return i && i.__esModule ? i : { default: i };
}
function _classCallCheck$2(i, e) {
  if (!(i instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function _possibleConstructorReturn$2(i, e) {
  if (!i)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called"
    );
  return e && (typeof e == "object" || typeof e == "function") ? e : i;
}
function _inherits$2(i, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError(
      "Super expression must either be null or a function, not " + typeof e
    );
  (i.prototype = Object.create(e && e.prototype, {
    constructor: { value: i, enumerable: !1, writable: !0, configurable: !0 },
  })),
    e &&
      (Object.setPrototypeOf ? Object.setPrototypeOf(i, e) : (i.__proto__ = e));
}
scrollElement.default = function (i) {
  var e = (function (s) {
    _inherits$2(o, s);
    function o(a) {
      _classCallCheck$2(this, o);
      var c = _possibleConstructorReturn$2(
        this,
        (o.__proto__ || Object.getPrototypeOf(o)).call(this, a)
      );
      return (c.childBindings = { domNode: null }), c;
    }
    return (
      _createClass$2(o, [
        {
          key: "componentDidMount",
          value: function () {
            if (typeof window > "u") return !1;
            this.registerElems(this.props.name);
          },
        },
        {
          key: "componentDidUpdate",
          value: function (c) {
            this.props.name !== c.name && this.registerElems(this.props.name);
          },
        },
        {
          key: "componentWillUnmount",
          value: function () {
            if (typeof window > "u") return !1;
            _scroller2$1.default.unregister(this.props.name);
          },
        },
        {
          key: "registerElems",
          value: function (c) {
            _scroller2$1.default.register(c, this.childBindings.domNode);
          },
        },
        {
          key: "render",
          value: function () {
            return _react2$1.default.createElement(
              i,
              _extends$4({}, this.props, { parentBindings: this.childBindings })
            );
          },
        },
      ]),
      o
    );
  })(_react2$1.default.Component);
  return (
    (e.propTypes = {
      name: _propTypes2$1.default.string,
      id: _propTypes2$1.default.string,
    }),
    e
  );
};
Object.defineProperty(Element$1, "__esModule", { value: !0 });
var _extends$3 =
    Object.assign ||
    function (i) {
      for (var e = 1; e < arguments.length; e++) {
        var s = arguments[e];
        for (var o in s)
          Object.prototype.hasOwnProperty.call(s, o) && (i[o] = s[o]);
      }
      return i;
    },
  _createClass$1 = (function () {
    function i(e, s) {
      for (var o = 0; o < s.length; o++) {
        var a = s[o];
        (a.enumerable = a.enumerable || !1),
          (a.configurable = !0),
          "value" in a && (a.writable = !0),
          Object.defineProperty(e, a.key, a);
      }
    }
    return function (e, s, o) {
      return s && i(e.prototype, s), o && i(e, o), e;
    };
  })(),
  _react = reactExports,
  _react2 = _interopRequireDefault$1(_react),
  _scrollElement$1 = scrollElement,
  _scrollElement2$1 = _interopRequireDefault$1(_scrollElement$1),
  _propTypes = propTypesExports,
  _propTypes2 = _interopRequireDefault$1(_propTypes);
function _interopRequireDefault$1(i) {
  return i && i.__esModule ? i : { default: i };
}
function _classCallCheck$1(i, e) {
  if (!(i instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function _possibleConstructorReturn$1(i, e) {
  if (!i)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called"
    );
  return e && (typeof e == "object" || typeof e == "function") ? e : i;
}
function _inherits$1(i, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError(
      "Super expression must either be null or a function, not " + typeof e
    );
  (i.prototype = Object.create(e && e.prototype, {
    constructor: { value: i, enumerable: !1, writable: !0, configurable: !0 },
  })),
    e &&
      (Object.setPrototypeOf ? Object.setPrototypeOf(i, e) : (i.__proto__ = e));
}
var ElementWrapper = (function (i) {
  _inherits$1(e, i);
  function e() {
    return (
      _classCallCheck$1(this, e),
      _possibleConstructorReturn$1(
        this,
        (e.__proto__ || Object.getPrototypeOf(e)).apply(this, arguments)
      )
    );
  }
  return (
    _createClass$1(e, [
      {
        key: "render",
        value: function () {
          var o = this,
            a = _extends$3({}, this.props);
          return (
            delete a.name,
            a.parentBindings && delete a.parentBindings,
            _react2.default.createElement(
              "div",
              _extends$3({}, a, {
                ref: function (d) {
                  o.props.parentBindings.domNode = d;
                },
              }),
              this.props.children
            )
          );
        },
      },
    ]),
    e
  );
})(_react2.default.Component);
ElementWrapper.propTypes = {
  name: _propTypes2.default.string,
  id: _propTypes2.default.string,
};
Element$1.default = (0, _scrollElement2$1.default)(ElementWrapper);
var _extends$2 =
    Object.assign ||
    function (i) {
      for (var e = 1; e < arguments.length; e++) {
        var s = arguments[e];
        for (var o in s)
          Object.prototype.hasOwnProperty.call(s, o) && (i[o] = s[o]);
      }
      return i;
    },
  _createClass = (function () {
    function i(e, s) {
      for (var o = 0; o < s.length; o++) {
        var a = s[o];
        (a.enumerable = a.enumerable || !1),
          (a.configurable = !0),
          "value" in a && (a.writable = !0),
          Object.defineProperty(e, a.key, a);
      }
    }
    return function (e, s, o) {
      return s && i(e.prototype, s), o && i(e, o), e;
    };
  })();
function _classCallCheck(i, e) {
  if (!(i instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function _possibleConstructorReturn(i, e) {
  if (!i)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called"
    );
  return e && (typeof e == "object" || typeof e == "function") ? e : i;
}
function _inherits(i, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError(
      "Super expression must either be null or a function, not " + typeof e
    );
  (i.prototype = Object.create(e && e.prototype, {
    constructor: { value: i, enumerable: !1, writable: !0, configurable: !0 },
  })),
    e &&
      (Object.setPrototypeOf ? Object.setPrototypeOf(i, e) : (i.__proto__ = e));
}
var React$1 = reactExports,
  scrollSpy = scrollSpy$2,
  defaultScroller = scroller,
  PropTypes = propTypesExports,
  scrollHash = scrollHash$2,
  protoTypes = {
    to: PropTypes.string.isRequired,
    containerId: PropTypes.string,
    container: PropTypes.object,
    activeClass: PropTypes.string,
    spy: PropTypes.bool,
    smooth: PropTypes.oneOfType([PropTypes.bool, PropTypes.string]),
    offset: PropTypes.number,
    delay: PropTypes.number,
    isDynamic: PropTypes.bool,
    onClick: PropTypes.func,
    duration: PropTypes.oneOfType([PropTypes.number, PropTypes.func]),
    absolute: PropTypes.bool,
    onSetActive: PropTypes.func,
    onSetInactive: PropTypes.func,
    ignoreCancelEvents: PropTypes.bool,
    hashSpy: PropTypes.bool,
    spyThrottle: PropTypes.number,
  },
  Helpers = {
    Scroll: function (e, s) {
      console.warn("Helpers.Scroll is deprecated since v1.7.0");
      var o = s || defaultScroller,
        a = (function (d) {
          _inherits(h, d);
          function h(g) {
            _classCallCheck(this, h);
            var b = _possibleConstructorReturn(
              this,
              (h.__proto__ || Object.getPrototypeOf(h)).call(this, g)
            );
            return c.call(b), (b.state = { active: !1 }), b;
          }
          return (
            _createClass(h, [
              {
                key: "getScrollSpyContainer",
                value: function () {
                  var b = this.props.containerId,
                    j = this.props.container;
                  return b
                    ? document.getElementById(b)
                    : j && j.nodeType
                    ? j
                    : document;
                },
              },
              {
                key: "componentDidMount",
                value: function () {
                  if (this.props.spy || this.props.hashSpy) {
                    var b = this.getScrollSpyContainer();
                    scrollSpy.isMounted(b) ||
                      scrollSpy.mount(b, this.props.spyThrottle),
                      this.props.hashSpy &&
                        (scrollHash.isMounted() || scrollHash.mount(o),
                        scrollHash.mapContainer(this.props.to, b)),
                      this.props.spy &&
                        scrollSpy.addStateHandler(this.stateHandler),
                      scrollSpy.addSpyHandler(this.spyHandler, b),
                      this.setState({ container: b });
                  }
                },
              },
              {
                key: "componentWillUnmount",
                value: function () {
                  scrollSpy.unmount(this.stateHandler, this.spyHandler);
                },
              },
              {
                key: "render",
                value: function () {
                  var b = "";
                  this.state && this.state.active
                    ? (b = (
                        (this.props.className || "") +
                        " " +
                        (this.props.activeClass || "active")
                      ).trim())
                    : (b = this.props.className);
                  var j = _extends$2({}, this.props);
                  for (var _ in protoTypes) j.hasOwnProperty(_) && delete j[_];
                  return (
                    (j.className = b),
                    (j.onClick = this.handleClick),
                    React$1.createElement(e, j)
                  );
                },
              },
            ]),
            h
          );
        })(React$1.Component),
        c = function () {
          var h = this;
          (this.scrollTo = function (g, b) {
            o.scrollTo(g, _extends$2({}, h.state, b));
          }),
            (this.handleClick = function (g) {
              h.props.onClick && h.props.onClick(g),
                g.stopPropagation && g.stopPropagation(),
                g.preventDefault && g.preventDefault(),
                h.scrollTo(h.props.to, h.props);
            }),
            (this.stateHandler = function () {
              o.getActiveLink() !== h.props.to &&
                (h.state !== null &&
                  h.state.active &&
                  h.props.onSetInactive &&
                  h.props.onSetInactive(),
                h.setState({ active: !1 }));
            }),
            (this.spyHandler = function (g) {
              var b = h.getScrollSpyContainer();
              if (!(scrollHash.isMounted() && !scrollHash.isInitialized())) {
                var j = h.props.to,
                  _ = null,
                  $ = 0,
                  _e = 0,
                  nt = 0;
                if (b.getBoundingClientRect) {
                  var it = b.getBoundingClientRect();
                  nt = it.top;
                }
                if (!_ || h.props.isDynamic) {
                  if (((_ = o.get(j)), !_)) return;
                  var st = _.getBoundingClientRect();
                  ($ = st.top - nt + g), (_e = $ + st.height);
                }
                var et = g - h.props.offset,
                  tt = et >= Math.floor($) && et < Math.floor(_e),
                  rt = et < Math.floor($) || et >= Math.floor(_e),
                  ot = o.getActiveLink();
                if (rt)
                  return (
                    j === ot && o.setActiveLink(void 0),
                    h.props.hashSpy &&
                      scrollHash.getHash() === j &&
                      scrollHash.changeHash(),
                    h.props.spy &&
                      h.state.active &&
                      (h.setState({ active: !1 }),
                      h.props.onSetInactive && h.props.onSetInactive()),
                    scrollSpy.updateStates()
                  );
                if (tt && ot !== j)
                  return (
                    o.setActiveLink(j),
                    h.props.hashSpy && scrollHash.changeHash(j),
                    h.props.spy &&
                      (h.setState({ active: !0 }),
                      h.props.onSetActive && h.props.onSetActive(j)),
                    scrollSpy.updateStates()
                  );
              }
            });
        };
      return (a.propTypes = protoTypes), (a.defaultProps = { offset: 0 }), a;
    },
    Element: function (e) {
      console.warn("Helpers.Element is deprecated since v1.7.0");
      var s = (function (o) {
        _inherits(a, o);
        function a(c) {
          _classCallCheck(this, a);
          var d = _possibleConstructorReturn(
            this,
            (a.__proto__ || Object.getPrototypeOf(a)).call(this, c)
          );
          return (d.childBindings = { domNode: null }), d;
        }
        return (
          _createClass(a, [
            {
              key: "componentDidMount",
              value: function () {
                if (typeof window > "u") return !1;
                this.registerElems(this.props.name);
              },
            },
            {
              key: "componentDidUpdate",
              value: function (d) {
                this.props.name !== d.name &&
                  this.registerElems(this.props.name);
              },
            },
            {
              key: "componentWillUnmount",
              value: function () {
                if (typeof window > "u") return !1;
                defaultScroller.unregister(this.props.name);
              },
            },
            {
              key: "registerElems",
              value: function (d) {
                defaultScroller.register(d, this.childBindings.domNode);
              },
            },
            {
              key: "render",
              value: function () {
                return React$1.createElement(
                  e,
                  _extends$2({}, this.props, {
                    parentBindings: this.childBindings,
                  })
                );
              },
            },
          ]),
          a
        );
      })(React$1.Component);
      return (
        (s.propTypes = { name: PropTypes.string, id: PropTypes.string }), s
      );
    },
  },
  Helpers_1 = Helpers;
Object.defineProperty(modules, "__esModule", { value: !0 });
modules.Helpers =
  modules.ScrollElement =
  modules.ScrollLink =
  modules.animateScroll =
  modules.scrollSpy =
  modules.Events =
  modules.scroller =
  modules.Element =
  modules.Button =
  Link =
  modules.Link =
    void 0;
var _Link = Link$1,
  _Link2 = _interopRequireDefault(_Link),
  _Button = Button,
  _Button2 = _interopRequireDefault(_Button),
  _Element = Element$1,
  _Element2 = _interopRequireDefault(_Element),
  _scroller = scroller,
  _scroller2 = _interopRequireDefault(_scroller),
  _scrollEvents = scrollEvents,
  _scrollEvents2 = _interopRequireDefault(_scrollEvents),
  _scrollSpy = scrollSpy$2,
  _scrollSpy2 = _interopRequireDefault(_scrollSpy),
  _animateScroll = animateScroll$1,
  _animateScroll2 = _interopRequireDefault(_animateScroll),
  _scrollLink = scrollLink,
  _scrollLink2 = _interopRequireDefault(_scrollLink),
  _scrollElement = scrollElement,
  _scrollElement2 = _interopRequireDefault(_scrollElement),
  _Helpers = Helpers_1,
  _Helpers2 = _interopRequireDefault(_Helpers);
function _interopRequireDefault(i) {
  return i && i.__esModule ? i : { default: i };
}
var Link = (modules.Link = _Link2.default);
modules.Button = _Button2.default;
modules.Element = _Element2.default;
modules.scroller = _scroller2.default;
modules.Events = _scrollEvents2.default;
modules.scrollSpy = _scrollSpy2.default;
modules.animateScroll = _animateScroll2.default;
modules.ScrollLink = _scrollLink2.default;
modules.ScrollElement = _scrollElement2.default;
modules.Helpers = _Helpers2.default;
modules.default = {
  Link: _Link2.default,
  Button: _Button2.default,
  Element: _Element2.default,
  scroller: _scroller2.default,
  Events: _scrollEvents2.default,
  scrollSpy: _scrollSpy2.default,
  animateScroll: _animateScroll2.default,
  ScrollLink: _scrollLink2.default,
  ScrollElement: _scrollElement2.default,
  Helpers: _Helpers2.default,
};
function Logo() {
  return jsxRuntimeExports.jsx(Link, {
    className: "logo block cursor-pointer",
    to: "banner",
    spy: !0,
    smooth: !0,
    duration: 600,
    offset: 0,
    children: jsxRuntimeExports.jsx("img", {
      src: playerlogo,
      alt: "Maru Logo",
    }),
  });
}
function Social$1({ className: i }) {
  const e = [
    {
      name: "x",
      icon: `<svg width="31" height="31" viewBox="0 0 31 31" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clip-path="url(#clip0_431_739)">
              <g clip-path="url(#clip1_431_739)">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M12.0465 16.5851L-0.349121 1.18213H9.46911L17.1209 10.7022L25.2955 1.22499H30.7029L19.7354 13.9552L32.7398 30.1349H22.9509L14.6656 19.8396L5.82024 30.1063H0.383583L12.0465 16.5851ZM24.3776 27.281L5.67109 4.03603H8.0412L26.7242 27.281H24.3776Z" fill="#0B0101"/>
              </g>
              </g>
              <defs>
              <clipPath id="clip0_431_739">
              <rect width="30.3339" height="30.3339" fill="white" transform="translate(0.0483398 -0.00292969)"/>
              </clipPath>
              <clipPath id="clip1_431_739">
              <rect width="30.3339" height="30.3339" fill="white" transform="translate(0.0483398 -0.00292969)"/>
              </clipPath>
              </defs>
            </svg>
`,
      url: "https://x.com/ryuji_ethcto",
    },
    {
      name: "telegram",
      icon: `<svg width="32" height="31" viewBox="0 0 32 31" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clip-path="url(#clip0_431_745)">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M27.9453 0.20909C29.587 -0.600066 31.3472 1.02494 31.0572 3.08231L27.6333 27.3828C27.303 29.7258 25.1046 31.0703 23.2681 29.9027C21.7314 28.9256 19.4514 27.4218 17.3966 25.8502C16.3705 25.0654 13.2288 22.549 13.6149 20.7576C13.9452 19.2259 19.2269 13.471 22.2451 10.0485C23.4306 8.70409 22.8907 7.92743 21.4905 9.16526C18.0172 12.2359 12.4407 16.9044 10.5967 18.2183C8.96966 19.3774 8.12015 19.5752 7.10686 19.3774C5.2565 19.0166 3.54099 18.4577 2.14041 17.7781C0.24743 16.8596 0.339636 13.8146 2.13913 12.9278L27.9453 0.20909Z" fill="#0B0101"/>
              </g>
              <defs>
              <clipPath id="clip0_431_745">
              <rect width="30.3339" height="30.3339" fill="white" transform="translate(0.754883 -0.00292969)"/>
              </clipPath>
              </defs>
              </svg>
`,
      url: "https://t.me/RYUJICTO_ETH",
    },
  ];
  return jsxRuntimeExports.jsx("ul", {
    className: `social-list2 flex items-center flex-wrap gap-2 ${i}`,
    children: e.map((s, o) =>
      jsxRuntimeExports.jsx(
        "li",
        {
          children: jsxRuntimeExports.jsx("a", {
            href: s.url,
            target: "_blank",
            className: "social-link2 flex items-center justify-center ml-1",
            dangerouslySetInnerHTML: { __html: s.icon },
          }),
        },
        o
      )
    ),
  });
}
function Header() {
  const [i, e] = reactExports.useState(!1),
    [s, o] = reactExports.useState(!1);
  return (
    reactExports.useEffect(() => {
      const a = () => {
        const c = window.scrollY > 200;
        o(c);
      };
      return (
        window.addEventListener("scroll", a),
        () => {
          window.removeEventListener("scroll", a);
        }
      );
    }, [s, o]),
    jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {
      children: jsxRuntimeExports.jsx("header", {
        className: `heading ${s ? "position-fixed" : ""}`,
        children: jsxRuntimeExports.jsx(Container, {
          children: jsxRuntimeExports.jsxs("div", {
            className: "heading-wrap flex justify-between",
            children: [
              jsxRuntimeExports.jsx(Logo, {}),
              jsxRuntimeExports.jsx("div", {
                className: "heading-actions flex items-center flex-wrap",
                children: jsxRuntimeExports.jsx(Social$1, {}),
              }),
            ],
          }),
        }),
      }),
    })
  );
}
var DefaultContext = {
    color: void 0,
    size: void 0,
    className: void 0,
    style: void 0,
    attr: void 0,
  },
  IconContext = React$2.createContext && React$2.createContext(DefaultContext),
  _excluded = ["attr", "size", "title"];
function _objectWithoutProperties(i, e) {
  if (i == null) return {};
  var s = _objectWithoutPropertiesLoose(i, e),
    o,
    a;
  if (Object.getOwnPropertySymbols) {
    var c = Object.getOwnPropertySymbols(i);
    for (a = 0; a < c.length; a++)
      (o = c[a]),
        !(e.indexOf(o) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(i, o) &&
          (s[o] = i[o]);
  }
  return s;
}
function _objectWithoutPropertiesLoose(i, e) {
  if (i == null) return {};
  var s = {};
  for (var o in i)
    if (Object.prototype.hasOwnProperty.call(i, o)) {
      if (e.indexOf(o) >= 0) continue;
      s[o] = i[o];
    }
  return s;
}
function _extends$1() {
  return (
    (_extends$1 = Object.assign
      ? Object.assign.bind()
      : function (i) {
          for (var e = 1; e < arguments.length; e++) {
            var s = arguments[e];
            for (var o in s)
              Object.prototype.hasOwnProperty.call(s, o) && (i[o] = s[o]);
          }
          return i;
        }),
    _extends$1.apply(this, arguments)
  );
}
function ownKeys(i, e) {
  var s = Object.keys(i);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(i);
    e &&
      (o = o.filter(function (a) {
        return Object.getOwnPropertyDescriptor(i, a).enumerable;
      })),
      s.push.apply(s, o);
  }
  return s;
}
function _objectSpread(i) {
  for (var e = 1; e < arguments.length; e++) {
    var s = arguments[e] != null ? arguments[e] : {};
    e % 2
      ? ownKeys(Object(s), !0).forEach(function (o) {
          _defineProperty(i, o, s[o]);
        })
      : Object.getOwnPropertyDescriptors
      ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(s))
      : ownKeys(Object(s)).forEach(function (o) {
          Object.defineProperty(i, o, Object.getOwnPropertyDescriptor(s, o));
        });
  }
  return i;
}
function _defineProperty(i, e, s) {
  return (
    (e = _toPropertyKey(e)),
    e in i
      ? Object.defineProperty(i, e, {
          value: s,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (i[e] = s),
    i
  );
}
function _toPropertyKey(i) {
  var e = _toPrimitive(i, "string");
  return typeof e == "symbol" ? e : e + "";
}
function _toPrimitive(i, e) {
  if (typeof i != "object" || !i) return i;
  var s = i[Symbol.toPrimitive];
  if (s !== void 0) {
    var o = s.call(i, e);
    if (typeof o != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(i);
}
function Tree2Element(i) {
  return (
    i &&
    i.map((e, s) =>
      React$2.createElement(
        e.tag,
        _objectSpread({ key: s }, e.attr),
        Tree2Element(e.child)
      )
    )
  );
}
function GenIcon(i) {
  return (e) =>
    React$2.createElement(
      IconBase,
      _extends$1({ attr: _objectSpread({}, i.attr) }, e),
      Tree2Element(i.child)
    );
}
function IconBase(i) {
  var e = (s) => {
    var { attr: o, size: a, title: c } = i,
      d = _objectWithoutProperties(i, _excluded),
      h = a || s.size || "1em",
      g;
    return (
      s.className && (g = s.className),
      i.className && (g = (g ? g + " " : "") + i.className),
      React$2.createElement(
        "svg",
        _extends$1(
          { stroke: "currentColor", fill: "currentColor", strokeWidth: "0" },
          s.attr,
          o,
          d,
          {
            className: g,
            style: _objectSpread(
              _objectSpread({ color: i.color || s.color }, s.style),
              i.style
            ),
            height: h,
            width: h,
            xmlns: "http://www.w3.org/2000/svg",
          }
        ),
        c && React$2.createElement("title", null, c),
        i.children
      )
    );
  };
  return IconContext !== void 0
    ? React$2.createElement(IconContext.Consumer, null, (s) => e(s))
    : e(DefaultContext);
}
function FaPause$1(i) {
  return GenIcon({
    attr: { viewBox: "0 0 320 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M48 64C21.5 64 0 85.5 0 112L0 400c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-288c0-26.5-21.5-48-48-48L48 64zm192 0c-26.5 0-48 21.5-48 48l0 288c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-288c0-26.5-21.5-48-48-48l-32 0z",
        },
        child: [],
      },
    ],
  })(i);
}
function FaPlay$1(i) {
  return GenIcon({
    attr: { viewBox: "0 0 384 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80L0 432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z",
        },
        child: [],
      },
    ],
  })(i);
}
const song = "/assets/song.mp3";
function LuCopyCheck(i) {
  return GenIcon({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      { tag: "path", attr: { d: "m12 15 2 2 4-4" }, child: [] },
      {
        tag: "rect",
        attr: { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" },
        child: [],
      },
      {
        tag: "path",
        attr: { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" },
        child: [],
      },
    ],
  })(i);
}
function LuCopy(i) {
  return GenIcon({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "rect",
        attr: { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" },
        child: [],
      },
      {
        tag: "path",
        attr: { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" },
        child: [],
      },
    ],
  })(i);
}
function Contract() {
  const i = "0xTBA",
    [e, s] = reactExports.useState(!1),
    o = () => {
      navigator.clipboard.writeText(i),
        s(!0),
        setTimeout(() => {
          s(!1);
        }, 3e3);
    };
  return jsxRuntimeExports.jsx("div", {
    className:
      "bg-[#FFDD96] p-1 border border-black rounded-[10px] max-w-max address-block",
    children: jsxRuntimeExports.jsxs("div", {
      className:
        "token flex items-center gap-4 justify-between py-3 px-[14px] rounded-[10px] bg-[#FFEABE]  border border-black relative z-[1]",
      children: [
        jsxRuntimeExports.jsx("div", {
          className: "overflow-auto copy-text",
          children: jsxRuntimeExports.jsxs("p", {
            className:
              "text-xs md:text-[17.49px] font-bold tracking-[0.29px] capitalize text-black w-[220px] md:w-full flex",
            children: [
              jsxRuntimeExports.jsx("span", {
                className: "contractLabel",
                children: "CA : ",
              }),
              jsxRuntimeExports.jsx("span", { children: i }),
            ],
          }),
        }),
        jsxRuntimeExports.jsx("button", {
          onClick: () => o(),
          className: "bg-transparent p-0 border-0",
          children: e
            ? jsxRuntimeExports.jsx(LuCopyCheck, {
                className: "w-5 h-5 text-black",
              })
            : jsxRuntimeExports.jsx(LuCopy, {
                className: "w-5 h-5 text-black",
              }),
        }),
      ],
    }),
  });
}
function Banner() {
  const [i, e] = reactExports.useState(!1),
    s = reactExports.useRef(null),
    o = () => {
      i ? s.current.pause() : s.current.play(), e(!i);
    };
  return jsxRuntimeExports.jsxs("div", {
    className: "banner w-full relative z-[1]",
    children: [
      jsxRuntimeExports.jsx("div", {
        className: "bannerContract",
        children: jsxRuntimeExports.jsx(Contract, {}),
      }),
      jsxRuntimeExports.jsx("audio", {
        ref: s,
        className: "hidden",
        src: song,
      }),
      // jsxRuntimeExports.jsxs("div", {
      //   className:
      //     "videobtn absolute z-10 right-0 md:right-12 bottom-0 md:bottom-[50px] w-[110px] md:w-[126px] flex",
      //   children: [
      //     jsxRuntimeExports.jsxs("div", {
      //       className: "relative circle",
      //       onClick: o,
      //       children: [
      //         jsxRuntimeExports.jsx("svg", {
      //           className: "circlebtn",
      //           width: "70",
      //           height: "70",
      //           viewBox: "0 0 70 70",
      //           fill: "none",
      //           xmlns: "http://www.w3.org/2000/svg",
      //           children: jsxRuntimeExports.jsx("circle", {
      //             cx: "35",
      //             cy: "35",
      //             r: "34",
      //             fill: "#FFCB5D",
      //             stroke: "black",
      //             strokeWidth: "2",
      //           }),
      //         }),
      //         i
      //           ? jsxRuntimeExports.jsx(FaPause$1, {
      //               className:
      //                 "absolute cursor-pointer playbtn left-1/2 top-1/2 w-6 h-6 text-black z-30 translate-x-[-50%] translate-y-[-50%]",
      //             })
      //           : jsxRuntimeExports.jsx(FaPlay$1, {
      //               className:
      //                 "absolute pausebtn left-1/2 top-1/2 w-6 h-6 text-black z-30 translate-x-[-50%] translate-y-[-50%]",
      //             }),
      //       ],
      //     }),
      //     jsxRuntimeExports.jsx("div", {
      //       className: "absolute z-20 top-1/2 translate-y-[-50%] right-5",
      //       children: jsxRuntimeExports.jsxs("svg", {
      //         width: "24",
      //         height: "24",
      //         viewBox: "0 0 24 24",
      //         fill: "none",
      //         xmlns: "http://www.w3.org/2000/svg",
      //         children: [
      //           jsxRuntimeExports.jsx("path", {
      //             d: "M2 10V14C2 16 3 17 5 17H6.43C6.8 17 7.17 17.11 7.49 17.3L10.41 19.13C12.93 20.71 15 19.56 15 16.59V7.41003C15 4.43003 12.93 3.29003 10.41 4.87003L7.49 6.70003C7.17 6.89003 6.8 7.00003 6.43 7.00003H5C3 7.00003 2 8.00003 2 10Z",
      //             stroke: "white",
      //             strokeWidth: "1.5",
      //           }),
      //           jsxRuntimeExports.jsx("path", {
      //             d: "M18 8C19.78 10.37 19.78 13.63 18 16",
      //             stroke: "white",
      //             strokeWidth: "1.5",
      //             strokeLinecap: "round",
      //             strokeLinejoin: "round",
      //           }),
      //           jsxRuntimeExports.jsx("path", {
      //             d: "M19.8301 5.5C22.7201 9.35 22.7201 14.65 19.8301 18.5",
      //             stroke: "white",
      //             strokeWidth: "1.5",
      //             strokeLinecap: "round",
      //             strokeLinejoin: "round",
      //           }),
      //         ],
      //       }),
      //     }),
      //   ],
      // }),
    ],
  });
}
var dist = {};
function ___$insertStyle(i) {
  if (typeof window > "u") return;
  const e = document.createElement("style");
  return (
    e.setAttribute("type", "text/css"),
    (e.innerHTML = i),
    document.head.appendChild(e),
    i
  );
}
Object.defineProperty(dist, "__esModule", { value: !0 });
var React = reactExports;
function _interopDefaultLegacy(i) {
  return i && typeof i == "object" && "default" in i ? i : { default: i };
}
var React__default = _interopDefaultLegacy(React);
___$insertStyle(`.rfm-marquee-container {
  overflow-x: hidden;
  display: flex;
  flex-direction: row;
  position: relative;
  width: var(--width);
  transform: var(--transform);
}
.rfm-marquee-container:hover div {
  animation-play-state: var(--pause-on-hover);
}
.rfm-marquee-container:active div {
  animation-play-state: var(--pause-on-click);
}

.rfm-overlay {
  position: absolute;
  width: 100%;
  height: 100%;
}
.rfm-overlay::before, .rfm-overlay::after {
  background: linear-gradient(to right, var(--gradient-color), rgba(255, 255, 255, 0));
  content: "";
  height: 100%;
  position: absolute;
  width: var(--gradient-width);
  z-index: 2;
  pointer-events: none;
  touch-action: none;
}
.rfm-overlay::after {
  right: 0;
  top: 0;
  transform: rotateZ(180deg);
}
.rfm-overlay::before {
  left: 0;
  top: 0;
}

.rfm-marquee {
  flex: 0 0 auto;
  min-width: var(--min-width);
  z-index: 1;
  display: flex;
  flex-direction: row;
  align-items: center;
  animation: scroll var(--duration) linear var(--delay) var(--iteration-count);
  animation-play-state: var(--play);
  animation-delay: var(--delay);
  animation-direction: var(--direction);
}
@keyframes scroll {
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-100%);
  }
}

.rfm-initial-child-container {
  flex: 0 0 auto;
  display: flex;
  min-width: auto;
  flex-direction: row;
  align-items: center;
}

.rfm-child {
  transform: var(--transform);
}`);
const Marquee = React.forwardRef(function (
  {
    style: e = {},
    className: s = "",
    autoFill: o = !1,
    play: a = !0,
    pauseOnHover: c = !1,
    pauseOnClick: d = !1,
    direction: h = "left",
    speed: g = 50,
    delay: b = 0,
    loop: j = 0,
    gradient: _ = !1,
    gradientColor: $ = "white",
    gradientWidth: _e = 200,
    onFinish: nt,
    onCycleComplete: it,
    onMount: st,
    children: et,
  },
  tt
) {
  const [rt, ot] = React.useState(0),
    [at, lt] = React.useState(0),
    [dt, ut] = React.useState(1),
    [ft, ct] = React.useState(!1),
    pt = React.useRef(null),
    mt = tt || pt,
    vt = React.useRef(null),
    wt = React.useCallback(() => {
      if (vt.current && mt.current) {
        const At = mt.current.getBoundingClientRect(),
          Et = vt.current.getBoundingClientRect();
        let Rt = At.width,
          Ct = Et.width;
        (h === "up" || h === "down") && ((Rt = At.height), (Ct = Et.height)),
          ut(o && Rt && Ct && Ct < Rt ? Math.ceil(Rt / Ct) : 1),
          ot(Rt),
          lt(Ct);
      }
    }, [o, mt, h]);
  React.useEffect(() => {
    if (ft && (wt(), vt.current && mt.current)) {
      const At = new ResizeObserver(() => wt());
      return (
        At.observe(mt.current),
        At.observe(vt.current),
        () => {
          At && At.disconnect();
        }
      );
    }
  }, [wt, mt, ft]),
    React.useEffect(() => {
      wt();
    }, [wt, et]),
    React.useEffect(() => {
      ct(!0);
    }, []),
    React.useEffect(() => {
      typeof st == "function" && st();
    }, []);
  const xt = React.useMemo(
      () => (o ? (at * dt) / g : at < rt ? rt / g : at / g),
      [o, rt, at, dt, g]
    ),
    bt = React.useMemo(
      () =>
        Object.assign(Object.assign({}, e), {
          "--pause-on-hover": !a || c ? "paused" : "running",
          "--pause-on-click": !a || (c && !d) || d ? "paused" : "running",
          "--width": h === "up" || h === "down" ? "100vh" : "100%",
          "--transform":
            h === "up"
              ? "rotate(-90deg)"
              : h === "down"
              ? "rotate(90deg)"
              : "none",
        }),
      [e, a, c, d, h]
    ),
    kt = React.useMemo(
      () => ({
        "--gradient-color": $,
        "--gradient-width": typeof _e == "number" ? `${_e}px` : _e,
      }),
      [$, _e]
    ),
    ht = React.useMemo(
      () => ({
        "--play": a ? "running" : "paused",
        "--direction": h === "left" ? "normal" : "reverse",
        "--duration": `${xt}s`,
        "--delay": `${b}s`,
        "--iteration-count": j ? `${j}` : "infinite",
        "--min-width": o ? "auto" : "100%",
      }),
      [a, h, xt, b, j, o]
    ),
    gt = React.useMemo(
      () => ({
        "--transform":
          h === "up"
            ? "rotate(90deg)"
            : h === "down"
            ? "rotate(-90deg)"
            : "none",
      }),
      [h]
    ),
    yt = React.useCallback(
      (At) =>
        [...Array(Number.isFinite(At) && At >= 0 ? At : 0)].map((Et, Rt) =>
          React__default.default.createElement(
            React.Fragment,
            { key: Rt },
            React.Children.map(et, (Ct) =>
              React__default.default.createElement(
                "div",
                { style: gt, className: "rfm-child" },
                Ct
              )
            )
          )
        ),
      [gt, et]
    );
  return ft
    ? React__default.default.createElement(
        "div",
        { ref: mt, style: bt, className: "rfm-marquee-container " + s },
        _ &&
          React__default.default.createElement("div", {
            style: kt,
            className: "rfm-overlay",
          }),
        React__default.default.createElement(
          "div",
          {
            className: "rfm-marquee",
            style: ht,
            onAnimationIteration: it,
            onAnimationEnd: nt,
          },
          React__default.default.createElement(
            "div",
            { className: "rfm-initial-child-container", ref: vt },
            React.Children.map(et, (At) =>
              React__default.default.createElement(
                "div",
                { style: gt, className: "rfm-child" },
                At
              )
            )
          ),
          yt(dt - 1)
        ),
        React__default.default.createElement(
          "div",
          { className: "rfm-marquee", style: ht },
          yt(dt)
        )
      )
    : null;
});
var _default = (dist.default = Marquee);
function PageMarquee() {
  return jsxRuntimeExports.jsx("div", {
    className:
      "common-marquee cmarquee  border-black border-[2px] lg:border-[3px] bg-[#FF5A60] py-4 md:py-5 lg:py-[34px]",
    children: jsxRuntimeExports.jsx(_default, {
      autoFill: !0,
      speed: 60,
      children: jsxRuntimeExports.jsxs("div", {
        className: "flex items-center gap-4 lg:gap-[22px] mr-4 lg:mr-[22px]",
        children: [
          jsxRuntimeExports.jsx("svg", {
            width: "32",
            height: "30",
            viewBox: "0 0 32 30",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            children: jsxRuntimeExports.jsx("path", {
              d: "M7.89402 2.07999L7.88205 2.08683L7.87047 2.09432C6.72696 2.83424 5.97032 3.84206 5.62844 5.107L5.62828 5.10696L5.62529 5.11928C5.31638 6.38922 5.50978 7.62684 6.18373 8.80716L6.81611 9.93445L5.56809 9.90732L5.56809 9.9072H5.55722C4.17383 9.9072 2.98546 10.3676 2.02522 11.2936L2.02516 11.2935L2.01873 11.2999C1.09563 12.223 0.601719 13.3731 0.534315 14.7211L0.533691 14.7336V14.7461C0.533691 16.1295 0.994101 17.3179 1.92005 18.2781L1.91999 18.2782L1.92642 18.2846C2.84952 19.2077 3.99954 19.7016 5.34762 19.769L5.34761 19.7692L5.36096 19.7695L6.44439 19.7947L5.8779 20.6567L5.87782 20.6567L5.87244 20.6652C5.13384 21.8403 4.87186 23.0898 5.11165 24.3915L5.11304 24.399L5.11467 24.4066C5.38933 25.6768 6.09796 26.7056 7.20998 27.4806L7.21973 27.4874L7.22979 27.4937C8.40228 28.2307 9.63711 28.4953 10.9122 28.2541L10.9122 28.2542L10.9223 28.2521C12.221 27.9786 13.2675 27.2719 14.0451 26.1562L14.0452 26.1562L14.0498 26.1494L15.311 24.2746L16.4333 26.2131L16.4395 26.2238L16.4463 26.2342C17.1862 27.3777 18.194 28.1344 19.4589 28.4762L19.4589 28.4764L19.4712 28.4794C20.7424 28.7886 21.9938 28.594 23.2018 27.9229L23.2119 27.9173L23.2217 27.9112C24.3723 27.2006 25.1181 26.2024 25.4285 24.9314C25.7689 23.6333 25.5941 22.3772 24.9163 21.191L24.9163 21.191L24.9137 21.1865L24.2575 20.0655L25.5332 20.0926L25.5332 20.0927H25.5438C26.9216 20.0927 28.0963 19.6514 29.0294 18.7528L29.0297 18.7525C29.9884 17.8281 30.4994 16.6593 30.5668 15.2782L30.5674 15.266V15.2538C30.5674 13.872 30.1077 12.6962 29.1779 11.7647C28.2565 10.8108 27.1056 10.2985 25.7534 10.2309L25.741 10.2303H25.7285H24.6564L25.2267 9.33781L25.2286 9.33469C25.9667 8.16053 26.2157 6.92302 25.9418 5.64706C25.7002 4.34593 25.0075 3.29744 23.8911 2.51934L23.884 2.51442L23.8768 2.50975C22.7265 1.76544 21.4865 1.52003 20.1838 1.79299C18.906 2.03608 17.8613 2.74885 17.0576 3.88747L17.0576 3.88744L17.0536 3.8932L15.79 5.73742L14.6658 3.82965L14.6658 3.82962L14.6616 3.82277C13.9216 2.61175 12.8917 1.83073 11.5822 1.52018C10.3122 1.21162 9.07442 1.40548 7.89402 2.07999Z",
              fill: "white",
              stroke: "black",
            }),
          }),
          jsxRuntimeExports.jsx("h4", {
            className: "mb-0 text-uppercase !text-white",
            children: "$RYUJI",
          }),
        ],
      }),
    }),
  });
}
function Social({ className: i }) {
  const e = [
    {
      name: "x",
      url: "https://x.com/ryuji_ethcto",
      icon: '<svg width="48" height="43" viewBox="0 0 48 43" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_431_760)"><g clip-path="url(#clip1_431_760)"><path d="M35.3915 0.681756L42.0918 0.213225L28.6344 18.0755L47.5108 39.7011L33.9339 40.6505L22.3866 27.5489L11.1881 42.241L4.48785 42.7096L18.923 23.6272L0.832031 3.09839L14.7616 2.12434L25.259 14.1477L35.3915 0.681756ZM35.5017 36.4656L39.2045 36.2067L12.999 6.05709L8.94352 6.34067L35.5017 36.4656Z" fill="black"/></g></g><defs><clipPath id="clip0_431_760"><rect width="44.0018" height="39.7631" fill="white" transform="translate(0.832031 3.09839) rotate(-4)"/></clipPath><clipPath id="clip1_431_760"><rect width="44.0118" height="39.7697" fill="white" transform="translate(0.832031 3.09839) rotate(-4)"/></clipPath></defs></svg>',
    },
    {
      name: "telegram",
      url: "https://t.me/RYUJICTO_ETH",
      icon: '<svg width="51" height="44" viewBox="0 0 51 44" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_431_767)"><path d="M46.6643 4.41291L3.79757 17.6712C2.06574 18.3074 1.39162 19.7765 3.17641 20.7233L13.6442 24.8919L40.6559 10.621C42.1397 9.71053 43.5682 10.0804 42.2457 11.1039L18.5962 29.7843L17.299 38.2995C17.8533 39.6669 19.0379 39.7562 19.8393 39.1521L26.4 33.7315L36.3813 42.3983C38.7259 44.0259 40.1239 43.1787 40.8368 40.5473L50.0464 8.1406C50.9938 4.9052 49.8713 3.37235 46.6643 4.41291Z" fill="#232323"/></g><defs><clipPath id="clip0_431_767"><rect width="47.2228" height="39.7474" fill="white" transform="translate(3.41162 0.935303) rotate(4)"/></clipPath></defs></svg>',
    },
    // {
    //   name: "moontok",
    //   url: "https://moontok.io/coins/maructo",
    //   icon: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="500" zoomAndPan="magnify" viewBox="0 0 375 374.999991" height="500" preserveAspectRatio="xMidYMid meet" version="1.0"><defs><filter x="0%" y="0%" width="100%" height="100%" id="79bda641c1"><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0" color-interpolation-filters="sRGB"/></filter><filter x="0%" y="0%" width="100%" height="100%" id="6465d93fe1"><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0.2126 0.7152 0.0722 0 0" color-interpolation-filters="sRGB"/></filter><image x="0" y="0" width="475" xlink:href="data:image/png;base64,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" id="8617f239ac" height="475" preserveAspectRatio="xMidYMid meet"/><mask id="53345f68c6"><g filter="url(#79bda641c1)"><g filter="url(#6465d93fe1)" transform="matrix(0.789474, 0, 0, 0.789474, 0.0000045, 0)"><image x="0" y="0" width="475" xlink:href="data:image/png;base64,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" height="475" preserveAspectRatio="xMidYMid meet"/></g></g></mask><image x="0" y="0" width="475" xlink:href="data:image/png;base64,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" id="9f9ff8d340" height="475" preserveAspectRatio="xMidYMid meet"/></defs><g mask="url(#53345f68c6)"><g transform="matrix(0.789474, 0, 0, 0.789474, 0.0000045, 0)"><image x="0" y="0" width="475" xlink:href="data:image/png;base64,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" height="475" preserveAspectRatio="xMidYMid meet"/></g></g></svg>',
    // },
    {
      name: "dexscreener",
      url: "https://dexscreener.com/ethereum/0xTBA",
      icon: '<svg width="37" height="43" viewBox="0 0 37 43" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><g clip-path="url(#clip0_431_776)"><g clip-path="url(#clip1_431_776)"><path d="M36.1983 3.20868L2.96826 0.88501L0.232328 40.0107L33.4623 42.3343L36.1983 3.20868Z" fill="url(#pattern0_431_776)"/></g></g><defs><pattern id="pattern0_431_776" patternContentUnits="objectBoundingBox" width="1" height="1"><use xlink:href="#image0_431_776" transform="matrix(0.0037037 0 0 0.00314561 0 -0.0111618)"/></pattern><clipPath id="clip0_431_776"><rect width="33.8569" height="39.7778" fill="white" transform="translate(2.91797 0.379883) rotate(4)"/></clipPath><clipPath id="clip1_431_776"><rect width="33.8484" height="39.7585" fill="white" transform="translate(2.91797 0.385986) rotate(4)"/></clipPath><image id="image0_431_776" width="270" height="325" xlink:href="data:image/png;base64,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"/></defs></svg>',
    },
    {
      name: "dextools",
      url: "https://www.dextools.io/app/en/token/ryuji",
      icon: '<svg fill="none" height="2500" viewBox="0 -.058 754.779 867.058" width="2174" xmlns="http://www.w3.org/2000/svg"><path clip-rule="evenodd" d="m280.395 49.025c-51.649 26.905-93.905 49.672-93.896 50.598.023 2.39 123.959 65.156 128.358 65.003 2.001-.067 16.517-6.749 32.256-14.847l28.621-14.721 31.258 16.067 31.256 16.07 51.188-23.001c77.13-34.659 85.141-38.457 83.885-39.733-1.666-1.693-29.331-16.555-104.388-56.07-36.274-19.098-71.481-37.823-78.24-41.612-6.758-3.789-13.21-6.837-14.337-6.778s-44.311 22.12-95.961 49.024zm-226.532 117.306-53.766 27.772v121.886c0 67.038.706 121.885 1.572 121.885.863 0 27.316-11.467 58.783-25.482l57.213-25.482v-128.476l27.958 15.232a33224.294 33224.294 0 0 0 64.671 35.109l36.712 19.877 16.336-7.387a3822.03 3822.03 0 0 0 30.674-14.056c7.885-3.672 27.241-12.39 43.012-19.377 15.771-6.99 30.37-14.019 32.44-15.621 2.75-2.128-30.782-20.658-124.025-68.54-70.285-36.093-130.046-65.509-132.802-65.368s-29.206 12.752-58.778 28.028zm529.148 7.799c-36.618 16.531-66.604 30.717-66.638 31.526-.032.808 19.926 12.675 44.354 26.367 24.426 13.695 44.412 25.632 44.412 26.531 0 .897-21.615 11.37-48.03 23.278-26.419 11.905-93.194 42.061-148.393 67.014l-184.954 83.602c-46.525 21.032-88.462 39.989-93.193 42.132-95.03 43.019-121.15 54.956-124.737 57.005-3.607 2.063-4.424 14.048-5.066 74.201l-.766 71.744 48.08 24.498 48.079 24.497 66.669-30.088c36.669-16.547 66.669-30.953 66.669-32.014 0-1.058-6.776-5.473-15.054-9.815-8.282-4.342-25.378-13.954-37.995-21.364-12.616-7.411-25.196-14.21-27.958-15.112-2.761-.899-4.98-2.472-4.935-3.498.046-1.023 29.404-14.968 65.236-30.991 69.597-31.117 122.858-55.1 237.202-106.809a305577.39 305577.39 0 0 1 153.411-69.31c44.948-20.288 97.208-43.983 116.134-52.655l34.41-15.767.765-72.561.769-72.558-48.765-25.03c-26.822-13.765-49.748-24.994-50.95-24.953-1.201.038-32.141 13.595-68.756 30.13zm153.872 261.772c-7.186 3.51-21.38 10.082-31.542 14.603s-29.446 13.222-42.852 19.339l-24.374 11.117-.556 63.702c-.307 35.035-1.597 63.545-2.867 63.36-2.885-.429-48.567-23.857-94.487-48.463-33.143-17.757-35.225-18.463-43.013-14.606-4.502 2.231-31.413 14.3-59.801 26.825-28.389 12.523-52.541 23.587-53.677 24.589-1.133 1 56.002 31.967 126.97 68.819l129.029 67.003 55.119-28.513c30.312-15.68 56.088-29.983 57.275-31.782 2.672-4.045 2.443-242.93-.232-242.607-1.058.127-7.806 3.104-14.992 6.614zm-305.227 280.391a25013.26 25013.26 0 0 0 -28.675 12.349c-28.856 12.484-23.201 12.898-57.531-4.192-22.865-11.382-32.721-14.894-36.999-13.189-3.209 1.278-30.826 13.703-61.376 27.61-30.548 13.907-56.602 25.285-57.898 25.285-12.817 0 8.491 12.731 90.714 54.207l96.428 48.637 40.572-20.03c22.315-11.017 67.323-33.078 100.021-49.024 32.695-15.95 59.042-29.413 58.549-29.921-.497-.506-27.893-14.574-60.883-31.262l-59.982-30.338z" fill="#000000" fill-rule="evenodd"/></svg>',
    },
  ];
  return jsxRuntimeExports.jsx("ul", {
    className: `social-list flex items-center flex-wrap gap-5 lg:gap-7 xl:gap-9 ${i}`,
    children: e.map((s, o) =>
      jsxRuntimeExports.jsx(
        "li",
        {
          children: jsxRuntimeExports.jsx("a", {
            href: s.url,
            target: "_blank",
            className: `social-link social-link-${s.name} flex items-center justify-center ml-1`,
            dangerouslySetInnerHTML: { __html: s.icon },
          }),
        },
        o
      )
    ),
  });
}
const sliderImage1$1 = "/assets/slider_1.jpg",
  sliderImage2$1 = "/assets/slider_2.jpg",
  sliderImage3$1 = "/assets/slider_3.jpg",
  sliderImage4 = "/assets/slider_4.jpg",
  sliderImage5 = "/assets/slider_5.jpg",
  star1 = "/assets/star1.png";
function isObject$3(i) {
  return (
    i !== null &&
    typeof i == "object" &&
    "constructor" in i &&
    i.constructor === Object
  );
}
function extend$2(i, e) {
  i === void 0 && (i = {}),
    e === void 0 && (e = {}),
    Object.keys(e).forEach((s) => {
      typeof i[s] > "u"
        ? (i[s] = e[s])
        : isObject$3(e[s]) &&
          isObject$3(i[s]) &&
          Object.keys(e[s]).length > 0 &&
          extend$2(i[s], e[s]);
    });
}
const ssrDocument = {
  body: {},
  addEventListener() {},
  removeEventListener() {},
  activeElement: { blur() {}, nodeName: "" },
  querySelector() {
    return null;
  },
  querySelectorAll() {
    return [];
  },
  getElementById() {
    return null;
  },
  createEvent() {
    return { initEvent() {} };
  },
  createElement() {
    return {
      children: [],
      childNodes: [],
      style: {},
      setAttribute() {},
      getElementsByTagName() {
        return [];
      },
    };
  },
  createElementNS() {
    return {};
  },
  importNode() {
    return null;
  },
  location: {
    hash: "",
    host: "",
    hostname: "",
    href: "",
    origin: "",
    pathname: "",
    protocol: "",
    search: "",
  },
};
function getDocument() {
  const i = typeof document < "u" ? document : {};
  return extend$2(i, ssrDocument), i;
}
const ssrWindow = {
  document: ssrDocument,
  navigator: { userAgent: "" },
  location: {
    hash: "",
    host: "",
    hostname: "",
    href: "",
    origin: "",
    pathname: "",
    protocol: "",
    search: "",
  },
  history: { replaceState() {}, pushState() {}, go() {}, back() {} },
  CustomEvent: function () {
    return this;
  },
  addEventListener() {},
  removeEventListener() {},
  getComputedStyle() {
    return {
      getPropertyValue() {
        return "";
      },
    };
  },
  Image() {},
  Date() {},
  screen: {},
  setTimeout() {},
  clearTimeout() {},
  matchMedia() {
    return {};
  },
  requestAnimationFrame(i) {
    return typeof setTimeout > "u" ? (i(), null) : setTimeout(i, 0);
  },
  cancelAnimationFrame(i) {
    typeof setTimeout > "u" || clearTimeout(i);
  },
};
function getWindow() {
  const i = typeof window < "u" ? window : {};
  return extend$2(i, ssrWindow), i;
}
function classesToTokens(i) {
  return (
    i === void 0 && (i = ""),
    i
      .trim()
      .split(" ")
      .filter((e) => !!e.trim())
  );
}
function deleteProps(i) {
  const e = i;
  Object.keys(e).forEach((s) => {
    try {
      e[s] = null;
    } catch {}
    try {
      delete e[s];
    } catch {}
  });
}
function nextTick(i, e) {
  return e === void 0 && (e = 0), setTimeout(i, e);
}
function now() {
  return Date.now();
}
function getComputedStyle$2(i) {
  const e = getWindow();
  let s;
  return (
    e.getComputedStyle && (s = e.getComputedStyle(i, null)),
    !s && i.currentStyle && (s = i.currentStyle),
    s || (s = i.style),
    s
  );
}
function getTranslate(i, e) {
  e === void 0 && (e = "x");
  const s = getWindow();
  let o, a, c;
  const d = getComputedStyle$2(i);
  return (
    s.WebKitCSSMatrix
      ? ((a = d.transform || d.webkitTransform),
        a.split(",").length > 6 &&
          (a = a
            .split(", ")
            .map((h) => h.replace(",", "."))
            .join(", ")),
        (c = new s.WebKitCSSMatrix(a === "none" ? "" : a)))
      : ((c =
          d.MozTransform ||
          d.OTransform ||
          d.MsTransform ||
          d.msTransform ||
          d.transform ||
          d
            .getPropertyValue("transform")
            .replace("translate(", "matrix(1, 0, 0, 1,")),
        (o = c.toString().split(","))),
    e === "x" &&
      (s.WebKitCSSMatrix
        ? (a = c.m41)
        : o.length === 16
        ? (a = parseFloat(o[12]))
        : (a = parseFloat(o[4]))),
    e === "y" &&
      (s.WebKitCSSMatrix
        ? (a = c.m42)
        : o.length === 16
        ? (a = parseFloat(o[13]))
        : (a = parseFloat(o[5]))),
    a || 0
  );
}
function isObject$2(i) {
  return (
    typeof i == "object" &&
    i !== null &&
    i.constructor &&
    Object.prototype.toString.call(i).slice(8, -1) === "Object"
  );
}
function isNode(i) {
  return typeof window < "u" && typeof window.HTMLElement < "u"
    ? i instanceof HTMLElement
    : i && (i.nodeType === 1 || i.nodeType === 11);
}
function extend$1() {
  const i = Object(arguments.length <= 0 ? void 0 : arguments[0]),
    e = ["__proto__", "constructor", "prototype"];
  for (let s = 1; s < arguments.length; s += 1) {
    const o = s < 0 || arguments.length <= s ? void 0 : arguments[s];
    if (o != null && !isNode(o)) {
      const a = Object.keys(Object(o)).filter((c) => e.indexOf(c) < 0);
      for (let c = 0, d = a.length; c < d; c += 1) {
        const h = a[c],
          g = Object.getOwnPropertyDescriptor(o, h);
        g !== void 0 &&
          g.enumerable &&
          (isObject$2(i[h]) && isObject$2(o[h])
            ? o[h].__swiper__
              ? (i[h] = o[h])
              : extend$1(i[h], o[h])
            : !isObject$2(i[h]) && isObject$2(o[h])
            ? ((i[h] = {}),
              o[h].__swiper__ ? (i[h] = o[h]) : extend$1(i[h], o[h]))
            : (i[h] = o[h]));
      }
    }
  }
  return i;
}
function setCSSProperty(i, e, s) {
  i.style.setProperty(e, s);
}
function animateCSSModeScroll(i) {
  let { swiper: e, targetPosition: s, side: o } = i;
  const a = getWindow(),
    c = -e.translate;
  let d = null,
    h;
  const g = e.params.speed;
  (e.wrapperEl.style.scrollSnapType = "none"),
    a.cancelAnimationFrame(e.cssModeFrameID);
  const b = s > c ? "next" : "prev",
    j = ($, _e) => (b === "next" && $ >= _e) || (b === "prev" && $ <= _e),
    _ = () => {
      (h = new Date().getTime()), d === null && (d = h);
      const $ = Math.max(Math.min((h - d) / g, 1), 0),
        _e = 0.5 - Math.cos($ * Math.PI) / 2;
      let nt = c + _e * (s - c);
      if ((j(nt, s) && (nt = s), e.wrapperEl.scrollTo({ [o]: nt }), j(nt, s))) {
        (e.wrapperEl.style.overflow = "hidden"),
          (e.wrapperEl.style.scrollSnapType = ""),
          setTimeout(() => {
            (e.wrapperEl.style.overflow = ""),
              e.wrapperEl.scrollTo({ [o]: nt });
          }),
          a.cancelAnimationFrame(e.cssModeFrameID);
        return;
      }
      e.cssModeFrameID = a.requestAnimationFrame(_);
    };
  _();
}
function getSlideTransformEl(i) {
  return (
    i.querySelector(".swiper-slide-transform") ||
    (i.shadowRoot && i.shadowRoot.querySelector(".swiper-slide-transform")) ||
    i
  );
}
function elementChildren(i, e) {
  e === void 0 && (e = "");
  const s = getWindow(),
    o = [...i.children];
  return (
    s.HTMLSlotElement &&
      i instanceof HTMLSlotElement &&
      o.push(...i.assignedElements()),
    e ? o.filter((a) => a.matches(e)) : o
  );
}
function elementIsChildOfSlot(i, e) {
  var o, a;
  const s = [e];
  for (; s.length > 0; ) {
    const c = s.shift();
    if (i === c) return !0;
    s.push(
      ...c.children,
      ...(((o = c.shadowRoot) == null ? void 0 : o.children) || []),
      ...(((a = c.assignedElements) == null ? void 0 : a.call(c)) || [])
    );
  }
}
function elementIsChildOf(i, e) {
  const s = getWindow();
  let o = e.contains(i);
  return (
    !o &&
      s.HTMLSlotElement &&
      e instanceof HTMLSlotElement &&
      ((o = [...e.assignedElements()].includes(i)),
      o || (o = elementIsChildOfSlot(i, e))),
    o
  );
}
function showWarning(i) {
  try {
    console.warn(i);
    return;
  } catch {}
}
function createElement(i, e) {
  e === void 0 && (e = []);
  const s = document.createElement(i);
  return s.classList.add(...(Array.isArray(e) ? e : classesToTokens(e))), s;
}
function elementPrevAll(i, e) {
  const s = [];
  for (; i.previousElementSibling; ) {
    const o = i.previousElementSibling;
    e ? o.matches(e) && s.push(o) : s.push(o), (i = o);
  }
  return s;
}
function elementNextAll(i, e) {
  const s = [];
  for (; i.nextElementSibling; ) {
    const o = i.nextElementSibling;
    e ? o.matches(e) && s.push(o) : s.push(o), (i = o);
  }
  return s;
}
function elementStyle(i, e) {
  return getWindow().getComputedStyle(i, null).getPropertyValue(e);
}
function elementIndex(i) {
  let e = i,
    s;
  if (e) {
    for (s = 0; (e = e.previousSibling) !== null; )
      e.nodeType === 1 && (s += 1);
    return s;
  }
}
function elementParents(i, e) {
  const s = [];
  let o = i.parentElement;
  for (; o; ) s.push(o), (o = o.parentElement);
  return s;
}
function elementTransitionEnd(i, e) {
  function s(o) {
    o.target === i && (e.call(i, o), i.removeEventListener("transitionend", s));
  }
  e && i.addEventListener("transitionend", s);
}
function elementOuterSize(i, e, s) {
  const o = getWindow();
  return (
    i[e === "width" ? "offsetWidth" : "offsetHeight"] +
    parseFloat(
      o
        .getComputedStyle(i, null)
        .getPropertyValue(e === "width" ? "margin-right" : "margin-top")
    ) +
    parseFloat(
      o
        .getComputedStyle(i, null)
        .getPropertyValue(e === "width" ? "margin-left" : "margin-bottom")
    )
  );
}
let support;
function calcSupport() {
  const i = getWindow(),
    e = getDocument();
  return {
    smoothScroll:
      e.documentElement &&
      e.documentElement.style &&
      "scrollBehavior" in e.documentElement.style,
    touch: !!(
      "ontouchstart" in i ||
      (i.DocumentTouch && e instanceof i.DocumentTouch)
    ),
  };
}
function getSupport() {
  return support || (support = calcSupport()), support;
}
let deviceCached;
function calcDevice(i) {
  let { userAgent: e } = i === void 0 ? {} : i;
  const s = getSupport(),
    o = getWindow(),
    a = o.navigator.platform,
    c = e || o.navigator.userAgent,
    d = { ios: !1, android: !1 },
    h = o.screen.width,
    g = o.screen.height,
    b = c.match(/(Android);?[\s\/]+([\d.]+)?/);
  let j = c.match(/(iPad).*OS\s([\d_]+)/);
  const _ = c.match(/(iPod)(.*OS\s([\d_]+))?/),
    $ = !j && c.match(/(iPhone\sOS|iOS)\s([\d_]+)/),
    _e = a === "Win32";
  let nt = a === "MacIntel";
  const it = [
    "1024x1366",
    "1366x1024",
    "834x1194",
    "1194x834",
    "834x1112",
    "1112x834",
    "768x1024",
    "1024x768",
    "820x1180",
    "1180x820",
    "810x1080",
    "1080x810",
  ];
  return (
    !j &&
      nt &&
      s.touch &&
      it.indexOf(`${h}x${g}`) >= 0 &&
      ((j = c.match(/(Version)\/([\d.]+)/)),
      j || (j = [0, 1, "13_0_0"]),
      (nt = !1)),
    b && !_e && ((d.os = "android"), (d.android = !0)),
    (j || $ || _) && ((d.os = "ios"), (d.ios = !0)),
    d
  );
}
function getDevice(i) {
  return (
    i === void 0 && (i = {}),
    deviceCached || (deviceCached = calcDevice(i)),
    deviceCached
  );
}
let browser;
function calcBrowser() {
  const i = getWindow(),
    e = getDevice();
  let s = !1;
  function o() {
    const h = i.navigator.userAgent.toLowerCase();
    return (
      h.indexOf("safari") >= 0 &&
      h.indexOf("chrome") < 0 &&
      h.indexOf("android") < 0
    );
  }
  if (o()) {
    const h = String(i.navigator.userAgent);
    if (h.includes("Version/")) {
      const [g, b] = h
        .split("Version/")[1]
        .split(" ")[0]
        .split(".")
        .map((j) => Number(j));
      s = g < 16 || (g === 16 && b < 2);
    }
  }
  const a = /(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(
      i.navigator.userAgent
    ),
    c = o(),
    d = c || (a && e.ios);
  return {
    isSafari: s || c,
    needPerspectiveFix: s,
    need3dFix: d,
    isWebView: a,
  };
}
function getBrowser() {
  return browser || (browser = calcBrowser()), browser;
}
function Resize(i) {
  let { swiper: e, on: s, emit: o } = i;
  const a = getWindow();
  let c = null,
    d = null;
  const h = () => {
      !e || e.destroyed || !e.initialized || (o("beforeResize"), o("resize"));
    },
    g = () => {
      !e ||
        e.destroyed ||
        !e.initialized ||
        ((c = new ResizeObserver((_) => {
          d = a.requestAnimationFrame(() => {
            const { width: $, height: _e } = e;
            let nt = $,
              it = _e;
            _.forEach((st) => {
              let { contentBoxSize: et, contentRect: tt, target: rt } = st;
              (rt && rt !== e.el) ||
                ((nt = tt ? tt.width : (et[0] || et).inlineSize),
                (it = tt ? tt.height : (et[0] || et).blockSize));
            }),
              (nt !== $ || it !== _e) && h();
          });
        })),
        c.observe(e.el));
    },
    b = () => {
      d && a.cancelAnimationFrame(d),
        c && c.unobserve && e.el && (c.unobserve(e.el), (c = null));
    },
    j = () => {
      !e || e.destroyed || !e.initialized || o("orientationchange");
    };
  s("init", () => {
    if (e.params.resizeObserver && typeof a.ResizeObserver < "u") {
      g();
      return;
    }
    a.addEventListener("resize", h), a.addEventListener("orientationchange", j);
  }),
    s("destroy", () => {
      b(),
        a.removeEventListener("resize", h),
        a.removeEventListener("orientationchange", j);
    });
}
function Observer(i) {
  let { swiper: e, extendParams: s, on: o, emit: a } = i;
  const c = [],
    d = getWindow(),
    h = function (j, _) {
      _ === void 0 && (_ = {});
      const $ = d.MutationObserver || d.WebkitMutationObserver,
        _e = new $((nt) => {
          if (e.__preventObserver__) return;
          if (nt.length === 1) {
            a("observerUpdate", nt[0]);
            return;
          }
          const it = function () {
            a("observerUpdate", nt[0]);
          };
          d.requestAnimationFrame
            ? d.requestAnimationFrame(it)
            : d.setTimeout(it, 0);
        });
      _e.observe(j, {
        attributes: typeof _.attributes > "u" ? !0 : _.attributes,
        childList: e.isElement || (typeof _.childList > "u" ? !0 : _).childList,
        characterData: typeof _.characterData > "u" ? !0 : _.characterData,
      }),
        c.push(_e);
    },
    g = () => {
      if (e.params.observer) {
        if (e.params.observeParents) {
          const j = elementParents(e.hostEl);
          for (let _ = 0; _ < j.length; _ += 1) h(j[_]);
        }
        h(e.hostEl, { childList: e.params.observeSlideChildren }),
          h(e.wrapperEl, { attributes: !1 });
      }
    },
    b = () => {
      c.forEach((j) => {
        j.disconnect();
      }),
        c.splice(0, c.length);
    };
  s({ observer: !1, observeParents: !1, observeSlideChildren: !1 }),
    o("init", g),
    o("destroy", b);
}
var eventsEmitter = {
  on(i, e, s) {
    const o = this;
    if (!o.eventsListeners || o.destroyed || typeof e != "function") return o;
    const a = s ? "unshift" : "push";
    return (
      i.split(" ").forEach((c) => {
        o.eventsListeners[c] || (o.eventsListeners[c] = []),
          o.eventsListeners[c][a](e);
      }),
      o
    );
  },
  once(i, e, s) {
    const o = this;
    if (!o.eventsListeners || o.destroyed || typeof e != "function") return o;
    function a() {
      o.off(i, a), a.__emitterProxy && delete a.__emitterProxy;
      for (var c = arguments.length, d = new Array(c), h = 0; h < c; h++)
        d[h] = arguments[h];
      e.apply(o, d);
    }
    return (a.__emitterProxy = e), o.on(i, a, s);
  },
  onAny(i, e) {
    const s = this;
    if (!s.eventsListeners || s.destroyed || typeof i != "function") return s;
    const o = e ? "unshift" : "push";
    return s.eventsAnyListeners.indexOf(i) < 0 && s.eventsAnyListeners[o](i), s;
  },
  offAny(i) {
    const e = this;
    if (!e.eventsListeners || e.destroyed || !e.eventsAnyListeners) return e;
    const s = e.eventsAnyListeners.indexOf(i);
    return s >= 0 && e.eventsAnyListeners.splice(s, 1), e;
  },
  off(i, e) {
    const s = this;
    return (
      !s.eventsListeners ||
        s.destroyed ||
        !s.eventsListeners ||
        i.split(" ").forEach((o) => {
          typeof e > "u"
            ? (s.eventsListeners[o] = [])
            : s.eventsListeners[o] &&
              s.eventsListeners[o].forEach((a, c) => {
                (a === e || (a.__emitterProxy && a.__emitterProxy === e)) &&
                  s.eventsListeners[o].splice(c, 1);
              });
        }),
      s
    );
  },
  emit() {
    const i = this;
    if (!i.eventsListeners || i.destroyed || !i.eventsListeners) return i;
    let e, s, o;
    for (var a = arguments.length, c = new Array(a), d = 0; d < a; d++)
      c[d] = arguments[d];
    return (
      typeof c[0] == "string" || Array.isArray(c[0])
        ? ((e = c[0]), (s = c.slice(1, c.length)), (o = i))
        : ((e = c[0].events), (s = c[0].data), (o = c[0].context || i)),
      s.unshift(o),
      (Array.isArray(e) ? e : e.split(" ")).forEach((g) => {
        i.eventsAnyListeners &&
          i.eventsAnyListeners.length &&
          i.eventsAnyListeners.forEach((b) => {
            b.apply(o, [g, ...s]);
          }),
          i.eventsListeners &&
            i.eventsListeners[g] &&
            i.eventsListeners[g].forEach((b) => {
              b.apply(o, s);
            });
      }),
      i
    );
  },
};
function updateSize() {
  const i = this;
  let e, s;
  const o = i.el;
  typeof i.params.width < "u" && i.params.width !== null
    ? (e = i.params.width)
    : (e = o.clientWidth),
    typeof i.params.height < "u" && i.params.height !== null
      ? (s = i.params.height)
      : (s = o.clientHeight),
    !((e === 0 && i.isHorizontal()) || (s === 0 && i.isVertical())) &&
      ((e =
        e -
        parseInt(elementStyle(o, "padding-left") || 0, 10) -
        parseInt(elementStyle(o, "padding-right") || 0, 10)),
      (s =
        s -
        parseInt(elementStyle(o, "padding-top") || 0, 10) -
        parseInt(elementStyle(o, "padding-bottom") || 0, 10)),
      Number.isNaN(e) && (e = 0),
      Number.isNaN(s) && (s = 0),
      Object.assign(i, {
        width: e,
        height: s,
        size: i.isHorizontal() ? e : s,
      }));
}
function updateSlides() {
  const i = this;
  function e(ct, pt) {
    return parseFloat(ct.getPropertyValue(i.getDirectionLabel(pt)) || 0);
  }
  const s = i.params,
    { wrapperEl: o, slidesEl: a, size: c, rtlTranslate: d, wrongRTL: h } = i,
    g = i.virtual && s.virtual.enabled,
    b = g ? i.virtual.slides.length : i.slides.length,
    j = elementChildren(a, `.${i.params.slideClass}, swiper-slide`),
    _ = g ? i.virtual.slides.length : j.length;
  let $ = [];
  const _e = [],
    nt = [];
  let it = s.slidesOffsetBefore;
  typeof it == "function" && (it = s.slidesOffsetBefore.call(i));
  let st = s.slidesOffsetAfter;
  typeof st == "function" && (st = s.slidesOffsetAfter.call(i));
  const et = i.snapGrid.length,
    tt = i.slidesGrid.length;
  let rt = s.spaceBetween,
    ot = -it,
    at = 0,
    lt = 0;
  if (typeof c > "u") return;
  typeof rt == "string" && rt.indexOf("%") >= 0
    ? (rt = (parseFloat(rt.replace("%", "")) / 100) * c)
    : typeof rt == "string" && (rt = parseFloat(rt)),
    (i.virtualSize = -rt),
    j.forEach((ct) => {
      d ? (ct.style.marginLeft = "") : (ct.style.marginRight = ""),
        (ct.style.marginBottom = ""),
        (ct.style.marginTop = "");
    }),
    s.centeredSlides &&
      s.cssMode &&
      (setCSSProperty(o, "--swiper-centered-offset-before", ""),
      setCSSProperty(o, "--swiper-centered-offset-after", ""));
  const dt = s.grid && s.grid.rows > 1 && i.grid;
  dt ? i.grid.initSlides(j) : i.grid && i.grid.unsetSlides();
  let ut;
  const ft =
    s.slidesPerView === "auto" &&
    s.breakpoints &&
    Object.keys(s.breakpoints).filter(
      (ct) => typeof s.breakpoints[ct].slidesPerView < "u"
    ).length > 0;
  for (let ct = 0; ct < _; ct += 1) {
    ut = 0;
    let pt;
    if (
      (j[ct] && (pt = j[ct]),
      dt && i.grid.updateSlide(ct, pt, j),
      !(j[ct] && elementStyle(pt, "display") === "none"))
    ) {
      if (s.slidesPerView === "auto") {
        ft && (j[ct].style[i.getDirectionLabel("width")] = "");
        const mt = getComputedStyle(pt),
          vt = pt.style.transform,
          wt = pt.style.webkitTransform;
        if (
          (vt && (pt.style.transform = "none"),
          wt && (pt.style.webkitTransform = "none"),
          s.roundLengths)
        )
          ut = i.isHorizontal()
            ? elementOuterSize(pt, "width")
            : elementOuterSize(pt, "height");
        else {
          const xt = e(mt, "width"),
            bt = e(mt, "padding-left"),
            kt = e(mt, "padding-right"),
            ht = e(mt, "margin-left"),
            gt = e(mt, "margin-right"),
            yt = mt.getPropertyValue("box-sizing");
          if (yt && yt === "border-box") ut = xt + ht + gt;
          else {
            const { clientWidth: At, offsetWidth: Et } = pt;
            ut = xt + bt + kt + ht + gt + (Et - At);
          }
        }
        vt && (pt.style.transform = vt),
          wt && (pt.style.webkitTransform = wt),
          s.roundLengths && (ut = Math.floor(ut));
      } else
        (ut = (c - (s.slidesPerView - 1) * rt) / s.slidesPerView),
          s.roundLengths && (ut = Math.floor(ut)),
          j[ct] && (j[ct].style[i.getDirectionLabel("width")] = `${ut}px`);
      j[ct] && (j[ct].swiperSlideSize = ut),
        nt.push(ut),
        s.centeredSlides
          ? ((ot = ot + ut / 2 + at / 2 + rt),
            at === 0 && ct !== 0 && (ot = ot - c / 2 - rt),
            ct === 0 && (ot = ot - c / 2 - rt),
            Math.abs(ot) < 1 / 1e3 && (ot = 0),
            s.roundLengths && (ot = Math.floor(ot)),
            lt % s.slidesPerGroup === 0 && $.push(ot),
            _e.push(ot))
          : (s.roundLengths && (ot = Math.floor(ot)),
            (lt - Math.min(i.params.slidesPerGroupSkip, lt)) %
              i.params.slidesPerGroup ===
              0 && $.push(ot),
            _e.push(ot),
            (ot = ot + ut + rt)),
        (i.virtualSize += ut + rt),
        (at = ut),
        (lt += 1);
    }
  }
  if (
    ((i.virtualSize = Math.max(i.virtualSize, c) + st),
    d &&
      h &&
      (s.effect === "slide" || s.effect === "coverflow") &&
      (o.style.width = `${i.virtualSize + rt}px`),
    s.setWrapperSize &&
      (o.style[i.getDirectionLabel("width")] = `${i.virtualSize + rt}px`),
    dt && i.grid.updateWrapperSize(ut, $),
    !s.centeredSlides)
  ) {
    const ct = [];
    for (let pt = 0; pt < $.length; pt += 1) {
      let mt = $[pt];
      s.roundLengths && (mt = Math.floor(mt)),
        $[pt] <= i.virtualSize - c && ct.push(mt);
    }
    ($ = ct),
      Math.floor(i.virtualSize - c) - Math.floor($[$.length - 1]) > 1 &&
        $.push(i.virtualSize - c);
  }
  if (g && s.loop) {
    const ct = nt[0] + rt;
    if (s.slidesPerGroup > 1) {
      const pt = Math.ceil(
          (i.virtual.slidesBefore + i.virtual.slidesAfter) / s.slidesPerGroup
        ),
        mt = ct * s.slidesPerGroup;
      for (let vt = 0; vt < pt; vt += 1) $.push($[$.length - 1] + mt);
    }
    for (
      let pt = 0;
      pt < i.virtual.slidesBefore + i.virtual.slidesAfter;
      pt += 1
    )
      s.slidesPerGroup === 1 && $.push($[$.length - 1] + ct),
        _e.push(_e[_e.length - 1] + ct),
        (i.virtualSize += ct);
  }
  if (($.length === 0 && ($ = [0]), rt !== 0)) {
    const ct =
      i.isHorizontal() && d ? "marginLeft" : i.getDirectionLabel("marginRight");
    j.filter((pt, mt) =>
      !s.cssMode || s.loop ? !0 : mt !== j.length - 1
    ).forEach((pt) => {
      pt.style[ct] = `${rt}px`;
    });
  }
  if (s.centeredSlides && s.centeredSlidesBounds) {
    let ct = 0;
    nt.forEach((mt) => {
      ct += mt + (rt || 0);
    }),
      (ct -= rt);
    const pt = ct > c ? ct - c : 0;
    $ = $.map((mt) => (mt <= 0 ? -it : mt > pt ? pt + st : mt));
  }
  if (s.centerInsufficientSlides) {
    let ct = 0;
    nt.forEach((mt) => {
      ct += mt + (rt || 0);
    }),
      (ct -= rt);
    const pt = (s.slidesOffsetBefore || 0) + (s.slidesOffsetAfter || 0);
    if (ct + pt < c) {
      const mt = (c - ct - pt) / 2;
      $.forEach((vt, wt) => {
        $[wt] = vt - mt;
      }),
        _e.forEach((vt, wt) => {
          _e[wt] = vt + mt;
        });
    }
  }
  if (
    (Object.assign(i, {
      slides: j,
      snapGrid: $,
      slidesGrid: _e,
      slidesSizesGrid: nt,
    }),
    s.centeredSlides && s.cssMode && !s.centeredSlidesBounds)
  ) {
    setCSSProperty(o, "--swiper-centered-offset-before", `${-$[0]}px`),
      setCSSProperty(
        o,
        "--swiper-centered-offset-after",
        `${i.size / 2 - nt[nt.length - 1] / 2}px`
      );
    const ct = -i.snapGrid[0],
      pt = -i.slidesGrid[0];
    (i.snapGrid = i.snapGrid.map((mt) => mt + ct)),
      (i.slidesGrid = i.slidesGrid.map((mt) => mt + pt));
  }
  if (
    (_ !== b && i.emit("slidesLengthChange"),
    $.length !== et &&
      (i.params.watchOverflow && i.checkOverflow(),
      i.emit("snapGridLengthChange")),
    _e.length !== tt && i.emit("slidesGridLengthChange"),
    s.watchSlidesProgress && i.updateSlidesOffset(),
    i.emit("slidesUpdated"),
    !g && !s.cssMode && (s.effect === "slide" || s.effect === "fade"))
  ) {
    const ct = `${s.containerModifierClass}backface-hidden`,
      pt = i.el.classList.contains(ct);
    _ <= s.maxBackfaceHiddenSlides
      ? pt || i.el.classList.add(ct)
      : pt && i.el.classList.remove(ct);
  }
}
function updateAutoHeight(i) {
  const e = this,
    s = [],
    o = e.virtual && e.params.virtual.enabled;
  let a = 0,
    c;
  typeof i == "number"
    ? e.setTransition(i)
    : i === !0 && e.setTransition(e.params.speed);
  const d = (h) => (o ? e.slides[e.getSlideIndexByData(h)] : e.slides[h]);
  if (e.params.slidesPerView !== "auto" && e.params.slidesPerView > 1)
    if (e.params.centeredSlides)
      (e.visibleSlides || []).forEach((h) => {
        s.push(h);
      });
    else
      for (c = 0; c < Math.ceil(e.params.slidesPerView); c += 1) {
        const h = e.activeIndex + c;
        if (h > e.slides.length && !o) break;
        s.push(d(h));
      }
  else s.push(d(e.activeIndex));
  for (c = 0; c < s.length; c += 1)
    if (typeof s[c] < "u") {
      const h = s[c].offsetHeight;
      a = h > a ? h : a;
    }
  (a || a === 0) && (e.wrapperEl.style.height = `${a}px`);
}
function updateSlidesOffset() {
  const i = this,
    e = i.slides,
    s = i.isElement
      ? i.isHorizontal()
        ? i.wrapperEl.offsetLeft
        : i.wrapperEl.offsetTop
      : 0;
  for (let o = 0; o < e.length; o += 1)
    e[o].swiperSlideOffset =
      (i.isHorizontal() ? e[o].offsetLeft : e[o].offsetTop) -
      s -
      i.cssOverflowAdjustment();
}
const toggleSlideClasses$1 = (i, e, s) => {
  e && !i.classList.contains(s)
    ? i.classList.add(s)
    : !e && i.classList.contains(s) && i.classList.remove(s);
};
function updateSlidesProgress(i) {
  i === void 0 && (i = (this && this.translate) || 0);
  const e = this,
    s = e.params,
    { slides: o, rtlTranslate: a, snapGrid: c } = e;
  if (o.length === 0) return;
  typeof o[0].swiperSlideOffset > "u" && e.updateSlidesOffset();
  let d = -i;
  a && (d = i), (e.visibleSlidesIndexes = []), (e.visibleSlides = []);
  let h = s.spaceBetween;
  typeof h == "string" && h.indexOf("%") >= 0
    ? (h = (parseFloat(h.replace("%", "")) / 100) * e.size)
    : typeof h == "string" && (h = parseFloat(h));
  for (let g = 0; g < o.length; g += 1) {
    const b = o[g];
    let j = b.swiperSlideOffset;
    s.cssMode && s.centeredSlides && (j -= o[0].swiperSlideOffset);
    const _ =
        (d + (s.centeredSlides ? e.minTranslate() : 0) - j) /
        (b.swiperSlideSize + h),
      $ =
        (d - c[0] + (s.centeredSlides ? e.minTranslate() : 0) - j) /
        (b.swiperSlideSize + h),
      _e = -(d - j),
      nt = _e + e.slidesSizesGrid[g],
      it = _e >= 0 && _e <= e.size - e.slidesSizesGrid[g],
      st =
        (_e >= 0 && _e < e.size - 1) ||
        (nt > 1 && nt <= e.size) ||
        (_e <= 0 && nt >= e.size);
    st && (e.visibleSlides.push(b), e.visibleSlidesIndexes.push(g)),
      toggleSlideClasses$1(b, st, s.slideVisibleClass),
      toggleSlideClasses$1(b, it, s.slideFullyVisibleClass),
      (b.progress = a ? -_ : _),
      (b.originalProgress = a ? -$ : $);
  }
}
function updateProgress(i) {
  const e = this;
  if (typeof i > "u") {
    const j = e.rtlTranslate ? -1 : 1;
    i = (e && e.translate && e.translate * j) || 0;
  }
  const s = e.params,
    o = e.maxTranslate() - e.minTranslate();
  let { progress: a, isBeginning: c, isEnd: d, progressLoop: h } = e;
  const g = c,
    b = d;
  if (o === 0) (a = 0), (c = !0), (d = !0);
  else {
    a = (i - e.minTranslate()) / o;
    const j = Math.abs(i - e.minTranslate()) < 1,
      _ = Math.abs(i - e.maxTranslate()) < 1;
    (c = j || a <= 0), (d = _ || a >= 1), j && (a = 0), _ && (a = 1);
  }
  if (s.loop) {
    const j = e.getSlideIndexByData(0),
      _ = e.getSlideIndexByData(e.slides.length - 1),
      $ = e.slidesGrid[j],
      _e = e.slidesGrid[_],
      nt = e.slidesGrid[e.slidesGrid.length - 1],
      it = Math.abs(i);
    it >= $ ? (h = (it - $) / nt) : (h = (it + nt - _e) / nt),
      h > 1 && (h -= 1);
  }
  Object.assign(e, { progress: a, progressLoop: h, isBeginning: c, isEnd: d }),
    (s.watchSlidesProgress || (s.centeredSlides && s.autoHeight)) &&
      e.updateSlidesProgress(i),
    c && !g && e.emit("reachBeginning toEdge"),
    d && !b && e.emit("reachEnd toEdge"),
    ((g && !c) || (b && !d)) && e.emit("fromEdge"),
    e.emit("progress", a);
}
const toggleSlideClasses = (i, e, s) => {
  e && !i.classList.contains(s)
    ? i.classList.add(s)
    : !e && i.classList.contains(s) && i.classList.remove(s);
};
function updateSlidesClasses() {
  const i = this,
    { slides: e, params: s, slidesEl: o, activeIndex: a } = i,
    c = i.virtual && s.virtual.enabled,
    d = i.grid && s.grid && s.grid.rows > 1,
    h = (_) => elementChildren(o, `.${s.slideClass}${_}, swiper-slide${_}`)[0];
  let g, b, j;
  if (c)
    if (s.loop) {
      let _ = a - i.virtual.slidesBefore;
      _ < 0 && (_ = i.virtual.slides.length + _),
        _ >= i.virtual.slides.length && (_ -= i.virtual.slides.length),
        (g = h(`[data-swiper-slide-index="${_}"]`));
    } else g = h(`[data-swiper-slide-index="${a}"]`);
  else
    d
      ? ((g = e.find((_) => _.column === a)),
        (j = e.find((_) => _.column === a + 1)),
        (b = e.find((_) => _.column === a - 1)))
      : (g = e[a]);
  g &&
    (d ||
      ((j = elementNextAll(g, `.${s.slideClass}, swiper-slide`)[0]),
      s.loop && !j && (j = e[0]),
      (b = elementPrevAll(g, `.${s.slideClass}, swiper-slide`)[0]),
      s.loop && !b === 0 && (b = e[e.length - 1]))),
    e.forEach((_) => {
      toggleSlideClasses(_, _ === g, s.slideActiveClass),
        toggleSlideClasses(_, _ === j, s.slideNextClass),
        toggleSlideClasses(_, _ === b, s.slidePrevClass);
    }),
    i.emitSlidesClasses();
}
const processLazyPreloader = (i, e) => {
    if (!i || i.destroyed || !i.params) return;
    const s = () => (i.isElement ? "swiper-slide" : `.${i.params.slideClass}`),
      o = e.closest(s());
    if (o) {
      let a = o.querySelector(`.${i.params.lazyPreloaderClass}`);
      !a &&
        i.isElement &&
        (o.shadowRoot
          ? (a = o.shadowRoot.querySelector(`.${i.params.lazyPreloaderClass}`))
          : requestAnimationFrame(() => {
              o.shadowRoot &&
                ((a = o.shadowRoot.querySelector(
                  `.${i.params.lazyPreloaderClass}`
                )),
                a && a.remove());
            })),
        a && a.remove();
    }
  },
  unlazy = (i, e) => {
    if (!i.slides[e]) return;
    const s = i.slides[e].querySelector('[loading="lazy"]');
    s && s.removeAttribute("loading");
  },
  preload = (i) => {
    if (!i || i.destroyed || !i.params) return;
    let e = i.params.lazyPreloadPrevNext;
    const s = i.slides.length;
    if (!s || !e || e < 0) return;
    e = Math.min(e, s);
    const o =
        i.params.slidesPerView === "auto"
          ? i.slidesPerViewDynamic()
          : Math.ceil(i.params.slidesPerView),
      a = i.activeIndex;
    if (i.params.grid && i.params.grid.rows > 1) {
      const d = a,
        h = [d - e];
      h.push(...Array.from({ length: e }).map((g, b) => d + o + b)),
        i.slides.forEach((g, b) => {
          h.includes(g.column) && unlazy(i, b);
        });
      return;
    }
    const c = a + o - 1;
    if (i.params.rewind || i.params.loop)
      for (let d = a - e; d <= c + e; d += 1) {
        const h = ((d % s) + s) % s;
        (h < a || h > c) && unlazy(i, h);
      }
    else
      for (let d = Math.max(a - e, 0); d <= Math.min(c + e, s - 1); d += 1)
        d !== a && (d > c || d < a) && unlazy(i, d);
  };
function getActiveIndexByTranslate(i) {
  const { slidesGrid: e, params: s } = i,
    o = i.rtlTranslate ? i.translate : -i.translate;
  let a;
  for (let c = 0; c < e.length; c += 1)
    typeof e[c + 1] < "u"
      ? o >= e[c] && o < e[c + 1] - (e[c + 1] - e[c]) / 2
        ? (a = c)
        : o >= e[c] && o < e[c + 1] && (a = c + 1)
      : o >= e[c] && (a = c);
  return s.normalizeSlideIndex && (a < 0 || typeof a > "u") && (a = 0), a;
}
function updateActiveIndex(i) {
  const e = this,
    s = e.rtlTranslate ? e.translate : -e.translate,
    { snapGrid: o, params: a, activeIndex: c, realIndex: d, snapIndex: h } = e;
  let g = i,
    b;
  const j = (_e) => {
    let nt = _e - e.virtual.slidesBefore;
    return (
      nt < 0 && (nt = e.virtual.slides.length + nt),
      nt >= e.virtual.slides.length && (nt -= e.virtual.slides.length),
      nt
    );
  };
  if ((typeof g > "u" && (g = getActiveIndexByTranslate(e)), o.indexOf(s) >= 0))
    b = o.indexOf(s);
  else {
    const _e = Math.min(a.slidesPerGroupSkip, g);
    b = _e + Math.floor((g - _e) / a.slidesPerGroup);
  }
  if ((b >= o.length && (b = o.length - 1), g === c && !e.params.loop)) {
    b !== h && ((e.snapIndex = b), e.emit("snapIndexChange"));
    return;
  }
  if (g === c && e.params.loop && e.virtual && e.params.virtual.enabled) {
    e.realIndex = j(g);
    return;
  }
  const _ = e.grid && a.grid && a.grid.rows > 1;
  let $;
  if (e.virtual && a.virtual.enabled && a.loop) $ = j(g);
  else if (_) {
    const _e = e.slides.find((it) => it.column === g);
    let nt = parseInt(_e.getAttribute("data-swiper-slide-index"), 10);
    Number.isNaN(nt) && (nt = Math.max(e.slides.indexOf(_e), 0)),
      ($ = Math.floor(nt / a.grid.rows));
  } else if (e.slides[g]) {
    const _e = e.slides[g].getAttribute("data-swiper-slide-index");
    _e ? ($ = parseInt(_e, 10)) : ($ = g);
  } else $ = g;
  Object.assign(e, {
    previousSnapIndex: h,
    snapIndex: b,
    previousRealIndex: d,
    realIndex: $,
    previousIndex: c,
    activeIndex: g,
  }),
    e.initialized && preload(e),
    e.emit("activeIndexChange"),
    e.emit("snapIndexChange"),
    (e.initialized || e.params.runCallbacksOnInit) &&
      (d !== $ && e.emit("realIndexChange"), e.emit("slideChange"));
}
function updateClickedSlide(i, e) {
  const s = this,
    o = s.params;
  let a = i.closest(`.${o.slideClass}, swiper-slide`);
  !a &&
    s.isElement &&
    e &&
    e.length > 1 &&
    e.includes(i) &&
    [...e.slice(e.indexOf(i) + 1, e.length)].forEach((h) => {
      !a && h.matches && h.matches(`.${o.slideClass}, swiper-slide`) && (a = h);
    });
  let c = !1,
    d;
  if (a) {
    for (let h = 0; h < s.slides.length; h += 1)
      if (s.slides[h] === a) {
        (c = !0), (d = h);
        break;
      }
  }
  if (a && c)
    (s.clickedSlide = a),
      s.virtual && s.params.virtual.enabled
        ? (s.clickedIndex = parseInt(
            a.getAttribute("data-swiper-slide-index"),
            10
          ))
        : (s.clickedIndex = d);
  else {
    (s.clickedSlide = void 0), (s.clickedIndex = void 0);
    return;
  }
  o.slideToClickedSlide &&
    s.clickedIndex !== void 0 &&
    s.clickedIndex !== s.activeIndex &&
    s.slideToClickedSlide();
}
var update = {
  updateSize,
  updateSlides,
  updateAutoHeight,
  updateSlidesOffset,
  updateSlidesProgress,
  updateProgress,
  updateSlidesClasses,
  updateActiveIndex,
  updateClickedSlide,
};
function getSwiperTranslate(i) {
  i === void 0 && (i = this.isHorizontal() ? "x" : "y");
  const e = this,
    { params: s, rtlTranslate: o, translate: a, wrapperEl: c } = e;
  if (s.virtualTranslate) return o ? -a : a;
  if (s.cssMode) return a;
  let d = getTranslate(c, i);
  return (d += e.cssOverflowAdjustment()), o && (d = -d), d || 0;
}
function setTranslate(i, e) {
  const s = this,
    { rtlTranslate: o, params: a, wrapperEl: c, progress: d } = s;
  let h = 0,
    g = 0;
  const b = 0;
  s.isHorizontal() ? (h = o ? -i : i) : (g = i),
    a.roundLengths && ((h = Math.floor(h)), (g = Math.floor(g))),
    (s.previousTranslate = s.translate),
    (s.translate = s.isHorizontal() ? h : g),
    a.cssMode
      ? (c[s.isHorizontal() ? "scrollLeft" : "scrollTop"] = s.isHorizontal()
          ? -h
          : -g)
      : a.virtualTranslate ||
        (s.isHorizontal()
          ? (h -= s.cssOverflowAdjustment())
          : (g -= s.cssOverflowAdjustment()),
        (c.style.transform = `translate3d(${h}px, ${g}px, ${b}px)`));
  let j;
  const _ = s.maxTranslate() - s.minTranslate();
  _ === 0 ? (j = 0) : (j = (i - s.minTranslate()) / _),
    j !== d && s.updateProgress(i),
    s.emit("setTranslate", s.translate, e);
}
function minTranslate() {
  return -this.snapGrid[0];
}
function maxTranslate() {
  return -this.snapGrid[this.snapGrid.length - 1];
}
function translateTo(i, e, s, o, a) {
  i === void 0 && (i = 0),
    e === void 0 && (e = this.params.speed),
    s === void 0 && (s = !0),
    o === void 0 && (o = !0);
  const c = this,
    { params: d, wrapperEl: h } = c;
  if (c.animating && d.preventInteractionOnTransition) return !1;
  const g = c.minTranslate(),
    b = c.maxTranslate();
  let j;
  if (
    (o && i > g ? (j = g) : o && i < b ? (j = b) : (j = i),
    c.updateProgress(j),
    d.cssMode)
  ) {
    const _ = c.isHorizontal();
    if (e === 0) h[_ ? "scrollLeft" : "scrollTop"] = -j;
    else {
      if (!c.support.smoothScroll)
        return (
          animateCSSModeScroll({
            swiper: c,
            targetPosition: -j,
            side: _ ? "left" : "top",
          }),
          !0
        );
      h.scrollTo({ [_ ? "left" : "top"]: -j, behavior: "smooth" });
    }
    return !0;
  }
  return (
    e === 0
      ? (c.setTransition(0),
        c.setTranslate(j),
        s && (c.emit("beforeTransitionStart", e, a), c.emit("transitionEnd")))
      : (c.setTransition(e),
        c.setTranslate(j),
        s && (c.emit("beforeTransitionStart", e, a), c.emit("transitionStart")),
        c.animating ||
          ((c.animating = !0),
          c.onTranslateToWrapperTransitionEnd ||
            (c.onTranslateToWrapperTransitionEnd = function ($) {
              !c ||
                c.destroyed ||
                ($.target === this &&
                  (c.wrapperEl.removeEventListener(
                    "transitionend",
                    c.onTranslateToWrapperTransitionEnd
                  ),
                  (c.onTranslateToWrapperTransitionEnd = null),
                  delete c.onTranslateToWrapperTransitionEnd,
                  (c.animating = !1),
                  s && c.emit("transitionEnd")));
            }),
          c.wrapperEl.addEventListener(
            "transitionend",
            c.onTranslateToWrapperTransitionEnd
          ))),
    !0
  );
}
var translate = {
  getTranslate: getSwiperTranslate,
  setTranslate,
  minTranslate,
  maxTranslate,
  translateTo,
};
function setTransition(i, e) {
  const s = this;
  s.params.cssMode ||
    ((s.wrapperEl.style.transitionDuration = `${i}ms`),
    (s.wrapperEl.style.transitionDelay = i === 0 ? "0ms" : "")),
    s.emit("setTransition", i, e);
}
function transitionEmit(i) {
  let { swiper: e, runCallbacks: s, direction: o, step: a } = i;
  const { activeIndex: c, previousIndex: d } = e;
  let h = o;
  if (
    (h || (c > d ? (h = "next") : c < d ? (h = "prev") : (h = "reset")),
    e.emit(`transition${a}`),
    s && c !== d)
  ) {
    if (h === "reset") {
      e.emit(`slideResetTransition${a}`);
      return;
    }
    e.emit(`slideChangeTransition${a}`),
      h === "next"
        ? e.emit(`slideNextTransition${a}`)
        : e.emit(`slidePrevTransition${a}`);
  }
}
function transitionStart(i, e) {
  i === void 0 && (i = !0);
  const s = this,
    { params: o } = s;
  o.cssMode ||
    (o.autoHeight && s.updateAutoHeight(),
    transitionEmit({
      swiper: s,
      runCallbacks: i,
      direction: e,
      step: "Start",
    }));
}
function transitionEnd(i, e) {
  i === void 0 && (i = !0);
  const s = this,
    { params: o } = s;
  (s.animating = !1),
    !o.cssMode &&
      (s.setTransition(0),
      transitionEmit({
        swiper: s,
        runCallbacks: i,
        direction: e,
        step: "End",
      }));
}
var transition = { setTransition, transitionStart, transitionEnd };
function slideTo(i, e, s, o, a) {
  i === void 0 && (i = 0),
    s === void 0 && (s = !0),
    typeof i == "string" && (i = parseInt(i, 10));
  const c = this;
  let d = i;
  d < 0 && (d = 0);
  const {
    params: h,
    snapGrid: g,
    slidesGrid: b,
    previousIndex: j,
    activeIndex: _,
    rtlTranslate: $,
    wrapperEl: _e,
    enabled: nt,
  } = c;
  if (
    (!nt && !o && !a) ||
    c.destroyed ||
    (c.animating && h.preventInteractionOnTransition)
  )
    return !1;
  typeof e > "u" && (e = c.params.speed);
  const it = Math.min(c.params.slidesPerGroupSkip, d);
  let st = it + Math.floor((d - it) / c.params.slidesPerGroup);
  st >= g.length && (st = g.length - 1);
  const et = -g[st];
  if (h.normalizeSlideIndex)
    for (let dt = 0; dt < b.length; dt += 1) {
      const ut = -Math.floor(et * 100),
        ft = Math.floor(b[dt] * 100),
        ct = Math.floor(b[dt + 1] * 100);
      typeof b[dt + 1] < "u"
        ? ut >= ft && ut < ct - (ct - ft) / 2
          ? (d = dt)
          : ut >= ft && ut < ct && (d = dt + 1)
        : ut >= ft && (d = dt);
    }
  if (
    c.initialized &&
    d !== _ &&
    ((!c.allowSlideNext &&
      ($
        ? et > c.translate && et > c.minTranslate()
        : et < c.translate && et < c.minTranslate())) ||
      (!c.allowSlidePrev &&
        et > c.translate &&
        et > c.maxTranslate() &&
        (_ || 0) !== d))
  )
    return !1;
  d !== (j || 0) && s && c.emit("beforeSlideChangeStart"), c.updateProgress(et);
  let tt;
  d > _ ? (tt = "next") : d < _ ? (tt = "prev") : (tt = "reset");
  const rt = c.virtual && c.params.virtual.enabled;
  if (!(rt && a) && (($ && -et === c.translate) || (!$ && et === c.translate)))
    return (
      c.updateActiveIndex(d),
      h.autoHeight && c.updateAutoHeight(),
      c.updateSlidesClasses(),
      h.effect !== "slide" && c.setTranslate(et),
      tt !== "reset" && (c.transitionStart(s, tt), c.transitionEnd(s, tt)),
      !1
    );
  if (h.cssMode) {
    const dt = c.isHorizontal(),
      ut = $ ? et : -et;
    if (e === 0)
      rt &&
        ((c.wrapperEl.style.scrollSnapType = "none"),
        (c._immediateVirtual = !0)),
        rt && !c._cssModeVirtualInitialSet && c.params.initialSlide > 0
          ? ((c._cssModeVirtualInitialSet = !0),
            requestAnimationFrame(() => {
              _e[dt ? "scrollLeft" : "scrollTop"] = ut;
            }))
          : (_e[dt ? "scrollLeft" : "scrollTop"] = ut),
        rt &&
          requestAnimationFrame(() => {
            (c.wrapperEl.style.scrollSnapType = ""), (c._immediateVirtual = !1);
          });
    else {
      if (!c.support.smoothScroll)
        return (
          animateCSSModeScroll({
            swiper: c,
            targetPosition: ut,
            side: dt ? "left" : "top",
          }),
          !0
        );
      _e.scrollTo({ [dt ? "left" : "top"]: ut, behavior: "smooth" });
    }
    return !0;
  }
  const lt = getBrowser().isSafari;
  return (
    rt && !a && lt && c.isElement && c.virtual.update(!1, !1, d),
    c.setTransition(e),
    c.setTranslate(et),
    c.updateActiveIndex(d),
    c.updateSlidesClasses(),
    c.emit("beforeTransitionStart", e, o),
    c.transitionStart(s, tt),
    e === 0
      ? c.transitionEnd(s, tt)
      : c.animating ||
        ((c.animating = !0),
        c.onSlideToWrapperTransitionEnd ||
          (c.onSlideToWrapperTransitionEnd = function (ut) {
            !c ||
              c.destroyed ||
              (ut.target === this &&
                (c.wrapperEl.removeEventListener(
                  "transitionend",
                  c.onSlideToWrapperTransitionEnd
                ),
                (c.onSlideToWrapperTransitionEnd = null),
                delete c.onSlideToWrapperTransitionEnd,
                c.transitionEnd(s, tt)));
          }),
        c.wrapperEl.addEventListener(
          "transitionend",
          c.onSlideToWrapperTransitionEnd
        )),
    !0
  );
}
function slideToLoop(i, e, s, o) {
  i === void 0 && (i = 0),
    s === void 0 && (s = !0),
    typeof i == "string" && (i = parseInt(i, 10));
  const a = this;
  if (a.destroyed) return;
  typeof e > "u" && (e = a.params.speed);
  const c = a.grid && a.params.grid && a.params.grid.rows > 1;
  let d = i;
  if (a.params.loop)
    if (a.virtual && a.params.virtual.enabled) d = d + a.virtual.slidesBefore;
    else {
      let h;
      if (c) {
        const $ = d * a.params.grid.rows;
        h = a.slides.find(
          (_e) => _e.getAttribute("data-swiper-slide-index") * 1 === $
        ).column;
      } else h = a.getSlideIndexByData(d);
      const g = c
          ? Math.ceil(a.slides.length / a.params.grid.rows)
          : a.slides.length,
        { centeredSlides: b } = a.params;
      let j = a.params.slidesPerView;
      j === "auto"
        ? (j = a.slidesPerViewDynamic())
        : ((j = Math.ceil(parseFloat(a.params.slidesPerView, 10))),
          b && j % 2 === 0 && (j = j + 1));
      let _ = g - h < j;
      if (
        (b && (_ = _ || h < Math.ceil(j / 2)),
        o && b && a.params.slidesPerView !== "auto" && !c && (_ = !1),
        _)
      ) {
        const $ = b
          ? h < a.activeIndex
            ? "prev"
            : "next"
          : h - a.activeIndex - 1 < a.params.slidesPerView
          ? "next"
          : "prev";
        a.loopFix({
          direction: $,
          slideTo: !0,
          activeSlideIndex: $ === "next" ? h + 1 : h - g + 1,
          slideRealIndex: $ === "next" ? a.realIndex : void 0,
        });
      }
      if (c) {
        const $ = d * a.params.grid.rows;
        d = a.slides.find(
          (_e) => _e.getAttribute("data-swiper-slide-index") * 1 === $
        ).column;
      } else d = a.getSlideIndexByData(d);
    }
  return (
    requestAnimationFrame(() => {
      a.slideTo(d, e, s, o);
    }),
    a
  );
}
function slideNext(i, e, s) {
  e === void 0 && (e = !0);
  const o = this,
    { enabled: a, params: c, animating: d } = o;
  if (!a || o.destroyed) return o;
  typeof i > "u" && (i = o.params.speed);
  let h = c.slidesPerGroup;
  c.slidesPerView === "auto" &&
    c.slidesPerGroup === 1 &&
    c.slidesPerGroupAuto &&
    (h = Math.max(o.slidesPerViewDynamic("current", !0), 1));
  const g = o.activeIndex < c.slidesPerGroupSkip ? 1 : h,
    b = o.virtual && c.virtual.enabled;
  if (c.loop) {
    if (d && !b && c.loopPreventsSliding) return !1;
    if (
      (o.loopFix({ direction: "next" }),
      (o._clientLeft = o.wrapperEl.clientLeft),
      o.activeIndex === o.slides.length - 1 && c.cssMode)
    )
      return (
        requestAnimationFrame(() => {
          o.slideTo(o.activeIndex + g, i, e, s);
        }),
        !0
      );
  }
  return c.rewind && o.isEnd
    ? o.slideTo(0, i, e, s)
    : o.slideTo(o.activeIndex + g, i, e, s);
}
function slidePrev(i, e, s) {
  e === void 0 && (e = !0);
  const o = this,
    {
      params: a,
      snapGrid: c,
      slidesGrid: d,
      rtlTranslate: h,
      enabled: g,
      animating: b,
    } = o;
  if (!g || o.destroyed) return o;
  typeof i > "u" && (i = o.params.speed);
  const j = o.virtual && a.virtual.enabled;
  if (a.loop) {
    if (b && !j && a.loopPreventsSliding) return !1;
    o.loopFix({ direction: "prev" }), (o._clientLeft = o.wrapperEl.clientLeft);
  }
  const _ = h ? o.translate : -o.translate;
  function $(tt) {
    return tt < 0 ? -Math.floor(Math.abs(tt)) : Math.floor(tt);
  }
  const _e = $(_),
    nt = c.map((tt) => $(tt)),
    it = a.freeMode && a.freeMode.enabled;
  let st = c[nt.indexOf(_e) - 1];
  if (typeof st > "u" && (a.cssMode || it)) {
    let tt;
    c.forEach((rt, ot) => {
      _e >= rt && (tt = ot);
    }),
      typeof tt < "u" && (st = it ? c[tt] : c[tt > 0 ? tt - 1 : tt]);
  }
  let et = 0;
  if (
    (typeof st < "u" &&
      ((et = d.indexOf(st)),
      et < 0 && (et = o.activeIndex - 1),
      a.slidesPerView === "auto" &&
        a.slidesPerGroup === 1 &&
        a.slidesPerGroupAuto &&
        ((et = et - o.slidesPerViewDynamic("previous", !0) + 1),
        (et = Math.max(et, 0)))),
    a.rewind && o.isBeginning)
  ) {
    const tt =
      o.params.virtual && o.params.virtual.enabled && o.virtual
        ? o.virtual.slides.length - 1
        : o.slides.length - 1;
    return o.slideTo(tt, i, e, s);
  } else if (a.loop && o.activeIndex === 0 && a.cssMode)
    return (
      requestAnimationFrame(() => {
        o.slideTo(et, i, e, s);
      }),
      !0
    );
  return o.slideTo(et, i, e, s);
}
function slideReset(i, e, s) {
  e === void 0 && (e = !0);
  const o = this;
  if (!o.destroyed)
    return (
      typeof i > "u" && (i = o.params.speed), o.slideTo(o.activeIndex, i, e, s)
    );
}
function slideToClosest(i, e, s, o) {
  e === void 0 && (e = !0), o === void 0 && (o = 0.5);
  const a = this;
  if (a.destroyed) return;
  typeof i > "u" && (i = a.params.speed);
  let c = a.activeIndex;
  const d = Math.min(a.params.slidesPerGroupSkip, c),
    h = d + Math.floor((c - d) / a.params.slidesPerGroup),
    g = a.rtlTranslate ? a.translate : -a.translate;
  if (g >= a.snapGrid[h]) {
    const b = a.snapGrid[h],
      j = a.snapGrid[h + 1];
    g - b > (j - b) * o && (c += a.params.slidesPerGroup);
  } else {
    const b = a.snapGrid[h - 1],
      j = a.snapGrid[h];
    g - b <= (j - b) * o && (c -= a.params.slidesPerGroup);
  }
  return (
    (c = Math.max(c, 0)),
    (c = Math.min(c, a.slidesGrid.length - 1)),
    a.slideTo(c, i, e, s)
  );
}
function slideToClickedSlide() {
  const i = this;
  if (i.destroyed) return;
  const { params: e, slidesEl: s } = i,
    o = e.slidesPerView === "auto" ? i.slidesPerViewDynamic() : e.slidesPerView;
  let a = i.clickedIndex,
    c;
  const d = i.isElement ? "swiper-slide" : `.${e.slideClass}`;
  if (e.loop) {
    if (i.animating) return;
    (c = parseInt(i.clickedSlide.getAttribute("data-swiper-slide-index"), 10)),
      e.centeredSlides
        ? a < i.loopedSlides - o / 2 ||
          a > i.slides.length - i.loopedSlides + o / 2
          ? (i.loopFix(),
            (a = i.getSlideIndex(
              elementChildren(s, `${d}[data-swiper-slide-index="${c}"]`)[0]
            )),
            nextTick(() => {
              i.slideTo(a);
            }))
          : i.slideTo(a)
        : a > i.slides.length - o
        ? (i.loopFix(),
          (a = i.getSlideIndex(
            elementChildren(s, `${d}[data-swiper-slide-index="${c}"]`)[0]
          )),
          nextTick(() => {
            i.slideTo(a);
          }))
        : i.slideTo(a);
  } else i.slideTo(a);
}
var slide = {
  slideTo,
  slideToLoop,
  slideNext,
  slidePrev,
  slideReset,
  slideToClosest,
  slideToClickedSlide,
};
function loopCreate(i) {
  const e = this,
    { params: s, slidesEl: o } = e;
  if (!s.loop || (e.virtual && e.params.virtual.enabled)) return;
  const a = () => {
      elementChildren(o, `.${s.slideClass}, swiper-slide`).forEach((_, $) => {
        _.setAttribute("data-swiper-slide-index", $);
      });
    },
    c = e.grid && s.grid && s.grid.rows > 1,
    d = s.slidesPerGroup * (c ? s.grid.rows : 1),
    h = e.slides.length % d !== 0,
    g = c && e.slides.length % s.grid.rows !== 0,
    b = (j) => {
      for (let _ = 0; _ < j; _ += 1) {
        const $ = e.isElement
          ? createElement("swiper-slide", [s.slideBlankClass])
          : createElement("div", [s.slideClass, s.slideBlankClass]);
        e.slidesEl.append($);
      }
    };
  if (h) {
    if (s.loopAddBlankSlides) {
      const j = d - (e.slides.length % d);
      b(j), e.recalcSlides(), e.updateSlides();
    } else
      showWarning(
        "Swiper Loop Warning: The number of slides is not even to slidesPerGroup, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)"
      );
    a();
  } else if (g) {
    if (s.loopAddBlankSlides) {
      const j = s.grid.rows - (e.slides.length % s.grid.rows);
      b(j), e.recalcSlides(), e.updateSlides();
    } else
      showWarning(
        "Swiper Loop Warning: The number of slides is not even to grid.rows, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)"
      );
    a();
  } else a();
  e.loopFix({
    slideRealIndex: i,
    direction: s.centeredSlides ? void 0 : "next",
  });
}
function loopFix(i) {
  let {
    slideRealIndex: e,
    slideTo: s = !0,
    direction: o,
    setTranslate: a,
    activeSlideIndex: c,
    byController: d,
    byMousewheel: h,
  } = i === void 0 ? {} : i;
  const g = this;
  if (!g.params.loop) return;
  g.emit("beforeLoopFix");
  const {
      slides: b,
      allowSlidePrev: j,
      allowSlideNext: _,
      slidesEl: $,
      params: _e,
    } = g,
    { centeredSlides: nt } = _e;
  if (
    ((g.allowSlidePrev = !0),
    (g.allowSlideNext = !0),
    g.virtual && _e.virtual.enabled)
  ) {
    s &&
      (!_e.centeredSlides && g.snapIndex === 0
        ? g.slideTo(g.virtual.slides.length, 0, !1, !0)
        : _e.centeredSlides && g.snapIndex < _e.slidesPerView
        ? g.slideTo(g.virtual.slides.length + g.snapIndex, 0, !1, !0)
        : g.snapIndex === g.snapGrid.length - 1 &&
          g.slideTo(g.virtual.slidesBefore, 0, !1, !0)),
      (g.allowSlidePrev = j),
      (g.allowSlideNext = _),
      g.emit("loopFix");
    return;
  }
  let it = _e.slidesPerView;
  it === "auto"
    ? (it = g.slidesPerViewDynamic())
    : ((it = Math.ceil(parseFloat(_e.slidesPerView, 10))),
      nt && it % 2 === 0 && (it = it + 1));
  const st = _e.slidesPerGroupAuto ? it : _e.slidesPerGroup;
  let et = st;
  et % st !== 0 && (et += st - (et % st)),
    (et += _e.loopAdditionalSlides),
    (g.loopedSlides = et);
  const tt = g.grid && _e.grid && _e.grid.rows > 1;
  b.length < it + et
    ? showWarning(
        "Swiper Loop Warning: The number of slides is not enough for loop mode, it will be disabled and not function properly. You need to add more slides (or make duplicates) or lower the values of slidesPerView and slidesPerGroup parameters"
      )
    : tt &&
      _e.grid.fill === "row" &&
      showWarning(
        "Swiper Loop Warning: Loop mode is not compatible with grid.fill = `row`"
      );
  const rt = [],
    ot = [];
  let at = g.activeIndex;
  typeof c > "u"
    ? (c = g.getSlideIndex(
        b.find((vt) => vt.classList.contains(_e.slideActiveClass))
      ))
    : (at = c);
  const lt = o === "next" || !o,
    dt = o === "prev" || !o;
  let ut = 0,
    ft = 0;
  const ct = tt ? Math.ceil(b.length / _e.grid.rows) : b.length,
    mt = (tt ? b[c].column : c) + (nt && typeof a > "u" ? -it / 2 + 0.5 : 0);
  if (mt < et) {
    ut = Math.max(et - mt, st);
    for (let vt = 0; vt < et - mt; vt += 1) {
      const wt = vt - Math.floor(vt / ct) * ct;
      if (tt) {
        const xt = ct - wt - 1;
        for (let bt = b.length - 1; bt >= 0; bt -= 1)
          b[bt].column === xt && rt.push(bt);
      } else rt.push(ct - wt - 1);
    }
  } else if (mt + it > ct - et) {
    ft = Math.max(mt - (ct - et * 2), st);
    for (let vt = 0; vt < ft; vt += 1) {
      const wt = vt - Math.floor(vt / ct) * ct;
      tt
        ? b.forEach((xt, bt) => {
            xt.column === wt && ot.push(bt);
          })
        : ot.push(wt);
    }
  }
  if (
    ((g.__preventObserver__ = !0),
    requestAnimationFrame(() => {
      g.__preventObserver__ = !1;
    }),
    dt &&
      rt.forEach((vt) => {
        (b[vt].swiperLoopMoveDOM = !0),
          $.prepend(b[vt]),
          (b[vt].swiperLoopMoveDOM = !1);
      }),
    lt &&
      ot.forEach((vt) => {
        (b[vt].swiperLoopMoveDOM = !0),
          $.append(b[vt]),
          (b[vt].swiperLoopMoveDOM = !1);
      }),
    g.recalcSlides(),
    _e.slidesPerView === "auto"
      ? g.updateSlides()
      : tt &&
        ((rt.length > 0 && dt) || (ot.length > 0 && lt)) &&
        g.slides.forEach((vt, wt) => {
          g.grid.updateSlide(wt, vt, g.slides);
        }),
    _e.watchSlidesProgress && g.updateSlidesOffset(),
    s)
  ) {
    if (rt.length > 0 && dt) {
      if (typeof e > "u") {
        const vt = g.slidesGrid[at],
          xt = g.slidesGrid[at + ut] - vt;
        h
          ? g.setTranslate(g.translate - xt)
          : (g.slideTo(at + Math.ceil(ut), 0, !1, !0),
            a &&
              ((g.touchEventsData.startTranslate =
                g.touchEventsData.startTranslate - xt),
              (g.touchEventsData.currentTranslate =
                g.touchEventsData.currentTranslate - xt)));
      } else if (a) {
        const vt = tt ? rt.length / _e.grid.rows : rt.length;
        g.slideTo(g.activeIndex + vt, 0, !1, !0),
          (g.touchEventsData.currentTranslate = g.translate);
      }
    } else if (ot.length > 0 && lt)
      if (typeof e > "u") {
        const vt = g.slidesGrid[at],
          xt = g.slidesGrid[at - ft] - vt;
        h
          ? g.setTranslate(g.translate - xt)
          : (g.slideTo(at - ft, 0, !1, !0),
            a &&
              ((g.touchEventsData.startTranslate =
                g.touchEventsData.startTranslate - xt),
              (g.touchEventsData.currentTranslate =
                g.touchEventsData.currentTranslate - xt)));
      } else {
        const vt = tt ? ot.length / _e.grid.rows : ot.length;
        g.slideTo(g.activeIndex - vt, 0, !1, !0);
      }
  }
  if (
    ((g.allowSlidePrev = j),
    (g.allowSlideNext = _),
    g.controller && g.controller.control && !d)
  ) {
    const vt = {
      slideRealIndex: e,
      direction: o,
      setTranslate: a,
      activeSlideIndex: c,
      byController: !0,
    };
    Array.isArray(g.controller.control)
      ? g.controller.control.forEach((wt) => {
          !wt.destroyed &&
            wt.params.loop &&
            wt.loopFix({
              ...vt,
              slideTo: wt.params.slidesPerView === _e.slidesPerView ? s : !1,
            });
        })
      : g.controller.control instanceof g.constructor &&
        g.controller.control.params.loop &&
        g.controller.control.loopFix({
          ...vt,
          slideTo:
            g.controller.control.params.slidesPerView === _e.slidesPerView
              ? s
              : !1,
        });
  }
  g.emit("loopFix");
}
function loopDestroy() {
  const i = this,
    { params: e, slidesEl: s } = i;
  if (!e.loop || (i.virtual && i.params.virtual.enabled)) return;
  i.recalcSlides();
  const o = [];
  i.slides.forEach((a) => {
    const c =
      typeof a.swiperSlideIndex > "u"
        ? a.getAttribute("data-swiper-slide-index") * 1
        : a.swiperSlideIndex;
    o[c] = a;
  }),
    i.slides.forEach((a) => {
      a.removeAttribute("data-swiper-slide-index");
    }),
    o.forEach((a) => {
      s.append(a);
    }),
    i.recalcSlides(),
    i.slideTo(i.realIndex, 0);
}
var loop = { loopCreate, loopFix, loopDestroy };
function setGrabCursor(i) {
  const e = this;
  if (
    !e.params.simulateTouch ||
    (e.params.watchOverflow && e.isLocked) ||
    e.params.cssMode
  )
    return;
  const s = e.params.touchEventsTarget === "container" ? e.el : e.wrapperEl;
  e.isElement && (e.__preventObserver__ = !0),
    (s.style.cursor = "move"),
    (s.style.cursor = i ? "grabbing" : "grab"),
    e.isElement &&
      requestAnimationFrame(() => {
        e.__preventObserver__ = !1;
      });
}
function unsetGrabCursor() {
  const i = this;
  (i.params.watchOverflow && i.isLocked) ||
    i.params.cssMode ||
    (i.isElement && (i.__preventObserver__ = !0),
    (i[
      i.params.touchEventsTarget === "container" ? "el" : "wrapperEl"
    ].style.cursor = ""),
    i.isElement &&
      requestAnimationFrame(() => {
        i.__preventObserver__ = !1;
      }));
}
var grabCursor = { setGrabCursor, unsetGrabCursor };
function closestElement(i, e) {
  e === void 0 && (e = this);
  function s(o) {
    if (!o || o === getDocument() || o === getWindow()) return null;
    o.assignedSlot && (o = o.assignedSlot);
    const a = o.closest(i);
    return !a && !o.getRootNode ? null : a || s(o.getRootNode().host);
  }
  return s(e);
}
function preventEdgeSwipe(i, e, s) {
  const o = getWindow(),
    { params: a } = i,
    c = a.edgeSwipeDetection,
    d = a.edgeSwipeThreshold;
  return c && (s <= d || s >= o.innerWidth - d)
    ? c === "prevent"
      ? (e.preventDefault(), !0)
      : !1
    : !0;
}
function onTouchStart(i) {
  const e = this,
    s = getDocument();
  let o = i;
  o.originalEvent && (o = o.originalEvent);
  const a = e.touchEventsData;
  if (o.type === "pointerdown") {
    if (a.pointerId !== null && a.pointerId !== o.pointerId) return;
    a.pointerId = o.pointerId;
  } else
    o.type === "touchstart" &&
      o.targetTouches.length === 1 &&
      (a.touchId = o.targetTouches[0].identifier);
  if (o.type === "touchstart") {
    preventEdgeSwipe(e, o, o.targetTouches[0].pageX);
    return;
  }
  const { params: c, touches: d, enabled: h } = e;
  if (
    !h ||
    (!c.simulateTouch && o.pointerType === "mouse") ||
    (e.animating && c.preventInteractionOnTransition)
  )
    return;
  !e.animating && c.cssMode && c.loop && e.loopFix();
  let g = o.target;
  if (
    (c.touchEventsTarget === "wrapper" && !elementIsChildOf(g, e.wrapperEl)) ||
    ("which" in o && o.which === 3) ||
    ("button" in o && o.button > 0) ||
    (a.isTouched && a.isMoved)
  )
    return;
  const b = !!c.noSwipingClass && c.noSwipingClass !== "",
    j = o.composedPath ? o.composedPath() : o.path;
  b && o.target && o.target.shadowRoot && j && (g = j[0]);
  const _ = c.noSwipingSelector ? c.noSwipingSelector : `.${c.noSwipingClass}`,
    $ = !!(o.target && o.target.shadowRoot);
  if (c.noSwiping && ($ ? closestElement(_, g) : g.closest(_))) {
    e.allowClick = !0;
    return;
  }
  if (c.swipeHandler && !g.closest(c.swipeHandler)) return;
  (d.currentX = o.pageX), (d.currentY = o.pageY);
  const _e = d.currentX,
    nt = d.currentY;
  if (!preventEdgeSwipe(e, o, _e)) return;
  Object.assign(a, {
    isTouched: !0,
    isMoved: !1,
    allowTouchCallbacks: !0,
    isScrolling: void 0,
    startMoving: void 0,
  }),
    (d.startX = _e),
    (d.startY = nt),
    (a.touchStartTime = now()),
    (e.allowClick = !0),
    e.updateSize(),
    (e.swipeDirection = void 0),
    c.threshold > 0 && (a.allowThresholdMove = !1);
  let it = !0;
  g.matches(a.focusableElements) &&
    ((it = !1), g.nodeName === "SELECT" && (a.isTouched = !1)),
    s.activeElement &&
      s.activeElement.matches(a.focusableElements) &&
      s.activeElement !== g &&
      (o.pointerType === "mouse" ||
        (o.pointerType !== "mouse" && !g.matches(a.focusableElements))) &&
      s.activeElement.blur();
  const st = it && e.allowTouchMove && c.touchStartPreventDefault;
  (c.touchStartForcePreventDefault || st) &&
    !g.isContentEditable &&
    o.preventDefault(),
    c.freeMode &&
      c.freeMode.enabled &&
      e.freeMode &&
      e.animating &&
      !c.cssMode &&
      e.freeMode.onTouchStart(),
    e.emit("touchStart", o);
}
function onTouchMove(i) {
  const e = getDocument(),
    s = this,
    o = s.touchEventsData,
    { params: a, touches: c, rtlTranslate: d, enabled: h } = s;
  if (!h || (!a.simulateTouch && i.pointerType === "mouse")) return;
  let g = i;
  if (
    (g.originalEvent && (g = g.originalEvent),
    g.type === "pointermove" &&
      (o.touchId !== null || g.pointerId !== o.pointerId))
  )
    return;
  let b;
  if (g.type === "touchmove") {
    if (
      ((b = [...g.changedTouches].find((at) => at.identifier === o.touchId)),
      !b || b.identifier !== o.touchId)
    )
      return;
  } else b = g;
  if (!o.isTouched) {
    o.startMoving && o.isScrolling && s.emit("touchMoveOpposite", g);
    return;
  }
  const j = b.pageX,
    _ = b.pageY;
  if (g.preventedByNestedSwiper) {
    (c.startX = j), (c.startY = _);
    return;
  }
  if (!s.allowTouchMove) {
    g.target.matches(o.focusableElements) || (s.allowClick = !1),
      o.isTouched &&
        (Object.assign(c, { startX: j, startY: _, currentX: j, currentY: _ }),
        (o.touchStartTime = now()));
    return;
  }
  if (a.touchReleaseOnEdges && !a.loop) {
    if (s.isVertical()) {
      if (
        (_ < c.startY && s.translate <= s.maxTranslate()) ||
        (_ > c.startY && s.translate >= s.minTranslate())
      ) {
        (o.isTouched = !1), (o.isMoved = !1);
        return;
      }
    } else if (
      (j < c.startX && s.translate <= s.maxTranslate()) ||
      (j > c.startX && s.translate >= s.minTranslate())
    )
      return;
  }
  if (
    (e.activeElement &&
      e.activeElement.matches(o.focusableElements) &&
      e.activeElement !== g.target &&
      g.pointerType !== "mouse" &&
      e.activeElement.blur(),
    e.activeElement &&
      g.target === e.activeElement &&
      g.target.matches(o.focusableElements))
  ) {
    (o.isMoved = !0), (s.allowClick = !1);
    return;
  }
  o.allowTouchCallbacks && s.emit("touchMove", g),
    (c.previousX = c.currentX),
    (c.previousY = c.currentY),
    (c.currentX = j),
    (c.currentY = _);
  const $ = c.currentX - c.startX,
    _e = c.currentY - c.startY;
  if (s.params.threshold && Math.sqrt($ ** 2 + _e ** 2) < s.params.threshold)
    return;
  if (typeof o.isScrolling > "u") {
    let at;
    (s.isHorizontal() && c.currentY === c.startY) ||
    (s.isVertical() && c.currentX === c.startX)
      ? (o.isScrolling = !1)
      : $ * $ + _e * _e >= 25 &&
        ((at = (Math.atan2(Math.abs(_e), Math.abs($)) * 180) / Math.PI),
        (o.isScrolling = s.isHorizontal()
          ? at > a.touchAngle
          : 90 - at > a.touchAngle));
  }
  if (
    (o.isScrolling && s.emit("touchMoveOpposite", g),
    typeof o.startMoving > "u" &&
      (c.currentX !== c.startX || c.currentY !== c.startY) &&
      (o.startMoving = !0),
    o.isScrolling ||
      (g.type === "touchmove" && o.preventTouchMoveFromPointerMove))
  ) {
    o.isTouched = !1;
    return;
  }
  if (!o.startMoving) return;
  (s.allowClick = !1),
    !a.cssMode && g.cancelable && g.preventDefault(),
    a.touchMoveStopPropagation && !a.nested && g.stopPropagation();
  let nt = s.isHorizontal() ? $ : _e,
    it = s.isHorizontal() ? c.currentX - c.previousX : c.currentY - c.previousY;
  a.oneWayMovement &&
    ((nt = Math.abs(nt) * (d ? 1 : -1)), (it = Math.abs(it) * (d ? 1 : -1))),
    (c.diff = nt),
    (nt *= a.touchRatio),
    d && ((nt = -nt), (it = -it));
  const st = s.touchesDirection;
  (s.swipeDirection = nt > 0 ? "prev" : "next"),
    (s.touchesDirection = it > 0 ? "prev" : "next");
  const et = s.params.loop && !a.cssMode,
    tt =
      (s.touchesDirection === "next" && s.allowSlideNext) ||
      (s.touchesDirection === "prev" && s.allowSlidePrev);
  if (!o.isMoved) {
    if (
      (et && tt && s.loopFix({ direction: s.swipeDirection }),
      (o.startTranslate = s.getTranslate()),
      s.setTransition(0),
      s.animating)
    ) {
      const at = new window.CustomEvent("transitionend", {
        bubbles: !0,
        cancelable: !0,
        detail: { bySwiperTouchMove: !0 },
      });
      s.wrapperEl.dispatchEvent(at);
    }
    (o.allowMomentumBounce = !1),
      a.grabCursor &&
        (s.allowSlideNext === !0 || s.allowSlidePrev === !0) &&
        s.setGrabCursor(!0),
      s.emit("sliderFirstMove", g);
  }
  if (
    (new Date().getTime(),
    a._loopSwapReset !== !1 &&
      o.isMoved &&
      o.allowThresholdMove &&
      st !== s.touchesDirection &&
      et &&
      tt &&
      Math.abs(nt) >= 1)
  ) {
    Object.assign(c, {
      startX: j,
      startY: _,
      currentX: j,
      currentY: _,
      startTranslate: o.currentTranslate,
    }),
      (o.loopSwapReset = !0),
      (o.startTranslate = o.currentTranslate);
    return;
  }
  s.emit("sliderMove", g),
    (o.isMoved = !0),
    (o.currentTranslate = nt + o.startTranslate);
  let rt = !0,
    ot = a.resistanceRatio;
  if (
    (a.touchReleaseOnEdges && (ot = 0),
    nt > 0
      ? (et &&
          tt &&
          o.allowThresholdMove &&
          o.currentTranslate >
            (a.centeredSlides
              ? s.minTranslate() -
                s.slidesSizesGrid[s.activeIndex + 1] -
                (a.slidesPerView !== "auto" &&
                s.slides.length - a.slidesPerView >= 2
                  ? s.slidesSizesGrid[s.activeIndex + 1] + s.params.spaceBetween
                  : 0) -
                s.params.spaceBetween
              : s.minTranslate()) &&
          s.loopFix({
            direction: "prev",
            setTranslate: !0,
            activeSlideIndex: 0,
          }),
        o.currentTranslate > s.minTranslate() &&
          ((rt = !1),
          a.resistance &&
            (o.currentTranslate =
              s.minTranslate() -
              1 +
              (-s.minTranslate() + o.startTranslate + nt) ** ot)))
      : nt < 0 &&
        (et &&
          tt &&
          o.allowThresholdMove &&
          o.currentTranslate <
            (a.centeredSlides
              ? s.maxTranslate() +
                s.slidesSizesGrid[s.slidesSizesGrid.length - 1] +
                s.params.spaceBetween +
                (a.slidesPerView !== "auto" &&
                s.slides.length - a.slidesPerView >= 2
                  ? s.slidesSizesGrid[s.slidesSizesGrid.length - 1] +
                    s.params.spaceBetween
                  : 0)
              : s.maxTranslate()) &&
          s.loopFix({
            direction: "next",
            setTranslate: !0,
            activeSlideIndex:
              s.slides.length -
              (a.slidesPerView === "auto"
                ? s.slidesPerViewDynamic()
                : Math.ceil(parseFloat(a.slidesPerView, 10))),
          }),
        o.currentTranslate < s.maxTranslate() &&
          ((rt = !1),
          a.resistance &&
            (o.currentTranslate =
              s.maxTranslate() +
              1 -
              (s.maxTranslate() - o.startTranslate - nt) ** ot))),
    rt && (g.preventedByNestedSwiper = !0),
    !s.allowSlideNext &&
      s.swipeDirection === "next" &&
      o.currentTranslate < o.startTranslate &&
      (o.currentTranslate = o.startTranslate),
    !s.allowSlidePrev &&
      s.swipeDirection === "prev" &&
      o.currentTranslate > o.startTranslate &&
      (o.currentTranslate = o.startTranslate),
    !s.allowSlidePrev &&
      !s.allowSlideNext &&
      (o.currentTranslate = o.startTranslate),
    a.threshold > 0)
  )
    if (Math.abs(nt) > a.threshold || o.allowThresholdMove) {
      if (!o.allowThresholdMove) {
        (o.allowThresholdMove = !0),
          (c.startX = c.currentX),
          (c.startY = c.currentY),
          (o.currentTranslate = o.startTranslate),
          (c.diff = s.isHorizontal()
            ? c.currentX - c.startX
            : c.currentY - c.startY);
        return;
      }
    } else {
      o.currentTranslate = o.startTranslate;
      return;
    }
  !a.followFinger ||
    a.cssMode ||
    (((a.freeMode && a.freeMode.enabled && s.freeMode) ||
      a.watchSlidesProgress) &&
      (s.updateActiveIndex(), s.updateSlidesClasses()),
    a.freeMode && a.freeMode.enabled && s.freeMode && s.freeMode.onTouchMove(),
    s.updateProgress(o.currentTranslate),
    s.setTranslate(o.currentTranslate));
}
function onTouchEnd(i) {
  const e = this,
    s = e.touchEventsData;
  let o = i;
  o.originalEvent && (o = o.originalEvent);
  let a;
  if (o.type === "touchend" || o.type === "touchcancel") {
    if (
      ((a = [...o.changedTouches].find((at) => at.identifier === s.touchId)),
      !a || a.identifier !== s.touchId)
    )
      return;
  } else {
    if (s.touchId !== null || o.pointerId !== s.pointerId) return;
    a = o;
  }
  if (
    ["pointercancel", "pointerout", "pointerleave", "contextmenu"].includes(
      o.type
    ) &&
    !(
      ["pointercancel", "contextmenu"].includes(o.type) &&
      (e.browser.isSafari || e.browser.isWebView)
    )
  )
    return;
  (s.pointerId = null), (s.touchId = null);
  const {
    params: d,
    touches: h,
    rtlTranslate: g,
    slidesGrid: b,
    enabled: j,
  } = e;
  if (!j || (!d.simulateTouch && o.pointerType === "mouse")) return;
  if (
    (s.allowTouchCallbacks && e.emit("touchEnd", o),
    (s.allowTouchCallbacks = !1),
    !s.isTouched)
  ) {
    s.isMoved && d.grabCursor && e.setGrabCursor(!1),
      (s.isMoved = !1),
      (s.startMoving = !1);
    return;
  }
  d.grabCursor &&
    s.isMoved &&
    s.isTouched &&
    (e.allowSlideNext === !0 || e.allowSlidePrev === !0) &&
    e.setGrabCursor(!1);
  const _ = now(),
    $ = _ - s.touchStartTime;
  if (e.allowClick) {
    const at = o.path || (o.composedPath && o.composedPath());
    e.updateClickedSlide((at && at[0]) || o.target, at),
      e.emit("tap click", o),
      $ < 300 &&
        _ - s.lastClickTime < 300 &&
        e.emit("doubleTap doubleClick", o);
  }
  if (
    ((s.lastClickTime = now()),
    nextTick(() => {
      e.destroyed || (e.allowClick = !0);
    }),
    !s.isTouched ||
      !s.isMoved ||
      !e.swipeDirection ||
      (h.diff === 0 && !s.loopSwapReset) ||
      (s.currentTranslate === s.startTranslate && !s.loopSwapReset))
  ) {
    (s.isTouched = !1), (s.isMoved = !1), (s.startMoving = !1);
    return;
  }
  (s.isTouched = !1), (s.isMoved = !1), (s.startMoving = !1);
  let _e;
  if (
    (d.followFinger
      ? (_e = g ? e.translate : -e.translate)
      : (_e = -s.currentTranslate),
    d.cssMode)
  )
    return;
  if (d.freeMode && d.freeMode.enabled) {
    e.freeMode.onTouchEnd({ currentPos: _e });
    return;
  }
  const nt = _e >= -e.maxTranslate() && !e.params.loop;
  let it = 0,
    st = e.slidesSizesGrid[0];
  for (
    let at = 0;
    at < b.length;
    at += at < d.slidesPerGroupSkip ? 1 : d.slidesPerGroup
  ) {
    const lt = at < d.slidesPerGroupSkip - 1 ? 1 : d.slidesPerGroup;
    typeof b[at + lt] < "u"
      ? (nt || (_e >= b[at] && _e < b[at + lt])) &&
        ((it = at), (st = b[at + lt] - b[at]))
      : (nt || _e >= b[at]) &&
        ((it = at), (st = b[b.length - 1] - b[b.length - 2]));
  }
  let et = null,
    tt = null;
  d.rewind &&
    (e.isBeginning
      ? (tt =
          d.virtual && d.virtual.enabled && e.virtual
            ? e.virtual.slides.length - 1
            : e.slides.length - 1)
      : e.isEnd && (et = 0));
  const rt = (_e - b[it]) / st,
    ot = it < d.slidesPerGroupSkip - 1 ? 1 : d.slidesPerGroup;
  if ($ > d.longSwipesMs) {
    if (!d.longSwipes) {
      e.slideTo(e.activeIndex);
      return;
    }
    e.swipeDirection === "next" &&
      (rt >= d.longSwipesRatio
        ? e.slideTo(d.rewind && e.isEnd ? et : it + ot)
        : e.slideTo(it)),
      e.swipeDirection === "prev" &&
        (rt > 1 - d.longSwipesRatio
          ? e.slideTo(it + ot)
          : tt !== null && rt < 0 && Math.abs(rt) > d.longSwipesRatio
          ? e.slideTo(tt)
          : e.slideTo(it));
  } else {
    if (!d.shortSwipes) {
      e.slideTo(e.activeIndex);
      return;
    }
    e.navigation &&
    (o.target === e.navigation.nextEl || o.target === e.navigation.prevEl)
      ? o.target === e.navigation.nextEl
        ? e.slideTo(it + ot)
        : e.slideTo(it)
      : (e.swipeDirection === "next" && e.slideTo(et !== null ? et : it + ot),
        e.swipeDirection === "prev" && e.slideTo(tt !== null ? tt : it));
  }
}
function onResize() {
  const i = this,
    { params: e, el: s } = i;
  if (s && s.offsetWidth === 0) return;
  e.breakpoints && i.setBreakpoint();
  const { allowSlideNext: o, allowSlidePrev: a, snapGrid: c } = i,
    d = i.virtual && i.params.virtual.enabled;
  (i.allowSlideNext = !0),
    (i.allowSlidePrev = !0),
    i.updateSize(),
    i.updateSlides(),
    i.updateSlidesClasses();
  const h = d && e.loop;
  (e.slidesPerView === "auto" || e.slidesPerView > 1) &&
  i.isEnd &&
  !i.isBeginning &&
  !i.params.centeredSlides &&
  !h
    ? i.slideTo(i.slides.length - 1, 0, !1, !0)
    : i.params.loop && !d
    ? i.slideToLoop(i.realIndex, 0, !1, !0)
    : i.slideTo(i.activeIndex, 0, !1, !0),
    i.autoplay &&
      i.autoplay.running &&
      i.autoplay.paused &&
      (clearTimeout(i.autoplay.resizeTimeout),
      (i.autoplay.resizeTimeout = setTimeout(() => {
        i.autoplay &&
          i.autoplay.running &&
          i.autoplay.paused &&
          i.autoplay.resume();
      }, 500))),
    (i.allowSlidePrev = a),
    (i.allowSlideNext = o),
    i.params.watchOverflow && c !== i.snapGrid && i.checkOverflow();
}
function onClick(i) {
  const e = this;
  e.enabled &&
    (e.allowClick ||
      (e.params.preventClicks && i.preventDefault(),
      e.params.preventClicksPropagation &&
        e.animating &&
        (i.stopPropagation(), i.stopImmediatePropagation())));
}
function onScroll() {
  const i = this,
    { wrapperEl: e, rtlTranslate: s, enabled: o } = i;
  if (!o) return;
  (i.previousTranslate = i.translate),
    i.isHorizontal()
      ? (i.translate = -e.scrollLeft)
      : (i.translate = -e.scrollTop),
    i.translate === 0 && (i.translate = 0),
    i.updateActiveIndex(),
    i.updateSlidesClasses();
  let a;
  const c = i.maxTranslate() - i.minTranslate();
  c === 0 ? (a = 0) : (a = (i.translate - i.minTranslate()) / c),
    a !== i.progress && i.updateProgress(s ? -i.translate : i.translate),
    i.emit("setTranslate", i.translate, !1);
}
function onLoad(i) {
  const e = this;
  processLazyPreloader(e, i.target),
    !(
      e.params.cssMode ||
      (e.params.slidesPerView !== "auto" && !e.params.autoHeight)
    ) && e.update();
}
function onDocumentTouchStart() {
  const i = this;
  i.documentTouchHandlerProceeded ||
    ((i.documentTouchHandlerProceeded = !0),
    i.params.touchReleaseOnEdges && (i.el.style.touchAction = "auto"));
}
const events = (i, e) => {
  const s = getDocument(),
    { params: o, el: a, wrapperEl: c, device: d } = i,
    h = !!o.nested,
    g = e === "on" ? "addEventListener" : "removeEventListener",
    b = e;
  !a ||
    typeof a == "string" ||
    (s[g]("touchstart", i.onDocumentTouchStart, { passive: !1, capture: h }),
    a[g]("touchstart", i.onTouchStart, { passive: !1 }),
    a[g]("pointerdown", i.onTouchStart, { passive: !1 }),
    s[g]("touchmove", i.onTouchMove, { passive: !1, capture: h }),
    s[g]("pointermove", i.onTouchMove, { passive: !1, capture: h }),
    s[g]("touchend", i.onTouchEnd, { passive: !0 }),
    s[g]("pointerup", i.onTouchEnd, { passive: !0 }),
    s[g]("pointercancel", i.onTouchEnd, { passive: !0 }),
    s[g]("touchcancel", i.onTouchEnd, { passive: !0 }),
    s[g]("pointerout", i.onTouchEnd, { passive: !0 }),
    s[g]("pointerleave", i.onTouchEnd, { passive: !0 }),
    s[g]("contextmenu", i.onTouchEnd, { passive: !0 }),
    (o.preventClicks || o.preventClicksPropagation) &&
      a[g]("click", i.onClick, !0),
    o.cssMode && c[g]("scroll", i.onScroll),
    o.updateOnWindowResize
      ? i[b](
          d.ios || d.android
            ? "resize orientationchange observerUpdate"
            : "resize observerUpdate",
          onResize,
          !0
        )
      : i[b]("observerUpdate", onResize, !0),
    a[g]("load", i.onLoad, { capture: !0 }));
};
function attachEvents() {
  const i = this,
    { params: e } = i;
  (i.onTouchStart = onTouchStart.bind(i)),
    (i.onTouchMove = onTouchMove.bind(i)),
    (i.onTouchEnd = onTouchEnd.bind(i)),
    (i.onDocumentTouchStart = onDocumentTouchStart.bind(i)),
    e.cssMode && (i.onScroll = onScroll.bind(i)),
    (i.onClick = onClick.bind(i)),
    (i.onLoad = onLoad.bind(i)),
    events(i, "on");
}
function detachEvents() {
  events(this, "off");
}
var events$1 = { attachEvents, detachEvents };
const isGridEnabled = (i, e) => i.grid && e.grid && e.grid.rows > 1;
function setBreakpoint() {
  const i = this,
    { realIndex: e, initialized: s, params: o, el: a } = i,
    c = o.breakpoints;
  if (!c || (c && Object.keys(c).length === 0)) return;
  const d = getDocument(),
    h =
      o.breakpointsBase === "window" || !o.breakpointsBase
        ? o.breakpointsBase
        : "container",
    g =
      ["window", "container"].includes(o.breakpointsBase) || !o.breakpointsBase
        ? i.el
        : d.querySelector(o.breakpointsBase),
    b = i.getBreakpoint(c, h, g);
  if (!b || i.currentBreakpoint === b) return;
  const _ = (b in c ? c[b] : void 0) || i.originalParams,
    $ = isGridEnabled(i, o),
    _e = isGridEnabled(i, _),
    nt = i.params.grabCursor,
    it = _.grabCursor,
    st = o.enabled;
  $ && !_e
    ? (a.classList.remove(
        `${o.containerModifierClass}grid`,
        `${o.containerModifierClass}grid-column`
      ),
      i.emitContainerClasses())
    : !$ &&
      _e &&
      (a.classList.add(`${o.containerModifierClass}grid`),
      ((_.grid.fill && _.grid.fill === "column") ||
        (!_.grid.fill && o.grid.fill === "column")) &&
        a.classList.add(`${o.containerModifierClass}grid-column`),
      i.emitContainerClasses()),
    nt && !it ? i.unsetGrabCursor() : !nt && it && i.setGrabCursor(),
    ["navigation", "pagination", "scrollbar"].forEach((lt) => {
      if (typeof _[lt] > "u") return;
      const dt = o[lt] && o[lt].enabled,
        ut = _[lt] && _[lt].enabled;
      dt && !ut && i[lt].disable(), !dt && ut && i[lt].enable();
    });
  const et = _.direction && _.direction !== o.direction,
    tt = o.loop && (_.slidesPerView !== o.slidesPerView || et),
    rt = o.loop;
  et && s && i.changeDirection(), extend$1(i.params, _);
  const ot = i.params.enabled,
    at = i.params.loop;
  Object.assign(i, {
    allowTouchMove: i.params.allowTouchMove,
    allowSlideNext: i.params.allowSlideNext,
    allowSlidePrev: i.params.allowSlidePrev,
  }),
    st && !ot ? i.disable() : !st && ot && i.enable(),
    (i.currentBreakpoint = b),
    i.emit("_beforeBreakpoint", _),
    s &&
      (tt
        ? (i.loopDestroy(), i.loopCreate(e), i.updateSlides())
        : !rt && at
        ? (i.loopCreate(e), i.updateSlides())
        : rt && !at && i.loopDestroy()),
    i.emit("breakpoint", _);
}
function getBreakpoint(i, e, s) {
  if ((e === void 0 && (e = "window"), !i || (e === "container" && !s))) return;
  let o = !1;
  const a = getWindow(),
    c = e === "window" ? a.innerHeight : s.clientHeight,
    d = Object.keys(i).map((h) => {
      if (typeof h == "string" && h.indexOf("@") === 0) {
        const g = parseFloat(h.substr(1));
        return { value: c * g, point: h };
      }
      return { value: h, point: h };
    });
  d.sort((h, g) => parseInt(h.value, 10) - parseInt(g.value, 10));
  for (let h = 0; h < d.length; h += 1) {
    const { point: g, value: b } = d[h];
    e === "window"
      ? a.matchMedia(`(min-width: ${b}px)`).matches && (o = g)
      : b <= s.clientWidth && (o = g);
  }
  return o || "max";
}
var breakpoints = { setBreakpoint, getBreakpoint };
function prepareClasses(i, e) {
  const s = [];
  return (
    i.forEach((o) => {
      typeof o == "object"
        ? Object.keys(o).forEach((a) => {
            o[a] && s.push(e + a);
          })
        : typeof o == "string" && s.push(e + o);
    }),
    s
  );
}
function addClasses() {
  const i = this,
    { classNames: e, params: s, rtl: o, el: a, device: c } = i,
    d = prepareClasses(
      [
        "initialized",
        s.direction,
        { "free-mode": i.params.freeMode && s.freeMode.enabled },
        { autoheight: s.autoHeight },
        { rtl: o },
        { grid: s.grid && s.grid.rows > 1 },
        {
          "grid-column": s.grid && s.grid.rows > 1 && s.grid.fill === "column",
        },
        { android: c.android },
        { ios: c.ios },
        { "css-mode": s.cssMode },
        { centered: s.cssMode && s.centeredSlides },
        { "watch-progress": s.watchSlidesProgress },
      ],
      s.containerModifierClass
    );
  e.push(...d), a.classList.add(...e), i.emitContainerClasses();
}
function removeClasses() {
  const i = this,
    { el: e, classNames: s } = i;
  !e ||
    typeof e == "string" ||
    (e.classList.remove(...s), i.emitContainerClasses());
}
var classes = { addClasses, removeClasses };
function checkOverflow() {
  const i = this,
    { isLocked: e, params: s } = i,
    { slidesOffsetBefore: o } = s;
  if (o) {
    const a = i.slides.length - 1,
      c = i.slidesGrid[a] + i.slidesSizesGrid[a] + o * 2;
    i.isLocked = i.size > c;
  } else i.isLocked = i.snapGrid.length === 1;
  s.allowSlideNext === !0 && (i.allowSlideNext = !i.isLocked),
    s.allowSlidePrev === !0 && (i.allowSlidePrev = !i.isLocked),
    e && e !== i.isLocked && (i.isEnd = !1),
    e !== i.isLocked && i.emit(i.isLocked ? "lock" : "unlock");
}
var checkOverflow$1 = { checkOverflow },
  defaults$1 = {
    init: !0,
    direction: "horizontal",
    oneWayMovement: !1,
    swiperElementNodeName: "SWIPER-CONTAINER",
    touchEventsTarget: "wrapper",
    initialSlide: 0,
    speed: 300,
    cssMode: !1,
    updateOnWindowResize: !0,
    resizeObserver: !0,
    nested: !1,
    createElements: !1,
    eventsPrefix: "swiper",
    enabled: !0,
    focusableElements: "input, select, option, textarea, button, video, label",
    width: null,
    height: null,
    preventInteractionOnTransition: !1,
    userAgent: null,
    url: null,
    edgeSwipeDetection: !1,
    edgeSwipeThreshold: 20,
    autoHeight: !1,
    setWrapperSize: !1,
    virtualTranslate: !1,
    effect: "slide",
    breakpoints: void 0,
    breakpointsBase: "window",
    spaceBetween: 0,
    slidesPerView: 1,
    slidesPerGroup: 1,
    slidesPerGroupSkip: 0,
    slidesPerGroupAuto: !1,
    centeredSlides: !1,
    centeredSlidesBounds: !1,
    slidesOffsetBefore: 0,
    slidesOffsetAfter: 0,
    normalizeSlideIndex: !0,
    centerInsufficientSlides: !1,
    watchOverflow: !0,
    roundLengths: !1,
    touchRatio: 1,
    touchAngle: 45,
    simulateTouch: !0,
    shortSwipes: !0,
    longSwipes: !0,
    longSwipesRatio: 0.5,
    longSwipesMs: 300,
    followFinger: !0,
    allowTouchMove: !0,
    threshold: 5,
    touchMoveStopPropagation: !1,
    touchStartPreventDefault: !0,
    touchStartForcePreventDefault: !1,
    touchReleaseOnEdges: !1,
    uniqueNavElements: !0,
    resistance: !0,
    resistanceRatio: 0.85,
    watchSlidesProgress: !1,
    grabCursor: !1,
    preventClicks: !0,
    preventClicksPropagation: !0,
    slideToClickedSlide: !1,
    loop: !1,
    loopAddBlankSlides: !0,
    loopAdditionalSlides: 0,
    loopPreventsSliding: !0,
    rewind: !1,
    allowSlidePrev: !0,
    allowSlideNext: !0,
    swipeHandler: null,
    noSwiping: !0,
    noSwipingClass: "swiper-no-swiping",
    noSwipingSelector: null,
    passiveListeners: !0,
    maxBackfaceHiddenSlides: 10,
    containerModifierClass: "swiper-",
    slideClass: "swiper-slide",
    slideBlankClass: "swiper-slide-blank",
    slideActiveClass: "swiper-slide-active",
    slideVisibleClass: "swiper-slide-visible",
    slideFullyVisibleClass: "swiper-slide-fully-visible",
    slideNextClass: "swiper-slide-next",
    slidePrevClass: "swiper-slide-prev",
    wrapperClass: "swiper-wrapper",
    lazyPreloaderClass: "swiper-lazy-preloader",
    lazyPreloadPrevNext: 0,
    runCallbacksOnInit: !0,
    _emitClasses: !1,
  };
function moduleExtendParams(i, e) {
  return function (o) {
    o === void 0 && (o = {});
    const a = Object.keys(o)[0],
      c = o[a];
    if (typeof c != "object" || c === null) {
      extend$1(e, o);
      return;
    }
    if (
      (i[a] === !0 && (i[a] = { enabled: !0 }),
      a === "navigation" &&
        i[a] &&
        i[a].enabled &&
        !i[a].prevEl &&
        !i[a].nextEl &&
        (i[a].auto = !0),
      ["pagination", "scrollbar"].indexOf(a) >= 0 &&
        i[a] &&
        i[a].enabled &&
        !i[a].el &&
        (i[a].auto = !0),
      !(a in i && "enabled" in c))
    ) {
      extend$1(e, o);
      return;
    }
    typeof i[a] == "object" && !("enabled" in i[a]) && (i[a].enabled = !0),
      i[a] || (i[a] = { enabled: !1 }),
      extend$1(e, o);
  };
}
const prototypes = {
    eventsEmitter,
    update,
    translate,
    transition,
    slide,
    loop,
    grabCursor,
    events: events$1,
    breakpoints,
    checkOverflow: checkOverflow$1,
    classes,
  },
  extendedDefaults = {};
let Swiper$1 = class Pt {
  constructor() {
    let e, s;
    for (var o = arguments.length, a = new Array(o), c = 0; c < o; c++)
      a[c] = arguments[c];
    a.length === 1 &&
    a[0].constructor &&
    Object.prototype.toString.call(a[0]).slice(8, -1) === "Object"
      ? (s = a[0])
      : ([e, s] = a),
      s || (s = {}),
      (s = extend$1({}, s)),
      e && !s.el && (s.el = e);
    const d = getDocument();
    if (
      s.el &&
      typeof s.el == "string" &&
      d.querySelectorAll(s.el).length > 1
    ) {
      const j = [];
      return (
        d.querySelectorAll(s.el).forEach((_) => {
          const $ = extend$1({}, s, { el: _ });
          j.push(new Pt($));
        }),
        j
      );
    }
    const h = this;
    (h.__swiper__ = !0),
      (h.support = getSupport()),
      (h.device = getDevice({ userAgent: s.userAgent })),
      (h.browser = getBrowser()),
      (h.eventsListeners = {}),
      (h.eventsAnyListeners = []),
      (h.modules = [...h.__modules__]),
      s.modules && Array.isArray(s.modules) && h.modules.push(...s.modules);
    const g = {};
    h.modules.forEach((j) => {
      j({
        params: s,
        swiper: h,
        extendParams: moduleExtendParams(s, g),
        on: h.on.bind(h),
        once: h.once.bind(h),
        off: h.off.bind(h),
        emit: h.emit.bind(h),
      });
    });
    const b = extend$1({}, defaults$1, g);
    return (
      (h.params = extend$1({}, b, extendedDefaults, s)),
      (h.originalParams = extend$1({}, h.params)),
      (h.passedParams = extend$1({}, s)),
      h.params &&
        h.params.on &&
        Object.keys(h.params.on).forEach((j) => {
          h.on(j, h.params.on[j]);
        }),
      h.params && h.params.onAny && h.onAny(h.params.onAny),
      Object.assign(h, {
        enabled: h.params.enabled,
        el: e,
        classNames: [],
        slides: [],
        slidesGrid: [],
        snapGrid: [],
        slidesSizesGrid: [],
        isHorizontal() {
          return h.params.direction === "horizontal";
        },
        isVertical() {
          return h.params.direction === "vertical";
        },
        activeIndex: 0,
        realIndex: 0,
        isBeginning: !0,
        isEnd: !1,
        translate: 0,
        previousTranslate: 0,
        progress: 0,
        velocity: 0,
        animating: !1,
        cssOverflowAdjustment() {
          return Math.trunc(this.translate / 2 ** 23) * 2 ** 23;
        },
        allowSlideNext: h.params.allowSlideNext,
        allowSlidePrev: h.params.allowSlidePrev,
        touchEventsData: {
          isTouched: void 0,
          isMoved: void 0,
          allowTouchCallbacks: void 0,
          touchStartTime: void 0,
          isScrolling: void 0,
          currentTranslate: void 0,
          startTranslate: void 0,
          allowThresholdMove: void 0,
          focusableElements: h.params.focusableElements,
          lastClickTime: 0,
          clickTimeout: void 0,
          velocities: [],
          allowMomentumBounce: void 0,
          startMoving: void 0,
          pointerId: null,
          touchId: null,
        },
        allowClick: !0,
        allowTouchMove: h.params.allowTouchMove,
        touches: { startX: 0, startY: 0, currentX: 0, currentY: 0, diff: 0 },
        imagesToLoad: [],
        imagesLoaded: 0,
      }),
      h.emit("_swiper"),
      h.params.init && h.init(),
      h
    );
  }
  getDirectionLabel(e) {
    return this.isHorizontal()
      ? e
      : {
          width: "height",
          "margin-top": "margin-left",
          "margin-bottom ": "margin-right",
          "margin-left": "margin-top",
          "margin-right": "margin-bottom",
          "padding-left": "padding-top",
          "padding-right": "padding-bottom",
          marginRight: "marginBottom",
        }[e];
  }
  getSlideIndex(e) {
    const { slidesEl: s, params: o } = this,
      a = elementChildren(s, `.${o.slideClass}, swiper-slide`),
      c = elementIndex(a[0]);
    return elementIndex(e) - c;
  }
  getSlideIndexByData(e) {
    return this.getSlideIndex(
      this.slides.find(
        (s) => s.getAttribute("data-swiper-slide-index") * 1 === e
      )
    );
  }
  recalcSlides() {
    const e = this,
      { slidesEl: s, params: o } = e;
    e.slides = elementChildren(s, `.${o.slideClass}, swiper-slide`);
  }
  enable() {
    const e = this;
    e.enabled ||
      ((e.enabled = !0),
      e.params.grabCursor && e.setGrabCursor(),
      e.emit("enable"));
  }
  disable() {
    const e = this;
    e.enabled &&
      ((e.enabled = !1),
      e.params.grabCursor && e.unsetGrabCursor(),
      e.emit("disable"));
  }
  setProgress(e, s) {
    const o = this;
    e = Math.min(Math.max(e, 0), 1);
    const a = o.minTranslate(),
      d = (o.maxTranslate() - a) * e + a;
    o.translateTo(d, typeof s > "u" ? 0 : s),
      o.updateActiveIndex(),
      o.updateSlidesClasses();
  }
  emitContainerClasses() {
    const e = this;
    if (!e.params._emitClasses || !e.el) return;
    const s = e.el.className
      .split(" ")
      .filter(
        (o) =>
          o.indexOf("swiper") === 0 ||
          o.indexOf(e.params.containerModifierClass) === 0
      );
    e.emit("_containerClasses", s.join(" "));
  }
  getSlideClasses(e) {
    const s = this;
    return s.destroyed
      ? ""
      : e.className
          .split(" ")
          .filter(
            (o) =>
              o.indexOf("swiper-slide") === 0 ||
              o.indexOf(s.params.slideClass) === 0
          )
          .join(" ");
  }
  emitSlidesClasses() {
    const e = this;
    if (!e.params._emitClasses || !e.el) return;
    const s = [];
    e.slides.forEach((o) => {
      const a = e.getSlideClasses(o);
      s.push({ slideEl: o, classNames: a }), e.emit("_slideClass", o, a);
    }),
      e.emit("_slideClasses", s);
  }
  slidesPerViewDynamic(e, s) {
    e === void 0 && (e = "current"), s === void 0 && (s = !1);
    const o = this,
      {
        params: a,
        slides: c,
        slidesGrid: d,
        slidesSizesGrid: h,
        size: g,
        activeIndex: b,
      } = o;
    let j = 1;
    if (typeof a.slidesPerView == "number") return a.slidesPerView;
    if (a.centeredSlides) {
      let _ = c[b] ? Math.ceil(c[b].swiperSlideSize) : 0,
        $;
      for (let _e = b + 1; _e < c.length; _e += 1)
        c[_e] &&
          !$ &&
          ((_ += Math.ceil(c[_e].swiperSlideSize)),
          (j += 1),
          _ > g && ($ = !0));
      for (let _e = b - 1; _e >= 0; _e -= 1)
        c[_e] &&
          !$ &&
          ((_ += c[_e].swiperSlideSize), (j += 1), _ > g && ($ = !0));
    } else if (e === "current")
      for (let _ = b + 1; _ < c.length; _ += 1)
        (s ? d[_] + h[_] - d[b] < g : d[_] - d[b] < g) && (j += 1);
    else for (let _ = b - 1; _ >= 0; _ -= 1) d[b] - d[_] < g && (j += 1);
    return j;
  }
  update() {
    const e = this;
    if (!e || e.destroyed) return;
    const { snapGrid: s, params: o } = e;
    o.breakpoints && e.setBreakpoint(),
      [...e.el.querySelectorAll('[loading="lazy"]')].forEach((d) => {
        d.complete && processLazyPreloader(e, d);
      }),
      e.updateSize(),
      e.updateSlides(),
      e.updateProgress(),
      e.updateSlidesClasses();
    function a() {
      const d = e.rtlTranslate ? e.translate * -1 : e.translate,
        h = Math.min(Math.max(d, e.maxTranslate()), e.minTranslate());
      e.setTranslate(h), e.updateActiveIndex(), e.updateSlidesClasses();
    }
    let c;
    if (o.freeMode && o.freeMode.enabled && !o.cssMode)
      a(), o.autoHeight && e.updateAutoHeight();
    else {
      if (
        (o.slidesPerView === "auto" || o.slidesPerView > 1) &&
        e.isEnd &&
        !o.centeredSlides
      ) {
        const d = e.virtual && o.virtual.enabled ? e.virtual.slides : e.slides;
        c = e.slideTo(d.length - 1, 0, !1, !0);
      } else c = e.slideTo(e.activeIndex, 0, !1, !0);
      c || a();
    }
    o.watchOverflow && s !== e.snapGrid && e.checkOverflow(), e.emit("update");
  }
  changeDirection(e, s) {
    s === void 0 && (s = !0);
    const o = this,
      a = o.params.direction;
    return (
      e || (e = a === "horizontal" ? "vertical" : "horizontal"),
      e === a ||
        (e !== "horizontal" && e !== "vertical") ||
        (o.el.classList.remove(`${o.params.containerModifierClass}${a}`),
        o.el.classList.add(`${o.params.containerModifierClass}${e}`),
        o.emitContainerClasses(),
        (o.params.direction = e),
        o.slides.forEach((c) => {
          e === "vertical" ? (c.style.width = "") : (c.style.height = "");
        }),
        o.emit("changeDirection"),
        s && o.update()),
      o
    );
  }
  changeLanguageDirection(e) {
    const s = this;
    (s.rtl && e === "rtl") ||
      (!s.rtl && e === "ltr") ||
      ((s.rtl = e === "rtl"),
      (s.rtlTranslate = s.params.direction === "horizontal" && s.rtl),
      s.rtl
        ? (s.el.classList.add(`${s.params.containerModifierClass}rtl`),
          (s.el.dir = "rtl"))
        : (s.el.classList.remove(`${s.params.containerModifierClass}rtl`),
          (s.el.dir = "ltr")),
      s.update());
  }
  mount(e) {
    const s = this;
    if (s.mounted) return !0;
    let o = e || s.params.el;
    if ((typeof o == "string" && (o = document.querySelector(o)), !o))
      return !1;
    (o.swiper = s),
      o.parentNode &&
        o.parentNode.host &&
        o.parentNode.host.nodeName ===
          s.params.swiperElementNodeName.toUpperCase() &&
        (s.isElement = !0);
    const a = () =>
      `.${(s.params.wrapperClass || "").trim().split(" ").join(".")}`;
    let d =
      o && o.shadowRoot && o.shadowRoot.querySelector
        ? o.shadowRoot.querySelector(a())
        : elementChildren(o, a())[0];
    return (
      !d &&
        s.params.createElements &&
        ((d = createElement("div", s.params.wrapperClass)),
        o.append(d),
        elementChildren(o, `.${s.params.slideClass}`).forEach((h) => {
          d.append(h);
        })),
      Object.assign(s, {
        el: o,
        wrapperEl: d,
        slidesEl:
          s.isElement && !o.parentNode.host.slideSlots ? o.parentNode.host : d,
        hostEl: s.isElement ? o.parentNode.host : o,
        mounted: !0,
        rtl:
          o.dir.toLowerCase() === "rtl" ||
          elementStyle(o, "direction") === "rtl",
        rtlTranslate:
          s.params.direction === "horizontal" &&
          (o.dir.toLowerCase() === "rtl" ||
            elementStyle(o, "direction") === "rtl"),
        wrongRTL: elementStyle(d, "display") === "-webkit-box",
      }),
      !0
    );
  }
  init(e) {
    const s = this;
    if (s.initialized || s.mount(e) === !1) return s;
    s.emit("beforeInit"),
      s.params.breakpoints && s.setBreakpoint(),
      s.addClasses(),
      s.updateSize(),
      s.updateSlides(),
      s.params.watchOverflow && s.checkOverflow(),
      s.params.grabCursor && s.enabled && s.setGrabCursor(),
      s.params.loop && s.virtual && s.params.virtual.enabled
        ? s.slideTo(
            s.params.initialSlide + s.virtual.slidesBefore,
            0,
            s.params.runCallbacksOnInit,
            !1,
            !0
          )
        : s.slideTo(
            s.params.initialSlide,
            0,
            s.params.runCallbacksOnInit,
            !1,
            !0
          ),
      s.params.loop && s.loopCreate(),
      s.attachEvents();
    const a = [...s.el.querySelectorAll('[loading="lazy"]')];
    return (
      s.isElement && a.push(...s.hostEl.querySelectorAll('[loading="lazy"]')),
      a.forEach((c) => {
        c.complete
          ? processLazyPreloader(s, c)
          : c.addEventListener("load", (d) => {
              processLazyPreloader(s, d.target);
            });
      }),
      preload(s),
      (s.initialized = !0),
      preload(s),
      s.emit("init"),
      s.emit("afterInit"),
      s
    );
  }
  destroy(e, s) {
    e === void 0 && (e = !0), s === void 0 && (s = !0);
    const o = this,
      { params: a, el: c, wrapperEl: d, slides: h } = o;
    return (
      typeof o.params > "u" ||
        o.destroyed ||
        (o.emit("beforeDestroy"),
        (o.initialized = !1),
        o.detachEvents(),
        a.loop && o.loopDestroy(),
        s &&
          (o.removeClasses(),
          c && typeof c != "string" && c.removeAttribute("style"),
          d && d.removeAttribute("style"),
          h &&
            h.length &&
            h.forEach((g) => {
              g.classList.remove(
                a.slideVisibleClass,
                a.slideFullyVisibleClass,
                a.slideActiveClass,
                a.slideNextClass,
                a.slidePrevClass
              ),
                g.removeAttribute("style"),
                g.removeAttribute("data-swiper-slide-index");
            })),
        o.emit("destroy"),
        Object.keys(o.eventsListeners).forEach((g) => {
          o.off(g);
        }),
        e !== !1 &&
          (o.el && typeof o.el != "string" && (o.el.swiper = null),
          deleteProps(o)),
        (o.destroyed = !0)),
      null
    );
  }
  static extendDefaults(e) {
    extend$1(extendedDefaults, e);
  }
  static get extendedDefaults() {
    return extendedDefaults;
  }
  static get defaults() {
    return defaults$1;
  }
  static installModule(e) {
    Pt.prototype.__modules__ || (Pt.prototype.__modules__ = []);
    const s = Pt.prototype.__modules__;
    typeof e == "function" && s.indexOf(e) < 0 && s.push(e);
  }
  static use(e) {
    return Array.isArray(e)
      ? (e.forEach((s) => Pt.installModule(s)), Pt)
      : (Pt.installModule(e), Pt);
  }
};
Object.keys(prototypes).forEach((i) => {
  Object.keys(prototypes[i]).forEach((e) => {
    Swiper$1.prototype[e] = prototypes[i][e];
  });
});
Swiper$1.use([Resize, Observer]);
const paramsList = [
  "eventsPrefix",
  "injectStyles",
  "injectStylesUrls",
  "modules",
  "init",
  "_direction",
  "oneWayMovement",
  "swiperElementNodeName",
  "touchEventsTarget",
  "initialSlide",
  "_speed",
  "cssMode",
  "updateOnWindowResize",
  "resizeObserver",
  "nested",
  "focusableElements",
  "_enabled",
  "_width",
  "_height",
  "preventInteractionOnTransition",
  "userAgent",
  "url",
  "_edgeSwipeDetection",
  "_edgeSwipeThreshold",
  "_freeMode",
  "_autoHeight",
  "setWrapperSize",
  "virtualTranslate",
  "_effect",
  "breakpoints",
  "breakpointsBase",
  "_spaceBetween",
  "_slidesPerView",
  "maxBackfaceHiddenSlides",
  "_grid",
  "_slidesPerGroup",
  "_slidesPerGroupSkip",
  "_slidesPerGroupAuto",
  "_centeredSlides",
  "_centeredSlidesBounds",
  "_slidesOffsetBefore",
  "_slidesOffsetAfter",
  "normalizeSlideIndex",
  "_centerInsufficientSlides",
  "_watchOverflow",
  "roundLengths",
  "touchRatio",
  "touchAngle",
  "simulateTouch",
  "_shortSwipes",
  "_longSwipes",
  "longSwipesRatio",
  "longSwipesMs",
  "_followFinger",
  "allowTouchMove",
  "_threshold",
  "touchMoveStopPropagation",
  "touchStartPreventDefault",
  "touchStartForcePreventDefault",
  "touchReleaseOnEdges",
  "uniqueNavElements",
  "_resistance",
  "_resistanceRatio",
  "_watchSlidesProgress",
  "_grabCursor",
  "preventClicks",
  "preventClicksPropagation",
  "_slideToClickedSlide",
  "_loop",
  "loopAdditionalSlides",
  "loopAddBlankSlides",
  "loopPreventsSliding",
  "_rewind",
  "_allowSlidePrev",
  "_allowSlideNext",
  "_swipeHandler",
  "_noSwiping",
  "noSwipingClass",
  "noSwipingSelector",
  "passiveListeners",
  "containerModifierClass",
  "slideClass",
  "slideActiveClass",
  "slideVisibleClass",
  "slideFullyVisibleClass",
  "slideNextClass",
  "slidePrevClass",
  "slideBlankClass",
  "wrapperClass",
  "lazyPreloaderClass",
  "lazyPreloadPrevNext",
  "runCallbacksOnInit",
  "observer",
  "observeParents",
  "observeSlideChildren",
  "a11y",
  "_autoplay",
  "_controller",
  "coverflowEffect",
  "cubeEffect",
  "fadeEffect",
  "flipEffect",
  "creativeEffect",
  "cardsEffect",
  "hashNavigation",
  "history",
  "keyboard",
  "mousewheel",
  "_navigation",
  "_pagination",
  "parallax",
  "_scrollbar",
  "_thumbs",
  "virtual",
  "zoom",
  "control",
];
function isObject$1(i) {
  return (
    typeof i == "object" &&
    i !== null &&
    i.constructor &&
    Object.prototype.toString.call(i).slice(8, -1) === "Object" &&
    !i.__swiper__
  );
}
function extend(i, e) {
  const s = ["__proto__", "constructor", "prototype"];
  Object.keys(e)
    .filter((o) => s.indexOf(o) < 0)
    .forEach((o) => {
      typeof i[o] > "u"
        ? (i[o] = e[o])
        : isObject$1(e[o]) && isObject$1(i[o]) && Object.keys(e[o]).length > 0
        ? e[o].__swiper__
          ? (i[o] = e[o])
          : extend(i[o], e[o])
        : (i[o] = e[o]);
    });
}
function needsNavigation(i) {
  return (
    i === void 0 && (i = {}),
    i.navigation &&
      typeof i.navigation.nextEl > "u" &&
      typeof i.navigation.prevEl > "u"
  );
}
function needsPagination(i) {
  return i === void 0 && (i = {}), i.pagination && typeof i.pagination.el > "u";
}
function needsScrollbar(i) {
  return i === void 0 && (i = {}), i.scrollbar && typeof i.scrollbar.el > "u";
}
function uniqueClasses(i) {
  i === void 0 && (i = "");
  const e = i
      .split(" ")
      .map((o) => o.trim())
      .filter((o) => !!o),
    s = [];
  return (
    e.forEach((o) => {
      s.indexOf(o) < 0 && s.push(o);
    }),
    s.join(" ")
  );
}
function wrapperClass(i) {
  return (
    i === void 0 && (i = ""),
    i
      ? i.includes("swiper-wrapper")
        ? i
        : `swiper-wrapper ${i}`
      : "swiper-wrapper"
  );
}
function updateSwiper(i) {
  let {
    swiper: e,
    slides: s,
    passedParams: o,
    changedParams: a,
    nextEl: c,
    prevEl: d,
    scrollbarEl: h,
    paginationEl: g,
  } = i;
  const b = a.filter(
      (ft) => ft !== "children" && ft !== "direction" && ft !== "wrapperClass"
    ),
    {
      params: j,
      pagination: _,
      navigation: $,
      scrollbar: _e,
      virtual: nt,
      thumbs: it,
    } = e;
  let st, et, tt, rt, ot, at, lt, dt;
  a.includes("thumbs") &&
    o.thumbs &&
    o.thumbs.swiper &&
    !o.thumbs.swiper.destroyed &&
    j.thumbs &&
    (!j.thumbs.swiper || j.thumbs.swiper.destroyed) &&
    (st = !0),
    a.includes("controller") &&
      o.controller &&
      o.controller.control &&
      j.controller &&
      !j.controller.control &&
      (et = !0),
    a.includes("pagination") &&
      o.pagination &&
      (o.pagination.el || g) &&
      (j.pagination || j.pagination === !1) &&
      _ &&
      !_.el &&
      (tt = !0),
    a.includes("scrollbar") &&
      o.scrollbar &&
      (o.scrollbar.el || h) &&
      (j.scrollbar || j.scrollbar === !1) &&
      _e &&
      !_e.el &&
      (rt = !0),
    a.includes("navigation") &&
      o.navigation &&
      (o.navigation.prevEl || d) &&
      (o.navigation.nextEl || c) &&
      (j.navigation || j.navigation === !1) &&
      $ &&
      !$.prevEl &&
      !$.nextEl &&
      (ot = !0);
  const ut = (ft) => {
    e[ft] &&
      (e[ft].destroy(),
      ft === "navigation"
        ? (e.isElement && (e[ft].prevEl.remove(), e[ft].nextEl.remove()),
          (j[ft].prevEl = void 0),
          (j[ft].nextEl = void 0),
          (e[ft].prevEl = void 0),
          (e[ft].nextEl = void 0))
        : (e.isElement && e[ft].el.remove(),
          (j[ft].el = void 0),
          (e[ft].el = void 0)));
  };
  a.includes("loop") &&
    e.isElement &&
    (j.loop && !o.loop ? (at = !0) : !j.loop && o.loop ? (lt = !0) : (dt = !0)),
    b.forEach((ft) => {
      if (isObject$1(j[ft]) && isObject$1(o[ft]))
        Object.assign(j[ft], o[ft]),
          (ft === "navigation" || ft === "pagination" || ft === "scrollbar") &&
            "enabled" in o[ft] &&
            !o[ft].enabled &&
            ut(ft);
      else {
        const ct = o[ft];
        (ct === !0 || ct === !1) &&
        (ft === "navigation" || ft === "pagination" || ft === "scrollbar")
          ? ct === !1 && ut(ft)
          : (j[ft] = o[ft]);
      }
    }),
    b.includes("controller") &&
      !et &&
      e.controller &&
      e.controller.control &&
      j.controller &&
      j.controller.control &&
      (e.controller.control = j.controller.control),
    a.includes("children") && s && nt && j.virtual.enabled
      ? ((nt.slides = s), nt.update(!0))
      : a.includes("virtual") &&
        nt &&
        j.virtual.enabled &&
        (s && (nt.slides = s), nt.update(!0)),
    a.includes("children") && s && j.loop && (dt = !0),
    st && it.init() && it.update(!0),
    et && (e.controller.control = j.controller.control),
    tt &&
      (e.isElement &&
        (!g || typeof g == "string") &&
        ((g = document.createElement("div")),
        g.classList.add("swiper-pagination"),
        g.part.add("pagination"),
        e.el.appendChild(g)),
      g && (j.pagination.el = g),
      _.init(),
      _.render(),
      _.update()),
    rt &&
      (e.isElement &&
        (!h || typeof h == "string") &&
        ((h = document.createElement("div")),
        h.classList.add("swiper-scrollbar"),
        h.part.add("scrollbar"),
        e.el.appendChild(h)),
      h && (j.scrollbar.el = h),
      _e.init(),
      _e.updateSize(),
      _e.setTranslate()),
    ot &&
      (e.isElement &&
        ((!c || typeof c == "string") &&
          ((c = document.createElement("div")),
          c.classList.add("swiper-button-next"),
          (c.innerHTML = e.hostEl.constructor.nextButtonSvg),
          c.part.add("button-next"),
          e.el.appendChild(c)),
        (!d || typeof d == "string") &&
          ((d = document.createElement("div")),
          d.classList.add("swiper-button-prev"),
          (d.innerHTML = e.hostEl.constructor.prevButtonSvg),
          d.part.add("button-prev"),
          e.el.appendChild(d))),
      c && (j.navigation.nextEl = c),
      d && (j.navigation.prevEl = d),
      $.init(),
      $.update()),
    a.includes("allowSlideNext") && (e.allowSlideNext = o.allowSlideNext),
    a.includes("allowSlidePrev") && (e.allowSlidePrev = o.allowSlidePrev),
    a.includes("direction") && e.changeDirection(o.direction, !1),
    (at || dt) && e.loopDestroy(),
    (lt || dt) && e.loopCreate(),
    e.update();
}
function getParams(i, e) {
  i === void 0 && (i = {}), e === void 0 && (e = !0);
  const s = { on: {} },
    o = {},
    a = {};
  extend(s, defaults$1), (s._emitClasses = !0), (s.init = !1);
  const c = {},
    d = paramsList.map((g) => g.replace(/_/, "")),
    h = Object.assign({}, i);
  return (
    Object.keys(h).forEach((g) => {
      typeof i[g] > "u" ||
        (d.indexOf(g) >= 0
          ? isObject$1(i[g])
            ? ((s[g] = {}), (a[g] = {}), extend(s[g], i[g]), extend(a[g], i[g]))
            : ((s[g] = i[g]), (a[g] = i[g]))
          : g.search(/on[A-Z]/) === 0 && typeof i[g] == "function"
          ? e
            ? (o[`${g[2].toLowerCase()}${g.substr(3)}`] = i[g])
            : (s.on[`${g[2].toLowerCase()}${g.substr(3)}`] = i[g])
          : (c[g] = i[g]));
    }),
    ["navigation", "pagination", "scrollbar"].forEach((g) => {
      s[g] === !0 && (s[g] = {}), s[g] === !1 && delete s[g];
    }),
    { params: s, passedParams: a, rest: c, events: o }
  );
}
function mountSwiper(i, e) {
  let {
    el: s,
    nextEl: o,
    prevEl: a,
    paginationEl: c,
    scrollbarEl: d,
    swiper: h,
  } = i;
  needsNavigation(e) &&
    o &&
    a &&
    ((h.params.navigation.nextEl = o),
    (h.originalParams.navigation.nextEl = o),
    (h.params.navigation.prevEl = a),
    (h.originalParams.navigation.prevEl = a)),
    needsPagination(e) &&
      c &&
      ((h.params.pagination.el = c), (h.originalParams.pagination.el = c)),
    needsScrollbar(e) &&
      d &&
      ((h.params.scrollbar.el = d), (h.originalParams.scrollbar.el = d)),
    h.init(s);
}
function getChangedParams(i, e, s, o, a) {
  const c = [];
  if (!e) return c;
  const d = (g) => {
    c.indexOf(g) < 0 && c.push(g);
  };
  if (s && o) {
    const g = o.map(a),
      b = s.map(a);
    g.join("") !== b.join("") && d("children"),
      o.length !== s.length && d("children");
  }
  return (
    paramsList
      .filter((g) => g[0] === "_")
      .map((g) => g.replace(/_/, ""))
      .forEach((g) => {
        if (g in i && g in e)
          if (isObject$1(i[g]) && isObject$1(e[g])) {
            const b = Object.keys(i[g]),
              j = Object.keys(e[g]);
            b.length !== j.length
              ? d(g)
              : (b.forEach((_) => {
                  i[g][_] !== e[g][_] && d(g);
                }),
                j.forEach((_) => {
                  i[g][_] !== e[g][_] && d(g);
                }));
          } else i[g] !== e[g] && d(g);
      }),
    c
  );
}
const updateOnVirtualData = (i) => {
  !i ||
    i.destroyed ||
    !i.params.virtual ||
    (i.params.virtual && !i.params.virtual.enabled) ||
    (i.updateSlides(),
    i.updateProgress(),
    i.updateSlidesClasses(),
    i.parallax &&
      i.params.parallax &&
      i.params.parallax.enabled &&
      i.parallax.setTranslate());
};
function _extends() {
  return (
    (_extends = Object.assign
      ? Object.assign.bind()
      : function (i) {
          for (var e = 1; e < arguments.length; e++) {
            var s = arguments[e];
            for (var o in s)
              Object.prototype.hasOwnProperty.call(s, o) && (i[o] = s[o]);
          }
          return i;
        }),
    _extends.apply(this, arguments)
  );
}
function isChildSwiperSlide(i) {
  return (
    i.type && i.type.displayName && i.type.displayName.includes("SwiperSlide")
  );
}
function processChildren(i) {
  const e = [];
  return (
    React$2.Children.toArray(i).forEach((s) => {
      isChildSwiperSlide(s)
        ? e.push(s)
        : s.props &&
          s.props.children &&
          processChildren(s.props.children).forEach((o) => e.push(o));
    }),
    e
  );
}
function getChildren(i) {
  const e = [],
    s = {
      "container-start": [],
      "container-end": [],
      "wrapper-start": [],
      "wrapper-end": [],
    };
  return (
    React$2.Children.toArray(i).forEach((o) => {
      if (isChildSwiperSlide(o)) e.push(o);
      else if (o.props && o.props.slot && s[o.props.slot])
        s[o.props.slot].push(o);
      else if (o.props && o.props.children) {
        const a = processChildren(o.props.children);
        a.length > 0 ? a.forEach((c) => e.push(c)) : s["container-end"].push(o);
      } else s["container-end"].push(o);
    }),
    { slides: e, slots: s }
  );
}
function renderVirtual(i, e, s) {
  if (!s) return null;
  const o = (j) => {
      let _ = j;
      return (
        j < 0 ? (_ = e.length + j) : _ >= e.length && (_ = _ - e.length), _
      );
    },
    a = i.isHorizontal()
      ? { [i.rtlTranslate ? "right" : "left"]: `${s.offset}px` }
      : { top: `${s.offset}px` },
    { from: c, to: d } = s,
    h = i.params.loop ? -e.length : 0,
    g = i.params.loop ? e.length * 2 : e.length,
    b = [];
  for (let j = h; j < g; j += 1) j >= c && j <= d && b.push(e[o(j)]);
  return b.map((j, _) =>
    React$2.cloneElement(j, {
      swiper: i,
      style: a,
      key: j.props.virtualIndex || j.key || `slide-${_}`,
    })
  );
}
function useIsomorphicLayoutEffect(i, e) {
  return typeof window > "u"
    ? reactExports.useEffect(i, e)
    : reactExports.useLayoutEffect(i, e);
}
const SwiperSlideContext = reactExports.createContext(null),
  SwiperContext = reactExports.createContext(null),
  Swiper = reactExports.forwardRef(function (i, e) {
    let {
        className: s,
        tag: o = "div",
        wrapperTag: a = "div",
        children: c,
        onSwiper: d,
        ...h
      } = i === void 0 ? {} : i,
      g = !1;
    const [b, j] = reactExports.useState("swiper"),
      [_, $] = reactExports.useState(null),
      [_e, nt] = reactExports.useState(!1),
      it = reactExports.useRef(!1),
      st = reactExports.useRef(null),
      et = reactExports.useRef(null),
      tt = reactExports.useRef(null),
      rt = reactExports.useRef(null),
      ot = reactExports.useRef(null),
      at = reactExports.useRef(null),
      lt = reactExports.useRef(null),
      dt = reactExports.useRef(null),
      { params: ut, passedParams: ft, rest: ct, events: pt } = getParams(h),
      { slides: mt, slots: vt } = getChildren(c),
      wt = () => {
        nt(!_e);
      };
    Object.assign(ut.on, {
      _containerClasses(gt, yt) {
        j(yt);
      },
    });
    const xt = () => {
      Object.assign(ut.on, pt), (g = !0);
      const gt = { ...ut };
      if (
        (delete gt.wrapperClass,
        (et.current = new Swiper$1(gt)),
        et.current.virtual && et.current.params.virtual.enabled)
      ) {
        et.current.virtual.slides = mt;
        const yt = {
          cache: !1,
          slides: mt,
          renderExternal: $,
          renderExternalUpdate: !1,
        };
        extend(et.current.params.virtual, yt),
          extend(et.current.originalParams.virtual, yt);
      }
    };
    st.current || xt(), et.current && et.current.on("_beforeBreakpoint", wt);
    const bt = () => {
        g ||
          !pt ||
          !et.current ||
          Object.keys(pt).forEach((gt) => {
            et.current.on(gt, pt[gt]);
          });
      },
      kt = () => {
        !pt ||
          !et.current ||
          Object.keys(pt).forEach((gt) => {
            et.current.off(gt, pt[gt]);
          });
      };
    reactExports.useEffect(() => () => {
      et.current && et.current.off("_beforeBreakpoint", wt);
    }),
      reactExports.useEffect(() => {
        !it.current &&
          et.current &&
          (et.current.emitSlidesClasses(), (it.current = !0));
      }),
      useIsomorphicLayoutEffect(() => {
        if ((e && (e.current = st.current), !!st.current))
          return (
            et.current.destroyed && xt(),
            mountSwiper(
              {
                el: st.current,
                nextEl: ot.current,
                prevEl: at.current,
                paginationEl: lt.current,
                scrollbarEl: dt.current,
                swiper: et.current,
              },
              ut
            ),
            d && !et.current.destroyed && d(et.current),
            () => {
              et.current && !et.current.destroyed && et.current.destroy(!0, !1);
            }
          );
      }, []),
      useIsomorphicLayoutEffect(() => {
        bt();
        const gt = getChangedParams(
          ft,
          tt.current,
          mt,
          rt.current,
          (yt) => yt.key
        );
        return (
          (tt.current = ft),
          (rt.current = mt),
          gt.length &&
            et.current &&
            !et.current.destroyed &&
            updateSwiper({
              swiper: et.current,
              slides: mt,
              passedParams: ft,
              changedParams: gt,
              nextEl: ot.current,
              prevEl: at.current,
              scrollbarEl: dt.current,
              paginationEl: lt.current,
            }),
          () => {
            kt();
          }
        );
      }),
      useIsomorphicLayoutEffect(() => {
        updateOnVirtualData(et.current);
      }, [_]);
    function ht() {
      return ut.virtual
        ? renderVirtual(et.current, mt, _)
        : mt.map((gt, yt) =>
            React$2.cloneElement(gt, {
              swiper: et.current,
              swiperSlideIndex: yt,
            })
          );
    }
    return React$2.createElement(
      o,
      _extends(
        { ref: st, className: uniqueClasses(`${b}${s ? ` ${s}` : ""}`) },
        ct
      ),
      React$2.createElement(
        SwiperContext.Provider,
        { value: et.current },
        vt["container-start"],
        React$2.createElement(
          a,
          { className: wrapperClass(ut.wrapperClass) },
          vt["wrapper-start"],
          ht(),
          vt["wrapper-end"]
        ),
        needsNavigation(ut) &&
          React$2.createElement(
            React$2.Fragment,
            null,
            React$2.createElement("div", {
              ref: at,
              className: "swiper-button-prev",
            }),
            React$2.createElement("div", {
              ref: ot,
              className: "swiper-button-next",
            })
          ),
        needsScrollbar(ut) &&
          React$2.createElement("div", {
            ref: dt,
            className: "swiper-scrollbar",
          }),
        needsPagination(ut) &&
          React$2.createElement("div", {
            ref: lt,
            className: "swiper-pagination",
          }),
        vt["container-end"]
      )
    );
  });
Swiper.displayName = "Swiper";
const SwiperSlide = reactExports.forwardRef(function (i, e) {
  let {
    tag: s = "div",
    children: o,
    className: a = "",
    swiper: c,
    zoom: d,
    lazy: h,
    virtualIndex: g,
    swiperSlideIndex: b,
    ...j
  } = i === void 0 ? {} : i;
  const _ = reactExports.useRef(null),
    [$, _e] = reactExports.useState("swiper-slide"),
    [nt, it] = reactExports.useState(!1);
  function st(ot, at, lt) {
    at === _.current && _e(lt);
  }
  useIsomorphicLayoutEffect(() => {
    if (
      (typeof b < "u" && (_.current.swiperSlideIndex = b),
      e && (e.current = _.current),
      !(!_.current || !c))
    ) {
      if (c.destroyed) {
        $ !== "swiper-slide" && _e("swiper-slide");
        return;
      }
      return (
        c.on("_slideClass", st),
        () => {
          c && c.off("_slideClass", st);
        }
      );
    }
  }),
    useIsomorphicLayoutEffect(() => {
      c && _.current && !c.destroyed && _e(c.getSlideClasses(_.current));
    }, [c]);
  const et = {
      isActive: $.indexOf("swiper-slide-active") >= 0,
      isVisible: $.indexOf("swiper-slide-visible") >= 0,
      isPrev: $.indexOf("swiper-slide-prev") >= 0,
      isNext: $.indexOf("swiper-slide-next") >= 0,
    },
    tt = () => (typeof o == "function" ? o(et) : o),
    rt = () => {
      it(!0);
    };
  return React$2.createElement(
    s,
    _extends(
      {
        ref: _,
        className: uniqueClasses(`${$}${a ? ` ${a}` : ""}`),
        "data-swiper-slide-index": g,
        onLoad: rt,
      },
      j
    ),
    d &&
      React$2.createElement(
        SwiperSlideContext.Provider,
        { value: et },
        React$2.createElement(
          "div",
          {
            className: "swiper-zoom-container",
            "data-swiper-zoom": typeof d == "number" ? d : void 0,
          },
          tt(),
          h &&
            !nt &&
            React$2.createElement("div", { className: "swiper-lazy-preloader" })
        )
      ),
    !d &&
      React$2.createElement(
        SwiperSlideContext.Provider,
        { value: et },
        tt(),
        h &&
          !nt &&
          React$2.createElement("div", { className: "swiper-lazy-preloader" })
      )
  );
});
SwiperSlide.displayName = "SwiperSlide";
function Autoplay(i) {
  let { swiper: e, extendParams: s, on: o, emit: a, params: c } = i;
  (e.autoplay = { running: !1, paused: !1, timeLeft: 0 }),
    s({
      autoplay: {
        enabled: !1,
        delay: 3e3,
        waitForTransition: !0,
        disableOnInteraction: !1,
        stopOnLastSlide: !1,
        reverseDirection: !1,
        pauseOnMouseEnter: !1,
      },
    });
  let d,
    h,
    g = c && c.autoplay ? c.autoplay.delay : 3e3,
    b = c && c.autoplay ? c.autoplay.delay : 3e3,
    j,
    _ = new Date().getTime(),
    $,
    _e,
    nt,
    it,
    st,
    et,
    tt;
  function rt(ht) {
    !e ||
      e.destroyed ||
      !e.wrapperEl ||
      (ht.target === e.wrapperEl &&
        (e.wrapperEl.removeEventListener("transitionend", rt),
        !(tt || (ht.detail && ht.detail.bySwiperTouchMove)) && ct()));
  }
  const ot = () => {
      if (e.destroyed || !e.autoplay.running) return;
      e.autoplay.paused ? ($ = !0) : $ && ((b = j), ($ = !1));
      const ht = e.autoplay.paused ? j : _ + b - new Date().getTime();
      (e.autoplay.timeLeft = ht),
        a("autoplayTimeLeft", ht, ht / g),
        (h = requestAnimationFrame(() => {
          ot();
        }));
    },
    at = () => {
      let ht;
      return (
        e.virtual && e.params.virtual.enabled
          ? (ht = e.slides.find((yt) =>
              yt.classList.contains("swiper-slide-active")
            ))
          : (ht = e.slides[e.activeIndex]),
        ht ? parseInt(ht.getAttribute("data-swiper-autoplay"), 10) : void 0
      );
    },
    lt = (ht) => {
      if (e.destroyed || !e.autoplay.running) return;
      cancelAnimationFrame(h), ot();
      let gt = typeof ht > "u" ? e.params.autoplay.delay : ht;
      (g = e.params.autoplay.delay), (b = e.params.autoplay.delay);
      const yt = at();
      !Number.isNaN(yt) &&
        yt > 0 &&
        typeof ht > "u" &&
        ((gt = yt), (g = yt), (b = yt)),
        (j = gt);
      const At = e.params.speed,
        Et = () => {
          !e ||
            e.destroyed ||
            (e.params.autoplay.reverseDirection
              ? !e.isBeginning || e.params.loop || e.params.rewind
                ? (e.slidePrev(At, !0, !0), a("autoplay"))
                : e.params.autoplay.stopOnLastSlide ||
                  (e.slideTo(e.slides.length - 1, At, !0, !0), a("autoplay"))
              : !e.isEnd || e.params.loop || e.params.rewind
              ? (e.slideNext(At, !0, !0), a("autoplay"))
              : e.params.autoplay.stopOnLastSlide ||
                (e.slideTo(0, At, !0, !0), a("autoplay")),
            e.params.cssMode &&
              ((_ = new Date().getTime()),
              requestAnimationFrame(() => {
                lt();
              })));
        };
      return (
        gt > 0
          ? (clearTimeout(d),
            (d = setTimeout(() => {
              Et();
            }, gt)))
          : requestAnimationFrame(() => {
              Et();
            }),
        gt
      );
    },
    dt = () => {
      (_ = new Date().getTime()),
        (e.autoplay.running = !0),
        lt(),
        a("autoplayStart");
    },
    ut = () => {
      (e.autoplay.running = !1),
        clearTimeout(d),
        cancelAnimationFrame(h),
        a("autoplayStop");
    },
    ft = (ht, gt) => {
      if (e.destroyed || !e.autoplay.running) return;
      clearTimeout(d), ht || (et = !0);
      const yt = () => {
        a("autoplayPause"),
          e.params.autoplay.waitForTransition
            ? e.wrapperEl.addEventListener("transitionend", rt)
            : ct();
      };
      if (((e.autoplay.paused = !0), gt)) {
        st && (j = e.params.autoplay.delay), (st = !1), yt();
        return;
      }
      (j = (j || e.params.autoplay.delay) - (new Date().getTime() - _)),
        !(e.isEnd && j < 0 && !e.params.loop) && (j < 0 && (j = 0), yt());
    },
    ct = () => {
      (e.isEnd && j < 0 && !e.params.loop) ||
        e.destroyed ||
        !e.autoplay.running ||
        ((_ = new Date().getTime()),
        et ? ((et = !1), lt(j)) : lt(),
        (e.autoplay.paused = !1),
        a("autoplayResume"));
    },
    pt = () => {
      if (e.destroyed || !e.autoplay.running) return;
      const ht = getDocument();
      ht.visibilityState === "hidden" && ((et = !0), ft(!0)),
        ht.visibilityState === "visible" && ct();
    },
    mt = (ht) => {
      ht.pointerType === "mouse" &&
        ((et = !0), (tt = !0), !(e.animating || e.autoplay.paused) && ft(!0));
    },
    vt = (ht) => {
      ht.pointerType === "mouse" && ((tt = !1), e.autoplay.paused && ct());
    },
    wt = () => {
      e.params.autoplay.pauseOnMouseEnter &&
        (e.el.addEventListener("pointerenter", mt),
        e.el.addEventListener("pointerleave", vt));
    },
    xt = () => {
      e.el &&
        typeof e.el != "string" &&
        (e.el.removeEventListener("pointerenter", mt),
        e.el.removeEventListener("pointerleave", vt));
    },
    bt = () => {
      getDocument().addEventListener("visibilitychange", pt);
    },
    kt = () => {
      getDocument().removeEventListener("visibilitychange", pt);
    };
  o("init", () => {
    e.params.autoplay.enabled && (wt(), bt(), dt());
  }),
    o("destroy", () => {
      xt(), kt(), e.autoplay.running && ut();
    }),
    o("_freeModeStaticRelease", () => {
      (nt || et) && ct();
    }),
    o("_freeModeNoMomentumRelease", () => {
      e.params.autoplay.disableOnInteraction ? ut() : ft(!0, !0);
    }),
    o("beforeTransitionStart", (ht, gt, yt) => {
      e.destroyed ||
        !e.autoplay.running ||
        (yt || !e.params.autoplay.disableOnInteraction ? ft(!0, !0) : ut());
    }),
    o("sliderFirstMove", () => {
      if (!(e.destroyed || !e.autoplay.running)) {
        if (e.params.autoplay.disableOnInteraction) {
          ut();
          return;
        }
        (_e = !0),
          (nt = !1),
          (et = !1),
          (it = setTimeout(() => {
            (et = !0), (nt = !0), ft(!0);
          }, 200));
      }
    }),
    o("touchEnd", () => {
      if (!(e.destroyed || !e.autoplay.running || !_e)) {
        if (
          (clearTimeout(it),
          clearTimeout(d),
          e.params.autoplay.disableOnInteraction)
        ) {
          (nt = !1), (_e = !1);
          return;
        }
        nt && e.params.cssMode && ct(), (nt = !1), (_e = !1);
      }
    }),
    o("slideChange", () => {
      e.destroyed || !e.autoplay.running || (st = !0);
    }),
    Object.assign(e.autoplay, { start: dt, stop: ut, pause: ft, resume: ct });
}
function effectInit(i) {
  const {
    effect: e,
    swiper: s,
    on: o,
    setTranslate: a,
    setTransition: c,
    overwriteParams: d,
    perspective: h,
    recreateShadows: g,
    getEffectParams: b,
  } = i;
  o("beforeInit", () => {
    if (s.params.effect !== e) return;
    s.classNames.push(`${s.params.containerModifierClass}${e}`),
      h && h() && s.classNames.push(`${s.params.containerModifierClass}3d`);
    const _ = d ? d() : {};
    Object.assign(s.params, _), Object.assign(s.originalParams, _);
  }),
    o("setTranslate", () => {
      s.params.effect === e && a();
    }),
    o("setTransition", (_, $) => {
      s.params.effect === e && c($);
    }),
    o("transitionEnd", () => {
      if (s.params.effect === e && g) {
        if (!b || !b().slideShadows) return;
        s.slides.forEach((_) => {
          _.querySelectorAll(
            ".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left"
          ).forEach(($) => $.remove());
        }),
          g();
      }
    });
  let j;
  o("virtualUpdate", () => {
    s.params.effect === e &&
      (s.slides.length || (j = !0),
      requestAnimationFrame(() => {
        j && s.slides && s.slides.length && (a(), (j = !1));
      }));
  });
}
function effectTarget(i, e) {
  const s = getSlideTransformEl(e);
  return (
    s !== e &&
      ((s.style.backfaceVisibility = "hidden"),
      (s.style["-webkit-backface-visibility"] = "hidden")),
    s
  );
}
function effectVirtualTransitionEnd(i) {
  let { swiper: e, duration: s, transformElements: o } = i;
  const { activeIndex: a } = e;
  if (e.params.virtualTranslate && s !== 0) {
    let c = !1,
      d;
    (d = o),
      d.forEach((h) => {
        elementTransitionEnd(h, () => {
          if (c || !e || e.destroyed) return;
          (c = !0), (e.animating = !1);
          const g = new window.CustomEvent("transitionend", {
            bubbles: !0,
            cancelable: !0,
          });
          e.wrapperEl.dispatchEvent(g);
        });
      });
  }
}
function EffectFade(i) {
  let { swiper: e, extendParams: s, on: o } = i;
  s({ fadeEffect: { crossFade: !1 } }),
    effectInit({
      effect: "fade",
      swiper: e,
      on: o,
      setTranslate: () => {
        const { slides: d } = e,
          h = e.params.fadeEffect;
        for (let g = 0; g < d.length; g += 1) {
          const b = e.slides[g];
          let _ = -b.swiperSlideOffset;
          e.params.virtualTranslate || (_ -= e.translate);
          let $ = 0;
          e.isHorizontal() || (($ = _), (_ = 0));
          const _e = e.params.fadeEffect.crossFade
              ? Math.max(1 - Math.abs(b.progress), 0)
              : 1 + Math.min(Math.max(b.progress, -1), 0),
            nt = effectTarget(h, b);
          (nt.style.opacity = _e),
            (nt.style.transform = `translate3d(${_}px, ${$}px, 0px)`);
        }
      },
      setTransition: (d) => {
        const h = e.slides.map((g) => getSlideTransformEl(g));
        h.forEach((g) => {
          g.style.transitionDuration = `${d}ms`;
        }),
          effectVirtualTransitionEnd({
            swiper: e,
            duration: d,
            transformElements: h,
          });
      },
      overwriteParams: () => ({
        slidesPerView: 1,
        slidesPerGroup: 1,
        watchSlidesProgress: !0,
        spaceBetween: 0,
        virtualTranslate: !e.params.cssMode,
      }),
    });
}
function About() {
  return jsxRuntimeExports.jsxs("div", {
    className: "about",
    children: [
      jsxRuntimeExports.jsx(Container, {
        children: jsxRuntimeExports.jsx(Row, {
          className: "relative",
          children: jsxRuntimeExports.jsxs(Col, {
            xs: 12,
            md: 7,
            children: [
              jsxRuntimeExports.jsx("img", {
                className: "star1",
                src: star1,
                alt: "Star icon",
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "about-text",
                children: [
                  jsxRuntimeExports.jsxs("h2", {
                    className:
                      "text-white uppercase tracking-[1.44px] mb-6 lg:mb-7 xl:mb-8",
                    children: [
                      "What is ",
                      jsxRuntimeExports.jsx("br", {}),
                      jsxRuntimeExports.jsx("span", { children: "$RYUJI" }),
                      " coin?",
                    ],
                  }),
                  jsxRuntimeExports.jsx("p", {
                    className:
                      "text-base md:text-lg xl:text-[22px] text-[#0F0F0F] leading-[130%] mb-6 lg:mb-8 xl:mb-10",
                    children:
                      "$RYUJI pays tribute to the legacy of RYUJI, the famous Shiba Inu with 340K of followers worldwide. Ryuji is a Shiba Inu that lives with his family in a peaceful village in Okayama Prefecture, Japan. His family decided to keep him as a guard dog but he smiles, he gets happy, grumpy, nervous, relaxed, excited, proud, brave…etc. He shows many different expressions and different looks every day.$RYUJI, a token created to honor his influence and iconic status as a beloved figure.",
                  }),
                  jsxRuntimeExports.jsx("div", {
                    className: "bntsarea p-4 lg:p-5 max-w-max",
                    children: jsxRuntimeExports.jsx(Social, {}),
                  }),
                ],
              }),
            ],
          }),
        }),
      }),
      jsxRuntimeExports.jsx("div", {
        className: "random-imgs",
        children: jsxRuntimeExports.jsxs(Swiper, {
          className: "about-slide",
          effect: "fade",
          autoplay: { delay: 5e3, disableOnInteraction: !1 },
          loop: !0,
          modules: [Autoplay, EffectFade],
          spaceBetween: 0,
          slidesPerView: 1,
          children: [
            jsxRuntimeExports.jsx(SwiperSlide, {
              children: jsxRuntimeExports.jsx("img", {
                src: sliderImage1$1,
                alt: "",
              }),
            }),
            jsxRuntimeExports.jsx(SwiperSlide, {
              children: jsxRuntimeExports.jsx("img", {
                src: sliderImage2$1,
                alt: "",
              }),
            }),
            jsxRuntimeExports.jsx(SwiperSlide, {
              children: jsxRuntimeExports.jsx("img", {
                src: sliderImage3$1,
                alt: "",
              }),
            }),
            jsxRuntimeExports.jsx(SwiperSlide, {
              children: jsxRuntimeExports.jsx("img", {
                src: sliderImage4,
                alt: "",
              }),
            }),
            jsxRuntimeExports.jsx(SwiperSlide, {
              children: jsxRuntimeExports.jsx("img", {
                src: sliderImage5,
                alt: "",
              }),
            }),
          ],
        }),
      }),
    ],
  });
}
const img1 = "/assets/takeover.png",
  shap = "/assets/shap2.png",
  imgBg = "/assets/tokenomics-img-bg.png";
/*!
 * @kurkle/color v0.3.4
 * https://github.com/kurkle/color#readme
 * (c) 2024 Jukka Kurkela
 * Released under the MIT License
 */ function round(i) {
  return (i + 0.5) | 0;
}
const lim = (i, e, s) => Math.max(Math.min(i, s), e);
function p2b(i) {
  return lim(round(i * 2.55), 0, 255);
}
function n2b(i) {
  return lim(round(i * 255), 0, 255);
}
function b2n(i) {
  return lim(round(i / 2.55) / 100, 0, 1);
}
function n2p(i) {
  return lim(round(i * 100), 0, 100);
}
const map$1 = {
    0: 0,
    1: 1,
    2: 2,
    3: 3,
    4: 4,
    5: 5,
    6: 6,
    7: 7,
    8: 8,
    9: 9,
    A: 10,
    B: 11,
    C: 12,
    D: 13,
    E: 14,
    F: 15,
    a: 10,
    b: 11,
    c: 12,
    d: 13,
    e: 14,
    f: 15,
  },
  hex = [..."0123456789ABCDEF"],
  h1 = (i) => hex[i & 15],
  h2 = (i) => hex[(i & 240) >> 4] + hex[i & 15],
  eq = (i) => (i & 240) >> 4 === (i & 15),
  isShort = (i) => eq(i.r) && eq(i.g) && eq(i.b) && eq(i.a);
function hexParse(i) {
  var e = i.length,
    s;
  return (
    i[0] === "#" &&
      (e === 4 || e === 5
        ? (s = {
            r: 255 & (map$1[i[1]] * 17),
            g: 255 & (map$1[i[2]] * 17),
            b: 255 & (map$1[i[3]] * 17),
            a: e === 5 ? map$1[i[4]] * 17 : 255,
          })
        : (e === 7 || e === 9) &&
          (s = {
            r: (map$1[i[1]] << 4) | map$1[i[2]],
            g: (map$1[i[3]] << 4) | map$1[i[4]],
            b: (map$1[i[5]] << 4) | map$1[i[6]],
            a: e === 9 ? (map$1[i[7]] << 4) | map$1[i[8]] : 255,
          })),
    s
  );
}
const alpha = (i, e) => (i < 255 ? e(i) : "");
function hexString(i) {
  var e = isShort(i) ? h1 : h2;
  return i ? "#" + e(i.r) + e(i.g) + e(i.b) + alpha(i.a, e) : void 0;
}
const HUE_RE =
  /^(hsla?|hwb|hsv)\(\s*([-+.e\d]+)(?:deg)?[\s,]+([-+.e\d]+)%[\s,]+([-+.e\d]+)%(?:[\s,]+([-+.e\d]+)(%)?)?\s*\)$/;
function hsl2rgbn(i, e, s) {
  const o = e * Math.min(s, 1 - s),
    a = (c, d = (c + i / 30) % 12) =>
      s - o * Math.max(Math.min(d - 3, 9 - d, 1), -1);
  return [a(0), a(8), a(4)];
}
function hsv2rgbn(i, e, s) {
  const o = (a, c = (a + i / 60) % 6) =>
    s - s * e * Math.max(Math.min(c, 4 - c, 1), 0);
  return [o(5), o(3), o(1)];
}
function hwb2rgbn(i, e, s) {
  const o = hsl2rgbn(i, 1, 0.5);
  let a;
  for (e + s > 1 && ((a = 1 / (e + s)), (e *= a), (s *= a)), a = 0; a < 3; a++)
    (o[a] *= 1 - e - s), (o[a] += e);
  return o;
}
function hueValue(i, e, s, o, a) {
  return i === a
    ? (e - s) / o + (e < s ? 6 : 0)
    : e === a
    ? (s - i) / o + 2
    : (i - e) / o + 4;
}
function rgb2hsl(i) {
  const s = i.r / 255,
    o = i.g / 255,
    a = i.b / 255,
    c = Math.max(s, o, a),
    d = Math.min(s, o, a),
    h = (c + d) / 2;
  let g, b, j;
  return (
    c !== d &&
      ((j = c - d),
      (b = h > 0.5 ? j / (2 - c - d) : j / (c + d)),
      (g = hueValue(s, o, a, j, c)),
      (g = g * 60 + 0.5)),
    [g | 0, b || 0, h]
  );
}
function calln(i, e, s, o) {
  return (Array.isArray(e) ? i(e[0], e[1], e[2]) : i(e, s, o)).map(n2b);
}
function hsl2rgb(i, e, s) {
  return calln(hsl2rgbn, i, e, s);
}
function hwb2rgb(i, e, s) {
  return calln(hwb2rgbn, i, e, s);
}
function hsv2rgb(i, e, s) {
  return calln(hsv2rgbn, i, e, s);
}
function hue(i) {
  return ((i % 360) + 360) % 360;
}
function hueParse(i) {
  const e = HUE_RE.exec(i);
  let s = 255,
    o;
  if (!e) return;
  e[5] !== o && (s = e[6] ? p2b(+e[5]) : n2b(+e[5]));
  const a = hue(+e[2]),
    c = +e[3] / 100,
    d = +e[4] / 100;
  return (
    e[1] === "hwb"
      ? (o = hwb2rgb(a, c, d))
      : e[1] === "hsv"
      ? (o = hsv2rgb(a, c, d))
      : (o = hsl2rgb(a, c, d)),
    { r: o[0], g: o[1], b: o[2], a: s }
  );
}
function rotate(i, e) {
  var s = rgb2hsl(i);
  (s[0] = hue(s[0] + e)),
    (s = hsl2rgb(s)),
    (i.r = s[0]),
    (i.g = s[1]),
    (i.b = s[2]);
}
function hslString(i) {
  if (!i) return;
  const e = rgb2hsl(i),
    s = e[0],
    o = n2p(e[1]),
    a = n2p(e[2]);
  return i.a < 255
    ? `hsla(${s}, ${o}%, ${a}%, ${b2n(i.a)})`
    : `hsl(${s}, ${o}%, ${a}%)`;
}
const map = {
    x: "dark",
    Z: "light",
    Y: "re",
    X: "blu",
    W: "gr",
    V: "medium",
    U: "slate",
    A: "ee",
    T: "ol",
    S: "or",
    B: "ra",
    C: "lateg",
    D: "ights",
    R: "in",
    Q: "turquois",
    E: "hi",
    P: "ro",
    O: "al",
    N: "le",
    M: "de",
    L: "yello",
    F: "en",
    K: "ch",
    G: "arks",
    H: "ea",
    I: "ightg",
    J: "wh",
  },
  names$1 = {
    OiceXe: "f0f8ff",
    antiquewEte: "faebd7",
    aqua: "ffff",
    aquamarRe: "7fffd4",
    azuY: "f0ffff",
    beige: "f5f5dc",
    bisque: "ffe4c4",
    black: "0",
    blanKedOmond: "ffebcd",
    Xe: "ff",
    XeviTet: "8a2be2",
    bPwn: "a52a2a",
    burlywood: "deb887",
    caMtXe: "5f9ea0",
    KartYuse: "7fff00",
    KocTate: "d2691e",
    cSO: "ff7f50",
    cSnflowerXe: "6495ed",
    cSnsilk: "fff8dc",
    crimson: "dc143c",
    cyan: "ffff",
    xXe: "8b",
    xcyan: "8b8b",
    xgTMnPd: "b8860b",
    xWay: "a9a9a9",
    xgYF: "6400",
    xgYy: "a9a9a9",
    xkhaki: "bdb76b",
    xmagFta: "8b008b",
    xTivegYF: "556b2f",
    xSange: "ff8c00",
    xScEd: "9932cc",
    xYd: "8b0000",
    xsOmon: "e9967a",
    xsHgYF: "8fbc8f",
    xUXe: "483d8b",
    xUWay: "2f4f4f",
    xUgYy: "2f4f4f",
    xQe: "ced1",
    xviTet: "9400d3",
    dAppRk: "ff1493",
    dApskyXe: "bfff",
    dimWay: "696969",
    dimgYy: "696969",
    dodgerXe: "1e90ff",
    fiYbrick: "b22222",
    flSOwEte: "fffaf0",
    foYstWAn: "228b22",
    fuKsia: "ff00ff",
    gaRsbSo: "dcdcdc",
    ghostwEte: "f8f8ff",
    gTd: "ffd700",
    gTMnPd: "daa520",
    Way: "808080",
    gYF: "8000",
    gYFLw: "adff2f",
    gYy: "808080",
    honeyMw: "f0fff0",
    hotpRk: "ff69b4",
    RdianYd: "cd5c5c",
    Rdigo: "4b0082",
    ivSy: "fffff0",
    khaki: "f0e68c",
    lavFMr: "e6e6fa",
    lavFMrXsh: "fff0f5",
    lawngYF: "7cfc00",
    NmoncEffon: "fffacd",
    ZXe: "add8e6",
    ZcSO: "f08080",
    Zcyan: "e0ffff",
    ZgTMnPdLw: "fafad2",
    ZWay: "d3d3d3",
    ZgYF: "90ee90",
    ZgYy: "d3d3d3",
    ZpRk: "ffb6c1",
    ZsOmon: "ffa07a",
    ZsHgYF: "20b2aa",
    ZskyXe: "87cefa",
    ZUWay: "778899",
    ZUgYy: "778899",
    ZstAlXe: "b0c4de",
    ZLw: "ffffe0",
    lime: "ff00",
    limegYF: "32cd32",
    lRF: "faf0e6",
    magFta: "ff00ff",
    maPon: "800000",
    VaquamarRe: "66cdaa",
    VXe: "cd",
    VScEd: "ba55d3",
    VpurpN: "9370db",
    VsHgYF: "3cb371",
    VUXe: "7b68ee",
    VsprRggYF: "fa9a",
    VQe: "48d1cc",
    VviTetYd: "c71585",
    midnightXe: "191970",
    mRtcYam: "f5fffa",
    mistyPse: "ffe4e1",
    moccasR: "ffe4b5",
    navajowEte: "ffdead",
    navy: "80",
    Tdlace: "fdf5e6",
    Tive: "808000",
    TivedBb: "6b8e23",
    Sange: "ffa500",
    SangeYd: "ff4500",
    ScEd: "da70d6",
    pOegTMnPd: "eee8aa",
    pOegYF: "98fb98",
    pOeQe: "afeeee",
    pOeviTetYd: "db7093",
    papayawEp: "ffefd5",
    pHKpuff: "ffdab9",
    peru: "cd853f",
    pRk: "ffc0cb",
    plum: "dda0dd",
    powMrXe: "b0e0e6",
    purpN: "800080",
    YbeccapurpN: "663399",
    Yd: "ff0000",
    Psybrown: "bc8f8f",
    PyOXe: "4169e1",
    saddNbPwn: "8b4513",
    sOmon: "fa8072",
    sandybPwn: "f4a460",
    sHgYF: "2e8b57",
    sHshell: "fff5ee",
    siFna: "a0522d",
    silver: "c0c0c0",
    skyXe: "87ceeb",
    UXe: "6a5acd",
    UWay: "708090",
    UgYy: "708090",
    snow: "fffafa",
    sprRggYF: "ff7f",
    stAlXe: "4682b4",
    tan: "d2b48c",
    teO: "8080",
    tEstN: "d8bfd8",
    tomato: "ff6347",
    Qe: "40e0d0",
    viTet: "ee82ee",
    JHt: "f5deb3",
    wEte: "ffffff",
    wEtesmoke: "f5f5f5",
    Lw: "ffff00",
    LwgYF: "9acd32",
  };
function unpack() {
  const i = {},
    e = Object.keys(names$1),
    s = Object.keys(map);
  let o, a, c, d, h;
  for (o = 0; o < e.length; o++) {
    for (d = h = e[o], a = 0; a < s.length; a++)
      (c = s[a]), (h = h.replace(c, map[c]));
    (c = parseInt(names$1[d], 16)),
      (i[h] = [(c >> 16) & 255, (c >> 8) & 255, c & 255]);
  }
  return i;
}
let names;
function nameParse(i) {
  names || ((names = unpack()), (names.transparent = [0, 0, 0, 0]));
  const e = names[i.toLowerCase()];
  return e && { r: e[0], g: e[1], b: e[2], a: e.length === 4 ? e[3] : 255 };
}
const RGB_RE =
  /^rgba?\(\s*([-+.\d]+)(%)?[\s,]+([-+.e\d]+)(%)?[\s,]+([-+.e\d]+)(%)?(?:[\s,/]+([-+.e\d]+)(%)?)?\s*\)$/;
function rgbParse(i) {
  const e = RGB_RE.exec(i);
  let s = 255,
    o,
    a,
    c;
  if (e) {
    if (e[7] !== o) {
      const d = +e[7];
      s = e[8] ? p2b(d) : lim(d * 255, 0, 255);
    }
    return (
      (o = +e[1]),
      (a = +e[3]),
      (c = +e[5]),
      (o = 255 & (e[2] ? p2b(o) : lim(o, 0, 255))),
      (a = 255 & (e[4] ? p2b(a) : lim(a, 0, 255))),
      (c = 255 & (e[6] ? p2b(c) : lim(c, 0, 255))),
      { r: o, g: a, b: c, a: s }
    );
  }
}
function rgbString(i) {
  return (
    i &&
    (i.a < 255
      ? `rgba(${i.r}, ${i.g}, ${i.b}, ${b2n(i.a)})`
      : `rgb(${i.r}, ${i.g}, ${i.b})`)
  );
}
const to = (i) =>
    i <= 0.0031308 ? i * 12.92 : Math.pow(i, 1 / 2.4) * 1.055 - 0.055,
  from = (i) => (i <= 0.04045 ? i / 12.92 : Math.pow((i + 0.055) / 1.055, 2.4));
function interpolate$1(i, e, s) {
  const o = from(b2n(i.r)),
    a = from(b2n(i.g)),
    c = from(b2n(i.b));
  return {
    r: n2b(to(o + s * (from(b2n(e.r)) - o))),
    g: n2b(to(a + s * (from(b2n(e.g)) - a))),
    b: n2b(to(c + s * (from(b2n(e.b)) - c))),
    a: i.a + s * (e.a - i.a),
  };
}
function modHSL(i, e, s) {
  if (i) {
    let o = rgb2hsl(i);
    (o[e] = Math.max(0, Math.min(o[e] + o[e] * s, e === 0 ? 360 : 1))),
      (o = hsl2rgb(o)),
      (i.r = o[0]),
      (i.g = o[1]),
      (i.b = o[2]);
  }
}
function clone$1(i, e) {
  return i && Object.assign(e || {}, i);
}
function fromObject(i) {
  var e = { r: 0, g: 0, b: 0, a: 255 };
  return (
    Array.isArray(i)
      ? i.length >= 3 &&
        ((e = { r: i[0], g: i[1], b: i[2], a: 255 }),
        i.length > 3 && (e.a = n2b(i[3])))
      : ((e = clone$1(i, { r: 0, g: 0, b: 0, a: 1 })), (e.a = n2b(e.a))),
    e
  );
}
function functionParse(i) {
  return i.charAt(0) === "r" ? rgbParse(i) : hueParse(i);
}
class Color {
  constructor(e) {
    if (e instanceof Color) return e;
    const s = typeof e;
    let o;
    s === "object"
      ? (o = fromObject(e))
      : s === "string" && (o = hexParse(e) || nameParse(e) || functionParse(e)),
      (this._rgb = o),
      (this._valid = !!o);
  }
  get valid() {
    return this._valid;
  }
  get rgb() {
    var e = clone$1(this._rgb);
    return e && (e.a = b2n(e.a)), e;
  }
  set rgb(e) {
    this._rgb = fromObject(e);
  }
  rgbString() {
    return this._valid ? rgbString(this._rgb) : void 0;
  }
  hexString() {
    return this._valid ? hexString(this._rgb) : void 0;
  }
  hslString() {
    return this._valid ? hslString(this._rgb) : void 0;
  }
  mix(e, s) {
    if (e) {
      const o = this.rgb,
        a = e.rgb;
      let c;
      const d = s === c ? 0.5 : s,
        h = 2 * d - 1,
        g = o.a - a.a,
        b = ((h * g === -1 ? h : (h + g) / (1 + h * g)) + 1) / 2;
      (c = 1 - b),
        (o.r = 255 & (b * o.r + c * a.r + 0.5)),
        (o.g = 255 & (b * o.g + c * a.g + 0.5)),
        (o.b = 255 & (b * o.b + c * a.b + 0.5)),
        (o.a = d * o.a + (1 - d) * a.a),
        (this.rgb = o);
    }
    return this;
  }
  interpolate(e, s) {
    return e && (this._rgb = interpolate$1(this._rgb, e._rgb, s)), this;
  }
  clone() {
    return new Color(this.rgb);
  }
  alpha(e) {
    return (this._rgb.a = n2b(e)), this;
  }
  clearer(e) {
    const s = this._rgb;
    return (s.a *= 1 - e), this;
  }
  greyscale() {
    const e = this._rgb,
      s = round(e.r * 0.3 + e.g * 0.59 + e.b * 0.11);
    return (e.r = e.g = e.b = s), this;
  }
  opaquer(e) {
    const s = this._rgb;
    return (s.a *= 1 + e), this;
  }
  negate() {
    const e = this._rgb;
    return (e.r = 255 - e.r), (e.g = 255 - e.g), (e.b = 255 - e.b), this;
  }
  lighten(e) {
    return modHSL(this._rgb, 2, e), this;
  }
  darken(e) {
    return modHSL(this._rgb, 2, -e), this;
  }
  saturate(e) {
    return modHSL(this._rgb, 1, e), this;
  }
  desaturate(e) {
    return modHSL(this._rgb, 1, -e), this;
  }
  rotate(e) {
    return rotate(this._rgb, e), this;
  }
}
/*!
 * Chart.js v4.4.7
 * https://www.chartjs.org
 * (c) 2024 Chart.js Contributors
 * Released under the MIT License
 */ function noop() {}
const uid = (() => {
  let i = 0;
  return () => i++;
})();
function isNullOrUndef(i) {
  return i == null;
}
function isArray(i) {
  if (Array.isArray && Array.isArray(i)) return !0;
  const e = Object.prototype.toString.call(i);
  return e.slice(0, 7) === "[object" && e.slice(-6) === "Array]";
}
function isObject(i) {
  return i !== null && Object.prototype.toString.call(i) === "[object Object]";
}
function isNumberFinite(i) {
  return (typeof i == "number" || i instanceof Number) && isFinite(+i);
}
function finiteOrDefault(i, e) {
  return isNumberFinite(i) ? i : e;
}
function valueOrDefault(i, e) {
  return typeof i > "u" ? e : i;
}
const toPercentage = (i, e) =>
    typeof i == "string" && i.endsWith("%") ? parseFloat(i) / 100 : +i / e,
  toDimension = (i, e) =>
    typeof i == "string" && i.endsWith("%") ? (parseFloat(i) / 100) * e : +i;
function callback(i, e, s) {
  if (i && typeof i.call == "function") return i.apply(s, e);
}
function each(i, e, s, o) {
  let a, c, d;
  if (isArray(i)) for (c = i.length, a = 0; a < c; a++) e.call(s, i[a], a);
  else if (isObject(i))
    for (d = Object.keys(i), c = d.length, a = 0; a < c; a++)
      e.call(s, i[d[a]], d[a]);
}
function _elementsEqual(i, e) {
  let s, o, a, c;
  if (!i || !e || i.length !== e.length) return !1;
  for (s = 0, o = i.length; s < o; ++s)
    if (
      ((a = i[s]),
      (c = e[s]),
      a.datasetIndex !== c.datasetIndex || a.index !== c.index)
    )
      return !1;
  return !0;
}
function clone(i) {
  if (isArray(i)) return i.map(clone);
  if (isObject(i)) {
    const e = Object.create(null),
      s = Object.keys(i),
      o = s.length;
    let a = 0;
    for (; a < o; ++a) e[s[a]] = clone(i[s[a]]);
    return e;
  }
  return i;
}
function isValidKey(i) {
  return ["__proto__", "prototype", "constructor"].indexOf(i) === -1;
}
function _merger(i, e, s, o) {
  if (!isValidKey(i)) return;
  const a = e[i],
    c = s[i];
  isObject(a) && isObject(c) ? merge(a, c, o) : (e[i] = clone(c));
}
function merge(i, e, s) {
  const o = isArray(e) ? e : [e],
    a = o.length;
  if (!isObject(i)) return i;
  s = s || {};
  const c = s.merger || _merger;
  let d;
  for (let h = 0; h < a; ++h) {
    if (((d = o[h]), !isObject(d))) continue;
    const g = Object.keys(d);
    for (let b = 0, j = g.length; b < j; ++b) c(g[b], i, d, s);
  }
  return i;
}
function mergeIf(i, e) {
  return merge(i, e, { merger: _mergerIf });
}
function _mergerIf(i, e, s) {
  if (!isValidKey(i)) return;
  const o = e[i],
    a = s[i];
  isObject(o) && isObject(a)
    ? mergeIf(o, a)
    : Object.prototype.hasOwnProperty.call(e, i) || (e[i] = clone(a));
}
const keyResolvers = { "": (i) => i, x: (i) => i.x, y: (i) => i.y };
function _splitKey(i) {
  const e = i.split("."),
    s = [];
  let o = "";
  for (const a of e)
    (o += a),
      o.endsWith("\\") ? (o = o.slice(0, -1) + ".") : (s.push(o), (o = ""));
  return s;
}
function _getKeyResolver(i) {
  const e = _splitKey(i);
  return (s) => {
    for (const o of e) {
      if (o === "") break;
      s = s && s[o];
    }
    return s;
  };
}
function resolveObjectKey(i, e) {
  return (keyResolvers[e] || (keyResolvers[e] = _getKeyResolver(e)))(i);
}
function _capitalize(i) {
  return i.charAt(0).toUpperCase() + i.slice(1);
}
const defined = (i) => typeof i < "u",
  isFunction = (i) => typeof i == "function",
  setsEqual = (i, e) => {
    if (i.size !== e.size) return !1;
    for (const s of i) if (!e.has(s)) return !1;
    return !0;
  };
function _isClickEvent(i) {
  return i.type === "mouseup" || i.type === "click" || i.type === "contextmenu";
}
const PI = Math.PI,
  TAU = 2 * PI,
  INFINITY = Number.POSITIVE_INFINITY,
  RAD_PER_DEG = PI / 180,
  HALF_PI = PI / 2,
  QUARTER_PI = PI / 4,
  TWO_THIRDS_PI = (PI * 2) / 3,
  sign = Math.sign;
function _factorize(i) {
  const e = [],
    s = Math.sqrt(i);
  let o;
  for (o = 1; o < s; o++) i % o === 0 && (e.push(o), e.push(i / o));
  return s === (s | 0) && e.push(s), e.sort((a, c) => a - c).pop(), e;
}
function isNumber(i) {
  return !isNaN(parseFloat(i)) && isFinite(i);
}
function toRadians(i) {
  return i * (PI / 180);
}
function toDegrees(i) {
  return i * (180 / PI);
}
function getAngleFromPoint(i, e) {
  const s = e.x - i.x,
    o = e.y - i.y,
    a = Math.sqrt(s * s + o * o);
  let c = Math.atan2(o, s);
  return c < -0.5 * PI && (c += TAU), { angle: c, distance: a };
}
function distanceBetweenPoints(i, e) {
  return Math.sqrt(Math.pow(e.x - i.x, 2) + Math.pow(e.y - i.y, 2));
}
function _normalizeAngle(i) {
  return ((i % TAU) + TAU) % TAU;
}
function _angleBetween(i, e, s, o) {
  const a = _normalizeAngle(i),
    c = _normalizeAngle(e),
    d = _normalizeAngle(s),
    h = _normalizeAngle(c - a),
    g = _normalizeAngle(d - a),
    b = _normalizeAngle(a - c),
    j = _normalizeAngle(a - d);
  return a === c || a === d || (o && c === d) || (h > g && b < j);
}
function _limitValue(i, e, s) {
  return Math.max(e, Math.min(s, i));
}
function _int16Range(i) {
  return _limitValue(i, -32768, 32767);
}
function _isBetween(i, e, s, o = 1e-6) {
  return i >= Math.min(e, s) - o && i <= Math.max(e, s) + o;
}
function _lookup(i, e, s) {
  s = s || ((d) => i[d] < e);
  let o = i.length - 1,
    a = 0,
    c;
  for (; o - a > 1; ) (c = (a + o) >> 1), s(c) ? (a = c) : (o = c);
  return { lo: a, hi: o };
}
const _lookupByKey = (i, e, s, o) =>
    _lookup(
      i,
      s,
      o
        ? (a) => {
            const c = i[a][e];
            return c < s || (c === s && i[a + 1][e] === s);
          }
        : (a) => i[a][e] < s
    ),
  _rlookupByKey = (i, e, s) => _lookup(i, s, (o) => i[o][e] >= s);
function _filterBetween(i, e, s) {
  let o = 0,
    a = i.length;
  for (; o < a && i[o] < e; ) o++;
  for (; a > o && i[a - 1] > s; ) a--;
  return o > 0 || a < i.length ? i.slice(o, a) : i;
}
const arrayEvents = ["push", "pop", "shift", "splice", "unshift"];
function listenArrayEvents(i, e) {
  if (i._chartjs) {
    i._chartjs.listeners.push(e);
    return;
  }
  Object.defineProperty(i, "_chartjs", {
    configurable: !0,
    enumerable: !1,
    value: { listeners: [e] },
  }),
    arrayEvents.forEach((s) => {
      const o = "_onData" + _capitalize(s),
        a = i[s];
      Object.defineProperty(i, s, {
        configurable: !0,
        enumerable: !1,
        value(...c) {
          const d = a.apply(this, c);
          return (
            i._chartjs.listeners.forEach((h) => {
              typeof h[o] == "function" && h[o](...c);
            }),
            d
          );
        },
      });
    });
}
function unlistenArrayEvents(i, e) {
  const s = i._chartjs;
  if (!s) return;
  const o = s.listeners,
    a = o.indexOf(e);
  a !== -1 && o.splice(a, 1),
    !(o.length > 0) &&
      (arrayEvents.forEach((c) => {
        delete i[c];
      }),
      delete i._chartjs);
}
function _arrayUnique(i) {
  const e = new Set(i);
  return e.size === i.length ? i : Array.from(e);
}
const requestAnimFrame = (function () {
  return typeof window > "u"
    ? function (i) {
        return i();
      }
    : window.requestAnimationFrame;
})();
function throttled(i, e) {
  let s = [],
    o = !1;
  return function (...a) {
    (s = a),
      o ||
        ((o = !0),
        requestAnimFrame.call(window, () => {
          (o = !1), i.apply(e, s);
        }));
  };
}
function debounce(i, e) {
  let s;
  return function (...o) {
    return (
      e ? (clearTimeout(s), (s = setTimeout(i, e, o))) : i.apply(this, o), e
    );
  };
}
const _toLeftRightCenter = (i) =>
    i === "start" ? "left" : i === "end" ? "right" : "center",
  _alignStartEnd = (i, e, s) =>
    i === "start" ? e : i === "end" ? s : (e + s) / 2,
  _textX = (i, e, s, o) =>
    i === (o ? "left" : "right") ? s : i === "center" ? (e + s) / 2 : e,
  atEdge = (i) => i === 0 || i === 1,
  elasticIn = (i, e, s) =>
    -(Math.pow(2, 10 * (i -= 1)) * Math.sin(((i - e) * TAU) / s)),
  elasticOut = (i, e, s) =>
    Math.pow(2, -10 * i) * Math.sin(((i - e) * TAU) / s) + 1,
  effects = {
    linear: (i) => i,
    easeInQuad: (i) => i * i,
    easeOutQuad: (i) => -i * (i - 2),
    easeInOutQuad: (i) =>
      (i /= 0.5) < 1 ? 0.5 * i * i : -0.5 * (--i * (i - 2) - 1),
    easeInCubic: (i) => i * i * i,
    easeOutCubic: (i) => (i -= 1) * i * i + 1,
    easeInOutCubic: (i) =>
      (i /= 0.5) < 1 ? 0.5 * i * i * i : 0.5 * ((i -= 2) * i * i + 2),
    easeInQuart: (i) => i * i * i * i,
    easeOutQuart: (i) => -((i -= 1) * i * i * i - 1),
    easeInOutQuart: (i) =>
      (i /= 0.5) < 1 ? 0.5 * i * i * i * i : -0.5 * ((i -= 2) * i * i * i - 2),
    easeInQuint: (i) => i * i * i * i * i,
    easeOutQuint: (i) => (i -= 1) * i * i * i * i + 1,
    easeInOutQuint: (i) =>
      (i /= 0.5) < 1
        ? 0.5 * i * i * i * i * i
        : 0.5 * ((i -= 2) * i * i * i * i + 2),
    easeInSine: (i) => -Math.cos(i * HALF_PI) + 1,
    easeOutSine: (i) => Math.sin(i * HALF_PI),
    easeInOutSine: (i) => -0.5 * (Math.cos(PI * i) - 1),
    easeInExpo: (i) => (i === 0 ? 0 : Math.pow(2, 10 * (i - 1))),
    easeOutExpo: (i) => (i === 1 ? 1 : -Math.pow(2, -10 * i) + 1),
    easeInOutExpo: (i) =>
      atEdge(i)
        ? i
        : i < 0.5
        ? 0.5 * Math.pow(2, 10 * (i * 2 - 1))
        : 0.5 * (-Math.pow(2, -10 * (i * 2 - 1)) + 2),
    easeInCirc: (i) => (i >= 1 ? i : -(Math.sqrt(1 - i * i) - 1)),
    easeOutCirc: (i) => Math.sqrt(1 - (i -= 1) * i),
    easeInOutCirc: (i) =>
      (i /= 0.5) < 1
        ? -0.5 * (Math.sqrt(1 - i * i) - 1)
        : 0.5 * (Math.sqrt(1 - (i -= 2) * i) + 1),
    easeInElastic: (i) => (atEdge(i) ? i : elasticIn(i, 0.075, 0.3)),
    easeOutElastic: (i) => (atEdge(i) ? i : elasticOut(i, 0.075, 0.3)),
    easeInOutElastic(i) {
      return atEdge(i)
        ? i
        : i < 0.5
        ? 0.5 * elasticIn(i * 2, 0.1125, 0.45)
        : 0.5 + 0.5 * elasticOut(i * 2 - 1, 0.1125, 0.45);
    },
    easeInBack(i) {
      return i * i * ((1.70158 + 1) * i - 1.70158);
    },
    easeOutBack(i) {
      return (i -= 1) * i * ((1.70158 + 1) * i + 1.70158) + 1;
    },
    easeInOutBack(i) {
      let e = 1.70158;
      return (i /= 0.5) < 1
        ? 0.5 * (i * i * (((e *= 1.525) + 1) * i - e))
        : 0.5 * ((i -= 2) * i * (((e *= 1.525) + 1) * i + e) + 2);
    },
    easeInBounce: (i) => 1 - effects.easeOutBounce(1 - i),
    easeOutBounce(i) {
      return i < 1 / 2.75
        ? 7.5625 * i * i
        : i < 2 / 2.75
        ? 7.5625 * (i -= 1.5 / 2.75) * i + 0.75
        : i < 2.5 / 2.75
        ? 7.5625 * (i -= 2.25 / 2.75) * i + 0.9375
        : 7.5625 * (i -= 2.625 / 2.75) * i + 0.984375;
    },
    easeInOutBounce: (i) =>
      i < 0.5
        ? effects.easeInBounce(i * 2) * 0.5
        : effects.easeOutBounce(i * 2 - 1) * 0.5 + 0.5,
  };
function isPatternOrGradient(i) {
  if (i && typeof i == "object") {
    const e = i.toString();
    return e === "[object CanvasPattern]" || e === "[object CanvasGradient]";
  }
  return !1;
}
function color(i) {
  return isPatternOrGradient(i) ? i : new Color(i);
}
function getHoverColor(i) {
  return isPatternOrGradient(i)
    ? i
    : new Color(i).saturate(0.5).darken(0.1).hexString();
}
const numbers = ["x", "y", "borderWidth", "radius", "tension"],
  colors = ["color", "borderColor", "backgroundColor"];
function applyAnimationsDefaults(i) {
  i.set("animation", {
    delay: void 0,
    duration: 1e3,
    easing: "easeOutQuart",
    fn: void 0,
    from: void 0,
    loop: void 0,
    to: void 0,
    type: void 0,
  }),
    i.describe("animation", {
      _fallback: !1,
      _indexable: !1,
      _scriptable: (e) =>
        e !== "onProgress" && e !== "onComplete" && e !== "fn",
    }),
    i.set("animations", {
      colors: { type: "color", properties: colors },
      numbers: { type: "number", properties: numbers },
    }),
    i.describe("animations", { _fallback: "animation" }),
    i.set("transitions", {
      active: { animation: { duration: 400 } },
      resize: { animation: { duration: 0 } },
      show: {
        animations: {
          colors: { from: "transparent" },
          visible: { type: "boolean", duration: 0 },
        },
      },
      hide: {
        animations: {
          colors: { to: "transparent" },
          visible: { type: "boolean", easing: "linear", fn: (e) => e | 0 },
        },
      },
    });
}
function applyLayoutsDefaults(i) {
  i.set("layout", {
    autoPadding: !0,
    padding: { top: 0, right: 0, bottom: 0, left: 0 },
  });
}
const intlCache = new Map();
function getNumberFormat(i, e) {
  e = e || {};
  const s = i + JSON.stringify(e);
  let o = intlCache.get(s);
  return o || ((o = new Intl.NumberFormat(i, e)), intlCache.set(s, o)), o;
}
function formatNumber(i, e, s) {
  return getNumberFormat(e, s).format(i);
}
const formatters = {
  values(i) {
    return isArray(i) ? i : "" + i;
  },
};
var Ticks = { formatters };
function applyScaleDefaults(i) {
  i.set("scale", {
    display: !0,
    offset: !1,
    reverse: !1,
    beginAtZero: !1,
    bounds: "ticks",
    clip: !0,
    grace: 0,
    grid: {
      display: !0,
      lineWidth: 1,
      drawOnChartArea: !0,
      drawTicks: !0,
      tickLength: 8,
      tickWidth: (e, s) => s.lineWidth,
      tickColor: (e, s) => s.color,
      offset: !1,
    },
    border: { display: !0, dash: [], dashOffset: 0, width: 1 },
    title: { display: !1, text: "", padding: { top: 4, bottom: 4 } },
    ticks: {
      minRotation: 0,
      maxRotation: 50,
      mirror: !1,
      textStrokeWidth: 0,
      textStrokeColor: "",
      padding: 3,
      display: !0,
      autoSkip: !0,
      autoSkipPadding: 3,
      labelOffset: 0,
      callback: Ticks.formatters.values,
      minor: {},
      major: {},
      align: "center",
      crossAlign: "near",
      showLabelBackdrop: !1,
      backdropColor: "rgba(255, 255, 255, 0.75)",
      backdropPadding: 2,
    },
  }),
    i.route("scale.ticks", "color", "", "color"),
    i.route("scale.grid", "color", "", "borderColor"),
    i.route("scale.border", "color", "", "borderColor"),
    i.route("scale.title", "color", "", "color"),
    i.describe("scale", {
      _fallback: !1,
      _scriptable: (e) =>
        !e.startsWith("before") &&
        !e.startsWith("after") &&
        e !== "callback" &&
        e !== "parser",
      _indexable: (e) =>
        e !== "borderDash" && e !== "tickBorderDash" && e !== "dash",
    }),
    i.describe("scales", { _fallback: "scale" }),
    i.describe("scale.ticks", {
      _scriptable: (e) => e !== "backdropPadding" && e !== "callback",
      _indexable: (e) => e !== "backdropPadding",
    });
}
const overrides = Object.create(null),
  descriptors = Object.create(null);
function getScope$1(i, e) {
  if (!e) return i;
  const s = e.split(".");
  for (let o = 0, a = s.length; o < a; ++o) {
    const c = s[o];
    i = i[c] || (i[c] = Object.create(null));
  }
  return i;
}
function set(i, e, s) {
  return typeof e == "string"
    ? merge(getScope$1(i, e), s)
    : merge(getScope$1(i, ""), e);
}
class Defaults {
  constructor(e, s) {
    (this.animation = void 0),
      (this.backgroundColor = "rgba(0,0,0,0.1)"),
      (this.borderColor = "rgba(0,0,0,0.1)"),
      (this.color = "#666"),
      (this.datasets = {}),
      (this.devicePixelRatio = (o) => o.chart.platform.getDevicePixelRatio()),
      (this.elements = {}),
      (this.events = [
        "mousemove",
        "mouseout",
        "click",
        "touchstart",
        "touchmove",
      ]),
      (this.font = {
        family: "'Helvetica Neue', 'Helvetica', 'Arial', sans-serif",
        size: 12,
        style: "normal",
        lineHeight: 1.2,
        weight: null,
      }),
      (this.hover = {}),
      (this.hoverBackgroundColor = (o, a) => getHoverColor(a.backgroundColor)),
      (this.hoverBorderColor = (o, a) => getHoverColor(a.borderColor)),
      (this.hoverColor = (o, a) => getHoverColor(a.color)),
      (this.indexAxis = "x"),
      (this.interaction = {
        mode: "nearest",
        intersect: !0,
        includeInvisible: !1,
      }),
      (this.maintainAspectRatio = !0),
      (this.onHover = null),
      (this.onClick = null),
      (this.parsing = !0),
      (this.plugins = {}),
      (this.responsive = !0),
      (this.scale = void 0),
      (this.scales = {}),
      (this.showLine = !0),
      (this.drawActiveElementsOnTop = !0),
      this.describe(e),
      this.apply(s);
  }
  set(e, s) {
    return set(this, e, s);
  }
  get(e) {
    return getScope$1(this, e);
  }
  describe(e, s) {
    return set(descriptors, e, s);
  }
  override(e, s) {
    return set(overrides, e, s);
  }
  route(e, s, o, a) {
    const c = getScope$1(this, e),
      d = getScope$1(this, o),
      h = "_" + s;
    Object.defineProperties(c, {
      [h]: { value: c[s], writable: !0 },
      [s]: {
        enumerable: !0,
        get() {
          const g = this[h],
            b = d[a];
          return isObject(g) ? Object.assign({}, b, g) : valueOrDefault(g, b);
        },
        set(g) {
          this[h] = g;
        },
      },
    });
  }
  apply(e) {
    e.forEach((s) => s(this));
  }
}
var defaults = new Defaults(
  {
    _scriptable: (i) => !i.startsWith("on"),
    _indexable: (i) => i !== "events",
    hover: { _fallback: "interaction" },
    interaction: { _scriptable: !1, _indexable: !1 },
  },
  [applyAnimationsDefaults, applyLayoutsDefaults, applyScaleDefaults]
);
function toFontString(i) {
  return !i || isNullOrUndef(i.size) || isNullOrUndef(i.family)
    ? null
    : (i.style ? i.style + " " : "") +
        (i.weight ? i.weight + " " : "") +
        i.size +
        "px " +
        i.family;
}
function _measureText(i, e, s, o, a) {
  let c = e[a];
  return (
    c || ((c = e[a] = i.measureText(a).width), s.push(a)), c > o && (o = c), o
  );
}
function _alignPixel(i, e, s) {
  const o = i.currentDevicePixelRatio,
    a = s !== 0 ? Math.max(s / 2, 0.5) : 0;
  return Math.round((e - a) * o) / o + a;
}
function clearCanvas(i, e) {
  (!e && !i) ||
    ((e = e || i.getContext("2d")),
    e.save(),
    e.resetTransform(),
    e.clearRect(0, 0, i.width, i.height),
    e.restore());
}
function drawPoint(i, e, s, o) {
  drawPointLegend(i, e, s, o, null);
}
function drawPointLegend(i, e, s, o, a) {
  let c, d, h, g, b, j, _, $;
  const _e = e.pointStyle,
    nt = e.rotation,
    it = e.radius;
  let st = (nt || 0) * RAD_PER_DEG;
  if (
    _e &&
    typeof _e == "object" &&
    ((c = _e.toString()),
    c === "[object HTMLImageElement]" || c === "[object HTMLCanvasElement]")
  ) {
    i.save(),
      i.translate(s, o),
      i.rotate(st),
      i.drawImage(_e, -_e.width / 2, -_e.height / 2, _e.width, _e.height),
      i.restore();
    return;
  }
  if (!(isNaN(it) || it <= 0)) {
    switch ((i.beginPath(), _e)) {
      default:
        a ? i.ellipse(s, o, a / 2, it, 0, 0, TAU) : i.arc(s, o, it, 0, TAU),
          i.closePath();
        break;
      case "triangle":
        (j = a ? a / 2 : it),
          i.moveTo(s + Math.sin(st) * j, o - Math.cos(st) * it),
          (st += TWO_THIRDS_PI),
          i.lineTo(s + Math.sin(st) * j, o - Math.cos(st) * it),
          (st += TWO_THIRDS_PI),
          i.lineTo(s + Math.sin(st) * j, o - Math.cos(st) * it),
          i.closePath();
        break;
      case "rectRounded":
        (b = it * 0.516),
          (g = it - b),
          (d = Math.cos(st + QUARTER_PI) * g),
          (_ = Math.cos(st + QUARTER_PI) * (a ? a / 2 - b : g)),
          (h = Math.sin(st + QUARTER_PI) * g),
          ($ = Math.sin(st + QUARTER_PI) * (a ? a / 2 - b : g)),
          i.arc(s - _, o - h, b, st - PI, st - HALF_PI),
          i.arc(s + $, o - d, b, st - HALF_PI, st),
          i.arc(s + _, o + h, b, st, st + HALF_PI),
          i.arc(s - $, o + d, b, st + HALF_PI, st + PI),
          i.closePath();
        break;
      case "rect":
        if (!nt) {
          (g = Math.SQRT1_2 * it),
            (j = a ? a / 2 : g),
            i.rect(s - j, o - g, 2 * j, 2 * g);
          break;
        }
        st += QUARTER_PI;
      case "rectRot":
        (_ = Math.cos(st) * (a ? a / 2 : it)),
          (d = Math.cos(st) * it),
          (h = Math.sin(st) * it),
          ($ = Math.sin(st) * (a ? a / 2 : it)),
          i.moveTo(s - _, o - h),
          i.lineTo(s + $, o - d),
          i.lineTo(s + _, o + h),
          i.lineTo(s - $, o + d),
          i.closePath();
        break;
      case "crossRot":
        st += QUARTER_PI;
      case "cross":
        (_ = Math.cos(st) * (a ? a / 2 : it)),
          (d = Math.cos(st) * it),
          (h = Math.sin(st) * it),
          ($ = Math.sin(st) * (a ? a / 2 : it)),
          i.moveTo(s - _, o - h),
          i.lineTo(s + _, o + h),
          i.moveTo(s + $, o - d),
          i.lineTo(s - $, o + d);
        break;
      case "star":
        (_ = Math.cos(st) * (a ? a / 2 : it)),
          (d = Math.cos(st) * it),
          (h = Math.sin(st) * it),
          ($ = Math.sin(st) * (a ? a / 2 : it)),
          i.moveTo(s - _, o - h),
          i.lineTo(s + _, o + h),
          i.moveTo(s + $, o - d),
          i.lineTo(s - $, o + d),
          (st += QUARTER_PI),
          (_ = Math.cos(st) * (a ? a / 2 : it)),
          (d = Math.cos(st) * it),
          (h = Math.sin(st) * it),
          ($ = Math.sin(st) * (a ? a / 2 : it)),
          i.moveTo(s - _, o - h),
          i.lineTo(s + _, o + h),
          i.moveTo(s + $, o - d),
          i.lineTo(s - $, o + d);
        break;
      case "line":
        (d = a ? a / 2 : Math.cos(st) * it),
          (h = Math.sin(st) * it),
          i.moveTo(s - d, o - h),
          i.lineTo(s + d, o + h);
        break;
      case "dash":
        i.moveTo(s, o),
          i.lineTo(s + Math.cos(st) * (a ? a / 2 : it), o + Math.sin(st) * it);
        break;
      case !1:
        i.closePath();
        break;
    }
    i.fill(), e.borderWidth > 0 && i.stroke();
  }
}
function _isPointInArea(i, e, s) {
  return (
    (s = s || 0.5),
    !e ||
      (i &&
        i.x > e.left - s &&
        i.x < e.right + s &&
        i.y > e.top - s &&
        i.y < e.bottom + s)
  );
}
function clipArea(i, e) {
  i.save(),
    i.beginPath(),
    i.rect(e.left, e.top, e.right - e.left, e.bottom - e.top),
    i.clip();
}
function unclipArea(i) {
  i.restore();
}
function setRenderOpts(i, e) {
  e.translation && i.translate(e.translation[0], e.translation[1]),
    isNullOrUndef(e.rotation) || i.rotate(e.rotation),
    e.color && (i.fillStyle = e.color),
    e.textAlign && (i.textAlign = e.textAlign),
    e.textBaseline && (i.textBaseline = e.textBaseline);
}
function decorateText(i, e, s, o, a) {
  if (a.strikethrough || a.underline) {
    const c = i.measureText(o),
      d = e - c.actualBoundingBoxLeft,
      h = e + c.actualBoundingBoxRight,
      g = s - c.actualBoundingBoxAscent,
      b = s + c.actualBoundingBoxDescent,
      j = a.strikethrough ? (g + b) / 2 : b;
    (i.strokeStyle = i.fillStyle),
      i.beginPath(),
      (i.lineWidth = a.decorationWidth || 2),
      i.moveTo(d, j),
      i.lineTo(h, j),
      i.stroke();
  }
}
function drawBackdrop(i, e) {
  const s = i.fillStyle;
  (i.fillStyle = e.color),
    i.fillRect(e.left, e.top, e.width, e.height),
    (i.fillStyle = s);
}
function renderText(i, e, s, o, a, c = {}) {
  const d = isArray(e) ? e : [e],
    h = c.strokeWidth > 0 && c.strokeColor !== "";
  let g, b;
  for (
    i.save(), i.font = a.string, setRenderOpts(i, c), g = 0;
    g < d.length;
    ++g
  )
    (b = d[g]),
      c.backdrop && drawBackdrop(i, c.backdrop),
      h &&
        (c.strokeColor && (i.strokeStyle = c.strokeColor),
        isNullOrUndef(c.strokeWidth) || (i.lineWidth = c.strokeWidth),
        i.strokeText(b, s, o, c.maxWidth)),
      i.fillText(b, s, o, c.maxWidth),
      decorateText(i, s, o, b, c),
      (o += Number(a.lineHeight));
  i.restore();
}
function addRoundedRectPath(i, e) {
  const { x: s, y: o, w: a, h: c, radius: d } = e;
  i.arc(s + d.topLeft, o + d.topLeft, d.topLeft, 1.5 * PI, PI, !0),
    i.lineTo(s, o + c - d.bottomLeft),
    i.arc(
      s + d.bottomLeft,
      o + c - d.bottomLeft,
      d.bottomLeft,
      PI,
      HALF_PI,
      !0
    ),
    i.lineTo(s + a - d.bottomRight, o + c),
    i.arc(
      s + a - d.bottomRight,
      o + c - d.bottomRight,
      d.bottomRight,
      HALF_PI,
      0,
      !0
    ),
    i.lineTo(s + a, o + d.topRight),
    i.arc(s + a - d.topRight, o + d.topRight, d.topRight, 0, -HALF_PI, !0),
    i.lineTo(s + d.topLeft, o);
}
const LINE_HEIGHT = /^(normal|(\d+(?:\.\d+)?)(px|em|%)?)$/,
  FONT_STYLE =
    /^(normal|italic|initial|inherit|unset|(oblique( -?[0-9]?[0-9]deg)?))$/;
function toLineHeight(i, e) {
  const s = ("" + i).match(LINE_HEIGHT);
  if (!s || s[1] === "normal") return e * 1.2;
  switch (((i = +s[2]), s[3])) {
    case "px":
      return i;
    case "%":
      i /= 100;
      break;
  }
  return e * i;
}
const numberOrZero = (i) => +i || 0;
function _readValueToProps(i, e) {
  const s = {},
    o = isObject(e),
    a = o ? Object.keys(e) : e,
    c = isObject(i)
      ? o
        ? (d) => valueOrDefault(i[d], i[e[d]])
        : (d) => i[d]
      : () => i;
  for (const d of a) s[d] = numberOrZero(c(d));
  return s;
}
function toTRBL(i) {
  return _readValueToProps(i, { top: "y", right: "x", bottom: "y", left: "x" });
}
function toTRBLCorners(i) {
  return _readValueToProps(i, [
    "topLeft",
    "topRight",
    "bottomLeft",
    "bottomRight",
  ]);
}
function toPadding(i) {
  const e = toTRBL(i);
  return (e.width = e.left + e.right), (e.height = e.top + e.bottom), e;
}
function toFont(i, e) {
  (i = i || {}), (e = e || defaults.font);
  let s = valueOrDefault(i.size, e.size);
  typeof s == "string" && (s = parseInt(s, 10));
  let o = valueOrDefault(i.style, e.style);
  o &&
    !("" + o).match(FONT_STYLE) &&
    (console.warn('Invalid font style specified: "' + o + '"'), (o = void 0));
  const a = {
    family: valueOrDefault(i.family, e.family),
    lineHeight: toLineHeight(valueOrDefault(i.lineHeight, e.lineHeight), s),
    size: s,
    style: o,
    weight: valueOrDefault(i.weight, e.weight),
    string: "",
  };
  return (a.string = toFontString(a)), a;
}
function resolve(i, e, s, o) {
  let a, c, d;
  for (a = 0, c = i.length; a < c; ++a)
    if (((d = i[a]), d !== void 0 && d !== void 0)) return d;
}
function _addGrace(i, e, s) {
  const { min: o, max: a } = i,
    c = toDimension(e, (a - o) / 2),
    d = (h, g) => (s && h === 0 ? 0 : h + g);
  return { min: d(o, -Math.abs(c)), max: d(a, c) };
}
function createContext(i, e) {
  return Object.assign(Object.create(i), e);
}
function _createResolver(i, e = [""], s, o, a = () => i[0]) {
  const c = s || i;
  typeof o > "u" && (o = _resolve("_fallback", i));
  const d = {
    [Symbol.toStringTag]: "Object",
    _cacheable: !0,
    _scopes: i,
    _rootScopes: c,
    _fallback: o,
    _getTarget: a,
    override: (h) => _createResolver([h, ...i], e, c, o),
  };
  return new Proxy(d, {
    deleteProperty(h, g) {
      return delete h[g], delete h._keys, delete i[0][g], !0;
    },
    get(h, g) {
      return _cached(h, g, () => _resolveWithPrefixes(g, e, i, h));
    },
    getOwnPropertyDescriptor(h, g) {
      return Reflect.getOwnPropertyDescriptor(h._scopes[0], g);
    },
    getPrototypeOf() {
      return Reflect.getPrototypeOf(i[0]);
    },
    has(h, g) {
      return getKeysFromAllScopes(h).includes(g);
    },
    ownKeys(h) {
      return getKeysFromAllScopes(h);
    },
    set(h, g, b) {
      const j = h._storage || (h._storage = a());
      return (h[g] = j[g] = b), delete h._keys, !0;
    },
  });
}
function _attachContext(i, e, s, o) {
  const a = {
    _cacheable: !1,
    _proxy: i,
    _context: e,
    _subProxy: s,
    _stack: new Set(),
    _descriptors: _descriptors(i, o),
    setContext: (c) => _attachContext(i, c, s, o),
    override: (c) => _attachContext(i.override(c), e, s, o),
  };
  return new Proxy(a, {
    deleteProperty(c, d) {
      return delete c[d], delete i[d], !0;
    },
    get(c, d, h) {
      return _cached(c, d, () => _resolveWithContext(c, d, h));
    },
    getOwnPropertyDescriptor(c, d) {
      return c._descriptors.allKeys
        ? Reflect.has(i, d)
          ? { enumerable: !0, configurable: !0 }
          : void 0
        : Reflect.getOwnPropertyDescriptor(i, d);
    },
    getPrototypeOf() {
      return Reflect.getPrototypeOf(i);
    },
    has(c, d) {
      return Reflect.has(i, d);
    },
    ownKeys() {
      return Reflect.ownKeys(i);
    },
    set(c, d, h) {
      return (i[d] = h), delete c[d], !0;
    },
  });
}
function _descriptors(i, e = { scriptable: !0, indexable: !0 }) {
  const {
    _scriptable: s = e.scriptable,
    _indexable: o = e.indexable,
    _allKeys: a = e.allKeys,
  } = i;
  return {
    allKeys: a,
    scriptable: s,
    indexable: o,
    isScriptable: isFunction(s) ? s : () => s,
    isIndexable: isFunction(o) ? o : () => o,
  };
}
const readKey = (i, e) => (i ? i + _capitalize(e) : e),
  needsSubResolver = (i, e) =>
    isObject(e) &&
    i !== "adapters" &&
    (Object.getPrototypeOf(e) === null || e.constructor === Object);
function _cached(i, e, s) {
  if (Object.prototype.hasOwnProperty.call(i, e) || e === "constructor")
    return i[e];
  const o = s();
  return (i[e] = o), o;
}
function _resolveWithContext(i, e, s) {
  const { _proxy: o, _context: a, _subProxy: c, _descriptors: d } = i;
  let h = o[e];
  return (
    isFunction(h) && d.isScriptable(e) && (h = _resolveScriptable(e, h, i, s)),
    isArray(h) && h.length && (h = _resolveArray(e, h, i, d.isIndexable)),
    needsSubResolver(e, h) && (h = _attachContext(h, a, c && c[e], d)),
    h
  );
}
function _resolveScriptable(i, e, s, o) {
  const { _proxy: a, _context: c, _subProxy: d, _stack: h } = s;
  if (h.has(i))
    throw new Error(
      "Recursion detected: " + Array.from(h).join("->") + "->" + i
    );
  h.add(i);
  let g = e(c, d || o);
  return (
    h.delete(i),
    needsSubResolver(i, g) && (g = createSubResolver(a._scopes, a, i, g)),
    g
  );
}
function _resolveArray(i, e, s, o) {
  const { _proxy: a, _context: c, _subProxy: d, _descriptors: h } = s;
  if (typeof c.index < "u" && o(i)) return e[c.index % e.length];
  if (isObject(e[0])) {
    const g = e,
      b = a._scopes.filter((j) => j !== g);
    e = [];
    for (const j of g) {
      const _ = createSubResolver(b, a, i, j);
      e.push(_attachContext(_, c, d && d[i], h));
    }
  }
  return e;
}
function resolveFallback(i, e, s) {
  return isFunction(i) ? i(e, s) : i;
}
const getScope = (i, e) =>
  i === !0 ? e : typeof i == "string" ? resolveObjectKey(e, i) : void 0;
function addScopes(i, e, s, o, a) {
  for (const c of e) {
    const d = getScope(s, c);
    if (d) {
      i.add(d);
      const h = resolveFallback(d._fallback, s, a);
      if (typeof h < "u" && h !== s && h !== o) return h;
    } else if (d === !1 && typeof o < "u" && s !== o) return null;
  }
  return !1;
}
function createSubResolver(i, e, s, o) {
  const a = e._rootScopes,
    c = resolveFallback(e._fallback, s, o),
    d = [...i, ...a],
    h = new Set();
  h.add(o);
  let g = addScopesFromKey(h, d, s, c || s, o);
  return g === null ||
    (typeof c < "u" &&
      c !== s &&
      ((g = addScopesFromKey(h, d, c, g, o)), g === null))
    ? !1
    : _createResolver(Array.from(h), [""], a, c, () => subGetTarget(e, s, o));
}
function addScopesFromKey(i, e, s, o, a) {
  for (; s; ) s = addScopes(i, e, s, o, a);
  return s;
}
function subGetTarget(i, e, s) {
  const o = i._getTarget();
  e in o || (o[e] = {});
  const a = o[e];
  return isArray(a) && isObject(s) ? s : a || {};
}
function _resolveWithPrefixes(i, e, s, o) {
  let a;
  for (const c of e)
    if (((a = _resolve(readKey(c, i), s)), typeof a < "u"))
      return needsSubResolver(i, a) ? createSubResolver(s, o, i, a) : a;
}
function _resolve(i, e) {
  for (const s of e) {
    if (!s) continue;
    const o = s[i];
    if (typeof o < "u") return o;
  }
}
function getKeysFromAllScopes(i) {
  let e = i._keys;
  return e || (e = i._keys = resolveKeysFromAllScopes(i._scopes)), e;
}
function resolveKeysFromAllScopes(i) {
  const e = new Set();
  for (const s of i)
    for (const o of Object.keys(s).filter((a) => !a.startsWith("_"))) e.add(o);
  return Array.from(e);
}
function _isDomSupported() {
  return typeof window < "u" && typeof document < "u";
}
function _getParentNode(i) {
  let e = i.parentNode;
  return e && e.toString() === "[object ShadowRoot]" && (e = e.host), e;
}
function parseMaxStyle(i, e, s) {
  let o;
  return (
    typeof i == "string"
      ? ((o = parseInt(i, 10)),
        i.indexOf("%") !== -1 && (o = (o / 100) * e.parentNode[s]))
      : (o = i),
    o
  );
}
const getComputedStyle$1 = (i) =>
  i.ownerDocument.defaultView.getComputedStyle(i, null);
function getStyle(i, e) {
  return getComputedStyle$1(i).getPropertyValue(e);
}
const positions = ["top", "right", "bottom", "left"];
function getPositionedStyle(i, e, s) {
  const o = {};
  s = s ? "-" + s : "";
  for (let a = 0; a < 4; a++) {
    const c = positions[a];
    o[c] = parseFloat(i[e + "-" + c + s]) || 0;
  }
  return (o.width = o.left + o.right), (o.height = o.top + o.bottom), o;
}
const useOffsetPos = (i, e, s) => (i > 0 || e > 0) && (!s || !s.shadowRoot);
function getCanvasPosition(i, e) {
  const s = i.touches,
    o = s && s.length ? s[0] : i,
    { offsetX: a, offsetY: c } = o;
  let d = !1,
    h,
    g;
  if (useOffsetPos(a, c, i.target)) (h = a), (g = c);
  else {
    const b = e.getBoundingClientRect();
    (h = o.clientX - b.left), (g = o.clientY - b.top), (d = !0);
  }
  return { x: h, y: g, box: d };
}
function getRelativePosition(i, e) {
  if ("native" in i) return i;
  const { canvas: s, currentDevicePixelRatio: o } = e,
    a = getComputedStyle$1(s),
    c = a.boxSizing === "border-box",
    d = getPositionedStyle(a, "padding"),
    h = getPositionedStyle(a, "border", "width"),
    { x: g, y: b, box: j } = getCanvasPosition(i, s),
    _ = d.left + (j && h.left),
    $ = d.top + (j && h.top);
  let { width: _e, height: nt } = e;
  return (
    c && ((_e -= d.width + h.width), (nt -= d.height + h.height)),
    {
      x: Math.round((((g - _) / _e) * s.width) / o),
      y: Math.round((((b - $) / nt) * s.height) / o),
    }
  );
}
function getContainerSize(i, e, s) {
  let o, a;
  if (e === void 0 || s === void 0) {
    const c = i && _getParentNode(i);
    if (!c) (e = i.clientWidth), (s = i.clientHeight);
    else {
      const d = c.getBoundingClientRect(),
        h = getComputedStyle$1(c),
        g = getPositionedStyle(h, "border", "width"),
        b = getPositionedStyle(h, "padding");
      (e = d.width - b.width - g.width),
        (s = d.height - b.height - g.height),
        (o = parseMaxStyle(h.maxWidth, c, "clientWidth")),
        (a = parseMaxStyle(h.maxHeight, c, "clientHeight"));
    }
  }
  return {
    width: e,
    height: s,
    maxWidth: o || INFINITY,
    maxHeight: a || INFINITY,
  };
}
const round1 = (i) => Math.round(i * 10) / 10;
function getMaximumSize(i, e, s, o) {
  const a = getComputedStyle$1(i),
    c = getPositionedStyle(a, "margin"),
    d = parseMaxStyle(a.maxWidth, i, "clientWidth") || INFINITY,
    h = parseMaxStyle(a.maxHeight, i, "clientHeight") || INFINITY,
    g = getContainerSize(i, e, s);
  let { width: b, height: j } = g;
  if (a.boxSizing === "content-box") {
    const $ = getPositionedStyle(a, "border", "width"),
      _e = getPositionedStyle(a, "padding");
    (b -= _e.width + $.width), (j -= _e.height + $.height);
  }
  return (
    (b = Math.max(0, b - c.width)),
    (j = Math.max(0, o ? b / o : j - c.height)),
    (b = round1(Math.min(b, d, g.maxWidth))),
    (j = round1(Math.min(j, h, g.maxHeight))),
    b && !j && (j = round1(b / 2)),
    (e !== void 0 || s !== void 0) &&
      o &&
      g.height &&
      j > g.height &&
      ((j = g.height), (b = round1(Math.floor(j * o)))),
    { width: b, height: j }
  );
}
function retinaScale(i, e, s) {
  const o = e || 1,
    a = Math.floor(i.height * o),
    c = Math.floor(i.width * o);
  (i.height = Math.floor(i.height)), (i.width = Math.floor(i.width));
  const d = i.canvas;
  return (
    d.style &&
      (s || (!d.style.height && !d.style.width)) &&
      ((d.style.height = `${i.height}px`), (d.style.width = `${i.width}px`)),
    i.currentDevicePixelRatio !== o || d.height !== a || d.width !== c
      ? ((i.currentDevicePixelRatio = o),
        (d.height = a),
        (d.width = c),
        i.ctx.setTransform(o, 0, 0, o, 0, 0),
        !0)
      : !1
  );
}
const supportsEventListenerOptions = (function () {
  let i = !1;
  try {
    const e = {
      get passive() {
        return (i = !0), !1;
      },
    };
    _isDomSupported() &&
      (window.addEventListener("test", null, e),
      window.removeEventListener("test", null, e));
  } catch {}
  return i;
})();
function readUsedSize(i, e) {
  const s = getStyle(i, e),
    o = s && s.match(/^(\d+)(\.\d+)?px$/);
  return o ? +o[1] : void 0;
}
const getRightToLeftAdapter = function (i, e) {
    return {
      x(s) {
        return i + i + e - s;
      },
      setWidth(s) {
        e = s;
      },
      textAlign(s) {
        return s === "center" ? s : s === "right" ? "left" : "right";
      },
      xPlus(s, o) {
        return s - o;
      },
      leftForLtr(s, o) {
        return s - o;
      },
    };
  },
  getLeftToRightAdapter = function () {
    return {
      x(i) {
        return i;
      },
      setWidth(i) {},
      textAlign(i) {
        return i;
      },
      xPlus(i, e) {
        return i + e;
      },
      leftForLtr(i, e) {
        return i;
      },
    };
  };
function getRtlAdapter(i, e, s) {
  return i ? getRightToLeftAdapter(e, s) : getLeftToRightAdapter();
}
function overrideTextDirection(i, e) {
  let s, o;
  (e === "ltr" || e === "rtl") &&
    ((s = i.canvas.style),
    (o = [s.getPropertyValue("direction"), s.getPropertyPriority("direction")]),
    s.setProperty("direction", e, "important"),
    (i.prevTextDirection = o));
}
function restoreTextDirection(i, e) {
  e !== void 0 &&
    (delete i.prevTextDirection,
    i.canvas.style.setProperty("direction", e[0], e[1]));
}
/*!
 * Chart.js v4.4.7
 * https://www.chartjs.org
 * (c) 2024 Chart.js Contributors
 * Released under the MIT License
 */ class Animator {
  constructor() {
    (this._request = null),
      (this._charts = new Map()),
      (this._running = !1),
      (this._lastDate = void 0);
  }
  _notify(e, s, o, a) {
    const c = s.listeners[a],
      d = s.duration;
    c.forEach((h) =>
      h({
        chart: e,
        initial: s.initial,
        numSteps: d,
        currentStep: Math.min(o - s.start, d),
      })
    );
  }
  _refresh() {
    this._request ||
      ((this._running = !0),
      (this._request = requestAnimFrame.call(window, () => {
        this._update(),
          (this._request = null),
          this._running && this._refresh();
      })));
  }
  _update(e = Date.now()) {
    let s = 0;
    this._charts.forEach((o, a) => {
      if (!o.running || !o.items.length) return;
      const c = o.items;
      let d = c.length - 1,
        h = !1,
        g;
      for (; d >= 0; --d)
        (g = c[d]),
          g._active
            ? (g._total > o.duration && (o.duration = g._total),
              g.tick(e),
              (h = !0))
            : ((c[d] = c[c.length - 1]), c.pop());
      h && (a.draw(), this._notify(a, o, e, "progress")),
        c.length ||
          ((o.running = !1),
          this._notify(a, o, e, "complete"),
          (o.initial = !1)),
        (s += c.length);
    }),
      (this._lastDate = e),
      s === 0 && (this._running = !1);
  }
  _getAnims(e) {
    const s = this._charts;
    let o = s.get(e);
    return (
      o ||
        ((o = {
          running: !1,
          initial: !0,
          items: [],
          listeners: { complete: [], progress: [] },
        }),
        s.set(e, o)),
      o
    );
  }
  listen(e, s, o) {
    this._getAnims(e).listeners[s].push(o);
  }
  add(e, s) {
    !s || !s.length || this._getAnims(e).items.push(...s);
  }
  has(e) {
    return this._getAnims(e).items.length > 0;
  }
  start(e) {
    const s = this._charts.get(e);
    s &&
      ((s.running = !0),
      (s.start = Date.now()),
      (s.duration = s.items.reduce((o, a) => Math.max(o, a._duration), 0)),
      this._refresh());
  }
  running(e) {
    if (!this._running) return !1;
    const s = this._charts.get(e);
    return !(!s || !s.running || !s.items.length);
  }
  stop(e) {
    const s = this._charts.get(e);
    if (!s || !s.items.length) return;
    const o = s.items;
    let a = o.length - 1;
    for (; a >= 0; --a) o[a].cancel();
    (s.items = []), this._notify(e, s, Date.now(), "complete");
  }
  remove(e) {
    return this._charts.delete(e);
  }
}
var animator = new Animator();
const transparent = "transparent",
  interpolators = {
    boolean(i, e, s) {
      return s > 0.5 ? e : i;
    },
    color(i, e, s) {
      const o = color(i || transparent),
        a = o.valid && color(e || transparent);
      return a && a.valid ? a.mix(o, s).hexString() : e;
    },
    number(i, e, s) {
      return i + (e - i) * s;
    },
  };
class Animation {
  constructor(e, s, o, a) {
    const c = s[o];
    a = resolve([e.to, a, c, e.from]);
    const d = resolve([e.from, c, a]);
    (this._active = !0),
      (this._fn = e.fn || interpolators[e.type || typeof d]),
      (this._easing = effects[e.easing] || effects.linear),
      (this._start = Math.floor(Date.now() + (e.delay || 0))),
      (this._duration = this._total = Math.floor(e.duration)),
      (this._loop = !!e.loop),
      (this._target = s),
      (this._prop = o),
      (this._from = d),
      (this._to = a),
      (this._promises = void 0);
  }
  active() {
    return this._active;
  }
  update(e, s, o) {
    if (this._active) {
      this._notify(!1);
      const a = this._target[this._prop],
        c = o - this._start,
        d = this._duration - c;
      (this._start = o),
        (this._duration = Math.floor(Math.max(d, e.duration))),
        (this._total += c),
        (this._loop = !!e.loop),
        (this._to = resolve([e.to, s, a, e.from])),
        (this._from = resolve([e.from, a, s]));
    }
  }
  cancel() {
    this._active &&
      (this.tick(Date.now()), (this._active = !1), this._notify(!1));
  }
  tick(e) {
    const s = e - this._start,
      o = this._duration,
      a = this._prop,
      c = this._from,
      d = this._loop,
      h = this._to;
    let g;
    if (((this._active = c !== h && (d || s < o)), !this._active)) {
      (this._target[a] = h), this._notify(!0);
      return;
    }
    if (s < 0) {
      this._target[a] = c;
      return;
    }
    (g = (s / o) % 2),
      (g = d && g > 1 ? 2 - g : g),
      (g = this._easing(Math.min(1, Math.max(0, g)))),
      (this._target[a] = this._fn(c, h, g));
  }
  wait() {
    const e = this._promises || (this._promises = []);
    return new Promise((s, o) => {
      e.push({ res: s, rej: o });
    });
  }
  _notify(e) {
    const s = e ? "res" : "rej",
      o = this._promises || [];
    for (let a = 0; a < o.length; a++) o[a][s]();
  }
}
class Animations {
  constructor(e, s) {
    (this._chart = e), (this._properties = new Map()), this.configure(s);
  }
  configure(e) {
    if (!isObject(e)) return;
    const s = Object.keys(defaults.animation),
      o = this._properties;
    Object.getOwnPropertyNames(e).forEach((a) => {
      const c = e[a];
      if (!isObject(c)) return;
      const d = {};
      for (const h of s) d[h] = c[h];
      ((isArray(c.properties) && c.properties) || [a]).forEach((h) => {
        (h === a || !o.has(h)) && o.set(h, d);
      });
    });
  }
  _animateOptions(e, s) {
    const o = s.options,
      a = resolveTargetOptions(e, o);
    if (!a) return [];
    const c = this._createAnimations(a, o);
    return (
      o.$shared &&
        awaitAll(e.options.$animations, o).then(
          () => {
            e.options = o;
          },
          () => {}
        ),
      c
    );
  }
  _createAnimations(e, s) {
    const o = this._properties,
      a = [],
      c = e.$animations || (e.$animations = {}),
      d = Object.keys(s),
      h = Date.now();
    let g;
    for (g = d.length - 1; g >= 0; --g) {
      const b = d[g];
      if (b.charAt(0) === "$") continue;
      if (b === "options") {
        a.push(...this._animateOptions(e, s));
        continue;
      }
      const j = s[b];
      let _ = c[b];
      const $ = o.get(b);
      if (_)
        if ($ && _.active()) {
          _.update($, j, h);
          continue;
        } else _.cancel();
      if (!$ || !$.duration) {
        e[b] = j;
        continue;
      }
      (c[b] = _ = new Animation($, e, b, j)), a.push(_);
    }
    return a;
  }
  update(e, s) {
    if (this._properties.size === 0) {
      Object.assign(e, s);
      return;
    }
    const o = this._createAnimations(e, s);
    if (o.length) return animator.add(this._chart, o), !0;
  }
}
function awaitAll(i, e) {
  const s = [],
    o = Object.keys(e);
  for (let a = 0; a < o.length; a++) {
    const c = i[o[a]];
    c && c.active() && s.push(c.wait());
  }
  return Promise.all(s);
}
function resolveTargetOptions(i, e) {
  if (!e) return;
  let s = i.options;
  if (!s) {
    i.options = e;
    return;
  }
  return (
    s.$shared &&
      (i.options = s = Object.assign({}, s, { $shared: !1, $animations: {} })),
    s
  );
}
function scaleClip(i, e) {
  const s = (i && i.options) || {},
    o = s.reverse,
    a = s.min === void 0 ? e : 0,
    c = s.max === void 0 ? e : 0;
  return { start: o ? c : a, end: o ? a : c };
}
function defaultClip(i, e, s) {
  if (s === !1) return !1;
  const o = scaleClip(i, s),
    a = scaleClip(e, s);
  return { top: a.end, right: o.end, bottom: a.start, left: o.start };
}
function toClip(i) {
  let e, s, o, a;
  return (
    isObject(i)
      ? ((e = i.top), (s = i.right), (o = i.bottom), (a = i.left))
      : (e = s = o = a = i),
    { top: e, right: s, bottom: o, left: a, disabled: i === !1 }
  );
}
function getSortedDatasetIndices(i, e) {
  const s = [],
    o = i._getSortedDatasetMetas(e);
  let a, c;
  for (a = 0, c = o.length; a < c; ++a) s.push(o[a].index);
  return s;
}
function applyStack(i, e, s, o = {}) {
  const a = i.keys,
    c = o.mode === "single";
  let d, h, g, b;
  if (e === null) return;
  let j = !1;
  for (d = 0, h = a.length; d < h; ++d) {
    if (((g = +a[d]), g === s)) {
      if (((j = !0), o.all)) continue;
      break;
    }
    (b = i.values[g]),
      isNumberFinite(b) && (c || e === 0 || sign(e) === sign(b)) && (e += b);
  }
  return !j && !o.all ? 0 : e;
}
function convertObjectDataToArray(i, e) {
  const { iScale: s, vScale: o } = e,
    a = s.axis === "x" ? "x" : "y",
    c = o.axis === "x" ? "x" : "y",
    d = Object.keys(i),
    h = new Array(d.length);
  let g, b, j;
  for (g = 0, b = d.length; g < b; ++g)
    (j = d[g]), (h[g] = { [a]: j, [c]: i[j] });
  return h;
}
function isStacked(i, e) {
  const s = i && i.options.stacked;
  return s || (s === void 0 && e.stack !== void 0);
}
function getStackKey(i, e, s) {
  return `${i.id}.${e.id}.${s.stack || s.type}`;
}
function getUserBounds(i) {
  const { min: e, max: s, minDefined: o, maxDefined: a } = i.getUserBounds();
  return {
    min: o ? e : Number.NEGATIVE_INFINITY,
    max: a ? s : Number.POSITIVE_INFINITY,
  };
}
function getOrCreateStack(i, e, s) {
  const o = i[e] || (i[e] = {});
  return o[s] || (o[s] = {});
}
function getLastIndexInStack(i, e, s, o) {
  for (const a of e.getMatchingVisibleMetas(o).reverse()) {
    const c = i[a.index];
    if ((s && c > 0) || (!s && c < 0)) return a.index;
  }
  return null;
}
function updateStacks(i, e) {
  const { chart: s, _cachedMeta: o } = i,
    a = s._stacks || (s._stacks = {}),
    { iScale: c, vScale: d, index: h } = o,
    g = c.axis,
    b = d.axis,
    j = getStackKey(c, d, o),
    _ = e.length;
  let $;
  for (let _e = 0; _e < _; ++_e) {
    const nt = e[_e],
      { [g]: it, [b]: st } = nt,
      et = nt._stacks || (nt._stacks = {});
    ($ = et[b] = getOrCreateStack(a, j, it)),
      ($[h] = st),
      ($._top = getLastIndexInStack($, d, !0, o.type)),
      ($._bottom = getLastIndexInStack($, d, !1, o.type));
    const tt = $._visualValues || ($._visualValues = {});
    tt[h] = st;
  }
}
function getFirstScaleId(i, e) {
  const s = i.scales;
  return Object.keys(s)
    .filter((o) => s[o].axis === e)
    .shift();
}
function createDatasetContext(i, e) {
  return createContext(i, {
    active: !1,
    dataset: void 0,
    datasetIndex: e,
    index: e,
    mode: "default",
    type: "dataset",
  });
}
function createDataContext(i, e, s) {
  return createContext(i, {
    active: !1,
    dataIndex: e,
    parsed: void 0,
    raw: void 0,
    element: s,
    index: e,
    mode: "default",
    type: "data",
  });
}
function clearStacks(i, e) {
  const s = i.controller.index,
    o = i.vScale && i.vScale.axis;
  if (o) {
    e = e || i._parsed;
    for (const a of e) {
      const c = a._stacks;
      if (!c || c[o] === void 0 || c[o][s] === void 0) return;
      delete c[o][s],
        c[o]._visualValues !== void 0 &&
          c[o]._visualValues[s] !== void 0 &&
          delete c[o]._visualValues[s];
    }
  }
}
const isDirectUpdateMode = (i) => i === "reset" || i === "none",
  cloneIfNotShared = (i, e) => (e ? i : Object.assign({}, i)),
  createStack = (i, e, s) =>
    i &&
    !e.hidden &&
    e._stacked && { keys: getSortedDatasetIndices(s, !0), values: null };
class DatasetController {
  constructor(e, s) {
    (this.chart = e),
      (this._ctx = e.ctx),
      (this.index = s),
      (this._cachedDataOpts = {}),
      (this._cachedMeta = this.getMeta()),
      (this._type = this._cachedMeta.type),
      (this.options = void 0),
      (this._parsing = !1),
      (this._data = void 0),
      (this._objectData = void 0),
      (this._sharedOptions = void 0),
      (this._drawStart = void 0),
      (this._drawCount = void 0),
      (this.enableOptionSharing = !1),
      (this.supportsDecimation = !1),
      (this.$context = void 0),
      (this._syncList = []),
      (this.datasetElementType = new.target.datasetElementType),
      (this.dataElementType = new.target.dataElementType),
      this.initialize();
  }
  initialize() {
    const e = this._cachedMeta;
    this.configure(),
      this.linkScales(),
      (e._stacked = isStacked(e.vScale, e)),
      this.addElements(),
      this.options.fill &&
        !this.chart.isPluginEnabled("filler") &&
        console.warn(
          "Tried to use the 'fill' option without the 'Filler' plugin enabled. Please import and register the 'Filler' plugin and make sure it is not disabled in the options"
        );
  }
  updateIndex(e) {
    this.index !== e && clearStacks(this._cachedMeta), (this.index = e);
  }
  linkScales() {
    const e = this.chart,
      s = this._cachedMeta,
      o = this.getDataset(),
      a = (_, $, _e, nt) => (_ === "x" ? $ : _ === "r" ? nt : _e),
      c = (s.xAxisID = valueOrDefault(o.xAxisID, getFirstScaleId(e, "x"))),
      d = (s.yAxisID = valueOrDefault(o.yAxisID, getFirstScaleId(e, "y"))),
      h = (s.rAxisID = valueOrDefault(o.rAxisID, getFirstScaleId(e, "r"))),
      g = s.indexAxis,
      b = (s.iAxisID = a(g, c, d, h)),
      j = (s.vAxisID = a(g, d, c, h));
    (s.xScale = this.getScaleForId(c)),
      (s.yScale = this.getScaleForId(d)),
      (s.rScale = this.getScaleForId(h)),
      (s.iScale = this.getScaleForId(b)),
      (s.vScale = this.getScaleForId(j));
  }
  getDataset() {
    return this.chart.data.datasets[this.index];
  }
  getMeta() {
    return this.chart.getDatasetMeta(this.index);
  }
  getScaleForId(e) {
    return this.chart.scales[e];
  }
  _getOtherScale(e) {
    const s = this._cachedMeta;
    return e === s.iScale ? s.vScale : s.iScale;
  }
  reset() {
    this._update("reset");
  }
  _destroy() {
    const e = this._cachedMeta;
    this._data && unlistenArrayEvents(this._data, this),
      e._stacked && clearStacks(e);
  }
  _dataCheck() {
    const e = this.getDataset(),
      s = e.data || (e.data = []),
      o = this._data;
    if (isObject(s)) {
      const a = this._cachedMeta;
      this._data = convertObjectDataToArray(s, a);
    } else if (o !== s) {
      if (o) {
        unlistenArrayEvents(o, this);
        const a = this._cachedMeta;
        clearStacks(a), (a._parsed = []);
      }
      s && Object.isExtensible(s) && listenArrayEvents(s, this),
        (this._syncList = []),
        (this._data = s);
    }
  }
  addElements() {
    const e = this._cachedMeta;
    this._dataCheck(),
      this.datasetElementType && (e.dataset = new this.datasetElementType());
  }
  buildOrUpdateElements(e) {
    const s = this._cachedMeta,
      o = this.getDataset();
    let a = !1;
    this._dataCheck();
    const c = s._stacked;
    (s._stacked = isStacked(s.vScale, s)),
      s.stack !== o.stack && ((a = !0), clearStacks(s), (s.stack = o.stack)),
      this._resyncElements(e),
      (a || c !== s._stacked) &&
        (updateStacks(this, s._parsed), (s._stacked = isStacked(s.vScale, s)));
  }
  configure() {
    const e = this.chart.config,
      s = e.datasetScopeKeys(this._type),
      o = e.getOptionScopes(this.getDataset(), s, !0);
    (this.options = e.createResolver(o, this.getContext())),
      (this._parsing = this.options.parsing),
      (this._cachedDataOpts = {});
  }
  parse(e, s) {
    const { _cachedMeta: o, _data: a } = this,
      { iScale: c, _stacked: d } = o,
      h = c.axis;
    let g = e === 0 && s === a.length ? !0 : o._sorted,
      b = e > 0 && o._parsed[e - 1],
      j,
      _,
      $;
    if (this._parsing === !1) (o._parsed = a), (o._sorted = !0), ($ = a);
    else {
      isArray(a[e])
        ? ($ = this.parseArrayData(o, a, e, s))
        : isObject(a[e])
        ? ($ = this.parseObjectData(o, a, e, s))
        : ($ = this.parsePrimitiveData(o, a, e, s));
      const _e = () => _[h] === null || (b && _[h] < b[h]);
      for (j = 0; j < s; ++j)
        (o._parsed[j + e] = _ = $[j]), g && (_e() && (g = !1), (b = _));
      o._sorted = g;
    }
    d && updateStacks(this, $);
  }
  parsePrimitiveData(e, s, o, a) {
    const { iScale: c, vScale: d } = e,
      h = c.axis,
      g = d.axis,
      b = c.getLabels(),
      j = c === d,
      _ = new Array(a);
    let $, _e, nt;
    for ($ = 0, _e = a; $ < _e; ++$)
      (nt = $ + o),
        (_[$] = { [h]: j || c.parse(b[nt], nt), [g]: d.parse(s[nt], nt) });
    return _;
  }
  parseArrayData(e, s, o, a) {
    const { xScale: c, yScale: d } = e,
      h = new Array(a);
    let g, b, j, _;
    for (g = 0, b = a; g < b; ++g)
      (j = g + o),
        (_ = s[j]),
        (h[g] = { x: c.parse(_[0], j), y: d.parse(_[1], j) });
    return h;
  }
  parseObjectData(e, s, o, a) {
    const { xScale: c, yScale: d } = e,
      { xAxisKey: h = "x", yAxisKey: g = "y" } = this._parsing,
      b = new Array(a);
    let j, _, $, _e;
    for (j = 0, _ = a; j < _; ++j)
      ($ = j + o),
        (_e = s[$]),
        (b[j] = {
          x: c.parse(resolveObjectKey(_e, h), $),
          y: d.parse(resolveObjectKey(_e, g), $),
        });
    return b;
  }
  getParsed(e) {
    return this._cachedMeta._parsed[e];
  }
  getDataElement(e) {
    return this._cachedMeta.data[e];
  }
  applyStack(e, s, o) {
    const a = this.chart,
      c = this._cachedMeta,
      d = s[e.axis],
      h = {
        keys: getSortedDatasetIndices(a, !0),
        values: s._stacks[e.axis]._visualValues,
      };
    return applyStack(h, d, c.index, { mode: o });
  }
  updateRangeFromParsed(e, s, o, a) {
    const c = o[s.axis];
    let d = c === null ? NaN : c;
    const h = a && o._stacks[s.axis];
    a && h && ((a.values = h), (d = applyStack(a, c, this._cachedMeta.index))),
      (e.min = Math.min(e.min, d)),
      (e.max = Math.max(e.max, d));
  }
  getMinMax(e, s) {
    const o = this._cachedMeta,
      a = o._parsed,
      c = o._sorted && e === o.iScale,
      d = a.length,
      h = this._getOtherScale(e),
      g = createStack(s, o, this.chart),
      b = { min: Number.POSITIVE_INFINITY, max: Number.NEGATIVE_INFINITY },
      { min: j, max: _ } = getUserBounds(h);
    let $, _e;
    function nt() {
      _e = a[$];
      const it = _e[h.axis];
      return !isNumberFinite(_e[e.axis]) || j > it || _ < it;
    }
    for (
      $ = 0;
      $ < d && !(!nt() && (this.updateRangeFromParsed(b, e, _e, g), c));
      ++$
    );
    if (c) {
      for ($ = d - 1; $ >= 0; --$)
        if (!nt()) {
          this.updateRangeFromParsed(b, e, _e, g);
          break;
        }
    }
    return b;
  }
  getAllParsedValues(e) {
    const s = this._cachedMeta._parsed,
      o = [];
    let a, c, d;
    for (a = 0, c = s.length; a < c; ++a)
      (d = s[a][e.axis]), isNumberFinite(d) && o.push(d);
    return o;
  }
  getMaxOverflow() {
    return !1;
  }
  getLabelAndValue(e) {
    const s = this._cachedMeta,
      o = s.iScale,
      a = s.vScale,
      c = this.getParsed(e);
    return {
      label: o ? "" + o.getLabelForValue(c[o.axis]) : "",
      value: a ? "" + a.getLabelForValue(c[a.axis]) : "",
    };
  }
  _update(e) {
    const s = this._cachedMeta;
    this.update(e || "default"),
      (s._clip = toClip(
        valueOrDefault(
          this.options.clip,
          defaultClip(s.xScale, s.yScale, this.getMaxOverflow())
        )
      ));
  }
  update(e) {}
  draw() {
    const e = this._ctx,
      s = this.chart,
      o = this._cachedMeta,
      a = o.data || [],
      c = s.chartArea,
      d = [],
      h = this._drawStart || 0,
      g = this._drawCount || a.length - h,
      b = this.options.drawActiveElementsOnTop;
    let j;
    for (o.dataset && o.dataset.draw(e, c, h, g), j = h; j < h + g; ++j) {
      const _ = a[j];
      _.hidden || (_.active && b ? d.push(_) : _.draw(e, c));
    }
    for (j = 0; j < d.length; ++j) d[j].draw(e, c);
  }
  getStyle(e, s) {
    const o = s ? "active" : "default";
    return e === void 0 && this._cachedMeta.dataset
      ? this.resolveDatasetElementOptions(o)
      : this.resolveDataElementOptions(e || 0, o);
  }
  getContext(e, s, o) {
    const a = this.getDataset();
    let c;
    if (e >= 0 && e < this._cachedMeta.data.length) {
      const d = this._cachedMeta.data[e];
      (c =
        d.$context ||
        (d.$context = createDataContext(this.getContext(), e, d))),
        (c.parsed = this.getParsed(e)),
        (c.raw = a.data[e]),
        (c.index = c.dataIndex = e);
    } else
      (c =
        this.$context ||
        (this.$context = createDatasetContext(
          this.chart.getContext(),
          this.index
        ))),
        (c.dataset = a),
        (c.index = c.datasetIndex = this.index);
    return (c.active = !!s), (c.mode = o), c;
  }
  resolveDatasetElementOptions(e) {
    return this._resolveElementOptions(this.datasetElementType.id, e);
  }
  resolveDataElementOptions(e, s) {
    return this._resolveElementOptions(this.dataElementType.id, s, e);
  }
  _resolveElementOptions(e, s = "default", o) {
    const a = s === "active",
      c = this._cachedDataOpts,
      d = e + "-" + s,
      h = c[d],
      g = this.enableOptionSharing && defined(o);
    if (h) return cloneIfNotShared(h, g);
    const b = this.chart.config,
      j = b.datasetElementScopeKeys(this._type, e),
      _ = a ? [`${e}Hover`, "hover", e, ""] : [e, ""],
      $ = b.getOptionScopes(this.getDataset(), j),
      _e = Object.keys(defaults.elements[e]),
      nt = () => this.getContext(o, a, s),
      it = b.resolveNamedOptions($, _e, nt, _);
    return (
      it.$shared &&
        ((it.$shared = g), (c[d] = Object.freeze(cloneIfNotShared(it, g)))),
      it
    );
  }
  _resolveAnimations(e, s, o) {
    const a = this.chart,
      c = this._cachedDataOpts,
      d = `animation-${s}`,
      h = c[d];
    if (h) return h;
    let g;
    if (a.options.animation !== !1) {
      const j = this.chart.config,
        _ = j.datasetAnimationScopeKeys(this._type, s),
        $ = j.getOptionScopes(this.getDataset(), _);
      g = j.createResolver($, this.getContext(e, o, s));
    }
    const b = new Animations(a, g && g.animations);
    return g && g._cacheable && (c[d] = Object.freeze(b)), b;
  }
  getSharedOptions(e) {
    if (e.$shared)
      return (
        this._sharedOptions || (this._sharedOptions = Object.assign({}, e))
      );
  }
  includeOptions(e, s) {
    return !s || isDirectUpdateMode(e) || this.chart._animationsDisabled;
  }
  _getSharedOptions(e, s) {
    const o = this.resolveDataElementOptions(e, s),
      a = this._sharedOptions,
      c = this.getSharedOptions(o),
      d = this.includeOptions(s, c) || c !== a;
    return (
      this.updateSharedOptions(c, s, o), { sharedOptions: c, includeOptions: d }
    );
  }
  updateElement(e, s, o, a) {
    isDirectUpdateMode(a)
      ? Object.assign(e, o)
      : this._resolveAnimations(s, a).update(e, o);
  }
  updateSharedOptions(e, s, o) {
    e &&
      !isDirectUpdateMode(s) &&
      this._resolveAnimations(void 0, s).update(e, o);
  }
  _setStyle(e, s, o, a) {
    e.active = a;
    const c = this.getStyle(s, a);
    this._resolveAnimations(s, o, a).update(e, {
      options: (!a && this.getSharedOptions(c)) || c,
    });
  }
  removeHoverStyle(e, s, o) {
    this._setStyle(e, o, "active", !1);
  }
  setHoverStyle(e, s, o) {
    this._setStyle(e, o, "active", !0);
  }
  _removeDatasetHoverStyle() {
    const e = this._cachedMeta.dataset;
    e && this._setStyle(e, void 0, "active", !1);
  }
  _setDatasetHoverStyle() {
    const e = this._cachedMeta.dataset;
    e && this._setStyle(e, void 0, "active", !0);
  }
  _resyncElements(e) {
    const s = this._data,
      o = this._cachedMeta.data;
    for (const [h, g, b] of this._syncList) this[h](g, b);
    this._syncList = [];
    const a = o.length,
      c = s.length,
      d = Math.min(c, a);
    d && this.parse(0, d),
      c > a
        ? this._insertElements(a, c - a, e)
        : c < a && this._removeElements(c, a - c);
  }
  _insertElements(e, s, o = !0) {
    const a = this._cachedMeta,
      c = a.data,
      d = e + s;
    let h;
    const g = (b) => {
      for (b.length += s, h = b.length - 1; h >= d; h--) b[h] = b[h - s];
    };
    for (g(c), h = e; h < d; ++h) c[h] = new this.dataElementType();
    this._parsing && g(a._parsed),
      this.parse(e, s),
      o && this.updateElements(c, e, s, "reset");
  }
  updateElements(e, s, o, a) {}
  _removeElements(e, s) {
    const o = this._cachedMeta;
    if (this._parsing) {
      const a = o._parsed.splice(e, s);
      o._stacked && clearStacks(o, a);
    }
    o.data.splice(e, s);
  }
  _sync(e) {
    if (this._parsing) this._syncList.push(e);
    else {
      const [s, o, a] = e;
      this[s](o, a);
    }
    this.chart._dataChanges.push([this.index, ...e]);
  }
  _onDataPush() {
    const e = arguments.length;
    this._sync(["_insertElements", this.getDataset().data.length - e, e]);
  }
  _onDataPop() {
    this._sync(["_removeElements", this._cachedMeta.data.length - 1, 1]);
  }
  _onDataShift() {
    this._sync(["_removeElements", 0, 1]);
  }
  _onDataSplice(e, s) {
    s && this._sync(["_removeElements", e, s]);
    const o = arguments.length - 2;
    o && this._sync(["_insertElements", e, o]);
  }
  _onDataUnshift() {
    this._sync(["_insertElements", 0, arguments.length]);
  }
}
St(DatasetController, "defaults", {}),
  St(DatasetController, "datasetElementType", null),
  St(DatasetController, "dataElementType", null);
function getRatioAndOffset(i, e, s) {
  let o = 1,
    a = 1,
    c = 0,
    d = 0;
  if (e < TAU) {
    const h = i,
      g = h + e,
      b = Math.cos(h),
      j = Math.sin(h),
      _ = Math.cos(g),
      $ = Math.sin(g),
      _e = (rt, ot, at) =>
        _angleBetween(rt, h, g, !0) ? 1 : Math.max(ot, ot * s, at, at * s),
      nt = (rt, ot, at) =>
        _angleBetween(rt, h, g, !0) ? -1 : Math.min(ot, ot * s, at, at * s),
      it = _e(0, b, _),
      st = _e(HALF_PI, j, $),
      et = nt(PI, b, _),
      tt = nt(PI + HALF_PI, j, $);
    (o = (it - et) / 2),
      (a = (st - tt) / 2),
      (c = -(it + et) / 2),
      (d = -(st + tt) / 2);
  }
  return { ratioX: o, ratioY: a, offsetX: c, offsetY: d };
}
class DoughnutController extends DatasetController {
  constructor(e, s) {
    super(e, s),
      (this.enableOptionSharing = !0),
      (this.innerRadius = void 0),
      (this.outerRadius = void 0),
      (this.offsetX = void 0),
      (this.offsetY = void 0);
  }
  linkScales() {}
  parse(e, s) {
    const o = this.getDataset().data,
      a = this._cachedMeta;
    if (this._parsing === !1) a._parsed = o;
    else {
      let c = (g) => +o[g];
      if (isObject(o[e])) {
        const { key: g = "value" } = this._parsing;
        c = (b) => +resolveObjectKey(o[b], g);
      }
      let d, h;
      for (d = e, h = e + s; d < h; ++d) a._parsed[d] = c(d);
    }
  }
  _getRotation() {
    return toRadians(this.options.rotation - 90);
  }
  _getCircumference() {
    return toRadians(this.options.circumference);
  }
  _getRotationExtents() {
    let e = TAU,
      s = -TAU;
    for (let o = 0; o < this.chart.data.datasets.length; ++o)
      if (
        this.chart.isDatasetVisible(o) &&
        this.chart.getDatasetMeta(o).type === this._type
      ) {
        const a = this.chart.getDatasetMeta(o).controller,
          c = a._getRotation(),
          d = a._getCircumference();
        (e = Math.min(e, c)), (s = Math.max(s, c + d));
      }
    return { rotation: e, circumference: s - e };
  }
  update(e) {
    const s = this.chart,
      { chartArea: o } = s,
      a = this._cachedMeta,
      c = a.data,
      d =
        this.getMaxBorderWidth() + this.getMaxOffset(c) + this.options.spacing,
      h = Math.max((Math.min(o.width, o.height) - d) / 2, 0),
      g = Math.min(toPercentage(this.options.cutout, h), 1),
      b = this._getRingWeight(this.index),
      { circumference: j, rotation: _ } = this._getRotationExtents(),
      {
        ratioX: $,
        ratioY: _e,
        offsetX: nt,
        offsetY: it,
      } = getRatioAndOffset(_, j, g),
      st = (o.width - d) / $,
      et = (o.height - d) / _e,
      tt = Math.max(Math.min(st, et) / 2, 0),
      rt = toDimension(this.options.radius, tt),
      ot = Math.max(rt * g, 0),
      at = (rt - ot) / this._getVisibleDatasetWeightTotal();
    (this.offsetX = nt * rt),
      (this.offsetY = it * rt),
      (a.total = this.calculateTotal()),
      (this.outerRadius = rt - at * this._getRingWeightOffset(this.index)),
      (this.innerRadius = Math.max(this.outerRadius - at * b, 0)),
      this.updateElements(c, 0, c.length, e);
  }
  _circumference(e, s) {
    const o = this.options,
      a = this._cachedMeta,
      c = this._getCircumference();
    return (s && o.animation.animateRotate) ||
      !this.chart.getDataVisibility(e) ||
      a._parsed[e] === null ||
      a.data[e].hidden
      ? 0
      : this.calculateCircumference((a._parsed[e] * c) / TAU);
  }
  updateElements(e, s, o, a) {
    const c = a === "reset",
      d = this.chart,
      h = d.chartArea,
      b = d.options.animation,
      j = (h.left + h.right) / 2,
      _ = (h.top + h.bottom) / 2,
      $ = c && b.animateScale,
      _e = $ ? 0 : this.innerRadius,
      nt = $ ? 0 : this.outerRadius,
      { sharedOptions: it, includeOptions: st } = this._getSharedOptions(s, a);
    let et = this._getRotation(),
      tt;
    for (tt = 0; tt < s; ++tt) et += this._circumference(tt, c);
    for (tt = s; tt < s + o; ++tt) {
      const rt = this._circumference(tt, c),
        ot = e[tt],
        at = {
          x: j + this.offsetX,
          y: _ + this.offsetY,
          startAngle: et,
          endAngle: et + rt,
          circumference: rt,
          outerRadius: nt,
          innerRadius: _e,
        };
      st &&
        (at.options =
          it || this.resolveDataElementOptions(tt, ot.active ? "active" : a)),
        (et += rt),
        this.updateElement(ot, tt, at, a);
    }
  }
  calculateTotal() {
    const e = this._cachedMeta,
      s = e.data;
    let o = 0,
      a;
    for (a = 0; a < s.length; a++) {
      const c = e._parsed[a];
      c !== null &&
        !isNaN(c) &&
        this.chart.getDataVisibility(a) &&
        !s[a].hidden &&
        (o += Math.abs(c));
    }
    return o;
  }
  calculateCircumference(e) {
    const s = this._cachedMeta.total;
    return s > 0 && !isNaN(e) ? TAU * (Math.abs(e) / s) : 0;
  }
  getLabelAndValue(e) {
    const s = this._cachedMeta,
      o = this.chart,
      a = o.data.labels || [],
      c = formatNumber(s._parsed[e], o.options.locale);
    return { label: a[e] || "", value: c };
  }
  getMaxBorderWidth(e) {
    let s = 0;
    const o = this.chart;
    let a, c, d, h, g;
    if (!e) {
      for (a = 0, c = o.data.datasets.length; a < c; ++a)
        if (o.isDatasetVisible(a)) {
          (d = o.getDatasetMeta(a)), (e = d.data), (h = d.controller);
          break;
        }
    }
    if (!e) return 0;
    for (a = 0, c = e.length; a < c; ++a)
      (g = h.resolveDataElementOptions(a)),
        g.borderAlign !== "inner" &&
          (s = Math.max(s, g.borderWidth || 0, g.hoverBorderWidth || 0));
    return s;
  }
  getMaxOffset(e) {
    let s = 0;
    for (let o = 0, a = e.length; o < a; ++o) {
      const c = this.resolveDataElementOptions(o);
      s = Math.max(s, c.offset || 0, c.hoverOffset || 0);
    }
    return s;
  }
  _getRingWeightOffset(e) {
    let s = 0;
    for (let o = 0; o < e; ++o)
      this.chart.isDatasetVisible(o) && (s += this._getRingWeight(o));
    return s;
  }
  _getRingWeight(e) {
    return Math.max(valueOrDefault(this.chart.data.datasets[e].weight, 1), 0);
  }
  _getVisibleDatasetWeightTotal() {
    return this._getRingWeightOffset(this.chart.data.datasets.length) || 1;
  }
}
St(DoughnutController, "id", "doughnut"),
  St(DoughnutController, "defaults", {
    datasetElementType: !1,
    dataElementType: "arc",
    animation: { animateRotate: !0, animateScale: !1 },
    animations: {
      numbers: {
        type: "number",
        properties: [
          "circumference",
          "endAngle",
          "innerRadius",
          "outerRadius",
          "startAngle",
          "x",
          "y",
          "offset",
          "borderWidth",
          "spacing",
        ],
      },
    },
    cutout: "50%",
    rotation: 0,
    circumference: 360,
    radius: "100%",
    spacing: 0,
    indexAxis: "r",
  }),
  St(DoughnutController, "descriptors", {
    _scriptable: (e) => e !== "spacing",
    _indexable: (e) =>
      e !== "spacing" &&
      !e.startsWith("borderDash") &&
      !e.startsWith("hoverBorderDash"),
  }),
  St(DoughnutController, "overrides", {
    aspectRatio: 1,
    plugins: {
      legend: {
        labels: {
          generateLabels(e) {
            const s = e.data;
            if (s.labels.length && s.datasets.length) {
              const {
                labels: { pointStyle: o, color: a },
              } = e.legend.options;
              return s.labels.map((c, d) => {
                const g = e.getDatasetMeta(0).controller.getStyle(d);
                return {
                  text: c,
                  fillStyle: g.backgroundColor,
                  strokeStyle: g.borderColor,
                  fontColor: a,
                  lineWidth: g.borderWidth,
                  pointStyle: o,
                  hidden: !e.getDataVisibility(d),
                  index: d,
                };
              });
            }
            return [];
          },
        },
        onClick(e, s, o) {
          o.chart.toggleDataVisibility(s.index), o.chart.update();
        },
      },
    },
  });
function abstract() {
  throw new Error(
    "This method is not implemented: Check that a complete date adapter is provided."
  );
}
class DateAdapterBase {
  constructor(e) {
    St(this, "options");
    this.options = e || {};
  }
  static override(e) {
    Object.assign(DateAdapterBase.prototype, e);
  }
  init() {}
  formats() {
    return abstract();
  }
  parse() {
    return abstract();
  }
  format() {
    return abstract();
  }
  add() {
    return abstract();
  }
  diff() {
    return abstract();
  }
  startOf() {
    return abstract();
  }
  endOf() {
    return abstract();
  }
}
var adapters = { _date: DateAdapterBase };
function binarySearch(i, e, s, o) {
  const { controller: a, data: c, _sorted: d } = i,
    h = a._cachedMeta.iScale;
  if (h && e === h.axis && e !== "r" && d && c.length) {
    const g = h._reversePixels ? _rlookupByKey : _lookupByKey;
    if (o) {
      if (a._sharedOptions) {
        const b = c[0],
          j = typeof b.getRange == "function" && b.getRange(e);
        if (j) {
          const _ = g(c, e, s - j),
            $ = g(c, e, s + j);
          return { lo: _.lo, hi: $.hi };
        }
      }
    } else return g(c, e, s);
  }
  return { lo: 0, hi: c.length - 1 };
}
function evaluateInteractionItems(i, e, s, o, a) {
  const c = i.getSortedVisibleDatasetMetas(),
    d = s[e];
  for (let h = 0, g = c.length; h < g; ++h) {
    const { index: b, data: j } = c[h],
      { lo: _, hi: $ } = binarySearch(c[h], e, d, a);
    for (let _e = _; _e <= $; ++_e) {
      const nt = j[_e];
      nt.skip || o(nt, b, _e);
    }
  }
}
function getDistanceMetricForAxis(i) {
  const e = i.indexOf("x") !== -1,
    s = i.indexOf("y") !== -1;
  return function (o, a) {
    const c = e ? Math.abs(o.x - a.x) : 0,
      d = s ? Math.abs(o.y - a.y) : 0;
    return Math.sqrt(Math.pow(c, 2) + Math.pow(d, 2));
  };
}
function getIntersectItems(i, e, s, o, a) {
  const c = [];
  return (
    (!a && !i.isPointInArea(e)) ||
      evaluateInteractionItems(
        i,
        s,
        e,
        function (h, g, b) {
          (!a && !_isPointInArea(h, i.chartArea, 0)) ||
            (h.inRange(e.x, e.y, o) &&
              c.push({ element: h, datasetIndex: g, index: b }));
        },
        !0
      ),
    c
  );
}
function getNearestRadialItems(i, e, s, o) {
  let a = [];
  function c(d, h, g) {
    const { startAngle: b, endAngle: j } = d.getProps(
        ["startAngle", "endAngle"],
        o
      ),
      { angle: _ } = getAngleFromPoint(d, { x: e.x, y: e.y });
    _angleBetween(_, b, j) && a.push({ element: d, datasetIndex: h, index: g });
  }
  return evaluateInteractionItems(i, s, e, c), a;
}
function getNearestCartesianItems(i, e, s, o, a, c) {
  let d = [];
  const h = getDistanceMetricForAxis(s);
  let g = Number.POSITIVE_INFINITY;
  function b(j, _, $) {
    const _e = j.inRange(e.x, e.y, a);
    if (o && !_e) return;
    const nt = j.getCenterPoint(a);
    if (!(!!c || i.isPointInArea(nt)) && !_e) return;
    const st = h(e, nt);
    st < g
      ? ((d = [{ element: j, datasetIndex: _, index: $ }]), (g = st))
      : st === g && d.push({ element: j, datasetIndex: _, index: $ });
  }
  return evaluateInteractionItems(i, s, e, b), d;
}
function getNearestItems(i, e, s, o, a, c) {
  return !c && !i.isPointInArea(e)
    ? []
    : s === "r" && !o
    ? getNearestRadialItems(i, e, s, a)
    : getNearestCartesianItems(i, e, s, o, a, c);
}
function getAxisItems(i, e, s, o, a) {
  const c = [],
    d = s === "x" ? "inXRange" : "inYRange";
  let h = !1;
  return (
    evaluateInteractionItems(i, s, e, (g, b, j) => {
      g[d] &&
        g[d](e[s], a) &&
        (c.push({ element: g, datasetIndex: b, index: j }),
        (h = h || g.inRange(e.x, e.y, a)));
    }),
    o && !h ? [] : c
  );
}
var Interaction = {
  modes: {
    index(i, e, s, o) {
      const a = getRelativePosition(e, i),
        c = s.axis || "x",
        d = s.includeInvisible || !1,
        h = s.intersect
          ? getIntersectItems(i, a, c, o, d)
          : getNearestItems(i, a, c, !1, o, d),
        g = [];
      return h.length
        ? (i.getSortedVisibleDatasetMetas().forEach((b) => {
            const j = h[0].index,
              _ = b.data[j];
            _ &&
              !_.skip &&
              g.push({ element: _, datasetIndex: b.index, index: j });
          }),
          g)
        : [];
    },
    dataset(i, e, s, o) {
      const a = getRelativePosition(e, i),
        c = s.axis || "xy",
        d = s.includeInvisible || !1;
      let h = s.intersect
        ? getIntersectItems(i, a, c, o, d)
        : getNearestItems(i, a, c, !1, o, d);
      if (h.length > 0) {
        const g = h[0].datasetIndex,
          b = i.getDatasetMeta(g).data;
        h = [];
        for (let j = 0; j < b.length; ++j)
          h.push({ element: b[j], datasetIndex: g, index: j });
      }
      return h;
    },
    point(i, e, s, o) {
      const a = getRelativePosition(e, i),
        c = s.axis || "xy",
        d = s.includeInvisible || !1;
      return getIntersectItems(i, a, c, o, d);
    },
    nearest(i, e, s, o) {
      const a = getRelativePosition(e, i),
        c = s.axis || "xy",
        d = s.includeInvisible || !1;
      return getNearestItems(i, a, c, s.intersect, o, d);
    },
    x(i, e, s, o) {
      const a = getRelativePosition(e, i);
      return getAxisItems(i, a, "x", s.intersect, o);
    },
    y(i, e, s, o) {
      const a = getRelativePosition(e, i);
      return getAxisItems(i, a, "y", s.intersect, o);
    },
  },
};
const STATIC_POSITIONS = ["left", "top", "right", "bottom"];
function filterByPosition(i, e) {
  return i.filter((s) => s.pos === e);
}
function filterDynamicPositionByAxis(i, e) {
  return i.filter(
    (s) => STATIC_POSITIONS.indexOf(s.pos) === -1 && s.box.axis === e
  );
}
function sortByWeight(i, e) {
  return i.sort((s, o) => {
    const a = e ? o : s,
      c = e ? s : o;
    return a.weight === c.weight ? a.index - c.index : a.weight - c.weight;
  });
}
function wrapBoxes(i) {
  const e = [];
  let s, o, a, c, d, h;
  for (s = 0, o = (i || []).length; s < o; ++s)
    (a = i[s]),
      ({
        position: c,
        options: { stack: d, stackWeight: h = 1 },
      } = a),
      e.push({
        index: s,
        box: a,
        pos: c,
        horizontal: a.isHorizontal(),
        weight: a.weight,
        stack: d && c + d,
        stackWeight: h,
      });
  return e;
}
function buildStacks(i) {
  const e = {};
  for (const s of i) {
    const { stack: o, pos: a, stackWeight: c } = s;
    if (!o || !STATIC_POSITIONS.includes(a)) continue;
    const d = e[o] || (e[o] = { count: 0, placed: 0, weight: 0, size: 0 });
    d.count++, (d.weight += c);
  }
  return e;
}
function setLayoutDims(i, e) {
  const s = buildStacks(i),
    { vBoxMaxWidth: o, hBoxMaxHeight: a } = e;
  let c, d, h;
  for (c = 0, d = i.length; c < d; ++c) {
    h = i[c];
    const { fullSize: g } = h.box,
      b = s[h.stack],
      j = b && h.stackWeight / b.weight;
    h.horizontal
      ? ((h.width = j ? j * o : g && e.availableWidth), (h.height = a))
      : ((h.width = o), (h.height = j ? j * a : g && e.availableHeight));
  }
  return s;
}
function buildLayoutBoxes(i) {
  const e = wrapBoxes(i),
    s = sortByWeight(
      e.filter((b) => b.box.fullSize),
      !0
    ),
    o = sortByWeight(filterByPosition(e, "left"), !0),
    a = sortByWeight(filterByPosition(e, "right")),
    c = sortByWeight(filterByPosition(e, "top"), !0),
    d = sortByWeight(filterByPosition(e, "bottom")),
    h = filterDynamicPositionByAxis(e, "x"),
    g = filterDynamicPositionByAxis(e, "y");
  return {
    fullSize: s,
    leftAndTop: o.concat(c),
    rightAndBottom: a.concat(g).concat(d).concat(h),
    chartArea: filterByPosition(e, "chartArea"),
    vertical: o.concat(a).concat(g),
    horizontal: c.concat(d).concat(h),
  };
}
function getCombinedMax(i, e, s, o) {
  return Math.max(i[s], e[s]) + Math.max(i[o], e[o]);
}
function updateMaxPadding(i, e) {
  (i.top = Math.max(i.top, e.top)),
    (i.left = Math.max(i.left, e.left)),
    (i.bottom = Math.max(i.bottom, e.bottom)),
    (i.right = Math.max(i.right, e.right));
}
function updateDims(i, e, s, o) {
  const { pos: a, box: c } = s,
    d = i.maxPadding;
  if (!isObject(a)) {
    s.size && (i[a] -= s.size);
    const _ = o[s.stack] || { size: 0, count: 1 };
    (_.size = Math.max(_.size, s.horizontal ? c.height : c.width)),
      (s.size = _.size / _.count),
      (i[a] += s.size);
  }
  c.getPadding && updateMaxPadding(d, c.getPadding());
  const h = Math.max(0, e.outerWidth - getCombinedMax(d, i, "left", "right")),
    g = Math.max(0, e.outerHeight - getCombinedMax(d, i, "top", "bottom")),
    b = h !== i.w,
    j = g !== i.h;
  return (
    (i.w = h),
    (i.h = g),
    s.horizontal ? { same: b, other: j } : { same: j, other: b }
  );
}
function handleMaxPadding(i) {
  const e = i.maxPadding;
  function s(o) {
    const a = Math.max(e[o] - i[o], 0);
    return (i[o] += a), a;
  }
  (i.y += s("top")), (i.x += s("left")), s("right"), s("bottom");
}
function getMargins(i, e) {
  const s = e.maxPadding;
  function o(a) {
    const c = { left: 0, top: 0, right: 0, bottom: 0 };
    return (
      a.forEach((d) => {
        c[d] = Math.max(e[d], s[d]);
      }),
      c
    );
  }
  return o(i ? ["left", "right"] : ["top", "bottom"]);
}
function fitBoxes(i, e, s, o) {
  const a = [];
  let c, d, h, g, b, j;
  for (c = 0, d = i.length, b = 0; c < d; ++c) {
    (h = i[c]),
      (g = h.box),
      g.update(h.width || e.w, h.height || e.h, getMargins(h.horizontal, e));
    const { same: _, other: $ } = updateDims(e, s, h, o);
    (b |= _ && a.length), (j = j || $), g.fullSize || a.push(h);
  }
  return (b && fitBoxes(a, e, s, o)) || j;
}
function setBoxDims(i, e, s, o, a) {
  (i.top = s),
    (i.left = e),
    (i.right = e + o),
    (i.bottom = s + a),
    (i.width = o),
    (i.height = a);
}
function placeBoxes(i, e, s, o) {
  const a = s.padding;
  let { x: c, y: d } = e;
  for (const h of i) {
    const g = h.box,
      b = o[h.stack] || { placed: 0, weight: 1 },
      j = h.stackWeight / b.weight || 1;
    if (h.horizontal) {
      const _ = e.w * j,
        $ = b.size || g.height;
      defined(b.start) && (d = b.start),
        g.fullSize
          ? setBoxDims(g, a.left, d, s.outerWidth - a.right - a.left, $)
          : setBoxDims(g, e.left + b.placed, d, _, $),
        (b.start = d),
        (b.placed += _),
        (d = g.bottom);
    } else {
      const _ = e.h * j,
        $ = b.size || g.width;
      defined(b.start) && (c = b.start),
        g.fullSize
          ? setBoxDims(g, c, a.top, $, s.outerHeight - a.bottom - a.top)
          : setBoxDims(g, c, e.top + b.placed, $, _),
        (b.start = c),
        (b.placed += _),
        (c = g.right);
    }
  }
  (e.x = c), (e.y = d);
}
var layouts = {
  addBox(i, e) {
    i.boxes || (i.boxes = []),
      (e.fullSize = e.fullSize || !1),
      (e.position = e.position || "top"),
      (e.weight = e.weight || 0),
      (e._layers =
        e._layers ||
        function () {
          return [
            {
              z: 0,
              draw(s) {
                e.draw(s);
              },
            },
          ];
        }),
      i.boxes.push(e);
  },
  removeBox(i, e) {
    const s = i.boxes ? i.boxes.indexOf(e) : -1;
    s !== -1 && i.boxes.splice(s, 1);
  },
  configure(i, e, s) {
    (e.fullSize = s.fullSize), (e.position = s.position), (e.weight = s.weight);
  },
  update(i, e, s, o) {
    if (!i) return;
    const a = toPadding(i.options.layout.padding),
      c = Math.max(e - a.width, 0),
      d = Math.max(s - a.height, 0),
      h = buildLayoutBoxes(i.boxes),
      g = h.vertical,
      b = h.horizontal;
    each(i.boxes, (it) => {
      typeof it.beforeLayout == "function" && it.beforeLayout();
    });
    const j =
        g.reduce(
          (it, st) =>
            st.box.options && st.box.options.display === !1 ? it : it + 1,
          0
        ) || 1,
      _ = Object.freeze({
        outerWidth: e,
        outerHeight: s,
        padding: a,
        availableWidth: c,
        availableHeight: d,
        vBoxMaxWidth: c / 2 / j,
        hBoxMaxHeight: d / 2,
      }),
      $ = Object.assign({}, a);
    updateMaxPadding($, toPadding(o));
    const _e = Object.assign(
        { maxPadding: $, w: c, h: d, x: a.left, y: a.top },
        a
      ),
      nt = setLayoutDims(g.concat(b), _);
    fitBoxes(h.fullSize, _e, _, nt),
      fitBoxes(g, _e, _, nt),
      fitBoxes(b, _e, _, nt) && fitBoxes(g, _e, _, nt),
      handleMaxPadding(_e),
      placeBoxes(h.leftAndTop, _e, _, nt),
      (_e.x += _e.w),
      (_e.y += _e.h),
      placeBoxes(h.rightAndBottom, _e, _, nt),
      (i.chartArea = {
        left: _e.left,
        top: _e.top,
        right: _e.left + _e.w,
        bottom: _e.top + _e.h,
        height: _e.h,
        width: _e.w,
      }),
      each(h.chartArea, (it) => {
        const st = it.box;
        Object.assign(st, i.chartArea),
          st.update(_e.w, _e.h, { left: 0, top: 0, right: 0, bottom: 0 });
      });
  },
};
class BasePlatform {
  acquireContext(e, s) {}
  releaseContext(e) {
    return !1;
  }
  addEventListener(e, s, o) {}
  removeEventListener(e, s, o) {}
  getDevicePixelRatio() {
    return 1;
  }
  getMaximumSize(e, s, o, a) {
    return (
      (s = Math.max(0, s || e.width)),
      (o = o || e.height),
      { width: s, height: Math.max(0, a ? Math.floor(s / a) : o) }
    );
  }
  isAttached(e) {
    return !0;
  }
  updateConfig(e) {}
}
class BasicPlatform extends BasePlatform {
  acquireContext(e) {
    return (e && e.getContext && e.getContext("2d")) || null;
  }
  updateConfig(e) {
    e.options.animation = !1;
  }
}
const EXPANDO_KEY = "$chartjs",
  EVENT_TYPES = {
    touchstart: "mousedown",
    touchmove: "mousemove",
    touchend: "mouseup",
    pointerenter: "mouseenter",
    pointerdown: "mousedown",
    pointermove: "mousemove",
    pointerup: "mouseup",
    pointerleave: "mouseout",
    pointerout: "mouseout",
  },
  isNullOrEmpty = (i) => i === null || i === "";
function initCanvas(i, e) {
  const s = i.style,
    o = i.getAttribute("height"),
    a = i.getAttribute("width");
  if (
    ((i[EXPANDO_KEY] = {
      initial: {
        height: o,
        width: a,
        style: { display: s.display, height: s.height, width: s.width },
      },
    }),
    (s.display = s.display || "block"),
    (s.boxSizing = s.boxSizing || "border-box"),
    isNullOrEmpty(a))
  ) {
    const c = readUsedSize(i, "width");
    c !== void 0 && (i.width = c);
  }
  if (isNullOrEmpty(o))
    if (i.style.height === "") i.height = i.width / (e || 2);
    else {
      const c = readUsedSize(i, "height");
      c !== void 0 && (i.height = c);
    }
  return i;
}
const eventListenerOptions = supportsEventListenerOptions
  ? { passive: !0 }
  : !1;
function addListener(i, e, s) {
  i && i.addEventListener(e, s, eventListenerOptions);
}
function removeListener(i, e, s) {
  i && i.canvas && i.canvas.removeEventListener(e, s, eventListenerOptions);
}
function fromNativeEvent(i, e) {
  const s = EVENT_TYPES[i.type] || i.type,
    { x: o, y: a } = getRelativePosition(i, e);
  return {
    type: s,
    chart: e,
    native: i,
    x: o !== void 0 ? o : null,
    y: a !== void 0 ? a : null,
  };
}
function nodeListContains(i, e) {
  for (const s of i) if (s === e || s.contains(e)) return !0;
}
function createAttachObserver(i, e, s) {
  const o = i.canvas,
    a = new MutationObserver((c) => {
      let d = !1;
      for (const h of c)
        (d = d || nodeListContains(h.addedNodes, o)),
          (d = d && !nodeListContains(h.removedNodes, o));
      d && s();
    });
  return a.observe(document, { childList: !0, subtree: !0 }), a;
}
function createDetachObserver(i, e, s) {
  const o = i.canvas,
    a = new MutationObserver((c) => {
      let d = !1;
      for (const h of c)
        (d = d || nodeListContains(h.removedNodes, o)),
          (d = d && !nodeListContains(h.addedNodes, o));
      d && s();
    });
  return a.observe(document, { childList: !0, subtree: !0 }), a;
}
const drpListeningCharts = new Map();
let oldDevicePixelRatio = 0;
function onWindowResize() {
  const i = window.devicePixelRatio;
  i !== oldDevicePixelRatio &&
    ((oldDevicePixelRatio = i),
    drpListeningCharts.forEach((e, s) => {
      s.currentDevicePixelRatio !== i && e();
    }));
}
function listenDevicePixelRatioChanges(i, e) {
  drpListeningCharts.size || window.addEventListener("resize", onWindowResize),
    drpListeningCharts.set(i, e);
}
function unlistenDevicePixelRatioChanges(i) {
  drpListeningCharts.delete(i),
    drpListeningCharts.size ||
      window.removeEventListener("resize", onWindowResize);
}
function createResizeObserver(i, e, s) {
  const o = i.canvas,
    a = o && _getParentNode(o);
  if (!a) return;
  const c = throttled((h, g) => {
      const b = a.clientWidth;
      s(h, g), b < a.clientWidth && s();
    }, window),
    d = new ResizeObserver((h) => {
      const g = h[0],
        b = g.contentRect.width,
        j = g.contentRect.height;
      (b === 0 && j === 0) || c(b, j);
    });
  return d.observe(a), listenDevicePixelRatioChanges(i, c), d;
}
function releaseObserver(i, e, s) {
  s && s.disconnect(), e === "resize" && unlistenDevicePixelRatioChanges(i);
}
function createProxyAndListen(i, e, s) {
  const o = i.canvas,
    a = throttled((c) => {
      i.ctx !== null && s(fromNativeEvent(c, i));
    }, i);
  return addListener(o, e, a), a;
}
class DomPlatform extends BasePlatform {
  acquireContext(e, s) {
    const o = e && e.getContext && e.getContext("2d");
    return o && o.canvas === e ? (initCanvas(e, s), o) : null;
  }
  releaseContext(e) {
    const s = e.canvas;
    if (!s[EXPANDO_KEY]) return !1;
    const o = s[EXPANDO_KEY].initial;
    ["height", "width"].forEach((c) => {
      const d = o[c];
      isNullOrUndef(d) ? s.removeAttribute(c) : s.setAttribute(c, d);
    });
    const a = o.style || {};
    return (
      Object.keys(a).forEach((c) => {
        s.style[c] = a[c];
      }),
      (s.width = s.width),
      delete s[EXPANDO_KEY],
      !0
    );
  }
  addEventListener(e, s, o) {
    this.removeEventListener(e, s);
    const a = e.$proxies || (e.$proxies = {}),
      d =
        {
          attach: createAttachObserver,
          detach: createDetachObserver,
          resize: createResizeObserver,
        }[s] || createProxyAndListen;
    a[s] = d(e, s, o);
  }
  removeEventListener(e, s) {
    const o = e.$proxies || (e.$proxies = {}),
      a = o[s];
    if (!a) return;
    (
      ({
        attach: releaseObserver,
        detach: releaseObserver,
        resize: releaseObserver,
      })[s] || removeListener
    )(e, s, a),
      (o[s] = void 0);
  }
  getDevicePixelRatio() {
    return window.devicePixelRatio;
  }
  getMaximumSize(e, s, o, a) {
    return getMaximumSize(e, s, o, a);
  }
  isAttached(e) {
    const s = e && _getParentNode(e);
    return !!(s && s.isConnected);
  }
}
function _detectPlatform(i) {
  return !_isDomSupported() ||
    (typeof OffscreenCanvas < "u" && i instanceof OffscreenCanvas)
    ? BasicPlatform
    : DomPlatform;
}
class Element {
  constructor() {
    St(this, "x");
    St(this, "y");
    St(this, "active", !1);
    St(this, "options");
    St(this, "$animations");
  }
  tooltipPosition(e) {
    const { x: s, y: o } = this.getProps(["x", "y"], e);
    return { x: s, y: o };
  }
  hasValue() {
    return isNumber(this.x) && isNumber(this.y);
  }
  getProps(e, s) {
    const o = this.$animations;
    if (!s || !o) return this;
    const a = {};
    return (
      e.forEach((c) => {
        a[c] = o[c] && o[c].active() ? o[c]._to : this[c];
      }),
      a
    );
  }
}
St(Element, "defaults", {}), St(Element, "defaultRoutes");
function autoSkip(i, e) {
  const s = i.options.ticks,
    o = determineMaxTicks(i),
    a = Math.min(s.maxTicksLimit || o, o),
    c = s.major.enabled ? getMajorIndices(e) : [],
    d = c.length,
    h = c[0],
    g = c[d - 1],
    b = [];
  if (d > a) return skipMajors(e, b, c, d / a), b;
  const j = calculateSpacing(c, e, a);
  if (d > 0) {
    let _, $;
    const _e = d > 1 ? Math.round((g - h) / (d - 1)) : null;
    for (
      skip(e, b, j, isNullOrUndef(_e) ? 0 : h - _e, h), _ = 0, $ = d - 1;
      _ < $;
      _++
    )
      skip(e, b, j, c[_], c[_ + 1]);
    return skip(e, b, j, g, isNullOrUndef(_e) ? e.length : g + _e), b;
  }
  return skip(e, b, j), b;
}
function determineMaxTicks(i) {
  const e = i.options.offset,
    s = i._tickSize(),
    o = i._length / s + (e ? 0 : 1),
    a = i._maxLength / s;
  return Math.floor(Math.min(o, a));
}
function calculateSpacing(i, e, s) {
  const o = getEvenSpacing(i),
    a = e.length / s;
  if (!o) return Math.max(a, 1);
  const c = _factorize(o);
  for (let d = 0, h = c.length - 1; d < h; d++) {
    const g = c[d];
    if (g > a) return g;
  }
  return Math.max(a, 1);
}
function getMajorIndices(i) {
  const e = [];
  let s, o;
  for (s = 0, o = i.length; s < o; s++) i[s].major && e.push(s);
  return e;
}
function skipMajors(i, e, s, o) {
  let a = 0,
    c = s[0],
    d;
  for (o = Math.ceil(o), d = 0; d < i.length; d++)
    d === c && (e.push(i[d]), a++, (c = s[a * o]));
}
function skip(i, e, s, o, a) {
  const c = valueOrDefault(o, 0),
    d = Math.min(valueOrDefault(a, i.length), i.length);
  let h = 0,
    g,
    b,
    j;
  for (
    s = Math.ceil(s), a && ((g = a - o), (s = g / Math.floor(g / s))), j = c;
    j < 0;

  )
    h++, (j = Math.round(c + h * s));
  for (b = Math.max(c, 0); b < d; b++)
    b === j && (e.push(i[b]), h++, (j = Math.round(c + h * s)));
}
function getEvenSpacing(i) {
  const e = i.length;
  let s, o;
  if (e < 2) return !1;
  for (o = i[0], s = 1; s < e; ++s) if (i[s] - i[s - 1] !== o) return !1;
  return o;
}
const reverseAlign = (i) =>
    i === "left" ? "right" : i === "right" ? "left" : i,
  offsetFromEdge = (i, e, s) =>
    e === "top" || e === "left" ? i[e] + s : i[e] - s,
  getTicksLimit = (i, e) => Math.min(e || i, i);
function sample(i, e) {
  const s = [],
    o = i.length / e,
    a = i.length;
  let c = 0;
  for (; c < a; c += o) s.push(i[Math.floor(c)]);
  return s;
}
function getPixelForGridLine(i, e, s) {
  const o = i.ticks.length,
    a = Math.min(e, o - 1),
    c = i._startPixel,
    d = i._endPixel,
    h = 1e-6;
  let g = i.getPixelForTick(a),
    b;
  if (
    !(
      s &&
      (o === 1
        ? (b = Math.max(g - c, d - g))
        : e === 0
        ? (b = (i.getPixelForTick(1) - g) / 2)
        : (b = (g - i.getPixelForTick(a - 1)) / 2),
      (g += a < e ? b : -b),
      g < c - h || g > d + h)
    )
  )
    return g;
}
function garbageCollect(i, e) {
  each(i, (s) => {
    const o = s.gc,
      a = o.length / 2;
    let c;
    if (a > e) {
      for (c = 0; c < a; ++c) delete s.data[o[c]];
      o.splice(0, a);
    }
  });
}
function getTickMarkLength(i) {
  return i.drawTicks ? i.tickLength : 0;
}
function getTitleHeight(i, e) {
  if (!i.display) return 0;
  const s = toFont(i.font, e),
    o = toPadding(i.padding);
  return (isArray(i.text) ? i.text.length : 1) * s.lineHeight + o.height;
}
function createScaleContext(i, e) {
  return createContext(i, { scale: e, type: "scale" });
}
function createTickContext(i, e, s) {
  return createContext(i, { tick: s, index: e, type: "tick" });
}
function titleAlign(i, e, s) {
  let o = _toLeftRightCenter(i);
  return (
    ((s && e !== "right") || (!s && e === "right")) && (o = reverseAlign(o)), o
  );
}
function titleArgs(i, e, s, o) {
  const { top: a, left: c, bottom: d, right: h, chart: g } = i,
    { chartArea: b, scales: j } = g;
  let _ = 0,
    $,
    _e,
    nt;
  const it = d - a,
    st = h - c;
  if (i.isHorizontal()) {
    if (((_e = _alignStartEnd(o, c, h)), isObject(s))) {
      const et = Object.keys(s)[0],
        tt = s[et];
      nt = j[et].getPixelForValue(tt) + it - e;
    } else
      s === "center"
        ? (nt = (b.bottom + b.top) / 2 + it - e)
        : (nt = offsetFromEdge(i, s, e));
    $ = h - c;
  } else {
    if (isObject(s)) {
      const et = Object.keys(s)[0],
        tt = s[et];
      _e = j[et].getPixelForValue(tt) - st + e;
    } else
      s === "center"
        ? (_e = (b.left + b.right) / 2 - st + e)
        : (_e = offsetFromEdge(i, s, e));
    (nt = _alignStartEnd(o, d, a)), (_ = s === "left" ? -HALF_PI : HALF_PI);
  }
  return { titleX: _e, titleY: nt, maxWidth: $, rotation: _ };
}
class Scale extends Element {
  constructor(e) {
    super(),
      (this.id = e.id),
      (this.type = e.type),
      (this.options = void 0),
      (this.ctx = e.ctx),
      (this.chart = e.chart),
      (this.top = void 0),
      (this.bottom = void 0),
      (this.left = void 0),
      (this.right = void 0),
      (this.width = void 0),
      (this.height = void 0),
      (this._margins = { left: 0, right: 0, top: 0, bottom: 0 }),
      (this.maxWidth = void 0),
      (this.maxHeight = void 0),
      (this.paddingTop = void 0),
      (this.paddingBottom = void 0),
      (this.paddingLeft = void 0),
      (this.paddingRight = void 0),
      (this.axis = void 0),
      (this.labelRotation = void 0),
      (this.min = void 0),
      (this.max = void 0),
      (this._range = void 0),
      (this.ticks = []),
      (this._gridLineItems = null),
      (this._labelItems = null),
      (this._labelSizes = null),
      (this._length = 0),
      (this._maxLength = 0),
      (this._longestTextCache = {}),
      (this._startPixel = void 0),
      (this._endPixel = void 0),
      (this._reversePixels = !1),
      (this._userMax = void 0),
      (this._userMin = void 0),
      (this._suggestedMax = void 0),
      (this._suggestedMin = void 0),
      (this._ticksLength = 0),
      (this._borderValue = 0),
      (this._cache = {}),
      (this._dataLimitsCached = !1),
      (this.$context = void 0);
  }
  init(e) {
    (this.options = e.setContext(this.getContext())),
      (this.axis = e.axis),
      (this._userMin = this.parse(e.min)),
      (this._userMax = this.parse(e.max)),
      (this._suggestedMin = this.parse(e.suggestedMin)),
      (this._suggestedMax = this.parse(e.suggestedMax));
  }
  parse(e, s) {
    return e;
  }
  getUserBounds() {
    let { _userMin: e, _userMax: s, _suggestedMin: o, _suggestedMax: a } = this;
    return (
      (e = finiteOrDefault(e, Number.POSITIVE_INFINITY)),
      (s = finiteOrDefault(s, Number.NEGATIVE_INFINITY)),
      (o = finiteOrDefault(o, Number.POSITIVE_INFINITY)),
      (a = finiteOrDefault(a, Number.NEGATIVE_INFINITY)),
      {
        min: finiteOrDefault(e, o),
        max: finiteOrDefault(s, a),
        minDefined: isNumberFinite(e),
        maxDefined: isNumberFinite(s),
      }
    );
  }
  getMinMax(e) {
    let { min: s, max: o, minDefined: a, maxDefined: c } = this.getUserBounds(),
      d;
    if (a && c) return { min: s, max: o };
    const h = this.getMatchingVisibleMetas();
    for (let g = 0, b = h.length; g < b; ++g)
      (d = h[g].controller.getMinMax(this, e)),
        a || (s = Math.min(s, d.min)),
        c || (o = Math.max(o, d.max));
    return (
      (s = c && s > o ? o : s),
      (o = a && s > o ? s : o),
      {
        min: finiteOrDefault(s, finiteOrDefault(o, s)),
        max: finiteOrDefault(o, finiteOrDefault(s, o)),
      }
    );
  }
  getPadding() {
    return {
      left: this.paddingLeft || 0,
      top: this.paddingTop || 0,
      right: this.paddingRight || 0,
      bottom: this.paddingBottom || 0,
    };
  }
  getTicks() {
    return this.ticks;
  }
  getLabels() {
    const e = this.chart.data;
    return (
      this.options.labels ||
      (this.isHorizontal() ? e.xLabels : e.yLabels) ||
      e.labels ||
      []
    );
  }
  getLabelItems(e = this.chart.chartArea) {
    return this._labelItems || (this._labelItems = this._computeLabelItems(e));
  }
  beforeLayout() {
    (this._cache = {}), (this._dataLimitsCached = !1);
  }
  beforeUpdate() {
    callback(this.options.beforeUpdate, [this]);
  }
  update(e, s, o) {
    const { beginAtZero: a, grace: c, ticks: d } = this.options,
      h = d.sampleSize;
    this.beforeUpdate(),
      (this.maxWidth = e),
      (this.maxHeight = s),
      (this._margins = o =
        Object.assign({ left: 0, right: 0, top: 0, bottom: 0 }, o)),
      (this.ticks = null),
      (this._labelSizes = null),
      (this._gridLineItems = null),
      (this._labelItems = null),
      this.beforeSetDimensions(),
      this.setDimensions(),
      this.afterSetDimensions(),
      (this._maxLength = this.isHorizontal()
        ? this.width + o.left + o.right
        : this.height + o.top + o.bottom),
      this._dataLimitsCached ||
        (this.beforeDataLimits(),
        this.determineDataLimits(),
        this.afterDataLimits(),
        (this._range = _addGrace(this, c, a)),
        (this._dataLimitsCached = !0)),
      this.beforeBuildTicks(),
      (this.ticks = this.buildTicks() || []),
      this.afterBuildTicks();
    const g = h < this.ticks.length;
    this._convertTicksToLabels(g ? sample(this.ticks, h) : this.ticks),
      this.configure(),
      this.beforeCalculateLabelRotation(),
      this.calculateLabelRotation(),
      this.afterCalculateLabelRotation(),
      d.display &&
        (d.autoSkip || d.source === "auto") &&
        ((this.ticks = autoSkip(this, this.ticks)),
        (this._labelSizes = null),
        this.afterAutoSkip()),
      g && this._convertTicksToLabels(this.ticks),
      this.beforeFit(),
      this.fit(),
      this.afterFit(),
      this.afterUpdate();
  }
  configure() {
    let e = this.options.reverse,
      s,
      o;
    this.isHorizontal()
      ? ((s = this.left), (o = this.right))
      : ((s = this.top), (o = this.bottom), (e = !e)),
      (this._startPixel = s),
      (this._endPixel = o),
      (this._reversePixels = e),
      (this._length = o - s),
      (this._alignToPixels = this.options.alignToPixels);
  }
  afterUpdate() {
    callback(this.options.afterUpdate, [this]);
  }
  beforeSetDimensions() {
    callback(this.options.beforeSetDimensions, [this]);
  }
  setDimensions() {
    this.isHorizontal()
      ? ((this.width = this.maxWidth),
        (this.left = 0),
        (this.right = this.width))
      : ((this.height = this.maxHeight),
        (this.top = 0),
        (this.bottom = this.height)),
      (this.paddingLeft = 0),
      (this.paddingTop = 0),
      (this.paddingRight = 0),
      (this.paddingBottom = 0);
  }
  afterSetDimensions() {
    callback(this.options.afterSetDimensions, [this]);
  }
  _callHooks(e) {
    this.chart.notifyPlugins(e, this.getContext()),
      callback(this.options[e], [this]);
  }
  beforeDataLimits() {
    this._callHooks("beforeDataLimits");
  }
  determineDataLimits() {}
  afterDataLimits() {
    this._callHooks("afterDataLimits");
  }
  beforeBuildTicks() {
    this._callHooks("beforeBuildTicks");
  }
  buildTicks() {
    return [];
  }
  afterBuildTicks() {
    this._callHooks("afterBuildTicks");
  }
  beforeTickToLabelConversion() {
    callback(this.options.beforeTickToLabelConversion, [this]);
  }
  generateTickLabels(e) {
    const s = this.options.ticks;
    let o, a, c;
    for (o = 0, a = e.length; o < a; o++)
      (c = e[o]), (c.label = callback(s.callback, [c.value, o, e], this));
  }
  afterTickToLabelConversion() {
    callback(this.options.afterTickToLabelConversion, [this]);
  }
  beforeCalculateLabelRotation() {
    callback(this.options.beforeCalculateLabelRotation, [this]);
  }
  calculateLabelRotation() {
    const e = this.options,
      s = e.ticks,
      o = getTicksLimit(this.ticks.length, e.ticks.maxTicksLimit),
      a = s.minRotation || 0,
      c = s.maxRotation;
    let d = a,
      h,
      g,
      b;
    if (
      !this._isVisible() ||
      !s.display ||
      a >= c ||
      o <= 1 ||
      !this.isHorizontal()
    ) {
      this.labelRotation = a;
      return;
    }
    const j = this._getLabelSizes(),
      _ = j.widest.width,
      $ = j.highest.height,
      _e = _limitValue(this.chart.width - _, 0, this.maxWidth);
    (h = e.offset ? this.maxWidth / o : _e / (o - 1)),
      _ + 6 > h &&
        ((h = _e / (o - (e.offset ? 0.5 : 1))),
        (g =
          this.maxHeight -
          getTickMarkLength(e.grid) -
          s.padding -
          getTitleHeight(e.title, this.chart.options.font)),
        (b = Math.sqrt(_ * _ + $ * $)),
        (d = toDegrees(
          Math.min(
            Math.asin(_limitValue((j.highest.height + 6) / h, -1, 1)),
            Math.asin(_limitValue(g / b, -1, 1)) -
              Math.asin(_limitValue($ / b, -1, 1))
          )
        )),
        (d = Math.max(a, Math.min(c, d)))),
      (this.labelRotation = d);
  }
  afterCalculateLabelRotation() {
    callback(this.options.afterCalculateLabelRotation, [this]);
  }
  afterAutoSkip() {}
  beforeFit() {
    callback(this.options.beforeFit, [this]);
  }
  fit() {
    const e = { width: 0, height: 0 },
      {
        chart: s,
        options: { ticks: o, title: a, grid: c },
      } = this,
      d = this._isVisible(),
      h = this.isHorizontal();
    if (d) {
      const g = getTitleHeight(a, s.options.font);
      if (
        (h
          ? ((e.width = this.maxWidth), (e.height = getTickMarkLength(c) + g))
          : ((e.height = this.maxHeight), (e.width = getTickMarkLength(c) + g)),
        o.display && this.ticks.length)
      ) {
        const {
            first: b,
            last: j,
            widest: _,
            highest: $,
          } = this._getLabelSizes(),
          _e = o.padding * 2,
          nt = toRadians(this.labelRotation),
          it = Math.cos(nt),
          st = Math.sin(nt);
        if (h) {
          const et = o.mirror ? 0 : st * _.width + it * $.height;
          e.height = Math.min(this.maxHeight, e.height + et + _e);
        } else {
          const et = o.mirror ? 0 : it * _.width + st * $.height;
          e.width = Math.min(this.maxWidth, e.width + et + _e);
        }
        this._calculatePadding(b, j, st, it);
      }
    }
    this._handleMargins(),
      h
        ? ((this.width = this._length =
            s.width - this._margins.left - this._margins.right),
          (this.height = e.height))
        : ((this.width = e.width),
          (this.height = this._length =
            s.height - this._margins.top - this._margins.bottom));
  }
  _calculatePadding(e, s, o, a) {
    const {
        ticks: { align: c, padding: d },
        position: h,
      } = this.options,
      g = this.labelRotation !== 0,
      b = h !== "top" && this.axis === "x";
    if (this.isHorizontal()) {
      const j = this.getPixelForTick(0) - this.left,
        _ = this.right - this.getPixelForTick(this.ticks.length - 1);
      let $ = 0,
        _e = 0;
      g
        ? b
          ? (($ = a * e.width), (_e = o * s.height))
          : (($ = o * e.height), (_e = a * s.width))
        : c === "start"
        ? (_e = s.width)
        : c === "end"
        ? ($ = e.width)
        : c !== "inner" && (($ = e.width / 2), (_e = s.width / 2)),
        (this.paddingLeft = Math.max(
          (($ - j + d) * this.width) / (this.width - j),
          0
        )),
        (this.paddingRight = Math.max(
          ((_e - _ + d) * this.width) / (this.width - _),
          0
        ));
    } else {
      let j = s.height / 2,
        _ = e.height / 2;
      c === "start"
        ? ((j = 0), (_ = e.height))
        : c === "end" && ((j = s.height), (_ = 0)),
        (this.paddingTop = j + d),
        (this.paddingBottom = _ + d);
    }
  }
  _handleMargins() {
    this._margins &&
      ((this._margins.left = Math.max(this.paddingLeft, this._margins.left)),
      (this._margins.top = Math.max(this.paddingTop, this._margins.top)),
      (this._margins.right = Math.max(this.paddingRight, this._margins.right)),
      (this._margins.bottom = Math.max(
        this.paddingBottom,
        this._margins.bottom
      )));
  }
  afterFit() {
    callback(this.options.afterFit, [this]);
  }
  isHorizontal() {
    const { axis: e, position: s } = this.options;
    return s === "top" || s === "bottom" || e === "x";
  }
  isFullSize() {
    return this.options.fullSize;
  }
  _convertTicksToLabels(e) {
    this.beforeTickToLabelConversion(), this.generateTickLabels(e);
    let s, o;
    for (s = 0, o = e.length; s < o; s++)
      isNullOrUndef(e[s].label) && (e.splice(s, 1), o--, s--);
    this.afterTickToLabelConversion();
  }
  _getLabelSizes() {
    let e = this._labelSizes;
    if (!e) {
      const s = this.options.ticks.sampleSize;
      let o = this.ticks;
      s < o.length && (o = sample(o, s)),
        (this._labelSizes = e =
          this._computeLabelSizes(
            o,
            o.length,
            this.options.ticks.maxTicksLimit
          ));
    }
    return e;
  }
  _computeLabelSizes(e, s, o) {
    const { ctx: a, _longestTextCache: c } = this,
      d = [],
      h = [],
      g = Math.floor(s / getTicksLimit(s, o));
    let b = 0,
      j = 0,
      _,
      $,
      _e,
      nt,
      it,
      st,
      et,
      tt,
      rt,
      ot,
      at;
    for (_ = 0; _ < s; _ += g) {
      if (
        ((nt = e[_].label),
        (it = this._resolveTickFontOptions(_)),
        (a.font = st = it.string),
        (et = c[st] = c[st] || { data: {}, gc: [] }),
        (tt = it.lineHeight),
        (rt = ot = 0),
        !isNullOrUndef(nt) && !isArray(nt))
      )
        (rt = _measureText(a, et.data, et.gc, rt, nt)), (ot = tt);
      else if (isArray(nt))
        for ($ = 0, _e = nt.length; $ < _e; ++$)
          (at = nt[$]),
            !isNullOrUndef(at) &&
              !isArray(at) &&
              ((rt = _measureText(a, et.data, et.gc, rt, at)), (ot += tt));
      d.push(rt), h.push(ot), (b = Math.max(rt, b)), (j = Math.max(ot, j));
    }
    garbageCollect(c, s);
    const lt = d.indexOf(b),
      dt = h.indexOf(j),
      ut = (ft) => ({ width: d[ft] || 0, height: h[ft] || 0 });
    return {
      first: ut(0),
      last: ut(s - 1),
      widest: ut(lt),
      highest: ut(dt),
      widths: d,
      heights: h,
    };
  }
  getLabelForValue(e) {
    return e;
  }
  getPixelForValue(e, s) {
    return NaN;
  }
  getValueForPixel(e) {}
  getPixelForTick(e) {
    const s = this.ticks;
    return e < 0 || e > s.length - 1 ? null : this.getPixelForValue(s[e].value);
  }
  getPixelForDecimal(e) {
    this._reversePixels && (e = 1 - e);
    const s = this._startPixel + e * this._length;
    return _int16Range(this._alignToPixels ? _alignPixel(this.chart, s, 0) : s);
  }
  getDecimalForPixel(e) {
    const s = (e - this._startPixel) / this._length;
    return this._reversePixels ? 1 - s : s;
  }
  getBasePixel() {
    return this.getPixelForValue(this.getBaseValue());
  }
  getBaseValue() {
    const { min: e, max: s } = this;
    return e < 0 && s < 0 ? s : e > 0 && s > 0 ? e : 0;
  }
  getContext(e) {
    const s = this.ticks || [];
    if (e >= 0 && e < s.length) {
      const o = s[e];
      return (
        o.$context || (o.$context = createTickContext(this.getContext(), e, o))
      );
    }
    return (
      this.$context ||
      (this.$context = createScaleContext(this.chart.getContext(), this))
    );
  }
  _tickSize() {
    const e = this.options.ticks,
      s = toRadians(this.labelRotation),
      o = Math.abs(Math.cos(s)),
      a = Math.abs(Math.sin(s)),
      c = this._getLabelSizes(),
      d = e.autoSkipPadding || 0,
      h = c ? c.widest.width + d : 0,
      g = c ? c.highest.height + d : 0;
    return this.isHorizontal()
      ? g * o > h * a
        ? h / o
        : g / a
      : g * a < h * o
      ? g / o
      : h / a;
  }
  _isVisible() {
    const e = this.options.display;
    return e !== "auto" ? !!e : this.getMatchingVisibleMetas().length > 0;
  }
  _computeGridLineItems(e) {
    const s = this.axis,
      o = this.chart,
      a = this.options,
      { grid: c, position: d, border: h } = a,
      g = c.offset,
      b = this.isHorizontal(),
      _ = this.ticks.length + (g ? 1 : 0),
      $ = getTickMarkLength(c),
      _e = [],
      nt = h.setContext(this.getContext()),
      it = nt.display ? nt.width : 0,
      st = it / 2,
      et = function (bt) {
        return _alignPixel(o, bt, it);
      };
    let tt, rt, ot, at, lt, dt, ut, ft, ct, pt, mt, vt;
    if (d === "top")
      (tt = et(this.bottom)),
        (dt = this.bottom - $),
        (ft = tt - st),
        (pt = et(e.top) + st),
        (vt = e.bottom);
    else if (d === "bottom")
      (tt = et(this.top)),
        (pt = e.top),
        (vt = et(e.bottom) - st),
        (dt = tt + st),
        (ft = this.top + $);
    else if (d === "left")
      (tt = et(this.right)),
        (lt = this.right - $),
        (ut = tt - st),
        (ct = et(e.left) + st),
        (mt = e.right);
    else if (d === "right")
      (tt = et(this.left)),
        (ct = e.left),
        (mt = et(e.right) - st),
        (lt = tt + st),
        (ut = this.left + $);
    else if (s === "x") {
      if (d === "center") tt = et((e.top + e.bottom) / 2 + 0.5);
      else if (isObject(d)) {
        const bt = Object.keys(d)[0],
          kt = d[bt];
        tt = et(this.chart.scales[bt].getPixelForValue(kt));
      }
      (pt = e.top), (vt = e.bottom), (dt = tt + st), (ft = dt + $);
    } else if (s === "y") {
      if (d === "center") tt = et((e.left + e.right) / 2);
      else if (isObject(d)) {
        const bt = Object.keys(d)[0],
          kt = d[bt];
        tt = et(this.chart.scales[bt].getPixelForValue(kt));
      }
      (lt = tt - st), (ut = lt - $), (ct = e.left), (mt = e.right);
    }
    const wt = valueOrDefault(a.ticks.maxTicksLimit, _),
      xt = Math.max(1, Math.ceil(_ / wt));
    for (rt = 0; rt < _; rt += xt) {
      const bt = this.getContext(rt),
        kt = c.setContext(bt),
        ht = h.setContext(bt),
        gt = kt.lineWidth,
        yt = kt.color,
        At = ht.dash || [],
        Et = ht.dashOffset,
        Rt = kt.tickWidth,
        Ct = kt.tickColor,
        Mt = kt.tickBorderDash || [],
        Tt = kt.tickBorderDashOffset;
      (ot = getPixelForGridLine(this, rt, g)),
        ot !== void 0 &&
          ((at = _alignPixel(o, ot, gt)),
          b ? (lt = ut = ct = mt = at) : (dt = ft = pt = vt = at),
          _e.push({
            tx1: lt,
            ty1: dt,
            tx2: ut,
            ty2: ft,
            x1: ct,
            y1: pt,
            x2: mt,
            y2: vt,
            width: gt,
            color: yt,
            borderDash: At,
            borderDashOffset: Et,
            tickWidth: Rt,
            tickColor: Ct,
            tickBorderDash: Mt,
            tickBorderDashOffset: Tt,
          }));
    }
    return (this._ticksLength = _), (this._borderValue = tt), _e;
  }
  _computeLabelItems(e) {
    const s = this.axis,
      o = this.options,
      { position: a, ticks: c } = o,
      d = this.isHorizontal(),
      h = this.ticks,
      { align: g, crossAlign: b, padding: j, mirror: _ } = c,
      $ = getTickMarkLength(o.grid),
      _e = $ + j,
      nt = _ ? -j : _e,
      it = -toRadians(this.labelRotation),
      st = [];
    let et,
      tt,
      rt,
      ot,
      at,
      lt,
      dt,
      ut,
      ft,
      ct,
      pt,
      mt,
      vt = "middle";
    if (a === "top")
      (lt = this.bottom - nt), (dt = this._getXAxisLabelAlignment());
    else if (a === "bottom")
      (lt = this.top + nt), (dt = this._getXAxisLabelAlignment());
    else if (a === "left") {
      const xt = this._getYAxisLabelAlignment($);
      (dt = xt.textAlign), (at = xt.x);
    } else if (a === "right") {
      const xt = this._getYAxisLabelAlignment($);
      (dt = xt.textAlign), (at = xt.x);
    } else if (s === "x") {
      if (a === "center") lt = (e.top + e.bottom) / 2 + _e;
      else if (isObject(a)) {
        const xt = Object.keys(a)[0],
          bt = a[xt];
        lt = this.chart.scales[xt].getPixelForValue(bt) + _e;
      }
      dt = this._getXAxisLabelAlignment();
    } else if (s === "y") {
      if (a === "center") at = (e.left + e.right) / 2 - _e;
      else if (isObject(a)) {
        const xt = Object.keys(a)[0],
          bt = a[xt];
        at = this.chart.scales[xt].getPixelForValue(bt);
      }
      dt = this._getYAxisLabelAlignment($).textAlign;
    }
    s === "y" &&
      (g === "start" ? (vt = "top") : g === "end" && (vt = "bottom"));
    const wt = this._getLabelSizes();
    for (et = 0, tt = h.length; et < tt; ++et) {
      (rt = h[et]), (ot = rt.label);
      const xt = c.setContext(this.getContext(et));
      (ut = this.getPixelForTick(et) + c.labelOffset),
        (ft = this._resolveTickFontOptions(et)),
        (ct = ft.lineHeight),
        (pt = isArray(ot) ? ot.length : 1);
      const bt = pt / 2,
        kt = xt.color,
        ht = xt.textStrokeColor,
        gt = xt.textStrokeWidth;
      let yt = dt;
      d
        ? ((at = ut),
          dt === "inner" &&
            (et === tt - 1
              ? (yt = this.options.reverse ? "left" : "right")
              : et === 0
              ? (yt = this.options.reverse ? "right" : "left")
              : (yt = "center")),
          a === "top"
            ? b === "near" || it !== 0
              ? (mt = -pt * ct + ct / 2)
              : b === "center"
              ? (mt = -wt.highest.height / 2 - bt * ct + ct)
              : (mt = -wt.highest.height + ct / 2)
            : b === "near" || it !== 0
            ? (mt = ct / 2)
            : b === "center"
            ? (mt = wt.highest.height / 2 - bt * ct)
            : (mt = wt.highest.height - pt * ct),
          _ && (mt *= -1),
          it !== 0 && !xt.showLabelBackdrop && (at += (ct / 2) * Math.sin(it)))
        : ((lt = ut), (mt = ((1 - pt) * ct) / 2));
      let At;
      if (xt.showLabelBackdrop) {
        const Et = toPadding(xt.backdropPadding),
          Rt = wt.heights[et],
          Ct = wt.widths[et];
        let Mt = mt - Et.top,
          Tt = 0 - Et.left;
        switch (vt) {
          case "middle":
            Mt -= Rt / 2;
            break;
          case "bottom":
            Mt -= Rt;
            break;
        }
        switch (dt) {
          case "center":
            Tt -= Ct / 2;
            break;
          case "right":
            Tt -= Ct;
            break;
          case "inner":
            et === tt - 1 ? (Tt -= Ct) : et > 0 && (Tt -= Ct / 2);
            break;
        }
        At = {
          left: Tt,
          top: Mt,
          width: Ct + Et.width,
          height: Rt + Et.height,
          color: xt.backdropColor,
        };
      }
      st.push({
        label: ot,
        font: ft,
        textOffset: mt,
        options: {
          rotation: it,
          color: kt,
          strokeColor: ht,
          strokeWidth: gt,
          textAlign: yt,
          textBaseline: vt,
          translation: [at, lt],
          backdrop: At,
        },
      });
    }
    return st;
  }
  _getXAxisLabelAlignment() {
    const { position: e, ticks: s } = this.options;
    if (-toRadians(this.labelRotation)) return e === "top" ? "left" : "right";
    let a = "center";
    return (
      s.align === "start"
        ? (a = "left")
        : s.align === "end"
        ? (a = "right")
        : s.align === "inner" && (a = "inner"),
      a
    );
  }
  _getYAxisLabelAlignment(e) {
    const {
        position: s,
        ticks: { crossAlign: o, mirror: a, padding: c },
      } = this.options,
      d = this._getLabelSizes(),
      h = e + c,
      g = d.widest.width;
    let b, j;
    return (
      s === "left"
        ? a
          ? ((j = this.right + c),
            o === "near"
              ? (b = "left")
              : o === "center"
              ? ((b = "center"), (j += g / 2))
              : ((b = "right"), (j += g)))
          : ((j = this.right - h),
            o === "near"
              ? (b = "right")
              : o === "center"
              ? ((b = "center"), (j -= g / 2))
              : ((b = "left"), (j = this.left)))
        : s === "right"
        ? a
          ? ((j = this.left + c),
            o === "near"
              ? (b = "right")
              : o === "center"
              ? ((b = "center"), (j -= g / 2))
              : ((b = "left"), (j -= g)))
          : ((j = this.left + h),
            o === "near"
              ? (b = "left")
              : o === "center"
              ? ((b = "center"), (j += g / 2))
              : ((b = "right"), (j = this.right)))
        : (b = "right"),
      { textAlign: b, x: j }
    );
  }
  _computeLabelArea() {
    if (this.options.ticks.mirror) return;
    const e = this.chart,
      s = this.options.position;
    if (s === "left" || s === "right")
      return { top: 0, left: this.left, bottom: e.height, right: this.right };
    if (s === "top" || s === "bottom")
      return { top: this.top, left: 0, bottom: this.bottom, right: e.width };
  }
  drawBackground() {
    const {
      ctx: e,
      options: { backgroundColor: s },
      left: o,
      top: a,
      width: c,
      height: d,
    } = this;
    s && (e.save(), (e.fillStyle = s), e.fillRect(o, a, c, d), e.restore());
  }
  getLineWidthForValue(e) {
    const s = this.options.grid;
    if (!this._isVisible() || !s.display) return 0;
    const a = this.ticks.findIndex((c) => c.value === e);
    return a >= 0 ? s.setContext(this.getContext(a)).lineWidth : 0;
  }
  drawGrid(e) {
    const s = this.options.grid,
      o = this.ctx,
      a =
        this._gridLineItems ||
        (this._gridLineItems = this._computeGridLineItems(e));
    let c, d;
    const h = (g, b, j) => {
      !j.width ||
        !j.color ||
        (o.save(),
        (o.lineWidth = j.width),
        (o.strokeStyle = j.color),
        o.setLineDash(j.borderDash || []),
        (o.lineDashOffset = j.borderDashOffset),
        o.beginPath(),
        o.moveTo(g.x, g.y),
        o.lineTo(b.x, b.y),
        o.stroke(),
        o.restore());
    };
    if (s.display)
      for (c = 0, d = a.length; c < d; ++c) {
        const g = a[c];
        s.drawOnChartArea && h({ x: g.x1, y: g.y1 }, { x: g.x2, y: g.y2 }, g),
          s.drawTicks &&
            h(
              { x: g.tx1, y: g.ty1 },
              { x: g.tx2, y: g.ty2 },
              {
                color: g.tickColor,
                width: g.tickWidth,
                borderDash: g.tickBorderDash,
                borderDashOffset: g.tickBorderDashOffset,
              }
            );
      }
  }
  drawBorder() {
    const {
        chart: e,
        ctx: s,
        options: { border: o, grid: a },
      } = this,
      c = o.setContext(this.getContext()),
      d = o.display ? c.width : 0;
    if (!d) return;
    const h = a.setContext(this.getContext(0)).lineWidth,
      g = this._borderValue;
    let b, j, _, $;
    this.isHorizontal()
      ? ((b = _alignPixel(e, this.left, d) - d / 2),
        (j = _alignPixel(e, this.right, h) + h / 2),
        (_ = $ = g))
      : ((_ = _alignPixel(e, this.top, d) - d / 2),
        ($ = _alignPixel(e, this.bottom, h) + h / 2),
        (b = j = g)),
      s.save(),
      (s.lineWidth = c.width),
      (s.strokeStyle = c.color),
      s.beginPath(),
      s.moveTo(b, _),
      s.lineTo(j, $),
      s.stroke(),
      s.restore();
  }
  drawLabels(e) {
    if (!this.options.ticks.display) return;
    const o = this.ctx,
      a = this._computeLabelArea();
    a && clipArea(o, a);
    const c = this.getLabelItems(e);
    for (const d of c) {
      const h = d.options,
        g = d.font,
        b = d.label,
        j = d.textOffset;
      renderText(o, b, 0, j, g, h);
    }
    a && unclipArea(o);
  }
  drawTitle() {
    const {
      ctx: e,
      options: { position: s, title: o, reverse: a },
    } = this;
    if (!o.display) return;
    const c = toFont(o.font),
      d = toPadding(o.padding),
      h = o.align;
    let g = c.lineHeight / 2;
    s === "bottom" || s === "center" || isObject(s)
      ? ((g += d.bottom),
        isArray(o.text) && (g += c.lineHeight * (o.text.length - 1)))
      : (g += d.top);
    const {
      titleX: b,
      titleY: j,
      maxWidth: _,
      rotation: $,
    } = titleArgs(this, g, s, h);
    renderText(e, o.text, 0, 0, c, {
      color: o.color,
      maxWidth: _,
      rotation: $,
      textAlign: titleAlign(h, s, a),
      textBaseline: "middle",
      translation: [b, j],
    });
  }
  draw(e) {
    this._isVisible() &&
      (this.drawBackground(),
      this.drawGrid(e),
      this.drawBorder(),
      this.drawTitle(),
      this.drawLabels(e));
  }
  _layers() {
    const e = this.options,
      s = (e.ticks && e.ticks.z) || 0,
      o = valueOrDefault(e.grid && e.grid.z, -1),
      a = valueOrDefault(e.border && e.border.z, 0);
    return !this._isVisible() || this.draw !== Scale.prototype.draw
      ? [
          {
            z: s,
            draw: (c) => {
              this.draw(c);
            },
          },
        ]
      : [
          {
            z: o,
            draw: (c) => {
              this.drawBackground(), this.drawGrid(c), this.drawTitle();
            },
          },
          {
            z: a,
            draw: () => {
              this.drawBorder();
            },
          },
          {
            z: s,
            draw: (c) => {
              this.drawLabels(c);
            },
          },
        ];
  }
  getMatchingVisibleMetas(e) {
    const s = this.chart.getSortedVisibleDatasetMetas(),
      o = this.axis + "AxisID",
      a = [];
    let c, d;
    for (c = 0, d = s.length; c < d; ++c) {
      const h = s[c];
      h[o] === this.id && (!e || h.type === e) && a.push(h);
    }
    return a;
  }
  _resolveTickFontOptions(e) {
    const s = this.options.ticks.setContext(this.getContext(e));
    return toFont(s.font);
  }
  _maxDigits() {
    const e = this._resolveTickFontOptions(0).lineHeight;
    return (this.isHorizontal() ? this.width : this.height) / e;
  }
}
class TypedRegistry {
  constructor(e, s, o) {
    (this.type = e),
      (this.scope = s),
      (this.override = o),
      (this.items = Object.create(null));
  }
  isForType(e) {
    return Object.prototype.isPrototypeOf.call(
      this.type.prototype,
      e.prototype
    );
  }
  register(e) {
    const s = Object.getPrototypeOf(e);
    let o;
    isIChartComponent(s) && (o = this.register(s));
    const a = this.items,
      c = e.id,
      d = this.scope + "." + c;
    if (!c) throw new Error("class does not have id: " + e);
    return (
      c in a ||
        ((a[c] = e),
        registerDefaults(e, d, o),
        this.override && defaults.override(e.id, e.overrides)),
      d
    );
  }
  get(e) {
    return this.items[e];
  }
  unregister(e) {
    const s = this.items,
      o = e.id,
      a = this.scope;
    o in s && delete s[o],
      a &&
        o in defaults[a] &&
        (delete defaults[a][o], this.override && delete overrides[o]);
  }
}
function registerDefaults(i, e, s) {
  const o = merge(Object.create(null), [
    s ? defaults.get(s) : {},
    defaults.get(e),
    i.defaults,
  ]);
  defaults.set(e, o),
    i.defaultRoutes && routeDefaults(e, i.defaultRoutes),
    i.descriptors && defaults.describe(e, i.descriptors);
}
function routeDefaults(i, e) {
  Object.keys(e).forEach((s) => {
    const o = s.split("."),
      a = o.pop(),
      c = [i].concat(o).join("."),
      d = e[s].split("."),
      h = d.pop(),
      g = d.join(".");
    defaults.route(c, a, g, h);
  });
}
function isIChartComponent(i) {
  return "id" in i && "defaults" in i;
}
class Registry {
  constructor() {
    (this.controllers = new TypedRegistry(DatasetController, "datasets", !0)),
      (this.elements = new TypedRegistry(Element, "elements")),
      (this.plugins = new TypedRegistry(Object, "plugins")),
      (this.scales = new TypedRegistry(Scale, "scales")),
      (this._typedRegistries = [this.controllers, this.scales, this.elements]);
  }
  add(...e) {
    this._each("register", e);
  }
  remove(...e) {
    this._each("unregister", e);
  }
  addControllers(...e) {
    this._each("register", e, this.controllers);
  }
  addElements(...e) {
    this._each("register", e, this.elements);
  }
  addPlugins(...e) {
    this._each("register", e, this.plugins);
  }
  addScales(...e) {
    this._each("register", e, this.scales);
  }
  getController(e) {
    return this._get(e, this.controllers, "controller");
  }
  getElement(e) {
    return this._get(e, this.elements, "element");
  }
  getPlugin(e) {
    return this._get(e, this.plugins, "plugin");
  }
  getScale(e) {
    return this._get(e, this.scales, "scale");
  }
  removeControllers(...e) {
    this._each("unregister", e, this.controllers);
  }
  removeElements(...e) {
    this._each("unregister", e, this.elements);
  }
  removePlugins(...e) {
    this._each("unregister", e, this.plugins);
  }
  removeScales(...e) {
    this._each("unregister", e, this.scales);
  }
  _each(e, s, o) {
    [...s].forEach((a) => {
      const c = o || this._getRegistryForType(a);
      o || c.isForType(a) || (c === this.plugins && a.id)
        ? this._exec(e, c, a)
        : each(a, (d) => {
            const h = o || this._getRegistryForType(d);
            this._exec(e, h, d);
          });
    });
  }
  _exec(e, s, o) {
    const a = _capitalize(e);
    callback(o["before" + a], [], o), s[e](o), callback(o["after" + a], [], o);
  }
  _getRegistryForType(e) {
    for (let s = 0; s < this._typedRegistries.length; s++) {
      const o = this._typedRegistries[s];
      if (o.isForType(e)) return o;
    }
    return this.plugins;
  }
  _get(e, s, o) {
    const a = s.get(e);
    if (a === void 0)
      throw new Error('"' + e + '" is not a registered ' + o + ".");
    return a;
  }
}
var registry = new Registry();
class PluginService {
  constructor() {
    this._init = [];
  }
  notify(e, s, o, a) {
    s === "beforeInit" &&
      ((this._init = this._createDescriptors(e, !0)),
      this._notify(this._init, e, "install"));
    const c = a ? this._descriptors(e).filter(a) : this._descriptors(e),
      d = this._notify(c, e, s, o);
    return (
      s === "afterDestroy" &&
        (this._notify(c, e, "stop"), this._notify(this._init, e, "uninstall")),
      d
    );
  }
  _notify(e, s, o, a) {
    a = a || {};
    for (const c of e) {
      const d = c.plugin,
        h = d[o],
        g = [s, a, c.options];
      if (callback(h, g, d) === !1 && a.cancelable) return !1;
    }
    return !0;
  }
  invalidate() {
    isNullOrUndef(this._cache) ||
      ((this._oldCache = this._cache), (this._cache = void 0));
  }
  _descriptors(e) {
    if (this._cache) return this._cache;
    const s = (this._cache = this._createDescriptors(e));
    return this._notifyStateChanges(e), s;
  }
  _createDescriptors(e, s) {
    const o = e && e.config,
      a = valueOrDefault(o.options && o.options.plugins, {}),
      c = allPlugins(o);
    return a === !1 && !s ? [] : createDescriptors(e, c, a, s);
  }
  _notifyStateChanges(e) {
    const s = this._oldCache || [],
      o = this._cache,
      a = (c, d) =>
        c.filter((h) => !d.some((g) => h.plugin.id === g.plugin.id));
    this._notify(a(s, o), e, "stop"), this._notify(a(o, s), e, "start");
  }
}
function allPlugins(i) {
  const e = {},
    s = [],
    o = Object.keys(registry.plugins.items);
  for (let c = 0; c < o.length; c++) s.push(registry.getPlugin(o[c]));
  const a = i.plugins || [];
  for (let c = 0; c < a.length; c++) {
    const d = a[c];
    s.indexOf(d) === -1 && (s.push(d), (e[d.id] = !0));
  }
  return { plugins: s, localIds: e };
}
function getOpts(i, e) {
  return !e && i === !1 ? null : i === !0 ? {} : i;
}
function createDescriptors(i, { plugins: e, localIds: s }, o, a) {
  const c = [],
    d = i.getContext();
  for (const h of e) {
    const g = h.id,
      b = getOpts(o[g], a);
    b !== null &&
      c.push({
        plugin: h,
        options: pluginOpts(i.config, { plugin: h, local: s[g] }, b, d),
      });
  }
  return c;
}
function pluginOpts(i, { plugin: e, local: s }, o, a) {
  const c = i.pluginScopeKeys(e),
    d = i.getOptionScopes(o, c);
  return (
    s && e.defaults && d.push(e.defaults),
    i.createResolver(d, a, [""], { scriptable: !1, indexable: !1, allKeys: !0 })
  );
}
function getIndexAxis(i, e) {
  const s = defaults.datasets[i] || {};
  return (
    ((e.datasets || {})[i] || {}).indexAxis || e.indexAxis || s.indexAxis || "x"
  );
}
function getAxisFromDefaultScaleID(i, e) {
  let s = i;
  return (
    i === "_index_" ? (s = e) : i === "_value_" && (s = e === "x" ? "y" : "x"),
    s
  );
}
function getDefaultScaleIDFromAxis(i, e) {
  return i === e ? "_index_" : "_value_";
}
function idMatchesAxis(i) {
  if (i === "x" || i === "y" || i === "r") return i;
}
function axisFromPosition(i) {
  if (i === "top" || i === "bottom") return "x";
  if (i === "left" || i === "right") return "y";
}
function determineAxis(i, ...e) {
  if (idMatchesAxis(i)) return i;
  for (const s of e) {
    const o =
      s.axis ||
      axisFromPosition(s.position) ||
      (i.length > 1 && idMatchesAxis(i[0].toLowerCase()));
    if (o) return o;
  }
  throw new Error(
    `Cannot determine type of '${i}' axis. Please provide 'axis' or 'position' option.`
  );
}
function getAxisFromDataset(i, e, s) {
  if (s[e + "AxisID"] === i) return { axis: e };
}
function retrieveAxisFromDatasets(i, e) {
  if (e.data && e.data.datasets) {
    const s = e.data.datasets.filter((o) => o.xAxisID === i || o.yAxisID === i);
    if (s.length)
      return (
        getAxisFromDataset(i, "x", s[0]) || getAxisFromDataset(i, "y", s[0])
      );
  }
  return {};
}
function mergeScaleConfig(i, e) {
  const s = overrides[i.type] || { scales: {} },
    o = e.scales || {},
    a = getIndexAxis(i.type, e),
    c = Object.create(null);
  return (
    Object.keys(o).forEach((d) => {
      const h = o[d];
      if (!isObject(h))
        return console.error(`Invalid scale configuration for scale: ${d}`);
      if (h._proxy)
        return console.warn(
          `Ignoring resolver passed as options for scale: ${d}`
        );
      const g = determineAxis(
          d,
          h,
          retrieveAxisFromDatasets(d, i),
          defaults.scales[h.type]
        ),
        b = getDefaultScaleIDFromAxis(g, a),
        j = s.scales || {};
      c[d] = mergeIf(Object.create(null), [{ axis: g }, h, j[g], j[b]]);
    }),
    i.data.datasets.forEach((d) => {
      const h = d.type || i.type,
        g = d.indexAxis || getIndexAxis(h, e),
        j = (overrides[h] || {}).scales || {};
      Object.keys(j).forEach((_) => {
        const $ = getAxisFromDefaultScaleID(_, g),
          _e = d[$ + "AxisID"] || $;
        (c[_e] = c[_e] || Object.create(null)),
          mergeIf(c[_e], [{ axis: $ }, o[_e], j[_]]);
      });
    }),
    Object.keys(c).forEach((d) => {
      const h = c[d];
      mergeIf(h, [defaults.scales[h.type], defaults.scale]);
    }),
    c
  );
}
function initOptions(i) {
  const e = i.options || (i.options = {});
  (e.plugins = valueOrDefault(e.plugins, {})),
    (e.scales = mergeScaleConfig(i, e));
}
function initData(i) {
  return (
    (i = i || {}),
    (i.datasets = i.datasets || []),
    (i.labels = i.labels || []),
    i
  );
}
function initConfig(i) {
  return (i = i || {}), (i.data = initData(i.data)), initOptions(i), i;
}
const keyCache = new Map(),
  keysCached = new Set();
function cachedKeys(i, e) {
  let s = keyCache.get(i);
  return s || ((s = e()), keyCache.set(i, s), keysCached.add(s)), s;
}
const addIfFound = (i, e, s) => {
  const o = resolveObjectKey(e, s);
  o !== void 0 && i.add(o);
};
class Config {
  constructor(e) {
    (this._config = initConfig(e)),
      (this._scopeCache = new Map()),
      (this._resolverCache = new Map());
  }
  get platform() {
    return this._config.platform;
  }
  get type() {
    return this._config.type;
  }
  set type(e) {
    this._config.type = e;
  }
  get data() {
    return this._config.data;
  }
  set data(e) {
    this._config.data = initData(e);
  }
  get options() {
    return this._config.options;
  }
  set options(e) {
    this._config.options = e;
  }
  get plugins() {
    return this._config.plugins;
  }
  update() {
    const e = this._config;
    this.clearCache(), initOptions(e);
  }
  clearCache() {
    this._scopeCache.clear(), this._resolverCache.clear();
  }
  datasetScopeKeys(e) {
    return cachedKeys(e, () => [[`datasets.${e}`, ""]]);
  }
  datasetAnimationScopeKeys(e, s) {
    return cachedKeys(`${e}.transition.${s}`, () => [
      [`datasets.${e}.transitions.${s}`, `transitions.${s}`],
      [`datasets.${e}`, ""],
    ]);
  }
  datasetElementScopeKeys(e, s) {
    return cachedKeys(`${e}-${s}`, () => [
      [`datasets.${e}.elements.${s}`, `datasets.${e}`, `elements.${s}`, ""],
    ]);
  }
  pluginScopeKeys(e) {
    const s = e.id,
      o = this.type;
    return cachedKeys(`${o}-plugin-${s}`, () => [
      [`plugins.${s}`, ...(e.additionalOptionScopes || [])],
    ]);
  }
  _cachedScopes(e, s) {
    const o = this._scopeCache;
    let a = o.get(e);
    return (!a || s) && ((a = new Map()), o.set(e, a)), a;
  }
  getOptionScopes(e, s, o) {
    const { options: a, type: c } = this,
      d = this._cachedScopes(e, o),
      h = d.get(s);
    if (h) return h;
    const g = new Set();
    s.forEach((j) => {
      e && (g.add(e), j.forEach((_) => addIfFound(g, e, _))),
        j.forEach((_) => addIfFound(g, a, _)),
        j.forEach((_) => addIfFound(g, overrides[c] || {}, _)),
        j.forEach((_) => addIfFound(g, defaults, _)),
        j.forEach((_) => addIfFound(g, descriptors, _));
    });
    const b = Array.from(g);
    return (
      b.length === 0 && b.push(Object.create(null)),
      keysCached.has(s) && d.set(s, b),
      b
    );
  }
  chartOptionScopes() {
    const { options: e, type: s } = this;
    return [
      e,
      overrides[s] || {},
      defaults.datasets[s] || {},
      { type: s },
      defaults,
      descriptors,
    ];
  }
  resolveNamedOptions(e, s, o, a = [""]) {
    const c = { $shared: !0 },
      { resolver: d, subPrefixes: h } = getResolver(this._resolverCache, e, a);
    let g = d;
    if (needContext(d, s)) {
      (c.$shared = !1), (o = isFunction(o) ? o() : o);
      const b = this.createResolver(e, o, h);
      g = _attachContext(d, o, b);
    }
    for (const b of s) c[b] = g[b];
    return c;
  }
  createResolver(e, s, o = [""], a) {
    const { resolver: c } = getResolver(this._resolverCache, e, o);
    return isObject(s) ? _attachContext(c, s, void 0, a) : c;
  }
}
function getResolver(i, e, s) {
  let o = i.get(e);
  o || ((o = new Map()), i.set(e, o));
  const a = s.join();
  let c = o.get(a);
  return (
    c ||
      ((c = {
        resolver: _createResolver(e, s),
        subPrefixes: s.filter((h) => !h.toLowerCase().includes("hover")),
      }),
      o.set(a, c)),
    c
  );
}
const hasFunction = (i) =>
  isObject(i) && Object.getOwnPropertyNames(i).some((e) => isFunction(i[e]));
function needContext(i, e) {
  const { isScriptable: s, isIndexable: o } = _descriptors(i);
  for (const a of e) {
    const c = s(a),
      d = o(a),
      h = (d || c) && i[a];
    if ((c && (isFunction(h) || hasFunction(h))) || (d && isArray(h)))
      return !0;
  }
  return !1;
}
var version = "4.4.7";
const KNOWN_POSITIONS = ["top", "bottom", "left", "right", "chartArea"];
function positionIsHorizontal(i, e) {
  return (
    i === "top" ||
    i === "bottom" ||
    (KNOWN_POSITIONS.indexOf(i) === -1 && e === "x")
  );
}
function compare2Level(i, e) {
  return function (s, o) {
    return s[i] === o[i] ? s[e] - o[e] : s[i] - o[i];
  };
}
function onAnimationsComplete(i) {
  const e = i.chart,
    s = e.options.animation;
  e.notifyPlugins("afterRender"), callback(s && s.onComplete, [i], e);
}
function onAnimationProgress(i) {
  const e = i.chart,
    s = e.options.animation;
  callback(s && s.onProgress, [i], e);
}
function getCanvas(i) {
  return (
    _isDomSupported() && typeof i == "string"
      ? (i = document.getElementById(i))
      : i && i.length && (i = i[0]),
    i && i.canvas && (i = i.canvas),
    i
  );
}
const instances = {},
  getChart = (i) => {
    const e = getCanvas(i);
    return Object.values(instances)
      .filter((s) => s.canvas === e)
      .pop();
  };
function moveNumericKeys(i, e, s) {
  const o = Object.keys(i);
  for (const a of o) {
    const c = +a;
    if (c >= e) {
      const d = i[a];
      delete i[a], (s > 0 || c > e) && (i[c + s] = d);
    }
  }
}
function determineLastEvent(i, e, s, o) {
  return !s || i.type === "mouseout" ? null : o ? e : i;
}
function getSizeForArea(i, e, s) {
  return i.options.clip ? i[s] : e[s];
}
function getDatasetArea(i, e) {
  const { xScale: s, yScale: o } = i;
  return s && o
    ? {
        left: getSizeForArea(s, e, "left"),
        right: getSizeForArea(s, e, "right"),
        top: getSizeForArea(o, e, "top"),
        bottom: getSizeForArea(o, e, "bottom"),
      }
    : e;
}
var jt;
let Chart$2 =
  ((jt = class {
    static register(...e) {
      registry.add(...e), invalidatePlugins();
    }
    static unregister(...e) {
      registry.remove(...e), invalidatePlugins();
    }
    constructor(e, s) {
      const o = (this.config = new Config(s)),
        a = getCanvas(e),
        c = getChart(a);
      if (c)
        throw new Error(
          "Canvas is already in use. Chart with ID '" +
            c.id +
            "' must be destroyed before the canvas with ID '" +
            c.canvas.id +
            "' can be reused."
        );
      const d = o.createResolver(o.chartOptionScopes(), this.getContext());
      (this.platform = new (o.platform || _detectPlatform(a))()),
        this.platform.updateConfig(o);
      const h = this.platform.acquireContext(a, d.aspectRatio),
        g = h && h.canvas,
        b = g && g.height,
        j = g && g.width;
      if (
        ((this.id = uid()),
        (this.ctx = h),
        (this.canvas = g),
        (this.width = j),
        (this.height = b),
        (this._options = d),
        (this._aspectRatio = this.aspectRatio),
        (this._layers = []),
        (this._metasets = []),
        (this._stacks = void 0),
        (this.boxes = []),
        (this.currentDevicePixelRatio = void 0),
        (this.chartArea = void 0),
        (this._active = []),
        (this._lastEvent = void 0),
        (this._listeners = {}),
        (this._responsiveListeners = void 0),
        (this._sortedMetasets = []),
        (this.scales = {}),
        (this._plugins = new PluginService()),
        (this.$proxies = {}),
        (this._hiddenIndices = {}),
        (this.attached = !1),
        (this._animationsDisabled = void 0),
        (this.$context = void 0),
        (this._doResize = debounce((_) => this.update(_), d.resizeDelay || 0)),
        (this._dataChanges = []),
        (instances[this.id] = this),
        !h || !g)
      ) {
        console.error(
          "Failed to create chart: can't acquire context from the given item"
        );
        return;
      }
      animator.listen(this, "complete", onAnimationsComplete),
        animator.listen(this, "progress", onAnimationProgress),
        this._initialize(),
        this.attached && this.update();
    }
    get aspectRatio() {
      const {
        options: { aspectRatio: e, maintainAspectRatio: s },
        width: o,
        height: a,
        _aspectRatio: c,
      } = this;
      return isNullOrUndef(e) ? (s && c ? c : a ? o / a : null) : e;
    }
    get data() {
      return this.config.data;
    }
    set data(e) {
      this.config.data = e;
    }
    get options() {
      return this._options;
    }
    set options(e) {
      this.config.options = e;
    }
    get registry() {
      return registry;
    }
    _initialize() {
      return (
        this.notifyPlugins("beforeInit"),
        this.options.responsive
          ? this.resize()
          : retinaScale(this, this.options.devicePixelRatio),
        this.bindEvents(),
        this.notifyPlugins("afterInit"),
        this
      );
    }
    clear() {
      return clearCanvas(this.canvas, this.ctx), this;
    }
    stop() {
      return animator.stop(this), this;
    }
    resize(e, s) {
      animator.running(this)
        ? (this._resizeBeforeDraw = { width: e, height: s })
        : this._resize(e, s);
    }
    _resize(e, s) {
      const o = this.options,
        a = this.canvas,
        c = o.maintainAspectRatio && this.aspectRatio,
        d = this.platform.getMaximumSize(a, e, s, c),
        h = o.devicePixelRatio || this.platform.getDevicePixelRatio(),
        g = this.width ? "resize" : "attach";
      (this.width = d.width),
        (this.height = d.height),
        (this._aspectRatio = this.aspectRatio),
        retinaScale(this, h, !0) &&
          (this.notifyPlugins("resize", { size: d }),
          callback(o.onResize, [this, d], this),
          this.attached && this._doResize(g) && this.render());
    }
    ensureScalesHaveIDs() {
      const s = this.options.scales || {};
      each(s, (o, a) => {
        o.id = a;
      });
    }
    buildOrUpdateScales() {
      const e = this.options,
        s = e.scales,
        o = this.scales,
        a = Object.keys(o).reduce((d, h) => ((d[h] = !1), d), {});
      let c = [];
      s &&
        (c = c.concat(
          Object.keys(s).map((d) => {
            const h = s[d],
              g = determineAxis(d, h),
              b = g === "r",
              j = g === "x";
            return {
              options: h,
              dposition: b ? "chartArea" : j ? "bottom" : "left",
              dtype: b ? "radialLinear" : j ? "category" : "linear",
            };
          })
        )),
        each(c, (d) => {
          const h = d.options,
            g = h.id,
            b = determineAxis(g, h),
            j = valueOrDefault(h.type, d.dtype);
          (h.position === void 0 ||
            positionIsHorizontal(h.position, b) !==
              positionIsHorizontal(d.dposition)) &&
            (h.position = d.dposition),
            (a[g] = !0);
          let _ = null;
          if (g in o && o[g].type === j) _ = o[g];
          else {
            const $ = registry.getScale(j);
            (_ = new $({ id: g, type: j, ctx: this.ctx, chart: this })),
              (o[_.id] = _);
          }
          _.init(h, e);
        }),
        each(a, (d, h) => {
          d || delete o[h];
        }),
        each(o, (d) => {
          layouts.configure(this, d, d.options), layouts.addBox(this, d);
        });
    }
    _updateMetasets() {
      const e = this._metasets,
        s = this.data.datasets.length,
        o = e.length;
      if ((e.sort((a, c) => a.index - c.index), o > s)) {
        for (let a = s; a < o; ++a) this._destroyDatasetMeta(a);
        e.splice(s, o - s);
      }
      this._sortedMetasets = e.slice(0).sort(compare2Level("order", "index"));
    }
    _removeUnreferencedMetasets() {
      const {
        _metasets: e,
        data: { datasets: s },
      } = this;
      e.length > s.length && delete this._stacks,
        e.forEach((o, a) => {
          s.filter((c) => c === o._dataset).length === 0 &&
            this._destroyDatasetMeta(a);
        });
    }
    buildOrUpdateControllers() {
      const e = [],
        s = this.data.datasets;
      let o, a;
      for (
        this._removeUnreferencedMetasets(), o = 0, a = s.length;
        o < a;
        o++
      ) {
        const c = s[o];
        let d = this.getDatasetMeta(o);
        const h = c.type || this.config.type;
        if (
          (d.type &&
            d.type !== h &&
            (this._destroyDatasetMeta(o), (d = this.getDatasetMeta(o))),
          (d.type = h),
          (d.indexAxis = c.indexAxis || getIndexAxis(h, this.options)),
          (d.order = c.order || 0),
          (d.index = o),
          (d.label = "" + c.label),
          (d.visible = this.isDatasetVisible(o)),
          d.controller)
        )
          d.controller.updateIndex(o), d.controller.linkScales();
        else {
          const g = registry.getController(h),
            { datasetElementType: b, dataElementType: j } =
              defaults.datasets[h];
          Object.assign(g, {
            dataElementType: registry.getElement(j),
            datasetElementType: b && registry.getElement(b),
          }),
            (d.controller = new g(this, o)),
            e.push(d.controller);
        }
      }
      return this._updateMetasets(), e;
    }
    _resetElements() {
      each(
        this.data.datasets,
        (e, s) => {
          this.getDatasetMeta(s).controller.reset();
        },
        this
      );
    }
    reset() {
      this._resetElements(), this.notifyPlugins("reset");
    }
    update(e) {
      const s = this.config;
      s.update();
      const o = (this._options = s.createResolver(
          s.chartOptionScopes(),
          this.getContext()
        )),
        a = (this._animationsDisabled = !o.animation);
      if (
        (this._updateScales(),
        this._checkEventBindings(),
        this._updateHiddenIndices(),
        this._plugins.invalidate(),
        this.notifyPlugins("beforeUpdate", { mode: e, cancelable: !0 }) === !1)
      )
        return;
      const c = this.buildOrUpdateControllers();
      this.notifyPlugins("beforeElementsUpdate");
      let d = 0;
      for (let b = 0, j = this.data.datasets.length; b < j; b++) {
        const { controller: _ } = this.getDatasetMeta(b),
          $ = !a && c.indexOf(_) === -1;
        _.buildOrUpdateElements($), (d = Math.max(+_.getMaxOverflow(), d));
      }
      (d = this._minPadding = o.layout.autoPadding ? d : 0),
        this._updateLayout(d),
        a ||
          each(c, (b) => {
            b.reset();
          }),
        this._updateDatasets(e),
        this.notifyPlugins("afterUpdate", { mode: e }),
        this._layers.sort(compare2Level("z", "_idx"));
      const { _active: h, _lastEvent: g } = this;
      g
        ? this._eventHandler(g, !0)
        : h.length && this._updateHoverStyles(h, h, !0),
        this.render();
    }
    _updateScales() {
      each(this.scales, (e) => {
        layouts.removeBox(this, e);
      }),
        this.ensureScalesHaveIDs(),
        this.buildOrUpdateScales();
    }
    _checkEventBindings() {
      const e = this.options,
        s = new Set(Object.keys(this._listeners)),
        o = new Set(e.events);
      (!setsEqual(s, o) || !!this._responsiveListeners !== e.responsive) &&
        (this.unbindEvents(), this.bindEvents());
    }
    _updateHiddenIndices() {
      const { _hiddenIndices: e } = this,
        s = this._getUniformDataChanges() || [];
      for (const { method: o, start: a, count: c } of s) {
        const d = o === "_removeElements" ? -c : c;
        moveNumericKeys(e, a, d);
      }
    }
    _getUniformDataChanges() {
      const e = this._dataChanges;
      if (!e || !e.length) return;
      this._dataChanges = [];
      const s = this.data.datasets.length,
        o = (c) =>
          new Set(
            e
              .filter((d) => d[0] === c)
              .map((d, h) => h + "," + d.splice(1).join(","))
          ),
        a = o(0);
      for (let c = 1; c < s; c++) if (!setsEqual(a, o(c))) return;
      return Array.from(a)
        .map((c) => c.split(","))
        .map((c) => ({ method: c[1], start: +c[2], count: +c[3] }));
    }
    _updateLayout(e) {
      if (this.notifyPlugins("beforeLayout", { cancelable: !0 }) === !1) return;
      layouts.update(this, this.width, this.height, e);
      const s = this.chartArea,
        o = s.width <= 0 || s.height <= 0;
      (this._layers = []),
        each(
          this.boxes,
          (a) => {
            (o && a.position === "chartArea") ||
              (a.configure && a.configure(), this._layers.push(...a._layers()));
          },
          this
        ),
        this._layers.forEach((a, c) => {
          a._idx = c;
        }),
        this.notifyPlugins("afterLayout");
    }
    _updateDatasets(e) {
      if (
        this.notifyPlugins("beforeDatasetsUpdate", {
          mode: e,
          cancelable: !0,
        }) !== !1
      ) {
        for (let s = 0, o = this.data.datasets.length; s < o; ++s)
          this.getDatasetMeta(s).controller.configure();
        for (let s = 0, o = this.data.datasets.length; s < o; ++s)
          this._updateDataset(s, isFunction(e) ? e({ datasetIndex: s }) : e);
        this.notifyPlugins("afterDatasetsUpdate", { mode: e });
      }
    }
    _updateDataset(e, s) {
      const o = this.getDatasetMeta(e),
        a = { meta: o, index: e, mode: s, cancelable: !0 };
      this.notifyPlugins("beforeDatasetUpdate", a) !== !1 &&
        (o.controller._update(s),
        (a.cancelable = !1),
        this.notifyPlugins("afterDatasetUpdate", a));
    }
    render() {
      this.notifyPlugins("beforeRender", { cancelable: !0 }) !== !1 &&
        (animator.has(this)
          ? this.attached && !animator.running(this) && animator.start(this)
          : (this.draw(), onAnimationsComplete({ chart: this })));
    }
    draw() {
      let e;
      if (this._resizeBeforeDraw) {
        const { width: o, height: a } = this._resizeBeforeDraw;
        (this._resizeBeforeDraw = null), this._resize(o, a);
      }
      if (
        (this.clear(),
        this.width <= 0 ||
          this.height <= 0 ||
          this.notifyPlugins("beforeDraw", { cancelable: !0 }) === !1)
      )
        return;
      const s = this._layers;
      for (e = 0; e < s.length && s[e].z <= 0; ++e) s[e].draw(this.chartArea);
      for (this._drawDatasets(); e < s.length; ++e) s[e].draw(this.chartArea);
      this.notifyPlugins("afterDraw");
    }
    _getSortedDatasetMetas(e) {
      const s = this._sortedMetasets,
        o = [];
      let a, c;
      for (a = 0, c = s.length; a < c; ++a) {
        const d = s[a];
        (!e || d.visible) && o.push(d);
      }
      return o;
    }
    getSortedVisibleDatasetMetas() {
      return this._getSortedDatasetMetas(!0);
    }
    _drawDatasets() {
      if (this.notifyPlugins("beforeDatasetsDraw", { cancelable: !0 }) === !1)
        return;
      const e = this.getSortedVisibleDatasetMetas();
      for (let s = e.length - 1; s >= 0; --s) this._drawDataset(e[s]);
      this.notifyPlugins("afterDatasetsDraw");
    }
    _drawDataset(e) {
      const s = this.ctx,
        o = e._clip,
        a = !o.disabled,
        c = getDatasetArea(e, this.chartArea),
        d = { meta: e, index: e.index, cancelable: !0 };
      this.notifyPlugins("beforeDatasetDraw", d) !== !1 &&
        (a &&
          clipArea(s, {
            left: o.left === !1 ? 0 : c.left - o.left,
            right: o.right === !1 ? this.width : c.right + o.right,
            top: o.top === !1 ? 0 : c.top - o.top,
            bottom: o.bottom === !1 ? this.height : c.bottom + o.bottom,
          }),
        e.controller.draw(),
        a && unclipArea(s),
        (d.cancelable = !1),
        this.notifyPlugins("afterDatasetDraw", d));
    }
    isPointInArea(e) {
      return _isPointInArea(e, this.chartArea, this._minPadding);
    }
    getElementsAtEventForMode(e, s, o, a) {
      const c = Interaction.modes[s];
      return typeof c == "function" ? c(this, e, o, a) : [];
    }
    getDatasetMeta(e) {
      const s = this.data.datasets[e],
        o = this._metasets;
      let a = o.filter((c) => c && c._dataset === s).pop();
      return (
        a ||
          ((a = {
            type: null,
            data: [],
            dataset: null,
            controller: null,
            hidden: null,
            xAxisID: null,
            yAxisID: null,
            order: (s && s.order) || 0,
            index: e,
            _dataset: s,
            _parsed: [],
            _sorted: !1,
          }),
          o.push(a)),
        a
      );
    }
    getContext() {
      return (
        this.$context ||
        (this.$context = createContext(null, { chart: this, type: "chart" }))
      );
    }
    getVisibleDatasetCount() {
      return this.getSortedVisibleDatasetMetas().length;
    }
    isDatasetVisible(e) {
      const s = this.data.datasets[e];
      if (!s) return !1;
      const o = this.getDatasetMeta(e);
      return typeof o.hidden == "boolean" ? !o.hidden : !s.hidden;
    }
    setDatasetVisibility(e, s) {
      const o = this.getDatasetMeta(e);
      o.hidden = !s;
    }
    toggleDataVisibility(e) {
      this._hiddenIndices[e] = !this._hiddenIndices[e];
    }
    getDataVisibility(e) {
      return !this._hiddenIndices[e];
    }
    _updateVisibility(e, s, o) {
      const a = o ? "show" : "hide",
        c = this.getDatasetMeta(e),
        d = c.controller._resolveAnimations(void 0, a);
      defined(s)
        ? ((c.data[s].hidden = !o), this.update())
        : (this.setDatasetVisibility(e, o),
          d.update(c, { visible: o }),
          this.update((h) => (h.datasetIndex === e ? a : void 0)));
    }
    hide(e, s) {
      this._updateVisibility(e, s, !1);
    }
    show(e, s) {
      this._updateVisibility(e, s, !0);
    }
    _destroyDatasetMeta(e) {
      const s = this._metasets[e];
      s && s.controller && s.controller._destroy(), delete this._metasets[e];
    }
    _stop() {
      let e, s;
      for (
        this.stop(),
          animator.remove(this),
          e = 0,
          s = this.data.datasets.length;
        e < s;
        ++e
      )
        this._destroyDatasetMeta(e);
    }
    destroy() {
      this.notifyPlugins("beforeDestroy");
      const { canvas: e, ctx: s } = this;
      this._stop(),
        this.config.clearCache(),
        e &&
          (this.unbindEvents(),
          clearCanvas(e, s),
          this.platform.releaseContext(s),
          (this.canvas = null),
          (this.ctx = null)),
        delete instances[this.id],
        this.notifyPlugins("afterDestroy");
    }
    toBase64Image(...e) {
      return this.canvas.toDataURL(...e);
    }
    bindEvents() {
      this.bindUserEvents(),
        this.options.responsive
          ? this.bindResponsiveEvents()
          : (this.attached = !0);
    }
    bindUserEvents() {
      const e = this._listeners,
        s = this.platform,
        o = (c, d) => {
          s.addEventListener(this, c, d), (e[c] = d);
        },
        a = (c, d, h) => {
          (c.offsetX = d), (c.offsetY = h), this._eventHandler(c);
        };
      each(this.options.events, (c) => o(c, a));
    }
    bindResponsiveEvents() {
      this._responsiveListeners || (this._responsiveListeners = {});
      const e = this._responsiveListeners,
        s = this.platform,
        o = (g, b) => {
          s.addEventListener(this, g, b), (e[g] = b);
        },
        a = (g, b) => {
          e[g] && (s.removeEventListener(this, g, b), delete e[g]);
        },
        c = (g, b) => {
          this.canvas && this.resize(g, b);
        };
      let d;
      const h = () => {
        a("attach", h),
          (this.attached = !0),
          this.resize(),
          o("resize", c),
          o("detach", d);
      };
      (d = () => {
        (this.attached = !1),
          a("resize", c),
          this._stop(),
          this._resize(0, 0),
          o("attach", h);
      }),
        s.isAttached(this.canvas) ? h() : d();
    }
    unbindEvents() {
      each(this._listeners, (e, s) => {
        this.platform.removeEventListener(this, s, e);
      }),
        (this._listeners = {}),
        each(this._responsiveListeners, (e, s) => {
          this.platform.removeEventListener(this, s, e);
        }),
        (this._responsiveListeners = void 0);
    }
    updateHoverStyle(e, s, o) {
      const a = o ? "set" : "remove";
      let c, d, h, g;
      for (
        s === "dataset" &&
          ((c = this.getDatasetMeta(e[0].datasetIndex)),
          c.controller["_" + a + "DatasetHoverStyle"]()),
          h = 0,
          g = e.length;
        h < g;
        ++h
      ) {
        d = e[h];
        const b = d && this.getDatasetMeta(d.datasetIndex).controller;
        b && b[a + "HoverStyle"](d.element, d.datasetIndex, d.index);
      }
    }
    getActiveElements() {
      return this._active || [];
    }
    setActiveElements(e) {
      const s = this._active || [],
        o = e.map(({ datasetIndex: c, index: d }) => {
          const h = this.getDatasetMeta(c);
          if (!h) throw new Error("No dataset found at index " + c);
          return { datasetIndex: c, element: h.data[d], index: d };
        });
      !_elementsEqual(o, s) &&
        ((this._active = o),
        (this._lastEvent = null),
        this._updateHoverStyles(o, s));
    }
    notifyPlugins(e, s, o) {
      return this._plugins.notify(this, e, s, o);
    }
    isPluginEnabled(e) {
      return this._plugins._cache.filter((s) => s.plugin.id === e).length === 1;
    }
    _updateHoverStyles(e, s, o) {
      const a = this.options.hover,
        c = (g, b) =>
          g.filter(
            (j) =>
              !b.some(
                (_) => j.datasetIndex === _.datasetIndex && j.index === _.index
              )
          ),
        d = c(s, e),
        h = o ? e : c(e, s);
      d.length && this.updateHoverStyle(d, a.mode, !1),
        h.length && a.mode && this.updateHoverStyle(h, a.mode, !0);
    }
    _eventHandler(e, s) {
      const o = {
          event: e,
          replay: s,
          cancelable: !0,
          inChartArea: this.isPointInArea(e),
        },
        a = (d) =>
          (d.options.events || this.options.events).includes(e.native.type);
      if (this.notifyPlugins("beforeEvent", o, a) === !1) return;
      const c = this._handleEvent(e, s, o.inChartArea);
      return (
        (o.cancelable = !1),
        this.notifyPlugins("afterEvent", o, a),
        (c || o.changed) && this.render(),
        this
      );
    }
    _handleEvent(e, s, o) {
      const { _active: a = [], options: c } = this,
        d = s,
        h = this._getActiveElements(e, a, o, d),
        g = _isClickEvent(e),
        b = determineLastEvent(e, this._lastEvent, o, g);
      o &&
        ((this._lastEvent = null),
        callback(c.onHover, [e, h, this], this),
        g && callback(c.onClick, [e, h, this], this));
      const j = !_elementsEqual(h, a);
      return (
        (j || s) && ((this._active = h), this._updateHoverStyles(h, a, s)),
        (this._lastEvent = b),
        j
      );
    }
    _getActiveElements(e, s, o, a) {
      if (e.type === "mouseout") return [];
      if (!o) return s;
      const c = this.options.hover;
      return this.getElementsAtEventForMode(e, c.mode, c, a);
    }
  }),
  St(jt, "defaults", defaults),
  St(jt, "instances", instances),
  St(jt, "overrides", overrides),
  St(jt, "registry", registry),
  St(jt, "version", version),
  St(jt, "getChart", getChart),
  jt);
function invalidatePlugins() {
  return each(Chart$2.instances, (i) => i._plugins.invalidate());
}
function clipArc(i, e, s) {
  const {
    startAngle: o,
    pixelMargin: a,
    x: c,
    y: d,
    outerRadius: h,
    innerRadius: g,
  } = e;
  let b = a / h;
  i.beginPath(),
    i.arc(c, d, h, o - b, s + b),
    g > a
      ? ((b = a / g), i.arc(c, d, g, s + b, o - b, !0))
      : i.arc(c, d, a, s + HALF_PI, o - HALF_PI),
    i.closePath(),
    i.clip();
}
function toRadiusCorners(i) {
  return _readValueToProps(i, [
    "outerStart",
    "outerEnd",
    "innerStart",
    "innerEnd",
  ]);
}
function parseBorderRadius$1(i, e, s, o) {
  const a = toRadiusCorners(i.options.borderRadius),
    c = (s - e) / 2,
    d = Math.min(c, (o * e) / 2),
    h = (g) => {
      const b = ((s - Math.min(c, g)) * o) / 2;
      return _limitValue(g, 0, Math.min(c, b));
    };
  return {
    outerStart: h(a.outerStart),
    outerEnd: h(a.outerEnd),
    innerStart: _limitValue(a.innerStart, 0, d),
    innerEnd: _limitValue(a.innerEnd, 0, d),
  };
}
function rThetaToXY(i, e, s, o) {
  return { x: s + i * Math.cos(e), y: o + i * Math.sin(e) };
}
function pathArc(i, e, s, o, a, c) {
  const { x: d, y: h, startAngle: g, pixelMargin: b, innerRadius: j } = e,
    _ = Math.max(e.outerRadius + o + s - b, 0),
    $ = j > 0 ? j + o + s + b : 0;
  let _e = 0;
  const nt = a - g;
  if (o) {
    const xt = j > 0 ? j - o : 0,
      bt = _ > 0 ? _ - o : 0,
      kt = (xt + bt) / 2,
      ht = kt !== 0 ? (nt * kt) / (kt + o) : nt;
    _e = (nt - ht) / 2;
  }
  const it = Math.max(0.001, nt * _ - s / PI) / _,
    st = (nt - it) / 2,
    et = g + st + _e,
    tt = a - st - _e,
    {
      outerStart: rt,
      outerEnd: ot,
      innerStart: at,
      innerEnd: lt,
    } = parseBorderRadius$1(e, $, _, tt - et),
    dt = _ - rt,
    ut = _ - ot,
    ft = et + rt / dt,
    ct = tt - ot / ut,
    pt = $ + at,
    mt = $ + lt,
    vt = et + at / pt,
    wt = tt - lt / mt;
  if ((i.beginPath(), c)) {
    const xt = (ft + ct) / 2;
    if ((i.arc(d, h, _, ft, xt), i.arc(d, h, _, xt, ct), ot > 0)) {
      const gt = rThetaToXY(ut, ct, d, h);
      i.arc(gt.x, gt.y, ot, ct, tt + HALF_PI);
    }
    const bt = rThetaToXY(mt, tt, d, h);
    if ((i.lineTo(bt.x, bt.y), lt > 0)) {
      const gt = rThetaToXY(mt, wt, d, h);
      i.arc(gt.x, gt.y, lt, tt + HALF_PI, wt + Math.PI);
    }
    const kt = (tt - lt / $ + (et + at / $)) / 2;
    if (
      (i.arc(d, h, $, tt - lt / $, kt, !0),
      i.arc(d, h, $, kt, et + at / $, !0),
      at > 0)
    ) {
      const gt = rThetaToXY(pt, vt, d, h);
      i.arc(gt.x, gt.y, at, vt + Math.PI, et - HALF_PI);
    }
    const ht = rThetaToXY(dt, et, d, h);
    if ((i.lineTo(ht.x, ht.y), rt > 0)) {
      const gt = rThetaToXY(dt, ft, d, h);
      i.arc(gt.x, gt.y, rt, et - HALF_PI, ft);
    }
  } else {
    i.moveTo(d, h);
    const xt = Math.cos(ft) * _ + d,
      bt = Math.sin(ft) * _ + h;
    i.lineTo(xt, bt);
    const kt = Math.cos(ct) * _ + d,
      ht = Math.sin(ct) * _ + h;
    i.lineTo(kt, ht);
  }
  i.closePath();
}
function drawArc(i, e, s, o, a) {
  const { fullCircles: c, startAngle: d, circumference: h } = e;
  let g = e.endAngle;
  if (c) {
    pathArc(i, e, s, o, g, a);
    for (let b = 0; b < c; ++b) i.fill();
    isNaN(h) || (g = d + (h % TAU || TAU));
  }
  return pathArc(i, e, s, o, g, a), i.fill(), g;
}
function drawBorder(i, e, s, o, a) {
  const { fullCircles: c, startAngle: d, circumference: h, options: g } = e,
    {
      borderWidth: b,
      borderJoinStyle: j,
      borderDash: _,
      borderDashOffset: $,
    } = g,
    _e = g.borderAlign === "inner";
  if (!b) return;
  i.setLineDash(_ || []),
    (i.lineDashOffset = $),
    _e
      ? ((i.lineWidth = b * 2), (i.lineJoin = j || "round"))
      : ((i.lineWidth = b), (i.lineJoin = j || "bevel"));
  let nt = e.endAngle;
  if (c) {
    pathArc(i, e, s, o, nt, a);
    for (let it = 0; it < c; ++it) i.stroke();
    isNaN(h) || (nt = d + (h % TAU || TAU));
  }
  _e && clipArc(i, e, nt), c || (pathArc(i, e, s, o, nt, a), i.stroke());
}
class ArcElement extends Element {
  constructor(s) {
    super();
    St(this, "circumference");
    St(this, "endAngle");
    St(this, "fullCircles");
    St(this, "innerRadius");
    St(this, "outerRadius");
    St(this, "pixelMargin");
    St(this, "startAngle");
    (this.options = void 0),
      (this.circumference = void 0),
      (this.startAngle = void 0),
      (this.endAngle = void 0),
      (this.innerRadius = void 0),
      (this.outerRadius = void 0),
      (this.pixelMargin = 0),
      (this.fullCircles = 0),
      s && Object.assign(this, s);
  }
  inRange(s, o, a) {
    const c = this.getProps(["x", "y"], a),
      { angle: d, distance: h } = getAngleFromPoint(c, { x: s, y: o }),
      {
        startAngle: g,
        endAngle: b,
        innerRadius: j,
        outerRadius: _,
        circumference: $,
      } = this.getProps(
        [
          "startAngle",
          "endAngle",
          "innerRadius",
          "outerRadius",
          "circumference",
        ],
        a
      ),
      _e = (this.options.spacing + this.options.borderWidth) / 2,
      nt = valueOrDefault($, b - g),
      it = _angleBetween(d, g, b) && g !== b,
      st = nt >= TAU || it,
      et = _isBetween(h, j + _e, _ + _e);
    return st && et;
  }
  getCenterPoint(s) {
    const {
        x: o,
        y: a,
        startAngle: c,
        endAngle: d,
        innerRadius: h,
        outerRadius: g,
      } = this.getProps(
        ["x", "y", "startAngle", "endAngle", "innerRadius", "outerRadius"],
        s
      ),
      { offset: b, spacing: j } = this.options,
      _ = (c + d) / 2,
      $ = (h + g + j + b) / 2;
    return { x: o + Math.cos(_) * $, y: a + Math.sin(_) * $ };
  }
  tooltipPosition(s) {
    return this.getCenterPoint(s);
  }
  draw(s) {
    const { options: o, circumference: a } = this,
      c = (o.offset || 0) / 4,
      d = (o.spacing || 0) / 2,
      h = o.circular;
    if (
      ((this.pixelMargin = o.borderAlign === "inner" ? 0.33 : 0),
      (this.fullCircles = a > TAU ? Math.floor(a / TAU) : 0),
      a === 0 || this.innerRadius < 0 || this.outerRadius < 0)
    )
      return;
    s.save();
    const g = (this.startAngle + this.endAngle) / 2;
    s.translate(Math.cos(g) * c, Math.sin(g) * c);
    const b = 1 - Math.sin(Math.min(PI, a || 0)),
      j = c * b;
    (s.fillStyle = o.backgroundColor),
      (s.strokeStyle = o.borderColor),
      drawArc(s, this, j, d, h),
      drawBorder(s, this, j, d, h),
      s.restore();
  }
}
St(ArcElement, "id", "arc"),
  St(ArcElement, "defaults", {
    borderAlign: "center",
    borderColor: "#fff",
    borderDash: [],
    borderDashOffset: 0,
    borderJoinStyle: void 0,
    borderRadius: 0,
    borderWidth: 2,
    offset: 0,
    spacing: 0,
    angle: void 0,
    circular: !0,
  }),
  St(ArcElement, "defaultRoutes", { backgroundColor: "backgroundColor" }),
  St(ArcElement, "descriptors", {
    _scriptable: !0,
    _indexable: (s) => s !== "borderDash",
  });
const getBoxSize = (i, e) => {
    let { boxHeight: s = e, boxWidth: o = e } = i;
    return (
      i.usePointStyle &&
        ((s = Math.min(s, e)), (o = i.pointStyleWidth || Math.min(o, e))),
      { boxWidth: o, boxHeight: s, itemHeight: Math.max(e, s) }
    );
  },
  itemsEqual = (i, e) =>
    i !== null &&
    e !== null &&
    i.datasetIndex === e.datasetIndex &&
    i.index === e.index;
class Legend extends Element {
  constructor(e) {
    super(),
      (this._added = !1),
      (this.legendHitBoxes = []),
      (this._hoveredItem = null),
      (this.doughnutMode = !1),
      (this.chart = e.chart),
      (this.options = e.options),
      (this.ctx = e.ctx),
      (this.legendItems = void 0),
      (this.columnSizes = void 0),
      (this.lineWidths = void 0),
      (this.maxHeight = void 0),
      (this.maxWidth = void 0),
      (this.top = void 0),
      (this.bottom = void 0),
      (this.left = void 0),
      (this.right = void 0),
      (this.height = void 0),
      (this.width = void 0),
      (this._margins = void 0),
      (this.position = void 0),
      (this.weight = void 0),
      (this.fullSize = void 0);
  }
  update(e, s, o) {
    (this.maxWidth = e),
      (this.maxHeight = s),
      (this._margins = o),
      this.setDimensions(),
      this.buildLabels(),
      this.fit();
  }
  setDimensions() {
    this.isHorizontal()
      ? ((this.width = this.maxWidth),
        (this.left = this._margins.left),
        (this.right = this.width))
      : ((this.height = this.maxHeight),
        (this.top = this._margins.top),
        (this.bottom = this.height));
  }
  buildLabels() {
    const e = this.options.labels || {};
    let s = callback(e.generateLabels, [this.chart], this) || [];
    e.filter && (s = s.filter((o) => e.filter(o, this.chart.data))),
      e.sort && (s = s.sort((o, a) => e.sort(o, a, this.chart.data))),
      this.options.reverse && s.reverse(),
      (this.legendItems = s);
  }
  fit() {
    const { options: e, ctx: s } = this;
    if (!e.display) {
      this.width = this.height = 0;
      return;
    }
    const o = e.labels,
      a = toFont(o.font),
      c = a.size,
      d = this._computeTitleHeight(),
      { boxWidth: h, itemHeight: g } = getBoxSize(o, c);
    let b, j;
    (s.font = a.string),
      this.isHorizontal()
        ? ((b = this.maxWidth), (j = this._fitRows(d, c, h, g) + 10))
        : ((j = this.maxHeight), (b = this._fitCols(d, a, h, g) + 10)),
      (this.width = Math.min(b, e.maxWidth || this.maxWidth)),
      (this.height = Math.min(j, e.maxHeight || this.maxHeight));
  }
  _fitRows(e, s, o, a) {
    const {
        ctx: c,
        maxWidth: d,
        options: {
          labels: { padding: h },
        },
      } = this,
      g = (this.legendHitBoxes = []),
      b = (this.lineWidths = [0]),
      j = a + h;
    let _ = e;
    (c.textAlign = "left"), (c.textBaseline = "middle");
    let $ = -1,
      _e = -j;
    return (
      this.legendItems.forEach((nt, it) => {
        const st = o + s / 2 + c.measureText(nt.text).width;
        (it === 0 || b[b.length - 1] + st + 2 * h > d) &&
          ((_ += j), (b[b.length - (it > 0 ? 0 : 1)] = 0), (_e += j), $++),
          (g[it] = { left: 0, top: _e, row: $, width: st, height: a }),
          (b[b.length - 1] += st + h);
      }),
      _
    );
  }
  _fitCols(e, s, o, a) {
    const {
        ctx: c,
        maxHeight: d,
        options: {
          labels: { padding: h },
        },
      } = this,
      g = (this.legendHitBoxes = []),
      b = (this.columnSizes = []),
      j = d - e;
    let _ = h,
      $ = 0,
      _e = 0,
      nt = 0,
      it = 0;
    return (
      this.legendItems.forEach((st, et) => {
        const { itemWidth: tt, itemHeight: rt } = calculateItemSize(
          o,
          s,
          c,
          st,
          a
        );
        et > 0 &&
          _e + rt + 2 * h > j &&
          ((_ += $ + h),
          b.push({ width: $, height: _e }),
          (nt += $ + h),
          it++,
          ($ = _e = 0)),
          (g[et] = { left: nt, top: _e, col: it, width: tt, height: rt }),
          ($ = Math.max($, tt)),
          (_e += rt + h);
      }),
      (_ += $),
      b.push({ width: $, height: _e }),
      _
    );
  }
  adjustHitBoxes() {
    if (!this.options.display) return;
    const e = this._computeTitleHeight(),
      {
        legendHitBoxes: s,
        options: {
          align: o,
          labels: { padding: a },
          rtl: c,
        },
      } = this,
      d = getRtlAdapter(c, this.left, this.width);
    if (this.isHorizontal()) {
      let h = 0,
        g = _alignStartEnd(o, this.left + a, this.right - this.lineWidths[h]);
      for (const b of s)
        h !== b.row &&
          ((h = b.row),
          (g = _alignStartEnd(
            o,
            this.left + a,
            this.right - this.lineWidths[h]
          ))),
          (b.top += this.top + e + a),
          (b.left = d.leftForLtr(d.x(g), b.width)),
          (g += b.width + a);
    } else {
      let h = 0,
        g = _alignStartEnd(
          o,
          this.top + e + a,
          this.bottom - this.columnSizes[h].height
        );
      for (const b of s)
        b.col !== h &&
          ((h = b.col),
          (g = _alignStartEnd(
            o,
            this.top + e + a,
            this.bottom - this.columnSizes[h].height
          ))),
          (b.top = g),
          (b.left += this.left + a),
          (b.left = d.leftForLtr(d.x(b.left), b.width)),
          (g += b.height + a);
    }
  }
  isHorizontal() {
    return (
      this.options.position === "top" || this.options.position === "bottom"
    );
  }
  draw() {
    if (this.options.display) {
      const e = this.ctx;
      clipArea(e, this), this._draw(), unclipArea(e);
    }
  }
  _draw() {
    const { options: e, columnSizes: s, lineWidths: o, ctx: a } = this,
      { align: c, labels: d } = e,
      h = defaults.color,
      g = getRtlAdapter(e.rtl, this.left, this.width),
      b = toFont(d.font),
      { padding: j } = d,
      _ = b.size,
      $ = _ / 2;
    let _e;
    this.drawTitle(),
      (a.textAlign = g.textAlign("left")),
      (a.textBaseline = "middle"),
      (a.lineWidth = 0.5),
      (a.font = b.string);
    const { boxWidth: nt, boxHeight: it, itemHeight: st } = getBoxSize(d, _),
      et = function (lt, dt, ut) {
        if (isNaN(nt) || nt <= 0 || isNaN(it) || it < 0) return;
        a.save();
        const ft = valueOrDefault(ut.lineWidth, 1);
        if (
          ((a.fillStyle = valueOrDefault(ut.fillStyle, h)),
          (a.lineCap = valueOrDefault(ut.lineCap, "butt")),
          (a.lineDashOffset = valueOrDefault(ut.lineDashOffset, 0)),
          (a.lineJoin = valueOrDefault(ut.lineJoin, "miter")),
          (a.lineWidth = ft),
          (a.strokeStyle = valueOrDefault(ut.strokeStyle, h)),
          a.setLineDash(valueOrDefault(ut.lineDash, [])),
          d.usePointStyle)
        ) {
          const ct = {
              radius: (it * Math.SQRT2) / 2,
              pointStyle: ut.pointStyle,
              rotation: ut.rotation,
              borderWidth: ft,
            },
            pt = g.xPlus(lt, nt / 2),
            mt = dt + $;
          drawPointLegend(a, ct, pt, mt, d.pointStyleWidth && nt);
        } else {
          const ct = dt + Math.max((_ - it) / 2, 0),
            pt = g.leftForLtr(lt, nt),
            mt = toTRBLCorners(ut.borderRadius);
          a.beginPath(),
            Object.values(mt).some((vt) => vt !== 0)
              ? addRoundedRectPath(a, {
                  x: pt,
                  y: ct,
                  w: nt,
                  h: it,
                  radius: mt,
                })
              : a.rect(pt, ct, nt, it),
            a.fill(),
            ft !== 0 && a.stroke();
        }
        a.restore();
      },
      tt = function (lt, dt, ut) {
        renderText(a, ut.text, lt, dt + st / 2, b, {
          strikethrough: ut.hidden,
          textAlign: g.textAlign(ut.textAlign),
        });
      },
      rt = this.isHorizontal(),
      ot = this._computeTitleHeight();
    rt
      ? (_e = {
          x: _alignStartEnd(c, this.left + j, this.right - o[0]),
          y: this.top + j + ot,
          line: 0,
        })
      : (_e = {
          x: this.left + j,
          y: _alignStartEnd(c, this.top + ot + j, this.bottom - s[0].height),
          line: 0,
        }),
      overrideTextDirection(this.ctx, e.textDirection);
    const at = st + j;
    this.legendItems.forEach((lt, dt) => {
      (a.strokeStyle = lt.fontColor), (a.fillStyle = lt.fontColor);
      const ut = a.measureText(lt.text).width,
        ft = g.textAlign(lt.textAlign || (lt.textAlign = d.textAlign)),
        ct = nt + $ + ut;
      let pt = _e.x,
        mt = _e.y;
      g.setWidth(this.width),
        rt
          ? dt > 0 &&
            pt + ct + j > this.right &&
            ((mt = _e.y += at),
            _e.line++,
            (pt = _e.x =
              _alignStartEnd(c, this.left + j, this.right - o[_e.line])))
          : dt > 0 &&
            mt + at > this.bottom &&
            ((pt = _e.x = pt + s[_e.line].width + j),
            _e.line++,
            (mt = _e.y =
              _alignStartEnd(
                c,
                this.top + ot + j,
                this.bottom - s[_e.line].height
              )));
      const vt = g.x(pt);
      if (
        (et(vt, mt, lt),
        (pt = _textX(ft, pt + nt + $, rt ? pt + ct : this.right, e.rtl)),
        tt(g.x(pt), mt, lt),
        rt)
      )
        _e.x += ct + j;
      else if (typeof lt.text != "string") {
        const wt = b.lineHeight;
        _e.y += calculateLegendItemHeight(lt, wt) + j;
      } else _e.y += at;
    }),
      restoreTextDirection(this.ctx, e.textDirection);
  }
  drawTitle() {
    const e = this.options,
      s = e.title,
      o = toFont(s.font),
      a = toPadding(s.padding);
    if (!s.display) return;
    const c = getRtlAdapter(e.rtl, this.left, this.width),
      d = this.ctx,
      h = s.position,
      g = o.size / 2,
      b = a.top + g;
    let j,
      _ = this.left,
      $ = this.width;
    if (this.isHorizontal())
      ($ = Math.max(...this.lineWidths)),
        (j = this.top + b),
        (_ = _alignStartEnd(e.align, _, this.right - $));
    else {
      const nt = this.columnSizes.reduce(
        (it, st) => Math.max(it, st.height),
        0
      );
      j =
        b +
        _alignStartEnd(
          e.align,
          this.top,
          this.bottom - nt - e.labels.padding - this._computeTitleHeight()
        );
    }
    const _e = _alignStartEnd(h, _, _ + $);
    (d.textAlign = c.textAlign(_toLeftRightCenter(h))),
      (d.textBaseline = "middle"),
      (d.strokeStyle = s.color),
      (d.fillStyle = s.color),
      (d.font = o.string),
      renderText(d, s.text, _e, j, o);
  }
  _computeTitleHeight() {
    const e = this.options.title,
      s = toFont(e.font),
      o = toPadding(e.padding);
    return e.display ? s.lineHeight + o.height : 0;
  }
  _getLegendItemAt(e, s) {
    let o, a, c;
    if (
      _isBetween(e, this.left, this.right) &&
      _isBetween(s, this.top, this.bottom)
    ) {
      for (c = this.legendHitBoxes, o = 0; o < c.length; ++o)
        if (
          ((a = c[o]),
          _isBetween(e, a.left, a.left + a.width) &&
            _isBetween(s, a.top, a.top + a.height))
        )
          return this.legendItems[o];
    }
    return null;
  }
  handleEvent(e) {
    const s = this.options;
    if (!isListened(e.type, s)) return;
    const o = this._getLegendItemAt(e.x, e.y);
    if (e.type === "mousemove" || e.type === "mouseout") {
      const a = this._hoveredItem,
        c = itemsEqual(a, o);
      a && !c && callback(s.onLeave, [e, a, this], this),
        (this._hoveredItem = o),
        o && !c && callback(s.onHover, [e, o, this], this);
    } else o && callback(s.onClick, [e, o, this], this);
  }
}
function calculateItemSize(i, e, s, o, a) {
  const c = calculateItemWidth(o, i, e, s),
    d = calculateItemHeight(a, o, e.lineHeight);
  return { itemWidth: c, itemHeight: d };
}
function calculateItemWidth(i, e, s, o) {
  let a = i.text;
  return (
    a &&
      typeof a != "string" &&
      (a = a.reduce((c, d) => (c.length > d.length ? c : d))),
    e + s.size / 2 + o.measureText(a).width
  );
}
function calculateItemHeight(i, e, s) {
  let o = i;
  return typeof e.text != "string" && (o = calculateLegendItemHeight(e, s)), o;
}
function calculateLegendItemHeight(i, e) {
  const s = i.text ? i.text.length : 0;
  return e * s;
}
function isListened(i, e) {
  return !!(
    ((i === "mousemove" || i === "mouseout") && (e.onHover || e.onLeave)) ||
    (e.onClick && (i === "click" || i === "mouseup"))
  );
}
var plugin_legend = {
  id: "legend",
  _element: Legend,
  start(i, e, s) {
    const o = (i.legend = new Legend({ ctx: i.ctx, options: s, chart: i }));
    layouts.configure(i, o, s), layouts.addBox(i, o);
  },
  stop(i) {
    layouts.removeBox(i, i.legend), delete i.legend;
  },
  beforeUpdate(i, e, s) {
    const o = i.legend;
    layouts.configure(i, o, s), (o.options = s);
  },
  afterUpdate(i) {
    const e = i.legend;
    e.buildLabels(), e.adjustHitBoxes();
  },
  afterEvent(i, e) {
    e.replay || i.legend.handleEvent(e.event);
  },
  defaults: {
    display: !0,
    position: "top",
    align: "center",
    fullSize: !0,
    reverse: !1,
    weight: 1e3,
    onClick(i, e, s) {
      const o = e.datasetIndex,
        a = s.chart;
      a.isDatasetVisible(o)
        ? (a.hide(o), (e.hidden = !0))
        : (a.show(o), (e.hidden = !1));
    },
    onHover: null,
    onLeave: null,
    labels: {
      color: (i) => i.chart.options.color,
      boxWidth: 40,
      padding: 10,
      generateLabels(i) {
        const e = i.data.datasets,
          {
            labels: {
              usePointStyle: s,
              pointStyle: o,
              textAlign: a,
              color: c,
              useBorderRadius: d,
              borderRadius: h,
            },
          } = i.legend.options;
        return i._getSortedDatasetMetas().map((g) => {
          const b = g.controller.getStyle(s ? 0 : void 0),
            j = toPadding(b.borderWidth);
          return {
            text: e[g.index].label,
            fillStyle: b.backgroundColor,
            fontColor: c,
            hidden: !g.visible,
            lineCap: b.borderCapStyle,
            lineDash: b.borderDash,
            lineDashOffset: b.borderDashOffset,
            lineJoin: b.borderJoinStyle,
            lineWidth: (j.width + j.height) / 4,
            strokeStyle: b.borderColor,
            pointStyle: o || b.pointStyle,
            rotation: b.rotation,
            textAlign: a || b.textAlign,
            borderRadius: d && (h || b.borderRadius),
            datasetIndex: g.index,
          };
        }, this);
      },
    },
    title: {
      color: (i) => i.chart.options.color,
      display: !1,
      position: "center",
      text: "",
    },
  },
  descriptors: {
    _scriptable: (i) => !i.startsWith("on"),
    labels: {
      _scriptable: (i) => !["generateLabels", "filter", "sort"].includes(i),
    },
  },
};
const positioners = {
  average(i) {
    if (!i.length) return !1;
    let e,
      s,
      o = new Set(),
      a = 0,
      c = 0;
    for (e = 0, s = i.length; e < s; ++e) {
      const h = i[e].element;
      if (h && h.hasValue()) {
        const g = h.tooltipPosition();
        o.add(g.x), (a += g.y), ++c;
      }
    }
    return c === 0 || o.size === 0
      ? !1
      : { x: [...o].reduce((h, g) => h + g) / o.size, y: a / c };
  },
  nearest(i, e) {
    if (!i.length) return !1;
    let s = e.x,
      o = e.y,
      a = Number.POSITIVE_INFINITY,
      c,
      d,
      h;
    for (c = 0, d = i.length; c < d; ++c) {
      const g = i[c].element;
      if (g && g.hasValue()) {
        const b = g.getCenterPoint(),
          j = distanceBetweenPoints(e, b);
        j < a && ((a = j), (h = g));
      }
    }
    if (h) {
      const g = h.tooltipPosition();
      (s = g.x), (o = g.y);
    }
    return { x: s, y: o };
  },
};
function pushOrConcat(i, e) {
  return e && (isArray(e) ? Array.prototype.push.apply(i, e) : i.push(e)), i;
}
function splitNewlines(i) {
  return (typeof i == "string" || i instanceof String) &&
    i.indexOf(`
`) > -1
    ? i.split(`
`)
    : i;
}
function createTooltipItem(i, e) {
  const { element: s, datasetIndex: o, index: a } = e,
    c = i.getDatasetMeta(o).controller,
    { label: d, value: h } = c.getLabelAndValue(a);
  return {
    chart: i,
    label: d,
    parsed: c.getParsed(a),
    raw: i.data.datasets[o].data[a],
    formattedValue: h,
    dataset: c.getDataset(),
    dataIndex: a,
    datasetIndex: o,
    element: s,
  };
}
function getTooltipSize(i, e) {
  const s = i.chart.ctx,
    { body: o, footer: a, title: c } = i,
    { boxWidth: d, boxHeight: h } = e,
    g = toFont(e.bodyFont),
    b = toFont(e.titleFont),
    j = toFont(e.footerFont),
    _ = c.length,
    $ = a.length,
    _e = o.length,
    nt = toPadding(e.padding);
  let it = nt.height,
    st = 0,
    et = o.reduce(
      (ot, at) => ot + at.before.length + at.lines.length + at.after.length,
      0
    );
  if (
    ((et += i.beforeBody.length + i.afterBody.length),
    _ &&
      (it += _ * b.lineHeight + (_ - 1) * e.titleSpacing + e.titleMarginBottom),
    et)
  ) {
    const ot = e.displayColors ? Math.max(h, g.lineHeight) : g.lineHeight;
    it += _e * ot + (et - _e) * g.lineHeight + (et - 1) * e.bodySpacing;
  }
  $ && (it += e.footerMarginTop + $ * j.lineHeight + ($ - 1) * e.footerSpacing);
  let tt = 0;
  const rt = function (ot) {
    st = Math.max(st, s.measureText(ot).width + tt);
  };
  return (
    s.save(),
    (s.font = b.string),
    each(i.title, rt),
    (s.font = g.string),
    each(i.beforeBody.concat(i.afterBody), rt),
    (tt = e.displayColors ? d + 2 + e.boxPadding : 0),
    each(o, (ot) => {
      each(ot.before, rt), each(ot.lines, rt), each(ot.after, rt);
    }),
    (tt = 0),
    (s.font = j.string),
    each(i.footer, rt),
    s.restore(),
    (st += nt.width),
    { width: st, height: it }
  );
}
function determineYAlign(i, e) {
  const { y: s, height: o } = e;
  return s < o / 2 ? "top" : s > i.height - o / 2 ? "bottom" : "center";
}
function doesNotFitWithAlign(i, e, s, o) {
  const { x: a, width: c } = o,
    d = s.caretSize + s.caretPadding;
  if ((i === "left" && a + c + d > e.width) || (i === "right" && a - c - d < 0))
    return !0;
}
function determineXAlign(i, e, s, o) {
  const { x: a, width: c } = s,
    {
      width: d,
      chartArea: { left: h, right: g },
    } = i;
  let b = "center";
  return (
    o === "center"
      ? (b = a <= (h + g) / 2 ? "left" : "right")
      : a <= c / 2
      ? (b = "left")
      : a >= d - c / 2 && (b = "right"),
    doesNotFitWithAlign(b, i, e, s) && (b = "center"),
    b
  );
}
function determineAlignment(i, e, s) {
  const o = s.yAlign || e.yAlign || determineYAlign(i, s);
  return {
    xAlign: s.xAlign || e.xAlign || determineXAlign(i, e, s, o),
    yAlign: o,
  };
}
function alignX(i, e) {
  let { x: s, width: o } = i;
  return e === "right" ? (s -= o) : e === "center" && (s -= o / 2), s;
}
function alignY(i, e, s) {
  let { y: o, height: a } = i;
  return (
    e === "top" ? (o += s) : e === "bottom" ? (o -= a + s) : (o -= a / 2), o
  );
}
function getBackgroundPoint(i, e, s, o) {
  const { caretSize: a, caretPadding: c, cornerRadius: d } = i,
    { xAlign: h, yAlign: g } = s,
    b = a + c,
    {
      topLeft: j,
      topRight: _,
      bottomLeft: $,
      bottomRight: _e,
    } = toTRBLCorners(d);
  let nt = alignX(e, h);
  const it = alignY(e, g, b);
  return (
    g === "center"
      ? h === "left"
        ? (nt += b)
        : h === "right" && (nt -= b)
      : h === "left"
      ? (nt -= Math.max(j, $) + a)
      : h === "right" && (nt += Math.max(_, _e) + a),
    {
      x: _limitValue(nt, 0, o.width - e.width),
      y: _limitValue(it, 0, o.height - e.height),
    }
  );
}
function getAlignedX(i, e, s) {
  const o = toPadding(s.padding);
  return e === "center"
    ? i.x + i.width / 2
    : e === "right"
    ? i.x + i.width - o.right
    : i.x + o.left;
}
function getBeforeAfterBodyLines(i) {
  return pushOrConcat([], splitNewlines(i));
}
function createTooltipContext(i, e, s) {
  return createContext(i, { tooltip: e, tooltipItems: s, type: "tooltip" });
}
function overrideCallbacks(i, e) {
  const s = e && e.dataset && e.dataset.tooltip && e.dataset.tooltip.callbacks;
  return s ? i.override(s) : i;
}
const defaultCallbacks = {
  beforeTitle: noop,
  title(i) {
    if (i.length > 0) {
      const e = i[0],
        s = e.chart.data.labels,
        o = s ? s.length : 0;
      if (this && this.options && this.options.mode === "dataset")
        return e.dataset.label || "";
      if (e.label) return e.label;
      if (o > 0 && e.dataIndex < o) return s[e.dataIndex];
    }
    return "";
  },
  afterTitle: noop,
  beforeBody: noop,
  beforeLabel: noop,
  label(i) {
    if (this && this.options && this.options.mode === "dataset")
      return i.label + ": " + i.formattedValue || i.formattedValue;
    let e = i.dataset.label || "";
    e && (e += ": ");
    const s = i.formattedValue;
    return isNullOrUndef(s) || (e += s), e;
  },
  labelColor(i) {
    const s = i.chart
      .getDatasetMeta(i.datasetIndex)
      .controller.getStyle(i.dataIndex);
    return {
      borderColor: s.borderColor,
      backgroundColor: s.backgroundColor,
      borderWidth: s.borderWidth,
      borderDash: s.borderDash,
      borderDashOffset: s.borderDashOffset,
      borderRadius: 0,
    };
  },
  labelTextColor() {
    return this.options.bodyColor;
  },
  labelPointStyle(i) {
    const s = i.chart
      .getDatasetMeta(i.datasetIndex)
      .controller.getStyle(i.dataIndex);
    return { pointStyle: s.pointStyle, rotation: s.rotation };
  },
  afterLabel: noop,
  afterBody: noop,
  beforeFooter: noop,
  footer: noop,
  afterFooter: noop,
};
function invokeCallbackWithFallback(i, e, s, o) {
  const a = i[e].call(s, o);
  return typeof a > "u" ? defaultCallbacks[e].call(s, o) : a;
}
class Tooltip extends Element {
  constructor(e) {
    super(),
      (this.opacity = 0),
      (this._active = []),
      (this._eventPosition = void 0),
      (this._size = void 0),
      (this._cachedAnimations = void 0),
      (this._tooltipItems = []),
      (this.$animations = void 0),
      (this.$context = void 0),
      (this.chart = e.chart),
      (this.options = e.options),
      (this.dataPoints = void 0),
      (this.title = void 0),
      (this.beforeBody = void 0),
      (this.body = void 0),
      (this.afterBody = void 0),
      (this.footer = void 0),
      (this.xAlign = void 0),
      (this.yAlign = void 0),
      (this.x = void 0),
      (this.y = void 0),
      (this.height = void 0),
      (this.width = void 0),
      (this.caretX = void 0),
      (this.caretY = void 0),
      (this.labelColors = void 0),
      (this.labelPointStyles = void 0),
      (this.labelTextColors = void 0);
  }
  initialize(e) {
    (this.options = e),
      (this._cachedAnimations = void 0),
      (this.$context = void 0);
  }
  _resolveAnimations() {
    const e = this._cachedAnimations;
    if (e) return e;
    const s = this.chart,
      o = this.options.setContext(this.getContext()),
      a = o.enabled && s.options.animation && o.animations,
      c = new Animations(this.chart, a);
    return a._cacheable && (this._cachedAnimations = Object.freeze(c)), c;
  }
  getContext() {
    return (
      this.$context ||
      (this.$context = createTooltipContext(
        this.chart.getContext(),
        this,
        this._tooltipItems
      ))
    );
  }
  getTitle(e, s) {
    const { callbacks: o } = s,
      a = invokeCallbackWithFallback(o, "beforeTitle", this, e),
      c = invokeCallbackWithFallback(o, "title", this, e),
      d = invokeCallbackWithFallback(o, "afterTitle", this, e);
    let h = [];
    return (
      (h = pushOrConcat(h, splitNewlines(a))),
      (h = pushOrConcat(h, splitNewlines(c))),
      (h = pushOrConcat(h, splitNewlines(d))),
      h
    );
  }
  getBeforeBody(e, s) {
    return getBeforeAfterBodyLines(
      invokeCallbackWithFallback(s.callbacks, "beforeBody", this, e)
    );
  }
  getBody(e, s) {
    const { callbacks: o } = s,
      a = [];
    return (
      each(e, (c) => {
        const d = { before: [], lines: [], after: [] },
          h = overrideCallbacks(o, c);
        pushOrConcat(
          d.before,
          splitNewlines(invokeCallbackWithFallback(h, "beforeLabel", this, c))
        ),
          pushOrConcat(
            d.lines,
            invokeCallbackWithFallback(h, "label", this, c)
          ),
          pushOrConcat(
            d.after,
            splitNewlines(invokeCallbackWithFallback(h, "afterLabel", this, c))
          ),
          a.push(d);
      }),
      a
    );
  }
  getAfterBody(e, s) {
    return getBeforeAfterBodyLines(
      invokeCallbackWithFallback(s.callbacks, "afterBody", this, e)
    );
  }
  getFooter(e, s) {
    const { callbacks: o } = s,
      a = invokeCallbackWithFallback(o, "beforeFooter", this, e),
      c = invokeCallbackWithFallback(o, "footer", this, e),
      d = invokeCallbackWithFallback(o, "afterFooter", this, e);
    let h = [];
    return (
      (h = pushOrConcat(h, splitNewlines(a))),
      (h = pushOrConcat(h, splitNewlines(c))),
      (h = pushOrConcat(h, splitNewlines(d))),
      h
    );
  }
  _createItems(e) {
    const s = this._active,
      o = this.chart.data,
      a = [],
      c = [],
      d = [];
    let h = [],
      g,
      b;
    for (g = 0, b = s.length; g < b; ++g)
      h.push(createTooltipItem(this.chart, s[g]));
    return (
      e.filter && (h = h.filter((j, _, $) => e.filter(j, _, $, o))),
      e.itemSort && (h = h.sort((j, _) => e.itemSort(j, _, o))),
      each(h, (j) => {
        const _ = overrideCallbacks(e.callbacks, j);
        a.push(invokeCallbackWithFallback(_, "labelColor", this, j)),
          c.push(invokeCallbackWithFallback(_, "labelPointStyle", this, j)),
          d.push(invokeCallbackWithFallback(_, "labelTextColor", this, j));
      }),
      (this.labelColors = a),
      (this.labelPointStyles = c),
      (this.labelTextColors = d),
      (this.dataPoints = h),
      h
    );
  }
  update(e, s) {
    const o = this.options.setContext(this.getContext()),
      a = this._active;
    let c,
      d = [];
    if (!a.length) this.opacity !== 0 && (c = { opacity: 0 });
    else {
      const h = positioners[o.position].call(this, a, this._eventPosition);
      (d = this._createItems(o)),
        (this.title = this.getTitle(d, o)),
        (this.beforeBody = this.getBeforeBody(d, o)),
        (this.body = this.getBody(d, o)),
        (this.afterBody = this.getAfterBody(d, o)),
        (this.footer = this.getFooter(d, o));
      const g = (this._size = getTooltipSize(this, o)),
        b = Object.assign({}, h, g),
        j = determineAlignment(this.chart, o, b),
        _ = getBackgroundPoint(o, b, j, this.chart);
      (this.xAlign = j.xAlign),
        (this.yAlign = j.yAlign),
        (c = {
          opacity: 1,
          x: _.x,
          y: _.y,
          width: g.width,
          height: g.height,
          caretX: h.x,
          caretY: h.y,
        });
    }
    (this._tooltipItems = d),
      (this.$context = void 0),
      c && this._resolveAnimations().update(this, c),
      e &&
        o.external &&
        o.external.call(this, { chart: this.chart, tooltip: this, replay: s });
  }
  drawCaret(e, s, o, a) {
    const c = this.getCaretPosition(e, o, a);
    s.lineTo(c.x1, c.y1), s.lineTo(c.x2, c.y2), s.lineTo(c.x3, c.y3);
  }
  getCaretPosition(e, s, o) {
    const { xAlign: a, yAlign: c } = this,
      { caretSize: d, cornerRadius: h } = o,
      {
        topLeft: g,
        topRight: b,
        bottomLeft: j,
        bottomRight: _,
      } = toTRBLCorners(h),
      { x: $, y: _e } = e,
      { width: nt, height: it } = s;
    let st, et, tt, rt, ot, at;
    return (
      c === "center"
        ? ((ot = _e + it / 2),
          a === "left"
            ? ((st = $), (et = st - d), (rt = ot + d), (at = ot - d))
            : ((st = $ + nt), (et = st + d), (rt = ot - d), (at = ot + d)),
          (tt = st))
        : (a === "left"
            ? (et = $ + Math.max(g, j) + d)
            : a === "right"
            ? (et = $ + nt - Math.max(b, _) - d)
            : (et = this.caretX),
          c === "top"
            ? ((rt = _e), (ot = rt - d), (st = et - d), (tt = et + d))
            : ((rt = _e + it), (ot = rt + d), (st = et + d), (tt = et - d)),
          (at = rt)),
      { x1: st, x2: et, x3: tt, y1: rt, y2: ot, y3: at }
    );
  }
  drawTitle(e, s, o) {
    const a = this.title,
      c = a.length;
    let d, h, g;
    if (c) {
      const b = getRtlAdapter(o.rtl, this.x, this.width);
      for (
        e.x = getAlignedX(this, o.titleAlign, o),
          s.textAlign = b.textAlign(o.titleAlign),
          s.textBaseline = "middle",
          d = toFont(o.titleFont),
          h = o.titleSpacing,
          s.fillStyle = o.titleColor,
          s.font = d.string,
          g = 0;
        g < c;
        ++g
      )
        s.fillText(a[g], b.x(e.x), e.y + d.lineHeight / 2),
          (e.y += d.lineHeight + h),
          g + 1 === c && (e.y += o.titleMarginBottom - h);
    }
  }
  _drawColorBox(e, s, o, a, c) {
    const d = this.labelColors[o],
      h = this.labelPointStyles[o],
      { boxHeight: g, boxWidth: b } = c,
      j = toFont(c.bodyFont),
      _ = getAlignedX(this, "left", c),
      $ = a.x(_),
      _e = g < j.lineHeight ? (j.lineHeight - g) / 2 : 0,
      nt = s.y + _e;
    if (c.usePointStyle) {
      const it = {
          radius: Math.min(b, g) / 2,
          pointStyle: h.pointStyle,
          rotation: h.rotation,
          borderWidth: 1,
        },
        st = a.leftForLtr($, b) + b / 2,
        et = nt + g / 2;
      (e.strokeStyle = c.multiKeyBackground),
        (e.fillStyle = c.multiKeyBackground),
        drawPoint(e, it, st, et),
        (e.strokeStyle = d.borderColor),
        (e.fillStyle = d.backgroundColor),
        drawPoint(e, it, st, et);
    } else {
      (e.lineWidth = isObject(d.borderWidth)
        ? Math.max(...Object.values(d.borderWidth))
        : d.borderWidth || 1),
        (e.strokeStyle = d.borderColor),
        e.setLineDash(d.borderDash || []),
        (e.lineDashOffset = d.borderDashOffset || 0);
      const it = a.leftForLtr($, b),
        st = a.leftForLtr(a.xPlus($, 1), b - 2),
        et = toTRBLCorners(d.borderRadius);
      Object.values(et).some((tt) => tt !== 0)
        ? (e.beginPath(),
          (e.fillStyle = c.multiKeyBackground),
          addRoundedRectPath(e, { x: it, y: nt, w: b, h: g, radius: et }),
          e.fill(),
          e.stroke(),
          (e.fillStyle = d.backgroundColor),
          e.beginPath(),
          addRoundedRectPath(e, {
            x: st,
            y: nt + 1,
            w: b - 2,
            h: g - 2,
            radius: et,
          }),
          e.fill())
        : ((e.fillStyle = c.multiKeyBackground),
          e.fillRect(it, nt, b, g),
          e.strokeRect(it, nt, b, g),
          (e.fillStyle = d.backgroundColor),
          e.fillRect(st, nt + 1, b - 2, g - 2));
    }
    e.fillStyle = this.labelTextColors[o];
  }
  drawBody(e, s, o) {
    const { body: a } = this,
      {
        bodySpacing: c,
        bodyAlign: d,
        displayColors: h,
        boxHeight: g,
        boxWidth: b,
        boxPadding: j,
      } = o,
      _ = toFont(o.bodyFont);
    let $ = _.lineHeight,
      _e = 0;
    const nt = getRtlAdapter(o.rtl, this.x, this.width),
      it = function (ut) {
        s.fillText(ut, nt.x(e.x + _e), e.y + $ / 2), (e.y += $ + c);
      },
      st = nt.textAlign(d);
    let et, tt, rt, ot, at, lt, dt;
    for (
      s.textAlign = d,
        s.textBaseline = "middle",
        s.font = _.string,
        e.x = getAlignedX(this, st, o),
        s.fillStyle = o.bodyColor,
        each(this.beforeBody, it),
        _e = h && st !== "right" ? (d === "center" ? b / 2 + j : b + 2 + j) : 0,
        ot = 0,
        lt = a.length;
      ot < lt;
      ++ot
    ) {
      for (
        et = a[ot],
          tt = this.labelTextColors[ot],
          s.fillStyle = tt,
          each(et.before, it),
          rt = et.lines,
          h &&
            rt.length &&
            (this._drawColorBox(s, e, ot, nt, o),
            ($ = Math.max(_.lineHeight, g))),
          at = 0,
          dt = rt.length;
        at < dt;
        ++at
      )
        it(rt[at]), ($ = _.lineHeight);
      each(et.after, it);
    }
    (_e = 0), ($ = _.lineHeight), each(this.afterBody, it), (e.y -= c);
  }
  drawFooter(e, s, o) {
    const a = this.footer,
      c = a.length;
    let d, h;
    if (c) {
      const g = getRtlAdapter(o.rtl, this.x, this.width);
      for (
        e.x = getAlignedX(this, o.footerAlign, o),
          e.y += o.footerMarginTop,
          s.textAlign = g.textAlign(o.footerAlign),
          s.textBaseline = "middle",
          d = toFont(o.footerFont),
          s.fillStyle = o.footerColor,
          s.font = d.string,
          h = 0;
        h < c;
        ++h
      )
        s.fillText(a[h], g.x(e.x), e.y + d.lineHeight / 2),
          (e.y += d.lineHeight + o.footerSpacing);
    }
  }
  drawBackground(e, s, o, a) {
    const { xAlign: c, yAlign: d } = this,
      { x: h, y: g } = e,
      { width: b, height: j } = o,
      {
        topLeft: _,
        topRight: $,
        bottomLeft: _e,
        bottomRight: nt,
      } = toTRBLCorners(a.cornerRadius);
    (s.fillStyle = a.backgroundColor),
      (s.strokeStyle = a.borderColor),
      (s.lineWidth = a.borderWidth),
      s.beginPath(),
      s.moveTo(h + _, g),
      d === "top" && this.drawCaret(e, s, o, a),
      s.lineTo(h + b - $, g),
      s.quadraticCurveTo(h + b, g, h + b, g + $),
      d === "center" && c === "right" && this.drawCaret(e, s, o, a),
      s.lineTo(h + b, g + j - nt),
      s.quadraticCurveTo(h + b, g + j, h + b - nt, g + j),
      d === "bottom" && this.drawCaret(e, s, o, a),
      s.lineTo(h + _e, g + j),
      s.quadraticCurveTo(h, g + j, h, g + j - _e),
      d === "center" && c === "left" && this.drawCaret(e, s, o, a),
      s.lineTo(h, g + _),
      s.quadraticCurveTo(h, g, h + _, g),
      s.closePath(),
      s.fill(),
      a.borderWidth > 0 && s.stroke();
  }
  _updateAnimationTarget(e) {
    const s = this.chart,
      o = this.$animations,
      a = o && o.x,
      c = o && o.y;
    if (a || c) {
      const d = positioners[e.position].call(
        this,
        this._active,
        this._eventPosition
      );
      if (!d) return;
      const h = (this._size = getTooltipSize(this, e)),
        g = Object.assign({}, d, this._size),
        b = determineAlignment(s, e, g),
        j = getBackgroundPoint(e, g, b, s);
      (a._to !== j.x || c._to !== j.y) &&
        ((this.xAlign = b.xAlign),
        (this.yAlign = b.yAlign),
        (this.width = h.width),
        (this.height = h.height),
        (this.caretX = d.x),
        (this.caretY = d.y),
        this._resolveAnimations().update(this, j));
    }
  }
  _willRender() {
    return !!this.opacity;
  }
  draw(e) {
    const s = this.options.setContext(this.getContext());
    let o = this.opacity;
    if (!o) return;
    this._updateAnimationTarget(s);
    const a = { width: this.width, height: this.height },
      c = { x: this.x, y: this.y };
    o = Math.abs(o) < 0.001 ? 0 : o;
    const d = toPadding(s.padding),
      h =
        this.title.length ||
        this.beforeBody.length ||
        this.body.length ||
        this.afterBody.length ||
        this.footer.length;
    s.enabled &&
      h &&
      (e.save(),
      (e.globalAlpha = o),
      this.drawBackground(c, e, a, s),
      overrideTextDirection(e, s.textDirection),
      (c.y += d.top),
      this.drawTitle(c, e, s),
      this.drawBody(c, e, s),
      this.drawFooter(c, e, s),
      restoreTextDirection(e, s.textDirection),
      e.restore());
  }
  getActiveElements() {
    return this._active || [];
  }
  setActiveElements(e, s) {
    const o = this._active,
      a = e.map(({ datasetIndex: h, index: g }) => {
        const b = this.chart.getDatasetMeta(h);
        if (!b) throw new Error("Cannot find a dataset at index " + h);
        return { datasetIndex: h, element: b.data[g], index: g };
      }),
      c = !_elementsEqual(o, a),
      d = this._positionChanged(a, s);
    (c || d) &&
      ((this._active = a),
      (this._eventPosition = s),
      (this._ignoreReplayEvents = !0),
      this.update(!0));
  }
  handleEvent(e, s, o = !0) {
    if (s && this._ignoreReplayEvents) return !1;
    this._ignoreReplayEvents = !1;
    const a = this.options,
      c = this._active || [],
      d = this._getActiveElements(e, c, s, o),
      h = this._positionChanged(d, e),
      g = s || !_elementsEqual(d, c) || h;
    return (
      g &&
        ((this._active = d),
        (a.enabled || a.external) &&
          ((this._eventPosition = { x: e.x, y: e.y }), this.update(!0, s))),
      g
    );
  }
  _getActiveElements(e, s, o, a) {
    const c = this.options;
    if (e.type === "mouseout") return [];
    if (!a)
      return s.filter(
        (h) =>
          this.chart.data.datasets[h.datasetIndex] &&
          this.chart
            .getDatasetMeta(h.datasetIndex)
            .controller.getParsed(h.index) !== void 0
      );
    const d = this.chart.getElementsAtEventForMode(e, c.mode, c, o);
    return c.reverse && d.reverse(), d;
  }
  _positionChanged(e, s) {
    const { caretX: o, caretY: a, options: c } = this,
      d = positioners[c.position].call(this, e, s);
    return d !== !1 && (o !== d.x || a !== d.y);
  }
}
St(Tooltip, "positioners", positioners);
var plugin_tooltip = {
  id: "tooltip",
  _element: Tooltip,
  positioners,
  afterInit(i, e, s) {
    s && (i.tooltip = new Tooltip({ chart: i, options: s }));
  },
  beforeUpdate(i, e, s) {
    i.tooltip && i.tooltip.initialize(s);
  },
  reset(i, e, s) {
    i.tooltip && i.tooltip.initialize(s);
  },
  afterDraw(i) {
    const e = i.tooltip;
    if (e && e._willRender()) {
      const s = { tooltip: e };
      if (i.notifyPlugins("beforeTooltipDraw", { ...s, cancelable: !0 }) === !1)
        return;
      e.draw(i.ctx), i.notifyPlugins("afterTooltipDraw", s);
    }
  },
  afterEvent(i, e) {
    if (i.tooltip) {
      const s = e.replay;
      i.tooltip.handleEvent(e.event, s, e.inChartArea) && (e.changed = !0);
    }
  },
  defaults: {
    enabled: !0,
    external: null,
    position: "average",
    backgroundColor: "rgba(0,0,0,0.8)",
    titleColor: "#fff",
    titleFont: { weight: "bold" },
    titleSpacing: 2,
    titleMarginBottom: 6,
    titleAlign: "left",
    bodyColor: "#fff",
    bodySpacing: 2,
    bodyFont: {},
    bodyAlign: "left",
    footerColor: "#fff",
    footerSpacing: 2,
    footerMarginTop: 6,
    footerFont: { weight: "bold" },
    footerAlign: "left",
    padding: 6,
    caretPadding: 2,
    caretSize: 5,
    cornerRadius: 6,
    boxHeight: (i, e) => e.bodyFont.size,
    boxWidth: (i, e) => e.bodyFont.size,
    multiKeyBackground: "#fff",
    displayColors: !0,
    boxPadding: 0,
    borderColor: "rgba(0,0,0,0)",
    borderWidth: 0,
    animation: { duration: 400, easing: "easeOutQuart" },
    animations: {
      numbers: {
        type: "number",
        properties: ["x", "y", "width", "height", "caretX", "caretY"],
      },
      opacity: { easing: "linear", duration: 200 },
    },
    callbacks: defaultCallbacks,
  },
  defaultRoutes: { bodyFont: "font", footerFont: "font", titleFont: "font" },
  descriptors: {
    _scriptable: (i) => i !== "filter" && i !== "itemSort" && i !== "external",
    _indexable: !1,
    callbacks: { _scriptable: !1, _indexable: !1 },
    animation: { _fallback: !1 },
    animations: { _fallback: "animation" },
  },
  additionalOptionScopes: ["interaction"],
};
const INTERVALS = {
    millisecond: { common: !0, size: 1, steps: 1e3 },
    second: { common: !0, size: 1e3, steps: 60 },
    minute: { common: !0, size: 6e4, steps: 60 },
    hour: { common: !0, size: 36e5, steps: 24 },
    day: { common: !0, size: 864e5, steps: 30 },
    week: { common: !1, size: 6048e5, steps: 4 },
    month: { common: !0, size: 2628e6, steps: 12 },
    quarter: { common: !1, size: 7884e6, steps: 4 },
    year: { common: !0, size: 3154e7 },
  },
  UNITS = Object.keys(INTERVALS);
function sorter(i, e) {
  return i - e;
}
function parse(i, e) {
  if (isNullOrUndef(e)) return null;
  const s = i._adapter,
    { parser: o, round: a, isoWeekday: c } = i._parseOpts;
  let d = e;
  return (
    typeof o == "function" && (d = o(d)),
    isNumberFinite(d) ||
      (d = typeof o == "string" ? s.parse(d, o) : s.parse(d)),
    d === null
      ? null
      : (a &&
          (d =
            a === "week" && (isNumber(c) || c === !0)
              ? s.startOf(d, "isoWeek", c)
              : s.startOf(d, a)),
        +d)
  );
}
function determineUnitForAutoTicks(i, e, s, o) {
  const a = UNITS.length;
  for (let c = UNITS.indexOf(i); c < a - 1; ++c) {
    const d = INTERVALS[UNITS[c]],
      h = d.steps ? d.steps : Number.MAX_SAFE_INTEGER;
    if (d.common && Math.ceil((s - e) / (h * d.size)) <= o) return UNITS[c];
  }
  return UNITS[a - 1];
}
function determineUnitForFormatting(i, e, s, o, a) {
  for (let c = UNITS.length - 1; c >= UNITS.indexOf(s); c--) {
    const d = UNITS[c];
    if (INTERVALS[d].common && i._adapter.diff(a, o, d) >= e - 1) return d;
  }
  return UNITS[s ? UNITS.indexOf(s) : 0];
}
function determineMajorUnit(i) {
  for (let e = UNITS.indexOf(i) + 1, s = UNITS.length; e < s; ++e)
    if (INTERVALS[UNITS[e]].common) return UNITS[e];
}
function addTick(i, e, s) {
  if (!s) i[e] = !0;
  else if (s.length) {
    const { lo: o, hi: a } = _lookup(s, e),
      c = s[o] >= e ? s[o] : s[a];
    i[c] = !0;
  }
}
function setMajorTicks(i, e, s, o) {
  const a = i._adapter,
    c = +a.startOf(e[0].value, o),
    d = e[e.length - 1].value;
  let h, g;
  for (h = c; h <= d; h = +a.add(h, 1, o))
    (g = s[h]), g >= 0 && (e[g].major = !0);
  return e;
}
function ticksFromTimestamps(i, e, s) {
  const o = [],
    a = {},
    c = e.length;
  let d, h;
  for (d = 0; d < c; ++d)
    (h = e[d]), (a[h] = d), o.push({ value: h, major: !1 });
  return c === 0 || !s ? o : setMajorTicks(i, o, a, s);
}
class TimeScale extends Scale {
  constructor(e) {
    super(e),
      (this._cache = { data: [], labels: [], all: [] }),
      (this._unit = "day"),
      (this._majorUnit = void 0),
      (this._offsets = {}),
      (this._normalized = !1),
      (this._parseOpts = void 0);
  }
  init(e, s = {}) {
    const o = e.time || (e.time = {}),
      a = (this._adapter = new adapters._date(e.adapters.date));
    a.init(s),
      mergeIf(o.displayFormats, a.formats()),
      (this._parseOpts = {
        parser: o.parser,
        round: o.round,
        isoWeekday: o.isoWeekday,
      }),
      super.init(e),
      (this._normalized = s.normalized);
  }
  parse(e, s) {
    return e === void 0 ? null : parse(this, e);
  }
  beforeLayout() {
    super.beforeLayout(), (this._cache = { data: [], labels: [], all: [] });
  }
  determineDataLimits() {
    const e = this.options,
      s = this._adapter,
      o = e.time.unit || "day";
    let { min: a, max: c, minDefined: d, maxDefined: h } = this.getUserBounds();
    function g(b) {
      !d && !isNaN(b.min) && (a = Math.min(a, b.min)),
        !h && !isNaN(b.max) && (c = Math.max(c, b.max));
    }
    (!d || !h) &&
      (g(this._getLabelBounds()),
      (e.bounds !== "ticks" || e.ticks.source !== "labels") &&
        g(this.getMinMax(!1))),
      (a = isNumberFinite(a) && !isNaN(a) ? a : +s.startOf(Date.now(), o)),
      (c = isNumberFinite(c) && !isNaN(c) ? c : +s.endOf(Date.now(), o) + 1),
      (this.min = Math.min(a, c - 1)),
      (this.max = Math.max(a + 1, c));
  }
  _getLabelBounds() {
    const e = this.getLabelTimestamps();
    let s = Number.POSITIVE_INFINITY,
      o = Number.NEGATIVE_INFINITY;
    return e.length && ((s = e[0]), (o = e[e.length - 1])), { min: s, max: o };
  }
  buildTicks() {
    const e = this.options,
      s = e.time,
      o = e.ticks,
      a = o.source === "labels" ? this.getLabelTimestamps() : this._generate();
    e.bounds === "ticks" &&
      a.length &&
      ((this.min = this._userMin || a[0]),
      (this.max = this._userMax || a[a.length - 1]));
    const c = this.min,
      d = this.max,
      h = _filterBetween(a, c, d);
    return (
      (this._unit =
        s.unit ||
        (o.autoSkip
          ? determineUnitForAutoTicks(
              s.minUnit,
              this.min,
              this.max,
              this._getLabelCapacity(c)
            )
          : determineUnitForFormatting(
              this,
              h.length,
              s.minUnit,
              this.min,
              this.max
            ))),
      (this._majorUnit =
        !o.major.enabled || this._unit === "year"
          ? void 0
          : determineMajorUnit(this._unit)),
      this.initOffsets(a),
      e.reverse && h.reverse(),
      ticksFromTimestamps(this, h, this._majorUnit)
    );
  }
  afterAutoSkip() {
    this.options.offsetAfterAutoskip &&
      this.initOffsets(this.ticks.map((e) => +e.value));
  }
  initOffsets(e = []) {
    let s = 0,
      o = 0,
      a,
      c;
    this.options.offset &&
      e.length &&
      ((a = this.getDecimalForValue(e[0])),
      e.length === 1
        ? (s = 1 - a)
        : (s = (this.getDecimalForValue(e[1]) - a) / 2),
      (c = this.getDecimalForValue(e[e.length - 1])),
      e.length === 1
        ? (o = c)
        : (o = (c - this.getDecimalForValue(e[e.length - 2])) / 2));
    const d = e.length < 3 ? 0.5 : 0.25;
    (s = _limitValue(s, 0, d)),
      (o = _limitValue(o, 0, d)),
      (this._offsets = { start: s, end: o, factor: 1 / (s + 1 + o) });
  }
  _generate() {
    const e = this._adapter,
      s = this.min,
      o = this.max,
      a = this.options,
      c = a.time,
      d =
        c.unit ||
        determineUnitForAutoTicks(c.minUnit, s, o, this._getLabelCapacity(s)),
      h = valueOrDefault(a.ticks.stepSize, 1),
      g = d === "week" ? c.isoWeekday : !1,
      b = isNumber(g) || g === !0,
      j = {};
    let _ = s,
      $,
      _e;
    if (
      (b && (_ = +e.startOf(_, "isoWeek", g)),
      (_ = +e.startOf(_, b ? "day" : d)),
      e.diff(o, s, d) > 1e5 * h)
    )
      throw new Error(
        s + " and " + o + " are too far apart with stepSize of " + h + " " + d
      );
    const nt = a.ticks.source === "data" && this.getDataTimestamps();
    for ($ = _, _e = 0; $ < o; $ = +e.add($, h, d), _e++) addTick(j, $, nt);
    return (
      ($ === o || a.bounds === "ticks" || _e === 1) && addTick(j, $, nt),
      Object.keys(j)
        .sort(sorter)
        .map((it) => +it)
    );
  }
  getLabelForValue(e) {
    const s = this._adapter,
      o = this.options.time;
    return o.tooltipFormat
      ? s.format(e, o.tooltipFormat)
      : s.format(e, o.displayFormats.datetime);
  }
  format(e, s) {
    const a = this.options.time.displayFormats,
      c = this._unit,
      d = s || a[c];
    return this._adapter.format(e, d);
  }
  _tickFormatFunction(e, s, o, a) {
    const c = this.options,
      d = c.ticks.callback;
    if (d) return callback(d, [e, s, o], this);
    const h = c.time.displayFormats,
      g = this._unit,
      b = this._majorUnit,
      j = g && h[g],
      _ = b && h[b],
      $ = o[s],
      _e = b && _ && $ && $.major;
    return this._adapter.format(e, a || (_e ? _ : j));
  }
  generateTickLabels(e) {
    let s, o, a;
    for (s = 0, o = e.length; s < o; ++s)
      (a = e[s]), (a.label = this._tickFormatFunction(a.value, s, e));
  }
  getDecimalForValue(e) {
    return e === null ? NaN : (e - this.min) / (this.max - this.min);
  }
  getPixelForValue(e) {
    const s = this._offsets,
      o = this.getDecimalForValue(e);
    return this.getPixelForDecimal((s.start + o) * s.factor);
  }
  getValueForPixel(e) {
    const s = this._offsets,
      o = this.getDecimalForPixel(e) / s.factor - s.end;
    return this.min + o * (this.max - this.min);
  }
  _getLabelSize(e) {
    const s = this.options.ticks,
      o = this.ctx.measureText(e).width,
      a = toRadians(this.isHorizontal() ? s.maxRotation : s.minRotation),
      c = Math.cos(a),
      d = Math.sin(a),
      h = this._resolveTickFontOptions(0).size;
    return { w: o * c + h * d, h: o * d + h * c };
  }
  _getLabelCapacity(e) {
    const s = this.options.time,
      o = s.displayFormats,
      a = o[s.unit] || o.millisecond,
      c = this._tickFormatFunction(
        e,
        0,
        ticksFromTimestamps(this, [e], this._majorUnit),
        a
      ),
      d = this._getLabelSize(c),
      h =
        Math.floor(this.isHorizontal() ? this.width / d.w : this.height / d.h) -
        1;
    return h > 0 ? h : 1;
  }
  getDataTimestamps() {
    let e = this._cache.data || [],
      s,
      o;
    if (e.length) return e;
    const a = this.getMatchingVisibleMetas();
    if (this._normalized && a.length)
      return (this._cache.data = a[0].controller.getAllParsedValues(this));
    for (s = 0, o = a.length; s < o; ++s)
      e = e.concat(a[s].controller.getAllParsedValues(this));
    return (this._cache.data = this.normalize(e));
  }
  getLabelTimestamps() {
    const e = this._cache.labels || [];
    let s, o;
    if (e.length) return e;
    const a = this.getLabels();
    for (s = 0, o = a.length; s < o; ++s) e.push(parse(this, a[s]));
    return (this._cache.labels = this._normalized ? e : this.normalize(e));
  }
  normalize(e) {
    return _arrayUnique(e.sort(sorter));
  }
}
St(TimeScale, "id", "time"),
  St(TimeScale, "defaults", {
    bounds: "data",
    adapters: {},
    time: {
      parser: !1,
      unit: !1,
      round: !1,
      isoWeekday: !1,
      minUnit: "millisecond",
      displayFormats: {},
    },
    ticks: { source: "auto", callback: !1, major: { enabled: !1 } },
  });
function interpolate(i, e, s) {
  let o = 0,
    a = i.length - 1,
    c,
    d,
    h,
    g;
  s
    ? (e >= i[o].pos &&
        e <= i[a].pos &&
        ({ lo: o, hi: a } = _lookupByKey(i, "pos", e)),
      ({ pos: c, time: h } = i[o]),
      ({ pos: d, time: g } = i[a]))
    : (e >= i[o].time &&
        e <= i[a].time &&
        ({ lo: o, hi: a } = _lookupByKey(i, "time", e)),
      ({ time: c, pos: h } = i[o]),
      ({ time: d, pos: g } = i[a]));
  const b = d - c;
  return b ? h + ((g - h) * (e - c)) / b : h;
}
class TimeSeriesScale extends TimeScale {
  constructor(e) {
    super(e),
      (this._table = []),
      (this._minPos = void 0),
      (this._tableRange = void 0);
  }
  initOffsets() {
    const e = this._getTimestampsForTable(),
      s = (this._table = this.buildLookupTable(e));
    (this._minPos = interpolate(s, this.min)),
      (this._tableRange = interpolate(s, this.max) - this._minPos),
      super.initOffsets(e);
  }
  buildLookupTable(e) {
    const { min: s, max: o } = this,
      a = [],
      c = [];
    let d, h, g, b, j;
    for (d = 0, h = e.length; d < h; ++d)
      (b = e[d]), b >= s && b <= o && a.push(b);
    if (a.length < 2)
      return [
        { time: s, pos: 0 },
        { time: o, pos: 1 },
      ];
    for (d = 0, h = a.length; d < h; ++d)
      (j = a[d + 1]),
        (g = a[d - 1]),
        (b = a[d]),
        Math.round((j + g) / 2) !== b && c.push({ time: b, pos: d / (h - 1) });
    return c;
  }
  _generate() {
    const e = this.min,
      s = this.max;
    let o = super.getDataTimestamps();
    return (
      (!o.includes(e) || !o.length) && o.splice(0, 0, e),
      (!o.includes(s) || o.length === 1) && o.push(s),
      o.sort((a, c) => a - c)
    );
  }
  _getTimestampsForTable() {
    let e = this._cache.all || [];
    if (e.length) return e;
    const s = this.getDataTimestamps(),
      o = this.getLabelTimestamps();
    return (
      s.length && o.length
        ? (e = this.normalize(s.concat(o)))
        : (e = s.length ? s : o),
      (e = this._cache.all = e),
      e
    );
  }
  getDecimalForValue(e) {
    return (interpolate(this._table, e) - this._minPos) / this._tableRange;
  }
  getValueForPixel(e) {
    const s = this._offsets,
      o = this.getDecimalForPixel(e) / s.factor - s.end;
    return interpolate(this._table, o * this._tableRange + this._minPos, !0);
  }
}
St(TimeSeriesScale, "id", "timeseries"),
  St(TimeSeriesScale, "defaults", TimeScale.defaults);
const defaultDatasetIdKey = "label";
function reforwardRef(i, e) {
  typeof i == "function" ? i(e) : i && (i.current = e);
}
function setOptions(i, e) {
  const s = i.options;
  s && e && Object.assign(s, e);
}
function setLabels(i, e) {
  i.labels = e;
}
function setDatasets(i, e) {
  let s =
    arguments.length > 2 && arguments[2] !== void 0
      ? arguments[2]
      : defaultDatasetIdKey;
  const o = [];
  i.datasets = e.map((a) => {
    const c = i.datasets.find((d) => d[s] === a[s]);
    return !c || !a.data || o.includes(c)
      ? { ...a }
      : (o.push(c), Object.assign(c, a), c);
  });
}
function cloneData(i) {
  let e =
    arguments.length > 1 && arguments[1] !== void 0
      ? arguments[1]
      : defaultDatasetIdKey;
  const s = { labels: [], datasets: [] };
  return setLabels(s, i.labels), setDatasets(s, i.datasets, e), s;
}
function ChartComponent(i, e) {
  const {
      height: s = 150,
      width: o = 300,
      redraw: a = !1,
      datasetIdKey: c,
      type: d,
      data: h,
      options: g,
      plugins: b = [],
      fallbackContent: j,
      updateMode: _,
      ...$
    } = i,
    _e = reactExports.useRef(null),
    nt = reactExports.useRef(null),
    it = () => {
      _e.current &&
        ((nt.current = new Chart$2(_e.current, {
          type: d,
          data: cloneData(h, c),
          options: g && { ...g },
          plugins: b,
        })),
        reforwardRef(e, nt.current));
    },
    st = () => {
      reforwardRef(e, null),
        nt.current && (nt.current.destroy(), (nt.current = null));
    };
  return (
    reactExports.useEffect(() => {
      !a && nt.current && g && setOptions(nt.current, g);
    }, [a, g]),
    reactExports.useEffect(() => {
      !a && nt.current && setLabels(nt.current.config.data, h.labels);
    }, [a, h.labels]),
    reactExports.useEffect(() => {
      !a &&
        nt.current &&
        h.datasets &&
        setDatasets(nt.current.config.data, h.datasets, c);
    }, [a, h.datasets]),
    reactExports.useEffect(() => {
      nt.current && (a ? (st(), setTimeout(it)) : nt.current.update(_));
    }, [a, g, h.labels, h.datasets, _]),
    reactExports.useEffect(() => {
      nt.current && (st(), setTimeout(it));
    }, [d]),
    reactExports.useEffect(() => (it(), () => st()), []),
    React$2.createElement(
      "canvas",
      { ref: _e, role: "img", height: s, width: o, ...$ },
      j
    )
  );
}
const Chart$1 = reactExports.forwardRef(ChartComponent);
function createTypedChart(i, e) {
  return (
    Chart$2.register(e),
    reactExports.forwardRef((s, o) =>
      React$2.createElement(Chart$1, { ...s, ref: o, type: i })
    )
  );
}
const Doughnut = createTypedChart("doughnut", DoughnutController),
  tokenImg = "/assets/chartmimg.png";
Chart$2.register(ArcElement, plugin_tooltip, plugin_legend);
function Chart() {
  const i = [
      // { name: "95% Circulating Supply", percent: 95, color: "#FFAC6B" },
      { name: "100% Burned", percent: 3, color: "#F0353C" },
      // { name: "2% Vitalik ", percent: 2, color: "#FFFA85" },
    ],
    e = {
      labels: i.map((o) => o.name),
      datasets: [
        {
          label: "Value",
          data: i.map((o) => o.percent),
          backgroundColor: i.map((o) => o.color),
          borderColor: "#000",
          borderWidth: 0,
          hoverOffset: 0,
          borderRadius: 0,
          cutout: 20,
        },
      ],
    },
    s = {
      offset: 0,
      responsive: !0,
      maintainAspectRatio: !0,
      aspectRatio: 1,
      plugins: {
        legend: { display: !1 },
        tooltip: {
          enabled: !0,
          displayColors: !1,
          callbacks: {
            label: function (o) {
              return "";
            },
          },
        },
      },
    };
  return jsxRuntimeExports.jsxs("div", {
    className: "chart  relative z-1 max-w-[398px] mb-12 md:me-8",
    children: [
      jsxRuntimeExports.jsx("div", {
        className:
          "tokenomics-logo absolute top-1/2 left-1/2 -translate-y-2/4 -translate-x-2/4 z-n1",
        children: jsxRuntimeExports.jsx("img", { src: tokenImg, alt: "" }),
      }),
      jsxRuntimeExports.jsx(Doughnut, { data: e, options: s }),
    ],
  });
}
var bundle = (function (i) {
  var e = {};
  function s(o) {
    if (e[o]) return e[o].exports;
    var a = (e[o] = { i: o, l: !1, exports: {} });
    return i[o].call(a.exports, a, a.exports, s), (a.l = !0), a.exports;
  }
  return (
    (s.m = i),
    (s.c = e),
    (s.d = function (o, a, c) {
      s.o(o, a) || Object.defineProperty(o, a, { enumerable: !0, get: c });
    }),
    (s.r = function (o) {
      typeof Symbol < "u" &&
        Symbol.toStringTag &&
        Object.defineProperty(o, Symbol.toStringTag, { value: "Module" }),
        Object.defineProperty(o, "__esModule", { value: !0 });
    }),
    (s.t = function (o, a) {
      if (
        (1 & a && (o = s(o)),
        8 & a || (4 & a && typeof o == "object" && o && o.__esModule))
      )
        return o;
      var c = Object.create(null);
      if (
        (s.r(c),
        Object.defineProperty(c, "default", { enumerable: !0, value: o }),
        2 & a && typeof o != "string")
      )
        for (var d in o)
          s.d(
            c,
            d,
            function (h) {
              return o[h];
            }.bind(null, d)
          );
      return c;
    }),
    (s.n = function (o) {
      var a =
        o && o.__esModule
          ? function () {
              return o.default;
            }
          : function () {
              return o;
            };
      return s.d(a, "a", a), a;
    }),
    (s.o = function (o, a) {
      return Object.prototype.hasOwnProperty.call(o, a);
    }),
    (s.p = ""),
    s((s.s = 2))
  );
})([
  function (i, e) {
    i.exports = propTypesExports;
  },
  function (i, e) {
    i.exports = reactExports;
  },
  function (module, __webpack_exports__, __webpack_require__) {
    __webpack_require__.r(__webpack_exports__),
      function (module) {
        var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1),
          react__WEBPACK_IMPORTED_MODULE_0___default = __webpack_require__.n(
            react__WEBPACK_IMPORTED_MODULE_0__
          ),
          prop_types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(0),
          prop_types__WEBPACK_IMPORTED_MODULE_1___default =
            __webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_1__),
          enterModule;
        function _typeof(i) {
          return (_typeof =
            typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
              ? function (e) {
                  return typeof e;
                }
              : function (e) {
                  return e &&
                    typeof Symbol == "function" &&
                    e.constructor === Symbol &&
                    e !== Symbol.prototype
                    ? "symbol"
                    : typeof e;
                })(i);
        }
        function _extends() {
          return (_extends =
            Object.assign ||
            function (i) {
              for (var e = 1; e < arguments.length; e++) {
                var s = arguments[e];
                for (var o in s)
                  Object.prototype.hasOwnProperty.call(s, o) && (i[o] = s[o]);
              }
              return i;
            }).apply(this, arguments);
        }
        function _classCallCheck(i, e) {
          if (!(i instanceof e))
            throw new TypeError("Cannot call a class as a function");
        }
        function _defineProperties(i, e) {
          for (var s = 0; s < e.length; s++) {
            var o = e[s];
            (o.enumerable = o.enumerable || !1),
              (o.configurable = !0),
              "value" in o && (o.writable = !0),
              Object.defineProperty(i, o.key, o);
          }
        }
        function _createClass(i, e, s) {
          return e && _defineProperties(i.prototype, e), i;
        }
        function _inherits(i, e) {
          if (typeof e != "function" && e !== null)
            throw new TypeError(
              "Super expression must either be null or a function"
            );
          (i.prototype = Object.create(e && e.prototype, {
            constructor: { value: i, writable: !0, configurable: !0 },
          })),
            e && _setPrototypeOf(i, e);
        }
        function _setPrototypeOf(i, e) {
          return (_setPrototypeOf =
            Object.setPrototypeOf ||
            function (s, o) {
              return (s.__proto__ = o), s;
            })(i, e);
        }
        function _createSuper(i) {
          return function () {
            var e,
              s = _getPrototypeOf(i);
            if (_isNativeReflectConstruct()) {
              var o = _getPrototypeOf(this).constructor;
              e = Reflect.construct(s, arguments, o);
            } else e = s.apply(this, arguments);
            return _possibleConstructorReturn(this, e);
          };
        }
        function _possibleConstructorReturn(i, e) {
          return !e || (_typeof(e) !== "object" && typeof e != "function")
            ? _assertThisInitialized(i)
            : e;
        }
        function _assertThisInitialized(i) {
          if (i === void 0)
            throw new ReferenceError(
              "this hasn't been initialised - super() hasn't been called"
            );
          return i;
        }
        function _isNativeReflectConstruct() {
          if (
            typeof Reflect > "u" ||
            !Reflect.construct ||
            Reflect.construct.sham
          )
            return !1;
          if (typeof Proxy == "function") return !0;
          try {
            return (
              Date.prototype.toString.call(
                Reflect.construct(Date, [], function () {})
              ),
              !0
            );
          } catch {
            return !1;
          }
        }
        function _getPrototypeOf(i) {
          return (_getPrototypeOf = Object.setPrototypeOf
            ? Object.getPrototypeOf
            : function (e) {
                return e.__proto__ || Object.getPrototypeOf(e);
              })(i);
        }
        function _defineProperty(i, e, s) {
          return (
            e in i
              ? Object.defineProperty(i, e, {
                  value: s,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
                })
              : (i[e] = s),
            i
          );
        }
        (enterModule =
          typeof reactHotLoaderGlobal < "u"
            ? reactHotLoaderGlobal.enterModule
            : void 0),
          enterModule && enterModule(module),
          typeof reactHotLoaderGlobal < "u" &&
            reactHotLoaderGlobal.default.signature;
        var ReactAudioPlayer = (function (_Component) {
          _inherits(ReactAudioPlayer, _Component);
          var _super = _createSuper(ReactAudioPlayer);
          function ReactAudioPlayer() {
            var i;
            _classCallCheck(this, ReactAudioPlayer);
            for (var e = arguments.length, s = new Array(e), o = 0; o < e; o++)
              s[o] = arguments[o];
            return (
              _defineProperty(
                _assertThisInitialized(
                  (i = _super.call.apply(_super, [this].concat(s)))
                ),
                "audioEl",
                react__WEBPACK_IMPORTED_MODULE_0___default.a.createRef()
              ),
              _defineProperty(
                _assertThisInitialized(i),
                "listenTracker",
                void 0
              ),
              _defineProperty(
                _assertThisInitialized(i),
                "onError",
                function (a) {
                  var c, d;
                  return (c = (d = i.props).onError) === null || c === void 0
                    ? void 0
                    : c.call(d, a);
                }
              ),
              _defineProperty(
                _assertThisInitialized(i),
                "onCanPlay",
                function (a) {
                  var c, d;
                  return (c = (d = i.props).onCanPlay) === null || c === void 0
                    ? void 0
                    : c.call(d, a);
                }
              ),
              _defineProperty(
                _assertThisInitialized(i),
                "onCanPlayThrough",
                function (a) {
                  var c, d;
                  return (c = (d = i.props).onCanPlayThrough) === null ||
                    c === void 0
                    ? void 0
                    : c.call(d, a);
                }
              ),
              _defineProperty(
                _assertThisInitialized(i),
                "onPlay",
                function (a) {
                  var c, d;
                  i.setListenTrack(),
                    (c = (d = i.props).onPlay) === null ||
                      c === void 0 ||
                      c.call(d, a);
                }
              ),
              _defineProperty(
                _assertThisInitialized(i),
                "onAbort",
                function (a) {
                  var c, d;
                  i.clearListenTrack(),
                    (c = (d = i.props).onAbort) === null ||
                      c === void 0 ||
                      c.call(d, a);
                }
              ),
              _defineProperty(
                _assertThisInitialized(i),
                "onEnded",
                function (a) {
                  var c, d;
                  i.clearListenTrack(),
                    (c = (d = i.props).onEnded) === null ||
                      c === void 0 ||
                      c.call(d, a);
                }
              ),
              _defineProperty(
                _assertThisInitialized(i),
                "onPause",
                function (a) {
                  var c, d;
                  i.clearListenTrack(),
                    (c = (d = i.props).onPause) === null ||
                      c === void 0 ||
                      c.call(d, a);
                }
              ),
              _defineProperty(
                _assertThisInitialized(i),
                "onSeeked",
                function (a) {
                  var c, d;
                  (c = (d = i.props).onSeeked) === null ||
                    c === void 0 ||
                    c.call(d, a);
                }
              ),
              _defineProperty(
                _assertThisInitialized(i),
                "onLoadedMetadata",
                function (a) {
                  var c, d;
                  (c = (d = i.props).onLoadedMetadata) === null ||
                    c === void 0 ||
                    c.call(d, a);
                }
              ),
              _defineProperty(
                _assertThisInitialized(i),
                "onVolumeChanged",
                function (a) {
                  var c, d;
                  (c = (d = i.props).onVolumeChanged) === null ||
                    c === void 0 ||
                    c.call(d, a);
                }
              ),
              i
            );
          }
          return (
            _createClass(ReactAudioPlayer, [
              {
                key: "componentDidMount",
                value: function () {
                  var i = this.audioEl.current;
                  i &&
                    (this.updateVolume(this.props.volume),
                    i.addEventListener("error", this.onError),
                    i.addEventListener("canplay", this.onCanPlay),
                    i.addEventListener("canplaythrough", this.onCanPlayThrough),
                    i.addEventListener("play", this.onPlay),
                    i.addEventListener("abort", this.onAbort),
                    i.addEventListener("ended", this.onEnded),
                    i.addEventListener("pause", this.onPause),
                    i.addEventListener("seeked", this.onSeeked),
                    i.addEventListener("loadedmetadata", this.onLoadedMetadata),
                    i.addEventListener("volumechange", this.onVolumeChanged));
                },
              },
              {
                key: "componentWillUnmount",
                value: function () {
                  var i = this.audioEl.current;
                  i &&
                    (i.removeEventListener("error", this.onError),
                    i.removeEventListener("canplay", this.onCanPlay),
                    i.removeEventListener(
                      "canplaythrough",
                      this.onCanPlayThrough
                    ),
                    i.removeEventListener("play", this.onPlay),
                    i.removeEventListener("abort", this.onAbort),
                    i.removeEventListener("ended", this.onEnded),
                    i.removeEventListener("pause", this.onPause),
                    i.removeEventListener("seeked", this.onSeeked),
                    i.removeEventListener(
                      "loadedmetadata",
                      this.onLoadedMetadata
                    ),
                    i.removeEventListener(
                      "volumechange",
                      this.onVolumeChanged
                    ));
                },
              },
              {
                key: "componentDidUpdate",
                value: function (i) {
                  this.updateVolume(this.props.volume);
                },
              },
              {
                key: "setListenTrack",
                value: function () {
                  var i = this;
                  if (!this.listenTracker) {
                    var e = this.props.listenInterval;
                    this.listenTracker = window.setInterval(function () {
                      var s, o;
                      i.audioEl.current &&
                        ((s = (o = i.props).onListen) === null ||
                          s === void 0 ||
                          s.call(o, i.audioEl.current.currentTime));
                    }, e);
                  }
                },
              },
              {
                key: "updateVolume",
                value: function (i) {
                  var e = this.audioEl.current;
                  e !== null &&
                    typeof i == "number" &&
                    i !== (e == null ? void 0 : e.volume) &&
                    (e.volume = i);
                },
              },
              {
                key: "clearListenTrack",
                value: function () {
                  this.listenTracker &&
                    (clearInterval(this.listenTracker),
                    delete this.listenTracker);
                },
              },
              {
                key: "render",
                value: function () {
                  var i =
                      this.props.children ||
                      react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(
                        "p",
                        null,
                        "Your browser does not support the ",
                        react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(
                          "code",
                          null,
                          "audio"
                        ),
                        " element."
                      ),
                    e = this.props.controls !== !1,
                    s = this.props.title ? this.props.title : this.props.src,
                    o = {};
                  return (
                    this.props.controlsList &&
                      (o.controlsList = this.props.controlsList),
                    react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(
                      "audio",
                      _extends(
                        {
                          autoPlay: this.props.autoPlay,
                          className: "react-audio-player ".concat(
                            this.props.className
                          ),
                          controls: e,
                          crossOrigin: this.props.crossOrigin,
                          id: this.props.id,
                          loop: this.props.loop,
                          muted: this.props.muted,
                          preload: this.props.preload,
                          ref: this.audioEl,
                          src: this.props.src,
                          style: this.props.style,
                          title: s,
                        },
                        o
                      ),
                      i
                    )
                  );
                },
              },
              {
                key: "__reactstandin__regenerateByEval",
                value: function __reactstandin__regenerateByEval(key, code) {
                  this[key] = eval(code);
                },
              },
            ]),
            ReactAudioPlayer
          );
        })(react__WEBPACK_IMPORTED_MODULE_0__.Component);
        _defineProperty(ReactAudioPlayer, "propTypes", void 0),
          _defineProperty(ReactAudioPlayer, "defaultProps", void 0),
          (ReactAudioPlayer.defaultProps = {
            autoPlay: !1,
            children: null,
            className: "",
            controls: !1,
            controlsList: "",
            id: "",
            listenInterval: 1e4,
            loop: !1,
            muted: !1,
            onAbort: function () {},
            onCanPlay: function () {},
            onCanPlayThrough: function () {},
            onEnded: function () {},
            onError: function () {},
            onListen: function () {},
            onPause: function () {},
            onPlay: function () {},
            onSeeked: function () {},
            onVolumeChanged: function () {},
            onLoadedMetadata: function () {},
            preload: "metadata",
            style: {},
            title: "",
            volume: 1,
          }),
          (ReactAudioPlayer.propTypes = {
            autoPlay: prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.bool,
            children: prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.element,
            className: prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.string,
            controls: prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.bool,
            controlsList:
              prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.string,
            crossOrigin:
              prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.string,
            id: prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.string,
            listenInterval:
              prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.number,
            loop: prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.bool,
            muted: prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.bool,
            onAbort: prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.func,
            onCanPlay: prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.func,
            onCanPlayThrough:
              prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.func,
            onEnded: prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.func,
            onError: prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.func,
            onListen: prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.func,
            onLoadedMetadata:
              prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.func,
            onPause: prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.func,
            onPlay: prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.func,
            onSeeked: prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.func,
            onVolumeChanged:
              prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.func,
            preload: prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.oneOf([
              "",
              "none",
              "metadata",
              "auto",
            ]),
            src: prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.string,
            style: prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.objectOf(
              prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.string
            ),
            title: prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.string,
            volume: prop_types__WEBPACK_IMPORTED_MODULE_1___default.a.number,
          });
        var _default = ReactAudioPlayer,
          reactHotLoader,
          leaveModule;
        (__webpack_exports__.default = _default),
          (reactHotLoader =
            typeof reactHotLoaderGlobal < "u"
              ? reactHotLoaderGlobal.default
              : void 0),
          reactHotLoader &&
            (reactHotLoader.register(
              ReactAudioPlayer,
              "ReactAudioPlayer",
              "/home/justin/Projects/react-audio-player/src/index.tsx"
            ),
            reactHotLoader.register(
              _default,
              "default",
              "/home/justin/Projects/react-audio-player/src/index.tsx"
            )),
          (leaveModule =
            typeof reactHotLoaderGlobal < "u"
              ? reactHotLoaderGlobal.leaveModule
              : void 0),
          leaveModule && leaveModule(module);
      }.call(this, __webpack_require__(3)(module));
  },
  function (i, e) {
    i.exports = function (s) {
      if (!s.webpackPolyfill) {
        var o = Object.create(s);
        o.children || (o.children = []),
          Object.defineProperty(o, "loaded", {
            enumerable: !0,
            get: function () {
              return o.l;
            },
          }),
          Object.defineProperty(o, "id", {
            enumerable: !0,
            get: function () {
              return o.i;
            },
          }),
          Object.defineProperty(o, "exports", { enumerable: !0 }),
          (o.webpackPolyfill = 1);
      }
      return o;
    };
  },
]);
const ReactAudioPlayer = getDefaultExportFromCjs(bundle);
function FaPause(i) {
  return GenIcon({
    attr: { viewBox: "0 0 448 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M144 479H48c-26.5 0-48-21.5-48-48V79c0-26.5 21.5-48 48-48h96c26.5 0 48 21.5 48 48v352c0 26.5-21.5 48-48 48zm304-48V79c0-26.5-21.5-48-48-48h-96c-26.5 0-48 21.5-48 48v352c0 26.5 21.5 48 48 48h96c26.5 0 48-21.5 48-48z",
        },
        child: [],
      },
    ],
  })(i);
}
function FaPlay(i) {
  return GenIcon({
    attr: { viewBox: "0 0 448 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z",
        },
        child: [],
      },
    ],
  })(i);
}
function Listen() {
  const [i, e] = reactExports.useState(!1),
    s = reactExports.useRef(null),
    o = () => {
      const a = s.current.audioEl.current;
      i ? a.pause() : a.play(), e(!i);
    };
  return jsxRuntimeExports.jsx("div", {
    className: "listen text-center",
    children: jsxRuntimeExports.jsxs("div", {
      className: "player flex items-center justify-between",
      children: [
        jsxRuntimeExports.jsx("img", { src: playerlogo, alt: "" }),
        jsxRuntimeExports.jsx(ReactAudioPlayer, {
          ref: s,
          src: song,
          controls: !0,
          className: "custom-audio-player",
        }),
        jsxRuntimeExports.jsx("div", {
          className:
            "playbtn bg-[#FFE6B2] border border-black rounded-full w-[70px] h-[70px] flex items-center justify-center relative cursor-pointer",
          children: jsxRuntimeExports.jsx("button", {
            className: "soundOneOff",
            onClick: o,
            children: i
              ? jsxRuntimeExports.jsx(FaPause, {
                  className:
                    "absolute left-1/2 top-1/2 w-6 h-6 text-black z-30 translate-x-[-50%] translate-y-[-50%]",
                })
              : jsxRuntimeExports.jsx(FaPlay, {
                  className:
                    "absolute left-1/2 top-1/2 w-6 h-6 text-black z-30 translate-x-[-50%] translate-y-[-50%]",
                }),
          }),
        }),
      ],
    }),
  });
}
function MarketingWallet() {
  const i = "0xd2e493c0EFCDdf9569b2Bc4e186832E9f98457A4",
    [e, s] = reactExports.useState(!1),
    o = () => {
      navigator.clipboard.writeText(i),
        s(!0),
        setTimeout(() => {
          s(!1);
        }, 3e3);
    };
  return jsxRuntimeExports.jsx("div", {
    className:
      "bg-[#FFDD96] p-1 border border-black rounded-[10px] max-w-max address-block",
    children: jsxRuntimeExports.jsxs("div", {
      className:
        "token flex items-center gap-4 justify-between py-3 px-[14px] rounded-[10px] bg-[#FFEABE]  border border-black relative z-[1]",
      children: [
        jsxRuntimeExports.jsxs("div", {
          className: "overflow-auto copy-text",
          children: [
            " ",
            jsxRuntimeExports.jsx("p", {
              className:
                "text-xs md:text-[17.49px] font-bold  tracking-[0.29px] capitalize text-black w-[220px] md:w-full",
              children: i,
            }),
          ],
        }),
        jsxRuntimeExports.jsx("button", {
          onClick: () => o(),
          className: "bg-transparent p-0 border-0",
          children: e
            ? jsxRuntimeExports.jsx(LuCopyCheck, {
                className: "w-5 h-5 text-black",
              })
            : jsxRuntimeExports.jsx(LuCopy, {
                className: "w-5 h-5 text-black",
              }),
        }),
      ],
    }),
  });
}
function ChartArea() {
  return jsxRuntimeExports.jsx("div", {
    className: "chartarea pb-10 lg:pb-10",
    id: "chartarea",
    children: jsxRuntimeExports.jsxs(Container, {
      children: [
        jsxRuntimeExports.jsxs("div", {
          className: "chartbox",
          children: [
            jsxRuntimeExports.jsx("h2", {
              className: "",
              children: "TOKENOMICS",
            }),
            jsxRuntimeExports.jsxs(Row, {
              className: "justify-between items-center",
              children: [
                jsxRuntimeExports.jsx(Col, {
                  xs: 12,
                  md: 7,
                  children: jsxRuntimeExports.jsx("div", {
                    className: "tokenomics-data",
                    children: jsxRuntimeExports.jsxs("ul", {
                      className: "mb-4 lg:mb-[18px]",
                      children: [
                        jsxRuntimeExports.jsxs("li", {
                          children: [
                            jsxRuntimeExports.jsx("a", {
                              // target: "_blank",
                              // href: "https://etherscan.io/address/0xTBA#code",
                              children: "Contract",
                            }),
                            jsxRuntimeExports.jsx(Contract, {}),
                          ],
                        }),
                        jsxRuntimeExports.jsx("li", {
                          className: "",
                          children: jsxRuntimeExports.jsx("a", {
                            // target: "_blank",
                            // href: "https://etherscan.io/tx/0xTBA",
                            children: "LP Burned : 100%",
                          }),
                        }),
                        // jsxRuntimeExports.jsx("li", {
                        //   children: jsxRuntimeExports.jsx("a", {
                        //     target: "_blank",
                        //     href: "https://etherscan.io/tx/0xc88fc8b41fccbd0542a37c56e0ee5de987e44c6349ae41dc49878af3a20b0d86",
                        //     children: "Contract renounced",
                        //   }),
                        // }),
                        // jsxRuntimeExports.jsx("li", {
                        //   children: jsxRuntimeExports.jsx("a", {
                        //     target: "_blank",
                        //     href: "https://etherscan.io/token/0xTBA?a=0xd8da6bf26964af9d7eed9e03e53415d37aa96045",
                        //     children: "2% sent to Vitalik",
                        //   }),
                        // }),
                        // jsxRuntimeExports.jsxs("li", {
                        //   children: [
                        //     jsxRuntimeExports.jsx("a", {
                        //       target: "_blank",
                        //       href: "https://etherscan.io/token/0xTBA?a=0xd2e493c0EFCDdf9569b2Bc4e186832E9f98457A4",
                        //       children: "Multisig Marketing Wallet",
                        //     }),
                        //     jsxRuntimeExports.jsx(MarketingWallet, {}),
                        //   ],
                        // }),
                      ],
                    }),
                  }),
                }),
                jsxRuntimeExports.jsx(Col, {
                  xs: 12,
                  md: 4,
                  children: jsxRuntimeExports.jsx(Chart, {}),
                }),
              ],
            }),
            jsxRuntimeExports.jsxs("div", {
              className:
                "tokenomos-box md:flex items-center justify-between gap-5 md:gap-8 lg:gap-10",
              children: [
                jsxRuntimeExports.jsxs("div", {
                  // href: "https://etherscan.io/token/0xTBA?a=0x000000000000000000000000000000000000dead",
                  // target: "_blank",
                  className: "area py-4 lg:py-[18px] mb-5 md:mb-0",
                  children: [
                    jsxRuntimeExports.jsx("p", {
                      className: "title",
                      children: "100% burned",
                    }),
                    jsxRuntimeExports.jsx("p", { children: " " }),
                  ],
                }),
                jsxRuntimeExports.jsxs("div", {
                  className:
                    "area py-4 lg:py-[18px] mb-5 md:mb-0 !bg-[#FFD4D6]",
                  children: [
                    jsxRuntimeExports.jsx("p", {
                      className: "!text-[#F0353C] title",
                      children: "Supply: 1B",
                    }),
                    jsxRuntimeExports.jsx("p", { children: "Ticker: RYUJI" }),
                  ],
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "area py-4 lg:py-[18px]",
                  children: [
                    jsxRuntimeExports.jsx("p", {
                      className: "title",
                      children: "0/0 ",
                    }),
                    jsxRuntimeExports.jsx("p", { children: "Tax" }),
                  ],
                }),
              ],
            }),
          ],
        }),
        // jsxRuntimeExports.jsxs("div", {
        //   className: "audoarea mt-6 md:mt-10",
        //   children: [
        //     jsxRuntimeExports.jsx("h5", {
        //       className: "mb-5 lg:mb-6 capitalize",
        //       children: "Maru Song",
        //     }),
        //     jsxRuntimeExports.jsx(Listen, {}),
        //   ],
        // }),
      ],
    }),
  });
}
function Tokenomics() {
  return jsxRuntimeExports.jsxs("div", {
    className: "tokenomics pb-5 relative z-[1]",
    children: [
      jsxRuntimeExports.jsxs("div", {
        className: "image",
        children: [
          jsxRuntimeExports.jsx("img", { src: img1, alt: "" }),
          jsxRuntimeExports.jsx("img", {
            src: imgBg,
            className: "imgBg",
            alt: "",
          }),
        ],
      }),
      jsxRuntimeExports.jsx("img", {
        src: shap,
        className: "absolute right-0 hidden md:block -bottom-14 -z-10",
        alt: "",
      }),
      jsxRuntimeExports.jsx(Container, {
        children: jsxRuntimeExports.jsx(Row, {
          className: "justify-end",
          children: jsxRuntimeExports.jsx(Col, {
            xs: 12,
            md: 7,
            children: jsxRuntimeExports.jsxs("div", {
              className: "community-content",
              children: [
                jsxRuntimeExports.jsxs("h2", {
                  className: "mb-3 md:mb-4 lg:mb-6",
                  children: [
                    "COMUNITY ",
                    jsxRuntimeExports.jsx("br", {}),
                    " ",
                    jsxRuntimeExports.jsx("span", { children: "TAKE OVER" }),
                  ],
                }),
                jsxRuntimeExports.jsx("p", {
                  className: "mb-4 md:mb-6 lg:mb-8",
                  children:
                    "The power is shifting into the hands of the people! The RYUJI community has taken control, turning this project into a full-blown, community-driven revolution. This isn’t just a takeover—it's the beginning of a new era where the community drives the direction, decisions, and future of the project.",
                }),
                jsxRuntimeExports.jsxs("div", {
                  className:
                    "community-btn flex gap-6 xl:gap-8 justify-center md:justify-end",
                  children: [
                    jsxRuntimeExports.jsx("a", {
                      href: "https://app.uniswap.org/swap?inputCurrency=ETH&outputCurrency=0x7AfD0d633e0A2b1db97506d97CAdc880C894EcA9",
                      target: "_blank",
                      className: "btn y !bg-[#FFBD31]",
                      children: "BUY $RYUJI",
                    }),
                    jsxRuntimeExports.jsx("a", {
                      href: "https://dexscreener.com/ethereum/0xde935482269f365e2e3d49221bf3964dc4b9f015",
                      target: "_blank",
                      className: "btn r",
                      children: "VIEW CHART",
                    }),
                  ],
                }),
              ],
            }),
          }),
        }),
      }),
      jsxRuntimeExports.jsx(ChartArea, {}),
    ],
  });
}
const logo = "/assets/footer-logo.png";
function Footer() {
  return jsxRuntimeExports.jsx("div", {
    className: "footer",
    children: jsxRuntimeExports.jsx(Container, {
      children: jsxRuntimeExports.jsx(Row, {
        children: jsxRuntimeExports.jsx(Col, {
          xs: 12,
          children: jsxRuntimeExports.jsxs("div", {
            className: "footer-wrap",
            children: [
              jsxRuntimeExports.jsx("div", {
                className: "footer-logo text-center mb-8 md:mb-0",
                children: jsxRuntimeExports.jsx("a", {
                  href: "",
                  children: jsxRuntimeExports.jsx("img", {
                    src: logo,
                    alt: "Home",
                    className: "mx-auto",
                  }),
                }),
              }),
              jsxRuntimeExports.jsxs("div", {
                className:
                  "footer-content text-center md:text-start md:flex justify-between items-center",
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    className: "left max-w-[450px] lg:max-w-[630px]",
                    children: [
                      // jsxRuntimeExports.jsx("h4", {
                      //   className: "font-normal",
                      //   children: "DISCLAIMER",
                      // }),
                      // jsxRuntimeExports.jsx("p", {
                      //   className: "font-normal",
                      //   children:
                      //     "$Ryuji is a meme coin created for fun with absolutely no intrinsic value or any expectation of financial return. The token Is for entertainment purposes only and we take zero responsibility for the value of this token.",
                      // }),
                    ],
                  }),
                  jsxRuntimeExports.jsx("div", {
                    className: "right",
                    children: jsxRuntimeExports.jsx(Social$1, {
                      className: "justify-center md:justify-start mt-3 md:mt-0",
                    }),
                  }),
                ],
              }),
            ],
          }),
        }),
      }),
    }),
  });
}

function IoIosPause(i) {
  return GenIcon({
    attr: { viewBox: "0 0 512 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M199.9 416h-63.8c-4.5 0-8.1-3.6-8.1-8V104c0-4.4 3.6-8 8.1-8h63.8c4.5 0 8.1 3.6 8.1 8v304c0 4.4-3.6 8-8.1 8zM375.9 416h-63.8c-4.5 0-8.1-3.6-8.1-8V104c0-4.4 3.6-8 8.1-8h63.8c4.5 0 8.1 3.6 8.1 8v304c0 4.4-3.6 8-8.1 8z",
        },
        child: [],
      },
    ],
  })(i);
}
const videos = "/assets/maru.mp4",
  shape = "/assets/video-shape.png",
  poster = "/assets/video-poster.jpg";
function Video() {
  const [i, e] = reactExports.useState(!1),
    [s, o] = reactExports.useState(!0),
    a = reactExports.useRef(null),
    c = () => {
      i ? (a.current.pause(), o(!0)) : (a.current.play(), o(!1)), e(!i);
    },
    d = () => {
      i && o(!0);
    },
    h = () => {
      i && o(!1);
    };
  return jsxRuntimeExports.jsx("div", {
    className: "video relative",
    children: jsxRuntimeExports.jsx("div", {
      className: "video-inner",
      children: jsxRuntimeExports.jsx(Container, {
        children: jsxRuntimeExports.jsx(Row, {
          className: "justify-center",
          children: jsxRuntimeExports.jsx(Col, {
            xs: 12,
            xxl: 10,
            children: jsxRuntimeExports.jsxs("div", {
              className: "video-content relative z-[1] w-full",
              onMouseEnter: d,
              onMouseLeave: h,
              children: [
                jsxRuntimeExports.jsx("img", {
                  src: shape,
                  alt: "",
                  className: "topShape",
                }),
                jsxRuntimeExports.jsx("video", {
                  poster,
                  ref: a,
                  loop: !0,
                  src: videos,
                  className: "w-full h-full object-cover",
                }),
                s &&
                  jsxRuntimeExports.jsx("a", {
                    href: "https://www.instagram.com/ryuji513/?utm_source=ig_embed&ig_rid=5faa6e99-2c35-43e9-b8ff-c238bfc9889d",
                    className:
                      "absolute playBtn flex justify-center items-center border-0 p-0 left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%] bg-transparent z-10 text-white rounded",
                    children: i
                      ? jsxRuntimeExports.jsx(IoIosPause, {})
                      : jsxRuntimeExports.jsx(FaPlay$1, {}),
                  }),
              ],
            }),
          }),
        }),
      }),
    }),
  });
}

const img = "/assets/roadmap-img.png",
  roadmapShape1 = "/assets/roadmap-shape-1.png",
  roadmapShape2 = "/assets/roadmap-shape-2.png",
  roadmapShape3 = "/assets/roadmap-shape-3.png",
  roadmapShape4 = "/assets/roadmap-cloud-shape.png";
function Roadmap() {
  const i = [
    {
      title: "Phase 4",
      list: [
        // "- Major CEX Listings",
        "- Global Marketing",
        "- Charity Donations (Dog Shelters)",
        "- Partnership with official RYUJI store in Japan",
        "- Annual Community Events",
        "- Major Brand Partnerships",
      ],
    },
    {
      title: "Phase 2",
      list: [
        "- Treasury Multisig Wallet",
        "- RYUJI Council Creation (access with 25M+ $RYUJI tokens)",
        "- DAO Integration (via Snapshot)",
        "- Raiding Team",
        "- Branded Art Creation",
        "- CoinGecko Listing",
        "- CoinMarketCap Listing",
        "- Core Community Creation",
      ],
    },
    {
      title: "Phase 3",
      list: [
        "- Treasury Development (Goal: 5% of the supply)",
        "- PFP TG Bot",
        "- Initial Partnerships",
        "- KOLs Collaboration (cultural focus)",
        "- Expand DEX Listings",
        "- Merchandise Launch",
        "- Regional Marketing (stickers & flyers distribution)",
        "- Community & Raiding Incentives",
        "- Implement Burning Mechanism",
      ],
    },
    {
      title: "Phase 1",
      list: [
        "- Community Takeover",
        "- Rebranding (new logo, colours, website)",
        "- Social Media Channels Setup (Telegram, Twitter, Instagram and Facebook)",
        "- Twitter Blue Tick",
        "- Dextools Updated with CTO details",
        "- Dexscreener Updated with CTO details",
        "- Moontok Updated with CTO details", 
      ],
    },
  ];
  return jsxRuntimeExports.jsxs("div", {
    className: "roadmap relative z-10",
    children: [
      jsxRuntimeExports.jsx("img", {
        className: "roadmap-shap1 absolute top-0 left-0",
        src: roadmapShape1,
        alt: "",
      }),
      jsxRuntimeExports.jsx("img", {
        className: "roadmap-shap2 absolute top-0 right-0",
        src: roadmapShape2,
        alt: "",
      }),
      jsxRuntimeExports.jsx(Container, {
        children: jsxRuntimeExports.jsx(Row, {
          className: "justify-center",
          children: jsxRuntimeExports.jsx(Col, {
            xs: 12,
            className: "flex justify-center",
            children: jsxRuntimeExports.jsxs("div", {
              className: "roadmap-wrap w-full",
              children: [
                jsxRuntimeExports.jsx("h2", {
                  className:
                    "text-left uppercase tracking-[1.44px] font-normal text-white",
                  children: "roadmap",
                }),
                jsxRuntimeExports.jsx("div", {
                  className: "roadmap-items",
                  children: i.map((e, s) =>
                    jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "single",
                        children: [
                          jsxRuntimeExports.jsx("h3", {
                            className: "font-normal mb-3 lg:mb-4",
                            children: e.title,
                          }),
                          jsxRuntimeExports.jsx("ul", {
                            children: e.list.map((o, a) =>
                              jsxRuntimeExports.jsx("li", { children: o }, a)
                            ),
                          }),
                        ],
                      },
                      s
                    )
                  ),
                }),
              ],
            }),
          }),
        }),
      }),
      jsxRuntimeExports.jsx("img", {
        src: img,
        className: "roadmap-img md:absolute bottom-0 left-0 ",
        alt: "",
      }),
      jsxRuntimeExports.jsx("img", {
        className: "roadmap-shap3 absolute w-full  bottom-0 left-0",
        src: roadmapShape3,
        alt: "",
      }),
      jsxRuntimeExports.jsx("img", {
        className: "roadmap-shap4 absolute left-[13%] bottom-[-80px]",
        src: roadmapShape4,
        alt: "",
      }),
    ],
  });
}
// const sliderImage1 = "/assets/slider_12.jpg",
//   sliderImage2 = "/assets/slider_22.jpg",
//   sliderImage3 = "/assets/slider_32.jpg",
//   sliderVideo = "/assets/slider_video.mp4";
// function Council() {
//   return jsxRuntimeExports.jsxs("div", {
//     className: "about",
//     children: [
//       jsxRuntimeExports.jsx(Container, {
//         children: jsxRuntimeExports.jsx(Row, {
//           className: "relative",
//           children: jsxRuntimeExports.jsxs(Col, {
//             xs: 12,
//             md: 7,
//             children: [
//               jsxRuntimeExports.jsx("img", {
//                 className: "star1",
//                 src: star1,
//                 alt: "Star icon",
//               }),
//               jsxRuntimeExports.jsxs("div", {
//                 className: "about-text",
//                 children: [
//                   jsxRuntimeExports.jsxs("h2", {
//                     className:
//                       "text-white uppercase tracking-[1.44px] mb-6 lg:mb-7 xl:mb-8",
//                     children: [
//                       jsxRuntimeExports.jsx("span", { children: "$RYUJI" }),
//                       " council",
//                     ],
//                   }),
//                   jsxRuntimeExports.jsxs("p", {
//                     className:
//                       "text-base md:text-lg xl:text-[22px] text-[#0F0F0F] leading-[130%] mb-6 lg:mb-8 xl:mb-10",
//                     children: [
//                       "The RYUJI Council empowers holders with 25M+ $RYUJI to shape the future of the project through a DAO structure.",
//                       jsxRuntimeExports.jsx("br", {}),
//                       jsxRuntimeExports.jsx("br", {}),
//                       "By joining, council members gain:",
//                       jsxRuntimeExports.jsx("br", {}),
//                       "- Voting Power on major decisions via DAO",
//                       jsxRuntimeExports.jsx("br", {}),
//                       "- Access to exclusive updates and insights",
//                       jsxRuntimeExports.jsx("br", {}),
//                       "- Direct involvement in project growth, development, and key strategies",
//                       jsxRuntimeExports.jsx("br", {}),
//                       "- An active voice in shaping $RYUJI’s narrative and legacy ",
//                       jsxRuntimeExports.jsx("br", {}),
//                       "With the possibility to submit a DAO proposal",
//                       jsxRuntimeExports.jsx("br", {}),
//                       jsxRuntimeExports.jsx("br", {}),
//                     ],
//                   }),
//                   jsxRuntimeExports.jsxs("a", {
//                     href: "https://app.uniswap.org",
//                     target: "_blank",
//                     className: "btn y !bg-[#FFBD31] justify-center",
            
//                     children: [
//                       // jsxRuntimeExports.jsx("span", {
//                       //   children: jsxRuntimeExports.jsx("svg", {
//                       //     xmlns: "http://www.w3.org/2000/svg",
//                       //     viewBox: "0 0 127.14 96.36",
//                       //     children: jsxRuntimeExports.jsx("g", {
//                       //       id: "图层_2",
//                       //       "data-name": "图层 2",
//                       //       children: jsxRuntimeExports.jsx("g", {
//                       //         id: "Discord_Logos",
//                       //         "data-name": "Discord Logos",
//                       //         children: jsxRuntimeExports.jsx("g", {
//                       //           id: "Discord_Logo_-_Large_-_White",
//                       //           "data-name": "Discord Logo - Large - White",
//                       //           children: jsxRuntimeExports.jsx("path", {
//                       //             d: "M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z",
//                       //           }),
//                       //         }),
//                       //       }),
//                       //     }),
//                       //   }),
//                       // }),
//                       "BUY NOW",
//                     ],
//                   }),
//                 ],
//               }),
//             ],
//           }),
//         }),
//       }),
//       jsxRuntimeExports.jsx("div", {
//         className: "random-imgs",
//         children: jsxRuntimeExports.jsxs(Swiper, {
//           className: "about-slide",
//           effect: "fade",
//           autoplay: { delay: 5e3, disableOnInteraction: !1 },
//           loop: !0,
//           modules: [Autoplay, EffectFade],
//           spaceBetween: 0,
//           slidesPerView: 1,
//           children: [
//             jsxRuntimeExports.jsx(SwiperSlide, {
//               children: jsxRuntimeExports.jsx("video", {
//                 height: "100%",
//                 width: "100%",
//                 autoPlay: !0,
//                 muted: !0,
//                 children: jsxRuntimeExports.jsx("source", {
//                   src: sliderVideo,
//                   type: "video/mp4",
//                 }),
//               }),
//             }),
//             jsxRuntimeExports.jsx(SwiperSlide, {
//               children: jsxRuntimeExports.jsx("img", {
//                 src: sliderImage1,
//                 alt: "",
//               }),
//             }),
//             jsxRuntimeExports.jsx(SwiperSlide, {
//               children: jsxRuntimeExports.jsx("img", {
//                 src: sliderImage2,
//                 alt: "",
//               }),
//             }),
//             jsxRuntimeExports.jsx(SwiperSlide, {
//               children: jsxRuntimeExports.jsx("img", {
//                 src: sliderImage3,
//                 alt: "",
//               }),
//             }),
//           ],
//         }),
//       }),
//     ],
//   });
// }
function App() {
  return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
    children: [
      jsxRuntimeExports.jsx(Header, {}),
      jsxRuntimeExports.jsx(Banner, {}),
      jsxRuntimeExports.jsx(PageMarquee, {}),
      jsxRuntimeExports.jsx(About, {}),
      jsxRuntimeExports.jsx(Tokenomics, {}),
      // jsxRuntimeExports.jsx(Council, {}),
      jsxRuntimeExports.jsx(Roadmap, {}),
      jsxRuntimeExports.jsx(PageMarquee, {}),
      jsxRuntimeExports.jsx(Video, {}),
      jsxRuntimeExports.jsx(Footer, {}),
    ],
  });
}
createRoot(document.getElementById("root")).render(
  jsxRuntimeExports.jsx(reactExports.StrictMode, {
    children: jsxRuntimeExports.jsx(App, {}),
  })
);
