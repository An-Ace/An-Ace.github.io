import process from 'node:process';globalThis._importMeta_={url:import.meta.url,env:process.env};import { tmpdir } from 'node:os';
import { Server } from 'node:http';
import { resolve as resolve$1, dirname, join } from 'node:path';
import nodeCrypto, { randomUUID } from 'node:crypto';
import { isMainThread, parentPort, threadId } from 'node:worker_threads';
import { defineEventHandler as defineEventHandler$1, handleCacheHeaders, splitCookiesString, createEvent, fetchWithEvent as fetchWithEvent$2, isEvent, eventHandler, setHeaders, getResponseHeader, createError as createError$1, sendRedirect as sendRedirect$1, proxyRequest, getRequestHeader as getRequestHeader$1, getRequestProtocol, getRequestHost, getRequestURL, readRawBody, isError, setResponseHeaders, setResponseStatus, send, setResponseHeader, appendResponseHeader, getRequestHeaders, getQuery as getQuery$2, setHeader, removeResponseHeader, writeEarlyHints, getRequestWebStream, createApp, createRouter as createRouter$1, toNodeListener, lazyEventHandler, getResponseStatus as getResponseStatus$1, getRouterParam, readBody, toWebRequest as toWebRequest$1 } from 'file://C:/DEV/niagacenter/me/node_modules/h3/dist/index.mjs';
import { escapeHtml } from 'file://C:/DEV/niagacenter/me/node_modules/@vue/shared/dist/shared.cjs.js';
import viteNodeEntry_mjs from 'file:///C:/DEV/niagacenter/me/node_modules/@nuxt/vite-builder/dist/vite-node-entry.mjs';
import { viteNodeFetch } from 'file:///C:/DEV/niagacenter/me/node_modules/@nuxt/vite-builder/dist/vite-node.mjs';
import { createRenderer, getRequestDependencies, getPreloadLinks, getPrefetchLinks } from 'file://C:/DEV/niagacenter/me/node_modules/vue-bundle-renderer/dist/runtime.mjs';
import { parseURL, withQuery, getQuery as getQuery$1, withoutBase, joinURL, joinRelativeURL, hasProtocol, withHttps, withTrailingSlash, withoutTrailingSlash, withLeadingSlash, withBase, decodePath, parsePath, stringifyQuery, parseQuery, encodePath, stringifyParsedURL } from 'file://C:/DEV/niagacenter/me/node_modules/ufo/dist/index.mjs';
import destr, { destr as destr$1 } from 'file://C:/DEV/niagacenter/me/node_modules/destr/dist/index.mjs';
import { stringify, uneval } from 'file://C:/DEV/niagacenter/me/node_modules/devalue/src/index.js';
import { unref, isVNode, toRaw, isReactive, isShallow, shallowReactive, reactive } from 'file://C:/DEV/niagacenter/me/node_modules/vue/index.mjs';
import { createHead as createHead$1, prepareHeadInput, propsToString, renderSSRHead } from 'file://C:/DEV/niagacenter/me/node_modules/unhead/dist/server.mjs';
import { klona } from 'file://C:/DEV/niagacenter/me/node_modules/klona/dist/index.mjs';
import defu, { defuFn, defu as defu$1, createDefu } from 'file://C:/DEV/niagacenter/me/node_modules/defu/dist/defu.mjs';
import { snakeCase } from 'file://C:/DEV/niagacenter/me/node_modules/scule/dist/index.mjs';
import { toRouteMatcher, createRouter } from 'file://C:/DEV/niagacenter/me/node_modules/radix3/dist/index.mjs';
import { defineDiagnostics, createConsoleReporter } from 'file://C:/DEV/niagacenter/me/node_modules/nostics/dist/index.mjs';
import { ansiFormatter } from 'file://C:/DEV/niagacenter/me/node_modules/nostics/dist/formatters/ansi.mjs';
import { createHooks } from 'file://C:/DEV/niagacenter/me/node_modules/nitropack/node_modules/hookable/dist/index.mjs';
import { createFetch, $fetch, Headers as Headers$1 } from 'file://C:/DEV/niagacenter/me/node_modules/ofetch/dist/node.mjs';
import { fetchNodeRequestHandler, callNodeRequestHandler } from 'file://C:/DEV/niagacenter/me/node_modules/node-mock-http/dist/index.mjs';
import { createStorage, prefixStorage } from 'file://C:/DEV/niagacenter/me/node_modules/unstorage/dist/index.mjs';
import unstorage_47drivers_47fs from 'file://C:/DEV/niagacenter/me/node_modules/unstorage/drivers/fs.mjs';
import { digest, hash as hash$1 } from 'file://C:/DEV/niagacenter/me/node_modules/ohash/dist/index.mjs';
import * as fs from 'node:fs/promises';
import { readFile } from 'node:fs/promises';
import consola, { createConsola, consola as consola$1 } from 'file://C:/DEV/niagacenter/me/node_modules/consola/dist/index.mjs';
import { ErrorParser } from 'file://C:/DEV/niagacenter/me/node_modules/youch-core/build/index.js';
import { Youch } from 'file://C:/DEV/niagacenter/me/node_modules/youch/build/index.js';
import { SourceMapConsumer } from 'file://C:/DEV/niagacenter/me/node_modules/source-map/source-map.js';
import { AsyncLocalStorage } from 'node:async_hooks';
import { getContext } from 'file://C:/DEV/niagacenter/me/node_modules/unctx/dist/index.mjs';
import { captureRawStackTrace, parseRawStackTrace } from 'file://C:/DEV/niagacenter/me/node_modules/errx/dist/index.mjs';
import _HxXq6YXHE2DuyPGiRO5BqefHX60djUIwIixJQcjjhU from 'file://C:/DEV/niagacenter/me/node_modules/@nuxt/cli/runtime/dev-close-sockets.mjs';
import devalue from 'file://C:/DEV/niagacenter/me/node_modules/@nuxt/devalue/dist/devalue.mjs';
import { formatWithOptions } from 'node:util';
import fs$1, { existsSync, readFileSync, promises } from 'node:fs';
import process$1 from 'node:process';
import _Z4Vm0BJMJeyU_KFYzGBgSOBoZ4JOQn4jYmko_KtDwU from 'file:///C:/DEV/niagacenter/me/node_modules/@nuxt/vite-builder/dist/ssr-sourcemap.mjs';
import _LB91z6Ht2T49ncvhFWMKIA26eT4mdBc7tIFl06yLKKs from 'file:///C:/DEV/niagacenter/me/node_modules/@nuxt/vite-builder/dist/vite-node-warmup.mjs';
import { fileURLToPath } from 'node:url';
import { dirname as dirname$1, resolve as resolve$2 } from 'file://C:/DEV/niagacenter/me/node_modules/pathe/dist/index.mjs';
import { collectSitemap } from 'file://C:/DEV/niagacenter/me/node_modules/sitemapd/dist/parse.mjs';
import { walkResolver, resolveTags } from 'file://C:/DEV/niagacenter/me/node_modules/unhead/dist/utils.mjs';
import { PromisesPlugin, TemplateParamsPlugin, AliasSortingPlugin, SafeInputPlugin } from 'file://C:/DEV/niagacenter/me/node_modules/unhead/dist/plugins.mjs';
import { DeprecationsPlugin } from 'file://C:/DEV/niagacenter/me/node_modules/unhead/dist/legacy.mjs';
import { renderToSimpleStream } from 'file://C:/DEV/niagacenter/me/node_modules/vue/server-renderer/index.mjs';
import { HookableCore } from 'file://C:/DEV/niagacenter/me/node_modules/hookable/dist/index.mjs';

const serverAssets = [{"baseName":"server","dir":"C:/DEV/niagacenter/me/server/assets"}];

const assets$1 = createStorage();

for (const asset of serverAssets) {
  assets$1.mount(asset.baseName, unstorage_47drivers_47fs({ base: asset.dir, ignore: (asset?.ignore || []) }));
}

const storage = createStorage({});

storage.mount('/assets', assets$1);

storage.mount('root', unstorage_47drivers_47fs({"driver":"fs","readOnly":true,"base":"C:/DEV/niagacenter/me","ignore":["**/node_modules","**/*.stories.js","**/*.stories.cts","**/*.stories.mts","**/*.stories.ts","**/*.stories.jsx","**/*.stories.tsx","**/*.spec.js","**/*.spec.cts","**/*.spec.mts","**/*.spec.ts","**/*.spec.jsx","**/*.spec.tsx","**/*.test.js","**/*.test.cts","**/*.test.mts","**/*.test.ts","**/*.test.jsx","**/*.test.tsx","**/*.d.cts","**/*.d.mts","**/*.d.ts","**/*.d.vue.cts","**/*.d.vue.mts","**/*.d.vue.ts","**/.pnpm-store","**/.vercel","**/.netlify","**/.wrangler","**/.output","**/.git","**/.cache","**/.data","**/.direnv","C:/DEV/niagacenter/me/vendor","**/node-compile-cache","**/test-results","**/*.sock","C:/DEV/niagacenter/me/.nuxt/analyze","**/.nuxt","**/-*.*"]}));
storage.mount('src', unstorage_47drivers_47fs({"driver":"fs","readOnly":true,"base":"C:/DEV/niagacenter/me/server","ignore":["**/node_modules","**/*.stories.js","**/*.stories.cts","**/*.stories.mts","**/*.stories.ts","**/*.stories.jsx","**/*.stories.tsx","**/*.spec.js","**/*.spec.cts","**/*.spec.mts","**/*.spec.ts","**/*.spec.jsx","**/*.spec.tsx","**/*.test.js","**/*.test.cts","**/*.test.mts","**/*.test.ts","**/*.test.jsx","**/*.test.tsx","**/*.d.cts","**/*.d.mts","**/*.d.ts","**/*.d.vue.cts","**/*.d.vue.mts","**/*.d.vue.ts","**/.pnpm-store","**/.vercel","**/.netlify","**/.wrangler","**/.output","**/.git","**/.cache","**/.data","**/.direnv","**/node-compile-cache","**/test-results","**/*.sock","**/-*.*"]}));
storage.mount('build', unstorage_47drivers_47fs({"driver":"fs","readOnly":false,"base":"C:/DEV/niagacenter/me/.nuxt"}));
storage.mount('cache', unstorage_47drivers_47fs({"driver":"fs","readOnly":false,"base":"C:/DEV/niagacenter/me/.nuxt/cache"}));
storage.mount('data', unstorage_47drivers_47fs({"driver":"fs","base":"C:/DEV/niagacenter/me/.data/kv"}));

function useStorage(base = "") {
  return base ? prefixStorage(storage, base) : storage;
}

const Hasher = /* @__PURE__ */ (() => {
  class Hasher2 {
    buff = "";
    #context = /* @__PURE__ */ new Map();
    write(str) {
      this.buff += str;
    }
    dispatch(value) {
      const type = value === null ? "null" : typeof value;
      return this[type](value);
    }
    object(object) {
      if (object && typeof object.toJSON === "function") {
        return this.object(object.toJSON());
      }
      const objString = Object.prototype.toString.call(object);
      let objType = "";
      const objectLength = objString.length;
      objType = objectLength < 10 ? "unknown:[" + objString + "]" : objString.slice(8, objectLength - 1);
      objType = objType.toLowerCase();
      let objectNumber = null;
      if ((objectNumber = this.#context.get(object)) === void 0) {
        this.#context.set(object, this.#context.size);
      } else {
        return this.dispatch("[CIRCULAR:" + objectNumber + "]");
      }
      if (typeof Buffer !== "undefined" && Buffer.isBuffer && Buffer.isBuffer(object)) {
        this.write("buffer:");
        return this.write(object.toString("utf8"));
      }
      if (objType !== "object" && objType !== "function" && objType !== "asyncfunction") {
        if (this[objType]) {
          this[objType](object);
        } else {
          this.unknown(object, objType);
        }
      } else {
        const keys = Object.keys(object).sort();
        const extraKeys = [];
        this.write("object:" + (keys.length + extraKeys.length) + ":");
        const dispatchForKey = (key) => {
          this.dispatch(key);
          this.write(":");
          this.dispatch(object[key]);
          this.write(",");
        };
        for (const key of keys) {
          dispatchForKey(key);
        }
        for (const key of extraKeys) {
          dispatchForKey(key);
        }
      }
    }
    array(arr, unordered) {
      unordered = unordered === void 0 ? false : unordered;
      this.write("array:" + arr.length + ":");
      if (!unordered || arr.length <= 1) {
        for (const entry of arr) {
          this.dispatch(entry);
        }
        return;
      }
      const contextAdditions = /* @__PURE__ */ new Map();
      const entries = arr.map((entry) => {
        const hasher = new Hasher2();
        hasher.dispatch(entry);
        for (const [key, value] of hasher.#context) {
          contextAdditions.set(key, value);
        }
        return hasher.toString();
      });
      this.#context = contextAdditions;
      entries.sort();
      return this.array(entries, false);
    }
    date(date) {
      return this.write("date:" + date.toJSON());
    }
    symbol(sym) {
      return this.write("symbol:" + sym.toString());
    }
    unknown(value, type) {
      this.write(type);
      if (!value) {
        return;
      }
      this.write(":");
      if (value && typeof value.entries === "function") {
        return this.array(
          [...value.entries()],
          true
          /* ordered */
        );
      }
    }
    error(err) {
      return this.write("error:" + err.toString());
    }
    boolean(bool) {
      return this.write("bool:" + bool);
    }
    string(string) {
      this.write("string:" + string.length + ":");
      this.write(string);
    }
    function(fn) {
      this.write("fn:");
      if (isNativeFunction(fn)) {
        this.dispatch("[native]");
      } else {
        this.dispatch(fn.toString());
      }
    }
    number(number) {
      return this.write("number:" + number);
    }
    null() {
      return this.write("Null");
    }
    undefined() {
      return this.write("Undefined");
    }
    regexp(regex) {
      return this.write("regex:" + regex.toString());
    }
    arraybuffer(arr) {
      this.write("arraybuffer:");
      return this.dispatch(new Uint8Array(arr));
    }
    url(url) {
      return this.write("url:" + url.toString());
    }
    map(map) {
      this.write("map:");
      const arr = [...map];
      return this.array(arr, false);
    }
    set(set) {
      this.write("set:");
      const arr = [...set];
      return this.array(arr, false);
    }
    bigint(number) {
      return this.write("bigint:" + number.toString());
    }
  }
  for (const type of [
    "uint8array",
    "uint8clampedarray",
    "unt8array",
    "uint16array",
    "unt16array",
    "uint32array",
    "unt32array",
    "float32array",
    "float64array"
  ]) {
    Hasher2.prototype[type] = function(arr) {
      this.write(type + ":");
      return this.array([...arr], false);
    };
  }
  function isNativeFunction(f) {
    if (typeof f !== "function") {
      return false;
    }
    return Function.prototype.toString.call(f).slice(
      -15
      /* "[native code] }".length */
    ) === "[native code] }";
  }
  return Hasher2;
})();
function serialize(object) {
  const hasher = new Hasher();
  hasher.dispatch(object);
  return hasher.buff;
}
function hash(value) {
  return digest(typeof value === "string" ? value : serialize(value)).replace(/[-_]/g, "").slice(0, 10);
}

function defaultCacheOptions() {
  return {
    name: "_",
    base: "/cache",
    swr: true,
    maxAge: 1
  };
}
const MAX_WRITE_HOLD_MS = 3e4;
function defineCachedFunction(fn, opts = {}) {
  opts = { ...defaultCacheOptions(), ...opts };
  const pending = {};
  const heldUntil = /* @__PURE__ */ new WeakMap();
  const group = opts.group || "nitro/functions";
  const name = opts.name || fn.name || "_";
  const integrity = opts.integrity || hash([fn, opts]);
  const validate = opts.validate || ((entry) => entry.value !== void 0);
  async function get(key, resolver, shouldInvalidateCache, event) {
    const cacheKey = [opts.base, group, name, key + ".json"].filter(Boolean).join(":").replace(/:\/$/, ":index");
    let entry = await useStorage().getItem(cacheKey).catch((error) => {
      console.error(`[cache] Cache read error.`, error);
      useNitroApp().captureError(error, { event, tags: ["cache"] });
    }) || {};
    if (typeof entry !== "object") {
      entry = {};
      const error = new Error("Malformed data read from cache.");
      console.error("[cache]", error);
      useNitroApp().captureError(error, { event, tags: ["cache"] });
    }
    const ttl = (opts.maxAge ?? 0) * 1e3;
    if (ttl) {
      entry.expires = Date.now() + ttl;
    }
    const expired = shouldInvalidateCache || entry.integrity !== integrity || ttl && Date.now() - (entry.mtime || 0) > ttl || validate(entry) === false;
    const _resolve = async () => {
      let isPending = pending[key];
      if (isPending && heldUntil.has(isPending) && (shouldInvalidateCache || Date.now() > heldUntil.get(isPending))) {
        delete pending[key];
        isPending = void 0;
      }
      if (!isPending) {
        if (entry.value !== void 0 && (opts.staleMaxAge || 0) >= 0 && opts.swr === false) {
          entry.value = void 0;
          entry.integrity = void 0;
          entry.mtime = void 0;
          entry.expires = void 0;
        }
        pending[key] = (async () => resolver())();
      }
      const current = pending[key];
      const release = () => {
        if (pending[key] === current) {
          delete pending[key];
        }
      };
      try {
        entry.value = await current;
      } catch (error) {
        if (!isPending) {
          release();
        }
        throw error;
      }
      if (!isPending) {
        let isWriting = false;
        try {
          entry.mtime = Date.now();
          entry.integrity = integrity;
          if (validate(entry) === false) {
            if (opts._removeStaleOnInvalid?.(entry)) {
              const promise = useStorage().removeItem(cacheKey).catch((error) => {
                console.error(`[cache] Cache remove error.`, error);
                useNitroApp().captureError(error, {
                  event,
                  tags: ["cache"]
                });
              });
              if (event?.waitUntil) {
                event.waitUntil(promise);
              }
            }
          } else {
            heldUntil.set(
              current,
              entry.mtime + Math.min(MAX_WRITE_HOLD_MS, ttl || Infinity)
            );
            let setOpts;
            if (opts.maxAge && !opts.swr) {
              setOpts = { ttl: opts.maxAge };
            }
            const promise = useStorage().setItem(cacheKey, entry, setOpts).catch((error) => {
              console.error(`[cache] Cache write error.`, error);
              useNitroApp().captureError(error, { event, tags: ["cache"] });
            }).finally(release);
            isWriting = true;
            if (event?.waitUntil) {
              event.waitUntil(promise);
            }
          }
        } finally {
          if (!isWriting) {
            release();
          }
        }
      }
    };
    const _resolvePromise = expired ? _resolve() : Promise.resolve();
    if (entry.value === void 0) {
      await _resolvePromise;
    } else if (expired && event && event.waitUntil) {
      event.waitUntil(_resolvePromise);
    }
    if (opts.swr && validate(entry) !== false) {
      _resolvePromise.catch((error) => {
        console.error(`[cache] SWR handler error.`, error);
        useNitroApp().captureError(error, { event, tags: ["cache"] });
      });
      return entry;
    }
    return _resolvePromise.then(() => entry);
  }
  return async (...args) => {
    const shouldBypassCache = await opts.shouldBypassCache?.(...args);
    if (shouldBypassCache) {
      return fn(...args);
    }
    const key = await (opts.getKey || getKey)(...args);
    const shouldInvalidateCache = await opts.shouldInvalidateCache?.(...args);
    const entry = await get(
      key,
      () => fn(...args),
      shouldInvalidateCache,
      args[0] && isEvent(args[0]) ? args[0] : void 0
    );
    let value = entry.value;
    if (opts.transform) {
      value = await opts.transform(entry, ...args) || value;
    }
    return value;
  };
}
function cachedFunction(fn, opts = {}) {
  return defineCachedFunction(fn, opts);
}
function getKey(...args) {
  return args.length > 0 ? hash(args) : "";
}
function escapeKey(key) {
  return String(key).replace(/\W/g, "");
}
function defineCachedEventHandler(handler, opts = defaultCacheOptions()) {
  const variableHeaderNames = (opts.varies || []).filter(Boolean).map((h) => h.toLowerCase()).sort();
  const _opts = {
    ...opts,
    getKey: async (event) => {
      const _methodSuffix = event.method === "HEAD" ? ":HEAD" : "";
      const customKey = await opts.getKey?.(event);
      if (customKey) {
        return escapeKey(customKey) + _methodSuffix;
      }
      const _path = event.node.req.originalUrl || event.node.req.url || event.path;
      let _pathname;
      try {
        _pathname = escapeKey(decodeURI(parseURL(_path).pathname)).slice(0, 16) || "index";
      } catch {
        _pathname = "-";
      }
      const _hashedPath = `${_pathname}.${hash(_path)}`;
      const _headers = variableHeaderNames.map((header) => [header, event.node.req.headers[header]]).map(([name, value]) => `${escapeKey(name)}.${hash(value)}`);
      return [_hashedPath, ..._headers].join(":") + _methodSuffix;
    },
    validate: (entry) => {
      if (!entry.value) {
        return false;
      }
      if (entry.value.code >= 400) {
        return false;
      }
      if (entry.value.body === void 0) {
        return false;
      }
      if (entry.value.headers.etag === "undefined" || entry.value.headers["last-modified"] === "undefined") {
        return false;
      }
      if (!isCacheableResponse(entry.value.headers, variableHeaderNames)) {
        return false;
      }
      return true;
    },
    _removeStaleOnInvalid: (entry) => !!entry.value && !isCacheableResponse(entry.value.headers, variableHeaderNames),
    group: opts.group || "nitro/handlers",
    integrity: opts.integrity || hash([handler, opts])
  };
  const _resolveResponse = async (incomingEvent) => {
    const variableHeaders = {};
    for (const header of variableHeaderNames) {
      const value = incomingEvent.node.req.headers[header];
      if (value !== void 0) {
        variableHeaders[header] = value;
      }
    }
    const reqProxy = cloneWithProxy(incomingEvent.node.req, {
      headers: variableHeaders
    });
    const resHeaders = {};
    let _resSendBody;
    const resProxy = cloneWithProxy(incomingEvent.node.res, {
      statusCode: 200,
      writableEnded: false,
      writableFinished: false,
      headersSent: false,
      closed: false,
      getHeader(name) {
        return resHeaders[name];
      },
      setHeader(name, value) {
        resHeaders[name] = value;
        return this;
      },
      getHeaderNames() {
        return Object.keys(resHeaders);
      },
      hasHeader(name) {
        return name in resHeaders;
      },
      removeHeader(name) {
        delete resHeaders[name];
      },
      appendHeader(name, value) {
        const values = [resHeaders[name], value].flat().filter((v) => v !== void 0).map(String);
        resHeaders[name] = values.length === 1 ? values[0] : values;
        return this;
      },
      getHeaders() {
        return resHeaders;
      },
      end(chunk, arg2, arg3) {
        if (typeof chunk === "string") {
          _resSendBody = chunk;
        }
        if (typeof arg2 === "function") {
          arg2();
        }
        if (typeof arg3 === "function") {
          arg3();
        }
        return this;
      },
      write(chunk, arg2, arg3) {
        if (typeof chunk === "string") {
          _resSendBody = chunk;
        }
        if (typeof arg2 === "function") {
          arg2(void 0);
        }
        if (typeof arg3 === "function") {
          arg3();
        }
        return true;
      },
      writeHead(statusCode, headers2) {
        this.statusCode = statusCode;
        if (headers2) {
          if (Array.isArray(headers2) || typeof headers2 === "string") {
            throw new TypeError("Raw headers  is not supported.");
          }
          for (const header in headers2) {
            const value = headers2[header];
            if (value !== void 0) {
              this.setHeader(header, value);
            }
          }
        }
        return this;
      }
    });
    const event = createEvent(reqProxy, resProxy);
    event._path = incomingEvent._path;
    event.fetch = (url, fetchOptions) => fetchWithEvent$2(event, url, fetchOptions, {
      fetch: useNitroApp().localFetch
    });
    event.$fetch = (url, fetchOptions) => fetchWithEvent$2(event, url, fetchOptions, {
      fetch: globalThis.$fetch
    });
    event.waitUntil = incomingEvent.waitUntil;
    event.context = incomingEvent.context;
    event.context.cache = {
      options: _opts
    };
    const body = await handler(event) || _resSendBody;
    const headers = event.node.res.getHeaders();
    headers.etag = String(headers.Etag || headers.etag || `W/"${hash(body)}"`);
    headers["last-modified"] = String(
      headers["Last-Modified"] || headers["last-modified"] || (/* @__PURE__ */ new Date()).toUTCString()
    );
    const cacheControl = [];
    if (!isCacheableResponse(headers, variableHeaderNames)) ; else if (opts.swr) {
      if (opts.maxAge) {
        cacheControl.push(`s-maxage=${opts.maxAge}`);
      }
      if (opts.staleMaxAge) {
        cacheControl.push(`stale-while-revalidate=${opts.staleMaxAge}`);
      } else {
        cacheControl.push("stale-while-revalidate");
      }
    } else if (opts.maxAge) {
      cacheControl.push(`max-age=${opts.maxAge}`);
    }
    if (cacheControl.length > 0) {
      headers["cache-control"] = cacheControl.join(", ");
    }
    const cacheEntry = {
      code: event.node.res.statusCode,
      headers,
      body
    };
    responseOrigins.set(cacheEntry, incomingEvent);
    return cacheEntry;
  };
  const _cachedHandler = cachedFunction(
    // Anonymous wrapper keeps the default cache name (`fn.name` fallback) unchanged
    (event) => _resolveResponse(event),
    _opts
  );
  return defineEventHandler$1(async (event) => {
    if (event.method !== "GET" && event.method !== "HEAD" || event.node.req.headers.range !== void 0) {
      return handler(event);
    }
    if (opts.headersOnly) {
      if (handleCacheHeaders(event, { maxAge: opts.maxAge })) {
        return;
      }
      return handler(event);
    }
    let response = await _cachedHandler(
      event
    );
    let isCacheable = isCacheableResponse(
      response.headers,
      variableHeaderNames
    );
    if (!isCacheable && responseOrigins.get(response) !== event) {
      response = await _resolveResponse(event);
      isCacheable = isCacheableResponse(response.headers, variableHeaderNames);
    }
    if (event.node.res.headersSent || event.node.res.writableEnded) {
      return response.body;
    }
    const isOrigin = responseOrigins.get(response) === event;
    if (isCacheable && handleCacheHeaders(event, {
      modifiedTime: new Date(response.headers["last-modified"]),
      etag: response.headers.etag,
      maxAge: opts.maxAge
    })) {
      return;
    }
    event.node.res.statusCode = response.code;
    for (const name in response.headers) {
      const value = response.headers[name];
      if (name.toLowerCase() === "set-cookie") {
        if (isOrigin && value !== void 0) {
          event.node.res.appendHeader(
            name,
            splitCookiesString(value)
          );
        }
      } else {
        if (value !== void 0) {
          event.node.res.setHeader(name, value);
        }
      }
    }
    return response.body;
  });
}
const responseOrigins = /* @__PURE__ */ new WeakMap();
function getHeaderValue(headers, name) {
  const values = [];
  for (const key in headers) {
    if (key.toLowerCase() === name) {
      const value = headers[key];
      if (value !== void 0) {
        values.push(Array.isArray(value) ? value.join(", ") : String(value));
      }
    }
  }
  return values.length > 0 ? values.join(", ") : void 0;
}
const VARY_IGNORED_HEADERS = /* @__PURE__ */ new Set(["accept-encoding"]);
function isCacheableResponse(headers, variableHeaderNames) {
  if (getHeaderValue(headers, "set-cookie") !== void 0) {
    return false;
  }
  const cacheControl = getHeaderValue(headers, "cache-control");
  if (cacheControl && /(?:^|[\s,])(?:private|no-store|no-cache)(?:$|[\s,=])/i.test(cacheControl)) {
    return false;
  }
  const vary = getHeaderValue(headers, "vary");
  if (vary) {
    for (const _name of vary.split(",")) {
      const name = _name.trim().toLowerCase();
      if (!name || VARY_IGNORED_HEADERS.has(name)) {
        continue;
      }
      if (name === "*" || !variableHeaderNames.includes(name)) {
        return false;
      }
    }
  }
  return true;
}
function cloneWithProxy(obj, overrides) {
  return new Proxy(obj, {
    get(target, property, receiver) {
      if (property in overrides) {
        return overrides[property];
      }
      return Reflect.get(target, property, receiver);
    },
    set(target, property, value, receiver) {
      if (property in overrides) {
        overrides[property] = value;
        return true;
      }
      return Reflect.set(target, property, value, receiver);
    }
  });
}
const cachedEventHandler = defineCachedEventHandler;

const inlineAppConfig = {};



const appConfig = defuFn(inlineAppConfig);

const envKeys = /* @__PURE__ */ new Map();
const MAX_ENV_KEYS = 5e3;
function toEnvKey(key) {
  let envKey = envKeys.get(key);
  if (envKey === void 0) {
    envKey = snakeCase(key).toUpperCase();
    if (envKeys.size < MAX_ENV_KEYS) {
      envKeys.set(key, envKey);
    }
  }
  return envKey;
}
function getEnv(key, opts) {
  const envKey = toEnvKey(key);
  return destr(
    process.env[opts.prefix + envKey] ?? process.env[opts.altPrefix + envKey]
  );
}
function _isObject(input) {
  return typeof input === "object" && !Array.isArray(input);
}
function applyEnv(obj, opts, parentKey = "") {
  for (const key in obj) {
    const subKey = parentKey ? `${parentKey}_${key}` : key;
    const envValue = getEnv(subKey, opts);
    if (_isObject(obj[key])) {
      if (_isObject(envValue)) {
        obj[key] = { ...obj[key], ...envValue };
        applyEnv(obj[key], opts, subKey);
      } else if (envValue === void 0) {
        applyEnv(obj[key], opts, subKey);
      } else {
        obj[key] = envValue ?? obj[key];
      }
    } else {
      obj[key] = envValue ?? obj[key];
    }
    if (opts.envExpansion && typeof obj[key] === "string") {
      obj[key] = _expandFromEnv(obj[key]);
    }
  }
  return obj;
}
const envExpandRx = /\{\{([^{}]*)\}\}/g;
function _expandFromEnv(value) {
  return value.replace(envExpandRx, (match, key) => {
    return process.env[key] || match;
  });
}

const _inlineRuntimeConfig = {
  "app": {
    "baseURL": "/",
    "buildId": "dev",
    "buildAssetsDir": "/_nuxt/",
    "cdnURL": ""
  },
  "nitro": {
    "envPrefix": "NUXT_",
    "routeRules": {
      "/__nuxt_error": {
        "cache": false
      },
      "/_nuxt": {
        "robots": "noindex"
      },
      "/_nuxt/**": {
        "robots": "noindex"
      },
      "/**": {
        "headers": {
          "X-Robots-Tag": "noindex, nofollow"
        }
      },
      "/": {
        "prerender": true
      },
      "/llms.txt": {
        "prerender": true
      },
      "/_nuxt/builds/meta/**": {
        "headers": {
          "cache-control": "public, max-age=31536000, immutable"
        }
      },
      "/_nuxt/builds/**": {
        "headers": {
          "cache-control": "public, max-age=1, immutable"
        }
      },
      "/_nuxt/_payload.json": {
        "ssr": true
      },
      "/_payload.json": {
        "ssr": true,
        "prerender": true
      },
      "/llms.txt/_payload.json": {
        "ssr": true,
        "prerender": true
      }
    }
  },
  "appSecret": "8a82940f404c8e4202aaaa86a78691bfa75969d45629a0f9b416cbb84e1faf63",
  "public": {
    "nuxt-schema-org": {
      "reactive": true,
      "minify": false,
      "scriptAttributes": {
        "data-nuxt-schema-org": true
      },
      "tagPosition": "bodyClose",
      "identity": "",
      "excludeWorkTranslationLocales": [],
      "version": "7.2.0"
    },
    "nuxt-seo-utils-version": "9.2.0",
    "seo-utils": {
      "canonicalQueryWhitelist": [
        "page",
        "sort",
        "filter",
        "search",
        "q",
        "category",
        "tag"
      ],
      "canonicalLowercase": true,
      "automaticTwitterTags": true,
      "tagPriority": "low",
      "separator": "",
      "titleSeparator": ""
    },
    "skewProtection": {
      "basePath": "/__skew",
      "assetRecovery": {
        "_tag": "disabled"
      },
      "cookie": false,
      "debug": false,
      "enabled": false,
      "connectionTracking": "",
      "routeTracking": "",
      "ipTracking": "",
      "reloadStrategy": "prompt",
      "multiTab": true,
      "version": "2.1.0"
    },
    "nuxt-robots": {
      "version": "7.3.0",
      "debug": false,
      "credits": true,
      "sitemap": [
        "https://example.com/sitemap.xml",
        "/sitemap.xml"
      ],
      "header": true,
      "contentSignalHeader": "",
      "robotsEnabledValue": "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      "robotsDisabledValue": "noindex, nofollow",
      "cacheControl": "max-age=14400, must-revalidate",
      "botDetection": true
    }
  },
  "sitemap": {
    "cacheMaxAgeSeconds": 0,
    "debug": false
  },
  "nuxt-schema-org": {
    "reactive": true,
    "minify": false,
    "scriptAttributes": {
      "data-nuxt-schema-org": true
    },
    "tagPosition": "bodyClose",
    "identity": "",
    "excludeWorkTranslationLocales": [],
    "version": "7.2.0"
  },
  "seo-utils-head": {
    "link": [
      {
        "rel": "icon",
        "type": "image/x-icon",
        "href": "/favicon.ico",
        "sizes": "32x32",
        "media": ""
      },
      {
        "rel": "icon",
        "type": "image/svg+xml",
        "href": "/favicon.svg",
        "sizes": "any",
        "media": ""
      },
      {
        "rel": "apple-touch-icon",
        "href": "/apple-touch-icon.png",
        "type": "image/png",
        "sizes": "180x180",
        "media": ""
      }
    ],
    "meta": [
      {
        "property": "og:image",
        "content": "og-image.png"
      },
      {
        "property": "og:image:type",
        "content": "image/png"
      },
      {
        "property": "og:image:width",
        "content": 1200
      },
      {
        "property": "og:image:height",
        "content": 630
      },
      {
        "name": "twitter:image",
        "content": "og-image.png",
        "key": "nuxt-seo-utils:twitter-image-fallback:og-image.png"
      },
      {
        "name": "twitter:image:type",
        "content": "image/png",
        "key": "nuxt-seo-utils:twitter-image-fallback:og-image.png"
      },
      {
        "name": "twitter:image:width",
        "content": 1200,
        "key": "nuxt-seo-utils:twitter-image-fallback:og-image.png"
      },
      {
        "name": "twitter:image:height",
        "content": 630,
        "key": "nuxt-seo-utils:twitter-image-fallback:og-image.png"
      }
    ]
  },
  "nuxt-robots": {
    "version": "7.3.0",
    "debug": false,
    "credits": true,
    "sitemap": [
      "https://example.com/sitemap.xml",
      "/sitemap.xml"
    ],
    "header": true,
    "contentSignalHeader": "",
    "robotsEnabledValue": "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    "robotsDisabledValue": "noindex, nofollow",
    "cacheControl": "max-age=14400, must-revalidate",
    "botDetection": true,
    "groups": [
      {
        "userAgent": [
          "*"
        ],
        "disallow": [
          ""
        ],
        "allow": [],
        "comment": [],
        "contentUsage": [],
        "contentSignal": [],
        "_indexable": true,
        "_rules": [],
        "_normalized": true
      },
      {
        "userAgent": [
          "*",
          "Twitterbot",
          "LinkedInBot",
          "facebookexternalhit",
          "WhatsApp",
          "GPTBot",
          "OAI-SearchBot",
          "PerplexityBot",
          "ClaudeBot"
        ],
        "allow": [
          "/",
          "/og-image.png",
          "/llms.txt"
        ],
        "comment": [],
        "disallow": [],
        "contentUsage": [],
        "contentSignal": [],
        "_indexable": true,
        "_rules": [
          {
            "pattern": "/",
            "allow": true
          },
          {
            "pattern": "/og-image.png",
            "allow": true
          },
          {
            "pattern": "/llms.txt",
            "allow": true
          }
        ],
        "_normalized": true
      }
    ]
  },
  "nuxt-site-config": {
    "stack": [
      {
        "_context": "system",
        "_priority": -15,
        "env": "development"
      },
      {
        "_priority": -3,
        "_context": "nuxt-site-config:config",
        "url": "https://example.com",
        "name": "Anas Portfolio",
        "description": "Explore an interactive 2D side-scrolling digital portfolio built with Nuxt 4, Vue 3, TypeScript, and HTML5 Canvas.",
        "defaultLocale": "en"
      }
    ],
    "version": "5.2.0",
    "debug": false,
    "multiTenancy": []
  }
};
const envOptions = {
  prefix: "NITRO_",
  altPrefix: _inlineRuntimeConfig.nitro.envPrefix ?? process.env.NITRO_ENV_PREFIX ?? "_",
  envExpansion: _inlineRuntimeConfig.nitro.envExpansion ?? process.env.NITRO_ENV_EXPANSION ?? false
};
const _sharedRuntimeConfig = _deepFreeze(
  applyEnv(klona(_inlineRuntimeConfig), envOptions)
);
function useRuntimeConfig$1(event) {
  if (!event) {
    return _sharedRuntimeConfig;
  }
  if (event.context.nitro.runtimeConfig) {
    return event.context.nitro.runtimeConfig;
  }
  const runtimeConfig = klona(_inlineRuntimeConfig);
  applyEnv(runtimeConfig, envOptions);
  event.context.nitro.runtimeConfig = runtimeConfig;
  return runtimeConfig;
}
_deepFreeze(klona(appConfig));
function _deepFreeze(object) {
  const propNames = Object.getOwnPropertyNames(object);
  for (const name of propNames) {
    const value = object[name];
    if (value && typeof value === "object") {
      _deepFreeze(value);
    }
  }
  return Object.freeze(object);
}
new Proxy(/* @__PURE__ */ Object.create(null), {
  get: (_, prop) => {
    console.warn(
      "Please use `useRuntimeConfig()` instead of accessing config directly."
    );
    const runtimeConfig = useRuntimeConfig$1();
    if (prop in runtimeConfig) {
      return runtimeConfig[prop];
    }
    return void 0;
  }
});

const MAX_DECODE_PASSES = 8;
const PERCENT_ESCAPE_RE$1 = /%([\da-f]{2})/gi;
const HAS_PERCENT_ESCAPE_RE = /%[\da-f]{2}/i;
function canonicalizePath(pathname) {
  let path = pathname;
  for (let pass = 0; HAS_PERCENT_ESCAPE_RE.test(path); pass++) {
    if (pass >= MAX_DECODE_PASSES) {
      return void 0;
    }
    path = path.replace(
      PERCENT_ESCAPE_RE$1,
      (_, hex) => String.fromCharCode(Number.parseInt(hex, 16))
    );
  }
  const segments = [];
  for (const segment of path.replace(/\\/g, "/").split("/")) {
    if (segment === "" || segment === ".") {
      continue;
    }
    if (segment === "..") {
      segments.pop();
      continue;
    }
    segments.push(segment);
  }
  return "/" + segments.join("/");
}
function whatwgPathname(pathname) {
  try {
    return new URL(pathname, "http://_").pathname;
  } catch {
    return void 0;
  }
}
const READINGS = [
  (p) => canonicalizePath(p),
  (p) => {
    const whatwg = whatwgPathname(p);
    return whatwg === void 0 ? void 0 : canonicalizePath(whatwg);
  }
];
function getPathReadings(pathname) {
  return [.../* @__PURE__ */ new Set([pathname, ...READINGS.map((read) => read(pathname))])];
}
function isPathInScope(pathname, base) {
  if (!base || base === "/") {
    return true;
  }
  for (const read of READINGS) {
    const canonicalBase = read(base);
    const canonical = read(pathname);
    if (canonicalBase === void 0 || canonical === void 0) {
      return false;
    }
    if (canonicalBase === "/") {
      continue;
    }
    if (canonical !== canonicalBase && !canonical.startsWith(canonicalBase + "/")) {
      return false;
    }
  }
  return true;
}
function isTargetInScope(target, targetBase) {
  return isPathInScope(
    parseURL(target).pathname || "/",
    parseURL(targetBase).pathname || ""
  );
}
const LEADING_SEPARATORS_RE = (
  // eslint-disable-next-line no-control-regex
  /^(?:[\u0000-\u0020/\\]|%(?:2f|5c|[01][\da-f]|20))+/i
);
function normalizeRedirectPath(path) {
  return path.replace(LEADING_SEPARATORS_RE, "/");
}
function resolveRedirectTarget(path, to, stripBase) {
  if (!to.endsWith("/**")) {
    return path.includes("?") ? withQuery(to, getQuery$1(path)) : to;
  }
  let targetPath = path;
  if (stripBase) {
    if (!isPathInScope(path.split("?")[0], stripBase)) {
      return void 0;
    }
    targetPath = withoutBase(targetPath, stripBase);
  }
  targetPath = normalizeRedirectPath(targetPath);
  const targetBase = to.slice(0, -3);
  if (targetBase && targetBase !== "/" && !isPathInScope(joinURL("/_", targetPath.split("?")[0]), "/_")) {
    return void 0;
  }
  let target = joinURL(targetBase, targetPath);
  if (!targetBase || targetBase === "/") {
    target = normalizeRedirectPath(target);
    if (!target.startsWith("/")) {
      target = "/" + target;
    }
  }
  if (!isTargetInScope(target, targetBase)) {
    return void 0;
  }
  return target;
}

const config = useRuntimeConfig$1();
const _routeRulesMatcher = toRouteMatcher(
  createRouter({ routes: config.nitro.routeRules })
);
const _caseInsensitiveMatcher = toRouteMatcher(
  createRouter({
    routes: createCaseInsensitiveRoutes(config.nitro.routeRules)
  })
);
function createCaseInsensitiveRoutes(routeRules = {}) {
  const routes = {};
  for (const [key, rules] of Object.entries(routeRules)) {
    const route = routes[key.toLowerCase()] ||= {};
    for (const rule of ["cache", "isr"]) {
      if (rules[rule] !== void 0 && route[rule] !== false) {
        route[rule] = rules[rule];
      }
    }
  }
  return routes;
}
function createRouteRulesHandler(ctx) {
  return eventHandler((event) => {
    const routeRules = getRouteRules$2(event);
    if (routeRules.headers) {
      setHeaders(event, routeRules.headers);
      if (Object.keys(routeRules.headers).some(
        (name) => name.toLowerCase() === "cache-control"
      )) {
        event.context._nitro.routeRulesCacheControl = getResponseHeader(
          event,
          "cache-control"
        );
      }
    }
    if (routeRules.redirect) {
      const target = resolveRedirectTarget(
        event.path,
        routeRules.redirect.to,
        routeRules.redirect._redirectStripBase
      );
      if (target === void 0) {
        throw createError$1({ statusCode: 400 });
      }
      return sendRedirect$1(event, target, routeRules.redirect.statusCode);
    }
    if (routeRules.proxy) {
      const target = resolveRuleTarget(
        event,
        routeRules.proxy.to,
        routeRules.proxy._proxyStripBase
      );
      return proxyRequest(event, target, {
        fetch: ctx.localFetch,
        ...routeRules.proxy
      });
    }
  });
}
function resolveRuleTarget(event, to, stripBase) {
  if (!to.endsWith("/**")) {
    if (event.path.includes("?")) {
      return withQuery(to, getQuery$1(event.path));
    }
    return to;
  }
  const targetBase = to.slice(0, -3);
  let targetPath = event.path;
  if (stripBase) {
    if (!isPathInScope(event.path.split("?")[0], stripBase)) {
      throw createError$1({ statusCode: 400 });
    }
    targetPath = withoutBase(targetPath, stripBase);
  } else if (targetPath.startsWith("//")) {
    targetPath = targetPath.replace(/^\/+/, "/");
  }
  const target = joinURL(targetBase, targetPath);
  if (!isTargetInScope(target, targetBase)) {
    throw createError$1({ statusCode: 400 });
  }
  return target;
}
function getRouteRulesPath(event) {
  event.context._nitro = event.context._nitro || {};
  if (event.context._nitro.routeRulesPath === void 0) {
    event.context._nitro.routeRulesPath = withoutBase(
      event.path.split("?")[0],
      useRuntimeConfig$1().app.baseURL
    );
  }
  return event.context._nitro.routeRulesPath;
}
function getRouteRules$2(event) {
  event.context._nitro = event.context._nitro || {};
  if (!event.context._nitro.routeRules) {
    event.context._nitro.routeRules = getRouteRulesForPath(
      getRouteRulesPath(event)
    );
  }
  return event.context._nitro.routeRules;
}
function getRouteCacheRule(event) {
  const cache = getRouteRules$2(event).cache;
  if (!cache || isRouteRuleDisabled(getRouteRulesPath(event), "cache")) {
    return void 0;
  }
  return cache;
}
function isRouteRuleDisabled(path, rule) {
  for (const reading of getPathReadings(path)) {
    if (reading === void 0 || getRouteRulesForPath(reading)[rule] === false || _getCaseInsensitiveRules(reading)[rule] === false) {
      return true;
    }
  }
  return false;
}
function _getCaseInsensitiveRules(path) {
  return defu(
    {},
    ..._caseInsensitiveMatcher.matchAll(path.toLowerCase()).reverse()
  );
}
function getRouteRulesForPath(path) {
  return defu({}, ..._routeRulesMatcher.matchAll(path).reverse());
}

function _captureError(error, type) {
  console.error(`[${type}]`, error);
  useNitroApp().captureError(error, { tags: [type] });
}
function trapUnhandledNodeErrors() {
  process.on(
    "unhandledRejection",
    (error) => _captureError(error, "unhandledRejection")
  );
  process.on(
    "uncaughtException",
    (error) => _captureError(error, "uncaughtException")
  );
}
function joinHeaders(value) {
  return Array.isArray(value) ? value.join(", ") : String(value);
}
function normalizeFetchResponse(response) {
  if (!response.headers.has("set-cookie")) {
    return response;
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: normalizeCookieHeaders(response.headers)
  });
}
function normalizeCookieHeader(header = "") {
  return splitCookiesString(joinHeaders(header));
}
function normalizeCookieHeaders(headers) {
  const outgoingHeaders = new Headers();
  for (const [name, header] of headers) {
    if (name === "set-cookie") {
      for (const cookie of normalizeCookieHeader(header)) {
        outgoingHeaders.append("set-cookie", cookie);
      }
    } else {
      outgoingHeaders.set(name, joinHeaders(header));
    }
  }
  return outgoingHeaders;
}

const appId$1 = "nuxt-app";

const headSymbol = "usehead";
function installHead(app, head) {
  app.config.globalProperties.$unhead = app.config.globalProperties.$head = head;
  app.provide(headSymbol, head);
}
// @__NO_SIDE_EFFECTS__
function vueInstall(head) {
  return (app) => installHead(app, head);
}

const VueResolver = /* @__PURE__ */ Object.assign(
  // unref reads a ref and returns anything else as it is, functions included;
  // Vue refs are always non-null objects, so skip unref for primitives and functions
  (_, value) => typeof value === "object" && value !== null ? unref(value) : value,
  // identity for plain non-reactive values, so SSR init entries keep
  // their precomputed fast path (see unhead/server createHead)
  { _static: true }
);

// @__NO_SIDE_EFFECTS__
function createHead(options = {}) {
  const head = createHead$1({
    ...options,
    propResolvers: [VueResolver]
  });
  head.install = vueInstall(head);
  return head;
}

const legacyPlugins = [DeprecationsPlugin, PromisesPlugin, TemplateParamsPlugin, AliasSortingPlugin];

const unheadOptions = {
  disableDefaults: true,
  plugins: legacyPlugins,
};

const renderSSRHeadOptions = {"omitLineBreaks":true};
const appComponentHead = [];

const NUXT_PRERENDER_NO_SSR_ROUTES = ["/index.html","/200.html","/404.html"];
const NUXT_NO_SCRIPTS_PATTERNS = [];
const NUXT_PAGE_PATTERNS = ["/"];
const NUXT_SSR_STREAMING = false;
const appHead = {"link":[{"rel":"icon","type":"image/x-icon","href":"/favicon.ico","sizes":"32x32"},{"rel":"icon","type":"image/svg+xml","href":"/favicon.svg","sizes":"any"},{"rel":"apple-touch-icon","href":"/apple-touch-icon.png","type":"image/png","sizes":"180x180"}],"meta":[{"charset":"utf-8"},{"name":"viewport","content":"width=device-width, initial-scale=1"},{"name":"theme-color","content":"#C8102E"},{"property":"og:image","content":"og-image.png"},{"property":"og:image:type","content":"image/png"},{"property":"og:image:width","content":1200},{"property":"og:image:height","content":630},{"name":"twitter:image","content":"og-image.png","key":"nuxt-seo-utils:twitter-image-fallback:og-image.png"},{"name":"twitter:image:type","content":"image/png","key":"nuxt-seo-utils:twitter-image-fallback:og-image.png"},{"name":"twitter:image:width","content":1200,"key":"nuxt-seo-utils:twitter-image-fallback:og-image.png"},{"name":"twitter:image:height","content":630,"key":"nuxt-seo-utils:twitter-image-fallback:og-image.png"},{"property":"og:type","content":"website"}],"style":[],"script":[],"noscript":[],"htmlAttrs":{"lang":"en"},"title":"Anas | Interactive World Portfolio Nuxt.js Template"};
const appRootTag = "div";
const appRootAttrs = {"id":"__nuxt"};
const appTeleportTag = "div";
const appTeleportAttrs = {"id":"teleports"};
const appSpaLoaderTag = "div";
const appSpaLoaderAttrs = {"id":"__nuxt-loader"};
const appId = "nuxt-app";

// src/runtime/utils/error.ts
/**
* Nitro internal functions extracted from https://github.com/nitrojs/nitro/blob/v2/src/runtime/internal/utils.ts
*/
function isJsonRequest(event) {
	if (hasReqHeader(event, "accept", "text/html")) return false;
	return hasReqHeader(event, "accept", "application/json") || hasReqHeader(event, "user-agent", "curl/") || hasReqHeader(event, "user-agent", "httpie/") || hasReqHeader(event, "sec-fetch-mode", "cors") || event.path.startsWith("/api/") || event.path.endsWith(".json");
}
function hasReqHeader(event, name, includes) {
	const value = getRequestHeader$1(event, name);
	return !!(value && typeof value === "string" && value.toLowerCase().includes(includes));
}

// src/runtime/utils/event.ts
const ENC_PIPE_RE = /%7C/g;
const ENC_BRACKET_OPEN_RE = /%5B/g;
const ENC_BRACKET_CLOSE_RE = /%5D/g;
const ENC_ENC_SLASH_RE = /%252F/gi;
const HASH_RE = /#/g;
const QUESTION_MARK_RE = /\?/g;
const DOT_SEGMENT_RE = /(?:^|\/)\.{1,2}(?:\/|$)/;
function encodeEventPath(path) {
	const queryIndex = path.indexOf("?");
	if (queryIndex === -1) return encodeVueRouterPath(path);
	return encodeVueRouterPath(path.slice(0, queryIndex)) + path.slice(queryIndex);
}
function encodeVueRouterPath(path) {
	return encodeURI(path).replace(ENC_PIPE_RE, "|").replace(ENC_BRACKET_OPEN_RE, "[").replace(ENC_BRACKET_CLOSE_RE, "]").replace(HASH_RE, "%23").replace(QUESTION_MARK_RE, "%3F").replace(ENC_ENC_SLASH_RE, "%2F");
}
/**
* The response headers of an h3 v1 event, in the shape the renderer writes them in.
*
* Backed by the node response rather than a copy of it, so a header the app sets through
* h3 and a header the renderer sets are the same header, and both are sent.
*/
var NodeResponseHeaders = class {
	res;
	constructor(res) {
		this.res = res;
	}
	get(name) {
		const value = this.res.getHeader(name);
		if (value === void 0) return null;
		return Array.isArray(value) ? value.join(", ") : String(value);
	}
	has(name) {
		return this.res.hasHeader(name);
	}
	set(name, value) {
		this.res.setHeader(name, value);
	}
	append(name, value) {
		const existing = this.res.getHeader(name);
		if (existing === void 0) {
			this.res.setHeader(name, value);
			return;
		}
		this.res.setHeader(name, Array.isArray(existing) ? [...existing, value] : [String(existing), value]);
	}
	delete(name) {
		this.res.removeHeader(name);
	}
	getSetCookie() {
		const value = this.res.getHeader("set-cookie");
		if (value === void 0) return [];
		return Array.isArray(value) ? value.map(String) : [String(value)];
	}
	*entries() {
		const headers = this.res.getHeaders();
		for (const name of Object.keys(headers).sort()) {
			const value = headers[name];
			if (value === void 0) continue;
			if (name === "set-cookie" && Array.isArray(value)) for (const entry of value) yield [name, entry];
			else yield [name, Array.isArray(value) ? value.join(", ") : String(value)];
		}
	}
	*keys() {
		for (const [name] of this.entries()) yield name;
	}
	*values() {
		for (const [, value] of this.entries()) yield value;
	}
	forEach(callback, thisArg) {
		for (const [name, value] of this.entries()) callback.call(thisArg, value, name, this);
	}
	[Symbol.iterator]() {
		return this.entries();
	}
};
const WEB_PROPERTIES = /* @__PURE__ */ new Set([
	"req",
	"res",
	"url",
	"~app"
]);
const PAYLOAD_METHODS = /* @__PURE__ */ new Set([
	"PATCH",
	"POST",
	"PUT",
	"DELETE"
]);
const BODY_READ_METHODS = /* @__PURE__ */ new Set([
	"arrayBuffer",
	"blob",
	"bytes",
	"formData",
	"json",
	"text"
]);
const RAW_BODY = Symbol.for("h3RawBody");
const requestBodies = /* @__PURE__ */ new WeakMap();
/**
* The request in the web-standard shape, with every read of its body served from the bytes
* h3 v1 caches on the node request.
*
* A body read here and a `readBody(event)` elsewhere in the same request therefore resolve
* to the same bytes whichever happens first, and reading the request twice - directly, from
* a clone, or as a stream - resolves the same bytes each time rather than the second read
* finding a stream the first has drained.
*/
function toWebRequest(event) {
	const existing = event.web?.request;
	if (existing) return existing;
	const method = event.method;
	const url = getRequestURL(event, { xForwardedProto: false });
	if (!PAYLOAD_METHODS.has(method)) return new Request(url, {
		method,
		headers: event.headers,
		signal: toRequestSignal(event)
	});
	const request = new Request(url, {
		method,
		headers: event.headers,
		body: getRequestBody(event).stream(),
		signal: toRequestSignal(event),
		duplex: "half"
	});
	const copy = () => getRequestBody(event).read().then((body) => new Response(body, { headers: request.headers }));
	const buffered = new Proxy(request, { get(target, property) {
		if (property === "bodyUsed") return false;
		if (property === "body") return getRequestBody(event).stream();
		if (property === "clone") return () => buffered;
		if (typeof property === "string" && BODY_READ_METHODS.has(property)) return () => copy().then((response) => response[property]());
		const value = Reflect.get(target, property, target);
		return typeof value === "function" ? value.bind(target) : value;
	} });
	return buffered;
}
/**
* Aborts when the client disconnects before the response is finished, the same moment an h3 v1
* handler would catch with `event.node.req.on('close')`.
*/
function toRequestSignal(event) {
	const controller = new AbortController();
	const res = event.node?.res;
	if (typeof res?.once === "function") res.once("close", () => {
		if (!res.writableFinished) controller.abort();
	});
	return controller.signal;
}
/**
* The body of the request, shared by every view of it and by h3's own body helpers.
*
* An unread node request is read incrementally, only as far as a read of the body has
* requested, and the chunks are kept so that later reads resolve the same bytes. A body h3
* has already read, or one the request carries in memory, is served from h3.
*/
function getRequestBody(event) {
	const req = event.node.req;
	let body = requestBodies.get(req);
	if (!body) {
		const hasBody = Number.parseInt(req.headers["content-length"] || "") || /\bchunked\b/i.test(String(req.headers["transfer-encoding"] ?? ""));
		const readByH3 = event._requestBody || req[RAW_BODY] || req.rawBody || req.body;
		body = hasBody && !readByH3 ? toIncrementalBody(req) : toRawBody(event);
		requestBodies.set(req, body);
	}
	return body;
}
function toRawBody(event) {
	const read = () => readRawBody(event, false).then((body) => body ? new Uint8Array(body) : /* @__PURE__ */ new Uint8Array());
	return {
		read,
		stream: () => new ReadableStream({ async pull(controller) {
			const body = await read();
			if (body.byteLength) controller.enqueue(body);
			controller.close();
		} }, { highWaterMark: 0 })
	};
}
function toIncrementalBody(req) {
	const chunks = [];
	let source;
	let done = false;
	let pending;
	const readChunk = () => pending ??= (source ??= req[Symbol.asyncIterator]()).next().then((result) => {
		if (result.done) done = true;
		else chunks.push(result.value);
	}).finally(() => {
		pending = void 0;
	});
	const readAll = async () => {
		while (!done) await readChunk();
		return Buffer.concat(chunks);
	};
	Object.defineProperty(req, RAW_BODY, {
		configurable: true,
		get: readAll
	});
	return {
		read: () => readAll().then((body) => new Uint8Array(body)),
		stream: () => {
			let index = 0;
			return new ReadableStream({ async pull(controller) {
				while (index >= chunks.length && !done) await readChunk();
				if (index < chunks.length) controller.enqueue(new Uint8Array(chunks[index++]));
				else controller.close();
			} }, { highWaterMark: 0 });
		}
	};
}
const portableEvents = /* @__PURE__ */ new WeakMap();
/**
* The event a `nuxt/server` handler is given, in the web-standard shape.
*
* Both shapes are served from one object: `req`, `res`, `url` and `~app` resolve to the web
* view, everything else to the h3 v1 event, so h3's own helpers work on it too (they read
* `event.node`, not its deprecated `req`/`res` aliases). Cached per event, with the web view
* built on first access. `resolveURL` replaces how `url` is derived from the event's path.
*/
function toPortableEvent(event, resolveURL) {
	const cached = portableEvents.get(event);
	if (cached) return cached;
	let web;
	const portable = new Proxy(event, {
		get(target, property) {
			if (property === "~portable") return true;
			return WEB_PROPERTIES.has(property) ? (web ??= toWebView(event, resolveURL))[property] : Reflect.get(target, property, target);
		},
		set(target, property, value) {
			if (property === "url") {
				(web ??= toWebView(event, resolveURL)).url = value;
				return true;
			}
			return Reflect.set(target, property, value, target);
		},
		has(target, property) {
			return WEB_PROPERTIES.has(property) || Reflect.has(target, property);
		}
	});
	portableEvents.set(event, portable);
	return portable;
}
/**
* The Nuxt context a request nitro made to itself was fetched with: `node-mock-http` carries
* it on the mock request rather than in the h3 event's own context. A request that arrives
* over the network has none, whoever sent it.
*/
function getFetchedRequestContext(event) {
	return event.node.req.__unenv__?.nuxt;
}
/**
* The event the SSR renderer reads, which reaches the h3 v1 event itself through `~app`.
* Of the Nuxt context a request nitro made to itself was fetched with, only the error render
* flag carries over.
*
* Paths with `.` or `..` segments 404, as `url` would resolve them to a page other than the
* one `event.path` names.
*/
function toRequestEvent(event) {
	const queryIndex = event.path.indexOf("?");
	if (DOT_SEGMENT_RE.test(queryIndex === -1 ? event.path : event.path.slice(0, queryIndex))) throw createError$1({
		statusCode: 404,
		statusMessage: "Page Not Found"
	});
	const requestEvent = toWebView(event);
	if (getFetchedRequestContext(event)?.["~rendering-error"]) event.context.nuxt = {
		"~rendering-error": true,
		...event.context.nuxt
	};
	return requestEvent;
}
function resolveEventURL(event) {
	const url = new URL(`${getRequestProtocol(event, { xForwardedProto: false })}://${getRequestHost(event)}`);
	const path = encodeEventPath(event.path);
	const queryIndex = path.indexOf("?");
	url.pathname = queryIndex === -1 ? path : path.slice(0, queryIndex);
	url.search = queryIndex === -1 ? "" : path.slice(queryIndex);
	url.hash = "";
	return url;
}
/**
* Describe an h3 v1 event in the web-standard shape, rather than adapting it in place:
* `event.req` and `event.res` already name the node request and response, and that is the
* shape `useRequestEvent()` and the render hooks must keep seeing.
*
* Everything is resolved on access, and the response is backed by the node response rather
* than a copy of it, so a header the application sets through h3 and a header the renderer
* sets are the same header.
*/
function toWebView(event, resolveURL = () => resolveEventURL(event)) {
	const node = event.node;
	let request;
	let url;
	const res = {
		get status() {
			return node.res.statusCode;
		},
		set status(status) {
			node.res.statusCode = status;
		},
		get statusText() {
			return node.res.statusMessage;
		},
		set statusText(statusText) {
			node.res.statusMessage = statusText;
		},
		headers: new NodeResponseHeaders(node.res)
	};
	const requestEvent = {
		context: event.context,
		res,
		get req() {
			return request ??= toWebRequest(event);
		},
		get url() {
			return url ??= resolveURL();
		},
		set url(value) {
			url = value;
			event._path = node.req.url = value.pathname + value.search;
		}
	};
	requestEvent["~app"] = event;
	return requestEvent;
}

// src/runtime/handlers/error.ts
var error_default = async function errorhandler(error, event, { defaultHandler }) {
	if (event.handled) return;
	const isRenderingError = !!(event.context.nuxt?.["~rendering-error"] || getFetchedRequestContext(event)?.["~rendering-error"]);
	let devError;
	let errorCause;
	{
		const errorChannel = await Promise.resolve().then(function () { return errorChannel$1; });
		const isHTTPError = isError(error);
		const isExpected = !error.unhandled && isHTTPError && (error.statusCode || 500) < 500 && !(THROWN_VALUE in error);
		devError = await errorChannel.observeDevError(error, event, {
			expected: isExpected,
			publish: !isRenderingError && true,
			print: !isRenderingError && (error.unhandled ?? !isHTTPError)
		});
		errorCause = errorChannel.serializeErrorCause(error.cause);
	}
	const stacks = snapshotStacks(error) ;
	if (isJsonRequest(event)) {
		if (!devError && true) return;
		const { headers, status, statusText, body } = await defaultHandler(error, event, {
			json: true,
			silent: !!devError
		});
		stacks?.restore();
		setResponseHeaders(event, headers);
		appendVary(event, "accept, sec-fetch-mode");
		setResponseStatus(event, status, statusText);
		return send(event, typeof body === "string" ? body : JSON.stringify(body, null, 2));
	}
	const defaultRes = await defaultHandler(error, event, {
		json: true,
		silent: !!devError
	});
	stacks?.restore();
	if ((error.status || error.statusCode || 500) === 404 && defaultRes.status === 302) {
		setResponseHeaders(event, defaultRes.headers);
		appendVary(event, "accept, sec-fetch-mode");
		setResponseStatus(event, defaultRes.status, defaultRes.statusText);
		return send(event, JSON.stringify(defaultRes.body, null, 2));
	}
	if (typeof defaultRes.body !== "string" && Array.isArray(defaultRes.body.stack)) defaultRes.body.stack = defaultRes.body.stack.join("\n");
	const errorObject = defaultRes.body;
	const url = new URL(errorObject.url);
	errorObject.url = withoutBase(url.pathname, useRuntimeConfig$1(event).app.baseURL) + url.search + url.hash;
	errorObject.message = error.unhandled ? errorObject.message || "Server Error" : error.message || errorObject.message || "Server Error";
	if (!error.unhandled) errorObject.data ||= error.data;
	errorObject.statusText ||= error.statusText || error.statusMessage;
	delete defaultRes.headers["content-type"];
	delete defaultRes.headers["content-security-policy"];
	setResponseHeaders(event, defaultRes.headers);
	appendVary(event, "accept, sec-fetch-mode");
	if (!isRenderingError) event.context.nuxt = {
		...event.context.nuxt,
		"~rendering-error": true
	};
	const res = isRenderingError ? null : await useNitroApp().localFetch(withQuery(joinURL(useRuntimeConfig$1(event).app.baseURL, "/__nuxt_error"), {
		...errorObject,
		...errorCause !== void 0 && { cause: JSON.stringify(errorCause) }
	}), {
		headers: event.headers,
		redirect: "manual",
		context: { nuxt: { "~rendering-error": true } }
	}).catch(() => null);
	if (event.handled) return;
	if (!res) {
		setResponseHeader(event, "Content-Type", "text/html;charset=UTF-8");
		if (isRenderingError) setResponseHeader(event, ERROR_PAGE_HEADER, "1");
		else if (devError) {
			const body = await devError.page().catch(() => void 0);
			if (body) return send(event, body);
		}
		const { template } = await Promise.resolve().then(function () { return errorTemplate; });
		errorObject.description = errorObject.message;
		return send(event, template(errorObject));
	}
	let html = await res.text();
	for (const [header, value] of res.headers.entries()) {
		if (header === ERROR_PAGE_HEADER) continue;
		if (header === "set-cookie" || header === "x-nitro-prerender") {
			appendResponseHeader(event, header, value);
			continue;
		}
		setResponseHeader(event, header, value);
	}
	setResponseStatus(event, res.status && res.status !== 200 ? res.status : defaultRes.status, res.statusText || defaultRes.statusText);
	if (devError && typeof html === "string") try {
		html = res.headers.has(ERROR_PAGE_HEADER) ? await devError.page() : await devError.overlay(html);
	} catch {}
	return send(event, html);
};
/** The stacks of an error and its causes as raised, before Nitro rewrites them. */
function snapshotStacks(error) {
	const stacks = [];
	const seen = /* @__PURE__ */ new Set();
	for (let current = error; current instanceof Error && !seen.has(current); current = current.cause) {
		seen.add(current);
		stacks.push([current, current.stack]);
	}
	return { restore() {
		for (const [target, stack] of stacks) if (target.stack !== stack) try {
			Object.defineProperty(target, "stack", {
				value: stack,
				writable: true,
				configurable: true
			});
		} catch {}
	} };
}
/** Set on an error created from a thrown value that was not an `Error`. */
const THROWN_VALUE = Symbol.for("nuxt:dev:thrown");
/** Set when the app's own error page could not render. */
const ERROR_PAGE_HEADER = "x-nuxt-error-page";
/**
* Add `value`'s tokens to the response `vary` header, keeping any already
* present. `*` absorbs everything else, since it means the response varies on
* all headers.
*/
function appendVary(event, value) {
	const incoming = parseVary(value);
	if (!incoming.length) return;
	const existing = parseVary(getResponseHeader(event, "vary"));
	if (existing.includes("*")) return;
	if (incoming.includes("*")) {
		setResponseHeader(event, "vary", "*");
		return;
	}
	const merged = existing.slice();
	for (const token of incoming) if (!merged.includes(token)) merged.push(token);
	setResponseHeader(event, "vary", merged.join(", "));
}
function parseVary(value) {
	return (Array.isArray(value) ? value : typeof value === "string" ? value.split(",") : []).map((token) => token.trim().toLowerCase()).filter(Boolean);
}

function defineNitroErrorHandler(handler) {
  return handler;
}
function shouldDisableErrorCache(event, statusCode) {
  if (statusCode === 404) {
    return true;
  }
  const cacheControl = getResponseHeader(event, "cache-control");
  return !cacheControl || cacheControl === event.context._nitro?.routeRulesCacheControl;
}

const errorHandler$1 = defineNitroErrorHandler(
  async function defaultNitroErrorHandler(error, event) {
    const res = await defaultHandler(error, event);
    if (!event.node?.res.headersSent) {
      setResponseHeaders(event, res.headers);
    }
    setResponseStatus(event, res.status, res.statusText);
    return send(
      event,
      typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2)
    );
  }
);
async function defaultHandler(error, event, opts) {
  const isSensitive = error.unhandled || error.fatal;
  const statusCode = error.statusCode || 500;
  const statusMessage = error.statusMessage || "Server Error";
  const url = getRequestURL(event, { xForwardedHost: true, xForwardedProto: true });
  if (statusCode === 404) {
    const baseURL = "/";
    if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) {
      const redirectTo = `${baseURL}${url.pathname.slice(1)}${url.search}`;
      return {
        status: 302,
        statusText: "Found",
        headers: { location: redirectTo },
        body: `Redirecting...`
      };
    }
  }
  await loadStackTrace(error).catch(consola.error);
  const youch = new Youch();
  if (isSensitive && !opts?.silent) {
    const tags = [error.unhandled && "[unhandled]", error.fatal && "[fatal]"].filter(Boolean).join(" ");
    const ansiError = await (await youch.toANSI(error)).replaceAll(process.cwd(), ".");
    consola.error(
      `[request error] ${tags} [${event.method}] ${url}

`,
      ansiError
    );
  }
  const useJSON = opts?.json ?? !getRequestHeader$1(event, "accept")?.includes("text/html");
  const headers = {
    "content-type": useJSON ? "application/json" : "text/html",
    // Prevent browser from guessing the MIME types of resources.
    "x-content-type-options": "nosniff",
    // Prevent error page from being embedded in an iframe
    "x-frame-options": "DENY",
    // Prevent browsers from sending the Referer header
    "referrer-policy": "no-referrer",
    // Disable the execution of any js
    "content-security-policy": "script-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'self';"
  };
  if (shouldDisableErrorCache(event, statusCode)) {
    headers["cache-control"] = "no-cache";
  }
  const body = useJSON ? {
    error: true,
    url,
    statusCode,
    statusMessage,
    message: error.message,
    data: error.data,
    stack: error.stack?.split("\n").map((line) => line.trim())
  } : await youch.toHTML(error, {
    request: {
      url: url.href,
      method: event.method,
      headers: getRequestHeaders(event)
    }
  });
  return {
    status: statusCode,
    statusText: statusMessage,
    headers,
    body
  };
}
async function loadStackTrace(error) {
  if (!(error instanceof Error)) {
    return;
  }
  const consumerCache = /* @__PURE__ */ new Map();
  let parsed;
  try {
    parsed = await new ErrorParser().defineSourceLoader((frame) => sourceLoader(frame, consumerCache)).parse(error);
  } finally {
    for (const consumer of consumerCache.values()) {
      await consumer.then((c) => c?.destroy()).catch(() => {
      });
    }
  }
  const stack = error.message + "\n" + parsed.frames.map((frame) => fmtFrame(frame)).join("\n");
  Object.defineProperty(error, "stack", { value: stack });
  if (error.cause) {
    await loadStackTrace(error.cause).catch(consola.error);
  }
}
function loadConsumer(fileName, cache) {
  const cached = cache.get(fileName);
  if (cached) {
    return cached;
  }
  const promise = (async () => {
    const rawSourceMap = await readFile(`${fileName}.map`, "utf8").catch(
      () => {
      }
    );
    if (!rawSourceMap) {
      return void 0;
    }
    return await new SourceMapConsumer(rawSourceMap);
  })().catch(() => void 0);
  cache.set(fileName, promise);
  return promise;
}
async function sourceLoader(frame, consumerCache) {
  if (!frame.fileName || frame.fileType !== "fs" || frame.type === "native") {
    return;
  }
  if (frame.type === "app") {
    const bundleFileName = frame.fileName;
    try {
      const consumer = await loadConsumer(bundleFileName, consumerCache);
      if (consumer) {
        const originalPosition = consumer.originalPositionFor({ line: frame.lineNumber, column: (frame.columnNumber || 1) - 1 });
        if (originalPosition.source && originalPosition.line) {
          frame.fileName = resolve$1(dirname(bundleFileName), originalPosition.source);
          frame.lineNumber = originalPosition.line;
          frame.columnNumber = (originalPosition.column ?? 0) + 1;
        }
      }
    } catch {
    }
  }
  const contents = await readFile(frame.fileName, "utf8").catch(() => {
  });
  return contents ? { contents } : void 0;
}
function fmtFrame(frame) {
  if (frame.type === "native") {
    return frame.raw;
  }
  const src = `${frame.fileName || ""}:${frame.lineNumber}:${frame.columnNumber})`;
  return frame.functionName ? `at ${frame.functionName} (${src}` : `at ${src}`;
}

const errorHandlers = [error_default, errorHandler$1];

async function errorHandler(error, event) {
  for (const handler of errorHandlers) {
    try {
      await handler(error, event, { defaultHandler });
      if (event.handled) {
        return; // Response handled
      }
    } catch(error) {
      // Handler itself thrown, log and continue
      console.error(error);
    }
  }
  // H3 will handle fallback
}

const decodeRoutePath = function decodeRoutePath(path) {
  if (!path.includes("%"))
    return path;
  const queryIndex = path.indexOf("?"), pathname = queryIndex === -1 ? path : path.slice(0, queryIndex);
  try {
    return queryIndex === -1 ? decodeURI(pathname) : decodeURI(pathname) + path.slice(queryIndex);
  } catch {
    return path;
  }
};
const resolveRoutePathDotSegments = function resolveRoutePathDotSegments(path) {
  const queryIndex = path.indexOf("?"), pathname = queryIndex === -1 ? path : path.slice(0, queryIndex);
  if (!/(?:^|\/)(?:\.|%2e)/i.test(pathname))
    return path;
  const input = pathname.split("/"), output = [], root = pathname.startsWith("/") ? 1 : 0;
  for (const [i, segment] of input.entries()) {
    const dots = /^(?:\.|%2e)(\.|%2e)?$/i.exec(segment);
    if (!dots) {
      output.push(segment);
      continue;
    }
    if (dots[1] && output.length > root)
      output.pop();
    if (i === input.length - 1)
      output.push("");
  }
  const resolved = output.join("/");
  return queryIndex === -1 ? resolved : resolved + path.slice(queryIndex);
};
const foldRouteCase = function foldRouteCase(path) {
  return path.replace(/[A-Z]+|[^\0-\x7F]/g, (char) => {
    if (char.charCodeAt(0) < 128)
      return char.toLowerCase();
    const upper = char.toUpperCase();
    if (upper.length !== 1 || upper.charCodeAt(0) < 128)
      return char;
    const lower = upper.toLowerCase();
    return lower.length === 1 && lower.toUpperCase() === upper ? lower : upper;
  });
};
const matchAllRouteRules = function matchAllRouteRules(match, path) {
  const matches = match(path);
  if (typeof path !== "string")
    return matches;
  const collapse = (reading) => reading.replace(/^[^?]*/, (pathname) => pathname.replace(/\/{2,}/g, "/")), split = path.replace(/^[^?]*/, (pathname) => pathname.replace(/%2f/gi, "/"));
  for (const reading of new Set([
    collapse(path),
    split,
    collapse(split)
  ])) {
    if (reading === path)
      continue;
    for (const rules of match(reading))
      if (!matches.includes(rules))
        matches.push(rules);
  }
  return matches;
};
const normalizePath = (path, fold) => {
  if (typeof path !== 'string') { return path }
  const decoded = decodeRoutePath(resolveRoutePathDotSegments(path));
  return fold ? foldRouteCase(decoded) : decoded
};
const normalizeRouteRulePath = path => normalizePath(path, true);

// src/runtime/utils/route-rules.ts
let matcher;
function getMatcher() {
	if (!matcher) {
		const routes = {};
		for (const [route, rules] of Object.entries(useRuntimeConfig$1().nitro?.routeRules || {})) routes[normalizeRouteRulePath(route)] = rules;
		matcher = toRouteMatcher(createRouter({ routes }));
	}
	return matcher;
}
/**
* Resolve the route rules for a path without the base URL. Keys and path are decoded,
* and case-folded unless routing is `sensitive`.
*/
function matchRouteRules(path) {
	return defu$1({}, ...matchAllRouteRules((path) => getMatcher().matchAll(normalizeRouteRulePath(path)), path).reverse());
}
const STRIP_BASE_KEYS = {
	redirect: "_redirectStripBase",
	proxy: "_proxyStripBase"
};
function withRequestStripBases(rules, path, baseURL) {
	for (const [name, key] of Object.entries(STRIP_BASE_KEYS)) {
		const options = rules[name];
		const stripBase = options?.[key];
		if (typeof stripBase !== "string") continue;
		const base = baseURL.replace(/\/$/, "") + stripBase;
		const rest = base.split("/").slice(1).reduce((remaining) => remaining.replace(/^(?:\/|%2f)+(?:(?!%2f)[^/])*/i, ""), path);
		const prefix = path.slice(0, path.length - rest.length);
		if (prefix !== stripBase && normalizeRouteRulePath(prefix.replace(/%2f/gi, "/").replace(/\/{2,}/g, "/")) === normalizeRouteRulePath(base)) rules[name] = {
			...options,
			[key]: prefix
		};
	}
	return rules;
}
/**
* Resolve the route rules for a request, as {@link matchRouteRules} does for its path. The
* strip base of a wildcard `redirect` or `proxy` rule is taken from the request path.
*/
function resolveRequestRouteRules(event) {
	const path = event.path.split("?")[0];
	const baseURL = useRuntimeConfig$1().app.baseURL;
	return withRequestStripBases(matchRouteRules(withoutBase(path, baseURL)), path, baseURL);
}
/** The route rules for a request, reusing those already resolved for it. */
function getRouteRules$1(event) {
	const context = event.context._nitro ||= {};
	return context.routeRules ||= resolveRequestRouteRules(event);
}

// src/runtime/plugins/route-rules.ts
var route_rules_default = (nitroApp) => {
	nitroApp.hooks.hook("request", (event) => {
		event.context._nitro ||= {};
		event.context._nitro.routeRules = resolveRequestRouteRules(event);
	});
};

const PROTOCOL_RE = /^https?:\/\//;
const TRAILING_SLASH_RE = /\/$/;
function isLocalhostHost(host) {
  if (!host || host.startsWith("localhost") || host.startsWith("127.") || host.startsWith("0.0.0.0"))
    return true;
  const hostname = host.startsWith("[") ? host.slice(0, host.indexOf("]") + 1) : host;
  return hostname === "[::1]" || hostname === "::1" || hostname === "[::]" || hostname === "::";
}
function extractHostname(host) {
  if (host.startsWith("[")) {
    const close = host.indexOf("]");
    return close !== -1 ? host.slice(0, close + 1) : host;
  }
  const colonCount = host.split(":").length - 1;
  return colonCount === 1 ? host.slice(0, host.indexOf(":")) : host;
}
function splitHostPort(host) {
  if (host.startsWith("[")) {
    const close = host.indexOf("]");
    const hostname = close !== -1 ? host.slice(0, close + 1) : host;
    const port = close !== -1 && host[close + 1] === ":" ? host.slice(close + 2) : "";
    const normalized = hostname === "[::1]" || hostname === "[::]" ? "localhost" : hostname;
    return { host: normalized, port };
  }
  if (host === "0.0.0.0" || host.startsWith("0.0.0.0:")) {
    const i = host.indexOf(":");
    return { host: "localhost", port: i !== -1 ? host.slice(i + 1) : "" };
  }
  const colonCount = host.split(":").length - 1;
  if (colonCount === 1) {
    const i = host.indexOf(":");
    return { host: host.slice(0, i), port: host.slice(i + 1) };
  }
  if (colonCount > 1) {
    const normalized = host === "::1" || host === "::" ? "localhost" : `[${host}]`;
    return { host: normalized, port: "" };
  }
  return { host, port: "" };
}
function getNitroOrigin$1(ctx = {}) {
  const isDev = ctx.isDev ?? ("development" === "development");
  const isPrerender = ctx.isPrerender ?? false;
  let host = "";
  let port = "";
  let protocol = process.env.NITRO_SSL_CERT && process.env.NITRO_SSL_KEY ? "https" : "http";
  if (isDev || isPrerender) {
    const devEnv = process.env.__NUXT_DEV__ || process.env.NUXT_VITE_NODE_OPTIONS;
    if (devEnv) {
      const parsed = JSON.parse(devEnv);
      const origin = parsed.proxy?.url || parsed.baseURL?.replace("/__nuxt_vite_node__", "");
      host = origin.replace(PROTOCOL_RE, "").replace(TRAILING_SLASH_RE, "");
      protocol = origin.startsWith("https") ? "https" : "http";
    }
  }
  if (isDev && isLocalhostHost(host) && ctx.requestHost) {
    const reqHost = extractHostname(ctx.requestHost);
    if (reqHost && !isLocalhostHost(reqHost)) {
      host = ctx.requestHost;
      protocol = ctx.requestProtocol || protocol;
    }
  }
  if (!host && ctx.requestHost) {
    host = ctx.requestHost;
    protocol = ctx.requestProtocol || protocol;
  }
  if (!host) {
    host = process.env.NITRO_HOST || process.env.HOST || "";
    if (isDev)
      port = process.env.NITRO_PORT || process.env.PORT || "3000";
  }
  const split = splitHostPort(host);
  host = split.host;
  if (split.port)
    port = split.port;
  host = process.env.NUXT_SITE_HOST_OVERRIDE || host;
  port = process.env.NUXT_SITE_PORT_OVERRIDE || port;
  if (host.startsWith("http://") || host.startsWith("https://")) {
    protocol = host.startsWith("https://") ? "https" : "http";
    host = host.replace(PROTOCOL_RE, "");
  } else if (!isDev && (!host || !isLocalhostHost(host))) {
    protocol = "https";
  }
  return `${protocol}://${host}${port ? `:${port}` : ""}/`;
}

// src/server/fetch.ts
const DEFAULT_FORWARDED_HEADERS = ["cookie", "authorization"];
/** @internal */
function resolveServerFetchInit(event, init = {}) {
	const { forwardHeaders = true, ...requestInit } = init;
	const headers = new Headers(requestInit.headers);
	const names = forwardHeaders === true ? DEFAULT_FORWARDED_HEADERS : forwardHeaders || [];
	for (const name of names) {
		const value = event.req.headers.get(name);
		if (value !== null && !headers.has(name)) headers.set(name, value);
	}
	return {
		...requestInit,
		headers
	};
}

// ../nuxt/src/app/error.ts
const NUXT_ERROR_SIGNATURE = "__nuxt_error";

// src/runtime/utils/paths.ts
function baseURL() {
	return useRuntimeConfig$1().app.baseURL;
}
function buildAssetsDir() {
	return useRuntimeConfig$1().app.buildAssetsDir;
}
function buildAssetsURL(...path) {
	return joinRelativeURL(publicAssetsURL(), buildAssetsDir(), ...path);
}
function publicAssetsURL(...path) {
	const app = useRuntimeConfig$1().app;
	const publicBase = app.cdnURL || app.baseURL;
	return path.length ? joinRelativeURL(publicBase, ...path) : publicBase;
}

// src/runtime/diagnostics.ts
const ansi$1 = (open, close) => (s) => `\x1B[${open}m${s}\x1B[${close}m`;
const colors$1 = {
	red: ansi$1(31, 39),
	yellow: ansi$1(33, 39),
	cyan: ansi$1(36, 39),
	gray: ansi$1(90, 39),
	bold: ansi$1(1, 22),
	dim: ansi$1(2, 22)
};
/**
* E8xxx
* Nitro server runtime (dev server) diagnostics, sharing the range with the
* SSR renderer.
*/
const docsBase$1 = (code) => `https://nuxt.com/docs/4.x/errors/${code.replace("NUXT_", "").toLowerCase()}`;
const serverDiagnostics = /* #__PURE__ */ defineDiagnostics({
	docsBase: docsBase$1,
	reporters: [/* @__PURE__ */ createConsoleReporter({ formatter: ansiFormatter(colors$1) } )],
	codes: {
		NUXT_E8003: {
			why: (p) => `Failed to stringify dev server logs.${p.error ? ` Received \`${p.error}\`.` : ""}`,
			fix: "You can define your own reducer/reviver for rich types following the instructions in `https://nuxt.com/docs/4.x/api/composables/use-nuxt-app#payload`.",
			docs: false
		},
		NUXT_E8005: {
			why: "Island props cannot contain a `template` key, which the Vue runtime compiler would compile and execute.",
			fix: "Rename the prop (e.g. `templateName`), or disable `vue.runtimeCompiler` if you do not need runtime template compilation.",
			docs: false
		},
		NUXT_E8012: {
			why: (p) => `\`${p.helper}\` from \`nuxt/server\` was called with an h3 event. The handler was defined with h3's \`defineEventHandler\` (auto-imported), which passes a different event.`,
			fix: "Import `defineHandler` from `nuxt/server` alongside the helpers. See `https://nuxt.com/docs/4.x/getting-started/upgrade#moving-to-nuxtserver`.",
			docs: false
		},
		NUXT_E8016: {
			why: (p) => `\`defineHandler\` from \`nuxt/server\` accepts a handler function, but received ${p.received}. The object form is specific to h3.`,
			fix: "Pass the handler function directly, or import `defineEventHandler` from `h3` in this file to use the object form (`{ handler, onRequest, onBeforeResponse }`).",
			docs: false
		}
	}
});

/**
* @see {@link import('nuxt/server').defineHandler}
*
* The handler is given the event in the portable shape, so that it can read
* `event.req`/`event.url`/`event.res` as the surface promises.
*/
function defineHandler(handler) {
	if (typeof handler !== "function") throw serverDiagnostics.NUXT_E8016({ received: handler === null ? "`null`" : `\`${typeof handler}\`` });
	return (event) => handler(toPortableEvent(event));
}
const defineEventHandler = defineHandler;
/**
* @see {@link import('nuxt/server').createError}
*
* h3 v1 recognises an error of its own by the marker its constructor carries, so the error
* has to be one it made; `status`/`statusText` are the names it knows as
* `statusCode`/`statusMessage`.
*/
function createError(input) {
	if (typeof input === "string") return withSignature(createError$1(input));
	const { status, statusText, ...rest } = input;
	return withSignature(createError$1({
		...rest,
		...status === void 0 ? {} : { statusCode: status },
		...statusText === void 0 ? {} : {
			statusMessage: statusText,
			message: input.message ?? statusText
		}
	}));
}
/** Mark an h3 error as Nuxt's, so `isNuxtError()` recognises it either side of the wire. */
function withSignature(error) {
	if (!("__nuxt_error" in error)) Object.defineProperty(error, NUXT_ERROR_SIGNATURE, {
		value: true,
		configurable: false,
		writable: false
	});
	return withPortableStatus(error);
}
/**
* Read the status of an h3 v1 error under the names the portable surface promises.
*
* h3 v1 carries it as `statusCode`/`statusMessage`, and `NuxtErrorLike` declares
* `status`/`statusText`, so without this a handler that branches on `error.status` reads
* `undefined` here and a number on a server runtime built against h3 v2.
*/
function withPortableStatus(error) {
	const target = error;
	if (target.status === void 0 && target.statusCode !== void 0) Object.defineProperty(target, "status", {
		get: () => target.statusCode,
		configurable: true
	});
	if (target.statusText === void 0 && target.statusMessage !== void 0) Object.defineProperty(target, "statusText", {
		get: () => target.statusMessage,
		configurable: true
	});
	return target;
}
/** @see {@link import('nuxt/server').getRequestHeader} */
function getRequestHeader(event, name) {
	return getRequestHeader$1(event, name) || void 0;
}
/** @see {@link import('nuxt/server').getQuery} */
function getQuery(event) {
	return getQuery$2(event);
}
/**
* @see {@link import('nuxt/server').sendRedirect}
*
* h3 v1's own `sendRedirect` writes the response and resolves to nothing, where the
* portable surface sets the response and returns the body to respond with. The body is
* built here rather than taken from h3, so a handler that returns it behaves the same on
* every server runtime.
*/
function sendRedirect(event, location, status = 302) {
	setResponseStatus(event, status);
	setResponseHeader(event, "location", location);
	setResponseHeader(event, "content-type", "text/html");
	return `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0; url=${location.replace(REDIRECT_UNSAFE_RE, (char) => REDIRECT_ESCAPES[char])}"></head></html>`;
}
const REDIRECT_ESCAPES = {
	"\"": "%22",
	"'": "%27",
	"<": "%3C",
	">": "%3E",
	"&": "%26"
};
const REDIRECT_UNSAFE_RE = /["'<>&]/g;
/** @see {@link import('nuxt/server').getRouteRules} */
function getRouteRules(event) {
	return getRouteRules$1(event);
}
/** @see {@link import('nuxt/server').serverFetch} */
function serverFetch(event, path, init) {
	return useNitroApp().localFetch(joinURL(baseURL(), path), resolveServerFetchInit({ req: { headers: event.headers } }, init));
}
/** @see {@link import('nuxt/server').useRuntimeConfig} */
function useRuntimeConfig(event) {
	return useRuntimeConfig$1(event);
}

function fetchWithEvent$1(event, request, options) {
  return event.$fetch(request, options)
}

const SiteConfigPriority = {
  nitro: -4,
  runtime: 0
};

function toValue(source) {
  if (typeof source === "function")
    return source();
  if (source && source.__v_isRef === true)
    return source.value;
  return source;
}
const NUXT_SITE_PREFIX = "NUXT_SITE_";
const NUXT_PUBLIC_SITE_PREFIX = "NUXT_PUBLIC_SITE_";
function envSiteConfig(env = {}) {
  const config = {};
  for (const key of Object.keys(env)) {
    const prefixLength = key.startsWith(NUXT_SITE_PREFIX) ? NUXT_SITE_PREFIX.length : key.startsWith(NUXT_PUBLIC_SITE_PREFIX) ? NUXT_PUBLIC_SITE_PREFIX.length : 0;
    if (!prefixLength)
      continue;
    const segments = key.slice(prefixLength).split("_");
    let configKey = segments[0].toLowerCase();
    for (let i = 1; i < segments.length; i++) {
      const segment = segments[i];
      configKey += segment[0]?.toUpperCase() + segment.slice(1).toLowerCase();
    }
    config[configKey] = env[key];
  }
  return config;
}

function copyPlainData(value) {
  if (Array.isArray(value))
    return value.map(copyPlainData);
  if (!value || typeof value !== "object" || value.__v_isRef || value.__v_isReactive)
    return value;
  const proto = Object.getPrototypeOf(value);
  if (proto !== Object.prototype && proto !== null)
    return value;
  const copy = {};
  for (const key in value)
    copy[key] = copyPlainData(value[key]);
  return copy;
}
const FALSE_FLAGS = /* @__PURE__ */ new Set(["false", "0", "no", "off"]);
function parseFlag(value) {
  return !FALSE_FLAGS.has(String(value).trim().toLowerCase());
}
function normalizeSiteConfig(config) {
  if (typeof config.indexable !== "undefined")
    config.indexable = parseFlag(config.indexable);
  else if (typeof config.env !== "undefined")
    config.indexable = config.env === "production";
  if (typeof config.trailingSlash !== "undefined")
    config.trailingSlash = parseFlag(config.trailingSlash);
  if (config.url && !hasProtocol(String(config.url), { strict: false }))
    config.url = withHttps(String(config.url));
  const keys = Object.keys(config).sort();
  const newConfig = {};
  for (const k of keys)
    newConfig[k] = config[k];
  return newConfig;
}
function createSiteConfigStack(options) {
  const debug = options?.debug || false;
  const stack = [];
  function push(input) {
    if (!input || typeof input !== "object" || Object.keys(input).length === 0) {
      return () => {
      };
    }
    const entry = {};
    for (const k in input) {
      const val = input[k];
      if (typeof val !== "undefined" && val !== "")
        entry[k] = copyPlainData(val);
    }
    if (!Object.keys(entry).some((k) => !k.startsWith("_"))) {
      return () => {
      };
    }
    if (!entry._context && debug) {
      let lastFunctionName = new Error("tmp").stack?.split("\n")[2]?.split(" ")[5];
      if (lastFunctionName?.includes("/"))
        lastFunctionName = "anonymous";
      entry._context = lastFunctionName;
    }
    stack.push(entry);
    return () => {
      const idx = stack.indexOf(entry);
      if (idx !== -1)
        stack.splice(idx, 1);
    };
  }
  function get(options2) {
    const siteConfig = {};
    if (options2?.debug)
      siteConfig._context = {};
    siteConfig._priority = {};
    for (const o in stack.sort((a, b) => (a._priority || 0) - (b._priority || 0))) {
      for (const k in stack[o]) {
        const key = k;
        const val = options2?.resolveRefs ? toValue(stack[o][k]) : stack[o][k];
        if (!k.startsWith("_") && typeof val !== "undefined" && val !== "") {
          siteConfig[k] = val;
          if (typeof stack[o]._priority !== "undefined" && stack[o]._priority !== -1) {
            siteConfig._priority[key] = stack[o]._priority;
          } else {
            delete siteConfig._priority[key];
          }
          if (options2?.debug)
            siteConfig._context[key] = stack[o]._context?.[key] || stack[o]._context || "anonymous";
        }
      }
    }
    return options2?.skipNormalize ? siteConfig : normalizeSiteConfig(siteConfig);
  }
  return {
    stack,
    push,
    get
  };
}

const PORT_SUFFIX_RE = /:\d+$/;
const serverEnvSiteConfigs = new WeakMap();
function resolveServerEnvSiteConfig(event) {
	const { req } = event;
	// Nitro 2 exposes bindings through context. Nitro 3 attaches them to the request.
	const env = event.context.cloudflare?.env ?? req?.runtime?.cloudflare?.env ?? globalThis.__env__ ?? (typeof process === "undefined" ? undefined : process.env);
	if (!env) return;
	let config = serverEnvSiteConfigs.get(env);
	if (!config) {
		config = envSiteConfig(env);
		serverEnvSiteConfigs.set(env, config);
	}
	return config;
}
/**
* Resolve the site config stack for a request, once.
*
* Runs from the Nitro `request` hook, so it lands before every server middleware,
* including the user's own. The middleware stays as a fallback.
*/
async function initRequestSiteConfig(e, origin, routeRules) {
	if (e.context._initedSiteConfig) return;
	const runtimeConfig = useRuntimeConfig();
	// resolved per request so the nitro origin is always up to date
	const config = runtimeConfig["nuxt-site-config"];
	const nitroApp = useNitroApp();
	const siteConfig = e.context.siteConfig || createSiteConfigStack({ debug: config.debug });
	const nitroOrigin = origin;
	e.context.siteConfigNitroOrigin = nitroOrigin;
	// this will always be wrong when prerendering
	{
		siteConfig.push({
			_context: "nitro:init",
			_priority: SiteConfigPriority.nitro,
			url: nitroOrigin
		});
	}
	siteConfig.push({
		_context: "runtimeEnv",
		_priority: SiteConfigPriority.runtime,
		...runtimeConfig.site || {},
		...runtimeConfig.public.site || {},
		...resolveServerEnvSiteConfig(e)
	});
	const buildStack = config.stack || [];
	buildStack.forEach((c) => siteConfig.push(c));
	// append route rules
	if (routeRules.site) {
		siteConfig.push({
			_context: "route-rules",
			...routeRules.site
		});
	}
	if (config.multiTenancy) {
		// iterate to find the one with hosts that match
		// strip port so dev-mode hosts like example.com.local:3000 match config entries
		const host = parseURL(nitroOrigin).host?.replace(PORT_SUFFIX_RE, "") || "";
		const tenant = config.multiTenancy?.find((t) => t.hosts.includes(host));
		if (tenant) {
			siteConfig.push({
				_context: `multi-tenancy:${host}`,
				_priority: SiteConfigPriority.runtime,
				...tenant.config
			});
		}
	}
	const ctx = {
		siteConfig,
		event: e
	};
	await nitroApp.hooks.callHook("site-config:init", ctx);
	e.context.siteConfig = ctx.siteConfig;
	e.context._initedSiteConfig = true;
}

const logger$1 = /* #__PURE__ */ createConsola({ defaults: { tag: "nuxt-site-config" } });
function resolveRequestPath(event, baseURL) {
	const raw = event.url?.pathname ?? event.path ?? "/";
	return withoutBase(raw.split("?")[0] || "/", baseURL);
}
function isNuxtErrorPath(pathname) {
	return pathname === "/__nuxt_error" || pathname.startsWith("/__nuxt_error/");
}

const _CkBwcOy66asHdMlKNGBHrFYi9sGynz5l7rbVICR3Mg = defineNitroPlugin((nitroApp) => {
	// Nitro invokes this hook before user middleware and before route rules are attached.
	nitroApp.hooks.hook("request", (event) => {
		if (event.context._initedSiteConfig) return;
		const path = resolveRequestPath(event, useRuntimeConfig().app.baseURL);
		const isError = isNuxtErrorPath(path);
		return initRequestSiteConfig(event, getNitroOrigin$1({
			isDev: true,
			isPrerender: false,
			requestHost: getRequestHost(event, { xForwardedHost: true }),
			requestProtocol: getRequestProtocol(event, { xForwardedProto: true })
		}), isError ? {} : matchRouteRules(path, event.method));
	});
});

const rootDir = "C:/DEV/niagacenter/me";
const srcDir = "C:/DEV/niagacenter/me/app";
const reportFs = {"allow":["C:/DEV/niagacenter/me","C:/DEV/niagacenter/me/.nuxt","C:/DEV/niagacenter/me/app","C:/DEV/niagacenter/me"],"deny":[".env",".env.*","*.{crt,pem,key,p12,pfx,cer,der}",".npmrc",".yarnrc.yml","**/.git/**","**/app-secret","C:/DEV/niagacenter/me/.output/**","C:/DEV/niagacenter/me/.nuxt/prerender/**","C:/DEV/niagacenter/me/node_modules/.cache/nuxt/.nuxt/prerender/**"]};
const allowedHosts = ["localhost"];

// src/runtime/plugins/dev-server-logs.ts
const devReducers = {
	VNode: (data) => isVNode(data) ? {
		type: data.type,
		props: data.props
	} : void 0,
	URL: (data) => data instanceof URL ? data.toString() : void 0,
	Symbol: (data) => typeof data === "symbol" ? data.description ?? "" : void 0
};
function appendLogs(ctx, bodyAppend) {
	try {
		const reducers = Object.assign(Object.create(null), devReducers, ctx.event.context["~payloadReducers"]);
		bodyAppend.unshift(`<script type="application/json" data-nuxt-logs="${appId$1}">${stringify(ctx.logs, reducers)}<\/script>`);
	} catch (e) {
		serverDiagnostics.NUXT_E8003({
			error: e instanceof Error ? e.toString() : void 0,
			cause: e
		});
	}
}
const asyncContext = getContext("nuxt-dev", {
	asyncContext: true,
	AsyncLocalStorage
});
var dev_server_logs_default = (nitroApp) => {
	const handler = nitroApp.h3App.handler;
	nitroApp.h3App.handler = (event) => {
		return asyncContext.callAsync({
			logs: [],
			event
		}, () => handler(event));
	};
	onConsoleLog((_log) => {
		const ctx = asyncContext.tryUse();
		if (!ctx) return;
		const rawStack = captureRawStackTrace();
		if (!rawStack || rawStack.includes("runtime/vite-node.mjs")) return;
		const trace = [];
		let filename = "";
		for (const entry of parseRawStackTrace(rawStack)) {
			if (entry.source === globalThis._importMeta_.url) continue;
			if (EXCLUDE_TRACE_RE.test(entry.source)) continue;
			filename ||= entry.source.replace(withTrailingSlash(rootDir), "");
			trace.push({
				...entry,
				source: entry.source.startsWith("file://") ? entry.source.replace("file://", "") : entry.source
			});
		}
		const log = {
			..._log,
			filename,
			stack: trace
		};
		ctx.logs.push(log);
	});
	nitroApp.hooks.hook("afterResponse", () => {
		const ctx = asyncContext.tryUse();
		if (!ctx) return;
		return nitroApp.hooks.callHook("dev:ssr-logs", {
			logs: ctx.logs,
			path: ctx.event.path
		});
	});
	nitroApp.hooks.hook("render:html", (htmlContext, { streaming }) => {
		if (streaming) return;
		const ctx = asyncContext.tryUse();
		if (!ctx) return;
		appendLogs(ctx, htmlContext.bodyAppend);
	});
	nitroApp.hooks.hook("render:html:close", (closeContext) => {
		const ctx = asyncContext.tryUse();
		if (!ctx) return;
		appendLogs(ctx, closeContext.bodyAppend);
	});
};
const EXCLUDE_TRACE_RE = /\/node_modules\/(?:.*\/)?(?:nuxt|nuxt-nightly|nuxt-edge|nuxt3|consola|@vue)\/|core\/runtime\/nitro/;
function onConsoleLog(callback) {
	consola$1.addReporter({ log(logObj) {
		callback(logObj);
	} });
	consola$1.wrapConsole();
}

const KNOWN_SEARCH_BOTS = [
	{
		pattern: "googlebot",
		name: "googlebot",
		secondaryPatterns: ["google.com/bot.html"]
	},
	{
		pattern: "bingbot",
		name: "bingbot",
		secondaryPatterns: ["msnbot"]
	},
	{
		pattern: "yandexbot",
		name: "yandexbot"
	},
	{
		pattern: "baiduspider",
		name: "baiduspider",
		secondaryPatterns: ["baidu.com"]
	},
	{
		pattern: "duckduckbot",
		name: "duckduckbot",
		secondaryPatterns: ["duckduckgo.com"]
	},
	{
		pattern: "slurp",
		name: "yahoo"
	},
	{
		pattern: "applebot",
		name: "applebot",
		secondaryPatterns: ["apple.com/go/applebot"]
	}
];
const SOCIAL_BOTS = [
	{
		pattern: "twitterbot",
		name: "twitter",
		secondaryPatterns: ["twitter"]
	},
	{
		pattern: "facebookexternalhit",
		name: "facebook",
		secondaryPatterns: ["facebook.com"]
	},
	{
		pattern: "linkedinbot",
		name: "linkedin",
		secondaryPatterns: ["linkedin"]
	},
	{
		pattern: "pinterestbot",
		name: "pinterest",
		secondaryPatterns: ["pinterest"]
	},
	{
		pattern: "discordbot",
		name: "discord",
		secondaryPatterns: ["discordapp"]
	}
];
const SEO_BOTS = [
	{
		pattern: "mj12bot",
		name: "majestic12",
		secondaryPatterns: ["majestic12.co.uk/bot"]
	},
	{
		pattern: "ahrefsbot",
		name: "ahrefs",
		secondaryPatterns: ["ahrefs.com"]
	},
	{
		pattern: "semrushbot",
		name: "semrush",
		secondaryPatterns: ["semrush.com/bot"]
	},
	{
		pattern: "screaming frog",
		name: "screaming-frog",
		secondaryPatterns: ["screamingfrog.co.uk"]
	},
	{
		pattern: "rogerbot",
		name: "moz"
	}
];
const AI_BOTS = [
	{
		pattern: "anthropic",
		name: "anthropic"
	},
	{
		pattern: "claude",
		name: "claude"
	},
	{
		pattern: "gptbot",
		name: "gpt",
		secondaryPatterns: ["openai.com"]
	},
	{
		pattern: "google-extended",
		name: "google-extended"
	},
	{
		pattern: "applebot-extended",
		name: "applebot-extended"
	},
	{
		pattern: "bytespider",
		name: "bytespider"
	},
	{
		pattern: "diffbot",
		name: "diffbot"
	},
	{
		pattern: "googlebot-news",
		name: "google-news"
	},
	{
		pattern: "cohere",
		name: "cohere",
		secondaryPatterns: ["cohere.com"]
	},
	{
		pattern: "ccbot",
		name: "commoncrawl",
		secondaryPatterns: ["commoncrawl.org"]
	},
	{
		pattern: "perplexitybot",
		name: "perplexity",
		secondaryPatterns: ["perplexity.ai"]
	},
	{
		pattern: "meta-webindexer",
		name: "meta-webindexer"
	}
];
const HTTP_TOOL_BOTS = [
	{
		pattern: "python-requests",
		name: "requests",
		secondaryPatterns: ["python"]
	},
	{
		pattern: "wget",
		name: "wget"
	},
	{
		pattern: "curl",
		name: "curl",
		secondaryPatterns: ["curl"]
	}
];
const SECURITY_SCANNING_BOTS = [
	{
		pattern: "zgrab",
		name: "zgrab"
	},
	{
		pattern: "masscan",
		name: "masscan"
	},
	{
		pattern: "nmap",
		name: "nmap",
		secondaryPatterns: ["insecure.org"]
	},
	{
		pattern: "nikto",
		name: "nikto"
	},
	{
		pattern: "wpscan",
		name: "wpscan"
	}
];
const SCRAPING_BOTS = [{
	pattern: "scrapy",
	name: "scrapy",
	secondaryPatterns: ["scrapy.org"]
}];
const AUTOMATION_BOTS = [
	{
		pattern: "phantomjs",
		name: "phantomjs"
	},
	{
		pattern: "headless",
		name: "headless-browser"
	},
	{
		pattern: "playwright",
		name: "playwright"
	},
	{
		pattern: "selenium",
		name: "selenium",
		secondaryPatterns: ["webdriver"]
	},
	{
		pattern: "puppeteer",
		name: "puppeteer",
		secondaryPatterns: ["headless"]
	}
];
const GENERIC_BOTS = [
	{
		pattern: "bot",
		name: "generic-bot"
	},
	{
		pattern: "spider",
		name: "generic-spider"
	},
	{
		pattern: "crawler",
		name: "generic-crawler"
	},
	{
		pattern: "scraper",
		name: "generic-scraper"
	}
];
const BOT_MAP = [
	{
		type: "search-engine",
		bots: KNOWN_SEARCH_BOTS,
		trusted: true
	},
	{
		type: "social",
		bots: SOCIAL_BOTS,
		trusted: true
	},
	{
		type: "seo",
		bots: SEO_BOTS,
		trusted: true
	},
	{
		type: "ai",
		bots: AI_BOTS,
		trusted: true
	},
	{
		type: "generic",
		bots: GENERIC_BOTS,
		trusted: false
	},
	{
		type: "automation",
		bots: AUTOMATION_BOTS,
		trusted: false
	},
	{
		type: "http-tool",
		bots: HTTP_TOOL_BOTS,
		trusted: false
	},
	{
		type: "security-scanner",
		bots: SECURITY_SCANNING_BOTS,
		trusted: false
	},
	{
		type: "scraping",
		bots: SCRAPING_BOTS,
		trusted: false
	}
];
/**
* Predefined robot directive values map
*/
const ROBOT_DIRECTIVE_VALUES = {
	enabled: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
	disabled: "noindex, nofollow",
	index: "index",
	noindex: "noindex",
	follow: "follow",
	nofollow: "nofollow",
	none: "none",
	all: "all",
	nosnippet: "nosnippet",
	indexifembedded: "indexifembedded",
	notranslate: "notranslate",
	noimageindex: "noimageindex",
	noai: "noai",
	noimageai: "noimageai"
};
function formatMaxImagePreview(value) {
	return `max-image-preview:${value}`;
}
function formatMaxSnippet(value) {
	return `max-snippet:${value}`;
}
function formatMaxVideoPreview(value) {
	return `max-video-preview:${value}`;
}
/**
* We're going to read the robots.txt and extract any disallow or sitemaps rules from it.
*
* We're going to use the Google specification, the keys should be checked:
*
* - user-agent: identifies which crawler the rules apply to.
* - allow: a URL path that may be crawled.
* - disallow: a URL path that may not be crawled.
* - sitemap: the complete URL of a sitemap.
* - host: the host name of the site, this is optional non-standard directive.
* - content-usage / content-signal: AI content usage preferences (IETF spec / Cloudflare implementation).
*
* @see https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt
* @see https://github.com/google/robotstxt/blob/86d5836ba2d5a0b6b938ab49501be0e09d9c276c/robots.cc#L714C1-L720C2
*/
function parseRobotsTxt(s) {
	const groups = [];
	const sitemaps = [];
	const errors = [];
	const warnings = [];
	let createNewGroup = false;
	let pendingPreferences = [];
	let currentGroup = {
		comment: [],
		disallow: [],
		allow: [],
		userAgent: [],
		contentUsage: [],
		contentSignal: []
	};
	let ln = -1;
	for (const _line of s.split("\n")) {
		ln++;
		const [preComment] = _line.split("#").map((s) => s.trim());
		const line = String(preComment);
		const sepIndex = line.indexOf(":");
		if (sepIndex === -1) continue;
		const rule = line.substring(0, sepIndex).trim().toLowerCase();
		const val = line.substring(sepIndex + 1).trim();
		switch (rule) {
			case "user-agent":
			case "useragent":
			case "user agent":
				if (createNewGroup) {
					groups.push({ ...currentGroup });
					currentGroup = {
						comment: [],
						disallow: [],
						allow: [],
						userAgent: [],
						contentUsage: [],
						contentSignal: []
					};
					createNewGroup = false;
				} else if (pendingPreferences.length) {
					const userAgentIndex = currentGroup.userAgent.length - 1;
					currentGroup.otherRecords = currentGroup.otherRecords || [];
					for (const pref of [...pendingPreferences].reverse()) {
						currentGroup[pref.field].splice(pref.valueIndex, 1);
						currentGroup.otherRecords.splice(pref.recordIndex, 0, {
							userAgentIndex,
							line: `${pref.directive}: ${pref.val}`
						});
					}
					for (const pref of pendingPreferences) warnings.push(`L${pref.ln}: ${pref.directive} sits between the user-agent lines "${currentGroup.userAgent[userAgentIndex]}" and "${val}". Crawlers that read only Allow and Disallow rules join them into one group.`);
				}
				pendingPreferences = [];
				currentGroup.userAgent.push(val);
				break;
			case "allow":
				currentGroup.allow.push(val);
				createNewGroup = true;
				break;
			case "disallow":
			case "dissallow":
			case "dissalow":
			case "disalow":
			case "diasllow":
			case "disallaw":
				currentGroup.disallow.push(val);
				createNewGroup = true;
				break;
			case "sitemap":
			case "site-map":
				sitemaps.push(val);
				break;
			case "host":
				currentGroup.host = val;
				break;
			case "clean-param":
				if (currentGroup.userAgent.some((u) => u.toLowerCase().includes("yandex"))) {
					currentGroup.cleanParam = currentGroup.cleanParam || [];
					currentGroup.cleanParam.push(val);
				} else errors.push(`L${ln}: Clean-param directive is only when targeting Yandex user agent.`);
				break;
			case "content-usage":
			case "content-signal": {
				const isContentUsage = rule === "content-usage";
				const field = isContentUsage ? "contentUsage" : "contentSignal";
				currentGroup[field] = currentGroup[field] || [];
				currentGroup[field].push(val);
				if (!createNewGroup && currentGroup.userAgent.length) pendingPreferences.push({
					field,
					directive: isContentUsage ? "Content-Usage" : "Content-Signal",
					val,
					ln,
					valueIndex: currentGroup[field].length - 1,
					recordIndex: currentGroup.otherRecords?.length || 0
				});
				break;
			}
			default: if (currentGroup.userAgent.length) {
				currentGroup.otherRecords = currentGroup.otherRecords || [];
				currentGroup.otherRecords.push({
					userAgentIndex: currentGroup.userAgent.length - 1,
					line: `${line.substring(0, sepIndex).trim()}: ${val}`
				});
				warnings.push(`L${ln}: Unknown directive ${rule}. Robots does not interpret it.`);
			} else errors.push(`L${ln}: Unknown directive ${rule} `);
		}
	}
	groups.push({ ...currentGroup });
	return {
		groups,
		sitemaps,
		errors,
		warnings
	};
}
/**
* Content-Usage categories from the IETF aipref vocabulary.
* @see https://datatracker.ietf.org/doc/draft-ietf-aipref-vocab/08/
*/
const CONTENT_USAGE_CATEGORIES = [
	"train-ai",
	"ai-use",
	"search"
];
/** Categories that earlier drafts defined. Compliant crawlers ignore them, so they warn instead of fail. */
const CONTENT_USAGE_REMOVED_CATEGORIES = /* @__PURE__ */ new Map([["bots", `Valid categories: ${CONTENT_USAGE_CATEGORIES.join(", ")}.`], ["ai-output", "Use \"ai-use\" instead."]]);
function validateContentPreferenceRules(rules, directiveName, validCategories, validValues, example, errors, warnings = [], removedCategories = /* @__PURE__ */ new Map()) {
	rules.forEach((rule) => {
		if (rule === "") {
			errors.push(`${directiveName} rule cannot be empty.`);
			return;
		}
		const parts = rule.trim().split(/\s+/);
		const validatePreferences = (preferences) => {
			preferences.forEach((pref) => {
				const [category, value] = pref.split("=").map((s) => s.trim());
				const removed = removedCategories.get(category || "");
				if (removed) warnings.push(`${directiveName} category "${category}" is no longer in the IETF vocabulary. Crawlers ignore it. ${removed}`);
				else if (!validCategories.includes(category || "")) errors.push(`${directiveName} category "${category}" is invalid. Valid categories: ${validCategories.join(", ")}.`);
				if (!validValues.includes(value || "")) errors.push(`${directiveName} value "${value}" for "${category}" is invalid. Valid values: ${validValues.join(", ")}.`);
			});
		};
		if (parts.length === 1) {
			if (!parts[0]?.includes("=")) {
				errors.push(`${directiveName} rule "${rule}" must contain a preference assignment (e.g., "${example}").`);
				return;
			}
			validatePreferences(parts[0].split(",").map((p) => p.trim()));
		} else if (parts.length >= 2) {
			const firstPart = parts[0];
			if (firstPart?.includes("=")) rule.split(",").map((p) => p.trim()).forEach((pref) => {
				if (!pref.includes("=")) {
					errors.push(`${directiveName} rule "${pref}" must contain a preference assignment (e.g., "${example}").`);
					return;
				}
				validatePreferences([pref]);
			});
			else {
				const path = firstPart;
				const preference = parts.slice(1).join(" ");
				if (!path?.startsWith("/")) errors.push(`${directiveName} path "${path}" must start with a \`/\`.`);
				if (!preference.includes("=")) errors.push(`${directiveName} preference "${preference}" must contain an assignment (e.g., "${example}").`);
				else validatePreferences(preference.split(",").map((p) => p.trim()));
			}
		}
	});
}
function validateGroupRules(group, errors, warnings) {
	["allow", "disallow"].forEach((key) => {
		(group[key] || []).filter((rule) => {
			if (rule === "") return true;
			if (!rule.startsWith("/") && !rule.startsWith("*")) {
				errors.push(`Disallow rule "${rule}" must start with a \`/\` or be a \`*\`.`);
				return false;
			}
			if (key === "disallow" && (rule === "/api" || rule === "/api/")) warnings.push(`Disallow rule "${rule}" blocks API routes which may prevent crawlers from functioning correctly (e.g. sitemaps, OG image generation).`);
			return true;
		});
	});
	const { contentUsage, contentSignal } = preferenceLines(group);
	if (contentUsage.length) validateContentPreferenceRules(contentUsage, "Content-Usage", CONTENT_USAGE_CATEGORIES, ["y", "n"], "train-ai=n", errors, warnings, CONTENT_USAGE_REMOVED_CATEGORIES);
	if (contentSignal.length) validateContentPreferenceRules(contentSignal, "Content-Signal", [
		"search",
		"ai-input",
		"ai-train"
	], ["yes", "no"], "ai-train=no", errors);
}
const PREFERENCE_RECORD_RE = /^(content-usage|content-signal): (.*)$/i;
/** The AI preference values of a group, with those kept under an earlier user-agent line. */
function preferenceLines(group) {
	const contentUsage = Array.from(group.contentUsage || []);
	const contentSignal = Array.from(group.contentSignal || []);
	for (const record of group.otherRecords || []) {
		const match = record.line.match(PREFERENCE_RECORD_RE);
		if (match?.[1].toLowerCase() === "content-usage") contentUsage.push(match[2]);
		else if (match) contentSignal.push(match[2]);
	}
	return {
		contentUsage,
		contentSignal
	};
}
function hasPreferenceLines(group) {
	const { contentUsage, contentSignal } = preferenceLines(group);
	return contentUsage.length > 0 || contentSignal.length > 0;
}
function matches(pattern, path) {
	const pathLength = path.length;
	const patternLength = pattern.length;
	const matchingLengths = Array.from({ length: pathLength + 1 }).fill(0);
	let numMatchingLengths = 1;
	let p = 0;
	while (p < patternLength) {
		if (pattern[p] === "$" && p + 1 === patternLength) return matchingLengths[numMatchingLengths - 1] === pathLength;
		if (pattern[p] === "*") {
			numMatchingLengths = pathLength - matchingLengths[0] + 1;
			for (let i = 1; i < numMatchingLengths; i++) matchingLengths[i] = matchingLengths[i - 1] + 1;
		} else {
			let numMatches = 0;
			for (let i = 0; i < numMatchingLengths; i++) {
				const matchLength = matchingLengths[i];
				if (matchLength < pathLength && path[matchLength] === pattern[p]) matchingLengths[numMatches++] = matchLength + 1;
			}
			if (numMatches === 0) return false;
			numMatchingLengths = numMatches;
		}
		p++;
	}
	return true;
}
const NEEDS_ESCAPE_RE = /[\u0080-\uFFFF]|%[0-9a-f]{2}/i;
const PERCENT_ESCAPE_RE = /%[0-9a-f]{2}/gi;
/**
* Normalise a robots.txt path or pattern for comparison (RFC 9309 2.2.2): percent-encode
* non-ASCII characters and upper-case existing escapes, as Google's reference parser does.
*/
function escapeRobotsPath(path) {
	if (!NEEDS_ESCAPE_RE.test(path)) return path;
	let escaped = "";
	for (const char of path) {
		if (char.codePointAt(0) <= 127) {
			escaped += char;
			continue;
		}
		try {
			escaped += encodeURIComponent(char);
		} catch {
			escaped += char;
		}
	}
	return escaped.replace(PERCENT_ESCAPE_RE, (s) => s.toUpperCase());
}
function matchPathToRule(path, _rules, escape = true) {
	let matchedRule = null;
	let matchedLength = -1;
	const target = escape ? escapeRobotsPath(path) : path;
	const rules = _rules.filter(Boolean);
	for (const rule of rules) {
		const pattern = escape ? escapeRobotsPath(rule.pattern) : rule.pattern;
		if (!matches(pattern, target)) continue;
		if (pattern.length > matchedLength || pattern.length === matchedLength && rule.allow && !matchedRule.allow) {
			matchedRule = rule;
			matchedLength = pattern.length;
		}
	}
	return matchedRule;
}
function resolveGroup(group) {
	return group._rules ? group : normalizeGroup(group);
}
/**
* The rules of the groups combined, as the served robots.txt writes them. A group with only
* AI preference lines also carries the `*` rules that `generateRobotsTxt` writes into it.
*/
function combinedRules(groups, allGroups) {
	return groups.flatMap((g) => {
		const inherited = inheritedWildcardRules(g, allGroups);
		return [
			...g._rules || [],
			...inherited.disallow.map((pattern) => ({
				pattern,
				allow: false
			})),
			...inherited.allow.map((pattern) => ({
				pattern,
				allow: true
			}))
		];
	});
}
const PRODUCT_TOKEN_RE = /^[\w-]+$/;
const GROUP_TOKEN_SUFFIX_RE = /(?:\/[\d.]*|\*)$/;
const PRODUCT_SEGMENT_RE = /^([\w-]+)(?:\/.*)?$/;
const USER_AGENT_SEPARATOR_RE = /[\s();,]+/;
/**
* Crawlers that also obey a second robots.txt token when no group names their own token.
*
* @see https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers
*/
const SECONDARY_PRODUCT_TOKENS = {
	"googlebot-image": "googlebot",
	"googlebot-video": "googlebot",
	"googlebot-news": "googlebot",
	"google-inspectiontool": "googlebot",
	"google-cloudvertexbot": "googlebot",
	"googleother-image": "googleother",
	"googleother-video": "googleother"
};
/**
* The second robots.txt token a crawler obeys when no group names its own token. Every Yandex
* crawler obeys `Yandex`, and a group naming the crawler itself wins.
*
* @see https://yandex.com/support/webmaster/en/controlling-robot/robots-txt
*/
function secondaryProductToken(token) {
	if (token !== "yandex" && token.startsWith("yandex")) return "yandex";
	return SECONDARY_PRODUCT_TOKENS[token];
}
/**
* The family tokens of a hyphenated crawler token, nearest first: `a-b-c` gives `a-b`, then `a`.
* Google lists every token its crawlers obey, so a Google token has no family tokens here.
* That keeps `Google-InspectionTool` away from a `Google` group.
*/
function familyProductTokens(token) {
	if (token.includes("google")) return [];
	const family = [];
	for (let i = token.lastIndexOf("-"); i > 0; i = token.lastIndexOf("-", i - 1)) family.push(token.slice(0, i));
	return family;
}
/**
* Whether a group's `User-agent` value names an agent. As in Google's parser, a version or a
* `*` after the token is ignored, so `Googlebot/2.1` and `Googlebot*` name `googlebot`, and the
* token must equal one of the agent's product tokens, ignoring case. Google's parser also cuts
* any other value down to its leading token. This function instead looks for such a value,
* like `Node/simplecrawler`, in the whole User-Agent header, so it does not name every `node` client.
*
* @see https://github.com/google/robotstxt/blob/master/robots.cc (`RobotsMatcher::ExtractUserAgent`)
*/
function namesAgent(groupUserAgent, tokens, header) {
	const value = groupUserAgent.trim().replace(GROUP_TOKEN_SUFFIX_RE, "").toLowerCase();
	if (!value) return false;
	return PRODUCT_TOKEN_RE.test(value) ? tokens.includes(value) : header.includes(value);
}
/**
* The product tokens a User-Agent header carries, lower-cased: each `Name/version` product
* and each bare token in a comment, such as `Googlebot` in
* `Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)`.
* URLs and emails are not tokens, so `google` in that URL names nothing.
*/
function userAgentProductTokens(userAgent) {
	const tokens = [];
	for (const segment of userAgent.split(USER_AGENT_SEPARATOR_RE)) {
		const token = PRODUCT_SEGMENT_RE.exec(segment)?.[1];
		if (token) tokens.push(token.toLowerCase());
	}
	return tokens;
}
/**
* The robots.txt rule deciding a path for a user agent, or `null` when no rule matches.
*
* A group names the agent when one of its tokens equals a product token of the User-Agent
* header, ignoring case (RFC 9309 2.2.1). `Google` does not name `Googlebot`. The groups naming
* the agent are combined. When none does, a crawler with a second token in Google's crawler
* list uses the groups naming that token, so `Googlebot-Image` obeys `Googlebot`. Yandex
* crawlers obey `Yandex` the same way. Other hyphenated tokens then obey their family token, so
* `DuckDuckBot-Https` obeys `DuckDuckBot`. The `*` groups are combined and apply only when no group names the agent. The agent never reads
* the other groups.
*
* Google's parser takes the crawler's token from the crawler itself. This function reads it
* from the User-Agent header instead.
*
* @see https://www.rfc-editor.org/rfc/rfc9309#section-2.2.1
* @see https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt#order-of-precedence-for-user-agents
*/
function matchRobotsTxtRule(groups, path, userAgent, options) {
	const resolved = groups.map(resolveGroup);
	const header = userAgent?.toLowerCase() || "";
	const agentTokens = userAgentProductTokens(header);
	const naming = (tokens, phraseHeader = "") => resolved.filter((g) => g.userAgent.some((ua) => namesAgent(ua, tokens, phraseHeader)));
	const secondaryTokens = agentTokens.map(secondaryProductToken).filter((t) => !!t);
	const wildcard = resolved.filter((g) => g.userAgent.includes("*"));
	const applicable = (rules) => options?.skipRootDisallow ? rules.filter((r) => r.pattern !== "/") : rules;
	const toMatch = (rule) => ({
		allow: rule.allow,
		line: `${rule.allow ? "Allow" : "Disallow"}: ${rule.pattern}`
	});
	let own = header ? naming(agentTokens, header) : [];
	if (!own.length) own = naming(secondaryTokens);
	const families = agentTokens.map(familyProductTokens);
	for (let depth = 0; !own.length && families.some((f) => f.length > depth); depth++) own = naming(families.map((f) => f[depth]).filter((t) => !!t));
	if (!own.length) own = wildcard;
	const rule = matchPathToRule(path, applicable(combinedRules(own, resolved)));
	return rule ? toMatch(rule) : null;
}
/**
* Whether the `*` groups block the whole site: one of them has `Disallow: /`, and the
* combined `*` rules still disallow the root. Rules that allow the root back, such as
* `Disallow: /` + `Allow: /$`, leave the site indexable.
*/
function wildcardBlocksAllPaths(groups) {
	const wildcard = groups.filter((g) => asArray(g.userAgent).includes("*"));
	if (!wildcard.some((g) => asArray(g.disallow).includes("/"))) return false;
	return matchPathToRule("/", wildcard.flatMap((g) => [...asArray(g.disallow).filter(Boolean).map((pattern) => ({
		pattern,
		allow: false
	})), ...asArray(g.allow).filter(Boolean).map((pattern) => ({
		pattern,
		allow: true
	}))]))?.allow === false;
}
function validateRobots(robotsTxt) {
	robotsTxt.groups = robotsTxt.groups.filter((group) => {
		if (!group.allow.length && !group.disallow.length && hasPreferenceLines(group)) {
			if (!group.userAgent.includes("*")) {
				group._inheritWildcardRules = true;
				robotsTxt.warnings.push(`Group "${group.userAgent.join(", ")}" has only AI preference lines. These user agents follow the "*" Allow and Disallow rules, unless another group with rules names them.`);
			}
		} else if (!group.allow.length && !group.disallow.length) {
			robotsTxt.errors.push(`Group "${group.userAgent.join(", ")}" has no allow or disallow rules. You must provide one of either.`);
			return false;
		}
		validateGroupRules(group, robotsTxt.errors, robotsTxt.warnings);
		return true;
	});
	return robotsTxt;
}
function asArray(v) {
	return typeof v === "undefined" ? [] : Array.isArray(v) ? v : [v];
}
/**
* Convert ContentUsagePreferences object to string format
*/
function contentUsageToString(prefs) {
	return Object.entries(prefs).filter(([_, value]) => value !== void 0).map(([key, value]) => `${key}=${value}`).join(", ");
}
/**
* Normalize contentUsage/contentSignal to string array format
*/
function normalizeContentPreferences(value) {
	if (!value) return [];
	if (Array.isArray(value)) return value.filter((rule) => Boolean(rule));
	if (typeof value === "object" && !Array.isArray(value)) {
		const str = contentUsageToString(value);
		return str ? [str] : [];
	}
	if (typeof value === "string") return value ? [value] : [];
	return [];
}
function normalizeGroup(group) {
	if (group._normalized) {
		const resolvedGroup = group;
		resolvedGroup._indexable = !asArray(resolvedGroup.disallow).includes("/");
		resolvedGroup._rules = [...resolvedGroup.disallow.filter(Boolean).map((r) => ({
			pattern: r,
			allow: false
		})), ...resolvedGroup.allow.map((r) => ({
			pattern: r,
			allow: true
		}))];
		return resolvedGroup;
	}
	const disallow = asArray(group.disallow);
	const allow = asArray(group.allow).filter((rule) => Boolean(rule));
	const contentUsage = normalizeContentPreferences(group.contentUsage);
	const contentSignal = normalizeContentPreferences(group.contentSignal);
	return {
		...group,
		comment: asArray(group.comment),
		userAgent: group.userAgent ? asArray(group.userAgent) : ["*"],
		disallow,
		allow,
		contentUsage,
		contentSignal,
		_indexable: !disallow.includes("/"),
		_rules: [...disallow.filter(Boolean).map((r) => ({
			pattern: r,
			allow: false
		})), ...allow.map((r) => ({
			pattern: r,
			allow: true
		}))],
		_normalized: true
	};
}
function hasCrawlRules(group) {
	return (group.allow || []).some(Boolean) || (group.disallow || []).length > 0;
}
/**
* The Allow and Disallow rules to write into a robots.txt group with only AI preference lines.
*
* A crawler obeys only the groups naming it (RFC 9309 2.2.1), so such a group allows every path.
* The page decision gives these agents the `*` rules, so the served group gets the combined `*` rules too.
* Nothing is written when another group with rules names one of its agents, as the crawler combines those groups.
*/
function inheritedWildcardRules(group, groups) {
	const none = {
		allow: [],
		disallow: []
	};
	if (!group._inheritWildcardRules || hasCrawlRules(group) || group.userAgent.includes("*")) return none;
	const agents = group.userAgent.map((ua) => ua.toLowerCase());
	if (groups.some((g) => g !== group && hasCrawlRules(g) && g.userAgent.some((ua) => agents.includes(ua.toLowerCase())))) return none;
	const wildcard = groups.filter((g) => g.userAgent.includes("*"));
	return {
		allow: [...new Set(wildcard.flatMap((g) => g.allow || []).filter(Boolean))],
		disallow: [...new Set(wildcard.flatMap((g) => g.disallow || []).filter(Boolean))]
	};
}
function generateRobotsTxt({ groups, sitemaps }) {
	const lines = [];
	for (const group of groups) {
		const inherited = inheritedWildcardRules(group, groups);
		for (const comment of group.comment || []) lines.push(`# ${comment}`);
		const userAgents = group.userAgent || ["*"];
		userAgents.forEach((userAgent, i) => {
			lines.push(`User-agent: ${userAgent}`);
			for (const record of group.otherRecords || []) if (Math.min(record.userAgentIndex, userAgents.length - 1) === i) lines.push(record.line);
		});
		for (const allow of [...group.allow || [], ...inherited.allow]) lines.push(`Allow: ${allow}`);
		for (const disallow of [...group.disallow || [], ...inherited.disallow]) lines.push(`Disallow: ${disallow}`);
		for (const cleanParam of group.cleanParam || []) lines.push(`Clean-param: ${cleanParam}`);
		for (const contentUsage of group.contentUsage || []) lines.push(`Content-Usage: ${contentUsage}`);
		for (const contentSignal of group.contentSignal || []) lines.push(`Content-Signal: ${contentSignal}`);
		lines.push("");
	}
	for (const sitemap of sitemaps) lines.push(`Sitemap: ${sitemap}`);
	return lines.join("\n");
}
createDefu((obj, key, value) => {
	if (Array.isArray(obj[key]) && Array.isArray(value)) obj[key] = Array.from(/* @__PURE__ */ new Set([...obj[key], ...value]));
	return obj[key];
});
function createPatternMap() {
	const patternMap = /* @__PURE__ */ new Map();
	for (const def of BOT_MAP) for (const bot of def.bots) {
		const patterns = [bot.pattern, ...bot.secondaryPatterns || []];
		for (const pattern of patterns) patternMap.set(pattern.toLowerCase(), {
			botName: bot.name,
			botCategory: def.type,
			trusted: def.trusted
		});
	}
	return patternMap;
}
/**
* Convert an object of robots directives (e.g. `{ index: true, 'max-snippet': -1 }`) into
* a list of robots meta/header directive strings.
*/
function robotsDirectivesFromObject(obj) {
	const directives = [];
	for (const [key, value] of Object.entries(obj)) {
		if (value === false || value === null || value === void 0) continue;
		if (key in ROBOT_DIRECTIVE_VALUES && typeof value === "boolean" && value) directives.push(ROBOT_DIRECTIVE_VALUES[key]);
		else if (key === "max-image-preview" && typeof value === "string") directives.push(formatMaxImagePreview(value));
		else if (key === "max-snippet" && typeof value === "number") directives.push(formatMaxSnippet(value));
		else if (key === "max-video-preview" && typeof value === "number") directives.push(formatMaxVideoPreview(value));
		else if (key === "unavailable_after" && typeof value === "string" && value) directives.push(`unavailable_after: ${value}`);
	}
	return directives;
}
/**
* Whether a robots rule, such as `noindex, nofollow`, stops a search engine from indexing.
*/
function isNoIndexRule(rule) {
	return rule.split(",").some((part) => ["noindex", "none"].includes(part.trim()));
}
function normaliseRobotsRouteRule(config) {
	if (!config) return void 0;
	let allow;
	if (typeof config.robots === "boolean") allow = config.robots;
	else if (typeof config.robots === "object" && config.robots !== null && "indexable" in config.robots && typeof config.robots.indexable !== "undefined") allow = config.robots.indexable;
	let rule;
	if (typeof config.robots === "object" && config.robots !== null) {
		if ("rule" in config.robots && typeof config.robots.rule !== "undefined") rule = config.robots.rule;
		else if (!("indexable" in config.robots)) {
			const directives = robotsDirectivesFromObject(config.robots);
			if (directives.length > 0) rule = directives.join(", ");
		}
	} else if (typeof config.robots === "string") rule = config.robots;
	if (rule && typeof allow === "undefined") allow = !["none", "noindex"].some((indicator) => rule === indicator || rule.split(",").some((part) => part.trim() === indicator));
	if (typeof allow === "undefined" && typeof rule === "undefined") return;
	return {
		allow,
		rule
	};
}

function useRuntimeConfigNuxtRobots(_event) {
	return useRuntimeConfig()["nuxt-robots"];
}

async function resolveRobotsTxtContext(e, nitro = useNitroApp()) {
	const { groups, sitemap: sitemaps } = useRuntimeConfigNuxtRobots();
	// make the config writable
	const generateRobotsTxtCtx = {
		event: e,
		context: e ? "robots.txt" : "init",
		errors: [],
		warnings: [],
		...JSON.parse(JSON.stringify({
			groups,
			sitemaps
		}))
	};
	await nitro.hooks.callHook("robots:config", generateRobotsTxtCtx);
	generateRobotsTxtCtx.groups = generateRobotsTxtCtx.groups.map(normalizeGroup);
	if (!e) nitro._robots.ctx = generateRobotsTxtCtx;
	return generateRobotsTxtCtx;
}

// we need to init our state using a nitro plugin so the user doesn't throttle the resolve context hook
// important when we integrate with nuxt-simple-sitemap and we're checking thousands of URLs
const _NAj5FMRZncTUNwnADWi0nZB5Dr4KNxp9ACohGcyM8 = defineNitroPlugin(async (nitroApp) => {
	const { robotsDisabledValue, botDetection } = useRuntimeConfigNuxtRobots();
	// Initialize bot detection pattern map if enabled
	if (botDetection !== false) {
		nitroApp._robotsPatternMap = createPatternMap();
	}
	nitroApp._robots = {};
	await resolveRobotsTxtContext(undefined, nitroApp);
});

const _Sbk8XzfypkAhZWJcgJrCbXpZ0p8pHjNChXbWHe_GHE = defineNitroPlugin((nitro) => {
	nitro.hooks.hook("beforeResponse", (event) => {
		const { contentSignalHeader } = useRuntimeConfigNuxtRobots();
		if (contentSignalHeader && getResponseHeader(event, "content-signal") === undefined) setHeader(event, "Content-Signal", contentSignalHeader);
	});
});

function getSiteRouteRules(event) {
	const routeRules = getRouteRules(event);
	// Missing ssr means SSR is enabled unless explicitly disabled via ssr: false.
	return {
		site: routeRules.site,
		ssr: routeRules.ssr !== false
	};
}

function getSiteConfig(e, _options) {
	if (!e.context._initedSiteConfig) {
		logger$1.warn("Site config has not been initialized yet. If you're trying to access site config in a server middleware then this not yet supported. See https://github.com/harlan-zw/nuxt-seo/issues/397");
	}
	e.context.siteConfig = e.context.siteConfig || createSiteConfigStack();
	const options = defu$1(_options, useRuntimeConfig()["nuxt-site-config"], { debug: false });
	return e.context.siteConfig.get(options);
}

// Nitro 3 strips `ssr: false` from matched route rules; Nuxt marks SPA payload scripts with `data-ssr="false"`.
const SCRIPT_TAG_PREFIX = "<script";
function getResponseStatus(event) {
	const candidate = event;
	return candidate.res?.status ?? candidate.node?.res?.statusCode ?? 200;
}
function isTagBoundaryChar(char) {
	return char === ">" || char === " " || char === "	" || char === "\n" || char === "\r" || char === "/";
}
function isNoSSRPayload(ctx) {
	if (!Array.isArray(ctx.bodyAppend)) return false;
	for (const chunk of ctx.bodyAppend) {
		const lower = chunk.toLowerCase();
		let index = lower.indexOf(SCRIPT_TAG_PREFIX);
		while (index !== -1) {
			const afterPrefix = index + SCRIPT_TAG_PREFIX.length;
			if (isTagBoundaryChar(lower[afterPrefix])) {
				const close = lower.indexOf(">", afterPrefix);
				if (close === -1) break;
				const tag = lower.slice(index, close + 1);
				if (tag.includes("data-nuxt-data=") && tag.includes("data-ssr=\"false\"")) return true;
				index = lower.indexOf(SCRIPT_TAG_PREFIX, close + 1);
			} else {
				index = lower.indexOf(SCRIPT_TAG_PREFIX, afterPrefix);
			}
		}
	}
	return false;
}
const _ccflOnxour1C0lOoaNJsHRRkIUYsBjCEQPugfXqbIBY = defineNitroPlugin(async (nitroApp) => {
	// always use cache for prerendering to speed it up
	nitroApp.hooks.hook("render:html", async (ctx, { event }) => {
		if (event.context._siteConfigInPayload) return;
		const pathname = resolveRequestPath(event, useRuntimeConfig().app.baseURL);
		if ((isNuxtErrorPath(pathname) || event.context.nuxt?.["~rendering-error"] || getResponseStatus(event) >= 400)) return;
		const isIsland = Boolean(process.env.NUXT_COMPONENT_ISLANDS && pathname.startsWith("/__nuxt_island"));
		const noSSR = !!process.env.NUXT_NO_SSR || event.context.nuxt?.noSSR || !isIsland && (getSiteRouteRules(event).ssr === false || isNoSSRPayload(ctx)) || (false);
		if (noSSR) {
			// need to toValue all siteConfig entries
			const siteConfig = Object.fromEntries(Object.entries(getSiteConfig(event)).map(([k, v]) => [k, toValue(v)]));
			ctx.body.push(`<script>window.__NUXT_SITE_CONFIG__=${devalue(siteConfig)}<\/script>`);
		}
	});
});

// src/setup-tips.ts
function record(value) {
	return value !== null && typeof value === "object" && !Array.isArray(value) ? value : void 0;
}
function sourceUrls(data) {
	if (!Array.isArray(data?.globalSources) || !record(data?.sitemaps)) return;
	const sources = [...data.globalSources, ...Object.values(data.sitemaps).flatMap((sitemap) => Array.isArray(sitemap?.sources) ? sitemap.sources : [])];
	const urls = /* @__PURE__ */ new Set();
	for (const source of sources) {
		if (!record(source) || source.error || source._isFailure || !Array.isArray(source.urls)) return;
		for (const url of source.urls) {
			const loc = typeof url === "string" ? url : record(url)?.loc;
			if (typeof loc === "string" && (loc.startsWith("/") || URL.canParse(loc))) urls.add(loc);
		}
	}
	return urls;
}
/** Optional tips require positive app evidence. Absence is never an optimization deficit. */
function evaluateSetupTips(slug, input) {
	const context = input.context;
	if (!context || context.tipsEnabled === false || input.disabledModuleSlugs?.has(slug)) return [];
	const options = context.moduleOptions?.[slug];
	if (!options || options.enabled === false) return [];
	const tips = [];
	const add = (path, id, label, detail, action, description, docs) => {
		if (context.optOuts?.[slug]?.includes(path)) return;
		tips.push({
			id,
			label,
			detail,
			action,
			description,
			docsUrl: `https://nuxtseo.com/docs/${docs}`,
			level: "recommended",
			status: "failed",
			passed: false
		});
	};
	const staticApp = context.ssr && context.isPrerendered === true && !context.hasDynamicRoutes;
	const runtimeApp = context.ssr && context.isPrerendered === false;
	if (slug === "sitemap") {
		const data = input.debugData.get(slug);
		const urls = sourceUrls(data);
		const hasRuntimeSources = [...data?.globalSources || [], ...Object.values(data?.sitemaps || {}).flatMap((sitemap) => sitemap.sources || [])].some((source) => source.sourceType === "user" || typeof source.context?.name === "string" && !source.context.name.startsWith("nuxt:"));
		if (staticApp && options.zeroRuntime === false && options.zeroPrerender !== true && urls && !hasRuntimeSources) add("zeroRuntime", "zero-runtime", "Prerender sitemaps without runtime handlers", "Your app uses static generation and only app URL sources.", "Consider sitemap: { zeroRuntime: true } if all sitemap URLs are known at build time.", "This removes sitemap runtime code. Sitemap URLs then update only during builds.", "sitemap/guides/zero-runtime");
		if (urls && urls.size >= 1e3 && options.minify === false) add("minify", "sitemap-minify", "Minify large sitemaps", `Your sitemap sources contain ${urls.size} distinct URL candidates.`, "Consider sitemap: { minify: true }.", "Minification reduces XML bytes. Raw XML becomes harder to inspect.", "sitemap/api/config#minify-boolean");
		if (urls && urls.size >= 1e4 && runtimeApp && context.nuxtMajor !== void 0 && context.nuxtMajor < 5 && context.nitroPreset === "node-server" && context.sitemapPrerendered === false && context.hasSitemapOutputHook === false && options.zeroRuntime !== true && options.experimentalStreaming === false) add("experimentalStreaming", "sitemap-streaming", "Stream large runtime sitemaps", `Your Node sitemap sources contain ${urls.size} distinct URL candidates.`, "Consider sitemap: { experimentalStreaming: true }.", "Streaming reduces XML serialization memory. Sources still resolve in memory. This feature is experimental.", "sitemap/advanced/performance");
	}
	if (slug === "og-image") {
		const data = input.debugData.get(slug);
		const hasAppTemplate = Array.isArray(data?.componentNames) && data.componentNames.some((component) => component?.category === "app");
		if (staticApp && hasAppTemplate && options.zeroRuntime !== true) add("zeroRuntime", "og-zero-runtime", "Prerender OG images without runtime rendering", "Your static app has a custom OG Image template.", "Consider ogImage: { zeroRuntime: true } if every OG image page is prerendered.", "This removes runtime renderer code. Pages without prerendering receive no generated OG image.", "og-image/guides/zero-runtime");
		if (context.ssr && (staticApp || context.hasPrerenderedRoutes === true) && hasAppTemplate && options.buildCache === false) add("buildCache", "og-build-cache", "Reuse OG images between builds", "Your app prerenders pages and has a custom OG Image template.", "Consider ogImage: { buildCache: true }.", "The cache reuses unchanged images. Persist its directory in CI to reuse images between jobs.", "og-image/guides/build-cache");
	}
	if (slug === "link-checker") {
		if (context.devtoolsEnabled === true && options.showLiveInspections === false) add("showLiveInspections", "live-inspections", "Inspect links while browsing", "Nuxt DevTools is enabled in your app.", "Consider linkChecker: { showLiveInspections: true }.", "Live inspections show link results while browsing. They add development checks and overlays.", "link-checker/guides/live-inspections");
		if (context.ssr && (context.isPrerendered === true || context.hasPrerenderedRoutes === true) && options.runOnBuild === true && options.failOnError === false) add("failOnError", "fail-on-link-errors", "Stop builds on broken prerendered links", "Your app scans prerendered pages during builds.", "Consider linkChecker: { failOnError: true }.", "Scanned link errors then stop builds. Existing link errors can block deployment.", "link-checker/guides/build-scans");
	}
	if (slug === "ai-ready") {
		if (runtimeApp && options.contentNegotiation === false && record(options.llmsTxt)?.markdownLinks !== true) add("llmsTxt.markdownLinks", "markdown-links", "Link directly to Markdown pages", "Your app disables AI content negotiation.", "Consider aiReady: { llmsTxt: { markdownLinks: true } }.", "Agents can follow direct Markdown links. Generated links then point to Markdown instead of HTML.", "ai-ready/guides/llms-txt");
		if (runtimeApp && (context.hasDynamicRoutes || context.hasContent) && options.runtimeSync !== true && options.cron !== true && [
			"d1",
			"libsql",
			"neon",
			"postgres"
		].includes(String(record(options.database)?.type))) add("runtimeSync", "runtime-sync", "Discover new sitemap pages between builds", "Your server app has dynamic content and a persistent database type.", "If new pages appear between deployments, consider aiReady: { runtimeSync: true }.", "Sync fetches new pages in the background. Configure database access and polling. Existing pages need reindexing.", "ai-ready/guides/runtime-indexing");
	}
	return tips;
}
// src/checklist.ts
const DEBUG_ENDPOINTS = {
	"site-config": "/__site-config__/debug.json",
	"robots": "/__robots__/debug.json",
	"sitemap": "/__sitemap__/debug.json",
	"og-image": "/_og/debug.json"
};
const MODULE_META = {
	"site-config": {
		label: "Site Config",
		icon: "carbon:settings-check"
	},
	"robots": {
		label: "Robots",
		icon: "carbon:bot"
	},
	"sitemap": {
		label: "Sitemap",
		icon: "carbon:load-balancer-application"
	},
	"og-image": {
		label: "OG Image",
		icon: "carbon:image-search"
	},
	"seo-utils": {
		label: "SEO Utils",
		icon: "carbon:tools"
	},
	"schema-org": {
		label: "Schema.org",
		icon: "carbon:chart-relationship"
	}
};
function hasConfiguredSiteUrl(config, stack) {
	if (typeof config?._context?.url === "string") return config._context.url !== "nitro:init";
	if (config?._priority?.url === -4) return Array.isArray(stack) && stack.some((entry) => entry && typeof entry.url === "string" && entry.url.trim() && (entry._priority ?? 0) > -4);
	return true;
}
function detectProductionSiteUrl(config, stack) {
	const value = config?.url;
	if (!value || !hasConfiguredSiteUrl(config, stack)) return {
		passed: false,
		detail: "None configured."
	};
	const url = typeof value === "string" && URL.canParse(value) ? new URL(value) : void 0;
	if (!url || url.protocol !== "http:" && url.protocol !== "https:") return {
		passed: false,
		detail: "Use an absolute HTTP or HTTPS URL."
	};
	const host = url.hostname.replace(/\.$/, "");
	if (host === "localhost" || host.endsWith(".localhost") || host === "[::1]" || host === "[::]" || host === "0.0.0.0" || /^127\.\d+\.\d+\.\d+$/.test(host)) return {
		passed: false,
		detail: "Local URLs such as localhost work during development."
	};
	return {
		passed: true,
		detail: value
	};
}
function isProductionSiteUrlCheck(item) {
	return item.id === "site-url" || item.id === "site-url-set";
}
const productionSiteUrlAction = "Before deploying, set site.url in nuxt.config.ts or set NUXT_SITE_URL in your deployment environment.";
const productionSiteUrlDocs = "https://nuxtseo.com/docs/site-config/guides/setting-site-config";
const CHECKLIST_DEFINITIONS = {
	"site-config": [{
		id: "site-url",
		label: "Production site URL",
		description: "Use your live site URL for canonical URLs, sitemaps, and OG images.",
		level: "required",
		docsUrl: productionSiteUrlDocs,
		detect: (data) => detectProductionSiteUrl(data.config, data.stack)
	}, {
		id: "site-name",
		label: "Site name set",
		description: "Used for default meta tags, Schema.org, and OG tags across all modules.",
		level: "required",
		docsUrl: "https://nuxtseo.com/docs/site-config/getting-started/how-it-works",
		detect: (data) => {
			const name = data?.config?.name || "";
			const passed = !!name && name !== "My Site";
			return {
				passed,
				detail: passed ? name : "Not configured"
			};
		}
	}],
	"robots": [{
		id: "no-validation-errors",
		label: "No robots.txt validation errors",
		description: "Your robots.txt should be free of syntax errors that could confuse crawlers.",
		level: "required",
		docsUrl: "https://nuxtseo.com/docs/robots/getting-started/installation",
		detect: (data) => {
			const errors = data?.validation?.errors || [];
			const passed = errors.length === 0;
			return {
				passed,
				detail: passed ? "No errors" : `${errors.length} ${errors.length === 1 ? "error" : "errors"} found`
			};
		}
	}],
	"sitemap": [{
		id: "site-url-set",
		label: "Production site URL for sitemaps",
		description: "Use your live site URL for sitemap entries.",
		level: "required",
		docsUrl: productionSiteUrlDocs,
		detect: (data, ctx) => detectProductionSiteUrl(data.siteConfig, ctx.debugData.get("site-config")?.stack)
	}, {
		id: "no-source-errors",
		label: "No sitemap source errors",
		description: "All configured sitemap sources should resolve successfully.",
		level: "required",
		docsUrl: "https://nuxtseo.com/docs/sitemap/guides/dynamic-urls",
		detect: (data) => {
			const sources = data?.globalSources || [];
			const sitemaps = data?.sitemaps || {};
			const failures = [...sources, ...Object.values(sitemaps).flatMap((s) => s.sources || [])].filter((s) => s._isFailure || s.error);
			const passed = failures.length === 0;
			return {
				passed,
				detail: passed ? "All sources OK" : `${failures.length} ${failures.length === 1 ? "source" : "sources"} failing`
			};
		}
	}],
	"og-image": [{
		id: "renderer",
		label: "Renderer installed",
		description: "A renderer (Takumi, Satori, or Browser) is required to generate OG images.",
		level: "required",
		docsUrl: "https://nuxtseo.com/docs/og-image/getting-started/installation",
		detect: (data) => {
			const compat = data?.compatibility || {};
			const hasTakumi = compat.takumi && compat.takumi !== false;
			const hasSatori = compat.satori && compat.satori !== false;
			const hasBrowser = compat.browser && compat.browser !== false;
			const passed = hasTakumi || hasSatori || hasBrowser;
			const renderers = [
				hasTakumi && "takumi",
				hasSatori && "satori",
				hasBrowser && "browser"
			].filter(Boolean);
			return {
				passed,
				detail: passed ? `Available: ${renderers.join(", ")}` : "No renderer installed"
			};
		}
	}]
};
const AUTOMATIC_MODULES = {
	"link-checker": {
		label: "Link Checker",
		icon: "carbon:find"
	},
	"ai-ready": {
		label: "AI Ready",
		icon: "carbon:bot"
	},
	"skew-protection": {
		label: "Skew Protection",
		icon: "carbon:security"
	}
};
const SETUP_ACTIONS = {
	"site-url": productionSiteUrlAction,
	"site-url-set": productionSiteUrlAction,
	"site-name": "Set site.name to your site name.",
	"renderer": "Install your OG Image renderer dependencies, or set ogImage: false.",
	"no-validation-errors": "Correct the robots.txt errors shown in DevTools.",
	"no-source-errors": "Correct the failing sitemap sources shown in DevTools.",
	"app-secret": "Set NUXT_APP_SECRET in production. Generate it with openssl rand -base64 32."
};
/** Required checks decided from build metadata. Debug endpoints cannot observe these settings. */
function evaluateContextChecks(slug, context) {
	const secret = slug === "og-image" ? context?.ogImageSecret : slug === "ai-ready" ? context?.aiReadySecret : void 0;
	if (!secret) return [];
	const passed = secret === "configured";
	return [{
		id: "app-secret",
		label: "Production secret configured",
		description: slug === "og-image" ? "OG Image needs a production secret to sign image URLs. Without a valid secret, image requests return 500. Pages still render." : "AI Ready needs a production secret to authenticate protected Runtime Sync requests.",
		level: "required",
		docsUrl: "https://nuxt.com/docs/4.x/guide/going-further/runtime-config#application-secret",
		status: passed ? "passed" : "failed",
		passed,
		detail: passed ? "Configured" : "Local setup has no valid production secret.",
		action: SETUP_ACTIONS["app-secret"]
	}];
}
function hasEvidence(slug, item, data) {
	if (!data) return false;
	if (slug === "site-config") return !!data.config && typeof data.config === "object";
	if (slug === "robots") return !(typeof data.robotsTxt === "string" && /^\s*(?:<!doctype\s+html|<html\b)/i.test(data.robotsTxt)) && Array.isArray(data.validation?.errors) && Array.isArray(data.validation?.sitemaps);
	if (slug === "sitemap") {
		if (item.id === "site-url-set") return !!data.siteConfig && typeof data.siteConfig === "object";
		return Array.isArray(data.globalSources) && data.globalSources.every((source) => source !== null && typeof source === "object") && !!data.sitemaps && typeof data.sitemaps === "object" && Object.values(data.sitemaps).every((sitemap) => sitemap !== null && typeof sitemap === "object" && (!sitemap.sources || Array.isArray(sitemap.sources) && sitemap.sources.every((source) => source !== null && typeof source === "object")));
	}
	if (slug === "og-image") return item.id === "renderer" ? !!data.compatibility && typeof data.compatibility === "object" : Array.isArray(data.componentNames);
	return true;
}
/** Evaluate resolved module evidence without fetching endpoints or mutating application state. */
function evaluateSetupChecklist(input) {
	const orderedSlugs = [
		"site-config",
		"robots",
		"sitemap",
		"og-image",
		"schema-org",
		"seo-utils",
		"link-checker",
		"ai-ready",
		"skew-protection"
	];
	const ctx = {
		installedModuleSlugs: input.installedModuleSlugs,
		debugData: input.debugData
	};
	return orderedSlugs.filter((slug) => input.installedModuleSlugs.has(slug) || input.disabledModuleSlugs?.has(slug)).map((slug) => {
		const meta = MODULE_META[slug] || AUTOMATIC_MODULES[slug];
		const data = input.debugData.get(slug);
		const disabled = input.disabledModuleSlugs?.has(slug) === true;
		const items = (CHECKLIST_DEFINITIONS[slug] || []).map((def) => {
			const { detect, ...definition } = def;
			if (disabled) return {
				...definition,
				status: "not-applicable",
				passed: false
			};
			if (!hasEvidence(slug, def, data)) return {
				...definition,
				status: "unavailable",
				passed: false,
				detail: "Setup could not be checked."
			};
			const result = detect(data, ctx);
			return {
				...definition,
				...result,
				status: result.passed ? "passed" : "failed",
				action: SETUP_ACTIONS[def.id]
			};
		});
		if (!disabled) items.push(...evaluateContextChecks(slug, input.context));
		const requiredPending = items.filter((item) => item.level === "required" && item.status === "failed").length;
		const status = disabled ? "disabled" : requiredPending ? "needs-setup" : items.some((item) => item.status === "unavailable") ? "unavailable" : !items.length || items.every((item) => item.status === "not-applicable") ? "automatic" : "configured";
		if (status === "configured" || status === "automatic") items.push(...evaluateSetupTips(slug, input));
		const recommendedPending = items.filter((item) => item.level === "recommended" && item.status === "failed").length;
		return {
			moduleSlug: slug,
			moduleLabel: meta.label,
			moduleIcon: meta.icon,
			items,
			requiredPending,
			recommendedPending,
			totalPending: requiredPending + recommendedPending,
			status
		};
	});
}
/** Terminal output can hide cooldown-limited findings from the DevTools checklist. */
function formatSetupReport(results, options = {}) {
	const labels = {
		"configured": "Configured",
		"needs-setup": "Needs setup",
		"disabled": "Disabled",
		"unavailable": "Not checked",
		"automatic": "Automatic"
	};
	const lines = ["Nuxt SEO setup", ...results.filter((result) => options.showSiteUrlReminder !== false || result.status !== "needs-setup" || result.items.some((item) => item.status === "failed" && item.level === "required" && !isProductionSiteUrlCheck(item))).map((result) => `  ${result.moduleLabel}: ${labels[result.status]}`)];
	if (results.some((result) => result.status === "unavailable")) lines.push("", "Some module data was unavailable. Open DevTools to retry setup checks.");
	for (const [level, heading] of [["required", "Required setup:"], ["recommended", "Optional tips:"]]) {
		if (level === "recommended" && options.showTips === false) continue;
		const candidates = results.flatMap((result) => result.items.filter((item) => item.status === "failed" && item.level === level).map((item) => ({
			moduleLabel: result.moduleLabel,
			item
		})));
		const hasSiteUrlFailure = candidates.some(({ item }) => item.id === "site-url");
		const eligible = candidates.filter(({ item }) => !isProductionSiteUrlCheck(item) || options.showSiteUrlReminder !== false && (item.id === "site-url" || !hasSiteUrlFailure));
		const failures = eligible.slice(0, level === "recommended" ? 3 : void 0);
		if (!failures.length) continue;
		lines.push("", heading);
		for (const { moduleLabel, item } of failures) lines.push(`  ${moduleLabel}: ${item.label}. ${item.detail || ""}`, `    ${item.action || item.description}`, ...item.action ? [`    ${item.description}`] : [], `    ${item.docsUrl}`);
		if (level === "recommended" && eligible.length > failures.length) lines.push(`  More optional tips: ${eligible.length - failures.length}. Open DevTools to see all tips.`);
	}
	return lines.join("\n");
}

// src/utils.ts
function parseSerializedRegExp(value) {
	const lastSlash = value.lastIndexOf("/");
	return new RegExp(value.slice(1, lastSlash), value.slice(lastSlash + 1));
}
function deserializeFilters(filters) {
	return filters.map((filter) => {
		if (filter instanceof RegExp || typeof filter === "string") return filter;
		if (typeof filter.regex === "string") return parseSerializedRegExp(filter.regex);
		if (typeof filter.source === "string") return new RegExp(filter.source, filter.flags || "");
		return filter;
	});
}
function testRegex(regex, path) {
	regex.lastIndex = 0;
	return regex.test(path);
}
function createFilter(options = {}) {
	const include = deserializeFilters(options.include || []);
	const exclude = deserializeFilters(options.exclude || []);
	if (include.length === 0 && exclude.length === 0) return () => true;
	const excludeRegex = exclude.filter((r) => r instanceof RegExp);
	const includeRegex = include.filter((r) => r instanceof RegExp);
	const excludeStrings = exclude.filter((r) => typeof r === "string");
	const includeStrings = include.filter((r) => typeof r === "string");
	const excludeMatcher = excludeStrings.length > 0 ? toRouteMatcher(createRouter({
		routes: Object.fromEntries(excludeStrings.map((r) => [r, true])),
		strictTrailingSlash: false
	})) : null;
	const includeMatcher = includeStrings.length > 0 ? toRouteMatcher(createRouter({
		routes: Object.fromEntries(includeStrings.map((r) => [r, true])),
		strictTrailingSlash: false
	})) : null;
	const excludeExact = new Set(excludeStrings);
	const includeExact = new Set(includeStrings);
	return function(path) {
		if (excludeRegex.some((r) => testRegex(r, path))) return false;
		if (excludeExact.has(path)) return false;
		if (excludeMatcher && excludeMatcher.matchAll(path).length > 0) return false;
		if (includeRegex.some((r) => testRegex(r, path))) return true;
		if (includeExact.has(path)) return true;
		if (includeMatcher && includeMatcher.matchAll(path).length > 0) return true;
		return include.length === 0;
	};
}
function createModuleLogger(tag, debug) {
	return createConsola({
		level: 3,
		defaults: { tag }
	});
}

const setup = {"installedModuleSlugs":["robots","sitemap","schema-org","link-checker","seo-utils","site-config"],"disabledModuleSlugs":["og-image","skew-protection","ai-ready"],"baseURL":"/","homepagePaths":["/"],"stateDirectory":"C:\\DEV\\niagacenter\\me\\.nuxt\\cache\\nuxt-seo","context":{"ssr":true,"hasI18n":false,"hasDynamicRoutes":false,"hasContent":false,"moduleOptions":{"site-config":{"enabled":true},"robots":{"enabled":true},"schema-org":{"enabled":true},"skew-protection":{"enabled":false},"sitemap":{"enabled":true,"zeroRuntime":false,"zeroPrerender":false,"minify":false,"experimentalStreaming":false},"og-image":{"enabled":false},"seo-utils":{"enabled":true},"ai-ready":{"enabled":false},"link-checker":{"enabled":true,"showLiveInspections":false,"runOnBuild":true,"failOnError":false}},"optOuts":{"site-config":[],"robots":[],"schema-org":[],"skew-protection":["enabled"],"sitemap":[],"og-image":["enabled"],"seo-utils":[],"ai-ready":["enabled"],"link-checker":[]},"tipsEnabled":true,"isPrerendered":false,"hasPrerenderedRoutes":true,"devtoolsEnabled":false,"sitemapPrerendered":false,"hasSitemapOutputHook":false,"nuxtMajor":4,"nitroPreset":"node-server"}};

function getNitroOrigin(event) {
	if (event?.context.siteConfigNitroOrigin) return event.context.siteConfigNitroOrigin;
	const headers = event?.req?.headers;
	const forwardedHost = headers?.get("x-forwarded-host")?.split(",")[0]?.trim();
	const forwardedProtocol = headers?.get("x-forwarded-proto")?.split(",")[0]?.trim();
	const requestProtocol = event?.req ? new URL(event.req.url).protocol.slice(0, -1) : undefined;
	return getNitroOrigin$1({
		isDev: true,
		isPrerender: false,
		requestHost: forwardedHost || headers?.get("host") || undefined,
		requestProtocol: forwardedProtocol === "https" || forwardedProtocol === "http" ? forwardedProtocol : requestProtocol
	});
}

function getSiteIndexable(e) {
	// move towards deprecating indexable
	const { env, indexable } = getSiteConfig(e);
	// legacy
	if (typeof indexable !== "undefined") return String(indexable) === "true";
	return env === "production";
}

const FILE_EXT_RE = /\.[0-9a-z]+$/i;
const NON_HIERARCHICAL_RE = /^[a-z][a-z\d+.-]*:(?!\/\/)/i;
const LEADING_PATH_CHAR_RE = /^[/?#]/;
function endsAtSegment(path, base) {
  if (base.endsWith("/") || path.length === base.length)
    return true;
  const next = path[base.length];
  return next === "/" || next === "?" || next === "#";
}
function resolveSitePath(pathOrUrl, options) {
  if (NON_HIERARCHICAL_RE.test(pathOrUrl))
    return pathOrUrl;
  let path = pathOrUrl;
  if (hasProtocol(pathOrUrl, { strict: false, acceptRelative: true })) {
    const parsed = parseURL(pathOrUrl);
    const suffix = `${parsed.search || ""}${parsed.hash || ""}`;
    path = suffix ? `${parsed.pathname || "/"}${suffix}` : parsed.pathname;
  }
  const base = withLeadingSlash(options.base || "/");
  if (base !== "/" && path.startsWith(base) && endsAtSegment(path, base)) {
    path = path.slice(base.length);
    if (path && !LEADING_PATH_CHAR_RE.test(path))
      path = `/${path}`;
  }
  let origin = withoutTrailingSlash(options.absolute ? options.siteUrl : "");
  if (base !== "/" && origin.endsWith(base)) {
    origin = origin.slice(0, origin.indexOf(base));
  }
  const baseWithOrigin = options.withBase ? withBase(base, origin || "/") : origin;
  const resolvedUrl = withBase(path, baseWithOrigin);
  return path === "/" && !options.withBase ? withTrailingSlash(resolvedUrl) : fixSlashes(options.trailingSlash, resolvedUrl, options.fileExtensions);
}
const fileExtensions = [
  // Images
  "jpg",
  "jpeg",
  "png",
  "gif",
  "bmp",
  "webp",
  "svg",
  "ico",
  "heic",
  // Documents
  "pdf",
  "doc",
  "docx",
  "xls",
  "xlsx",
  "ppt",
  "pptx",
  "txt",
  "md",
  "markdown",
  // Archives
  "zip",
  "rar",
  "7z",
  "tar",
  "gz",
  // Audio
  "mp3",
  "wav",
  "flac",
  "ogg",
  "opus",
  "m4a",
  "aac",
  "midi",
  "mid",
  // Video
  "mp4",
  "avi",
  "mkv",
  "mov",
  "wmv",
  "flv",
  "webm",
  // Web
  "html",
  "css",
  "js",
  "json",
  "xml",
  "tsx",
  "jsx",
  "ts",
  "vue",
  "svelte",
  "xsl",
  "rss",
  "atom",
  // Programming
  "php",
  "py",
  "rb",
  "java",
  "c",
  "cpp",
  "h",
  "go",
  // Data formats
  "csv",
  "tsv",
  "sql",
  "yaml",
  "yml",
  "fits",
  // 3D models
  "stl",
  "obj",
  "step",
  "3mf",
  // Geospatial data
  "kml",
  "kmz",
  "geojson",
  // Fonts
  "woff",
  "woff2",
  "ttf",
  "otf",
  "eot",
  // Executables/Binaries
  "exe",
  "msi",
  "apk",
  "ipa",
  "dmg",
  "iso",
  "bin",
  // Scripts/Config
  "bat",
  "cmd",
  "sh",
  "env",
  "htaccess",
  "conf",
  "toml",
  "ini",
  // Package formats
  "deb",
  "rpm",
  "jar",
  "war",
  // E-books
  "epub",
  "mobi",
  // Common temporary/backup files
  "log",
  "tmp",
  "bak",
  "old",
  "sav"
];
function isPathFile(path, extraExtensions) {
  const lastSegment = path.split("/").pop();
  const extension = (lastSegment || path).match(FILE_EXT_RE)?.[0].slice(1).toLowerCase();
  if (!extension)
    return false;
  if (fileExtensions.includes(extension))
    return true;
  return Array.isArray(extraExtensions) && extraExtensions.some(
    (extra) => typeof extra === "string" && extra.replace(/^\./, "").toLowerCase() === extension
  );
}
function fixSlashes(trailingSlash, pathOrUrl, extraExtensions) {
  if (NON_HIERARCHICAL_RE.test(pathOrUrl))
    return pathOrUrl;
  const $url = parseURL(pathOrUrl);
  if (isPathFile($url.pathname, extraExtensions))
    return pathOrUrl;
  const fixedPath = trailingSlash ? withTrailingSlash($url.pathname) : withoutTrailingSlash($url.pathname);
  return `${$url.protocol ? `${$url.protocol}//` : ""}${$url.host || ""}${fixedPath}${$url.search || ""}${$url.hash || ""}`;
}

function createSitePathResolver(e, options = {}) {
	const siteConfig = getSiteConfig(e);
	const nitroOrigin = getNitroOrigin(e);
	const nuxtBase = useRuntimeConfig().app.baseURL || "/";
	return (path) => {
		// don't use any composables within here
		return resolveSitePath(path, {
			...options,
			siteUrl: options.canonical !== false || false ? siteConfig.url || nitroOrigin : nitroOrigin,
			trailingSlash: siteConfig.trailingSlash,
			fileExtensions: siteConfig.fileExtensions,
			base: nuxtBase
		});
	};
}
function withSiteUrl(e, path, options = {}) {
	const siteConfig = getSiteConfig(e);
	let siteUrl = getNitroOrigin(e);
	if ((options.canonical !== false || false) && siteConfig.url) siteUrl = siteConfig.url;
	return resolveSitePath(path, {
		absolute: true,
		siteUrl,
		trailingSlash: siteConfig.trailingSlash,
		fileExtensions: siteConfig.fileExtensions,
		base: useRuntimeConfig().app.baseURL || "/",
		withBase: options.withBase
	});
}

/** The production site URL reminder and optional tips have separate cooldowns. */
async function reportSetupChecklist(results, dependencies) {
	const required = results.flatMap((result) => result.items.filter((item) => item.status === "failed" && item.level === "required"));
	const showSiteUrlReminder = required.some(isProductionSiteUrlCheck) && await dependencies.allowSiteUrlReminder();
	const requiredMissing = showSiteUrlReminder || required.some((item) => !isProductionSiteUrlCheck(item));
	const showTips = results.some((result) => result.recommendedPending > 0) && await dependencies.allowTips();
	if (!requiredMissing && !showTips) return;
	const report = formatSetupReport(results, {
		showSiteUrlReminder,
		showTips
	});
	if (requiredMissing) dependencies.warn(report);
	else dependencies.info(report);
}
/** Start in the background once. Never add a promise to the page response. */
function createHomepageSetupCheck(baseURL, run, reportFailure, homepagePaths = [baseURL]) {
	let started = false;
	const homes = new Set(homepagePaths.map((path) => path.replace(/\/$/, "") || "/"));
	return (response) => {
		const path = response.path.split("?")[0].replace(/\/$/, "") || "/";
		if (started || !homes.has(path) || response.status < 200 || response.status >= 300 || !response.contentType.toLowerCase().includes("text/html")) return;
		started = true;
		void run(response).catch(reportFailure);
	};
}
async function collectSetupDebugData(options) {
	const data = new Map();
	await Promise.all(Object.entries(DEBUG_ENDPOINTS).map(async ([slug, endpoint]) => {
		if (!options.installedModuleSlugs.has(slug) || options.disabledModuleSlugs?.has(slug)) return;
		const controller = new AbortController();
		let timer;
		const timeout = new Promise((_resolve, reject) => {
			timer = setTimeout(() => {
				controller.abort();
				reject(new Error("Setup check timed out"));
			}, options.timeout ?? 3e3);
		});
		const path = `${options.baseURL.replace(/\/$/, "")}${endpoint}`;
		// An unavailable endpoint becomes an explicit unavailable checklist result.
		await Promise.race([Promise.resolve().then(() => options.fetch(path, controller.signal)), timeout]).then((value) => {
			if (value && typeof value === "object" && !Array.isArray(value)) data.set(slug, value);
		}).catch(() => {
			// Missing data is reported as unavailable, never as configured or missing setup.
		}).finally(() => clearTimeout(timer));
	}));
	return data;
}

const interval = 7 * 24 * 60 * 60 * 1e3;
const lockLifetime = 5 * 60 * 1e3;
function errorCode(error) {
	return error !== null && typeof error === "object" && "code" in error ? error.code : undefined;
}
function lastShownAt(value) {
	// Corrupt cache records are replaceable. They never invalidate the app configuration.
	try {
		const record = JSON.parse(value);
		if (record?.version === 1 && Number.isSafeInteger(record.lastShownAt) && record.lastShownAt >= 0) return record.lastShownAt;
	} catch {
		return undefined;
	}
}
/** Reserve a report that is ready to print. Each report has its own cooldown. */
async function claimSetupReport(options) {
	const fileSystem = options.fileSystem || fs;
	const now = (options.now || Date.now)();
	const lock = join(options.stateDirectory, `${options.report}.lock`);
	const state = join(options.stateDirectory, `${options.report}.json`);
	const token = randomUUID();
	const receipt = join(lock, `${token}.json`);
	let ownsLock = false;
	const run = async () => {
		await fileSystem.mkdir(options.stateDirectory, { recursive: true });
		const acquire = () => fileSystem.mkdir(lock).then(() => true).catch((error) => {
			if (errorCode(error) === "EEXIST") return false;
			throw error;
		});
		if (!await acquire()) {
			const previous = await fileSystem.stat(lock);
			if (now - previous.mtimeMs < lockLifetime) return {
				_tag: "Skipped",
				reason: "busy"
			};
			// Move the abandoned lease before cleanup, so cleanup cannot delete a new owner's lock.
			const abandoned = `${lock}.${token}`;
			await fileSystem.rename(lock, abandoned);
			const moved = await fileSystem.stat(abandoned);
			await fileSystem.rm(abandoned, {
				recursive: true,
				force: true
			});
			if (moved.mtimeMs !== previous.mtimeMs || !await acquire()) return {
				_tag: "Skipped",
				reason: "busy"
			};
		}
		ownsLock = true;
		// Stage inside the lease. If recovery moves the lease, its receipt cannot commit from this path.
		await fileSystem.writeFile(receipt, JSON.stringify({
			version: 1,
			lastShownAt: now
		}), {
			flag: "wx",
			mode: 384
		});
		const saved = await fileSystem.readFile(state, "utf8").catch((error) => {
			if (errorCode(error) === "ENOENT") return undefined;
			throw error;
		});
		const timestamp = saved === undefined ? undefined : lastShownAt(saved);
		if (timestamp !== undefined && now - timestamp < interval) return {
			_tag: "Skipped",
			reason: "cooldown"
		};
		await fileSystem.rename(receipt, state);
		return { _tag: "Allowed" };
	};
	const result = await run().catch(() => ({
		_tag: "Skipped",
		reason: "filesystem"
	}));
	// Skip cooldown-limited output if the cache cannot record it. Keep the page request independent.
	if (ownsLock) {
		await fileSystem.rm(receipt, { force: true }).catch(() => {
			// Cleanup is best effort. Expiring leases recover abandoned artifacts on a later request.
		});
		await fileSystem.rmdir(lock).catch(() => {
			// Another owner may hold a recovered lease. Preserve its nonempty directory.
		});
	}
	return result;
}

const _qRqXM8tPhrZqRemuvghxJCA_4HhzdiSFBlN7Lq4B_n8 = defineNitroPlugin((nitroApp) => {
	const logger = createModuleLogger("Nuxt SEO");
	const check = createHomepageSetupCheck(setup.baseURL, async ({ event }) => {
		const installedModuleSlugs = new Set(setup.installedModuleSlugs);
		const disabledModuleSlugs = new Set(setup.disabledModuleSlugs);
		const siteConfig = { ...getSiteConfig(event, { debug: true }) };
		const debugData = await collectSetupDebugData({
			installedModuleSlugs,
			disabledModuleSlugs,
			baseURL: setup.baseURL,
			fetch: (path, signal) => fetchWithEvent$1(event, path, { signal })
		});
		// Homepage route rules and request-time updates can differ from debug routes.
		debugData.set("site-config", {
			...debugData.get("site-config"),
			config: siteConfig
		});
		if (debugData.has("sitemap")) debugData.get("sitemap").siteConfig = siteConfig;
		const results = evaluateSetupChecklist({
			installedModuleSlugs,
			disabledModuleSlugs,
			debugData,
			context: setup.context
		});
		await reportSetupChecklist(results, {
			allowSiteUrlReminder: async () => (await claimSetupReport({
				report: "production-site-url",
				stateDirectory: setup.stateDirectory
			}))._tag === "Allowed",
			allowTips: async () => (await claimSetupReport({
				report: "setup-tips",
				stateDirectory: setup.stateDirectory
			}))._tag === "Allowed",
			warn: (message) => logger.warn(message),
			info: (message) => logger.info(message)
		});
	}, (cause) => {
		logger.warn("Setup checks could not complete:", cause);
	}, setup.homepagePaths);
	{
		nitroApp.hooks.hook("render:response", (response, { event }) => {
			const headers = response.headers;
			const contentType = headers ? headers instanceof Headers ? headers.get("content-type") : headers["content-type"] : getResponseHeader(event, "content-type");
			check({
				event,
				path: getRequestURL(event).pathname,
				status: response.statusCode || 200,
				contentType: typeof contentType === "string" ? contentType : ""
			});
		});
	}
});

// src/runtime/server/dev-error/channel.ts
/** Base path the dev server owning the channel serves it at. */
const ERROR_CHANNEL_ENV$1 = "NUXT_DEV_ERROR_CHANNEL";
/** `BroadcastChannel` name reports are forwarded on. */
const ERROR_CHANNEL_BROADCAST$1 = "nuxt:dev:error";
const CHANNEL_KEY = Symbol.for("nuxt:dev:error-channel");
let isForwarding = () => false;
/**
* Whether reports are forwarded to a dev server in front rather than served from here.
* Read when the channel is first used, not when this module loads.
*/
function setErrorChannelForwarding(forward) {
	isForwarding = forward;
}
function isForwardingReports() {
	return isForwarding();
}
let channelAccess = {};
/** Confine the channel this process owns. Read when the channel is first used. */
function setErrorChannelAccess(access) {
	channelAccess = access;
}
/** The live error channel, forwarding to the dev server in front when there is one. */
function useErrorChannel$1() {
	const store = globalThis;
	store[CHANNEL_KEY] ||= isForwarding() ? Promise.resolve(createForwardingChannel()) : import('file://C:/DEV/niagacenter/me/node_modules/my-bad/dist/channel/index.mjs').then(({ createChannel }) => createOwnedChannel(createChannel({
		open: true,
		root: channelAccess.root,
		allowedHosts: channelAccess.allowedHosts
	})));
	return store[CHANNEL_KEY];
}
/** The `BroadcastChannel` reports travel between threads on, which must not hold the process open. It drops every message where none can be opened. */
function openErrorBroadcast() {
	try {
		const broadcast = new BroadcastChannel(ERROR_CHANNEL_BROADCAST$1);
		broadcast.unref?.();
		return broadcast;
	} catch {
		return {
			onmessage: null,
			postMessage() {},
			close() {}
		};
	}
}
function openBroadcast() {
	const broadcast = openErrorBroadcast();
	return {
		broadcast,
		post: (message) => broadcast.postMessage(message)
	};
}
/** A channel of this process, which also relays reports to and from other threads. */
function createOwnedChannel(channel) {
	const { broadcast, post } = openBroadcast();
	broadcast.onmessage = (event) => {
		const message = event.data;
		switch (message?.type) {
			case "nuxt:dev:error:report": return channel.setError(message.report, message.requestId, message.request);
			case "nuxt:dev:error:clear": return channel.clearError(message.id, scopeOf(message));
			case "nuxt:dev:error:log": return channel.log(message.entry);
			case "nuxt:dev:error:warning": return channel.warn(message.report);
			case "nuxt:dev:error:warning:clear": return channel.clearWarning(message.id);
			case "nuxt:dev:error:progress": return channel.progress(message.progress);
			case "nuxt:dev:error:problems": return channel.setProblems(message.source, message.reports, message.meta);
			case "nuxt:dev:error:problems:clear": return channel.clearProblems(message.source);
			case "nuxt:dev:error:devtools": return channel.setDevTools(message.registered);
		}
	};
	post({ type: "nuxt:dev:error:sync" });
	return {
		...channel,
		setError(report, requestId, request) {
			channel.setError(report, requestId, request);
			post({
				type: "nuxt:dev:error:report",
				report,
				requestId,
				request
			});
		},
		clearError(id, request) {
			channel.clearError(id, request);
			post({
				type: "nuxt:dev:error:clear",
				id,
				...request
			});
		},
		get current() {
			return channel.current;
		},
		get clients() {
			return channel.clients;
		},
		get history() {
			return channel.history;
		},
		get problems() {
			return channel.problems;
		}
	};
}
function createForwardingChannel() {
	const { broadcast, post } = openBroadcast();
	let current;
	return {
		handler: () => Promise.resolve(false),
		fetchHandler: () => Promise.resolve(void 0),
		setError(report, requestId, request) {
			current = report;
			post({
				type: "nuxt:dev:error:report",
				report,
				requestId,
				request
			});
		},
		clearError(id, request) {
			if (!scopeOf(request ?? {})) current = void 0;
			post({
				type: "nuxt:dev:error:clear",
				id,
				...request
			});
		},
		warn(report) {
			post({
				type: "nuxt:dev:error:warning",
				report
			});
		},
		clearWarning(id) {
			post({
				type: "nuxt:dev:error:warning:clear",
				id
			});
		},
		log(entry) {
			post({
				type: "nuxt:dev:error:log",
				entry: {
					timestamp: Date.now(),
					...entry
				}
			});
		},
		progress(progress) {
			post({
				type: "nuxt:dev:error:progress",
				progress
			});
		},
		setProblems(source, reports, meta) {
			post({
				type: "nuxt:dev:error:problems",
				source,
				reports,
				meta
			});
		},
		clearProblems(source) {
			post({
				type: "nuxt:dev:error:problems:clear",
				source
			});
		},
		setDevTools(registered) {
			post({
				type: "nuxt:dev:error:devtools",
				registered
			});
		},
		get current() {
			return current;
		},
		history: [],
		historyFor: () => [],
		problems: [],
		subscribe: () => () => {},
		getReport: () => void 0,
		clients: 0,
		close() {
			broadcast.close();
		}
	};
}
const PUBLISHED_KEY = Symbol.for("nuxt:dev:error-published");
/** The ids of the reports published for each requested path, by the request (`METHOD /path`) that raised them. */
function publishedByPath() {
	const store = globalThis;
	return store[PUBLISHED_KEY] ||= /* @__PURE__ */ new Map();
}
/** The request a clear names, if it names one. */
function scopeOf({ requestId, request }) {
	return requestId || request ? {
		...requestId && { requestId },
		...request && { request }
	} : void 0;
}
/** Publish a report as an open error, paired with the request it came from. */
async function publishErrorReport$1(report, request) {
	const channel = await useErrorChannel$1();
	const path = request && `${request.url.pathname}${request.url.search}`;
	const scope = path && `${request.method} ${path}`;
	channel.setError(report, requestIdOf(request), scope);
	if (scope) {
		const published = publishedByPath();
		const byRequest = published.get(path) ?? /* @__PURE__ */ new Map();
		published.set(path, byRequest.set(scope, (byRequest.get(scope) ?? /* @__PURE__ */ new Set()).add(report.id)));
	}
}
/** The id a dev server in front gave the request. */
function requestIdOf(request) {
	return request?.headers.get("x-nuxt-dev-request-id") ?? void 0;
}
/**
* Retire the reports published for requests to `url`, which has since rendered. Each stays open
* for any other request that raised it.
*/
async function clearErrorReport(url) {
	const path = `${url.pathname}${url.search}`;
	const reports = publishedByPath().get(path);
	if (!reports) return;
	publishedByPath().delete(path);
	const channel = await useErrorChannel$1();
	for (const [request, ids] of reports) for (const id of ids) channel.clearError(id, { request });
}
/** Stream a log entry to connected error pages and overlays. */
async function publishDevLog(entry) {
	(await useErrorChannel$1()).log(entry);
}
/** Report build progress. A `percent` of 100 retires the progress bar. */
async function publishDevProgress(progress) {
	(await useErrorChannel$1()).progress(progress);
}

// src/runtime/server/dev-error/report.ts
const THROWN_CONTEXT = Symbol.for("nuxt:dev:context");
/** The component instance and route the app recorded on `error` when it threw. */
function thrownContext(error) {
	return (typeof error === "object" && error !== null && THROWN_CONTEXT in error ? error[THROWN_CONTEXT] : void 0) ?? {};
}
/**
* A `canRead` check that allows real paths within `allow` and not matching `deny`, matched as
* Vite matches `server.fs`.
*/
async function createFsAccessCheck(fs) {
	const [{ default: picomatch }, { existsSync, realpathSync }] = await Promise.all([import('file://C:/DEV/niagacenter/me/node_modules/picomatch/index.js'), import('node:fs')]);
	const toRoot = (dir) => dir.replaceAll("\\", "/").replace(/\/$/, "");
	const roots = /* @__PURE__ */ new Set();
	for (const dir of fs.allow) {
		roots.add(toRoot(dir));
		if (existsSync(dir)) roots.add(toRoot(realpathSync(dir)));
	}
	const denied = picomatch(fs.deny.map((pattern) => pattern.includes("/") ? pattern : `**/${pattern}`), {
		matchBase: false,
		nocase: true,
		dot: true
	});
	return (file) => {
		const path = file.replaceAll("\\", "/");
		return !denied(path) && [...roots].some((root) => path === root || path.startsWith(`${root}/`));
	};
}
/** A filesystem loader reading only the real paths `canRead` allows, or files within `cwd` without it. */
async function createReportFsLoader(options) {
	const [{ fsLoader }, { realpathSync }, { basename, dirname, join }] = await Promise.all([
		import('file://C:/DEV/niagacenter/me/node_modules/my-bad/dist/index.mjs'),
		import('node:fs'),
		import('node:path')
	]);
	const canRead = options.canRead;
	if (!canRead) return fsLoader({ roots: [options.cwd] });
	const realPath = (file) => {
		try {
			return realpathSync(file);
		} catch {
			const parent = dirname(file);
			return parent === file ? file : join(realPath(parent), basename(file));
		}
	};
	return fsLoader({ canRead: (file) => canRead(realPath(file).replaceAll("\\", "/")) });
}
/**
* Build a report for an error raised while rendering. Must run before anything rewrites
* `error.stack`, as frames are mapped by the loaders rather than read off the stack.
*/
async function createErrorReport$1(error, options) {
	const [{ createReport }, { nuxtPreset }, fs] = await Promise.all([
		import('file://C:/DEV/niagacenter/me/node_modules/my-bad/dist/index.mjs'),
		import('file://C:/DEV/niagacenter/me/node_modules/my-bad/dist/presets/index.mjs'),
		createReportFsLoader(options)
	]);
	return withoutEchoingCauses(await createReport(error, {
		cwd: options.cwd,
		loaders: [...options.loaders ?? [], fs],
		presets: [nuxtPreset()],
		context: {
			...thrownContext(error),
			...options.context
		}
	}));
}
/** Add the error overlay to an already-rendered page. */
async function withErrorOverlay(html, report, options) {
	const [{ injectOverlay }, { nuxtTheme }] = await Promise.all([import('file://C:/DEV/niagacenter/me/node_modules/my-bad/dist/index.mjs'), import('file://C:/DEV/niagacenter/me/node_modules/my-bad/dist/presets/index.mjs')]);
	return injectOverlay(html, report, {
		cwd: options.cwd,
		channel: options.channel,
		requestId: options.requestId,
		theme: nuxtTheme,
		tag: "nuxt-error-overlay",
		startMinimized: options.startMinimized,
		nonce: SCRIPT_NONCE_RE$1.exec(html)?.[1] || void 0
	});
}
/** The CSP nonce a page's scripts carry, when it is a valid one. */
const SCRIPT_NONCE_RE$1 = /<script(?=[\s>])[^>]*?\snonce="([\w+/\-=]*)"/;
/**
* Render the badge for the head of a dev page, which shows the channel's errors and warnings
* on it. The page reloads once its error clears, unless `window.__NUXT_DEV_ERROR__.recovers()`
* reports that the app can update in place.
*/
async function renderDevBadge$2(options) {
	const [{ renderBadge }, { nuxtTheme }] = await Promise.all([import('file://C:/DEV/niagacenter/me/node_modules/my-bad/dist/index.mjs'), import('file://C:/DEV/niagacenter/me/node_modules/my-bad/dist/presets/index.mjs')]);
	const requestId = requestIdOf(options.request) ?? crypto.randomUUID();
	const state = JSON.stringify({ requestId }).replaceAll("<", "\\u003c");
	return `<script${options.nonce ? ` nonce="${options.nonce.replaceAll("&", "&amp;").replaceAll("\"", "&quot;")}"` : ""}>window.__NUXT_DEV_ERROR__=${state};addEventListener('my-bad:error:clear',()=>__NUXT_DEV_ERROR__.recovers?.()||location.reload())<\/script>` + renderBadge({
		channel: options.channel,
		cwd: options.cwd,
		theme: nuxtTheme,
		tag: "nuxt-error-overlay",
		requestId,
		awaitHost: 500,
		nonce: options.nonce
	});
}
/** Render a standalone error page, for when the app itself cannot render one. */
async function renderErrorPage(report, options) {
	const [{ renderPage }, { nuxtTheme }] = await Promise.all([import('file://C:/DEV/niagacenter/me/node_modules/my-bad/dist/index.mjs'), import('file://C:/DEV/niagacenter/me/node_modules/my-bad/dist/presets/index.mjs')]);
	return renderPage(report, {
		cwd: options.cwd,
		channel: options.channel,
		requestId: options.requestId,
		theme: nuxtTheme
	});
}
/** Render a report for the terminal. It carries its own icon and colours. */
async function renderErrorAnsi(report, options) {
	const { renderAnsi } = await import('file://C:/DEV/niagacenter/me/node_modules/my-bad/dist/index.mjs');
	return renderAnsi(withoutEchoingCauses(report), { cwd: options.cwd });
}
const CONTROL_CHARACTER_RE = /[\u0000-\u0008\u000B-\u001F\u007F-\u009F]/g;
/** `text` without the C0 and C1 control characters, other than tab and newline, that could drive a terminal. */
function stripControlCharacters(text) {
	return text.replace(CONTROL_CHARACTER_RE, "");
}
/** Print a report to the terminal, falling back to the raw error when it cannot be rendered. */
async function printErrorReport(report, options) {
	const label = options.request ? ` [${options.request.method}] ${options.request.url.href}` : "";
	const rendered = await renderErrorAnsi(report, { cwd: options.cwd }).catch(() => void 0);
	if (rendered) console.log(`[request error]${label}\n\n${rendered}`);
	else {
		const error = options.error instanceof Error ? options.error.stack || options.error.message : options.error ?? report.message;
		console.error(`[request error]${label}\n\n${stripControlCharacters(String(error))}`);
	}
}
/**
* Build the reporter a builder hands the renderer as `onDevError`. The report is built on the
* stack as raised, so this must run before anything rewrites it.
*/
function createDevErrorReporter(options) {
	return async function observeDevError(error, event, observe = {}) {
		const request = event && options.requestInfo(event);
		const report = observe.expected ? void 0 : await options.createReport(error, event).catch(() => void 0);
		options.mapStack?.(error);
		if (!report) return;
		if (observe.publish !== false) await publishErrorReport$1(report, isCompileFailure(report) ? void 0 : request).catch(() => {});
		if (observe.print !== false && !isForwardingReports()) await printErrorReport(report, {
			cwd: options.cwd,
			error,
			request
		});
		const requestId = requestIdOf(request);
		return {
			report,
			overlay: (html) => withErrorOverlay(html, report, {
				cwd: options.cwd,
				channel: options.channel(),
				requestId,
				startMinimized: true
			}),
			page: () => renderErrorPage(report, {
				cwd: options.cwd,
				channel: options.channel(),
				requestId
			})
		};
	};
}
/** Whether a report, or one of its causes, is a file that does not compile. */
function isCompileFailure(report) {
	return report.kind === "compile" || report.causes.some(isCompileFailure) || !!report.errors?.some(isCompileFailure);
}
/** A line of a code frame, as a compiler embeds one in a message. */
const FRAME_LINE_RE = /^[^\S\n]*(?:\d+[^\S\n]*[|:│]|[|│][^\S\n]*\^|\^)/m;
/**
* Drop causes that only repeat the report's own message, so the failure is read once. A
* wrapper is only dropped when all it adds is the code frame the report shows as a snippet.
*/
function withoutEchoingCauses(report) {
	const causes = report.causes.filter((cause) => !echoesMessage(cause.message, report.message)).map(withoutEchoingCauses);
	return causes.length === report.causes.length ? report : {
		...report,
		causes
	};
}
function echoesMessage(candidate, message) {
	if (candidate === message) return true;
	if (!candidate.startsWith(message)) return false;
	const remainder = candidate.slice(message.length);
	return remainder.trim() === "" || FRAME_LINE_RE.test(remainder);
}
/**
* Rewrite the module ids a transform failure names, and those of its causes, with
* `resolve`. A bundler names the module it was serving, which is not always a path.
*/
function resolveErrorPaths(error, resolve, seen = /* @__PURE__ */ new Set()) {
	if (typeof error !== "object" || error === null || seen.has(error)) return;
	seen.add(error);
	const candidate = error;
	if (typeof candidate.id === "string") candidate.id = resolve(candidate.id);
	if (candidate.loc && typeof candidate.loc.file === "string") candidate.loc.file = resolve(candidate.loc.file);
	resolveErrorPaths(candidate.cause, resolve, seen);
	if (Array.isArray(candidate.errors)) for (const nested of candidate.errors) resolveErrorPaths(nested, resolve, seen);
}
/** An error, including one from another realm that fails `instanceof Error`. */
function isErrorLike(value) {
	return typeof value === "object" && value !== null && typeof value.message === "string";
}
/** Flatten an error's `cause` chain into something the payload can carry. */
function serializeErrorCause(cause, depth = 0, seen = /* @__PURE__ */ new WeakSet()) {
	if (depth >= 10 || isErrorLike(cause) && seen.has(cause)) return;
	if (isErrorLike(cause)) {
		seen.add(cause);
		const nestedCause = serializeErrorCause(cause.cause, depth + 1, seen);
		return {
			name: typeof cause.name === "string" ? cause.name : "Error",
			message: cause.message,
			...typeof cause.stack === "string" && cause.stack && { stack: cause.stack },
			...nestedCause !== void 0 && { cause: nestedCause }
		};
	}
	if (cause === null || typeof cause === "string" || typeof cause === "number" || typeof cause === "boolean") return cause;
}

const NUXT_ERROR_CHANNEL = "/__nuxt_dev__/error";

// src/runtime/utils/error-channel.ts
const ERROR_CHANNEL_ENV = ERROR_CHANNEL_ENV$1;
const ERROR_CHANNEL_BROADCAST = ERROR_CHANNEL_BROADCAST$1;
/** Whether reports should be forwarded to the dev server that set {@link ERROR_CHANNEL_ENV}. */
function shouldForwardReports(env = process$1.env, mainThread = isMainThread) {
	return !!env[ERROR_CHANNEL_ENV] && !mainThread;
}
/** Base path pages should subscribe to. */
function getErrorChannelPath() {
	return process$1.env[ERROR_CHANNEL_ENV] || joinURL(useRuntimeConfig$1().app.baseURL, NUXT_ERROR_CHANNEL);
}
setErrorChannelForwarding(() => shouldForwardReports());
setErrorChannelAccess({
	root: reportFs.allow,
	allowedHosts
});
/** The live error channel, forwarding to the dev server in front when there is one. */
function useErrorChannel() {
	return useErrorChannel$1();
}
/** Publish a report as the current error, paired with the request it came from. */
function publishErrorReport(report, event) {
	return publishErrorReport$1(report, event && {
		method: event.method,
		url: getRequestURL(event),
		headers: event.headers
	});
}
/** Render the badge for the head of a page rendered for `event`. */
function renderDevBadge$1(event, nonce) {
	return renderDevBadge$2({
		cwd: rootDir,
		channel: getErrorChannelPath(),
		request: event,
		nonce
	});
}
/**
* Build a report for an error raised while rendering. Must run on the stack as it was
* raised, since frames are mapped through the SSR bundle's sourcemaps.
*/
async function createErrorReport(error, event) {
	resolveErrorPaths(error, resolveTransformPath);
	const ssrSourceMaps = useNitroApp().ssrSourceMaps;
	canRead ||= createFsAccessCheck(reportFs).catch(() => () => false);
	return createErrorReport$1(error, {
		cwd: rootDir,
		loaders: ssrSourceMaps ? [compiledPositionLoader(ssrSourceMaps)] : [],
		canRead: await canRead,
		context: { event }
	});
}
let canRead;
/**
* Resolve a bundler module id such as `/app.vue`, which reads as an absolute path but is
* relative to the environment root, to a file the developer can open.
*/
function resolveTransformPath(path) {
	const query = path.indexOf("?");
	const file = query === -1 ? path : path.slice(0, query);
	if (!file.startsWith("/") || existsSync(file)) return path;
	for (const root of [srcDir, rootDir]) {
		const resolved = join(root, file);
		if (existsSync(resolved)) return query === -1 ? resolved : resolved + path.slice(query);
	}
	return path;
}
/**
* Recover the generated position of frames the runner has already mapped. A frame mapped
* to its module but not to a line in it points at generated code, so counts as a vendor frame.
*/
function compiledPositionLoader(ssrSourceMaps) {
	return {
		name: "nuxt-compiled-position",
		map(frame) {
			if (!frame.file || frame.line === void 0 || frame.compiled) return;
			const compiled = ssrSourceMaps.getCompiledPosition?.(frame.file, frame.line, frame.column);
			if (compiled) return {
				...frame,
				compiled
			};
			return ssrSourceMaps.getCode(frame.file) !== void 0 && frame.line > lineCount(frame.file) ? {
				...frame,
				type: "vendor"
			} : void 0;
		},
		readCompiled: (file) => ssrSourceMaps.getCode(file)
	};
}
function lineCount(file) {
	try {
		return readFileSync(file, "utf8").split("\n").length;
	} catch {
		return Number.POSITIVE_INFINITY;
	}
}
/** Report an error raised while serving a request. */
const observeDevError = createDevErrorReporter({
	cwd: rootDir,
	channel: getErrorChannelPath,
	createReport: (error, event) => createErrorReport(error, event),
	requestInfo: (event) => ({
		method: event.method,
		url: getRequestURL(event),
		headers: event.headers
	})
});

// src/runtime/plugins/dev-errors.ts
/** Opens the error channel before anything requests a page. */
var dev_errors_default = (_nitroApp) => {
	useErrorChannel().catch(() => {});
	streamLogsToChannel();
};
/** Mirror what the server logs onto the error channel. */
function streamLogsToChannel() {
	let publishing = false;
	consola$1.addReporter({ log(logObject) {
		if (publishing) return;
		publishing = true;
		try {
			publishDevLog(toLogEntry(logObject)).catch(() => {});
		} finally {
			publishing = false;
		}
	} });
}
function toLogEntry(logObject) {
	const args = logObject.args ?? [];
	const message = formatWithOptions({
		colors: false,
		depth: 2
	}, ...args);
	return {
		level: toLogLevel(logObject),
		text: logObject.tag ? `[${logObject.tag}] ${message}` : message,
		timestamp: logObject.date ? new Date(logObject.date).getTime() : void 0
	};
}
const LOG_LEVELS = {
	trace: "trace",
	debug: "debug",
	verbose: "debug",
	info: "info",
	log: "log",
	warn: "warn",
	error: "error",
	fail: "error",
	fatal: "fatal"
};
/** Fallback for consola types whose names say nothing about severity. */
const LOG_LEVELS_BY_SEVERITY = [
	"error",
	"warn",
	"log",
	"info",
	"debug",
	"trace"
];
function toLogLevel(logObject) {
	if (LOG_LEVELS[logObject.type]) return LOG_LEVELS[logObject.type];
	const severity = Math.round(logObject.level);
	return LOG_LEVELS_BY_SEVERITY[Math.max(0, Math.min(severity, LOG_LEVELS_BY_SEVERITY.length - 1))] ?? "log";
}

const plugins$1 = [
  route_rules_default,
_CkBwcOy66asHdMlKNGBHrFYi9sGynz5l7rbVICR3Mg,
dev_server_logs_default,
_HxXq6YXHE2DuyPGiRO5BqefHX60djUIwIixJQcjjhU,
_NAj5FMRZncTUNwnADWi0nZB5Dr4KNxp9ACohGcyM8,
_Sbk8XzfypkAhZWJcgJrCbXpZ0p8pHjNChXbWHe_GHE,
_ccflOnxour1C0lOoaNJsHRRkIUYsBjCEQPugfXqbIBY,
_qRqXM8tPhrZqRemuvghxJCA_4HhzdiSFBlN7Lq4B_n8,
dev_errors_default,
_Z4Vm0BJMJeyU_KFYzGBgSOBoZ4JOQn4jYmko_KtDwU,
_LB91z6Ht2T49ncvhFWMKIA26eT4mdBc7tIFl06yLKKs
];

const assets = {};

function readAsset (id) {
  const serverDir = dirname$1(fileURLToPath(globalThis._importMeta_.url));
  // Public dirs might be pruned after the build (uploaded to a CDN, sourcemaps
  // stripped), so a manifest entry with no file behind it reads as absent, not broken.
  return promises.readFile(resolve$2(serverDir, assets[id].path)).catch((error) => {
    if (error?.code !== 'ENOENT') { throw error }
  })
}

const publicAssetBases = {"/_nuxt/builds/meta/":{"maxAge":31536000},"/_nuxt/builds/":{"maxAge":1}};

function isPublicAssetURL(id = '') {
  if (assets[id]) {
    return true
  }
  for (const base in publicAssetBases) {
    if (id.startsWith(base)) { return true }
  }
  return false
}

function getAsset (id) {
  return assets[id]
}

const METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
const EncodingMap = { gzip: ".gz", br: ".br" };
const _oqEya_ = eventHandler((event) => {
  if (event.method && !METHODS.has(event.method)) {
    return;
  }
  let id = decodePath(
    withLeadingSlash(withoutTrailingSlash(parseURL(event.path).pathname))
  );
  let asset;
  const encodingHeader = String(
    getRequestHeader$1(event, "accept-encoding") || ""
  );
  const encodings = [
    ...encodingHeader.split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(),
    ""
  ];
  for (const encoding of encodings) {
    for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
      const _asset = getAsset(_id);
      if (_asset) {
        asset = _asset;
        id = _id;
        break;
      }
    }
  }
  if (!asset) {
    if (isPublicAssetURL(id)) {
      removeResponseHeader(event, "Cache-Control");
      throw createError$1({ statusCode: 404 });
    }
    return;
  }
  if (asset.encoding !== void 0) {
    appendResponseHeader(event, "Vary", "Accept-Encoding");
  }
  const ifNotMatch = getRequestHeader$1(event, "if-none-match") === asset.etag;
  if (ifNotMatch) {
    setResponseStatus(event, 304, "Not Modified");
    return "";
  }
  const ifModifiedSinceH = getRequestHeader$1(event, "if-modified-since");
  const mtimeDate = new Date(asset.mtime);
  if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
    setResponseStatus(event, 304, "Not Modified");
    return "";
  }
  if (asset.type && !getResponseHeader(event, "Content-Type")) {
    setResponseHeader(event, "Content-Type", asset.type);
  }
  if (asset.etag && !getResponseHeader(event, "ETag")) {
    setResponseHeader(event, "ETag", asset.etag);
  }
  if (asset.mtime && !getResponseHeader(event, "Last-Modified")) {
    setResponseHeader(event, "Last-Modified", mtimeDate.toUTCString());
  }
  if (asset.encoding && !getResponseHeader(event, "Content-Encoding")) {
    setResponseHeader(event, "Content-Encoding", asset.encoding);
  }
  if (asset.size > 0 && !getResponseHeader(event, "Content-Length")) {
    setResponseHeader(event, "Content-Length", asset.size);
  }
  const data = readAsset(id);
  return typeof data?.then === "function" ? data.then(
    (resolved) => assertAssetData(event, resolved)
  ) : assertAssetData(event, data);
});
function assertAssetData(event, data) {
  if (data === null || data === void 0) {
    removeResponseHeader(event, "Cache-Control");
    throw createError$1({ statusCode: 404 });
  }
  return data;
}

/**
* Whether the request previews production with `?mockProductionEnv` (or `=true`). Only works in debug or dev mode.
*/
function isMockProductionEnv(e) {
	const { debug } = useRuntimeConfigNuxtRobots();
	const value = getQuery(e).mockProductionEnv;
	return String(value) === "true" || value === "";
}
/**
* The site decision when it doesn't come from Site Config: `false` when the wildcard groups block every path,
* `true` for a production preview. Otherwise `undefined`, and Site Config decides.
*/
function getSiteIndexableOverride(e) {
	const { groups } = useRuntimeConfigNuxtRobots();
	// the combined wildcard groups block the root, so `Disallow: /` + `Allow: /$` stays indexable
	if (wildcardBlocksAllPaths(groups)) return false;
	if (isMockProductionEnv(e)) return true;
}
function getSiteRobotConfig(e) {
	// move towards deprecating indexable
	const hints = [];
	const { groups, debug } = useRuntimeConfigNuxtRobots();
	let indexable = getSiteIndexable(e);
	// allow previewing with ?mockProductionEnv
	const queryIndexableEnabled = isMockProductionEnv(e);
	{
		const indexableSource = getSiteConfig(e, { debug: true })._context?.indexable;
		if (queryIndexableEnabled) {
			indexable = true;
			hints.push("You are mocking a production enviroment with ?mockProductionEnv query.");
		} else if (!indexable && indexableSource === "nuxt-robots:config") {
			hints.push("You are blocking indexing with your Nuxt Robots config.");
		} else if (!queryIndexableEnabled && !indexableSource) {
			hints.push(`Indexing is blocked in development. You can mock a production environment with ?mockProductionEnv query.`);
		} else if (!indexable && !queryIndexableEnabled) {
			hints.push(indexableSource ? `Indexing is blocked by site config set by ${indexableSource}.` : "Indexing is blocked by site config.");
		} else if (indexable && !queryIndexableEnabled) {
			hints.push(indexableSource ? `Indexing is enabled from ${indexableSource}.` : "Indexing is enabled.");
		}
	}
	// the combined wildcard groups block the root and every other path
	if (wildcardBlocksAllPaths(groups)) {
		indexable = false;
		hints.push("You are blocking all user agents with a wildcard `Disallow /`.");
	} else if (groups.some((g) => !g.userAgent.includes("*") && g.disallow.includes("/"))) {
		hints.push("You are blocking specific user agents with `Disallow /`.");
	}
	return {
		indexable,
		hints
	};
}

const _Kejy2C = defineEventHandler(async (e) => {
	const nitroApp = useNitroApp();
	const { indexable, hints } = getSiteRobotConfig(e);
	const { credits, cacheControl, robotsDisabledValue } = useRuntimeConfigNuxtRobots();
	// move towards deprecating indexable
	let robotsTxtCtx = {
		sitemaps: [],
		groups: [{
			allow: [],
			comment: [],
			userAgent: ["*"],
			disallow: ["/"]
		}]
	};
	if (indexable) {
		robotsTxtCtx = await resolveRobotsTxtContext(e);
		// normalise
		robotsTxtCtx.sitemaps = [...new Set(asArray(robotsTxtCtx.sitemaps).map((s) => !s.startsWith("http") ? withSiteUrl(e, s, {
			withBase: true}) : s))];
	}
	let robotsTxt = generateRobotsTxt(robotsTxtCtx);
	if (hints.length) {
		// append
		robotsTxt += `\n# DEVELOPMENT HINTS:\n# - ${hints.join("\n# - ")}\n`;
	}
	if (credits) {
		// A catch-all noindex route rule disables indexing, and robots.txt still allows crawling.
		// More specific allow rules win the route rule merge, so the site stays indexable.
		const routeRules = useRuntimeConfig().nitro?.routeRules || {};
		const catchAllRule = normaliseRobotsRouteRule(routeRules["/**"]);
		const hasAllowRule = Object.values(routeRules).some((rules) => normaliseRobotsRouteRule(rules)?.allow === true);
		const siteIndexable = indexable && !wildcardBlocksAllPaths(robotsTxtCtx.groups) && !(catchAllRule?.allow === false && isNoIndexRule(catchAllRule.rule || robotsDisabledValue) && !hasAllowRule);
		robotsTxt = [
			`# START nuxt-robots (${siteIndexable ? "indexable" : "indexing disabled"})`,
			robotsTxt,
			"# END nuxt-robots"
		].filter(Boolean).join("\n");
	}
	e.res.headers.set("Content-Type", "text/plain; charset=utf-8");
	e.res.headers.set("Cache-Control", "no-store" );
	const hookCtx = {
		robotsTxt,
		e
	};
	await nitroApp.hooks.callHook("robots:robots-txt", hookCtx);
	return hookCtx.robotsTxt;
});

const withoutLocalePrefix = path => path;

const pageMetaMatchers = [];

function getPathRobotConfig(e, options) {
	const runtimeConfig = useRuntimeConfig();
	// has already been resolved
	const { robotsDisabledValue, robotsEnabledValue } = useRuntimeConfigNuxtRobots();
	if (!options?.skipSiteIndexable) {
		if (!getSiteRobotConfig(e).indexable) {
			return {
				rule: robotsDisabledValue,
				indexable: false,
				debug: { source: "Site Config" }
			};
		}
	}
	const path = options?.path || `${e.url.pathname}${e.url.search}`;
	let userAgent = options?.userAgent;
	if (!userAgent) {
		userAgent = getRequestHeader(e, "User-Agent");
	}
	const nitroApp = useNitroApp();
	// 1. robots txt no indexing
	// When skipSiteIndexable is set, skip the blanket disallow: / rule, a site-level indexability
	// signal. This allows sitemaps to still generate URLs in non-indexable environments (e.g. staging)
	// while still respecting specific path disallow rules like /admin.
	const robotsTxtRule = matchRobotsTxtRule(nitroApp._robots.ctx.groups, path, userAgent, { skipRootDisallow: options?.skipSiteIndexable });
	if (robotsTxtRule && !robotsTxtRule.allow) {
		return {
			indexable: false,
			rule: robotsDisabledValue,
			debug: {
				source: "/robots.txt",
				line: robotsTxtRule.line
			}
		};
	}
	// 2. nitro route rules
	const baseURL = runtimeConfig.app.baseURL;
	const matchRules = (pathOrUrl) => matchRouteRules(withoutBase(withoutTrailingSlash((pathOrUrl.startsWith("/") ? pathOrUrl : parseURL(pathOrUrl, baseURL).pathname).split("?")[0]), baseURL));
	let robotRouteRules = matchRules(path);
	let routeRulesPath = path;
	// if we're using i18n we need to strip leading prefixes so the rule will match
	// note this is for < v10 i18n behavior as it now handles route rules itself
	// TODO we may consider checking the version explicitly rather than the presence of the rules
	if (typeof robotRouteRules.robots === "undefined") {
		const basePath = withoutLocalePrefix(routeRulesPath, runtimeConfig.public);
		if (basePath !== routeRulesPath) {
			routeRulesPath = basePath;
			robotRouteRules = matchRules(routeRulesPath);
		}
	}
	const routeRules = normaliseRobotsRouteRule(robotRouteRules);
	if (routeRules && (typeof routeRules.allow !== "undefined" || typeof routeRules.rule !== "undefined")) {
		return {
			indexable: routeRules.allow ?? false,
			rule: routeRules.rule || (routeRules.allow ? robotsEnabledValue : robotsDisabledValue),
			debug: { source: "Route Rules" }
		};
	}
	// 3. page meta robots
	const pagePath = withoutBase(parseURL(path).pathname || "/", runtimeConfig.app.baseURL);
	const pageMetaRule = pageMetaMatchers.find((page) => page.re.test(pagePath))?.robots;
	if (typeof pageMetaRule !== "undefined") {
		const normalised = normaliseRobotsRouteRule({ robots: pageMetaRule });
		if (normalised && (typeof normalised.allow !== "undefined" || typeof normalised.rule !== "undefined")) {
			return {
				indexable: normalised.allow ?? false,
				rule: normalised.rule || (normalised.allow ? robotsEnabledValue : robotsDisabledValue),
				debug: { source: "Page Meta" }
			};
		}
	}
	return {
		indexable: true,
		rule: robotsEnabledValue
	};
}

const _gWG50y = defineEventHandler(async (e) => {
	if (e.url.pathname === "/robots.txt" || e.url.pathname.startsWith("/__") || e.url.pathname.startsWith("/api") || e.url.pathname.startsWith("/_nuxt")) {
		// Search engines can index JSON. A non-indexable site sends noindex on these paths too.
		const { header, robotsDisabledValue } = useRuntimeConfigNuxtRobots();
		// a page under one of these prefixes (e.g. /apiary) can still call useRobotsRule()
		e.context.robotsSiteIndexableOverride = getSiteIndexableOverride(e);
		if (header && !getSiteRobotConfig(e).indexable) e.res.headers.set("X-Robots-Tag", robotsDisabledValue);
		return;
	}
	const nuxtRobotsConfig = useRuntimeConfigNuxtRobots();
	if (nuxtRobotsConfig) {
		const { header } = nuxtRobotsConfig;
		// a preview or a wildcard `Disallow: /`, which useRobotsRule() can't see in Site Config
		const siteIndexableOverride = getSiteIndexableOverride(e);
		// a preview skips the Site Config check, but never a wildcard `Disallow: /`
		const robotConfig = getPathRobotConfig(e, { skipSiteIndexable: siteIndexableOverride === true });
		if (header) {
			e.res.headers.set("X-Robots-Tag", robotConfig.rule);
		}
		e.context.robots = robotConfig;
		e.context.robotsSiteIndexableOverride = siteIndexableOverride;
		// also compute production config for devtools
		{
			const productionRobotConfig = getPathRobotConfig(e, { skipSiteIndexable: true });
			e.res.headers.set("X-Robots-Production", productionRobotConfig.rule);
			e.context.robotsProduction = productionRobotConfig;
		}
	}
});

const _pRc4H3 = defineEventHandler(async (e) => {
	const runtimeConfig = useRuntimeConfigNuxtRobots();
	const { indexable, hints } = getSiteRobotConfig(e);
	const siteConfig = getSiteConfig(e);
	const response = await serverFetch(e, withQuery("/robots.txt", getQuery(e)));
	if (!response.ok) throw createError({
		status: response.status,
		statusText: response.statusText
	});
	const robotsTxt = await response.text();
	const parsed = validateRobots(parseRobotsTxt(robotsTxt));
	return {
		robotsTxt,
		indexable,
		hints,
		runtimeConfig,
		siteConfig: {
			url: siteConfig.url,
			env: siteConfig.env,
			indexable: siteConfig.indexable
		},
		validation: {
			errors: parsed.errors,
			warnings: parsed.warnings,
			groups: parsed.groups.length,
			sitemaps: parsed.sitemaps
		}
	};
});

function extractRobotsMetaFromHtml(html) {
	// find the robots meta tag regardless of attribute order
	const metaTag = html.match(/<meta\s[^>]*\bname=["']robots["'][^>]*>/i)?.[0];
	if (!metaTag) return null;
	const content = metaTag.match(/(?:^|\s)content=["']([^"']+)["']/i)?.[1] || null;
	const productionContent = metaTag.match(/(?:^|\s)data-production-content=["']([^"']+)["']/i)?.[1] || null;
	const hint = metaTag.match(/(?:^|\s)data-hint=["']([^"']+)["']/i)?.[1] || null;
	return {
		content,
		productionContent,
		hint
	};
}

const _3AasT6 = defineEventHandler(async (e) => {
	const query = getQuery(e);
	const path = query.path;
	const isMockProduction = Boolean(query.mockProductionEnv);
	delete query.path;
	let robotsHeader = null;
	let robotsContent = null;
	let robotsHint = null;
	// try to fetch the page to get actual rendered meta tag
	const requestPath = withQuery(path, query);
	const res = await serverFetch(e, requestPath).catch(() => {
		// The computed route config below is the intended fallback when rendering fails.
		return null;
	});
	if (res) {
		const html = await res.text();
		robotsHeader = res.headers.get("x-robots-tag") || null;
		const meta = extractRobotsMetaFromHtml(html);
		if (meta) {
			// if mocking production, prefer the production specific values
			if (isMockProduction) {
				const productionHeader = res.headers.get("x-robots-production");
				if (productionHeader) {
					robotsHeader = productionHeader;
				}
				if (meta.productionContent) {
					robotsContent = meta.productionContent;
					robotsHint = meta.hint;
				}
			}
			// use regular content value if not mocking production or no production values found
			if (!robotsContent && meta.content) {
				robotsContent = meta.content;
				robotsHint = meta.hint;
			}
		}
	}
	// fallback to computed config if fetch failed or no meta tag found
	if (!robotsContent) {
		const robotConfig = getPathRobotConfig(e, {
			path,
			skipSiteIndexable: isMockProduction
		});
		robotsContent = robotConfig.rule;
		robotsHint = robotConfig.debug?.source || null;
		if (!robotsHeader) {
			robotsHeader = robotConfig.rule;
		}
	}
	const [source, line] = robotsHint ? robotsHint.split(",") : [null, null];
	return {
		rule: robotsContent,
		indexable: !(robotsContent?.includes("noindex") || robotsHeader?.includes("noindex")),
		crawlable: !(source === "/robots.txt"),
		path,
		debug: {
			source,
			line
		},
		robotsHeader,
		robotsContent
	};
});

function errorResponse(url, error) {
	return {
		url,
		robotsTxt: "",
		indexable: false,
		hints: [],
		validation: {
			errors: [],
			warnings: [],
			groups: 0,
			sitemaps: []
		},
		hasRemoteDebug: false,
		error
	};
}
const _5jgL9Y = defineEventHandler(async (e) => {
	const { url, mode } = getQuery(e);
	if (!url || typeof url !== "string") return errorResponse("", "Missing url query parameter");
	const baseUrl = url.replace(/\/$/, "");
	// Try fetching the full debug endpoint from production (requires debug: true)
	if (mode === "debug") {
		const debugUrl = `${baseUrl}/__robots__/debug.json`;
		const response = await fetch(debugUrl, {
			headers: { Accept: "application/json" },
			signal: AbortSignal.timeout(1e4)
		}).catch(() => {
			// Production sites may disable the debug route; robots.txt remains the fallback.
			return null;
		});
		if (response?.ok) {
			const json = await response.json().catch(() => {
				// Invalid debug payloads fall through to the public robots.txt endpoint.
				return null;
			});
			if (json?.robotsTxt) {
				return {
					...json,
					url: baseUrl,
					hasRemoteDebug: true
				};
			}
		}
	}
	// Fetch and validate the production robots.txt directly (always public)
	const robotsUrl = `${baseUrl}/robots.txt`;
	const response = await fetch(robotsUrl, {
		headers: { Accept: "text/plain" },
		signal: AbortSignal.timeout(15e3)
	}).catch((err) => err);
	if (response instanceof Error) return errorResponse(baseUrl, `Failed to fetch robots.txt: ${response.message}`);
	if (!response.ok) return errorResponse(baseUrl, `HTTP ${response.status}: ${response.statusText}`);
	const robotsTxt = await response.text();
	const parsed = validateRobots(parseRobotsTxt(robotsTxt));
	// Wildcard groups combine into one rule set (RFC 9309). The site counts as blocked when
	// a rule covering every path (`/`, `/*`) wins for the root, not for root-only rules like `/$`.
	const wildcardRules = parsed.groups.filter((group) => group.userAgent.includes("*")).flatMap((group) => normalizeGroup(group)._rules || []);
	const rootRule = matchPathToRule("/", wildcardRules);
	const blockingRule = rootRule && !rootRule.allow && rootRule.pattern.replace(/\*+$/, "") === "/" ? rootRule.pattern : undefined;
	return {
		url: baseUrl,
		robotsTxt,
		indexable: !blockingRule,
		hints: blockingRule ? [`robots.txt blocks all crawlers with Disallow: ${blockingRule}`] : [],
		validation: {
			errors: parsed.errors,
			warnings: parsed.warnings,
			groups: parsed.groups.length,
			sitemaps: parsed.sitemaps
		},
		hasRemoteDebug: false
	};
});

// src/i18n-runtime.ts
function isUnlocalizedLocalePage(page) {
	return page._tag === "unlocalized" && typeof page.path === "string";
}
function matchesUnlocalizedLocalePage(page, path) {
	if (matchPagePattern(page.path, path)) return true;
	if (!page.subtree) return false;
	return !!matchPagePattern(`${page.path === "/" ? "" : page.path.replace(/\/$/, "")}/[...__nuxtSeoSubtree]`, path);
}
function normalizeHost(value) {
	const input = value.trim();
	return parseURL(input.startsWith("//") ? `https:${input}` : input.includes("://") ? input : `https://${input}`).host?.toLowerCase() || "";
}
function localeDomains(locale) {
	return [...locale.domains || [], ...locale.domain ? [locale.domain] : []];
}
/** Resolve the host default and available locales. Unknown hosts keep the configured fallback. */
function resolveI18nDomain(host, i18n) {
	const normalizedHost = host ? normalizeHost(host) : "";
	const domains = i18n.locales.map((locale) => ({
		locale,
		hosts: localeDomains(locale).map(normalizeHost),
		defaults: locale.defaultForDomains?.map(normalizeHost) || []
	}));
	const matches = normalizedHost ? domains.filter((entry) => entry.hosts.includes(normalizedHost) || entry.defaults.includes(normalizedHost)) : [];
	if (!matches.length) return {
		_tag: "unknown",
		defaultLocale: i18n.defaultLocale,
		locales: i18n.locales
	};
	return {
		_tag: "known",
		defaultLocale: (matches.find((entry) => entry.defaults.includes(normalizedHost))?.locale || (matches.length === 1 ? matches[0].locale : void 0))?.code || i18n.defaultLocale,
		locales: domains.filter((entry) => !entry.hosts.length || entry.hosts.includes(normalizedHost)).map((entry) => entry.locale)
	};
}
function firstLocaleDomain(locale) {
	return locale?.defaultForDomains?.[0] || locale?.domain || locale?.domains?.[0];
}
/**
* Resolve the canonical domain for a locale. Domainless locales are served on
* every domain, so their stable canonical is the default locale's domain.
*/
function resolveCanonicalLocaleDomain(locale, defaultLocale) {
	return firstLocaleDomain(locale) || firstLocaleDomain(defaultLocale);
}
function splitRouteSuffix(route) {
	const suffixIndex = route.search(/[?#]/);
	const rawPathname = suffixIndex === -1 ? route : route.slice(0, suffixIndex);
	return {
		pathname: rawPathname ? rawPathname.startsWith("/") ? rawPathname : `/${rawPathname}` : "/",
		suffix: suffixIndex === -1 ? "" : route.slice(suffixIndex)
	};
}
/**
* Resolve which locale a route belongs to and the locale-stripped base path.
*/
function resolveLocaleFromRoute(route, i18n, context = {}) {
	const { pathname, suffix } = splitRouteSuffix(route);
	if (i18n.strategy !== "no_prefix") {
		const segments = pathname.split("/").filter(Boolean);
		const first = segments[0];
		const matched = first ? i18n.locales.find((l) => l.code === first) : void 0;
		if (matched) {
			const rest = segments.slice(1).join("/");
			const trailingSlash = rest && pathname.endsWith("/") ? "/" : "";
			return {
				locale: matched.code,
				basePath: `${rest ? `/${rest}${trailingSlash}` : "/"}${suffix}`
			};
		}
	}
	const contextLocale = context.locale ? i18n.locales.find((locale) => locale.code === context.locale) : void 0;
	const domain = resolveI18nDomain(context.host, i18n);
	const hostLocales = domain._tag === "known" ? domain.locales.filter((locale) => [...localeDomains(locale), ...locale.defaultForDomains || []].some((host) => normalizeHost(host) === normalizeHost(context.host))) : [];
	const hostLocale = hostLocales.find((locale) => locale.code === domain.defaultLocale) || hostLocales[0];
	return {
		locale: contextLocale?.code || hostLocale?.code || domain.defaultLocale,
		basePath: `${pathname}${suffix}`
	};
}
/**
* Build the URL path for a base path under a given locale, honoring the i18n strategy.
*/
function localePath(basePath, locale, i18n, context = {}) {
	const { pathname, suffix } = splitRouteSuffix(basePath);
	if (i18n.strategy === "no_prefix") return `${pathname}${suffix}`;
	const domain = resolveI18nDomain(context.host, i18n);
	const isDefault = locale === domain.defaultLocale;
	const isDomainDefault = i18n.differentDomains || domain._tag === "known" && isDefault;
	if (i18n.strategy === "prefix_except_default" && (isDefault || i18n.differentDomains)) return `${pathname}${suffix}`;
	if (i18n.strategy === "prefix_and_default" && isDomainDefault) return `${pathname}${suffix}`;
	if (pathname === "/") return `/${locale}${suffix}`;
	return `/${locale}${pathname}${suffix}`;
}
function toSegments(path) {
	return path.split("/").filter(Boolean);
}
const PAGE_PARAM_PATTERN = /\[\[(\.\.\.)?([^[\]]+)\]\]|\[(\.\.\.)?([^[\]]+)\]|:(\w+)(?:\((\.\*)?\))?([?*+]?)/g;
function parsePageSegment(segment) {
	const tokens = [];
	let offset = 0;
	for (const match of segment.matchAll(PAGE_PARAM_PATTERN)) {
		const index = match.index;
		if (index > offset) tokens.push({
			_tag: "static",
			value: segment.slice(offset, index)
		});
		if (match[2]) tokens.push({
			_tag: "param",
			param: {
				name: match[2],
				catchAll: !!match[1],
				optional: true
			}
		});
		else if (match[4]) tokens.push({
			_tag: "param",
			param: {
				name: match[4],
				catchAll: !!match[3],
				optional: !!match[3]
			}
		});
		else {
			const modifier = match[7];
			const routePattern = match[6];
			tokens.push({
				_tag: "param",
				param: {
					name: match[5],
					catchAll: !!routePattern?.includes(".*") || modifier === "*" || modifier === "+",
					optional: modifier === "?" || modifier === "*"
				}
			});
		}
		offset = index + match[0].length;
	}
	if (offset < segment.length) tokens.push({
		_tag: "static",
		value: segment.slice(offset)
	});
	return tokens.length ? tokens : [{
		_tag: "static",
		value: segment
	}];
}
function wholeSegmentParam(tokens) {
	return tokens.length === 1 && tokens[0]?._tag === "param" ? tokens[0].param : null;
}
/**
* Specificity of each segment, most specific first: static beats a param, a
* param beats a catch-all. Mirrors how the router itself ranks routes, so the
* order entries happen to be declared in doesn't decide which page a path
* belongs to.
*/
function segmentRanks(pattern) {
	return toSegments(pattern).map((segment) => {
		const tokens = parsePageSegment(segment);
		const params = tokens.filter((token) => token._tag === "param");
		if (!params.length) return 6;
		if (tokens.some((token) => token._tag === "static")) return params.some((token) => token.param.optional) ? 3 : 4;
		const param = params[0].param;
		if (param.catchAll) return param.optional ? -1 : 0;
		return param.optional ? 1 : 2;
	});
}
/** Negative when `a` is more specific than `b`, for use as a sort comparator. */
function compareSpecificity(a, b) {
	const length = Math.min(a.length, b.length);
	for (let i = 0; i < length; i++) {
		const diff = b[i] - a[i];
		if (diff !== 0) return diff;
	}
	return a.length - b.length;
}
function matchSegmentTokens(tokens, path) {
	const failedStates = /* @__PURE__ */ new Set();
	function visit(index, offset, params) {
		const state = index * (path.length + 1) + offset;
		if (failedStates.has(state)) return null;
		if (index === tokens.length) {
			if (offset === path.length) return params;
			failedStates.add(state);
			return null;
		}
		const token = tokens[index];
		if (token._tag === "static") {
			const matched = path.startsWith(token.value, offset) ? visit(index + 1, offset + token.value.length, params) : null;
			if (!matched) failedStates.add(state);
			return matched;
		}
		const minimumEnd = token.param.optional ? offset : offset + 1;
		for (let end = minimumEnd; end <= path.length; end++) {
			const value = path.slice(offset, end);
			const nextParams = value ? {
				...params,
				[token.param.name]: value
			} : params;
			const matched = visit(index + 1, end, nextParams);
			if (matched) return matched;
		}
		failedStates.add(state);
		return null;
	}
	return visit(0, 0, {});
}
/**
* Match a route pattern from the pages map against a concrete path, capturing
* dynamic segments. Returns null when the path belongs to a different route.
*/
function matchPagePattern(pattern, path) {
	const patternSegments = toSegments(pattern);
	const pathSegments = toSegments(path);
	const failedStates = /* @__PURE__ */ new Set();
	function visit(patternIndex, pathIndex, params) {
		const state = patternIndex * (pathSegments.length + 1) + pathIndex;
		if (failedStates.has(state)) return null;
		if (patternIndex === patternSegments.length) {
			if (pathIndex === pathSegments.length) return params;
			failedStates.add(state);
			return null;
		}
		const tokens = parsePageSegment(patternSegments[patternIndex]);
		const param = wholeSegmentParam(tokens);
		if (param?.catchAll) {
			const minimumEnd = param.optional ? pathIndex : pathIndex + 1;
			for (let end = pathSegments.length; end >= minimumEnd; end--) {
				const value = pathSegments.slice(pathIndex, end).join("/");
				const nextParams = value ? {
					...params,
					[param.name]: value
				} : params;
				const matched = visit(patternIndex + 1, end, nextParams);
				if (matched) return matched;
			}
			failedStates.add(state);
			return null;
		}
		const segment = pathSegments[pathIndex];
		if (segment !== void 0) {
			const segmentParams = matchSegmentTokens(tokens, segment);
			if (segmentParams) {
				const matched = visit(patternIndex + 1, pathIndex + 1, {
					...params,
					...segmentParams
				});
				if (matched) return matched;
			}
		}
		const matched = param?.optional ? visit(patternIndex + 1, pathIndex, params) : null;
		if (!matched) failedStates.add(state);
		return matched;
	}
	return visit(0, 0, {});
}
/** Render a pattern with captured params. Null when a param has no value. */
function fillPagePattern(pattern, params) {
	const filled = [];
	for (const segment of toSegments(pattern)) {
		const tokens = parsePageSegment(segment);
		let value = "";
		for (const token of tokens) {
			if (token._tag === "static") {
				value += token.value;
				continue;
			}
			const paramValue = params[token.param.name];
			if (paramValue === void 0) {
				if (token.param.optional) continue;
				return null;
			}
			value += paramValue;
		}
		if (value) filled.push(value);
	}
	if (!filled.length) return "/";
	return `/${filled.join("/")}${pattern.endsWith("/") ? "/" : ""}`;
}
/**
* Build the known alternates for one matched entry. Unknown paths are omitted
* instead of fabricating URLs from another locale's translated slug.
*/
function alternatesForEntry(localePaths, params, i18n, context) {
	const untranslated = localePaths[i18n.defaultLocale];
	const alternates = [];
	const defaultLocale = i18n.locales.find((locale) => locale.code === i18n.defaultLocale);
	const locales = context.domainMode === "request" ? resolveI18nDomain(context.host, i18n).locales : i18n.locales;
	for (const l of locales) {
		const pattern = localePaths[l.code] ?? untranslated;
		if (localePaths[l.code] === false) continue;
		if (typeof pattern !== "string") continue;
		const path = fillPagePattern(pattern, params);
		if (path === null) continue;
		const domain = context.domainMode === "request" ? void 0 : resolveCanonicalLocaleDomain(l, defaultLocale);
		alternates.push({
			code: l.code,
			hreflang: l.hreflang || l.code,
			path: localePath(path, l.code, i18n, { host: domain || context.host }),
			...domain ? { domain } : {}
		});
	}
	return alternates;
}
/**
* Resolve alternates from the translated route table.
*
* Returns null when the pages map can't answer for this route, in which case
* the caller falls back to locale-prefix arithmetic.
*/
function alternatesFromPages(basePath, routePath, locale, i18n, context) {
	const pages = i18n.pages;
	const hasDomainLocales = i18n.differentDomains || i18n.multiDomainLocales;
	const hasContextLocale = !!context.locale && i18n.locales.some((locale) => locale.code === context.locale);
	if (!pages) return null;
	const allowLocalized = i18n.strategy !== "no_prefix" || hasDomainLocales || hasContextLocale;
	const matches = [];
	for (const page of Object.values(pages)) {
		if (!page) continue;
		if (isUnlocalizedLocalePage(page)) {
			if (matchesUnlocalizedLocalePage(page, routePath)) matches.push({
				_tag: "unlocalized",
				ranks: segmentRanks(page.path)
			});
			continue;
		}
		if (!allowLocalized) continue;
		const pattern = page[locale];
		if (!pattern) continue;
		const params = matchPagePattern(pattern, basePath);
		if (params) matches.push({
			_tag: "localized",
			ranks: segmentRanks(pattern),
			localePaths: page,
			params
		});
	}
	matches.sort((a, b) => compareSpecificity(a.ranks, b.ranks));
	for (const match of matches) {
		if (match._tag === "unlocalized") {
			const defaultCode = context.domainMode === "request" ? resolveI18nDomain(context.host, i18n).defaultLocale : i18n.defaultLocale;
			const defaultLocale = i18n.locales.find((locale) => locale.code === defaultCode);
			if (defaultLocale) {
				const domain = context.domainMode === "request" ? void 0 : resolveCanonicalLocaleDomain(defaultLocale);
				return [{
					code: defaultLocale.code,
					hreflang: defaultLocale.hreflang || defaultLocale.code,
					path: routePath,
					...domain ? { domain } : {}
				}];
			}
			continue;
		}
		return alternatesForEntry(match.localePaths, match.params, i18n, context);
	}
	return null;
}
/**
* Compute hreflang alternates for a given route.
* Returns the route itself plus all sibling locale variants.
*
* Translated slugs (i18n `pages`) can't be derived by adding or removing a
* locale prefix — `/about` and `/fr/a-propos` are the same page — so the route
* table is consulted first and prefix arithmetic is the fallback.
*/
function resolveLocaleAlternates(route, i18n, context = {}) {
	const { locale, basePath } = resolveLocaleFromRoute(route, i18n, context);
	const { pathname, suffix } = splitRouteSuffix(basePath);
	const { pathname: routePathname } = splitRouteSuffix(route);
	const translated = alternatesFromPages(pathname, routePathname, locale, i18n, context);
	if (translated) return {
		_tag: "pages",
		alternates: translated.map((alternate) => ({
			...alternate,
			path: `${alternate.path}${suffix}`
		}))
	};
	const defaultLocale = i18n.locales.find((locale) => locale.code === i18n.defaultLocale);
	return {
		_tag: "strategy",
		alternates: (context.domainMode === "request" ? resolveI18nDomain(context.host, i18n).locales : i18n.locales).map((l) => {
			const domain = context.domainMode === "request" ? void 0 : resolveCanonicalLocaleDomain(l, defaultLocale);
			return {
				code: l.code,
				hreflang: l.hreflang || l.code,
				path: localePath(basePath, l.code, i18n, { host: domain || context.host }),
				...domain ? { domain } : {}
			};
		})
	};
}
function computeLocaleAlternates(route, i18n, context = {}) {
	return resolveLocaleAlternates(route, i18n, context).alternates;
}

const logger = createModuleLogger("@nuxt/sitemap");
const XML_ENTITIES = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&apos;"
};
const XML_SPECIAL_CHARS_RE = /[&<>"']/g;
const HAS_XML_SPECIAL_CHARS_RE = /[&<>"']/;
function xmlEscape(value) {
	const input = String(value);
	return HAS_XML_SPECIAL_CHARS_RE.test(input) ? input.replace(XML_SPECIAL_CHARS_RE, (char) => XML_ENTITIES[char]) : input;
}
const merger = createDefu((obj, key, value) => {
	// merge arrays using a set
	if (Array.isArray(obj[key]) && Array.isArray(value)) obj[key] = Array.from(new Set([...obj[key], ...value]));
	return obj[key];
});
function mergeOnKey(arr, key, onMerge) {
	if (arr.length < 2) return arr;
	const seen = new Map();
	// Compact in place: all runtime callers pass a temporary array, so a second full-size result
	// allocation only increases peak memory for large sitemaps.
	let resultLength = 0;
	for (const item of arr) {
		const k = item[key];
		if (seen.has(k)) {
			const existingIndex = seen.get(k);
			onMerge?.(item[key]);
			arr[existingIndex] = merger(item, arr[existingIndex]);
		} else {
			seen.set(k, resultLength);
			arr[resultLength++] = item;
		}
	}
	arr.length = resultLength;
	return arr;
}
function splitForLocales(path, locales) {
	// we only want to use the first path segment otherwise we can end up turning "/ending" into "/en/ding"
	const start = path.charCodeAt(0) === 47 ? 1 : 0;
	const end = path.indexOf("/", start);
	const prefix = path.slice(start, end === -1 ? path.length : end);
	// make sure prefix is a valid locale
	const hasLocale = locales instanceof Set ? locales.has(prefix) : locales.includes(prefix);
	if (prefix && hasLocale) {
		const prefixEnd = start + prefix.length;
		return [prefix, start === 1 ? path.slice(prefixEnd) : path];
	}
	return [null, path];
}
function toRuntimeI18nConfig(i18n) {
	return {
		...i18n,
		// Sitemap transforms keep the unprefixed default URL alongside Nuxt's prefixed route.
		strategy: i18n.strategy === "prefix_and_default" ? "prefix_except_default" : i18n.strategy,
		pages: i18n.pages && Object.fromEntries(Object.entries(i18n.pages).map(([pageName, pageLocales]) => [pageName, Object.fromEntries(i18n.locales.map((locale) => {
			const configuredPath = pageLocales[locale.code];
			return [locale.code, configuredPath === undefined ? withLeadingSlash(pageName) : configuredPath];
		}))])),
		locales: i18n.locales.map((locale) => ({
			...locale,
			hreflang: locale._hreflang
		}))
	};
}
function localeAlternateHref(alternate) {
	return alternate.domain ? joinURL(withHttps(alternate.domain), alternate.path) : alternate.path;
}
function resolveI18nRouteEntries(route, i18n, includeHref = () => true, context = {}) {
	const runtimeConfig = toRuntimeI18nConfig(i18n);
	const currentLocale = resolveLocaleFromRoute(route, runtimeConfig, context).locale;
	const alternates = computeLocaleAlternates(route, runtimeConfig, {
		...context,
		locale: currentLocale
	});
	const localizedAlternates = alternates.map((alternate) => ({
		alternate,
		href: localeAlternateHref(alternate)
	}));
	const defaultHref = localizedAlternates.find(({ alternate }) => alternate.code === i18n.defaultLocale)?.href;
	const sitemapAlternatives = [...defaultHref && includeHref(defaultHref) ? [{
		hreflang: "x-default",
		href: defaultHref
	}] : [], ...localizedAlternates.filter(({ href }) => includeHref(href)).map(({ alternate, href }) => ({
		hreflang: alternate.hreflang,
		href
	}))];
	return localizedAlternates.flatMap(({ alternate, href }) => {
		const locale = i18n.locales.find((locale) => locale.code === alternate.code);
		return locale ? [{
			locale,
			loc: href,
			alternatives: sitemapAlternatives
		}] : [];
	});
}
/**
* Resolve which locale a multi-sitemap name belongs to.
*
* i18n-mapped sitemaps are named either `<localeSitemap>` (default) or
* `<localeSitemap>-<name>` (custom sitemaps). Locale `_sitemap` keys can share a
* prefix (e.g. `zh` and `zh-Hant`), so a naive `name.startsWith(`${key}-`)` check
* collides: `zh-Hant` would match the `zh` locale. Resolve by the longest matching
* key to disambiguate.
*/
function resolveI18nSitemapLocaleKey(sitemapName, localeSitemapKeys) {
	let best = null;
	for (const key of localeSitemapKeys) {
		if (sitemapName === key || sitemapName.startsWith(`${key}-`)) {
			if (best === null || key.length > best.length) best = key;
		}
	}
	return best;
}
const StringifiedRegExpPattern = /\/(.*?)\/([gimsuy]*)$/;
/**
* Transform a literal notation string regex to RegExp
*/
function normalizeRuntimeFilters(input) {
	return (input || []).map((rule) => {
		if (rule instanceof RegExp || typeof rule === "string") return rule;
		// regex is already validated
		const match = rule.regex.match(StringifiedRegExpPattern);
		if (match) return new RegExp(match[1], match[2]);
		return false;
	}).filter(Boolean);
}
function createPathFilter(options = {}, baseURL) {
	const urlFilter = createFilter({
		include: normalizeRuntimeFilters(options.include),
		exclude: normalizeRuntimeFilters(options.exclude)
	});
	const hasBase = baseURL !== "/";
	return (loc, pathname) => {
		let path = pathname;
		if (typeof path !== "string") {
			try {
				// e.loc is absolute here
				path = parseURL(loc).pathname;
			} catch {
				// invalid URL
				return false;
			}
		}
		if (hasBase) path = withoutBase(path, baseURL);
		return urlFilter(withLeadingSlash(path));
	};
}
const ROBOTS_BLOCKING_DIRECTIVES = new Set(["noindex", "none"]);
/**
* Whether a page level `robots` value keeps the page out of search results.
* Accepts the frontmatter forms: `false`, or a directive string such as `noindex, nofollow`.
*/
function robotsBlocksIndexing(robots) {
	if (robots === false) return true;
	if (typeof robots !== "string") return false;
	return robots.split(",").some((directive) => ROBOTS_BLOCKING_DIRECTIVES.has(directive.trim().toLowerCase()));
}

const VALID_CHANGEFREQ = [
	"always",
	"hourly",
	"daily",
	"weekly",
	"monthly",
	"yearly",
	"never"
];
function validateSitemapUrl(url) {
	if (typeof url === "string") return [];
	const warnings = [];
	if (url.lastmod) {
		const d = typeof url.lastmod === "string" ? url.lastmod : undefined;
		if (d && !isValidW3CDate(d)) warnings.push(`lastmod "${d}" is not a valid W3C date`);
	}
	if (url.changefreq && !VALID_CHANGEFREQ.includes(url.changefreq)) warnings.push(`changefreq "${url.changefreq}" is not valid (expected: always|hourly|daily|weekly|monthly|yearly|never)`);
	if (url.priority !== undefined) {
		const p = typeof url.priority === "number" ? url.priority : Number.parseFloat(String(url.priority));
		if (Number.isNaN(p) || p < 0 || p > 1) warnings.push(`priority "${url.priority}" is not valid (expected: number between 0.0 and 1.0)`);
	}
	return warnings;
}
function resolve(s, resolvers) {
	if (typeof s === "undefined") return undefined;
	// convert url to string
	const str = typeof s === "string" ? s : s.toString();
	if (!resolvers) return str;
	// avoid transforming remote urls and urls already resolved
	if (hasProtocol(str, {
		acceptRelative: true,
		strict: false
	})) return resolvers.fixSlashes(str);
	return resolvers.canonicalUrlResolver(str);
}
function resolveRelative(s, resolvers) {
	const str = typeof s === "string" ? s : s.toString();
	if (!resolvers || hasProtocol(str, {
		acceptRelative: true,
		strict: false
	})) return str;
	return resolvers.canonicalUrlResolver(str);
}
function removeTrailingSlash(s) {
	// need to account for query strings and hashes
	// this assumes the URL is normalised
	let pathEnd = s.length;
	const queryIndex = s.indexOf("?");
	if (queryIndex !== -1) pathEnd = queryIndex;
	const hashIndex = s.indexOf("#");
	if (hashIndex !== -1 && hashIndex < pathEnd) pathEnd = hashIndex;
	return pathEnd > 0 && s.charCodeAt(pathEnd - 1) === 47 ? s.slice(0, pathEnd - 1) + s.slice(pathEnd) : s;
}
function preNormalizeEntry(_e, resolvers) {
	// Normalize url → loc before casting to ResolvedSitemapUrl
	const input = typeof _e === "string" ? { loc: _e } : { ..._e };
	if (input.url && !input.loc) {
		input.loc = input.url;
	}
	delete input.url;
	if (typeof input.loc !== "string") {
		input.loc = "";
	}
	// Check if URL is marked as already encoded
	const skipEncoding = input._encoded === true;
	const e = input;
	// we want a uniform loc so we can dedupe using it, remove slashes and only get the path
	e.loc = removeTrailingSlash(e.loc);
	e._abs = hasProtocol(e.loc, {
		acceptRelative: false,
		strict: false
	});
	try {
		e._path = e._abs ? parseURL(e.loc) : parsePath(e.loc);
	} catch {
		e._path = null;
	}
	if (e._path) {
		const search = e._path.search;
		// Skip parse/stringify if no query string
		const qs = search && search.length > 1 ? stringifyQuery(parseQuery(search)) : "";
		const pathname = skipEncoding ? e._path.pathname : encodePath(e._path.pathname);
		e._relativeLoc = `${pathname}${qs.length ? `?${qs}` : ""}`;
		if (e._path.host) {
			e.loc = stringifyParsedURL(e._path);
		} else {
			e.loc = e._relativeLoc;
		}
	} else if (!skipEncoding && !isEncoded(e.loc)) {
		e.loc = encodeURI(e.loc);
	}
	if (e.loc === "") e.loc = `/`;
	e.loc = resolve(e.loc, resolvers);
	e._key = `${e._sitemap || ""}${withoutTrailingSlash(e.loc)}`;
	return e;
}
function isEncoded(url) {
	// checks, if an url is already decoded
	try {
		return url !== decodeURIComponent(url);
	} catch {
		return false;
	}
}
function normaliseEntry(_e, defaults, resolvers, cache) {
	// `defu` recursively clones the entire entry even when no defaults exist. The shallow copy is
	// sufficient here because every nested collection we normalize is cloned below.
	const e = defaults ? defu$1(_e, defaults) : { ..._e };
	{
		const warnings = validateSitemapUrl(e);
		if (warnings.length) e._warnings = (e._warnings || []).concat(warnings);
	}
	if (e.lastmod) {
		const date = cache?.lastmodInput === e.lastmod ? cache.lastmodOutput : normaliseDate(e.lastmod);
		if (cache && cache.lastmodInput !== e.lastmod) {
			cache.lastmodInput = e.lastmod;
			cache.lastmodOutput = date;
		}
		if (date) e.lastmod = date;
		else delete e.lastmod;
	}
	// make sure it's valid
	if (!e.lastmod) delete e.lastmod;
	// need to make sure siteURL doesn't have the base on the end
	e.loc = resolve(e.loc, resolvers);
	// correct alternative hrefs
	if (e.alternatives) {
		const alternatives = e.alternatives.map(({ _i18nGenerated: _, ...alternative }) => alternative);
		for (const alt of alternatives) {
			if (typeof alt.href === "string") {
				alt.href = resolve(alt.href, resolvers);
			} else if (typeof alt.href === "object" && alt.href) {
				alt.href = resolve(alt.href.href, resolvers);
			}
		}
		e.alternatives = mergeOnKey(alternatives, "hreflang");
	}
	if (e.images) {
		const images = e.images.map((i) => ({ ...i }));
		for (const img of images) {
			img.loc = resolve(img.loc, resolvers);
		}
		e.images = mergeOnKey(images, "loc");
	}
	if (e.news?.publication_date instanceof Date) {
		const news = { ...e.news };
		const date = normaliseDateObject(news.publication_date);
		if (date) news.publication_date = date;
		else delete news.publication_date;
		e.news = news;
	}
	if (e.videos) {
		const videos = e.videos.map((v, i) => {
			const video = { ...v };
			for (const key of ["publication_date", "expiration_date"]) {
				const value = video[key];
				if (value instanceof Date) {
					const date = normaliseDateObject(value);
					if (date) video[key] = date;
					else delete video[key];
				}
			}
			if (video.content_loc) video.content_loc = resolve(video.content_loc, resolvers);
			// only relative URLs are resolved, so third-party players (YouTube etc.) keep their exact URL
			if (video.player_loc) video.player_loc = resolveRelative(video.player_loc, resolvers);
			if (video.thumbnail_loc) video.thumbnail_loc = resolveRelative(video.thumbnail_loc, resolvers);
			// embed-only videos have no content_loc, so they are told apart by player_loc
			return {
				...video,
				_key: String(video.content_loc || video.player_loc || `#${i}`)
			};
		});
		e.videos = mergeOnKey(videos, "_key").map(({ _key: _, ...video }) => video);
	}
	return e;
}
// Hook entries can carry Date objects, which would otherwise render as Date.toString()
function normaliseDateObject(d) {
	return Number.isNaN(d.getTime()) ? false : normaliseDate(d);
}
const IS_VALID_W3C_DATE = [
	/^\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z)$/,
	/^\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)$/,
	/^\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)$/,
	/^\d{4}-[01]\d-[0-3]\d$/,
	/^\d{4}-[01]\d$/,
	/^\d{4}$/
];
function isValidW3CDate(d) {
	if (!IS_VALID_W3C_DATE.some((r) => r.test(d))) return false;
	// The shape regex alone accepts impossible dates (e.g. month 13, Feb 30);
	// reject those explicitly rather than silently normalising garbage.
	const [year, month, day] = d.slice(0, 10).split("-").map(Number);
	if (month !== undefined && (month < 1 || month > 12)) return false;
	if (day !== undefined && (day < 1 || day > new Date(year, month, 0).getDate())) return false;
	return true;
}
function normaliseDate(d) {
	// lastmod must adhere to W3C Datetime encoding rules
	if (typeof d === "string") {
		// correct a time component without a timezone
		const tIdx = d.indexOf("T");
		if (tIdx !== -1) {
			const t = d.slice(tIdx + 1);
			if (!t.includes("+") && !t.includes("-") && !t.includes("Z")) {
				// add UTC timezone
				d += "Z";
			}
		}
		// skip invalid w3c date
		if (!isValidW3CDate(d)) return false;
		// otherwise we need to parse it
		d = new Date(d);
		d.setMilliseconds(0);
		// check for invalid date
		if (Number.isNaN(d.getTime())) return false;
	}
	const z = (n) => `0${n}`.slice(-2);
	// need to normalise for google sitemap spec
	const date = `${d.getUTCFullYear()}-${z(d.getUTCMonth() + 1)}-${z(d.getUTCDate())}`;
	// check if we have a time set
	if (d.getUTCHours() > 0 || d.getUTCMinutes() > 0 || d.getUTCSeconds() > 0) {
		return `${date}T${z(d.getUTCHours())}:${z(d.getUTCMinutes())}:${z(d.getUTCSeconds())}Z`;
	}
	return date;
}

// src/fetch.ts
/** Preserve ofetch options while using Nuxt's in-process transport for local app routes. */
function fetchWithEvent(event, request, options) {
	return createFetch({ fetch: (input, init) => {
		if (typeof input === "string" && input.startsWith("//")) return globalThis.fetch(new URL(input, event.req.url).href, init);
		return typeof input === "string" && input.startsWith("/") ? serverFetch(event, input, init) : globalThis.fetch(input, init);
	} })(request, options);
}

const staticConfig = {"isI18nMapped":false,"sitemapName":"sitemap.xml","isMultiSitemap":false,"excludeAppSources":[],"cacheMaxAgeSeconds":0,"experimentalStreaming":false,"routeRuleHeaders":{},"autoLastmod":false,"defaultSitemapsChunkSize":1000,"minify":false,"sortEntries":true,"discoverImages":true,"discoverVideos":true,"sitemapsPathPrefix":"/__sitemap__/","xsl":false,"xslTips":true,"xslColumns":[{"label":"URL","width":"50%"},{"label":"Images","width":"25%","select":"count(image:image)"},{"label":"Last Updated","width":"25%","select":"concat(substring(sitemap:lastmod,0,11),concat(' ', substring(sitemap:lastmod,12,5)),concat(' ', substring(sitemap:lastmod,20,6)))"}],"credits":true,"version":"9.4.0","sitemaps":{"sitemap.xml":{"sitemapName":"sitemap.xml","route":"sitemap.xml","defaults":{},"include":[],"exclude":["/_**","/_nuxt/**"],"includeAppSources":true}}};

// RFC 1123 label: letters, digits and inner hyphens, 63 characters at most.
const LABEL_RE = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
const PORT_RE = /^[1-9]\d{0,4}$/;
const UPPER_ASCII_RE = /[A-Z]/g;
const INVALID_HOST = { _tag: "InvalidHost" };
/**
* Parse a `Host` value into a lowercase hostname with an optional port.
*/
function parseHost(raw) {
	// Lowercase ASCII only: every other character fails the label check below.
	const value = (raw || "").replace(UPPER_ASCII_RE, (c) => c.toLowerCase());
	const [hostname = "", port, ...rest] = value.split(":");
	if (rest.length > 0 || hostname.length > 253) return INVALID_HOST;
	if (!hostname.split(".").every((label) => LABEL_RE.test(label))) return INVALID_HOST;
	if (port === undefined) return {
		_tag: "Host",
		host: hostname
	};
	if (!PORT_RE.test(port) || Number(port) > 65535) return INVALID_HOST;
	return {
		_tag: "Host",
		host: `${hostname}:${port}`
	};
}
function parseProtocol(raw) {
	return raw === "http" || raw === "https" ? raw : undefined;
}
function resolveCacheOrigin(input) {
	const protocol = parseProtocol(input.protocol) ?? "https";
	const request = parseHost(input.host);
	if (request._tag === "Host") return {
		_tag: "Request",
		protocol,
		host: request.host
	};
	const siteUrl = input.siteUrl();
	if (siteUrl) {
		const url = parseURL(siteUrl);
		const site = parseHost(url.host);
		if (site._tag === "Host") return {
			_tag: "SiteConfig",
			protocol: parseProtocol(url.protocol?.slice(0, -1)) ?? "https",
			host: site.host
		};
	}
	return {
		_tag: "Unrecognised",
		protocol,
		rawHost: input.host || ""
	};
}
/**
* A cache key built only from base64url characters, whatever the inputs hold.
*
* A `SiteConfig` origin keys like a request for the same host, so both share one entry.
*/
function createCacheKey(origin, parts) {
	const scope = origin._tag === "Unrecognised" ? {
		protocol: origin.protocol,
		rawHost: origin.rawHost
	} : {
		protocol: origin.protocol,
		host: origin.host
	};
	return `sitemap-${hash$1([scope, parts])}`;
}

// Request reads that never reach Nuxt's core `nuxt/server` module.
//
// On Nuxt 4.6 with Nitro 2, `getRequestHost`, `getRequestProtocol`, `getRequestURL` and
// `getRouterParam` from `nuxt/server` run through `nuxt/dist/server/index.js`, which imports the
// app config. The server bundle then runs `app.config.ts`, and under
// `future.compatibilityVersion: 5` nothing defines its `defineAppConfig` call there.
// `getRequestHeader` is safe on every builder: Nitro 2 serves it from h3 directly.
//
// The forwarded headers are trusted, as the replaced calls trusted them with
// `xForwardedHost: true` and `xForwardedProto: true`.
function firstHeaderValue(value) {
	return value?.split(",")[0]?.trim() || undefined;
}
/** The request URL. Nitro 3 and the Nitro 2 `nuxt/server` event both carry it as `url`. */
function requestUrl(e) {
	const { url } = e;
	if (url) return url;
	// Core `nuxt/server` falls back to `req.url` too. A plain h3 v1 event has a relative one.
	const href = e.req?.url;
	return typeof href === "string" && URL.canParse(href) ? new URL(href) : undefined;
}
/** The first `X-Forwarded-Host` value, else the `Host` header. */
function getForwardedHost(e) {
	return firstHeaderValue(getRequestHeader(e, "x-forwarded-host")) || getRequestHeader(e, "host") || "";
}
/** The first `X-Forwarded-Proto` value when it is `http` or `https`, else the protocol of the request URL. */
function getForwardedProtocol(e) {
	const forwarded = firstHeaderValue(getRequestHeader(e, "x-forwarded-proto"));
	if (forwarded === "http" || forwarded === "https") return forwarded;
	return requestUrl(e)?.protocol.slice(0, -1);
}

// Read at module init: defineCachedFunction takes a static maxAge. Falls back to 10 minutes
// when caching is disabled in static config (still bypassed at request time by each caller).
// A runtime NUXT_SITEMAP_CACHE_MAX_AGE_SECONDS override changes Cache-Control, not this TTL.
const SERVER_CACHE_MAX_AGE = 60 * 10;
// Site config fills `url` from the request host under this context when no URL is configured.
const REQUEST_SITE_URL_CONTEXT = "nitro:init";
function getCacheOrigin(e) {
	return resolveCacheOrigin({
		host: getForwardedHost(e),
		protocol: getForwardedProtocol(e),
		siteUrl: () => {
			const siteConfig = getSiteConfig(e, { debug: true });
			return siteConfig._context?.url === REQUEST_SITE_URL_CONTEXT ? undefined : siteConfig.url;
		}
	});
}
/**
* Rejects entries without a `generatedAt` build time, such as ones a persistent store kept
* from before the field existed, so they are rebuilt instead of reporting the request time.
*/
function hasGeneratedAt(entry) {
	return typeof entry.value?.generatedAt === "number";
}
/**
* `hasGeneratedAt`, and also rejects a build that had failed sources (`failedSources` on the
* index, `errorInfo` on a sitemap). Caching one would pin the output without those URLs for a
* whole cache window. Skipping it keeps serving the last good entry and the next request retries.
*/
function isCompleteBuild(entry) {
	const value = entry.value;
	return hasGeneratedAt(entry) && !value?.failedSources?.length && !value?.errorInfo;
}
/**
* A Nitro cached function in the `sitemap` storage, keyed on the request origin plus `keyParts`.
* The key is always a hash, so a caller never builds a storage key by hand.
*/
function defineSitemapCachedFunction(fn, opts) {
	return defineCachedFunction(fn, {
		name: opts.name,
		group: "sitemap",
		base: "sitemap",
		maxAge: SERVER_CACHE_MAX_AGE,
		swr: true,
		getKey: (...args) => createCacheKey(getCacheOrigin(args[0]), opts.keyParts?.(...args) ?? []),
		...opts.validate ? { validate: opts.validate } : {}
	});
}

const changeFrequencies = new Set([
	"always",
	"hourly",
	"daily",
	"weekly",
	"monthly",
	"yearly",
	"never"
]);
function readerEntryToSitemapInput(entry) {
	const priority = entry.priority === undefined ? undefined : Number.parseFloat(entry.priority);
	const changefreq = entry.changefreq && changeFrequencies.has(entry.changefreq) ? entry.changefreq : undefined;
	return {
		loc: entry.loc,
		...entry.lastmod ? { lastmod: entry.lastmod } : {},
		...changefreq ? { changefreq } : {},
		...priority !== undefined && Number.isFinite(priority) ? { priority } : {},
		...entry.extensions?.alternatives ? { alternatives: entry.extensions.alternatives.map(({ hreflang, href }) => ({
			hreflang,
			href
		})) } : {},
		...entry.extensions?.images ? { images: entry.extensions.images.map((image) => ({
			loc: image.loc,
			...image.caption ? { caption: image.caption } : {},
			...image.geoLocation ? { geo_location: image.geoLocation } : {},
			...image.title ? { title: image.title } : {},
			...image.license ? { license: image.license } : {}
		})) } : {},
		...entry.extensions?.videos ? { videos: entry.extensions.videos } : {},
		...entry.extensions?.news ? { news: entry.extensions.news } : {}
	};
}
function normalizeSourceInput(source) {
	// string -> { fetch: string, context: { name: 'hook' } }
	if (typeof source === "string") {
		return {
			context: { name: "hook" },
			fetch: source
		};
	}
	// [string, FetchOptions] -> { fetch: [string, FetchOptions], context: { name: 'hook' } }
	if (Array.isArray(source)) {
		return {
			context: { name: "hook" },
			fetch: source
		};
	}
	return source;
}
async function tryFetchWithFallback(url, options, event) {
	const isExternalUrl = !url.startsWith("/");
	// For external URLs, try different fetch strategies
	if (isExternalUrl) {
		const strategies = [
			() => globalThis.$fetch(url, options),
			event ? () => fetchWithEvent(event, url, options) : null,
			() => $fetch(url, options)
		].filter(Boolean);
		let lastError = null;
		for (const strategy of strategies) {
			try {
				return await strategy();
			} catch (error) {
				lastError = error;
				continue;
			}
		}
		throw lastError;
	}
	// For internal URLs, use the original logic
	return event ? await fetchWithEvent(event, url, options) : await globalThis.$fetch(url, options);
}
const SOURCE_FETCH_MEMO_KEY = "_sitemapSourceFetches";
// Several named sitemaps can list the same source URL. Memoize so the endpoint is fetched once
// instead of once per sitemap. Request scoped at runtime, build scoped while prerendering.
function useSourceFetchMemo(event) {
	const context = event?.context;
	if (!context) return undefined;
	const existing = context[SOURCE_FETCH_MEMO_KEY];
	if (existing) return existing;
	const memo = new Map();
	context[SOURCE_FETCH_MEMO_KEY] = memo;
	return memo;
}
// Keyed by source URL rather than by sitemap name, so sitemaps sharing a source share one entry.
// The origin is part of the key because an internal source resolves against the incoming host.
// The key is hashed, so fetch options such as an Authorization header never reach cache storage.
const fetchSourceUrlsCached = defineSitemapCachedFunction((event, _key, url, options) => fetchSourceUrls(url, options, event), {
	name: "sitemap:source-urls",
	keyParts: (_event, key) => [key],
	// A failed fetch must never be served again, otherwise one outage empties the sitemap for a
	// whole cache window.
	validate: (entry) => entry.value !== undefined && !entry.value._isFailure
});
function isSourceCacheEnabled() {
	return false;
}
async function fetchDataSource(input, event) {
	const context = typeof input.context === "string" ? { name: input.context } : input.context || { name: "fetch" };
	const url = typeof input.fetch === "string" ? input.fetch : input.fetch[0];
	const options = typeof input.fetch === "string" ? {} : input.fetch[1];
	const memo = useSourceFetchMemo(event);
	const key = `${url}::${JSON.stringify(options || {})}`;
	let request = memo?.get(key);
	if (!request) {
		request = event && isSourceCacheEnabled() ? fetchSourceUrlsCached(event, key, url, options) : fetchSourceUrls(url, options, event);
		memo?.set(key, request);
	}
	const result = await request;
	// Let the next sitemap retry a failed source instead of inheriting the failure.
	if (result._isFailure) memo?.delete(key);
	// The urls array and its entries are shared between sitemaps. They are copied during
	// normalisation, but hook consumers of `sitemap:input` must not mutate entries in place.
	return {
		...input,
		context,
		...result
	};
}
async function fetchSourceUrls(url, options, event) {
	const start = Date.now();
	// Get external source configuration
	const isExternalUrl = !url.startsWith("/");
	// Use external source timeout if it's an external URL, otherwise use original timeout
	const timeout = isExternalUrl ? 1e4 : options.timeout || 5e3;
	const timeoutController = new AbortController();
	const abortRequestTimeout = setTimeout(() => timeoutController.abort(), timeout);
	try {
		let isMaybeErrorResponse = false;
		const pathname = parseURL(url).pathname.toLowerCase();
		// A `.gz` source (or a `.xml.gz` one) is still an XML sitemap once decompressed;
		// fetch it as bytes rather than assuming JSON.
		const isGzUrl = pathname.endsWith(".gz");
		const isXmlRequest = pathname.endsWith(".xml") || isGzUrl;
		// Merge external source headers with request headers
		const mergedHeaders = defu$1(options?.headers, { Accept: isXmlRequest ? "text/xml" : "application/json" }, event && !isExternalUrl ? { host: getForwardedHost(event) } : {});
		const fetchOptions = {
			...options,
			// Fetch XML sources as raw bytes so we can detect and decompress a gzip body
			// (either a `.gz` URL, or a server that serves gzip without Content-Encoding)
			// before it's mangled by a UTF-8 text decode.
			responseType: isXmlRequest ? "arrayBuffer" : "json",
			signal: timeoutController.signal,
			headers: mergedHeaders,
			// Use ofetch's built-in retry for external sources
			...isExternalUrl && {
				retry: 2,
				retryDelay: 200
			},
			onResponse({ response }) {
				if (typeof response._data === "string" && response._data.startsWith("<!DOCTYPE html>")) isMaybeErrorResponse = true;
			}
		};
		const res = await tryFetchWithFallback(url, fetchOptions, event);
		const timeTakenMs = Date.now() - start;
		if (isMaybeErrorResponse) {
			return {
				urls: [],
				timeTakenMs,
				error: "Received HTML response instead of JSON",
				// An HTML page is usually an outage or an auth wall, both transient. Treat it like a
				// failed fetch so the empty result is never cached.
				_isFailure: true
			};
		}
		let urls = [];
		if (isXmlRequest) {
			const bytes = res instanceof Uint8Array ? res : new Uint8Array(res);
			const result = await collectSitemap(bytes);
			if (result._tag !== "document") throw new Error(result.issues.map((issue) => issue.message).join("; ") || "Invalid sitemap document");
			if (result.document._tag !== "urlset") throw new Error("Sitemap URL source must be a URL set, not a sitemap index");
			urls = result.document.entries.map(readerEntryToSitemapInput);
		} else if (typeof res === "object") {
			urls = res.urls || res;
		}
		return {
			timeTakenMs,
			urls
		};
	} catch (_err) {
		const error = _err;
		// Enhanced error logging for external sources
		if (isExternalUrl) {
			const errorInfo = {
				url,
				timeout,
				error: error.message,
				status: error.response?.status,
				statusText: error.response?.statusText,
				method: options?.method || "GET"
			};
			logger.error("Failed to fetch external source.", errorInfo);
		} else {
			logger.error("Failed to fetch source.", {
				url,
				error: error.message
			});
		}
		return {
			urls: [],
			error: error.message,
			_isFailure: true
		};
	} finally {
		if (abortRequestTimeout) {
			clearTimeout(abortRequestTimeout);
		}
	}
}
async function globalSitemapSources() {
	const m = await Promise.resolve().then(function () { return globalSources; });
	// Spread to create a copy since the cached module returns a mutable reference
	return [...m.sources];
}
async function childSitemapSources(definition) {
	// Runtime-registered sitemaps (sitemap:sitemaps-resolved hook) carry their sources inline;
	// static definitions have sources stripped at build time and live in the virtual module.
	if (definition?.sources?.length) return [...definition.sources];
	// Runtime definitions may provide urls directly, matching the `urls` config of static sitemaps
	if (definition?.urls) {
		const urls = typeof definition.urls === "function" ? await definition.urls() : definition.urls;
		return [{
			context: {
				name: `sitemaps:${definition.sitemapName}:urls`,
				description: "Set with the sitemap definition `urls`."
			},
			urls
		}];
	}
	if (!definition?._hasSourceChunk) return [];
	const m = await Promise.resolve().then(function () { return childSources; });
	// Spread to create a copy since the cached module returns a mutable reference
	return [...m.sources[definition.sitemapName] || []];
}
async function resolveSitemapSources(sources, event) {
	return await Promise.all(sources.map((source) => {
		const normalized = normalizeSourceInput(source);
		if ("urls" in normalized) {
			return {
				timeTakenMs: 0,
				...normalized,
				urls: normalized.urls
			};
		}
		if (normalized.fetch) return fetchDataSource(normalized, event);
		return {
			...normalized,
			error: "Invalid source"
		};
	}));
}

// Event-overridable fields only; the rest of the config comes from the static virtual module.
function dynamicRuntimeConfig(_e) {
	return useRuntimeConfig().sitemap;
}
function copyStaticSitemaps() {
	// Only sitemap definitions are mutated by the index builder, so shallow-copy those instead of
	// serializing and parsing the entire static config (including i18n pages) on every request.
	return Object.fromEntries(Object.entries(staticConfig.sitemaps).map(([name, sitemap]) => [name, {
		...sitemap,
		include: normalizeRuntimeFilters("include" in sitemap ? sitemap.include : undefined),
		exclude: normalizeRuntimeFilters("exclude" in sitemap ? sitemap.exclude : undefined)
	}]));
}
// Cache storage JSON-serializes values: RegExp becomes {} and functions vanish. Keep filters in
// their literal { regex } form so a cache round-trip survives; normalizeRuntimeFilters accepts
// both shapes when the filter is applied.
function serializeFilters(filters) {
	if (!filters?.length) return undefined;
	return filters.map((f) => {
		if (f instanceof RegExp) return { regex: `/${f.source}/${f.flags}` };
		return f;
	});
}
// Runs the sitemap:sitemaps-resolved hook so apps can register sitemaps at runtime. Returns the
// sitemaps record only: definitions are small (static sources are stripped at build time), while
// the surrounding config can embed large i18n page maps that must stay out of cache storage.
async function resolveSitemapSitemaps(e, nitro) {
	const ctx = {
		sitemaps: copyStaticSitemaps(),
		event: e
	};
	await nitro.hooks.callHook("sitemap:sitemaps-resolved", ctx);
	const sitemaps = { ...ctx.sitemaps };
	for (const name of Object.keys(sitemaps)) {
		const sitemap = { ...sitemaps[name] };
		// Resolve url functions so the record stays JSON-serializable for cache storage
		if (typeof sitemap.urls === "function") sitemap.urls = await sitemap.urls();
		sitemap.include = serializeFilters(sitemap.include);
		sitemap.exclude = serializeFilters(sitemap.exclude);
		sitemaps[name] = sitemap;
	}
	return sitemaps;
}
// Registration hooks commonly query a database. Cache the resolved record for the same window
// as the rendered XML so the hook cost stays proportional to cacheMaxAgeSeconds.
defineSitemapCachedFunction(resolveSitemapSitemaps, { name: "sitemap:runtime-sitemaps" });
async function useResolvedSitemapRuntimeConfig(e) {
	// Cheap gate before any config work: dynamic copy first (env-overridable), static fallback.
	dynamicRuntimeConfig()?.cacheMaxAgeSeconds ?? staticConfig.cacheMaxAgeSeconds;
	const sitemaps = await resolveSitemapSitemaps(e, useNitroApp());
	return Object.freeze({
		...staticConfig,
		sitemaps,
		...dynamicRuntimeConfig()
	});
}

function attachUrlWarnings(sources) {
	for (const source of sources) {
		if (!source.urls?.length) continue;
		const warnings = [];
		for (const url of source.urls) {
			const msgs = validateSitemapUrl(url);
			if (msgs.length) {
				const loc = typeof url === "string" ? url : url.loc || "";
				for (const message of msgs) warnings.push({
					loc,
					message
				});
			}
		}
		if (warnings.length) source._urlWarnings = warnings;
	}
	return sources;
}
const _K8FndB = defineEventHandler(async (e) => {
	const _runtimeConfig = await useResolvedSitemapRuntimeConfig(e);
	const siteConfig = getSiteConfig(e);
	const { sitemaps: _sitemaps } = _runtimeConfig;
	const runtimeConfig = { ..._runtimeConfig };
	delete runtimeConfig.sitemaps;
	const globalSources = await globalSitemapSources();
	const nitroOrigin = getNitroOrigin(e);
	const sitemaps = {};
	for (const s of Object.keys(_sitemaps)) {
		const sitemap = _sitemaps[s];
		// resolve the sources
		sitemaps[s] = {
			...sitemap,
			sources: attachUrlWarnings(await resolveSitemapSources(await childSitemapSources(sitemap), e))
		};
	}
	return {
		nitroOrigin,
		sitemaps,
		runtimeConfig,
		globalSources: attachUrlWarnings(await resolveSitemapSources(globalSources, e)),
		siteConfig: { ...siteConfig }
	};
});

async function fetchSitemapBody(url) {
	const response = await fetch(url, {
		headers: { Accept: "application/xml, text/xml, application/gzip" },
		signal: AbortSignal.timeout(15e3)
	});
	if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
	return new Uint8Array(await response.arrayBuffer());
}
const _rwh0Rx = defineEventHandler(async (e) => {
	const { url, mode } = getQuery(e);
	if (!url || typeof url !== "string") return {
		url: "",
		isIndex: false,
		sitemaps: [],
		warnings: [],
		error: "Missing url query parameter"
	};
	// Try fetching the production debug.json endpoint (requires debug: true in production config)
	if (mode === "debug") {
		const debugUrl = `${url.replace(/\/$/, "")}/__sitemap__/debug.json`;
		const response = await fetch(debugUrl, {
			headers: { Accept: "application/json" },
			signal: AbortSignal.timeout(1e4)
		}).catch(() => {
			// Production debug is optional; use the public sitemap XML fallback below.
			return null;
		});
		if (response?.ok) {
			const json = await response.json().catch(() => {
				// An invalid optional debug response can safely use the XML fallback.
				return null;
			});
			if (json?.sitemaps) return json;
		}
	}
	// Determine the sitemap URL to fetch
	const sitemapUrl = url.endsWith("/") ? `${url}sitemap.xml` : url;
	const body = await fetchSitemapBody(sitemapUrl).catch((err) => {
		return err;
	});
	if (body instanceof Error) return {
		url: sitemapUrl,
		isIndex: false,
		sitemaps: [],
		warnings: [],
		error: `Failed to fetch sitemap: ${body.message}`
	};
	const parsed = await collectSitemap(body);
	if (parsed._tag !== "document") {
		return {
			url: sitemapUrl,
			isIndex: false,
			sitemaps: [],
			warnings: parsed.issues,
			error: parsed.issues.map((issue) => issue.message).join("; ") || "Invalid sitemap document"
		};
	}
	if (parsed.document._tag === "index") {
		const { entries } = parsed.document;
		const sitemaps = await Promise.all(entries.map(async (entry) => {
			const childBody = await fetchSitemapBody(entry.loc).catch((err) => err);
			if (childBody instanceof Error) {
				return {
					loc: entry.loc,
					urlCount: 0,
					warnings: [],
					error: childBody.message,
					lastmod: entry.lastmod
				};
			}
			const result = await collectSitemap(childBody);
			if (result._tag !== "document" || result.document._tag !== "urlset") {
				return {
					loc: entry.loc,
					urlCount: 0,
					warnings: result.issues,
					error: result.issues.map((issue) => issue.message).join("; ") || "Child is not a URL set",
					lastmod: entry.lastmod
				};
			}
			return {
				loc: entry.loc,
				urlCount: result.document.entries.length,
				warnings: result.issues,
				lastmod: entry.lastmod
			};
		}));
		return {
			url: sitemapUrl,
			isIndex: true,
			sitemaps,
			warnings: parsed.issues
		};
	}
	return {
		url: sitemapUrl,
		isIndex: false,
		sitemaps: [{
			loc: sitemapUrl,
			urlCount: parsed.document.entries.length,
			warnings: parsed.issues
		}],
		warnings: []
	};
});

function useSchemaOrgConfig() {
	const runtimeConfig = useRuntimeConfig();
	return defu$1(runtimeConfig["nuxt-schema-org"], { scriptAttributes: {} });
}

const _Sh5HuB = defineEventHandler(async (e) => {
	const nitroOrigin = getNitroOrigin(e);
	const siteConfig = getSiteConfig(e);
	return {
		nitroOrigin,
		runtimeConfig: useSchemaOrgConfig(),
		siteConfig: { url: siteConfig.url }
	};
});

const fileMapping = {};

// Note: this only runs in dev
const _xP5VLQ = defineEventHandler(async (e) => {
	const path = e.url.pathname;
	if (fileMapping[path]) {
		// add correct header for path type
		if (path.endsWith(".svg")) e.res.headers.set("Content-Type", "image/svg+xml");
		else if (path.endsWith(".png")) e.res.headers.set("Content-Type", "image/png");
		else if (path.endsWith(".jpg") || path.endsWith(".jpeg")) e.res.headers.set("Content-Type", "image/jpeg");
		return fs$1.readFileSync(fileMapping[path]);
	}
});

// Keep generated route types independent of the application's runtime config types.
const _d5uuXm = defineEventHandler((e) => {
	const siteConfig = getSiteConfig(e);
	const runtimeConfig = useRuntimeConfig();
	const seoUtils = runtimeConfig.public?.["seo-utils"] || {};
	const headConfig = runtimeConfig["seo-utils-head"] || {
		link: [],
		meta: []
	};
	const query = getQuery(e);
	return {
		runtimeConfig: {
			version: runtimeConfig.public?.["nuxt-seo-utils-version"] || "unknown",
			appBaseURL: runtimeConfig.app.baseURL,
			...seoUtils
		},
		siteConfig: {
			url: siteConfig.url,
			name: siteConfig.name,
			description: siteConfig.description,
			env: siteConfig.env,
			indexable: siteConfig.indexable,
			trailingSlash: siteConfig.trailingSlash,
			titleSeparator: siteConfig.separator,
			defaultLocale: siteConfig.defaultLocale,
			currentLocale: siteConfig.currentLocale,
			twitter: siteConfig.twitter
		},
		headConfig,
		path: query.path || "/"
	};
});

const _qZMpYC = defineEventHandler((e) => {
	if (e.context._initedSiteConfig) return;
	const path = resolveRequestPath(e, useRuntimeConfig().app.baseURL);
	const isError = isNuxtErrorPath(path);
	return initRequestSiteConfig(e, getNitroOrigin(e), isError ? {} : getRouteRules(e));
});

const _wYhgWo = defineEventHandler(async (e) => {
	const siteConfig = getSiteConfig(e);
	const nitroOrigin = getNitroOrigin(e);
	// use version
	const runtimeConfig = useRuntimeConfig();
	const stack = e.context.siteConfig?.stack || [];
	// add json headers
	e.res.headers.set("Content-Type", "application/json");
	return {
		config: siteConfig,
		stack,
		nitroOrigin,
		version: runtimeConfig["nuxt-site-config"].version
	};
});

const _5MfhBp = defineEventHandler$1(() => ({
	installedModuleSlugs: setup.installedModuleSlugs,
	disabledModuleSlugs: setup.disabledModuleSlugs,
	baseURL: setup.baseURL,
	homepagePaths: setup.homepagePaths,
	context: setup.context
}));

// ../nuxt/src/app/island-hash.ts
/**
* Strip Vue scoped-style attributes (`data-v-*`) from island props before hashing
* or rendering. Scoped-id markers leak in from parent components and are not part
* of the logical island input.
*
* Used before island props are serialized and sent to the island handler.
*
* @internal
*/
function filterIslandProps(props) {
	if (!props) return {};
	const out = {};
	for (const key in props) if (!key.startsWith("data-v-")) out[key] = props[key];
	return out;
}
/**
* Compute the `hashId` segment embedded in an island URL (`/__nuxt_island/<Name>_<hashId>.json`).
*
* The hash binds the response to the requested `(name, props, context, source)` tuple, so the
* server can reject requests whose URL hash does not match the supplied query/body. Use this
* from island clients if you need to ensure a hash stays in step with Nuxt's implementation.
*
* `props` may be passed either as the raw props object or as the JSON string that will be sent
* over the wire; the two produce the same hash when the round-trip is identity.
*
* @since 4.5.0
*/
function getIslandHash(input) {
	const props = typeof input.props === "string" ? parseSerializedProps(input.props) : input.props ?? {};
	return digest(canonicalJSON([
		input.name,
		props,
		input.context ?? {},
		input.source
	])).replace(/[-_]/g, "");
}
function canonicalJSON(value) {
	return JSON.stringify(value, (_key, val) => {
		if (val === null || typeof val !== "object" || Array.isArray(val)) return val;
		return Object.fromEntries(Object.keys(val).sort().map((key) => [key, val[key]]));
	});
}
function parseSerializedProps(serializedProps) {
	try {
		return JSON.parse(serializedProps);
	} catch {
		return serializedProps;
	}
}

// src/runtime/utils/island-props.ts
/** @internal */
const MAX_ISLAND_BODY_BYTES = 65536;
/**
* Whether the bracket nesting of a JSON-ish string exceeds `maxDepth`, in a single linear
* pass. Brackets inside string values are ignored.
*
* @internal
*/
function exceedsMaxDepth(raw, maxDepth = 64) {
	let depth = 0;
	let inString = false;
	let escaped = false;
	for (let i = 0; i < raw.length; i++) {
		const ch = raw[i];
		if (inString) {
			if (escaped) escaped = false;
			else if (ch === "\\") escaped = true;
			else if (ch === "\"") inString = false;
			continue;
		}
		if (ch === "\"") inString = true;
		else if (ch === "{" || ch === "[") {
			if (++depth > maxDepth) return true;
		} else if (ch === "}" || ch === "]") {
			if (depth > 0) depth--;
		}
	}
	return false;
}
/** @internal */
function exceedsMaxBytes(raw, maxBytes = MAX_ISLAND_BODY_BYTES) {
	return Buffer.byteLength(raw, "utf8") > maxBytes;
}

// src/runtime/utils/island-head.ts
const TAG_CONFIG_KEYS = [
	"key",
	"tagPosition",
	"tagPriority"
];
/**
* Apply the `useHeadSafe` allowlist to resolved head input, returning input that renders
* the same tags when pushed without it.
*/
function toSafeHeadInput(input) {
	const { titleTemplate, ...rest } = input;
	const head = createHead({
		disableDefaults: true,
		plugins: [SafeInputPlugin]
	});
	head.push(rest, { _safe: true });
	const safe = {};
	if (typeof titleTemplate === "string" || titleTemplate === null) safe.titleTemplate = titleTemplate;
	for (const tag of resolveTags(head)) {
		if (tag.tag === "title") {
			safe.title = tag.textContent;
			continue;
		}
		const value = toInputValue(tag);
		if (tag.tag === "htmlAttrs" || tag.tag === "bodyAttrs" || tag.tag === "base") safe[tag.tag] = value;
		else (safe[tag.tag] ||= []).push(value);
	}
	return safe;
}
/**
* Merge resolved head entries into a single serializable head input for an island response.
*/
function mergeIslandHead(entries) {
	const islandHead = {};
	for (const entry of entries) {
		const input = walkResolver(entry.input, VueResolver);
		for (const [key, value] of Object.entries(entry.options?._safe ? toSafeHeadInput(input) : input)) {
			const currentValue = islandHead[key];
			if (Array.isArray(currentValue)) currentValue.push(...value);
			else islandHead[key] = Array.isArray(value) ? [...value] : value;
		}
	}
	return islandHead;
}
function toInputValue(tag) {
	const value = {};
	for (const [name, prop] of Object.entries(tag.props)) value[name] = prop instanceof Set ? [...prop].join(" ") : prop instanceof Map ? [...prop].map(([property, propertyValue]) => `${property}:${propertyValue}`).join(";") : prop;
	if (tag.textContent !== void 0) value.textContent = tag.textContent;
	for (const key of TAG_CONFIG_KEYS) if (tag[key] !== void 0) value[key] = tag[key];
	return value;
}

// src/runtime/server/renderer/runtime.ts
/** The event to pass to application code and to the render hooks. */
function appEvent(event) {
	return event["~app"] ?? event;
}
function getRequestState(event) {
	return event.context.nuxt;
}

// src/runtime/server/renderer/url.ts
/**
* The fragment of a request URL, avoiding the lazy URL parse that reading `hash` triggers when
* there is none. A fragment is never sent over the wire, so it can only appear on a URL the
* server constructed itself.
*/
function urlHash(url) {
	return url.href.includes("#") ? url.hash : "";
}
const PAYLOAD_BUILD_ID_PARAM = "_b";
/** Parse a request path without treating a leading `//` as an authority. */
function parseRequestPath(path) {
	return new URL("http://localhost" + path);
}
/** The page route a `_payload.json` (or `_payload.js`) request renders, without the build id param. */
function payloadRequestToRoute(path, filename = "_payload.json") {
	const payloadURL = parseRequestPath(path);
	const url = payloadURL.pathname.slice(0, -`/${filename}`.length) || "/";
	payloadURL.searchParams.delete(PAYLOAD_BUILD_ID_PARAM);
	return url + payloadURL.search;
}
/** `url` with its path and query replaced by those of the request path `path`, keeping its origin. */
function withRequestPath(url, path) {
	const request = parseRequestPath(path);
	const target = new URL(url);
	target.pathname = request.pathname;
	target.search = request.search;
	return target;
}

/** Hand the error to the server runtime's error sink, which must never replace the error. */
async function captureError(runtime, event, error, tags) {
	try {
		await runtime.captureError?.(error, {
			event,
			tags
		});
	} catch {}
}

// src/runtime/server/renderer/app.ts
new Set(NUXT_PRERENDER_NO_SSR_ROUTES);
let appHeadOptions;
function createServerHead(withAppHead) {
	const options = withAppHead ? appHeadOptions ||= {
		...unheadOptions,
		init: [...unheadOptions.init || [], prepareHeadInput(appHead)]
	} : unheadOptions;
	return createHead(options);
}
function createSSRContext(options, event, withAppHead = false) {
	const url = event.url.pathname + event.url.search + urlHash(event.url);
	const ssrContext = {
		url,
		event: appEvent(event),
		runtimeConfig: options.runtimeConfig(event),
		noSSR: getRequestState(event)?.noSSR || (false),
		head: createServerHead(withAppHead),
		error: false,
		nuxt: void 0,
		payload: {},
		["~payloadReducers"]: Object.create(null),
		["~captureError"]: (error) => {
			captureError(options, event, error, ["async-data"]);
		},
		modules: /* @__PURE__ */ new Set()
	};
	return ssrContext;
}
/**
* Turn the response the renderer assembled into a web-standard `Response`, carrying the
* headers queued on the event alongside the ones the response names for itself.
*/
function returnRenderResponse(options, event, response) {
	const headers = new Headers(event.res.headers);
	for (const name in response.headers) headers.set(name, response.headers[name]);
	const init = {
		status: response.statusCode ?? event.res.status,
		statusText: response.statusMessage ?? event.res.statusText,
		headers
	};
	if (response.chunks) return options.createDocumentResponse ? options.createDocumentResponse(response.chunks, init) : options.createResponse(response.chunks.join(""), init);
	return options.createResponse(response.body ?? null, init);
}
function setSSRError(ssrContext, error) {
	ssrContext.error = true;
	ssrContext.payload = { error };
	ssrContext.url = error.url;
}

// src/runtime/server/renderer/cache.ts
function lazyCachedFunction(fn) {
	let res = null;
	return () => {
		if (res === null) res = fn().catch((err) => {
			res = null;
			throw err;
		});
		return res;
	};
}

// src/runtime/server/renderer/diagnostics.ts
const ansi = (open, close) => (s) => `\x1B[${open}m${s}\x1B[${close}m`;
const colors = {
	red: ansi(31, 39),
	yellow: ansi(33, 39),
	cyan: ansi(36, 39),
	gray: ansi(90, 39),
	bold: ansi(1, 22),
	dim: ansi(2, 22)
};
/**
* E8xxx
* SSR rendering diagnostics, sharing the range with the server runtime that
* hosts the renderer.
*/
const docsBase = (code) => `https://nuxt.com/docs/4.x/errors/${code.replace("NUXT_", "").toLowerCase()}`;
const rendererDiagnostics = /* #__PURE__ */ defineDiagnostics({
	docsBase,
	reporters: [/* @__PURE__ */ createConsoleReporter({ formatter: ansiFormatter(colors) } )],
	codes: {
		NUXT_E8001: {
			why: (p) => `\`render:html\` mutated \`body\`/\`bodyAppend\` while streaming (\`${p.path}\`). These fields are silently dropped because the body is about to stream.`,
			fix: "Use the `render:html:close` hook instead.",
			docs: false
		},
		NUXT_E8002: {
			why: (p) => `SSR streaming committed the response before render completed (\`${p.path}\`). The following mutations did not reach the client and were dropped:\n  - ${p.mutations}`,
			fix: (p) => `Move the mutation into a plugin (which runs before the shell is flushed), or opt this route out of streaming with \`routeRules: { '${p.path}': { streaming: false } }\` or the \`render:route\` hook.`,
			docs: false
		},
		NUXT_E8004: {
			why: "The server bundle is not available.",
			fix: "Ensure the Nuxt build completed successfully and the server entry was emitted by your builder.",
			docs: false
		},
		NUXT_E8006: {
			why: (p) => `The payload for \`${p.path}\` is ${p.size}, which will increase the page size and slow down hydration.${p.keys ? ` Largest payload keys:\n  - ${p.keys}` : ""}`,
			fix: "Use the `pick` or `transform` options of `useAsyncData`/`useFetch` to strip out data the client does not need.",
			docs: false
		},
		NUXT_E8007: {
			why: (p) => `\`${p.path}\` relies on client-side JavaScript, but \`features.noScripts: 'production'\` will strip scripts from this route in production:\n  - ${p.reasons}`,
			fix: "Remove the client-side dependency from this route, or scope script stripping with the `noScripts` route rule instead of enabling it globally."
		},
		NUXT_E8009: {
			why: (p) => `A page error interrupted the stream for \`${p.path}\`, and ${p.what} also failed while rendering the error response.\n  ${p.cause}`,
			fix: "Fix the page error first. If it keeps happening, report the failure below - the browser will show a blank or partial page instead of the error page."
		}
	}
});
/** Diagnostics reported only while prerendering. */
/* #__PURE__ */ defineDiagnostics({
	docsBase,
	reporters: [/* @__PURE__ */ createConsoleReporter({ formatter: ansiFormatter(colors) } )],
	codes: {
		NUXT_E8015: {
			why: (p) => `\`${p.path}\` was read while prerendering, but it is required and \`${p.env}\` is not set.`,
			fix: "Set the environment variable when prerendering, or make the value optional in its schema. The server will not start without it.",
			docs: false
		},
		NUXT_E8018: {
			why: (p) => `\`${p.url}\` was requested while it was already being prerendered (${p.chain}), so the request failed with \`508 Loop Detected\`.`,
			fix: "Check for `useFetch` or `$fetch` calls that target the page being rendered, for example from a middleware or layout that runs on every page.",
			docs: false
		},
		NUXT_E8019: {
			why: (p) => `The island \`${p.url}\` was requested while it was already being prerendered (${p.chain}), so the request failed with \`508 Loop Detected\`.`,
			fix: "Check for a server component that renders itself with the same props, directly or through another server component.",
			docs: false
		}
	}
});

// src/runtime/server/renderer/build-files.ts
const APP_ROOT_OPEN_TAG = `<${appRootTag}${propsToString(appRootAttrs)}>`;
const APP_ROOT_CLOSE_TAG = `</${appRootTag}>`;
const getServerEntry = () => Promise.resolve().then(function () { return entry; }).then((r) => r.default || r);
const getClientManifest = () => Promise.resolve().then(function () { return manifest$1; }).then((r) => r.default || r).then((r) => typeof r === "function" ? r() : r);
/** Load the build artifacts for a set of renderer options, caching each of them on the returned object. */
function createBuildFiles(options) {
	const buildAssetsURL = (...path) => options.buildAssetsURL(...path);
	const getSSRRenderer = lazyCachedFunction(async () => {
		const createSSRApp = await getServerEntry();
		if (!createSSRApp) throw rendererDiagnostics.NUXT_E8004();
		const precomputed = void 0 ;
		const renderer = createRenderer(createSSRApp, {
			precomputed,
			manifest: await getClientManifest() ,
			renderToString,
			buildAssetsURL
		});
		async function renderToString(input, context = {}) {
			const chunks = await renderToChunks(input, context);
			let html = APP_ROOT_OPEN_TAG;
			for (const chunk of chunks) html += chunk;
			html += APP_ROOT_CLOSE_TAG;
			chunks.unshift(APP_ROOT_OPEN_TAG);
			chunks.push(APP_ROOT_CLOSE_TAG);
			context["~htmlChunks"] = chunks;
			if (process.env.NUXT_VITE_NODE_OPTIONS) renderer.rendererContext.updateManifest(await getClientManifest());
			return html;
		}
		return renderer;
	});
	const getSPARenderer = lazyCachedFunction(async () => {
		const precomputed = void 0 ;
		const template = renderSPATemplate();
		const renderer = createRenderer(() => () => {}, {
			precomputed,
			manifest: await getClientManifest() ,
			renderToString: () => template,
			buildAssetsURL
		});
		const result = await renderer.renderToString({});
		const renderToString = (ssrContext) => {
			const config = ssrContext.runtimeConfig;
			ssrContext.modules ||= /* @__PURE__ */ new Set();
			ssrContext.payload.serverRendered = false;
			ssrContext.config = {
				public: config.public,
				app: config.app
			};
			return Promise.resolve(result);
		};
		return {
			rendererContext: renderer.rendererContext,
			renderToString
		};
	});
	return {
		getRenderer: (ssrContext) => ssrContext.noSSR ? getSPARenderer() : getSSRRenderer(),
		getSSRRenderer,
		getServerApp: lazyCachedFunction(getServerEntry)
	};
}
/** Render through Vue's simple stream so the markup is kept as the chunks Vue produced. */
function renderToChunks(input, context) {
	return new Promise((resolve, reject) => {
		const chunks = [];
		renderToSimpleStream(input, context, {
			push(chunk) {
				if (chunk === null) resolve(chunks);
				else chunks.push(chunk);
			},
			destroy: reject
		});
	});
}
function renderSPATemplate() {
	{
		`<${appSpaLoaderTag}${propsToString(appSpaLoaderAttrs)}>`;
		return APP_ROOT_OPEN_TAG + APP_ROOT_CLOSE_TAG + ("");
	}
}
const getSSRStyles = lazyCachedFunction(() => Promise.resolve().then(function () { return styles$1; }).then((r) => r.default || r));

// src/runtime/server/renderer/inline-styles.ts
async function renderInlineStyles(usedModules) {
	const [, styles] = await renderSplitInlineStyles(usedModules, []);
	return styles;
}
function loadStyles(loader) {
	return loader();
}
async function renderSplitInlineStyles(usedModules, entryModules) {
	const styleMap = await getSSRStyles();
	const entry = new Set(entryModules);
	const pending = [];
	for (const mod of usedModules) if (mod in styleMap && styleMap[mod]) {
		const styles = loadStyles(styleMap[mod]);
		pending.push(Array.isArray(styles) ? [entry.has(mod), styles] : styles.then((styles) => [entry.has(mod), styles]));
	}
	const results = await Promise.all(pending);
	const entryStyles = new Set(results.flatMap(([isEntry, styles]) => isEntry ? styles : []));
	const restStyles = new Set(results.flatMap(([isEntry, styles]) => isEntry ? [] : styles.filter((style) => !entryStyles.has(style))));
	return [toStyles(entryStyles), toStyles(restStyles)];
}
function toStyles(styles) {
	return Array.from(styles).map((style) => ({ innerHTML: style }));
}

// src/runtime/server/renderer/islands.ts
const ROOT_NODE_REGEX = new RegExp(`^<${appRootTag}[^>]*>([\\s\\S]*)<\\/${appRootTag}>$`);
/**
* remove the root node from the html body
*/
function getServerComponentHTML(body) {
	return body.match(ROOT_NODE_REGEX)?.[1] || body;
}
const SSR_ISLAND_TELEPORT_MARKER = /^uid=([^;]*);(slot|client)=(.*)$/;
const SSR_CLIENT_SLOT_MARKER = /^island-slot=([^;]*);(.*)$/;
function getSlotIslandResponse(ssrContext) {
	if (!ssrContext.islandContext || !Object.keys(ssrContext.islandContext.slots).length) return;
	const response = {};
	for (const [name, slot] of Object.entries(ssrContext.islandContext.slots)) response[name] = {
		...slot,
		fallback: ssrContext.teleports?.[`island-fallback=${name}`]
	};
	return response;
}
function getClientIslandResponse(ssrContext) {
	if (!ssrContext.islandContext || !Object.keys(ssrContext.islandContext.components).length) return;
	const teleports = ssrContext.teleports ?? {};
	const clientTeleports = /* @__PURE__ */ new Map();
	const slotTeleports = /* @__PURE__ */ new Map();
	for (const key in teleports) {
		const [, , kind, componentUid] = key.match(SSR_ISLAND_TELEPORT_MARKER) ?? [];
		if (kind === "client") {
			if (!clientTeleports.has(componentUid)) clientTeleports.set(componentUid, teleports[key]);
			continue;
		}
		const [, id, slot] = key.match(SSR_CLIENT_SLOT_MARKER) ?? [];
		if (!slot) continue;
		const slots = slotTeleports.get(id) ?? {};
		slots[slot] = teleports[key];
		slotTeleports.set(id, slots);
	}
	const response = {};
	for (const [clientUid, component] of Object.entries(ssrContext.islandContext.components)) response[clientUid] = {
		...component,
		html: withoutTeleportAnchor(teleports[clientUid]) || withoutTeleportAnchor(clientTeleports.get(clientUid)),
		slots: slotTeleports.get(clientUid) ?? {}
	};
	return response;
}
/** Remove the teleport anchor to avoid hydration issues. */
function withoutTeleportAnchor(html) {
	return html?.replaceAll("<!--teleport start anchor-->", "") || "";
}
const ISLAND_TELEPORT_ANCHOR_RE = / data-island-uid="([^"]*)" data-island-(component|slot)="([^"]*)"[^>]*>/g;
function replaceIslandTeleports(ssrContext, html) {
	const { teleports, islandContext } = ssrContext;
	if (islandContext || !teleports) return html;
	const contentsByAnchor = /* @__PURE__ */ new Map();
	const uids = /* @__PURE__ */ new Set();
	for (const key in teleports) {
		const [, uid, kind, name] = key.match(SSR_ISLAND_TELEPORT_MARKER) ?? [];
		if (!uid || !name) continue;
		contentsByAnchor.set(`${uid};${kind === "slot" ? "slot" : "component"};${name}`, teleports[key]);
		uids.add(uid);
	}
	if (!contentsByAnchor.size) return html;
	const stitch = (html) => {
		const anchorRE = new RegExp(ISLAND_TELEPORT_ANCHOR_RE);
		let out = "";
		let cursor = 0;
		let m;
		while (contentsByAnchor.size && (m = anchorRE.exec(html))) {
			if (!uids.has(m[1])) continue;
			const anchor = `${m[1]};${m[2]};${m[3]}`;
			const content = contentsByAnchor.get(anchor);
			if (content === void 0) continue;
			contentsByAnchor.delete(anchor);
			const end = m.index + m[0].length;
			out += html.slice(cursor, end) + stitch(content);
			cursor = end;
		}
		return cursor ? out + html.slice(cursor) : html;
	};
	return stitch(html);
}

// src/runtime/server/renderer/dev-css.ts
const QUERY_RE = /\?.*$/;
const LEADING_RELATIVE_RE = /^(?:\.\.?\/)+/;
/**
* Whether a dev stylesheet belongs to one of the modules a render actually used.
*
* The dev CSS set is the builder's whole module graph, not a per-request subset, so
* consumers that must not leak unrelated styles (islands) narrow it with the modules
* Vue registered during their own render.
*/
function isStyleOfModule(file, modules) {
	const path = file.replace(QUERY_RE, "");
	for (const mod of modules) {
		const normalized = mod.replace(LEADING_RELATIVE_RE, "");
		if (normalized && (path === normalized || path.endsWith("/" + normalized))) return true;
	}
	return false;
}

const plugins = [];

// src/runtime/server/renderer/plugins.ts
/** Fresh hooks with every renderer plugin registered on them, or `undefined` when there are none. */
function createRendererPluginHooks() {
	if (!plugins.length) return;
	const hooks = new HookableCore();
	const context = { hooks: { hook: hooks.hook.bind(hooks) } };
	for (const plugin of plugins) plugin(context);
	return hooks;
}

// src/runtime/server/renderer/instance.ts
/**
* Create the renderer state for a set of options, calling each renderer plugin with the
* hooks of the new renderer.
*
* Called by `createNuxtRenderer()`; call it directly only to render against the same
* artifacts as a renderer created elsewhere (an island handler sharing the server bundle
* loaded for page renders), and pass the result to `createNuxtRenderer()`.
*/
function createRendererInstance(options) {
	return {
		options,
		hooks: createRendererHooks(options),
		...createBuildFiles(options)
	};
}
function createRendererHooks(options) {
	const own = createRendererPluginHooks();
	if (!own) return { callHook: (name, ...args) => options.hooks().callHook(name, ...args) };
	const pluginEvent = options.pluginEvent;
	return { callHook(name, ...args) {
		const [context, extra] = args;
		const pluginArgs = pluginEvent ? [context, {
			...extra,
			event: pluginEvent(extra.event)
		}] : args;
		const result = own.callHook(name, ...pluginArgs);
		if (result instanceof Promise) return result.then(() => options.hooks().callHook(name, ...args));
		return options.hooks().callHook(name, ...args);
	} };
}

// src/runtime/utils/response.ts
/**
* The response the renderer builds, keeping its body as the renderer produced it.
*
* A real `Response` turns every body into a `ReadableStream`, which would send a rendered
* document as a chunked stream where nitro sends the string it was given. The renderer only
* reads the fields below back, so this describes just those.
*/
var NodeRenderResponse = class {
	body;
	status;
	statusText;
	headers;
	/** The rendered document as ordered chunks, which the render handler encodes in place of `body`. */
	chunks;
	constructor(body, init) {
		this.body = body;
		this.status = init?.status || 200;
		this.statusText = init?.statusText || "";
		this.headers = init?.headers instanceof Headers ? init.headers : new Headers(init?.headers);
	}
};
/**
* The headers of a node response as the record nitro's `render:response` hook passes,
* read from and written to the node response itself. `set-cookie` is omitted, as it
* cannot be represented as one string. The proxy target is kept as a snapshot for
* `util.inspect`, which bypasses the traps.
*/
function createResponseHeaderRecord(res) {
	const read = (name) => {
		if (typeof name !== "string" || name.toLowerCase() === "set-cookie") return;
		const value = res.getHeader(name);
		if (value === void 0) return;
		return Array.isArray(value) ? value.join(", ") : String(value);
	};
	const snapshot = {};
	const sync = (name) => {
		const value = read(name);
		if (value === void 0) delete snapshot[name.toLowerCase()];
		else snapshot[name.toLowerCase()] = value;
	};
	for (const name of res.getHeaderNames()) sync(name);
	return new Proxy(snapshot, {
		get: (_, name) => read(name),
		has: (_, name) => read(name) !== void 0,
		set(_, name, value) {
			if (typeof name === "string") {
				if (value === void 0 || value === null) res.removeHeader(name);
				else res.setHeader(name, value);
				sync(name);
			}
			return true;
		},
		deleteProperty(_, name) {
			if (typeof name === "string") {
				res.removeHeader(name);
				sync(name);
			}
			return true;
		},
		ownKeys: () => res.getHeaderNames().filter((name) => name !== "set-cookie"),
		getOwnPropertyDescriptor(_, name) {
			const value = read(name);
			return value === void 0 ? void 0 : {
				value,
				writable: true,
				enumerable: true,
				configurable: true
			};
		}
	});
}

// src/runtime/utils/renderer/options.ts
globalThis.__buildAssetsURL = buildAssetsURL;
globalThis.__publicAssetsURL = publicAssetsURL;
/** The capabilities a nitropack v2 host provides to the Nuxt renderer. */
const rendererOptions = {
	runtimeConfig: (event) => useRuntimeConfig$1(appEvent(event)),
	buildAssetsURL,
	publicAssetsURL,
	getRouteRules: (event) => getRouteRules$1(appEvent(event)),
	hooks: () => useNitroApp().hooks,
	pluginEvent: (event) => toPortableEvent(event),
	createResponse: (body, init) => new NodeRenderResponse(body, init),
	createDocumentResponse: (chunks, init) => Object.assign(new NodeRenderResponse(null, init), { chunks }),
	createError: (init) => createError$1({
		statusCode: init.status,
		statusMessage: init.statusText,
		message: init.statusText,
		data: init.data
	}),
	writeEarlyHints: (event, hints) => writeEarlyHints(appEvent(event), hints.link),
	onRenderSuccess: (event) => {
		Promise.resolve().then(function () { return errorChannel$1; }).then(({ clearErrorReport }) => clearErrorReport(event.url)).catch(() => {});
	} ,
	prerender: void 0
};
{
	rendererOptions.onDevError = (error, event, options) => Promise.resolve().then(function () { return errorChannel$1; }).then(({ observeDevError }) => observeDevError(error, appEvent(event), options));
	rendererOptions.renderDevBadge = (event, nonce) => Promise.resolve().then(function () { return errorChannel$1; }).then(({ renderDevBadge }) => renderDevBadge(appEvent(event), nonce));
}
/**
* The renderer the page and island handlers share, so that both render against a single
* load of the server bundle and its manifest.
*/
const rendererInstance = createRendererInstance(rendererOptions);

// src/runtime/handlers/island.ts
const ISLAND_SUFFIX_RE = /\.json(?:\?.*)?$/;
const URL_DOT_SEGMENT_RE = /(?:^|\/)(?:\.|%2e){1,2}(?:\/|$)/i;
const URL_SEARCH_RE = /[?#][\s\S]*$/;
const handler$1 = defineEventHandler$1(async (event) => {
	setResponseHeaders(event, {
		"content-type": "application/json;charset=utf-8",
		"x-powered-by": "Nuxt"
	});
	return toResponse(event, await renderIsland(event));
});
function toResponse(event, result) {
	return "raw" in result ? returnIslandResponse(event, result.raw) : result;
}
async function renderIsland(event) {
	const islandContext = await getIslandContext(event);
	const ssrContext = {
		...createSSRContext(rendererInstance.options, toRequestEvent(event)),
		islandContext,
		noSSR: false,
		url: islandContext.url
	};
	const renderer = await rendererInstance.getSSRRenderer();
	const renderResult = await (renderer.renderToString(ssrContext)).catch(async (err) => {
		if (ssrContext["~renderResponse"] && err?.message === "skipping render") return {};
		await ssrContext.nuxt?.hooks.callHook("app:error", err);
		throw err;
	});
	await ssrContext.nuxt?.hooks.callHook("app:rendered", {
		ssrContext,
		renderResult
	});
	if (ssrContext["~renderResponse"]) {
		const response = ssrContext["~renderResponse"];
		if (response.statusCode && response.statusCode >= 400) throw createError$1({
			statusCode: response.statusCode,
			statusMessage: response.statusMessage
		});
		return { raw: response };
	}
	if (ssrContext.payload?.error) throw ssrContext.payload.error;
	const inlinedStyles = await renderInlineStyles(ssrContext.modules ?? []);
	if (inlinedStyles.length) ssrContext.head.push({ style: inlinedStyles });
	{
		const { styles } = getRequestDependencies(ssrContext, renderer.rendererContext);
		const link = [];
		const modules = ssrContext.modules ?? [];
		for (const resource of Object.values(styles)) {
			if ("inline" in getQuery$1(resource.file)) continue;
			if (isStyleOfModule(resource.file, modules)) link.push({
				rel: "stylesheet",
				href: renderer.rendererContext.buildAssetsURL(resource.file),
				crossorigin: ""
			});
		}
		if (link.length) ssrContext.head.push({ link });
	}
	const islandResponse = {
		id: islandContext.id,
		head: mergeIslandHead(ssrContext.head.entries.values()),
		html: getServerComponentHTML(renderResult.html),
		components: getClientIslandResponse(ssrContext),
		slots: getSlotIslandResponse(ssrContext)
	};
	await rendererInstance.hooks.callHook("render:island", islandResponse, {
		event,
		islandContext
	});
	return islandResponse;
}
function returnIslandResponse(event, response) {
	for (const header in response.headers || {}) setResponseHeader(event, header, response.headers[header]);
	if (response.statusCode) setResponseStatus(event, response.statusCode, response.statusMessage);
	return response.body;
}
const ISLAND_PATH_PREFIX = "/__nuxt_island/";
const VALID_COMPONENT_NAME_RE = /^[a-z][\w.-]*$/i;
async function drainBody(event) {
	const stream = getRequestWebStream(event);
	if (!stream) return;
	const reader = stream.getReader();
	try {
		for (;;) {
			const { done } = await reader.read();
			if (done) break;
		}
	} finally {
		reader.releaseLock();
	}
}
async function readGuardedIslandBody(event) {
	const contentLength = Number(getRequestHeader$1(event, "content-length"));
	if (contentLength > 65536) {
		if (contentLength <= 4194304) await drainBody(event);
		throw createError$1({
			statusCode: 413,
			statusMessage: "Island request body too large"
		});
	}
	let received = 0;
	let raw = "";
	let overflowed = false;
	const stream = getRequestWebStream(event);
	if (stream) {
		const decoder = new TextDecoder();
		const reader = stream.getReader();
		try {
			for (;;) {
				const { done, value } = await reader.read();
				if (done) break;
				received += value.byteLength;
				if (received > 65536) {
					overflowed = true;
					continue;
				}
				raw += decoder.decode(value, { stream: true });
			}
		} finally {
			reader.releaseLock();
		}
		raw += decoder.decode();
	}
	if (overflowed) throw createError$1({
		statusCode: 413,
		statusMessage: "Island request body too large"
	});
	if (!raw) return {};
	if (exceedsMaxDepth(raw)) throw createError$1({
		statusCode: 400,
		statusMessage: "Island request body too deeply nested"
	});
	return destr$1(raw) || {};
}
async function getIslandContext(event) {
	let url = event.path || "";
	url.replace(/\?.*$/, "");
	if (!url.startsWith(ISLAND_PATH_PREFIX)) throw createError$1({
		statusCode: 400,
		statusMessage: "Invalid island request path"
	});
	const componentParts = url.substring(15).replace(ISLAND_SUFFIX_RE, "").split("_");
	const hashId = componentParts.length > 1 ? componentParts.pop() : void 0;
	const componentName = componentParts.join("_");
	if (!componentName || !VALID_COMPONENT_NAME_RE.test(componentName)) throw createError$1({
		statusCode: 400,
		statusMessage: "Invalid island component name"
	});
	const rawContext = event.method === "GET" ? getQuery$2(event) : await readGuardedIslandBody(event);
	const serializedProps = typeof rawContext?.props === "string" ? rawContext.props : "{}";
	if (exceedsMaxBytes(serializedProps)) throw createError$1({
		statusCode: 413,
		statusMessage: "Island request props too large"
	});
	if (exceedsMaxDepth(serializedProps)) throw createError$1({
		statusCode: 400,
		statusMessage: "Island request props too deeply nested"
	});
	const clientContext = {};
	if (rawContext && typeof rawContext === "object") {
		for (const key in rawContext) if (key !== "props") clientContext[key] = rawContext[key];
	}
	const parsed = destr$1(serializedProps);
	if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) throw createError$1({
		statusCode: 400,
		statusMessage: "Invalid island request props"
	});
	const parsedProps = filterIslandProps(parsed);
	const expectedHash = getIslandHash({
		name: componentName,
		props: parsedProps,
		context: clientContext
	});
	if (!hashId || hashId !== expectedHash) throw createError$1({
		statusCode: 400,
		statusMessage: "Invalid island request hash"
	});
	const renderURL = typeof rawContext?.url === "string" ? rawContext.url : "/";
	if (URL_DOT_SEGMENT_RE.test(renderURL.replace(URL_SEARCH_RE, ""))) throw createError$1({
		statusCode: 400,
		statusMessage: "Invalid island request url"
	});
	return {
		url: renderURL,
		id: hashId,
		name: componentName,
		props: parsedProps,
		slots: {},
		components: {}
	};
}

const _lazy_bpkFsz = () => Promise.resolve().then(function () { return llms_txt_get$1; });
const _lazy_Ay9dK_ = () => Promise.resolve().then(function () { return renderer$1; });
const _lazy_r1tCHV = () => Promise.resolve().then(function () { return errorChannel; });
const _lazy_AMOJmW = () => Promise.resolve().then(function () { return sitemap_xml$1; });

const handlers = [
  { route: '', handler: _oqEya_, lazy: false, middleware: true, method: undefined },
  { route: '/llms.txt', handler: _lazy_bpkFsz, lazy: true, middleware: false, method: "get" },
  { route: '/__nuxt_error', handler: _lazy_Ay9dK_, lazy: true, middleware: false, method: undefined },
  { route: '/__nuxt_dev__/error/**', handler: _lazy_r1tCHV, lazy: true, middleware: false, method: undefined },
  { route: '/robots.txt', handler: _Kejy2C, lazy: false, middleware: false, method: undefined },
  { route: '', handler: _gWG50y, lazy: false, middleware: true, method: undefined },
  { route: '/__robots__/debug.json', handler: _pRc4H3, lazy: false, middleware: false, method: undefined },
  { route: '/__robots__/debug-path.json', handler: _3AasT6, lazy: false, middleware: false, method: undefined },
  { route: '/__robots__/debug-production.json', handler: _5jgL9Y, lazy: false, middleware: false, method: undefined },
  { route: '/__sitemap__/debug.json', handler: _K8FndB, lazy: false, middleware: false, method: undefined },
  { route: '/__sitemap__/debug-production.json', handler: _rwh0Rx, lazy: false, middleware: false, method: undefined },
  { route: '/sitemap.xml', handler: _lazy_AMOJmW, lazy: true, middleware: false, method: undefined },
  { route: '/__schema-org__/debug.json', handler: _Sh5HuB, lazy: false, middleware: false, method: undefined },
  { route: '', handler: _xP5VLQ, lazy: false, middleware: true, method: undefined },
  { route: '/__nuxt-seo-utils/debug.json', handler: _d5uuXm, lazy: false, middleware: false, method: undefined },
  { route: '', handler: _qZMpYC, lazy: false, middleware: true, method: undefined },
  { route: '/__site-config__/debug.json', handler: _wYhgWo, lazy: false, middleware: false, method: undefined },
  { route: '/__nuxt-seo__/setup.json', handler: _5MfhBp, lazy: false, middleware: false, method: undefined },
  { route: '/__nuxt_island/**', handler: handler$1, lazy: false, middleware: false, method: undefined },
  { route: '/**', handler: _lazy_Ay9dK_, lazy: true, middleware: false, method: undefined }
];

function createNitroApp() {
  const config = useRuntimeConfig$1();
  const hooks = createHooks();
  const captureError = (error, context = {}) => {
    const promise = hooks.callHookParallel("error", error, context).catch((error_) => {
      console.error("Error while capturing another error", error_);
    });
    if (context.event && isEvent(context.event)) {
      const errors = context.event.context.nitro?.errors;
      if (errors) {
        errors.push({ error, context });
      }
      if (context.event.waitUntil) {
        context.event.waitUntil(promise);
      }
    }
  };
  const h3App = createApp({
    debug: destr(true),
    onError: (error, event) => {
      captureError(error, { event, tags: ["request"] });
      return errorHandler(error, event);
    },
    onRequest: async (event) => {
      event.context.nitro = event.context.nitro || { errors: [] };
      const fetchContext = event.node.req?.__unenv__;
      if (fetchContext?._platform) {
        event.context = {
          _platform: fetchContext?._platform,
          // #3335
          ...fetchContext._platform,
          ...event.context
        };
      }
      if (!event.context.waitUntil && fetchContext?.waitUntil) {
        event.context.waitUntil = fetchContext.waitUntil;
      }
      event.fetch = (req, init) => fetchWithEvent$2(event, req, init, { fetch: localFetch });
      event.$fetch = (req, init) => fetchWithEvent$2(event, req, init, {
        fetch: $fetch
      });
      event.waitUntil = (promise) => {
        if (!event.context.nitro._waitUntilPromises) {
          event.context.nitro._waitUntilPromises = [];
        }
        event.context.nitro._waitUntilPromises.push(promise);
        if (event.context.waitUntil) {
          event.context.waitUntil(promise);
        }
      };
      event.captureError = (error, context) => {
        captureError(error, { event, ...context });
      };
      await nitroApp$1.hooks.callHook("request", event).catch((error) => {
        captureError(error, { event, tags: ["request"] });
      });
    },
    onBeforeResponse: async (event, response) => {
      await nitroApp$1.hooks.callHook("beforeResponse", event, response).catch((error) => {
        captureError(error, { event, tags: ["request", "response"] });
      });
    },
    onAfterResponse: async (event, response) => {
      await nitroApp$1.hooks.callHook("afterResponse", event, response).catch((error) => {
        captureError(error, { event, tags: ["request", "response"] });
      });
    }
  });
  const router = createRouter$1({
    preemptive: true
  });
  const nodeHandler = toNodeListener(h3App);
  const localCall = (aRequest) => callNodeRequestHandler(
    nodeHandler,
    aRequest
  );
  const localFetch = (input, init) => {
    if (!input.toString().startsWith("/")) {
      return globalThis.fetch(input, init);
    }
    return fetchNodeRequestHandler(
      nodeHandler,
      input,
      init
    ).then((response) => normalizeFetchResponse(response));
  };
  const $fetch = createFetch({
    fetch: localFetch,
    Headers: Headers$1,
    defaults: { baseURL: config.app.baseURL }
  });
  globalThis.$fetch = $fetch;
  h3App.use(createRouteRulesHandler({ localFetch }));
  const hasCacheRules = Object.values(config.nitro.routeRules || {}).some(
    (rule) => rule.cache
  );
  for (const h of handlers) {
    let handler = h.lazy ? lazyEventHandler(h.handler) : h.handler;
    if (h.middleware || !h.route) {
      const middlewareBase = (config.app.baseURL + (h.route || "/")).replace(
        /\/+/g,
        "/"
      );
      h3App.use(middlewareBase, handler);
    } else {
      if (hasCacheRules) {
        handler = withRouteRulesCache(handler);
      }
      router.use(h.route, handler, h.method);
    }
  }
  h3App.use(config.app.baseURL, router.handler);
  const app = {
    hooks,
    h3App,
    router,
    localCall,
    localFetch,
    captureError
  };
  return app;
}
function withRouteRulesCache(handler) {
  const cachedHandlers = /* @__PURE__ */ new Map();
  const _handler = eventHandler((event) => {
    const cacheRule = getRouteCacheRule(event);
    if (!cacheRule) {
      return handler(event);
    }
    const key = JSON.stringify(cacheRule);
    let cachedHandler = cachedHandlers.get(key);
    if (!cachedHandler) {
      cachedHandler = cachedEventHandler(handler, {
        group: "nitro/routes",
        ...cacheRule
      });
      cachedHandlers.set(key, cachedHandler);
    }
    return cachedHandler(event);
  });
  if (handler.__resolve__) {
    _handler.__resolve__ = handler.__resolve__;
  }
  if (handler.__websocket__) {
    _handler.__websocket__ = handler.__websocket__;
  }
  return _handler;
}
function runNitroPlugins(nitroApp2) {
  for (const plugin of plugins$1) {
    try {
      plugin(nitroApp2);
    } catch (error) {
      nitroApp2.captureError(error, { tags: ["plugin"] });
      throw error;
    }
  }
}
const nitroApp$1 = createNitroApp();
function useNitroApp() {
  return nitroApp$1;
}
runNitroPlugins(nitroApp$1);

function defineNitroPlugin(def) {
  return def;
}

function defineRenderHandler(render) {
  const runtimeConfig = useRuntimeConfig$1();
  return eventHandler(async (event) => {
    const nitroApp = useNitroApp();
    const ctx = { event, render, response: void 0 };
    await nitroApp.hooks.callHook("render:before", ctx);
    if (!ctx.response) {
      if (event.path === `${runtimeConfig.app.baseURL}favicon.ico`) {
        setResponseHeader(event, "Content-Type", "image/x-icon");
        return send(
          event,
          "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
        );
      }
      ctx.response = await ctx.render(event);
      if (!ctx.response) {
        const _currentStatus = getResponseStatus$1(event);
        setResponseStatus(event, _currentStatus === 200 ? 500 : _currentStatus);
        return send(
          event,
          "No response returned from render handler: " + event.path
        );
      }
    }
    await nitroApp.hooks.callHook("render:response", ctx.response, ctx);
    if (ctx.response.headers) {
      setResponseHeaders(event, ctx.response.headers);
    }
    if (ctx.response.statusCode || ctx.response.statusMessage) {
      setResponseStatus(
        event,
        ctx.response.statusCode,
        ctx.response.statusMessage
      );
    }
    return ctx.response.body;
  });
}

const scheduledTasks = false;

const tasks = {
  
};

const __runningTasks__ = {};
async function runTask(name, {
  payload = {},
  context = {}
} = {}) {
  if (__runningTasks__[name]) {
    return __runningTasks__[name];
  }
  if (!(name in tasks)) {
    throw createError$1({
      message: `Task \`${name}\` is not available!`,
      statusCode: 404
    });
  }
  if (!tasks[name].resolve) {
    throw createError$1({
      message: `Task \`${name}\` is not implemented!`,
      statusCode: 501
    });
  }
  const handler = await tasks[name].resolve();
  const taskEvent = { name, payload, context };
  __runningTasks__[name] = handler.run(taskEvent);
  try {
    const res = await __runningTasks__[name];
    return res;
  } finally {
    delete __runningTasks__[name];
  }
}

if (!globalThis.crypto) {
  globalThis.crypto = nodeCrypto.webcrypto;
}
const { NITRO_NO_UNIX_SOCKET, NITRO_DEV_WORKER_ID } = process.env;
trapUnhandledNodeErrors();
parentPort?.on("message", (msg) => {
  if (msg && msg.event === "shutdown") {
    shutdown();
  }
});
const nitroApp = useNitroApp();
const server = new Server(toNodeListener(nitroApp.h3App));
let listener;
const upgradedSockets = /* @__PURE__ */ new Set();
listen().catch(() => listen(
  true
  /* use random port */
)).catch((error) => {
  console.error("Dev worker failed to listen:", error);
  return shutdown();
});
nitroApp.router.get(
  "/_nitro/tasks",
  defineEventHandler$1(async (event) => {
    const _tasks = await Promise.all(
      Object.entries(tasks).map(async ([name, task]) => {
        const _task = await task.resolve?.();
        return [name, { description: _task?.meta?.description }];
      })
    );
    return {
      tasks: Object.fromEntries(_tasks),
      scheduledTasks
    };
  })
);
nitroApp.router.use(
  "/_nitro/tasks/:name",
  defineEventHandler$1(async (event) => {
    const name = getRouterParam(event, "name");
    const payload = {
      ...getQuery$2(event),
      ...await readBody(event).then((r) => r?.payload).catch(() => ({}))
    };
    return await runTask(name, { payload });
  })
);
function listen(useRandomPort = Boolean(
  NITRO_NO_UNIX_SOCKET || process.versions.webcontainer || "Bun" in globalThis && process.platform === "win32"
)) {
  return new Promise((resolve, reject) => {
    try {
      const onListen = () => {
        const address = server.address();
        parentPort?.postMessage({
          event: "listen",
          address: typeof address === "string" ? { socketPath: address } : { host: "127.0.0.1", port: address?.port }
        });
        resolve();
      };
      listener = useRandomPort ? server.listen(0, "127.0.0.1", onListen) : server.listen(getSocketAddress(), onListen);
    } catch (error) {
      reject(error);
    }
  });
}
function getSocketAddress() {
  const socketName = `nitro-worker-${process.pid}-${threadId}-${NITRO_DEV_WORKER_ID}-${Math.round(Math.random() * 1e4)}.sock`;
  if (process.platform === "win32") {
    return join(String.raw`\\.\pipe`, socketName);
  }
  if (process.platform === "linux") {
    const nodeMajor = Number.parseInt(process.versions.node.split(".")[0], 10);
    if (nodeMajor >= 20) {
      return `\0${socketName}`;
    }
  }
  return join(tmpdir(), socketName);
}
async function shutdown() {
  server.closeAllConnections?.();
  for (const socket of upgradedSockets) {
    socket.destroy();
  }
  await Promise.all([
    new Promise((resolve) => listener?.close(resolve)),
    nitroApp.hooks.callHook("close").catch(console.error)
  ]);
  parentPort?.postMessage({ event: "exit" });
}

const errorChannel$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  ERROR_CHANNEL_BROADCAST: ERROR_CHANNEL_BROADCAST,
  ERROR_CHANNEL_ENV: ERROR_CHANNEL_ENV,
  clearErrorReport: clearErrorReport,
  createErrorReport: createErrorReport,
  getErrorChannelPath: getErrorChannelPath,
  observeDevError: observeDevError,
  publishDevLog: publishDevLog,
  publishDevProgress: publishDevProgress,
  publishErrorReport: publishErrorReport,
  renderDevBadge: renderDevBadge$1,
  serializeErrorCause: serializeErrorCause,
  shouldForwardReports: shouldForwardReports,
  useErrorChannel: useErrorChannel
}, Symbol.toStringTag, { value: 'Module' }));

// src/runtime/server/renderer/error-template.ts
const _messages = {
	"appName": "Nuxt",
	"status": 500,
	"statusText": "Internal server error",
	"description": "This page is temporarily unavailable.",
	"refresh": "Refresh this page"
};
const template = (messages) => {
	messages = {
		..._messages,
		...messages
	};
	return "<!DOCTYPE html><html lang=\"en\"><head><title>" + escapeHtml(messages.status) + " - " + escapeHtml(messages.statusText) + " | " + escapeHtml(messages.appName) + "</title><meta charset=\"utf-8\"><meta content=\"width=device-width,initial-scale=1,minimum-scale=1\" name=\"viewport\"><style>*,:after,:before{box-sizing:border-box;border-style:solid;border-width:0;border-color:var(--un-default-border-color,#e5e7eb);--un-rotate:0;--un-rotate-x:0;--un-rotate-y:0;--un-rotate-z:0;--un-scale-x:1;--un-scale-y:1;--un-scale-z:1;--un-skew-x:0;--un-skew-y:0;--un-translate-x:0;--un-translate-y:0;--un-translate-z:0;--un-pan-x: ;--un-pan-y: ;--un-pinch-zoom: ;--un-scroll-snap-strictness:proximity;--un-ordinal: ;--un-slashed-zero: ;--un-numeric-figure: ;--un-numeric-spacing: ;--un-numeric-fraction: ;--un-border-spacing-x:0;--un-border-spacing-y:0;--un-ring-offset-shadow:0 0 #0000;--un-ring-shadow:0 0 #0000;--un-shadow-inset: ;--un-shadow:0 0 #0000;--un-ring-inset: ;--un-ring-offset-width:0px;--un-ring-offset-color:#fff;--un-ring-width:0px;--un-ring-color:#93c5fd80;--un-blur: ;--un-brightness: ;--un-contrast: ;--un-drop-shadow: ;--un-grayscale: ;--un-hue-rotate: ;--un-invert: ;--un-saturate: ;--un-sepia: ;--un-backdrop-blur: ;--un-backdrop-brightness: ;--un-backdrop-contrast: ;--un-backdrop-grayscale: ;--un-backdrop-hue-rotate: ;--un-backdrop-invert: ;--un-backdrop-opacity: ;--un-backdrop-saturate: ;--un-backdrop-sepia: }:after,:before{--un-content:\"\"}html{-webkit-text-size-adjust:100%;tab-size:4;font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;line-height:1.5}body{line-height:inherit;margin:0}h1,h2{font-size:inherit;font-weight:inherit}h1,h2,p{margin:0}.grid{display:grid}.mb-2{margin-bottom:.5rem}.mb-4{margin-bottom:1rem}.max-w-520px{max-width:520px}.min-h-screen{min-height:100vh}.place-content-center{place-content:center}.overflow-hidden{overflow:hidden}.bg-white{--un-bg-opacity:1;background-color:rgb(255 255 255/var(--un-bg-opacity))}.px-2{padding-left:.5rem;padding-right:.5rem}.text-center{text-align:center}.text-\\[56px\\]{font-size:56px}.text-2xl{font-size:1.5rem;line-height:2rem}.text-neutral-500{--un-text-opacity:1;color:rgb(115 115 115/var(--un-text-opacity))}.text-neutral-950{--un-text-opacity:1;color:rgb(10 10 10/var(--un-text-opacity))}.font-medium{font-weight:500}.font-semibold{font-weight:600}.leading-none{line-height:1}.tracking-wide{letter-spacing:.025em}.font-sans{font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji}.tabular-nums{--un-numeric-spacing:tabular-nums;font-variant-numeric:var(--un-ordinal) var(--un-slashed-zero) var(--un-numeric-figure) var(--un-numeric-spacing) var(--un-numeric-fraction)}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}@media(prefers-color-scheme:dark){.dark\\:bg-neutral-950{--un-bg-opacity:1;background-color:rgb(10 10 10/var(--un-bg-opacity))}.dark\\:text-white{--un-text-opacity:1;color:rgb(255 255 255/var(--un-text-opacity))}}@media(width>=640px){.sm\\:text-\\[72px\\]{font-size:72px}.sm\\:text-3xl{font-size:1.875rem;line-height:2.25rem}}</style></head><body class=\"antialiased bg-white dark:bg-neutral-950 dark:text-white font-sans grid min-h-screen overflow-hidden place-content-center text-neutral-950 tracking-wide\"><div class=\"max-w-520px text-center\"><h1 class=\"font-medium leading-none mb-4 sm:text-[72px] tabular-nums text-[56px]\">" + escapeHtml(messages.status) + "</h1><h2 class=\"font-semibold mb-2 sm:text-3xl text-2xl\">" + escapeHtml(messages.statusText) + "</h2><p class=\"mb-4 px-2 text-md text-neutral-500\">" + escapeHtml(messages.description) + "</p></div></body></html>";
};

const errorTemplate = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  template: template
}, Symbol.toStringTag, { value: 'Module' }));

const sources$1 = [
    {
        "context": {
            "name": "sitemap:urls",
            "description": "Set with the `sitemap.urls` config."
        },
        "urls": [
            {
                "loc": "/",
                "changefreq": "weekly",
                "priority": 1
            }
        ],
        "sourceType": "user"
    },
    {
        "context": {
            "name": "nuxt:pages",
            "description": "Generated from your static page files.",
            "tips": [
                "Can be disabled with `{ excludeAppSources: ['nuxt:pages'] }`."
            ]
        },
        "urls": [
            {
                "loc": "/"
            }
        ],
        "sourceType": "app"
    }
];

const globalSources = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  sources: sources$1
}, Symbol.toStringTag, { value: 'Module' }));

const sources = {};

const childSources = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  sources: sources
}, Symbol.toStringTag, { value: 'Module' }));

const entry = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: viteNodeEntry_mjs
}, Symbol.toStringTag, { value: 'Module' }));

const manifest = () => viteNodeFetch.getManifest();

const manifest$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: manifest
}, Symbol.toStringTag, { value: 'Module' }));

const styles = {};
const inlinedCSS = {};

const styles$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: styles,
  inlinedCSS: inlinedCSS
}, Symbol.toStringTag, { value: 'Module' }));

var identity = {
	role: "Creative Technologist",
	languages: [
		"English",
		"Spanish",
		"French"
	]};
var seo = {
	description: "Explore an interactive 2D side-scrolling digital portfolio built with Nuxt 4, Vue 3, TypeScript, and HTML5 Canvas.",
	url: "https://example.com/",
	siteName: "Anas Portfolio",
	author: "Anas"};
var cta = {
	url: "https://www.upwork.com/"};
var skills = [
	{
		name: "Creative Direction & Ideation",
		shortLabel: "CREATIVE DIRECTION",
		desc: "Shaping original visual concepts and expressive digital directions.",
		color: "#C8102E"
	},
	{
		name: "Creative Technical Problem Solving",
		shortLabel: "CREATIVE SOLVING",
		desc: "Bridging visual craft and engineering constraints with clean solutions.",
		color: "#C8102E"
	},
	{
		name: "Visual Storytelling",
		shortLabel: "STORYTELLING",
		desc: "Turning ideas into playful, cohesive visual narratives and memorable web worlds.",
		color: "#C8102E"
	},
	{
		name: "Consulting",
		shortLabel: "CONSULTING",
		desc: "Strategic technical and creative consulting for digital products and web teams.",
		color: "#C8102E"
	},
	{
		name: "Interactive Systems",
		shortLabel: "SYSTEMS",
		desc: "Scroll-driven animations, canvas rendering, and responsive UX.",
		color: "#C8102E"
	}
];
var projects = [
	{
		eyebrow: "Project",
		id: "aurora",
		title: "Aurora",
		subtitle: "Interactive Design System",
		description: "A modular design system and motion library crafted for high-contrast, accessible web applications.",
		buttonLabel: "View Aurora",
		url: "https://github.com/"
	},
	{
		eyebrow: "Project",
		id: "pulse",
		title: "Pulse",
		subtitle: "Realtime Analytics Studio",
		description: "A lightweight Jamstack analytics dashboard engineered for sub-second loading and zero layout shift.",
		buttonLabel: "View Pulse",
		url: "https://github.com/"
	}
];
var contacts = {
	email: "hello@example.com",
	upwork: "https://www.upwork.com/",
	github: "https://github.com/",
	linkedin: "https://www.linkedin.com/",
	twitter: "https://x.com/"};
const themeConfig = {
	identity: identity,
	seo: seo,
	cta: cta,
	skills: skills,
	projects: projects,
	contacts: contacts
};

const llms_txt_get = defineEventHandler$1((event) => {
  setHeader(event, "Content-Type", "text/plain; charset=utf-8");
  const siteUrl = (themeConfig.seo.url).replace(/\/+$/, "");
  const lines = [
    `# ${themeConfig.seo.siteName}`,
    "",
    `> ${themeConfig.seo.description}`,
    "",
    "## Overview",
    `- **Name:** ${themeConfig.seo.author}`,
    `- **Role:** ${themeConfig.identity.role}`,
    `- **Website:** ${siteUrl}/`
  ];
  if (Array.isArray(themeConfig.identity.languages) && themeConfig.identity.languages.length > 0) {
    lines.push(`- **Languages:** ${themeConfig.identity.languages.join(", ")}`);
  }
  if (Array.isArray(themeConfig.skills) && themeConfig.skills.length > 0) {
    lines.push(`- **Skills:** ${themeConfig.skills.map((s) => s.name).join(", ")}`);
  }
  if (Array.isArray(themeConfig.projects) && themeConfig.projects.length > 0) {
    lines.push("", "## Selected Projects");
    for (const project of themeConfig.projects) {
      const desc = project.subtitle ? ` \u2014 ${project.subtitle}` : "";
      lines.push(`- **${project.title}:** ${project.url}${desc}`);
    }
  }
  const contactEntries = [
    ["Email", `mailto:${themeConfig.contacts.email}` ],
    ["Hire / Contact", themeConfig.cta.url],
    ["GitHub", themeConfig.contacts.github],
    ["LinkedIn", themeConfig.contacts.linkedin],
    ["X (Twitter)", themeConfig.contacts.twitter],
    ["Upwork", themeConfig.contacts.upwork]
  ].filter(([, val]) => Boolean(val));
  if (contactEntries.length > 0) {
    lines.push("", "## Connect");
    for (const [label, url] of contactEntries) {
      lines.push(`- **${label}:** ${url}`);
    }
  }
  return `${lines.join("\n")}
`;
});

const llms_txt_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: llms_txt_get
}, Symbol.toStringTag, { value: 'Module' }));

// src/runtime/server/renderer/payload.ts
function renderPayloadResponse(ssrContext, event) {
	return {
		body: encodeForwardSlashes(stringify(sortContainers(splitPayload(ssrContext).payload), ssrContext["~payloadReducers"])) ,
		statusCode: event.res.status,
		statusMessage: event.res.statusText,
		headers: {
			"content-type": "application/json;charset=utf-8" ,
			"x-powered-by": "Nuxt"
		}
	};
}
function renderPayloadJsonScript(opts) {
	const contents = opts.data ? encodeForwardSlashes(stringify(sortContainers(omitEmptyContainers(opts.data)), opts.ssrContext["~payloadReducers"])) : "";
	warnOnLargePayload(opts.ssrContext, opts.data, contents.length);
	const payload = {
		"type": "application/json",
		"innerHTML": contents,
		"data-nuxt-data": appId,
		"data-ssr": !(opts.ssrContext.noSSR)
	};
	payload.id = "__NUXT_DATA__";
	const config = uneval(opts.ssrContext.config);
	return [payload, { innerHTML: `window.__NUXT__={};window.__NUXT__.config=${config}` }];
}
const PAYLOAD_CONTAINERS = [
	"data",
	"state",
	"once",
	"_errors"
];
/** The client creates these containers itself, so empty ones are left out of the document. */
function omitEmptyContainers(data) {
	let result = data;
	for (const key of PAYLOAD_CONTAINERS) {
		const value = data[key];
		if (value && typeof value === "object" && (value instanceof Set ? value.size === 0 : Object.keys(value).length === 0)) {
			if (result === data) result = { ...data };
			delete result[key];
		}
	}
	return result;
}
/** Keys are added in the order async work settles, so they are sorted to keep the output stable. */
function sortContainers(data) {
	const result = { ...data };
	for (const key of PAYLOAD_CONTAINERS) {
		const value = data[key];
		if (value instanceof Set) result[key] = new Set([...value].sort());
		else if (value && typeof value === "object") result[key] = withSortedKeys(value);
	}
	return result;
}
function withSortedKeys(container) {
	const raw = toRaw(container);
	const sorted = {};
	for (const key of Object.keys(raw).sort()) sorted[key] = raw[key];
	if (!isReactive(container)) return sorted;
	return isShallow(container) ? shallowReactive(sorted) : reactive(sorted);
}
/**
* Encode forward slashes as unicode escape sequences to prevent
* Google from treating them as internal links and trying to crawl them.
* @see https://github.com/nuxt/nuxt/issues/24175
*/
function encodeForwardSlashes(str) {
	return str.replaceAll("/", "\\u002F");
}
const PAYLOAD_SIZE_WARNING_BYTES = 102400;
const PAYLOAD_WARNING_CACHE_SIZE = 100;
const warnedPayloadURLs = /* @__PURE__ */ new Set();
function formatPayloadSize(bytes) {
	return `${(bytes / 1024).toFixed(1)} kB`;
}
function getPayloadKeySizes(data, reducers) {
	const sizes = [];
	for (const key in data) try {
		sizes.push([key, stringify(data[key], reducers).length]);
	} catch {}
	return sizes.sort((a, b) => b[1] - a[1]);
}
function warnOnLargePayload(ssrContext, data, size) {
	if (size <= PAYLOAD_SIZE_WARNING_BYTES || warnedPayloadURLs.has(ssrContext.url)) return;
	if (warnedPayloadURLs.size >= PAYLOAD_WARNING_CACHE_SIZE) warnedPayloadURLs.delete(warnedPayloadURLs.values().next().value);
	warnedPayloadURLs.add(ssrContext.url);
	const keys = getPayloadKeySizes(data?.data, ssrContext["~payloadReducers"]).slice(0, 5).map(([key, keySize]) => `\`${key}\` (${formatPayloadSize(keySize)})`).join("\n  - ");
	rendererDiagnostics.NUXT_E8006({
		path: ssrContext.url,
		size: formatPayloadSize(size),
		keys: keys || void 0
	});
}
function splitPayload(ssrContext) {
	const { data, prerenderedAt, prefetchLinks, ...initial } = ssrContext.payload;
	const payload = {
		data,
		prerenderedAt,
		buildId: ssrContext.runtimeConfig.app.buildId
	};
	if (prefetchLinks?.length) payload.prefetchLinks = prefetchLinks;
	return {
		initial: {
			...initial,
			prerenderedAt
		},
		payload
	};
}

// src/runtime/server/renderer/csp-nonce.ts
const SCRIPT_NONCE_RE = /<script(?=[\s>])[^>]*?\snonce="([\w+/\-=]*)"/;
function extractCspNonce(headTags) {
	return SCRIPT_NONCE_RE.exec(headTags)?.[1] || void 0;
}

// src/runtime/server/renderer/document.ts
const APP_TELEPORT_ID = appTeleportAttrs.id ? `#${appTeleportAttrs.id}` : void 0;
const APP_TELEPORT_OPEN_TAG = APP_TELEPORT_ID ? `<${appTeleportTag}${propsToString(appTeleportAttrs)}>` : "";
const APP_TELEPORT_CLOSE_TAG = APP_TELEPORT_ID ? `</${appTeleportTag}>` : "";
/** The app teleport target, holding what the render teleported into it. */
function renderAppTeleports(ssrContext) {
	return APP_TELEPORT_OPEN_TAG + (APP_TELEPORT_ID ? ssrContext.teleports?.[APP_TELEPORT_ID] ?? "" : "") + APP_TELEPORT_CLOSE_TAG;
}
/** The dev error badge for the head of a page, unless it runs no scripts. */
function renderDevBadge(runtime, event, noScripts, nonce) {
	if (!noScripts) return runtime.renderDevBadge?.(event, nonce).catch(() => void 0);
}
/** Re-render the dev badge with a CSP nonce added by a `render:html` listener. */
async function stampDevBadgeNonce(runtime, event, context, badge, nonce) {
	const rendered = badge?.trim();
	const index = rendered && !nonce ? context.head.findIndex((chunk) => chunk.includes(rendered)) : -1;
	if (!rendered || index === -1) return;
	const hookNonce = extractCspNonce(joinTags([
		...context.head,
		...context.bodyPrepend,
		...context.bodyAppend,
		...context.body
	]));
	const stamped = hookNonce ? (await renderDevBadge(runtime, event, false, hookNonce))?.trim() : void 0;
	if (stamped) context.head[index] = context.head[index].replace(rendered, () => stamped);
}
function normalizeChunks(chunks) {
	const result = [];
	for (const _chunk of chunks) {
		const chunk = _chunk?.trim();
		if (chunk) result.push(chunk);
	}
	return result;
}
function joinTags(tags) {
	return tags.join("");
}
function joinAttrs(chunks) {
	if (chunks.length === 0) return "";
	return " " + chunks.join(" ");
}
/** The document up to and including `bodyPrepend`. */
function renderDocumentOpen(html) {
	return `<!DOCTYPE html><html${joinAttrs(html.htmlAttrs)}><head>${joinTags(html.head)}</head><body${joinAttrs(html.bodyAttrs)}>${joinTags(html.bodyPrepend)}`;
}
function renderHTMLDocument(html) {
	return renderDocumentOpen(html) + `${joinTags(html.body)}${joinTags(html.bodyAppend)}</body></html>`;
}
/** The document with the app markup kept as the chunks it was rendered in. */
function renderHTMLDocumentChunks(html, appChunks) {
	return [
		renderDocumentOpen(html),
		...appChunks,
		`${html.body[1]}${joinTags(html.bodyAppend)}</body></html>`
	];
}

/** A stylesheet Vite serves inline in development, which needs no link. */
function isDevInlineStyle(file) {
	return "inline" in getQuery$1(file);
}
function pushEntryScripts(ssrContext, scripts, rendererContext, tagPosition = "head") {
	ssrContext.head.push({ script: Object.values(scripts).map((resource) => ({
		type: resource.module ? "module" : null,
		src: rendererContext.buildAssetsURL(resource.file),
		defer: resource.module ? null : true,
		tagPosition,
		crossorigin: ""
	})) });
}
/**
* The payload, inlined in full or split into the initial state and an external `_payload.json`.
* `prefetchLinks` is only read from a `_payload.json` another page prefetched, so an inlined
* payload leaves it out.
*/
function pushPayloadScript(ssrContext, inline, src, routeOptions) {
	const data = withoutPrefetchLinks(ssrContext.payload) ;
	ssrContext.head.push({ script: renderPayloadJsonScript({
		ssrContext,
		data})  }, {
		tagPosition: "bodyClose",
		tagPriority: "high"
	});
}
function withoutPrefetchLinks(payload) {
	if (!payload.prefetchLinks) return payload;
	const { prefetchLinks: _, ...rest } = payload;
	return rest;
}
/**
* Routes served without scripts navigate with full-page loads. This emits the
* declarative navigation hints that speed those up, on both the pages served
* without scripts (a blanket rule over same-origin links) and scripted pages
* that may link to them (rules scoped to the `noScripts` route patterns):
*
* - speculation rules, so supporting browsers prefetch and prerender the
*   target ahead of the navigation;
* - when view transitions are enabled, an opt-in to same-origin cross-document
*   view transitions, animating the navigation without a client runtime (the
*   client-side `startViewTransition` plugin is not shipped).
*
* Both tags are declarative and execute no JavaScript.
*/
function pushNoScriptsHints(ssrContext, noScripts) {
	const patterns = noScripts ? NUXT_PAGE_PATTERNS.length ? NUXT_PAGE_PATTERNS : ["/*"] : NUXT_NO_SCRIPTS_PATTERNS;
	if (!patterns.length) return;
	pushSpeculationRulesScript(ssrContext, patterns);
}
function pushSpeculationRulesScript(ssrContext, patterns) {
	const rules = patterns.map((href_matches) => ({
		where: { href_matches },
		eagerness: "moderate"
	}));
	ssrContext.head.push({ script: [{
		tagPosition: "head",
		type: "speculationrules",
		innerHTML: {
			prefetch: rules,
			prerender: rules
		}
	}] });
}
/** Prefetch hints in an inert `<template>`, which the client moves into the head to activate them. */
function renderDeferredPrefetchHints(links) {
	let html = "";
	for (const link of links) html += `<link${propsToString("crossorigin" in link && link.crossorigin === "" ? {
		...link,
		crossorigin: true
	} : link)}>`;
	return html && `<template data-nuxt-prefetch>${html}</template>`;
}

// src/runtime/server/renderer/index.ts
const PAYLOAD_URL_RE = /^[^?]*\/_payload\.json(?:\?.*)?$/ ;
const PAYLOAD_FILENAME = "_payload.json" ;
/**
* Create a Nuxt SSR renderer, returning a web-standard handler for the requests a Nuxt
* app serves from its pages.
*
* Everything the renderer reads belongs to the renderer it was created for, so a bundle
* may create as many as it needs. Pass an instance from `createRendererInstance()` to
* render against the artifacts already loaded for another renderer.
*/
function createNuxtRenderer(optionsOrInstance) {
	const instance = "getRenderer" in optionsOrInstance ? optionsOrInstance : createRendererInstance(optionsOrInstance);
	return { fetch: (event) => fetch$1(instance, event) };
}
function fetch$1(instance, event) {
	const runtime = instance.options;
	if (runtime.renderIsland && event.url.pathname.startsWith("/__nuxt_island/")) return Promise.resolve(runtime.renderIsland(event));
	const isErrorRoute = event.url.pathname.startsWith("/__nuxt_error");
	if (isErrorRoute && !getRequestState(event)?.["~rendering-error"]) {
		const error = runtime.createError({
			status: 404,
			statusText: "Page Not Found: /__nuxt_error"
		});
		return Promise.reject(error);
	}
	const ssrError = isErrorRoute ? getQuery$1(event.url.href) : null;
	const render = () => renderRoute(instance, event, ssrError).then((response) => returnRenderResponse(runtime, event, response));
	const rendering = render();
	return rendering;
}
async function renderRoute(instance, event, ssrError) {
	const runtime = instance.options;
	const hooks = instance.hooks;
	const hookEvent = appEvent(event);
	runtime.prerender?.payloadCache;
	const ssrContext = createSSRContext(runtime, event, true);
	if (ssrError) {
		const status = ssrError.status || ssrError.statusCode;
		if (status) ssrError.status = ssrError.statusCode = Number.parseInt(status);
		if (typeof ssrError.data === "string") try {
			ssrError.data = destr(ssrError.data);
		} catch {}
		if (typeof ssrError.cause === "string") ssrError.cause = destr(ssrError.cause);
		setSSRError(ssrContext, ssrError);
	}
	const routeOptions = runtime.getRouteRules(event);
	const NO_SCRIPTS = !!routeOptions.noScripts;
	const DEFER_PREFETCH = !NO_SCRIPTS;
	if (routeOptions.ssr === false && true) ssrContext.noSSR = true;
	if (ssrContext.noSSR) for (const input of appComponentHead) ssrContext.head.push(input);
	!ssrContext.noSSR && !ssrError && false;
	const isRenderingPayload = (routeOptions.prerender) && PAYLOAD_URL_RE.test(ssrContext.url);
	if (isRenderingPayload) {
		ssrContext.url = payloadRequestToRoute(ssrContext.url, PAYLOAD_FILENAME);
		event.url = withRequestPath(event.url, ssrContext.url);
		getPayloadCacheKey(ssrContext.url);
	}
	const renderer = await instance.getRenderer(ssrContext);
	const { rendererContext } = renderer;
	const canStream = NUXT_SSR_STREAMING;
	const renderRouteContext = {
		canStream,
		prefersStream: false
	};
	await hooks.callHook("render:route", renderRouteContext, { event: hookEvent });
	const _rendered = await (renderer.renderToString(ssrContext)).catch(async (error) => {
		if ((ssrContext["~renderResponse"] || ssrContext._renderResponse) && error.message === "skipping render") return {};
		const _err = !ssrError && ssrContext.payload?.error || error;
		await ssrContext.nuxt?.hooks.callHook("app:error", _err);
		throw _err;
	});
	const renderedHtml = _rendered.html;
	const [entryInlinedStyles, componentInlinedStyles] = [[], []];
	await ssrContext.nuxt?.hooks.callHook("app:rendered", {
		ssrContext,
		renderResult: _rendered
	});
	if (ssrContext["~renderResponse"] || ssrContext._renderResponse) return ssrContext["~renderResponse"] || ssrContext._renderResponse;
	if (ssrContext.payload?.error && !ssrError) throw ssrContext.payload.error;
	if (isRenderingPayload) {
		const response = renderPayloadResponse(ssrContext, event);
		return response;
	}
	if (!ssrError && !ssrContext.error) runtime.onRenderSuccess?.(event);
	const { styles, scripts } = getRequestDependencies(ssrContext, rendererContext);
	pushNoScriptsHints(ssrContext, NO_SCRIPTS);
	if (entryInlinedStyles.length) ssrContext.head.push({ style: entryInlinedStyles });
	const link = [];
	const inlinedHrefs = [];
	for (const resource of Object.values(styles)) {
		if (isDevInlineStyle(resource.file)) continue;
		link.push({
			rel: "stylesheet",
			href: rendererContext.buildAssetsURL(resource.file),
			crossorigin: ""
		});
	}
	if (!NO_SCRIPTS) for (const href of inlinedHrefs) link.push({
		rel: "stylesheet",
		href,
		disabled: true
	});
	if (link.length) ssrContext.head.push({ link });
	if (componentInlinedStyles.length) ssrContext.head.push({ style: componentInlinedStyles });
	const dependencyOptions = {
		exclude: ssrContext["~lazyHydratedModules"]?.size ? ssrContext["~lazyHydratedModules"] : void 0,
		scripts: !NO_SCRIPTS
	};
	const excludeHrefs = new Set(link.map((l) => l.href));
	for (const href of inlinedHrefs) excludeHrefs.add(href);
	for (const id of ssrContext["~neverHydratedModules"] ?? []) {
		const file = (rendererContext.manifest ?? rendererContext.precomputed?.modules)?.[id]?.file;
		if (file) excludeHrefs.add(rendererContext.buildAssetsURL(file));
	}
	const hints = [];
	const deferredHints = [];
	let preloadContext = ssrContext;
	for (const l of getPreloadLinks(preloadContext, rendererContext, dependencyOptions)) if (!excludeHrefs.has(l.href)) hints.push(l);
	for (const l of getPrefetchLinks(preloadContext, rendererContext, dependencyOptions)) if (!excludeHrefs.has(l.href)) (DEFER_PREFETCH ? deferredHints : hints).push(l);
	if (hints.length) ssrContext.head.push({ link: hints });
	if (!NO_SCRIPTS) pushPayloadScript(ssrContext);
	if (!routeOptions.noScripts) pushEntryScripts(ssrContext, scripts, rendererContext, "head");
	const { headTags, bodyTags, bodyTagsOpen, htmlAttrs, bodyAttrs } = renderSSRHead(ssrContext.head, renderSSRHeadOptions);
	const headNonce = extractCspNonce(headTags) ;
	const devBadge = await renderDevBadge(runtime, event, NO_SCRIPTS, headNonce) ;
	const htmlContext = {
		htmlAttrs: htmlAttrs ? [htmlAttrs] : [],
		head: normalizeChunks([
			headTags,
			renderDeferredPrefetchHints(deferredHints),
			devBadge
		]),
		bodyAttrs: bodyAttrs ? [bodyAttrs] : [],
		bodyPrepend: normalizeChunks([bodyTagsOpen, ssrContext.teleports?.body]),
		body: [replaceIslandTeleports(ssrContext, _rendered.html) , renderAppTeleports(ssrContext)],
		bodyAppend: [bodyTags]
	};
	await hooks.callHook("render:html", htmlContext, { event: hookEvent });
	await stampDevBadgeNonce(runtime, event, htmlContext, devBadge, headNonce);
	let documentHtml;
	let replaced = false;
	const documentContext = {
		get html() {
			return documentHtml ??= renderHTMLDocument(htmlContext);
		},
		set html(value) {
			documentHtml = value;
			replaced = true;
		}
	};
	await hooks.callHook("render:document", documentContext, { event: hookEvent });
	const response = {
		statusCode: event.res.status,
		statusMessage: event.res.statusText,
		headers: {
			"content-type": "text/html;charset=utf-8",
			"x-powered-by": "Nuxt"
		}
	};
	const chunks = ssrContext["~htmlChunks"];
	if (!replaced && runtime.createDocumentResponse && chunks && htmlContext.body.length === 2 && htmlContext.body[0] === renderedHtml) return {
		...response,
		chunks: renderHTMLDocumentChunks(htmlContext, chunks)
	};
	return {
		...response,
		body: documentContext.html
	};
}
function getPayloadCacheKey(url) {
	const { pathname, search } = new URL(url, "http://localhost");
	return (pathname === "/" ? "/" : pathname.replace(/\/$/, "")) + (search ? encodeURIComponent(search) : "") + ".json";
}

// src/runtime/server/renderer/encode.ts
const hasBuffer = typeof Buffer !== "undefined";
const textEncoder = new TextEncoder();
const MIN_SCRATCH_SIZE = 65536;
const MAX_SCRATCH_SIZE = 4194304;
const MIN_TRANSCODE_LENGTH = 2048;
const NON_LATIN1_RE = /[^\0-\xFF]/;
let scratch;
let utf16Scratch;
const nodeBuffer = hasBuffer && hasSlowUtf8Write() ? resolveTranscoder() : void 0;
function hasSlowUtf8Write() {
	const versions = globalThis.process?.versions;
	if (!versions?.node || versions.bun || versions.deno) return false;
	const [major = 0, minor = 0] = String(versions.node).split(".").map(Number);
	return major < 26 || major === 26 && minor < 8;
}
function resolveTranscoder() {
	try {
		const mod = globalThis.process?.getBuiltinModule?.("node:buffer");
		if (mod?.transcode && mod.transcode(Buffer.from("→", "utf16le"), "utf16le", "utf8").equals(Buffer.from("→"))) return mod;
	} catch {}
}
function writeUtf8(target, chunk, offset) {
	if (nodeBuffer && chunk.length >= MIN_TRANSCODE_LENGTH && NON_LATIN1_RE.test(chunk)) {
		const size = chunk.length * 2;
		if (!utf16Scratch || utf16Scratch.length < size) utf16Scratch = Buffer.allocUnsafeSlow(Math.max(size, (utf16Scratch?.length ?? 0) * 2));
		try {
			const bytes = nodeBuffer.transcode(utf16Scratch.subarray(0, utf16Scratch.write(chunk, 0, "utf16le")), "utf16le", "utf8");
			target.set(bytes, offset);
			return bytes.length;
		} catch {} finally {
			if (utf16Scratch.length > MAX_SCRATCH_SIZE) utf16Scratch = void 0;
		}
	}
	return target.write(chunk, offset);
}
/**
* Encode a rendered document, given as chunks, into one UTF-8 buffer. Each chunk is written
* separately, so a non-Latin1 character only affects the encoding speed of its own chunk.
*
* Documents are encoded through a reused buffer of at most 4MiB; larger documents get a
* buffer of their own, which is not retained.
*/
function encodeDocument(chunks) {
	let length = 0;
	for (const chunk of chunks) length += chunk.length;
	const needed = length * 3;
	if (needed > MAX_SCRATCH_SIZE) return hasBuffer ? encodeExact(chunks) : encodeVia(chunks, new Uint8Array(needed));
	if (!scratch || scratch.length < needed) {
		const size = Math.min(MAX_SCRATCH_SIZE, Math.max(needed, MIN_SCRATCH_SIZE, (scratch?.length ?? 0) * 2));
		scratch = hasBuffer ? Buffer.allocUnsafeSlow(size) : new Uint8Array(size);
	}
	return encodeVia(chunks, scratch);
}
/** Write each chunk in turn, rewriting a high surrogate that ends a chunk with the chunk after it. */
function writeChunks(chunks, write) {
	let offset = 0;
	let carry = "";
	for (let chunk of chunks) {
		if (carry) {
			chunk = carry + chunk;
			carry = "";
		}
		offset += write(chunk, offset);
		const last = chunk.charCodeAt(chunk.length - 1);
		if (last >= 55296 && last <= 56319) {
			offset -= 3;
			carry = chunk.slice(-1);
		}
	}
	if (carry) offset += write(carry, offset);
	return offset;
}
function encodeVia(chunks, target) {
	if (hasBuffer) {
		const offset = writeChunks(chunks, (chunk, offset) => writeUtf8(target, chunk, offset));
		return Buffer.from(target.subarray(0, offset));
	}
	const offset = writeChunks(chunks, (chunk, offset) => textEncoder.encodeInto(chunk, target.subarray(offset)).written);
	return target.slice(0, offset);
}
function encodeExact(chunks) {
	let size = 0;
	for (const chunk of chunks) size += Buffer.byteLength(chunk);
	const bytes = Buffer.allocUnsafe(size);
	return bytes.subarray(0, writeChunks(chunks, (chunk, offset) => writeUtf8(bytes, chunk, offset)));
}

const renderer = createNuxtRenderer(rendererInstance);
const handler = defineRenderHandler(async (event) => {
	const response = await renderer.fetch(toRequestEvent(event));
	for (const [name, value] of response.headers) {
		if (name === "set-cookie") continue;
		setResponseHeader(event, name, value);
	}
	const { chunks } = response;
	return {
		body: chunks ? toDocumentBody(event, chunks) : response.body,
		statusCode: response.status,
		statusMessage: response.statusText || void 0,
		headers: createResponseHeaderRecord(event.node.res)
	};
});
/**
* `render:response` listeners and nitro's cached handlers both expect a string body, so the
* document is only encoded to bytes when neither will read it.
*/
function toDocumentBody(event, chunks) {
	const listeners = useNitroApp().hooks._hooks?.["render:response"];
	if (event.context.cache || listeners?.length) return chunks.join("");
	return encodeDocument(chunks);
}

const renderer$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: handler
}, Symbol.toStringTag, { value: 'Module' }));

// src/runtime/server/dev/peer.ts
/**
* Peer checks shared by the dev-only endpoints that disclose local state.
*
* @module nuxt/internal/dev/peer
*/
/** Header the dev server in front sets, to {@link DEV_PEER_TOKEN_ENV}, on requests from a loopback peer. */
const DEV_PEER_HEADER = "x-nuxt-dev-peer";
/** Environment variable holding the value the dev server in front sets {@link DEV_PEER_HEADER} to. */
const DEV_PEER_TOKEN_ENV = "NUXT_DEV_PEER_TOKEN";
/**
* Whether the dev server in front vouched for a request as coming from a loopback peer.
* The app's own socket only ever sees that server, so its address says nothing about the client.
*/
function isVouchedLoopbackPeer(header) {
	const token = globalThis.process?.env[DEV_PEER_TOKEN_ENV];
	if (!token || typeof header !== "string" || header.length !== token.length) return false;
	let difference = 0;
	for (let i = 0; i < token.length; i++) difference |= token.charCodeAt(i) ^ header.charCodeAt(i);
	return difference === 0;
}

// src/runtime/handlers/error-channel.ts
/**
* Serves the live error channel: the SSE stream, report lookups and "open in editor".
*
* Trust follows the socket the dev server in front accepted, since a request's origin
* headers are forgeable over a direct connection.
*/
var error_channel_default = defineEventHandler$1(async (event) => {
	const channel = await useErrorChannel();
	const trusted = isVouchedLoopbackPeer(getRequestHeader$1(event, DEV_PEER_HEADER));
	return await channel.fetchHandler(toWebRequest$1(event), { trusted }) ?? new Response("Not Found", { status: 404 });
});

const errorChannel = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: error_channel_default
}, Symbol.toStringTag, { value: 'Module' }));

function escapeValueForXml(value) {
	if (value === true || value === false) return value ? "yes" : "no";
	return xmlEscape(String(value));
}
function yesNo(v) {
	return v === "yes" || v === true ? "yes" : "no";
}
const URLSET_OPENING_TAG = "<urlset xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xmlns:video=\"http://www.google.com/schemas/sitemap-video/1.1\" xmlns:xhtml=\"http://www.w3.org/1999/xhtml\" xmlns:image=\"http://www.google.com/schemas/sitemap-image/1.1\" xmlns:news=\"http://www.google.com/schemas/sitemap-news/0.9\" xsi:schemaLocation=\"http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd http://www.google.com/schemas/sitemap-image/1.1 http://www.google.com/schemas/sitemap-image/1.1/sitemap-image.xsd\" xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">";
function buildUrlXml(url, NL, I1, I2, I3, I4) {
	let xml = `${I1}<url>${NL}`;
	if (url.loc) xml += `${I2}<loc>${xmlEscape(url.loc)}</loc>${NL}`;
	if (url.lastmod) xml += `${I2}<lastmod>${xmlEscape(url.lastmod)}</lastmod>${NL}`;
	if (url.changefreq) xml += `${I2}<changefreq>${xmlEscape(url.changefreq)}</changefreq>${NL}`;
	if (url.priority !== undefined) {
		const p = typeof url.priority === "number" ? url.priority : Number.parseFloat(url.priority);
		xml += `${I2}<priority>${p.toFixed(1)}</priority>${NL}`;
	}
	if (url.alternatives) {
		for (const alt of url.alternatives) {
			let attrs = "";
			for (const k in alt) {
				if ((k === "href" || k === "hreflang") && Object.hasOwn(alt, k)) attrs += ` ${k}="${xmlEscape(String(alt[k]))}"`;
			}
			xml += `${I2}<xhtml:link rel="alternate"${attrs} />${NL}`;
		}
	}
	if (url.images) {
		for (const img of url.images) {
			xml += `${I2}<image:image>${NL}${I3}<image:loc>${xmlEscape(img.loc)}</image:loc>${NL}`;
			if (img.title) xml += `${I3}<image:title>${xmlEscape(img.title)}</image:title>${NL}`;
			if (img.caption) xml += `${I3}<image:caption>${xmlEscape(img.caption)}</image:caption>${NL}`;
			if (img.geo_location) xml += `${I3}<image:geo_location>${xmlEscape(img.geo_location)}</image:geo_location>${NL}`;
			if (img.license) xml += `${I3}<image:license>${xmlEscape(img.license)}</image:license>${NL}`;
			xml += `${I2}</image:image>${NL}`;
		}
	}
	if (url.videos) {
		for (const video of url.videos) {
			xml += `${I2}<video:video>${NL}${I3}<video:title>${xmlEscape(video.title)}</video:title>${NL}`;
			if (video.thumbnail_loc) xml += `${I3}<video:thumbnail_loc>${xmlEscape(video.thumbnail_loc)}</video:thumbnail_loc>${NL}`;
			xml += `${I3}<video:description>${xmlEscape(video.description)}</video:description>${NL}`;
			if (video.content_loc) xml += `${I3}<video:content_loc>${xmlEscape(video.content_loc)}</video:content_loc>${NL}`;
			if (video.player_loc) xml += `${I3}<video:player_loc>${xmlEscape(video.player_loc)}</video:player_loc>${NL}`;
			if (video.duration !== undefined) xml += `${I3}<video:duration>${escapeValueForXml(video.duration)}</video:duration>${NL}`;
			if (video.expiration_date) xml += `${I3}<video:expiration_date>${xmlEscape(video.expiration_date)}</video:expiration_date>${NL}`;
			if (video.rating !== undefined) xml += `${I3}<video:rating>${escapeValueForXml(video.rating)}</video:rating>${NL}`;
			if (video.view_count !== undefined) xml += `${I3}<video:view_count>${escapeValueForXml(video.view_count)}</video:view_count>${NL}`;
			if (video.publication_date) xml += `${I3}<video:publication_date>${xmlEscape(video.publication_date)}</video:publication_date>${NL}`;
			if (video.family_friendly !== undefined) xml += `${I3}<video:family_friendly>${yesNo(video.family_friendly)}</video:family_friendly>${NL}`;
			if (video.restriction) xml += `${I3}<video:restriction relationship="${xmlEscape(video.restriction.relationship || "allow")}">${xmlEscape(video.restriction.restriction)}</video:restriction>${NL}`;
			if (video.platform) xml += `${I3}<video:platform relationship="${xmlEscape(video.platform.relationship || "allow")}">${xmlEscape(video.platform.platform)}</video:platform>${NL}`;
			if (video.requires_subscription !== undefined) xml += `${I3}<video:requires_subscription>${yesNo(video.requires_subscription)}</video:requires_subscription>${NL}`;
			if (video.price) {
				for (const price of video.price) {
					const c = price.currency ? ` currency="${xmlEscape(price.currency)}"` : "";
					const t = price.type ? ` type="${xmlEscape(price.type)}"` : "";
					xml += `${I3}<video:price${c}${t}>${xmlEscape(String(price.price ?? ""))}</video:price>${NL}`;
				}
			}
			if (video.uploader) {
				const info = video.uploader.info ? ` info="${xmlEscape(video.uploader.info)}"` : "";
				xml += `${I3}<video:uploader${info}>${xmlEscape(video.uploader.uploader)}</video:uploader>${NL}`;
			}
			if (video.live !== undefined) xml += `${I3}<video:live>${yesNo(video.live)}</video:live>${NL}`;
			if (video.tag) {
				const tags = Array.isArray(video.tag) ? video.tag : [video.tag];
				for (const t of tags) xml += `${I3}<video:tag>${xmlEscape(t)}</video:tag>${NL}`;
			}
			if (video.category) xml += `${I3}<video:category>${xmlEscape(video.category)}</video:category>${NL}`;
			if (video.gallery_loc) xml += `${I3}<video:gallery_loc>${xmlEscape(video.gallery_loc)}</video:gallery_loc>${NL}`;
			xml += `${I2}</video:video>${NL}`;
		}
	}
	if (url.news) {
		xml += `${I2}<news:news>${NL}${I3}<news:publication>${NL}`;
		xml += `${I4}<news:name>${xmlEscape(url.news.publication.name)}</news:name>${NL}`;
		xml += `${I4}<news:language>${xmlEscape(url.news.publication.language)}</news:language>${NL}`;
		xml += `${I3}</news:publication>${NL}`;
		if (url.news.title) xml += `${I3}<news:title>${xmlEscape(url.news.title)}</news:title>${NL}`;
		if (url.news.publication_date) xml += `${I3}<news:publication_date>${xmlEscape(url.news.publication_date)}</news:publication_date>${NL}`;
		xml += `${I2}</news:news>${NL}`;
	}
	if (url._warnings?.length) {
		for (const w of url._warnings) xml += `${I2}<!-- WARN: ${w} -->${NL}`;
	}
	xml += `${I1}</url>`;
	return xml;
}
function resolveXmlRenderContext(resolvers, { xsl, minify }, errorInfo) {
	let xslHref = xsl ? resolvers.relativeBaseUrlResolver(xsl) : false;
	if (xslHref && errorInfo?.messages.length) {
		xslHref = withQuery(xslHref, {
			errors: "true",
			error_messages: errorInfo.messages,
			error_urls: errorInfo.urls
		});
	}
	const NL = minify ? "" : "\n";
	return {
		xslHref,
		NL,
		I1: minify ? "" : "    ",
		I2: minify ? "" : "        ",
		I3: minify ? "" : "            ",
		I4: minify ? "" : "                "
	};
}
function urlsToXml(urls, resolvers, config, errorInfo) {
	const { version, credits } = config;
	const { xslHref, NL, I1, I2, I3, I4 } = resolveXmlRenderContext(resolvers, config, errorInfo);
	let xml = xslHref ? `<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="${escapeValueForXml(xslHref)}"?>${NL}` : `<?xml version="1.0" encoding="UTF-8"?>${NL}`;
	xml += URLSET_OPENING_TAG + NL;
	for (const url of urls) xml += buildUrlXml(url, NL, I1, I2, I3, I4) + NL;
	xml += "</urlset>";
	if (credits) xml += `${NL}<!-- XML Sitemap generated by @nuxtjs/sitemap v${version} at ${new Date().toISOString()} -->`;
	return xml;
}

// `chunkSize` takes precedence over a numeric `chunks` value. The index and the chunk
// handler must both use this, or the index lists chunks that don't match what is served.
function resolveChunkSize(sitemap, defaultChunkSize) {
	return sitemap.chunkSize || (typeof sitemap.chunks === "number" ? sitemap.chunks : defaultChunkSize);
}
const CHUNK_INDEX_RE = /^(?:0|[1-9]\d*)$/;
// Only the plain decimal form the index emits; `Number()` would also accept `0x1`, `1e0`
// or `01` and serve the same chunk under several URLs.
function parseChunkIndex(s) {
	return s && CHUNK_INDEX_RE.test(s) ? Number(s) : undefined;
}
function parseChunkInfo(sitemapName, sitemaps, defaultChunkSize) {
	defaultChunkSize = defaultChunkSize || 1e3;
	// Check if this is an auto-chunked sitemap (numeric name)
	const autoChunkIndex = parseChunkIndex(sitemapName);
	if (typeof sitemaps.chunks !== "undefined" && autoChunkIndex !== undefined) {
		return {
			isChunked: true,
			baseSitemapName: "sitemap",
			chunkIndex: autoChunkIndex,
			chunkSize: defaultChunkSize
		};
	}
	// Check if this is a chunked named sitemap (format: name-number)
	if (sitemapName.includes("-")) {
		const parts = sitemapName.split("-");
		const chunkIndex = parseChunkIndex(parts.pop());
		if (chunkIndex !== undefined) {
			const baseSitemapName = parts.join("-");
			const baseSitemap = sitemaps[baseSitemapName];
			if (baseSitemap && (baseSitemap.chunks || baseSitemap._isChunking)) {
				return {
					isChunked: true,
					baseSitemapName,
					chunkIndex,
					chunkSize: resolveChunkSize(baseSitemap, defaultChunkSize)
				};
			}
		}
	}
	// Not a chunked sitemap
	return {
		isChunked: false,
		baseSitemapName: sitemapName,
		chunkIndex: undefined,
		chunkSize: defaultChunkSize
	};
}
function sliceUrlsForChunk(urls, sitemapName, sitemaps, defaultChunkSize = 1e3) {
	const chunkInfo = parseChunkInfo(sitemapName, sitemaps, defaultChunkSize);
	if (chunkInfo.isChunked && chunkInfo.chunkIndex !== undefined) {
		const startIndex = chunkInfo.chunkIndex * chunkInfo.chunkSize;
		const endIndex = (chunkInfo.chunkIndex + 1) * chunkInfo.chunkSize;
		return urls.slice(startIndex, endIndex);
	}
	return urls;
}

let naturalCompare;
function countPathSegments(loc) {
	let segments = 1;
	for (let i = 0; i < loc.length; i++) {
		if (loc.charCodeAt(i) === 47) segments++;
	}
	return segments;
}
function sortInPlace(urls) {
	// In-place sort to avoid creating new arrays
	urls.sort((a, b) => {
		const aLoc = typeof a === "string" ? a : a.loc;
		const bLoc = typeof b === "string" ? b : b.loc;
		// First sort by path segments
		const aSegments = countPathSegments(aLoc);
		const bSegments = countPathSegments(bLoc);
		if (aSegments !== bSegments) {
			return aSegments - bSegments;
		}
		// Defer locale setup until a sitemap needs a numeric comparison.
		return (naturalCompare ??= new Intl.Collator(undefined, { numeric: true }).compare)(aLoc, bLoc);
	});
	return urls;
}

function isGeneratedAlternative(alternative) {
	return alternative._i18nGenerated !== undefined && alternative._i18nGenerated === JSON.stringify([alternative.hreflang, alternative.href.toString()]);
}
function resolveSitemapEntries(sitemap, urls, runtimeConfig, resolvers, baseURL) {
	const { autoI18n: configuredI18n, isI18nMapped } = runtimeConfig;
	const requestHost = configuredI18n?.multiDomainLocales && resolvers ? parseURL(resolvers.canonicalUrlResolver("/")).host : undefined;
	const domain = configuredI18n?.multiDomainLocales ? resolveI18nDomain(requestHost, configuredI18n) : undefined;
	const autoI18n = configuredI18n && domain ? {
		...configuredI18n,
		defaultLocale: domain.defaultLocale
	} : configuredI18n;
	const availableLocales = domain?.locales || autoI18n?.locales;
	const hasFilters = !!sitemap.include?.length || !!sitemap.exclude?.length;
	const filterPath = hasFilters ? createPathFilter({
		include: sitemap.include,
		exclude: sitemap.exclude
	}, baseURL || "/") : undefined;
	const domainLocaleCodes = autoI18n?.multiDomainLocales && autoI18n.strategy !== "no_prefix" ? new Set(autoI18n.locales.map((l) => l.code)) : undefined;
	const domainLocaleKeys = autoI18n?.multiDomainLocales ? autoI18n.locales.map((l) => l._sitemap) : [];
	// 1. normalise
	const _urls = [];
	const unavailableEntries = new Set();
	for (const _e of urls) {
		const e = preNormalizeEntry(_e, resolvers);
		if (autoI18n && domainLocaleCodes && !e._abs && !e._i18nTransform && !e._i18nUnlocalized) {
			const prefix = splitForLocales(e._path?.pathname || "/", domainLocaleCodes)[0];
			const localeCode = prefix || autoI18n.defaultLocale;
			const sitemapLocale = isI18nMapped && typeof e._sitemap === "string" ? resolveI18nSitemapLocaleKey(e._sitemap, domainLocaleKeys) : null;
			const locale = autoI18n.locales.find((l) => l.code === localeCode);
			if (locale && availableLocales && !availableLocales.includes(locale)) continue;
			// Nuxt emits every domain's default route. Keep only this domain's valid variant.
			if (autoI18n.strategy === "prefix_except_default" && prefix === autoI18n.defaultLocale) continue;
			if (sitemapLocale && sitemapLocale !== locale?._sitemap) continue;
			if (e.alternatives?.some(isGeneratedAlternative)) {
				const alternatives = e.alternatives.filter((alternative) => {
					if (!isGeneratedAlternative(alternative)) return true;
					if (alternative.hreflang === "x-default") return false;
					const alternateLocale = autoI18n.locales.find((l) => l._hreflang === alternative.hreflang);
					if (!alternateLocale) return true;
					if (availableLocales && !availableLocales.includes(alternateLocale)) return false;
					const alternatePrefix = splitForLocales(parseURL(alternative.href.toString()).pathname || "/", domainLocaleCodes)[0];
					if (["prefix_except_default", "prefix_and_default"].includes(autoI18n.strategy) && alternatePrefix === autoI18n.defaultLocale) return false;
					return (alternatePrefix || autoI18n.defaultLocale) === alternateLocale.code;
				});
				const defaultHreflang = autoI18n.locales.find((l) => l.code === autoI18n.defaultLocale)?._hreflang;
				const defaultAlternative = alternatives.find((a) => a.hreflang === defaultHreflang);
				e.alternatives = defaultAlternative && !alternatives.some((alternative) => alternative.hreflang === "x-default") ? [...alternatives, {
					...defaultAlternative,
					hreflang: "x-default"
				}] : alternatives;
			}
		}
		// Transform seeds may use a prefix that no final URL keeps on this domain.
		// A seed can also be absolute (multi-domain i18n bakes the source locale's
		// domain into the loc), so expansion uses _relativeLoc and drops the origin.
		const needsExpansion = e._i18nTransform && autoI18n && autoI18n.strategy !== "no_prefix";
		if (e.loc && (needsExpansion || !filterPath || filterPath(e.loc, e._path?.pathname))) _urls.push(e);
	}
	const withoutPrefixPaths = {};
	if (autoI18n && autoI18n.strategy !== "no_prefix") {
		const localeCodes = new Set(autoI18n.locales.map((l) => l.code));
		// Create locale lookup Map for O(1) access
		const localeByCode = new Map(autoI18n.locales.map((l) => [l.code, l]));
		// Cache frequently accessed values
		const defaultLocale = autoI18n.defaultLocale;
		const hasDifferentDomains = !!autoI18n.differentDomains;
		const validI18nUrlsForTransform = [];
		for (let i = 0; i < _urls.length; i++) {
			const _e = _urls[i];
			if (_e._abs && !_e._i18nTransform) continue;
			const split = _e._i18nUnlocalized ? [null, _e._relativeLoc] : splitForLocales(_e._relativeLoc, localeCodes);
			let localeCode = split[0];
			const pathWithoutPrefix = split[1];
			if (!localeCode) localeCode = defaultLocale;
			const e = _e;
			e._pathWithoutPrefix = pathWithoutPrefix;
			// Use Map instead of find for O(1) lookup
			const locale = localeByCode.get(localeCode);
			if (!locale) continue;
			e._locale = locale;
			e._index = i;
			e._key = `${e._sitemap || ""}${e._path?.pathname || "/"}${e._path?.search || ""}`;
			withoutPrefixPaths[pathWithoutPrefix] = withoutPrefixPaths[pathWithoutPrefix] || [];
			// Only actual routes can supply inferred alternatives, never transformation seeds.
			if (!e._i18nTransform && !e._i18nUnlocalized && !withoutPrefixPaths[pathWithoutPrefix].some((e) => e._locale.code === locale.code)) withoutPrefixPaths[pathWithoutPrefix].push(e);
			validI18nUrlsForTransform.push(e);
		}
		for (const e of validI18nUrlsForTransform) {
			// let's try and find other urls that we can use for alternatives
			if (!e._i18nTransform && !e.alternatives?.length) {
				const alternatives = [];
				for (const u of e._i18nUnlocalized ? [e] : withoutPrefixPaths[e._pathWithoutPrefix] || []) {
					if (autoI18n.multiDomainLocales && availableLocales && !availableLocales.includes(u._locale)) continue;
					if (u._locale.code === defaultLocale) {
						alternatives.push({
							href: u.loc,
							hreflang: "x-default"
						});
					}
					alternatives.push({
						href: u.loc,
						hreflang: u._locale._hreflang || defaultLocale
					});
				}
				if (alternatives.length) e.alternatives = alternatives;
			} else if (e._i18nTransform) {
				delete e._i18nTransform;
				const routeEntries = resolveI18nRouteEntries(e._relativeLoc, autoI18n, (href) => !filterPath || filterPath(href), autoI18n.multiDomainLocales ? {
					host: requestHost || "",
					domainMode: "request"
				} : {});
				if (autoI18n.multiDomainLocales) {
					if (!routeEntries.length) {
						unavailableEntries.add(e);
						continue;
					}
					if (autoI18n.strategy === "prefix_and_default") {
						const defaultEntry = routeEntries.find((entry) => entry.locale.code === defaultLocale);
						if (defaultEntry) {
							routeEntries.push({
								...defaultEntry,
								loc: `/${defaultLocale}${defaultEntry.loc === "/" ? "" : defaultEntry.loc}`
							});
						}
					}
				}
				// keep single entry, just add alternatvies
				if (hasDifferentDomains) {
					e.alternatives = routeEntries[0]?.alternatives;
				} else {
					// A source locale may be unavailable on this domain. Replace its seed with a valid entry.
					const sourceLocaleAvailable = routeEntries.some((entry) => entry.locale.code === e._locale.code);
					// need to add urls for all other locales
					for (const { alternatives, locale: l, loc } of routeEntries) {
						const _sitemap = isI18nMapped ? l._sitemap : undefined;
						const { _index: _, ...rest } = e;
						const newEntry = preNormalizeEntry({
							_sitemap,
							...rest,
							_key: `${_sitemap || ""}${loc || "/"}`,
							_locale: l,
							loc,
							alternatives
						}, resolvers);
						if (e._index !== undefined && (e._locale.code === newEntry._locale.code || !sourceLocaleAvailable)) {
							// replace
							_urls[e._index] = newEntry;
							// avoid getting re-replaced
							e._index = undefined;
						} else {
							_urls.push(newEntry);
						}
					}
				}
			}
			if (isI18nMapped) {
				e._sitemap = e._sitemap || e._locale._sitemap;
				e._key = `${e._sitemap || ""}${e.loc || "/"}${e._path?.search || ""}`;
			}
			if (e._index) _urls[e._index] = e;
		}
	}
	return _urls.filter((entry) => !unavailableEntries.has(entry) && (!filterPath || filterPath(entry.loc, entry._path?.pathname)));
}

// Chunk-agnostic computation: fetch sources, run hooks, normalise, filter, sort.
// Returns the full sorted array; chunked sitemaps slice from this on the way out.
// All chunks of the same base sitemap share one cache entry.
async function buildResolvedSitemapUrls(effectiveSitemap, matchName, isChunked, resolvers, runtimeConfig, nitro) {
	const { sitemaps, autoI18n, isI18nMapped, isMultiSitemap, sortEntries } = runtimeConfig;
	let sourcesInput = effectiveSitemap.includeAppSources ? [...await globalSitemapSources(), ...await childSitemapSources(effectiveSitemap)] : await childSitemapSources(effectiveSitemap);
	if (nitro && resolvers.event) {
		const ctx = {
			event: resolvers.event,
			sitemapName: matchName,
			sources: sourcesInput
		};
		await nitro.hooks.callHook("sitemap:sources", ctx);
		sourcesInput = ctx.sources;
	}
	const sources = await resolveSitemapSources(sourcesInput, resolvers.event);
	const failedSources = sources.filter((source) => source.error && source._isFailure).map((source) => ({
		url: typeof source.fetch === "string" ? source.fetch : source.fetch?.[0] || "unknown",
		error: source.error || "Unknown error"
	}));
	const resolvedCtx = {
		urls: sources.flatMap((s) => s.urls),
		sitemapName: matchName,
		event: resolvers.event
	};
	await nitro?.hooks.callHook("sitemap:input", resolvedCtx);
	const enhancedUrls = resolveSitemapEntries(effectiveSitemap, resolvedCtx.urls, {
		autoI18n,
		isI18nMapped
	}, resolvers, useRuntimeConfig().app.baseURL);
	const localeSitemapKeys = isI18nMapped && autoI18n ? autoI18n.locales.map((l) => l._sitemap) : [];
	if (isMultiSitemap) {
		const sitemapNames = Object.keys(sitemaps).filter((k) => k !== "index");
		const validSitemapNames = new Set(sitemapNames);
		if (isI18nMapped) {
			for (const name of sitemapNames) {
				const localeKey = resolveI18nSitemapLocaleKey(name, localeSitemapKeys);
				if (localeKey) validSitemapNames.add(localeKey);
			}
		}
		const warnedSitemaps = nitro?._sitemapWarnedSitemaps || new Set();
		for (const e of enhancedUrls) {
			const hasMatchingSitemap = typeof e._sitemap === "string" && validSitemapNames.has(e._sitemap);
			if (typeof e._sitemap === "string" && !hasMatchingSitemap) {
				if (!warnedSitemaps.has(e._sitemap)) {
					warnedSitemaps.add(e._sitemap);
					logger.error(`Sitemap \`${e._sitemap}\` not found in sitemap config. Available sitemaps: ${sitemapNames.join(", ")}. Either add it to the sitemap config or register it with the sitemap:sitemaps-resolved hook. Entry \`${e.loc}\` will be omitted.`);
				}
			}
		}
		if (nitro) {
			nitro._sitemapWarnedSitemaps = warnedSitemaps;
		}
	}
	const matchedLocaleSitemap = isI18nMapped ? resolveI18nSitemapLocaleKey(matchName, localeSitemapKeys) : null;
	const filteredUrls = enhancedUrls.filter((e) => {
		if (e._sitemap === false) return false;
		if (isMultiSitemap && e._sitemap && matchName) {
			if (e._sitemap === matchName) return true;
			// i18n-mapped custom sitemaps are named `<localeSitemap>-<name>`; resolve the matchName
			// back to its locale key (longest match) so prefix-sharing locales don't collide,
			// e.g. a `zh` URL must not land in the `zh-Hant` sitemap.
			if (isI18nMapped) return e._sitemap === matchedLocaleSitemap;
			return false;
		}
		return true;
	});
	const urls = sortEntries ? sortInPlace(filteredUrls) : filteredUrls;
	return {
		urls,
		failedSources
	};
}
defineSitemapCachedFunction(async (_event, effectiveSitemap, matchName, isChunked, resolvers, runtimeConfig, nitro) => buildResolvedSitemapUrls(effectiveSitemap, matchName, isChunked, resolvers, runtimeConfig, nitro), {
	name: "sitemap:resolved-urls",
	keyParts: (_event, _effectiveSitemap, matchName, isChunked) => [matchName, isChunked],
	// A build with failed sources is never cached: one outage must not pin an empty sitemap
	// for a whole cache window. The next request retries the sources instead.
	validate: (entry) => entry.value !== undefined && !entry.value.failedSources?.length
});
// Routes between Nitro's storage-backed cache (production) and direct execution. Chunks of the
// same base sitemap share one cache entry so the source fetch + normalize + sort runs once per
// `cacheMaxAgeSeconds` window. Edge-runtime safe: relies on Nitro's storage layer, no module
// state. Dev and prerender skip the cache so updated sources remain visible.
async function getResolvedSitemapUrls(effectiveSitemap, matchName, isChunked, resolvers, runtimeConfig, nitro) {
	resolvers.event;
	return buildResolvedSitemapUrls(effectiveSitemap, matchName, isChunked, resolvers, runtimeConfig, nitro);
}
async function buildSitemapUrls(sitemap, resolvers, runtimeConfig, nitro) {
	const { sitemaps, autoI18n, defaultSitemapsChunkSize } = runtimeConfig;
	const chunkSize = defaultSitemapsChunkSize || undefined;
	const chunkInfo = parseChunkInfo(sitemap.sitemapName, sitemaps, chunkSize);
	if (autoI18n?.differentDomains) {
		const domain = autoI18n.locales.find((e) => e.language === sitemap.sitemapName || e.code === sitemap.sitemapName)?.domain;
		if (domain) {
			const _tester = resolvers.canonicalUrlResolver;
			resolvers.canonicalUrlResolver = (path) => resolveSitePath(path, {
				absolute: true,
				withBase: false,
				siteUrl: withHttps(domain),
				trailingSlash: _tester("/test/").endsWith("/"),
				base: "/"
			});
		}
	}
	// For chunked sitemaps the base sitemap config holds the sources; all chunks share one cache entry.
	let effectiveSitemap = sitemap;
	const baseSitemapName = chunkInfo.baseSitemapName;
	if (chunkInfo.isChunked && baseSitemapName !== sitemap.sitemapName && sitemaps[baseSitemapName]) {
		effectiveSitemap = sitemaps[baseSitemapName];
	}
	const matchName = chunkInfo.isChunked ? baseSitemapName : sitemap.sitemapName;
	const resolved = await getResolvedSitemapUrls(effectiveSitemap, matchName, chunkInfo.isChunked, resolvers, runtimeConfig, nitro);
	// Slice last so all chunks of the same base reuse the cached sorted array.
	const urls = sliceUrlsForChunk(resolved.urls, sitemap.sitemapName, sitemaps, chunkSize);
	return {
		urls,
		failedSources: resolved.failedSources
	};
}

// src/server.ts
function withoutQuery(path) {
	const queryIndex = path.indexOf("?");
	return queryIndex === -1 ? path : path.slice(0, queryIndex);
}
function createNitroRouteRuleMatcher(runtimeConfig) {
	const { nitro, app } = runtimeConfig;
	const baseURL = app?.baseURL || "/";
	const _routeRulesMatcher = toRouteMatcher(createRouter({ routes: Object.fromEntries(Object.entries(nitro?.routeRules || {}).map(([path, rules]) => [withoutTrailingSlash(path), rules])) }));
	return (pathOrUrl) => {
		const path = pathOrUrl[0] === "/" ? pathOrUrl : parseURL(pathOrUrl, baseURL).pathname;
		return defu$1({}, ..._routeRulesMatcher.matchAll(withoutBase(withoutTrailingSlash(withoutQuery(path)), baseURL)).reverse());
	};
}

// Search engine limits for one sitemap file:
// https://www.sitemaps.org/protocol.html
// https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
const SITEMAP_MAX_URLS = 5e4;
const SITEMAP_MAX_BYTES = 52428800;
const LIMIT_SOURCES = "https://www.sitemaps.org/protocol.html, https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap";
const CHUNKING_DOCS = "https://nuxtseo.com/docs/sitemap/advanced/chunking-sources";
function utf8ByteLength(s) {
	let bytes = 0;
	for (let i = 0; i < s.length; i++) {
		const code = s.charCodeAt(i);
		if (code < 128) {
			bytes += 1;
		} else if (code < 2048) {
			bytes += 2;
		} else if (code >= 55296 && code <= 56319 && (s.charCodeAt(i + 1) & 64512) === 56320) {
			// A surrogate pair is one 4-byte character. A lone surrogate encodes as U+FFFD, 3 bytes.
			bytes += 4;
			i++;
		} else {
			bytes += 3;
		}
	}
	return bytes;
}
function exceedsByteLimit(xml) {
	// UTF-8 uses 1 to 3 bytes per UTF-16 code unit, so a short string cannot reach the limit.
	if (xml.length * 3 <= SITEMAP_MAX_BYTES) return undefined;
	const byteLength = utf8ByteLength(xml);
	return byteLength > SITEMAP_MAX_BYTES ? byteLength : undefined;
}
function findBreaches(check) {
	const breaches = [];
	if (check.urlCount > SITEMAP_MAX_URLS) breaches.push({
		_tag: "TooManyUrls",
		urlCount: check.urlCount
	});
	const byteLength = check.xml === undefined ? undefined : exceedsByteLimit(check.xml);
	if (byteLength !== undefined) breaches.push({
		_tag: "TooLarge",
		byteLength
	});
	return breaches;
}
function formatWarning(check, breach) {
	const problem = breach._tag === "TooManyUrls" ? `Sitemap \`${check.sitemapName}\` has ${breach.urlCount.toLocaleString("en-US")} URLs. Search engines read at most 50,000 URLs from one sitemap file.` : `Sitemap \`${check.sitemapName}\` is ${(breach.byteLength / 1024 / 1024).toFixed(1)}MB uncompressed. Search engines read at most 50MB from one uncompressed sitemap file.`;
	const fix = check.isI18nMapped ? "To split it into several files, enable `chunks` on the sitemap config that it comes from." : check.isMultiSitemap ? `To split it into several files, set \`chunks: true\` on the \`${check.sitemapName}\` sitemap.` : "To split it into several files, set `sitemaps: true` and a `defaultSitemapsChunkSize`.";
	return `${problem} ${fix} See ${CHUNKING_DOCS}. Limits: ${LIMIT_SOURCES}.`;
}
/**
* Warns when one sitemap file is over the search engine limits. Each sitemap warns once per limit.
*/
function reportSitemapLimits(check, warned, warn) {
	if (check.isChunk) return;
	for (const breach of findBreaches(check)) {
		const key = `${check.sitemapName}:${breach._tag}`;
		if (warned.has(key)) continue;
		warned.add(key);
		warn(formatWarning(check, breach));
	}
}

function useNitroUrlResolvers(e) {
	const canonicalQuery = getQuery(e).canonical;
	const isShowingCanonical = typeof canonicalQuery !== "undefined" && canonicalQuery !== "false";
	const siteConfig = getSiteConfig(e);
	return {
		event: e,
		fixSlashes: (path) => fixSlashes(siteConfig.trailingSlash, path),
		// we need these as they depend on the nitro event
		canonicalUrlResolver: createSitePathResolver(e, {
			canonical: isShowingCanonical || false,
			absolute: true,
			withBase: true
		}),
		relativeBaseUrlResolver: createSitePathResolver(e, {
			absolute: false,
			withBase: true
		})
	};
}
// Dev and prerender only: a production sitemap should not pay to measure itself on every request.
function warnOnSitemapLimits(definition, runtimeConfig, urlCount, xml) {
	const nitro = useNitroApp();
	nitro._sitemapLimitWarned ||= new Set();
	reportSitemapLimits({
		sitemapName: definition.sitemapName,
		urlCount,
		xml,
		isChunk: !!definition._isChunking,
		isMultiSitemap: runtimeConfig.isMultiSitemap,
		isI18nMapped: runtimeConfig.isI18nMapped
	}, nitro._sitemapLimitWarned, (message) => logger.warn(message));
}
// Shared sitemap resolution and normalization. This work must finish before response
// streaming begins because hooks, filtering, deduplication, and sorting can affect any URL.
async function buildSitemapRenderPlan(event, definition, resolvers, runtimeConfig) {
	const { sitemapName } = definition;
	const nitro = useNitroApp();
	const { urls: resolvedSitemapUrls, failedSources } = await buildSitemapUrls(definition, resolvers, runtimeConfig, nitro);
	// URL resolution is cached separately and may hand concurrent requests the same
	// array. Keep compaction and hooks local to this render plan.
	const sitemapUrls = resolvedSitemapUrls.slice();
	const routeRuleMatcher = createNitroRouteRuleMatcher(useRuntimeConfig());
	const headerRuleMatcher = createNitroRouteRuleMatcher({
		app: useRuntimeConfig().app,
		nitro: { routeRules: runtimeConfig.routeRuleHeaders || {} }
	});
	const { autoI18n } = runtimeConfig;
	const localeCodes = autoI18n?.locales && autoI18n.strategy !== "no_prefix" ? new Set(autoI18n.locales.map((l) => l.code)) : undefined;
	// Process in place to avoid creating intermediate arrays
	const sourceCount = sitemapUrls.length;
	let validCount = 0;
	for (let i = 0; i < sitemapUrls.length; i++) {
		const u = sitemapUrls[i];
		const path = u._path?.pathname || u.loc;
		// Early continue for robots blocked paths
		if (!getPathRobotConfig(event, {
			path,
			skipSiteIndexable: true
		}).indexable) continue;
		let routeRules = routeRuleMatcher(path);
		let headerRules = headerRuleMatcher(path);
		// Apply top-level path without prefix
		if (localeCodes) {
			const match = splitForLocales(path, localeCodes);
			const pathWithoutPrefix = match[1];
			if (pathWithoutPrefix && pathWithoutPrefix !== path) routeRules = defu$1(routeRules, routeRuleMatcher(pathWithoutPrefix));
			if (pathWithoutPrefix && pathWithoutPrefix !== path) headerRules = defu$1(headerRules, headerRuleMatcher(pathWithoutPrefix));
		}
		// Skip invalid entries
		if (routeRules.sitemap === false) continue;
		if (robotsBlocksIndexing(routeRules.robots)) continue;
		let hasRobotsDisabled = false;
		const headers = headerRules.headers;
		if (headers) {
			for (const name in headers) {
				if (name.toLowerCase() === "x-robots-tag" && headers[name].toLowerCase().includes("noindex")) {
					hasRobotsDisabled = true;
					break;
				}
			}
		}
		if (routeRules.redirect || hasRobotsDisabled) continue;
		// Move valid entries to the front of the array
		sitemapUrls[validCount++] = routeRules.sitemap ? defu$1(u, routeRules.sitemap) : u;
	}
	// Truncate array to valid entries only
	sitemapUrls.length = validCount;
	if (validCount === 0 && sourceCount > 0) {
		logger.warn(`Sitemap had ${sourceCount} URLs that were all filtered out. This may be due to a robots rules blocking these URLs from indexing. Check your /** route rules or robots.txt configuration.`);
	}
	// 6. nitro hooks
	const locSize = sitemapUrls.length;
	const resolvedCtx = {
		urls: sitemapUrls,
		sitemapName,
		event
	};
	await nitro.hooks.callHook("sitemap:resolved", resolvedCtx);
	// we need to normalize any new urls otherwise they won't appear in the final sitemap
	// Note this is risky and users should be using the sitemap:input hook for additions
	if (resolvedCtx.urls.length !== locSize) {
		for (let i = 0; i < resolvedCtx.urls.length; i++) resolvedCtx.urls[i] = preNormalizeEntry(resolvedCtx.urls[i], resolvers);
	}
	const maybeSort = (urls) => runtimeConfig.sortEntries ? sortInPlace(urls) : urls;
	// final urls
	const defaults = definition.defaults;
	const normalizedPreDedupe = resolvedCtx.urls;
	// Repeated CMS/default timestamps are common and expensive to parse. Sample the leading entries
	// so unique timestamp feeds avoid paying cache bookkeeping on every URL.
	const firstLastmod = normalizedPreDedupe[0]?.lastmod ?? defaults?.lastmod;
	let cacheLastmod = normalizedPreDedupe.length > 1 && !!firstLastmod;
	for (let i = 1; cacheLastmod && i < Math.min(normalizedPreDedupe.length, 8); i++) cacheLastmod = (normalizedPreDedupe[i].lastmod ?? defaults?.lastmod) === firstLastmod;
	const normaliseCache = cacheLastmod ? {} : undefined;
	for (let i = 0; i < normalizedPreDedupe.length; i++) normalizedPreDedupe[i] = normaliseEntry(normalizedPreDedupe[i], defaults, resolvers, normaliseCache);
	const duplicateKeys = new Set();
	const urls = mergeOnKey(normalizedPreDedupe, "_key", (key) => duplicateKeys.add(key));
	// A merge can introduce duplicate alternatives/images/videos. Unique URLs are already fully
	// normalized, so avoid cloning and resolving every nested entry a second time.
	if (duplicateKeys.size) {
		for (let i = 0; i < urls.length; i++) {
			if (duplicateKeys.has(urls[i]._key)) urls[i] = normaliseEntry(urls[i], defaults, resolvers, normaliseCache);
		}
	}
	maybeSort(urls);
	// A chunk past the end has no URLs. Chunk 0 may be empty on a site with no URLs yet.
	if (definition._isChunking) {
		const { chunkIndex, baseSitemapName } = parseChunkInfo(sitemapName, runtimeConfig.sitemaps, runtimeConfig.defaultSitemapsChunkSize);
		if (chunkIndex && urls.length === 0) {
			throw createError({
				status: 404,
				message: `Sitemap chunk ${chunkIndex} for "${baseSitemapName}" does not exist.`
			});
		}
	}
	// Prepare error information for XSL if there are failed sources
	const errorInfo = failedSources.length > 0 ? {
		messages: failedSources.map((f) => f.error),
		urls: failedSources.map((f) => f.url)
	} : undefined;
	return {
		errorInfo,
		sitemapName,
		urls,
		generatedAt: Date.now()
	};
}
// Shared buffered sitemap building logic used by the legacy response and full XML cache.
async function buildSitemapXml(event, definition, resolvers, runtimeConfig) {
	const { errorInfo, sitemapName, urls } = await buildSitemapRenderPlan(event, definition, resolvers, runtimeConfig);
	const sitemap = urlsToXml(urls, resolvers, runtimeConfig, errorInfo);
	const ctx = {
		sitemap,
		sitemapName,
		event
	};
	await useNitroApp().hooks.callHook("sitemap:output", ctx);
	warnOnSitemapLimits(definition, runtimeConfig, urls.length, ctx.sitemap);
	// Returned with the XML so a cache hit reports when the entry was built, not when it was served.
	// `errorInfo` lets the cache skip a build with failed sources.
	return {
		xml: ctx.sitemap,
		errorInfo,
		generatedAt: Date.now()
	};
}
function sitemapKeyParts(_event, definition) {
	return [definition.sitemapName || "default"];
}
// Create cached function for building sitemap XML
defineSitemapCachedFunction(buildSitemapXml, {
	name: "sitemap:xml",
	keyParts: sitemapKeyParts,
	// Entries written before `generatedAt` existed are plain XML strings. Rebuild them.
	validate: isCompleteBuild
});
// `generatedAt` is when the served output was built (ms since epoch). For a cache hit that is the
// cache entry's build time, so the debug headers show its real age and expiry. The expiry uses the
// server cache TTL, which is fixed at build time; `cacheMaxAgeSeconds` from runtime config may be
// overridden by env vars and only drives Cache-Control.
function setSitemapResponseHeaders(event, runtimeConfig, generatedAt = Date.now()) {
	event.res.headers.set("Content-Type", "text/xml; charset=UTF-8");
	if (runtimeConfig.cacheMaxAgeSeconds) {
		event.res.headers.set("Cache-Control", `public, max-age=${runtimeConfig.cacheMaxAgeSeconds}, s-maxage=${runtimeConfig.cacheMaxAgeSeconds}, stale-while-revalidate=3600`);
		event.res.headers.set("X-Sitemap-Generated", new Date(generatedAt).toISOString());
		event.res.headers.set("X-Sitemap-Cache-Duration", `${SERVER_CACHE_MAX_AGE}s`);
		const expiresAt = generatedAt + SERVER_CACHE_MAX_AGE * 1e3;
		event.res.headers.set("X-Sitemap-Cache-Expires", new Date(expiresAt).toISOString());
		// A stale entry served while SWR revalidates is already past its expiry.
		const remainingSeconds = Math.max(0, Math.floor((expiresAt - Date.now()) / 1e3));
		event.res.headers.set("X-Sitemap-Cache-Remaining", `${remainingSeconds}s`);
	} else {
		event.res.headers.set("Cache-Control", `no-cache, no-store`);
	}
	event.context._isSitemap = true;
}
async function createSitemap(event, definition, runtimeConfig) {
	const resolvers = useNitroUrlResolvers(event);
	let xml;
	let generatedAt;
	{
		const built = await buildSitemapXml(event, definition, resolvers, runtimeConfig);
		xml = built.xml;
		generatedAt = built.generatedAt;
	}
	setSitemapResponseHeaders(event, runtimeConfig, generatedAt);
	return xml;
}

async function sitemapXmlEventHandler(e) {
	const runtimeConfig = await useResolvedSitemapRuntimeConfig(e);
	const { sitemaps } = runtimeConfig;
	if ("index" in sitemaps) return sendRedirect(e, withBase("/sitemap_index.xml", useRuntimeConfig().app.baseURL), 302 );
	return createSitemap(e, Object.values(sitemaps)[0], runtimeConfig);
}

const sitemap_xml = defineEventHandler(sitemapXmlEventHandler);

const sitemap_xml$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: sitemap_xml
}, Symbol.toStringTag, { value: 'Module' }));
