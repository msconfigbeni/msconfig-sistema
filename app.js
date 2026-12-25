(function() {
  window.__firebase_config = "{\n  \"apiKey\": \"AIzaSyCqyCcs2R2e7AegGjvFAwG98wlamtbHvZY\",\n  \"authDomain\": \"bard-frontend.firebaseapp.com\",\n  \"projectId\": \"bard-frontend\",\n  \"storageBucket\": \"bard-frontend.firebasestorage.app\",\n  \"messagingSenderId\": \"175205271074\",\n  \"appId\": \"1:175205271074:web:2b7bd4d34d33bf38e6ec7b\"\n}";
  window.__initial_auth_token = "eyJhbGciOiJSUzI1NiIsImtpZCI6ImU1MzJlZTE3NDhmMzVlYzA5NDhjNzI4ODgzMWYwYjZmZTU3OThhZWIiLCJ0eXAiOiJKV1QifQ.eyJzdWIiOiJmaXJlYmFzZS1hZG1pbnNkay1mYnN2Y0BiYXJkLWZyb250ZW5kLmlhbS5nc2VydmljZWFjY291bnQuY29tIiwiYXVkIjoiaHR0cHM6Ly9pZGVudGl0eXRvb2xraXQuZ29vZ2xlYXBpcy5jb20vZ29vZ2xlLmlkZW50aXR5LmlkZW50aXR5dG9vbGtpdC52MS5JZGVudGl0eVRvb2xraXQiLCJ1aWQiOiIxMzg1MjYyNDc5MjcxMDYyOTEzNyIsImlzcyI6ImZpcmViYXNlLWFkbWluc2RrLWZic3ZjQGJhcmQtZnJvbnRlbmQuaWFtLmdzZXJ2aWNlYWNjb3VudC5jb20iLCJjbGFpbXMiOnsiYXBwSWQiOiJjX2Y4NzEwOGVhZjI2MzZjZWNfbXNjb25maWdfdmlzdGFfdmlzdWFsLmh0bWwtMjAyNi0xMi0yNVQxODo1ODowNC44ODI5ODNaIn0sImV4cCI6MTc5ODIyODY4NywiaWF0IjoxNzk4MjI1MDg3LCJhbGciOiJSUzI1NiJ9.SnqIdBZoApR0LXNek_h6DxOoVOhOq-IA2Odyzvje7WWwjBxJMsc9WbKv3zmyYJelsrttF5ICDeL4llPOG0LWOl1_85UzcvvS2Je1sOnoqCD-a97_NHVl8VgOsokLReinCXkEtQEhMp6vK5kecto0p0_390QYwn89BsJPe7qxEVTnjcjPayH9QtZKPenHir_0jfV_vi8tcs8Bf5j5U95KjTukpliE0dwp-gTAyn8UoQ7I-2K_pnnoVnc_7TLnwtxqGgUv2Np2Yku7W-GH5WhliN9Q2ELV-f_fuMVfXq5CY2j7XN1uOJLOlO8-FuA7EcGiHBXHhOoxq87Sv0PnYLDqKw";
  window.__app_id = "c_f87108eaf2636cec_msconfig_vista_visual.html-2026-12-25T18:58:04.882983Z";
  if (window.firebaseAuthBridgeScriptLoaded) {
    return;
  }
  window.firebaseAuthBridgeScriptLoaded = true;
  var nextTokenPromiseId = 0;
  var pendingTokenPromises = {};
  window.addEventListener('message', function(event) {
    var messageData = event.data;
    if (messageData && messageData.type === 'RESOLVE_NEW_FIREBASE_TOKEN') {
      var promiseId = messageData.promiseId;
      var pending = pendingTokenPromises[promiseId];
      if (pending) {
        delete pendingTokenPromises[promiseId];
        if (messageData.success && typeof messageData.token === 'string') {
          pending.resolve(messageData.token);
        } else {
          pending.reject(new Error(messageData.error || 'Token refresh failed from host.'));
        }
      }
    }
  });
  window.requestNewFirebaseToken = function() {
    var currentPromiseId = nextTokenPromiseId++;
    var promise = new Promise(function(resolve, reject) {
      pendingTokenPromises[currentPromiseId] = { resolve: resolve, reject: reject };
    });
    if (window.parent && window.parent !== window) {
      window.parent.postMessage(
        {
          type: 'REQUEST_NEW_FIREBASE_TOKEN',
          promiseId: currentPromiseId
        },
        '*'
      );
    } else {
      delete pendingTokenPromises[currentPromiseId];
      return Promise.reject(new Error('No parent window to request token from.'));
    }
    return promise;
  };
})();
(function() {
  // Rate limit: cap messages per 1000ms window to avoid freezing parent window on infinite log loops
  var MAX_MESSAGES_PER_SEC = 100;
  var windowStart = Date.now();
  var sentCount = 0;
  function postToParent(msg) {
    var now = Date.now();
    if (now - windowStart >= 1000) {
      windowStart = now;
      sentCount = 0;
    }
    if (sentCount >= MAX_MESSAGES_PER_SEC) {
      return;
    }
    sentCount++;
    window.parent.postMessage(msg, '*');
  }

  // 1. Console & Error Interception
  var originalConsoleLog = console.log;
  var originalConsoleWarn = console.warn;
  var originalConsoleError = console.error;

  function stringifyArg(arg) {
    if (arg instanceof Error) {
      return arg.message || String(arg);
    }
    if (typeof arg === 'object' && arg !== null) {
      try {
        return JSON.stringify(arg);
      } catch (e) {
        return '[Circular Object]';
      }
    }
    return String(arg);
  }

  function stringifyArgs(args) {
    var parts = [];
    for (var i = 0; i < args.length; i++) {
      parts.push(stringifyArg(args[i]));
    }
    return parts.join(' ');
  }

  function getErrorDetails(err) {
    if (err instanceof Error) {
      return {
        message: err.message || String(err),
        name: err.name || 'Error',
        stack: err.stack || null
      };
    }
    try {
      return {
        message: typeof err === 'string' ? err : JSON.stringify(err),
        name: 'UnknownErrorType',
        stack: null
      };
    } catch (e) {
      return {
        message: String(err),
        name: 'UnknownErrorType',
        stack: null
      };
    }
  }

  console.log = function() {
    var args = Array.prototype.slice.call(arguments);
    var message = stringifyArgs(args);
    postToParent({
      type: 'log',
      level: 'log',
      message: message,
      timestamp: Date.now()
    });
    if (originalConsoleLog) {
      originalConsoleLog.apply(console, args);
    }
  };

  console.warn = function() {
    var args = Array.prototype.slice.call(arguments);
    var message = stringifyArgs(args);
    postToParent({
      type: 'log',
      level: 'warn',
      message: message,
      timestamp: Date.now()
    });
    if (originalConsoleWarn) {
      originalConsoleWarn.apply(console, args);
    }
  };

  console.error = function() {
    var args = Array.prototype.slice.call(arguments);
    var errArg = null;
    for (var i = 0; i < args.length; i++) {
      if (args[i] instanceof Error || (args[i] && typeof args[i] === 'object' && 'stack' in args[i])) {
        errArg = args[i];
        break;
      }
    }
    var first = args[0];
    var details = getErrorDetails(errArg || first);
    var name = first instanceof Error ? getErrorDetails(first).name : 'ConsoleLoggedError';
    var message = args.length > 1 ? stringifyArgs(args) : details.message;
    postToParent({
      type: 'error',
      source: 'CONSOLE_ERROR',
      message: message,
      name: name,
      stack: details.stack,
      timestamp: Date.now()
    });
    if (originalConsoleError) {
      originalConsoleError.apply(console, args);
    }
  };

  window.addEventListener('error', function(event) {
    var details = event.error ? getErrorDetails(event.error) : {
      message: event.message || 'Script error',
      name: 'GlobalError',
      stack: null
    };
    postToParent({
      type: 'error',
      source: 'global',
      message: details.message,
      name: details.name,
      stack: details.stack,
      timestamp: Date.now()
    });
  });

  window.addEventListener('unhandledrejection', function(event) {
    var details = getErrorDetails(event.reason);
    postToParent({
      type: 'error',
      source: 'unhandledrejection',
      message: details.message || 'Unhandled Promise Rejection',
      name: details.name || 'UnhandledRejection',
      stack: details.stack,
      timestamp: Date.now()
    });
  });

  // 2. Prevent Scroll Chaining
(function() {
  if (window.__GEMINI_SCROLL_CHAINING_GUARD_INSTALLED__) {
    return;
  }
  window.__GEMINI_SCROLL_CHAINING_GUARD_INSTALLED__ = true;

  var SCROLL_KEYS = {
    'ArrowUp': 1, 'ArrowDown': 1, 'ArrowLeft': 1, 'ArrowRight': 1,
    ' ': 1, 'Spacebar': 1, 'PageUp': 1, 'PageDown': 1, 'Home': 1, 'End': 1
  };
  var HORIZONTAL_KEYS = { 'ArrowLeft': 1, 'ArrowRight': 1 };
  var SPACE_KEYS = { ' ': 1, 'Spacebar': 1 };
  var INTERACTIVE_SPACE_SELECTOR =
    "button, a, summary, [role='button'], [role='checkbox'], [role='tab'], [role='switch'], [role='menuitem'], [role='option'], [role='radio'], [role='slider']";

  function isTextEntryTarget(target) {
    if (!target) return false;
    var tagName = target.tagName;
    return tagName === 'INPUT' || tagName === 'TEXTAREA' ||
      tagName === 'SELECT' || target.isContentEditable === true;
  }

  function isInteractiveSpaceTarget(target) {
    if (!target) return false;
    var tagName = target.tagName;
    if (tagName === 'BUTTON' || tagName === 'A' || tagName === 'SUMMARY') {
      return true;
    }
    return typeof target.closest === 'function' && Boolean(target.closest(INTERACTIVE_SPACE_SELECTOR));
  }

  function canScroll(node, horizontal) {
    var overflows = horizontal ? node.scrollWidth > node.clientWidth
                               : node.scrollHeight > node.clientHeight;
    if (!overflows) return false;
    var style = window.getComputedStyle(node);
    var overflow = horizontal ? style.overflowX : style.overflowY;
    return overflow === 'auto' || overflow === 'scroll';
  }

  function hasScrollableAncestor(target, horizontal) {
    var node = target;
    while (node && node !== document.documentElement) {
      if (canScroll(node, horizontal)) return true;
      node = node.parentElement;
    }
    return false;
  }

  function rootCanScroll(horizontal) {
    var scroller = document.scrollingElement || document.documentElement;
    if (!scroller) return false;
    return horizontal ? scroller.scrollWidth > window.innerWidth + 1
                      : scroller.scrollHeight > window.innerHeight + 1;
  }

  window.addEventListener('keydown', function(event) {
    if (!SCROLL_KEYS[event.key]) return;
    if (event.defaultPrevented) return;
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (isTextEntryTarget(event.target)) return;
    if (SPACE_KEYS[event.key] && isInteractiveSpaceTarget(event.target)) return;

    var horizontal = !!HORIZONTAL_KEYS[event.key];
    if (rootCanScroll(horizontal)) return;
    if (hasScrollableAncestor(event.target, horizontal)) return;

    event.preventDefault();
  }, { passive: false });
})();
})();
(function() {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return;
  }
  var SCHEME_RE = /^[a-zA-Z][a-zA-Z0-9+.-]*:/;
  var PROTOCOL_RELATIVE_RE = /^\/\/[^/\s\\]/;

  function postBlocked(href) {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage(
        {
          type: 'blockedRelativeNavigation',
          href: typeof href === 'string' ? href.slice(0, 200) : ''
        },
        '*'
      );
    }
  }

  function parseHttpUrl(raw) {
    try {
      var parsed = new URL(raw);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed;
      }
    } catch (err) {}
    return null;
  }

  // SafeContentFrame runs on protocol 'blob:' with origin 'https://<hash>.scf.usercontent.goog'
  // (or on 'https:' under unsafeDocumentWrite), so compare origin regardless of loc.protocol.
  function isSameSandboxOriginHttpUrl(parsed) {
    var loc = window.location;
    return Boolean(loc && loc.origin && loc.origin !== 'null' && parsed.origin === loc.origin);
  }

  function isSameDocumentHashUrl(parsed) {
    var loc = window.location;
    if (!loc || !parsed.hash) {
      return false;
    }
    return (
      parsed.protocol === loc.protocol &&
      parsed.origin === loc.origin &&
      parsed.pathname === loc.pathname &&
      parsed.search === loc.search
    );
  }

  // Action-less forms and href="" resolve to the current blob: URL (plus a query string for GET),
  // which cannot be re-fetched and lands on an error page instead of reloading the preview.
  function isCurrentBlobDocumentUrl(parsed) {
    var loc = window.location;
    if (!loc || loc.protocol !== 'blob:' || parsed.protocol !== 'blob:') {
      return false;
    }
    var currentHref = typeof loc.href === 'string' ? loc.href : '';
    return parsed.href.split(/[?#]/)[0] === currentHref.split(/[?#]/)[0];
  }

  function getExternalBaseUrl() {
    var baseEl = document.querySelector('base[href]');
    if (!baseEl) {
      return null;
    }
    var rawBase = (baseEl.getAttribute('href') || '').trim();
    if (!rawBase) {
      return null;
    }
    var candidate = PROTOCOL_RELATIVE_RE.test(rawBase) ? 'https:' + rawBase : rawBase;
    var parsed = parseHttpUrl(candidate);
    if (!parsed || isSameSandboxOriginHttpUrl(parsed)) {
      return null;
    }
    return parsed;
  }

  function getTargetElement(target) {
    if (!target) {
      return null;
    }
    return target.nodeType === 1 ? target : target.parentElement || null;
  }

  function isPrimaryUnmodifiedClick(event) {
    return (
      (typeof event.button !== 'number' || event.button === 0) &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey
    );
  }

  function openExternalUrl(url) {
    if (typeof window.open === 'function') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  }

  function handleExternalOrSameOriginHttp(event, rawHref, parsed, targetAttr, forceOpenInNewTab) {
    if (isSameDocumentHashUrl(parsed)) {
      return;
    }
    if (isSameSandboxOriginHttpUrl(parsed)) {
      event.preventDefault();
      postBlocked(rawHref);
      return;
    }
    if ((forceOpenInNewTab || targetAttr !== '_blank') && isPrimaryUnmodifiedClick(event)) {
      event.preventDefault();
      openExternalUrl(parsed.href);
    }
  }

  // Bubble phase on window so guest SPA routers and document click listeners that call
  // event.preventDefault() run before this fallback intercepts the navigation.
  window.addEventListener('click', function(event) {
    if (event.defaultPrevented) {
      return;
    }
    var element = getTargetElement(event.target);
    if (!element || typeof element.closest !== 'function') {
      return;
    }
    var anchor = element.closest('a[href], area[href]');
    if (!anchor || anchor.hasAttribute('download')) {
      return;
    }
    var rawHref = (anchor.getAttribute('href') || '').trim();
    // Empty href="" is a cross-document navigation to the current document (or <base href>), so it
    // falls through to the external-base / blocked handling below instead of returning early.
    if (rawHref.charAt(0) === '#') {
      return;
    }
    var targetAttr = (anchor.getAttribute('target') || '').trim().toLowerCase();
    var isBlob = Boolean(window.location && window.location.protocol === 'blob:');

    if (PROTOCOL_RELATIVE_RE.test(rawHref)) {
      var protoUrl = parseHttpUrl('https:' + rawHref);
      if (protoUrl) {
        handleExternalOrSameOriginHttp(event, rawHref, protoUrl, targetAttr, isBlob);
      }
      return;
    }

    if (SCHEME_RE.test(rawHref)) {
      var scheme = rawHref.slice(0, rawHref.indexOf(':') + 1).toLowerCase();
      if (scheme === 'file:') {
        event.preventDefault();
        postBlocked(rawHref);
        return;
      }
      if (scheme !== 'http:' && scheme !== 'https:') {
        return;
      }
      var httpUrl = parseHttpUrl(rawHref);
      if (httpUrl) {
        handleExternalOrSameOriginHttp(event, rawHref, httpUrl, targetAttr, false);
      }
      return;
    }

    var externalBase = getExternalBaseUrl();
    if (externalBase) {
      try {
        var resolvedExternal = new URL(rawHref, externalBase.href);
        if (resolvedExternal.protocol === 'http:' || resolvedExternal.protocol === 'https:') {
          if (targetAttr !== '_blank' && isPrimaryUnmodifiedClick(event)) {
            event.preventDefault();
            openExternalUrl(resolvedExternal.href);
          }
          return;
        }
      } catch (err) {}
    }

    event.preventDefault();
    postBlocked(rawHref);
  });

  // Bubble-phase submit fallback so relative/same-origin/actionless <form> submissions are blocked
  // on browsers without Navigation API and on target="_blank" forms while preserving SPA onSubmit
  // handlers that call event.preventDefault() and in-document method="dialog" forms.
  window.addEventListener('submit', function(event) {
    if (event.defaultPrevented) {
      return;
    }
    var element = getTargetElement(event.target);
    if (!element) {
      return;
    }
    var form =
      element.tagName && element.tagName.toUpperCase() === 'FORM'
        ? element
        : typeof element.closest === 'function'
          ? element.closest('form')
          : null;
    if (!form || typeof form.getAttribute !== 'function') {
      return;
    }
    var submitter = event.submitter;
    var hasSubmitterMethod = Boolean(
      submitter && typeof submitter.hasAttribute === 'function' && submitter.hasAttribute('formmethod')
    );
    var method = (
      (hasSubmitterMethod ? submitter.getAttribute('formmethod') : form.getAttribute('method')) || ''
    )
      .trim()
      .toLowerCase();
    if (method === 'dialog') {
      return;
    }
    var hasSubmitterAction = Boolean(
      submitter && typeof submitter.hasAttribute === 'function' && submitter.hasAttribute('formaction')
    );
    var rawAction = (
      (hasSubmitterAction ? submitter.getAttribute('formaction') : form.getAttribute('action')) || ''
    ).trim();

    if (PROTOCOL_RELATIVE_RE.test(rawAction)) {
      var protoActionUrl = parseHttpUrl('https:' + rawAction);
      if (protoActionUrl && isSameSandboxOriginHttpUrl(protoActionUrl)) {
        event.preventDefault();
        postBlocked(rawAction);
      }
      return;
    }

    if (SCHEME_RE.test(rawAction)) {
      var actionScheme = rawAction.slice(0, rawAction.indexOf(':') + 1).toLowerCase();
      if (actionScheme === 'file:') {
        event.preventDefault();
        postBlocked(rawAction);
        return;
      }
      if (actionScheme !== 'http:' && actionScheme !== 'https:') {
        return;
      }
      var httpActionUrl = parseHttpUrl(rawAction);
      if (httpActionUrl && isSameSandboxOriginHttpUrl(httpActionUrl)) {
        event.preventDefault();
        postBlocked(rawAction);
      }
      return;
    }

    var externalBase = getExternalBaseUrl();
    if (externalBase) {
      try {
        var resolvedAction = new URL(rawAction, externalBase.href);
        if (
          (resolvedAction.protocol === 'http:' || resolvedAction.protocol === 'https:') &&
          !isSameSandboxOriginHttpUrl(resolvedAction)
        ) {
          return;
        }
      } catch (err) {}
    }

    event.preventDefault();
    postBlocked(rawAction);
  });

  // Defense-in-depth for cross-document relative navigations that bypass click/submit (for example
  // programmatic form.submit() or clicks whose propagation was stopped without preventDefault).
  if (window.navigation && typeof window.navigation.addEventListener === 'function') {
    window.navigation.addEventListener('navigate', function(event) {
      if (
        event.defaultPrevented ||
        !event.cancelable ||
        event.hashChange ||
        event.downloadRequest ||
        event.navigationType === 'reload'
      ) {
        return;
      }
      var dest = event.destination;
      if (!dest || dest.sameDocument) {
        return;
      }
      var destUrl = typeof dest.url === 'string' ? dest.url.trim() : '';
      var isBlockedDest = false;
      if (!destUrl || destUrl === 'about:blank' || destUrl === 'about:blank#blocked') {
        isBlockedDest = true;
      } else {
        try {
          var parsedDest = new URL(destUrl);
          if (
            parsedDest.protocol === 'file:' ||
            ((parsedDest.protocol === 'http:' || parsedDest.protocol === 'https:') &&
              isSameSandboxOriginHttpUrl(parsedDest)) ||
            isCurrentBlobDocumentUrl(parsedDest)
          ) {
            isBlockedDest = true;
          }
        } catch (err) {
          isBlockedDest = true;
        }
      }
      if (!isBlockedDest) {
        return;
      }
      event.preventDefault();
      var sourceEl = event.sourceElement;
      var reportedHref = '';
      if (sourceEl && typeof sourceEl.getAttribute === 'function') {
        reportedHref = (
          sourceEl.getAttribute('formaction') ||
          sourceEl.getAttribute('href') ||
          sourceEl.getAttribute('action') ||
          ''
        ).trim();
        if (!reportedHref && sourceEl.form && typeof sourceEl.form.getAttribute === 'function') {
          reportedHref = (sourceEl.form.getAttribute('action') || '').trim();
        }
      }
      if (
        !reportedHref &&
        destUrl &&
        destUrl.charAt(0) !== ':' &&
        destUrl.indexOf('blob:') !== 0 &&
        destUrl !== 'about:blank' &&
        destUrl !== 'about:blank#blocked'
      ) {
        reportedHref = destUrl;
      }
      postBlocked(reportedHref);
    });
  }
})();
(function() {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return;
  }
  document.addEventListener('input', function(event) {
    var target = event.target;
    if (
      target &&
      (target.isContentEditable === true ||
        (typeof target.hasAttribute === 'function' && target.hasAttribute('contenteditable')))
    ) {
      if (!document.documentElement) {
        return;
      }
      var clonedDoc = document.cloneNode(true);
      var injectedScripts = clonedDoc.querySelectorAll('[data-bard-client-injected="true"]');
      for (var i = 0; i < injectedScripts.length; i++) {
        if (injectedScripts[i].parentNode) {
          injectedScripts[i].parentNode.removeChild(injectedScripts[i]);
        }
      }
      window.parent.postMessage(
        {
          type: 'inlineEdit',
          html: '<!DOCTYPE html>\n' + clonedDoc.documentElement.outerHTML
        },
        '*'
      );
    }
  });
})();
(function() {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return;
  }
  var OVERLAY_SELECTOR =
    'dialog[open], [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [role="combobox"][aria-expanded="true"]';

  function isVisibleOverlay(element) {
    if (element.closest('[hidden], [aria-hidden="true"], [inert]')) {
      return false;
    }
    if (window.getComputedStyle(element).visibility === 'hidden') {
      return false;
    }
    for (var cur = element; cur; cur = cur.parentElement) {
      if (window.getComputedStyle(cur).display === 'none') {
        return false;
      }
    }
    return true;
  }

  function hasOpenOverlay() {
    var candidates = document.querySelectorAll(OVERLAY_SELECTOR);
    for (var i = 0; i < candidates.length; i++) {
      if (isVisibleOverlay(candidates[i])) {
        return true;
      }
    }
    try {
      if (document.querySelector('[popover]:popover-open')) {
        return true;
      }
    } catch (err) {}
    return false;
  }

  function isNonEmptySearchInput(target) {
    return Boolean(target) &&
      target.tagName === 'INPUT' &&
      typeof target.type === 'string' &&
      target.type.toLowerCase() === 'search' &&
      typeof target.value === 'string' &&
      target.value.length > 0;
  }

  function hasTextSelection() {
    var selection = typeof window.getSelection === 'function' ? window.getSelection() : null;
    return Boolean(selection) && !selection.isCollapsed && String(selection.toString()).trim().length > 0;
  }

  function isPlainEscape(event) {
    return event.key === 'Escape' &&
      !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey &&
      !event.isComposing && !event.repeat && event.keyCode !== 229;
  }

  var blockedOnCapture = false;
  window.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
      blockedOnCapture =
        hasOpenOverlay() || isNonEmptySearchInput(event.target) || hasTextSelection();
    }
  }, { capture: true });

  window.addEventListener('keydown', function(event) {
    if (!isPlainEscape(event) || event.defaultPrevented || blockedOnCapture) {
      return;
    }
    setTimeout(function() {
      if (event.defaultPrevented) {
        return;
      }
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'escapeKey' }, '*');
      }
    }, 0);
  });
})();

        const MSCONFIG_FALLBACK_LOGO = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='260' height='64' viewBox='0 0 260 64'><rect width='260' height='64' rx='10' fill='white'/><rect x='6' y='10' width='44' height='44' rx='10' fill='#0284c7'/><rect x='30' y='18' width='8' height='8' fill='white'/><rect x='38' y='28' width='8' height='8' fill='white'/><rect x='22' y='34' width='8' height='8' fill='white'/><text x='60' y='38' font-family='Inter,Arial,sans-serif' font-size='28' font-weight='800' fill='#0f172a'>ms<tspan fill='#94a3b8'>config</tspan></text><text x='60' y='52' font-family='Inter,Arial,sans-serif' font-size='10' fill='#64748b'>Equipos y Servicios Tecnológicos</text></svg>`);
        const LOGO_KEY = 'msconfig_saved_logo';
        const DB_KEY = 'msconfig_db_v1';
        const BIZ_KEY = 'msconfig_biz_v1';

        let fbApp = null;
        let fbDb = null;
        let fbConnected = false;
        let fbUnsubscribe = null;
        let fbIgnoreNextRemote = false;

        let loginFails = 0;
        let loginLockUntil = 0;
        let currentSlide = 0;
        const slides = [
            { badge: 'MSCONFIG • TRINIDAD - BENI', title: 'Equipos y Servicios Tecnológicos', desc: 'Gestiona cotizaciones verticales, notas de venta, inventario sincronizado y respaldos en la nube con acceso protegido.' },
            { badge: 'SOPORTE Y REDES', title: 'Cotizaciones Profesionales al Instante', desc: 'Genera reportes en PDF con tu logotipo y numeración autoincrementable sin errores.' },
            { badge: 'SEGURIDAD PRIVADA', title: 'Control Total de tu Negocio', desc: 'Administra operadores autorizados, precios, clientes y configuración desde un solo panel.' }
        ];

        let state = {
            productsDB: [
                { id: 'p1', detail: 'Antivirus Kaspersky Next EDR Foundations 1 año', brand: 'Kaspersky', model: 'EDR', color: 'Digital', qty: 1, price: 220 },
                { id: 'p2', detail: 'Drump para impresora', brand: 'Genérico', model: 'CF219A', color: 'Negro', qty: 1, price: 320 }
            ],
            quoteRows: [
                { detail: '', brand: '', model: '', color: '', unit: 'Unidad', qty: 1, price: 0, stock: 'Manual' },
                { detail: '', brand: '', model: '', color: '', unit: 'Unidad', qty: 1, price: 0, stock: 'Manual' },
                { detail: '', brand: '', model: '', color: '', unit: 'Unidad', qty: 1, price: 0, stock: 'Manual' },
                { detail: '', brand: '', model: '', color: '', unit: 'Unidad', qty: 1, price: 0, stock: 'Manual' }
            ],
            saleRows: [{ detail: 'Alexa 5ta Gen', unit: 'Unidad', qty: 1, price: 800 }],
            serviceRows: [{ detail: 'Mantenimiento preventivo y limpieza interna', qty: 1, price: 250 }],
            quotesHistory: [],
            salesHistory: [],
            purchasesDB: [],
            clientsDB: [],
            usersDB: [{ user: 'admin', pass: 'Miequipo09' }],
            biz: {
                name: 'MSCONFIG',
                nit: '7648278014',
                phone: '+591 77463893',
                email: 'msconfigbeni@gmail.com',
                address: 'Zona Sitraluz, Calle #3 S/N, Trinidad - Beni',
                facebook: 'fb.com/msconfigbeni',
                instagram: '@msconfigbeni',
                quotePrefix: 'COT-',
                quoteNext: 1,
                servicePrefix: 'SRV-',
                serviceNext: 1,
                salePrefix: 'NV-',
                saleNext: 1
            }
        };

        function cargarPersistencia() {
            try {
                const rawDb = localStorage.getItem(DB_KEY);
                if (rawDb) {
                    const parsed = JSON.parse(rawDb);
                    if (Array.isArray(parsed.productsDB)) state.productsDB = parsed.productsDB;
                    if (Array.isArray(parsed.quotesHistory)) state.quotesHistory = parsed.quotesHistory;
                    if (Array.isArray(parsed.salesHistory)) state.salesHistory = parsed.salesHistory;
                    if (Array.isArray(parsed.purchasesDB)) state.purchasesDB = parsed.purchasesDB;
                    if (Array.isArray(parsed.clientsDB)) state.clientsDB = parsed.clientsDB;
                    if (Array.isArray(parsed.usersDB) && parsed.usersDB.length) state.usersDB = parsed.usersDB;
                }
                const rawBiz = localStorage.getItem(BIZ_KEY);
                if (rawBiz) state.biz = { ...state.biz, ...JSON.parse(rawBiz) };
            } catch (e) {}
        }
        function guardarPersistencia() {
            try {
                localStorage.setItem(DB_KEY, JSON.stringify({ productsDB: state.productsDB, quotesHistory: state.quotesHistory, salesHistory: state.salesHistory, purchasesDB: state.purchasesDB || [], clientsDB: state.clientsDB || [], usersDB: state.usersDB }));
                localStorage.setItem(BIZ_KEY, JSON.stringify(state.biz));
            } catch (e) {}
            if (fbConnected && fbDb) {
                sincronizarEstadoAFirebase();
            }
        }

        function inicializarFirebaseReal(cfg) {
            if (!cfg || !cfg.apiKey || !cfg.projectId || typeof firebase === 'undefined') return false;
            try {
                if (fbUnsubscribe) { try { fbUnsubscribe(); } catch (e) {} fbUnsubscribe = null; }
                fbApp = (firebase.apps && firebase.apps.length) ? firebase.app() : firebase.initializeApp(cfg);
                fbDb = firebase.firestore();
                fbConnected = true;

                const docRef = fbDb.collection('msconfig_sistema').doc('estado_global');
                fbUnsubscribe = docRef.onSnapshot(snap => {
                    if (fbIgnoreNextRemote) {
                        fbIgnoreNextRemote = false;
                        return;
                    }
                    if (snap.exists) {
                        const data = snap.data() || {};
                        if (Array.isArray(data.productsDB)) state.productsDB = data.productsDB;
                        if (Array.isArray(data.quotesHistory)) state.quotesHistory = data.quotesHistory;
                        if (Array.isArray(data.salesHistory)) state.salesHistory = data.salesHistory;
                        if (Array.isArray(data.purchasesDB)) state.purchasesDB = data.purchasesDB;
                        if (Array.isArray(data.clientsDB)) state.clientsDB = data.clientsDB;
                        if (Array.isArray(data.usersDB) && data.usersDB.length) state.usersDB = data.usersDB;
                        if (data.biz && typeof data.biz === 'object') state.biz = { ...state.biz, ...data.biz };
                        try {
                            localStorage.setItem(DB_KEY, JSON.stringify({ productsDB: state.productsDB, quotesHistory: state.quotesHistory, salesHistory: state.salesHistory, purchasesDB: state.purchasesDB || [], clientsDB: state.clientsDB || [], usersDB: state.usersDB }));
                            localStorage.setItem(BIZ_KEY, JSON.stringify(state.biz));
                        } catch (e) {}
                        actualizarNumeracion();
                        renderHistoriales();
                        renderUsuariosDB();
                        if (typeof renderInventarioTabla === 'function') renderInventarioTabla();
                        if (typeof renderizarCajaYReportes === 'function') renderizarCajaYReportes();
                        if (typeof verificarCuentasVencidas === 'function') verificarCuentasVencidas();
                    }
                }, err => {
                    console.warn('Firestore snapshot error:', err);
                });
                return true;
            } catch (err) {
                console.warn('Error inicializando Firebase:', err);
                fbConnected = false;
                return false;
            }
        }

        function sincronizarEstadoAFirebase(mostrarAviso = false) {
            if (!fbConnected || !fbDb) return;
            try {
                fbIgnoreNextRemote = true;
                const payload = {
                    productsDB: state.productsDB || [],
                    quotesHistory: state.quotesHistory || [],
                    salesHistory: state.salesHistory || [],
                    purchasesDB: state.purchasesDB || [],
                    clientsDB: state.clientsDB || [],
                    usersDB: state.usersDB || [],
                    biz: state.biz || {},
                    updatedAt: new Date().toISOString()
                };
                fbDb.collection('msconfig_sistema').doc('estado_global').set(payload, { merge: true })
                    .then(() => {
                        if (mostrarAviso) mostrarToast('Datos sincronizados en Firebase Firestore.');
                    })
                    .catch(err => {
                        fbIgnoreNextRemote = false;
                        console.warn('Error guardando en Firestore:', err);
                        if (mostrarAviso) mostrarToast('No se pudo subir a Firestore. Revisa las reglas de seguridad.');
                    });
            } catch (e) {
                fbIgnoreNextRemote = false;
            }
        }

        function fmt(val) {
            const n = parseFloat(val) || 0;
            return 'Bs. ' + n.toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        }

        let toastTimer = null;
        function mostrarToast(msg) {
            const el = document.getElementById('toastMsg');
            const tx = document.getElementById('toastText');
            if (!el || !tx) return;
            tx.textContent = msg;
            el.classList.remove('hidden');
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
        }

        function actualizarNumeracion() {
            const qPref = state.biz.quotePrefix || 'COT-';
            const srvPref = state.biz.servicePrefix || 'SRV-';
            const sPref = state.biz.salePrefix || 'NV-';
            const qNum = qPref + String(state.biz.quoteNext || 1).padStart(4, '0');
            const srvNum = srvPref + String(state.biz.serviceNext || 1).padStart(4, '0');
            const sNum = sPref + String(state.biz.saleNext || 1).padStart(4, '0');
            const qEl = document.getElementById('quoteNumberDisplay');
            if (qEl) qEl.textContent = 'N° ' + qNum;
            const srvEl = document.getElementById('serviceNumberDisplay');
            if (srvEl) srvEl.textContent = 'N° ' + srvNum;
            const sEl = document.getElementById('saleNumberDisplay');
            if (sEl) sEl.textContent = 'N° ' + sNum;

            const bizName = document.getElementById('bizName');
            if (bizName) bizName.value = state.biz.name || 'MSCONFIG';
            const bizNit = document.getElementById('bizNit');
            if (bizNit) bizNit.value = state.biz.nit || '7648278014';
            const bizPhone = document.getElementById('bizPhone');
            if (bizPhone) bizPhone.value = state.biz.phone || '+591 77463893';
            const bizEmail = document.getElementById('bizEmail');
            if (bizEmail) bizEmail.value = state.biz.email || 'msconfigbeni@gmail.com';
            const bizFb = document.getElementById('bizFb');
            if (bizFb) bizFb.value = state.biz.facebook || 'fb.com/msconfigbeni';
            const bizIg = document.getElementById('bizIg');
            if (bizIg) bizIg.value = state.biz.instagram || '@msconfigbeni';
            const bizQPref = document.getElementById('bizQuotePrefix');
            if (bizQPref) bizQPref.value = qPref;
            const bizQNext = document.getElementById('bizQuoteNext');
            if (bizQNext) bizQNext.value = state.biz.quoteNext || 1;
            const bizSrvPref = document.getElementById('bizServicePrefix');
            if (bizSrvPref) bizSrvPref.value = srvPref;
            const bizSrvNext = document.getElementById('bizServiceNext');
            if (bizSrvNext) bizSrvNext.value = state.biz.serviceNext || 1;
            const bizSPref = document.getElementById('bizSalePrefix');
            if (bizSPref) bizSPref.value = sPref;
            const bizSNext = document.getElementById('bizSaleNext');
            if (bizSNext) bizSNext.value = state.biz.saleNext || 1;

            const hdrName = document.getElementById('hdrBizName');
            if (hdrName) hdrName.textContent = state.biz.name || 'MSCONFIG';
            const hdrNit = document.getElementById('hdrBizNit');
            if (hdrNit) hdrNit.textContent = state.biz.nit || '7648278014';
            const hdrPhone = document.getElementById('hdrBizPhone');
            if (hdrPhone) hdrPhone.textContent = state.biz.phone || '+591 77463893';

            // Sincronizar datos de la empresa en los membretes de todos los formularios
            document.querySelectorAll('.biz-name-text').forEach(el => el.textContent = state.biz.name || 'MSCONFIG');
            document.querySelectorAll('.biz-nit-text').forEach(el => el.textContent = state.biz.nit || '7648278014');
            document.querySelectorAll('.biz-phone-text').forEach(el => el.textContent = state.biz.phone || '+591 77463893');
            document.querySelectorAll('.biz-email-text').forEach(el => el.textContent = state.biz.email || 'msconfigbeni@gmail.com');
            document.querySelectorAll('.biz-address-text').forEach(el => el.textContent = state.biz.address || 'Zona Sitraluz, Calle #3 S/N, Trinidad - Beni');
            document.querySelectorAll('.biz-fb-text').forEach(el => el.textContent = state.biz.facebook || 'fb.com/msconfigbeni');
            document.querySelectorAll('.biz-ig-text').forEach(el => el.textContent = state.biz.instagram || '@msconfigbeni');
        }

        function switchTab(tab) {
            document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
            const panel = document.getElementById('tab-' + tab);
            if (panel) panel.classList.remove('hidden');
            document.querySelectorAll('.tab-btn').forEach(b => {
                b.className = 'tab-btn px-3 py-1.5 rounded-xl text-xs font-bold text-slate-300 hover:bg-white/10 shrink-0 flex items-center gap-1.5';
            });
            const activeBtn = document.getElementById('tabBtn-' + tab);
            if (activeBtn) {
                activeBtn.className = 'tab-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-blue-600 text-white shrink-0 flex items-center gap-1.5';
            }
            if (tab === 'reports' && typeof renderizarCajaYReportes === 'function') renderizarCajaYReportes();
            if (tab === 'inventory' && typeof renderInventarioTabla === 'function') renderInventarioTabla();
            if (window.lucide) lucide.createIcons();
        }

        function actualizarSlide() {
            const s = slides[currentSlide] || slides[0];
            const b = document.getElementById('loginSlideBadge');
            const t = document.getElementById('loginSlideTitle');
            const d = document.getElementById('loginSlideDesc');
            if (b) b.textContent = s.badge;
            if (t) t.textContent = s.title;
            if (d) d.textContent = s.desc;

            const bg = document.getElementById('loginSlideBg');
            if (bg) {
                try {
                    const imgs = JSON.parse(localStorage.getItem('msconfig_slide_imgs') || '["","",""]');
                    bg.style.backgroundImage = imgs[currentSlide] ? `url('${imgs[currentSlide]}')` : '';
                } catch (e) {}
            }
            document.querySelectorAll('.login-dot').forEach((dot, i) => {
                dot.className = i === currentSlide
                    ? 'login-dot h-1.5 w-6 rounded-full bg-sky-400 transition-all'
                    : 'login-dot h-1.5 w-2 rounded-full bg-white/30 transition-all';
            });
        }
        function irASlideLogin(i) { currentSlide = i; actualizarSlide(); }
        function moverSlideLogin(dir) { currentSlide = (currentSlide + dir + slides.length) % slides.length; actualizarSlide(); }

        function toggleVerPasswordLogin() {
            const inp = document.getElementById('loginPassword');
            if (!inp) return;
            inp.type = inp.type === 'password' ? 'text' : 'password';
        }

        function iniciarSesionDemo(e) {
            e.preventDefault();
            const errBox = document.getElementById('loginErrorBox');
            const lockBox = document.getElementById('loginLockBox');
            if (Date.now() < loginLockUntil) {
                if (lockBox) {
                    lockBox.textContent = 'Demasiados intentos fallidos. Intenta de nuevo en unos minutos.';
                    lockBox.classList.remove('hidden');
                }
                return;
            }
            const u = document.getElementById('loginUsername')?.value.trim();
            const p = document.getElementById('loginPassword')?.value;
            const ok = (state.usersDB || []).some(x => x.user === u && x.pass === p);
            if (!ok) {
                loginFails++;
                if (loginFails >= 3) loginLockUntil = Date.now() + 10 * 60 * 1000;
                if (errBox) {
                    errBox.textContent = 'Usuario o contraseña incorrectos.';
                    errBox.classList.remove('hidden');
                }
                return;
            }
            loginFails = 0;
            if (errBox) errBox.classList.add('hidden');
            if (lockBox) lockBox.classList.add('hidden');
            document.getElementById('loginScreen')?.classList.add('hidden');
            document.getElementById('mainApp')?.classList.remove('hidden');
            if (window.lucide) lucide.createIcons();
        }

        function cerrarSesionDemo() {
            const uEl = document.getElementById('loginUsername');
            const pEl = document.getElementById('loginPassword');
            if (uEl) uEl.value = '';
            if (pEl) pEl.value = '';
            document.getElementById('loginErrorBox')?.classList.add('hidden');
            document.getElementById('loginLockBox')?.classList.add('hidden');
            document.getElementById('mainApp')?.classList.add('hidden');
            document.getElementById('loginScreen')?.classList.remove('hidden');
        }

        function renderRows(type) {
            const isQuote = type === 'quote';
            const isService = type === 'service';
            const rows = isQuote ? state.quoteRows : (isService ? state.serviceRows : state.saleRows);
            const body = document.getElementById(isQuote ? 'quoteRowsBody' : (isService ? 'serviceRowsBody' : 'saleRowsBody'));
            const totalEl = document.getElementById(isQuote ? 'quoteTotalDisplay' : (isService ? 'serviceTotalDisplay' : 'saleTotalDisplay'));
            if (!body) return;

            let subtotal = 0;
            body.innerHTML = rows.map((r, i) => {
                const sub = (parseFloat(r.qty) || 0) * (parseFloat(r.price) || 0);
                subtotal += sub;
                if (isQuote) {
                    const hasMax = (typeof r.maxStock === 'number') && r.stock !== 'A Pedido' && r.stock !== 'Manual';
                    let stockDisplay = `<span class="text-slate-500 font-semibold text-[11px]">${r.stock || 'Manual'}</span>`;
                    if (hasMax) {
                        const rem = Math.max(0, r.maxStock - (parseInt(r.qty, 10) || 0));
                        stockDisplay = rem === 0
                            ? `<span class="text-rose-600 font-extrabold text-[11px]">0 Stock</span>`
                            : `<span class="text-emerald-600 font-bold text-[11px]">${rem} en stock</span>`;
                    }
                    return `<tr class="hover:bg-slate-50">
                        <td class="py-2 px-2 text-center font-bold text-slate-500">${i + 1}</td>
                        <td class="py-2 px-2 relative">
                            <input value="${(r.detail || '').replace(/"/g, '&quot;')}" onclick="mostrarSugerenciasProducto(${i}, this.value)" onfocus="mostrarSugerenciasProducto(${i}, this.value)" onblur="ocultarSugerenciasProducto(${i})" oninput="state.quoteRows[${i}].detail=this.value;mostrarSugerenciasProducto(${i}, this.value)" placeholder="Escribe producto o clic..." class="w-full px-2 py-1 text-xs bg-transparent border border-transparent focus:border-blue-400 focus:bg-white rounded focus:outline-none">
                            <div id="quoteSuggest-${i}" class="hidden absolute left-2 right-2 top-full z-50 mt-0.5 bg-white border border-slate-200 rounded-xl shadow-2xl max-h-56 overflow-y-auto min-w-[260px]"></div>
                        </td>
                        <td class="py-2 px-2"><input value="${(r.brand || '').replace(/"/g, '&quot;')}" oninput="state.quoteRows[${i}].brand=this.value" placeholder="Marca" class="w-full px-1.5 py-1 text-xs bg-transparent focus:bg-white rounded focus:outline-none"></td>
                        <td class="py-2 px-2"><input value="${(r.model || '').replace(/"/g, '&quot;')}" oninput="state.quoteRows[${i}].model=this.value" placeholder="Modelo" class="w-full px-1.5 py-1 text-xs bg-transparent focus:bg-white rounded focus:outline-none"></td>
                        <td class="py-2 px-2"><input value="${(r.color || '').replace(/"/g, '&quot;')}" oninput="state.quoteRows[${i}].color=this.value" placeholder="Color" class="w-full px-1.5 py-1 text-xs bg-transparent focus:bg-white rounded focus:outline-none"></td>
                        <td class="py-2 px-2"><input value="${(r.unit || 'Unidad').replace(/"/g, '&quot;')}" oninput="state.quoteRows[${i}].unit=this.value" class="w-16 px-1.5 py-1 text-xs bg-transparent focus:bg-white rounded focus:outline-none"></td>
                        <td class="py-2 px-2"><input type="number" min="0" ${hasMax ? `max="${r.maxStock}"` : ''} value="${r.qty ?? 1}" oninput="actualizarCantidadCotizacion(${i}, this.value)" class="w-14 mx-auto block text-center px-1 py-1 text-xs font-bold bg-slate-50 border border-slate-200 rounded"></td>
                        <td class="py-2 px-2"><input type="number" min="0" step="0.01" value="${r.price || 0}" oninput="state.quoteRows[${i}].price=parseFloat(this.value)||0;renderRows('quote')" class="w-20 ml-auto block text-right px-1.5 py-1 text-xs font-bold bg-slate-50 border border-slate-200 rounded"></td>
                        <td class="py-2 px-2 text-center">${stockDisplay}</td>
                        <td class="py-2 px-2 text-right font-extrabold text-slate-900">${sub.toFixed(2)}</td>
                        <td class="py-2 px-2 text-center"><button type="button" onclick="state.quoteRows.splice(${i},1);renderRows('quote')" class="text-slate-400 hover:text-rose-600 font-bold">✕</button></td>
                    </tr>`;
                }
                if (isService) {
                    return `<tr class="hover:bg-slate-50">
                        <td class="py-2 px-2 text-center font-bold text-slate-500">${i + 1}</td>
                        <td class="py-2 px-2"><input value="${(r.detail || '').replace(/"/g, '&quot;')}" oninput="state.serviceRows[${i}].detail=this.value" placeholder="Descripción del servicio..." class="w-full px-2 py-1 text-xs bg-transparent focus:bg-white rounded focus:outline-none"></td>
                        <td class="py-2 px-2"><input type="number" min="0" step="1" value="${r.qty ?? 1}" oninput="actualizarCalculoServicio(${i}, 'qty', this.value)" class="w-16 mx-auto block text-center px-1 py-1 text-xs font-bold bg-slate-50 border border-slate-200 rounded"></td>
                        <td class="py-2 px-2"><input type="number" min="0" step="0.01" value="${r.price ?? 0}" oninput="actualizarCalculoServicio(${i}, 'price', this.value)" class="w-24 ml-auto block text-right px-1.5 py-1 text-xs font-bold bg-slate-50 border border-slate-200 rounded"></td>
                        <td id="serviceRowSub-${i}" class="py-2 px-2 text-right font-extrabold text-slate-900">${sub.toFixed(2)}</td>
                        <td class="py-2 px-2 text-center"><button type="button" onclick="state.serviceRows.splice(${i},1);renderRows('service')" class="text-slate-400 hover:text-rose-600 font-bold">✕</button></td>
                    </tr>`;
                }
                return `<tr class="hover:bg-slate-50">
                    <td class="py-2 px-2 text-center font-bold text-slate-500">${i + 1}</td>
                    <td class="py-2 px-2"><input value="${(r.detail || '').replace(/"/g, '&quot;')}" oninput="state.saleRows[${i}].detail=this.value" placeholder="Producto o servicio..." class="w-full px-2 py-1 text-xs bg-transparent focus:bg-white rounded focus:outline-none"></td>
                    <td class="py-2 px-2 text-center"><input value="${(r.unit || 'Unidad').replace(/"/g, '&quot;')}" oninput="state.saleRows[${i}].unit=this.value" class="w-20 mx-auto block text-center px-1 py-1 text-xs bg-transparent focus:bg-white rounded focus:outline-none"></td>
                    <td class="py-2 px-2"><input type="number" min="0" step="1" value="${r.qty ?? 1}" oninput="state.saleRows[${i}].qty=parseFloat(this.value)||0;renderRows('sale')" class="w-16 mx-auto block text-center px-1 py-1 text-xs font-bold bg-slate-50 border border-slate-200 rounded"></td>
                    <td class="py-2 px-2"><input type="number" min="0" step="0.01" value="${r.price ?? 0}" oninput="state.saleRows[${i}].price=parseFloat(this.value)||0;renderRows('sale')" class="w-24 ml-auto block text-right px-1.5 py-1 text-xs font-bold bg-slate-50 border border-slate-200 rounded"></td>
                    <td class="py-2 px-2 text-right font-extrabold text-slate-900">${sub.toFixed(2)}</td>
                    <td class="py-2 px-2 text-center"><button type="button" onclick="state.saleRows.splice(${i},1);renderRows('sale')" class="text-slate-400 hover:text-rose-600 font-bold">✕</button></td>
                </tr>`;
            }).join('');

            if (isQuote) {
                if (totalEl) totalEl.textContent = fmt(subtotal);
            } else if (isService) {
                const disc = parseFloat(document.getElementById('serviceDiscountInput')?.value) || 0;
                const subEl = document.getElementById('serviceSubtotalDisplay');
                if (subEl) subEl.textContent = fmt(subtotal);
                if (totalEl) totalEl.textContent = fmt(Math.max(0, subtotal - disc));
            } else {
                const disc = parseFloat(document.getElementById('saleDiscountInput')?.value) || 0;
                const subEl = document.getElementById('saleSubtotalDisplay');
                if (subEl) subEl.textContent = fmt(subtotal);
                if (totalEl) totalEl.textContent = fmt(Math.max(0, subtotal - disc));
                if (typeof actualizarCalculoSaldoVenta === 'function') actualizarCalculoSaldoVenta();
            }
        }
        function seleccionarProductoSugerido(rowIdx, prodIdx) {
            const p = state.productsDB[prodIdx];
            if (!p || !state.quoteRows[rowIdx]) return;
            const avail = p.avail || 'En Stock';
            const qtyStock = parseInt(p.qty, 10) || 0;
            const isAPedido = avail === 'A Pedido';
            state.quoteRows[rowIdx] = {
                detail: p.detail || '',
                brand: p.brand || '',
                model: p.model || '',
                color: p.color || '',
                unit: p.unit || 'Unidad',
                qty: isAPedido ? 1 : (qtyStock > 0 ? 1 : 0),
                price: parseFloat(p.price) || 0,
                stock: isAPedido ? 'A Pedido' : `${qtyStock} en stock`,
                maxStock: isAPedido ? null : qtyStock
            };
            renderRows('quote');
            mostrarToast(`"${p.detail}" cargado desde Base de Datos.`);
        }
        function actualizarCantidadCotizacion(idx, val) {
            const r = state.quoteRows[idx];
            if (!r) return;
            let qty = parseInt(val, 10);
            if (isNaN(qty) || qty < 0) qty = 0;
            const hasMax = (typeof r.maxStock === 'number') && r.stock !== 'A Pedido' && r.stock !== 'Manual';
            if (hasMax && qty > r.maxStock) {
                qty = r.maxStock;
                mostrarToast(`Stock máximo disponible: ${r.maxStock} unidad(es).`);
            }
            r.qty = qty;
            renderRows('quote');
        }
        function agregarFilaForm(type) {
            if (type === 'quote') state.quoteRows.push({ detail: '', brand: '', model: '', color: '', unit: 'Unidad', qty: 1, price: 0, stock: 'Manual', maxStock: null });
            else if (type === 'service') state.serviceRows.push({ detail: '', qty: 1, price: 0 });
            else state.saleRows.push({ detail: '', unit: 'Unidad', qty: 1, price: 0 });
            renderRows(type);
        }
        function actualizarCalculoServicio(idx, field, val) {
            const row = state.serviceRows[idx];
            if (!row) return;
            row[field] = val === '' ? 0 : (parseFloat(val) || 0);
            const rowSub = (parseFloat(row.qty) || 0) * (parseFloat(row.price) || 0);
            const rowSubEl = document.getElementById(`serviceRowSub-${idx}`);
            if (rowSubEl) rowSubEl.textContent = rowSub.toFixed(2);

            const subtotal = state.serviceRows.reduce((s, r) => s + (parseFloat(r.qty) || 0) * (parseFloat(r.price) || 0), 0);
            const disc = parseFloat(document.getElementById('serviceDiscountInput')?.value) || 0;
            const subEl = document.getElementById('serviceSubtotalDisplay');
            const totalEl = document.getElementById('serviceTotalDisplay');
            if (subEl) subEl.textContent = fmt(subtotal);
            if (totalEl) totalEl.textContent = fmt(Math.max(0, subtotal - disc));
        }
        function mostrarSugerenciasProducto(rowIdx, query) {
            const box = document.getElementById(`quoteSuggest-${rowIdx}`);
            if (!box) return;
            const q = (query || '').toLowerCase().trim();
            const matches = (state.productsDB || []).map((p, pIdx) => ({ p, pIdx })).filter(({ p }) => {
                if (!q) return true;
                const hay = `${p.detail || ''} ${p.brand || ''} ${p.model || ''} ${p.color || ''}`.toLowerCase();
                return hay.includes(q);
            }).slice(0, 15);

            if (!matches.length) {
                box.innerHTML = `<div class="px-3 py-2 text-[11px] text-slate-400">Sin coincidencias en Base de Datos</div>`;
            } else {
                box.innerHTML = matches.map(({ p, pIdx }) => {
                    const qty = parseInt(p.qty, 10) || 0;
                    const avail = p.avail || 'En Stock';
                    const badge = avail === 'A Pedido'
                        ? `<span class="text-amber-600 font-bold">A Pedido</span>`
                        : `<span class="${qty > 0 ? 'text-emerald-600' : 'text-rose-600'} font-bold">${qty} en stock</span>`;
                    return `<div onmousedown="seleccionarProductoSugerido(${rowIdx}, ${pIdx})" class="px-3 py-2 hover:bg-blue-50 cursor-pointer border-b border-slate-100 last:border-b-0 flex items-center justify-between gap-2 text-xs">
                        <div class="min-w-0">
                            <div class="font-bold text-slate-900 truncate">${p.detail || '-'}</div>
                            <div class="text-[10px] text-slate-500 truncate">${[p.brand, p.model, p.color].filter(Boolean).join(' • ') || 'Sin marca/modelo'}</div>
                        </div>
                        <div class="text-right shrink-0">
                            <div class="font-extrabold text-blue-700">${fmt(p.price)}</div>
                            <div class="text-[10px]">${badge}</div>
                        </div>
                    </div>`;
                }).join('');
            }
            box.classList.remove('hidden');
        }
        function ocultarSugerenciasProducto(rowIdx) {
            setTimeout(() => {
                const box = document.getElementById(`quoteSuggest-${rowIdx}`);
                if (box) box.classList.add('hidden');
            }, 200);
        }
        function guardarClienteAuto(name, nit, phone) {
            const n = (name || '').trim();
            if (!n || n.toLowerCase() === 'cliente general') return;
            if (!Array.isArray(state.clientsDB)) state.clientsDB = [];
            const cleanNit = (nit || '').trim();
            const cleanPhone = (phone || '').trim();
            const existing = state.clientsDB.find(c =>
                (cleanNit && cleanNit !== '-' && cleanNit.toUpperCase() !== 'S/N' && c.nit === cleanNit) ||
                c.name.toLowerCase() === n.toLowerCase()
            );
            if (existing) {
                existing.name = n;
                if (cleanNit && cleanNit !== '-') existing.nit = cleanNit;
                if (cleanPhone && cleanPhone !== '-') existing.phone = cleanPhone;
            } else {
                state.clientsDB.unshift({
                    id: 'c_' + Date.now(),
                    name: n,
                    nit: (cleanNit && cleanNit !== '-') ? cleanNit : '',
                    phone: (cleanPhone && cleanPhone !== '-') ? cleanPhone : ''
                });
            }
        }
        function mostrarSugerenciasCliente(prefix, query) {
            const box = document.getElementById(`clientSuggest-${prefix}`);
            if (!box) return;
            const list = state.clientsDB || [];
            const q = (query || '').toLowerCase().trim();
            const matches = list.filter(c => {
                if (!q) return true;
                return `${c.name || ''} ${c.nit || ''} ${c.phone || ''}`.toLowerCase().includes(q);
            }).slice(0, 10);
            if (!matches.length) {
                box.classList.add('hidden');
                return;
            }
            box.innerHTML = matches.map(c => {
                const idx = list.indexOf(c);
                return `<div onmousedown="seleccionarClienteSugerido('${prefix}', ${idx})" class="px-3 py-2 hover:bg-blue-50 cursor-pointer border-b border-slate-100 last:border-b-0 text-xs">
                    <div class="font-bold text-slate-900">${c.name || '-'}</div>
                    <div class="text-[10px] text-slate-500">NIT/CI: <strong>${c.nit || 'S/N'}</strong> • Cel: <strong>${c.phone || '-'}</strong></div>
                </div>`;
            }).join('');
            box.classList.remove('hidden');
        }
        function ocultarSugerenciasCliente(prefix) {
            setTimeout(() => {
                const box = document.getElementById(`clientSuggest-${prefix}`);
                if (box) box.classList.add('hidden');
            }, 200);
        }
        function seleccionarClienteSugerido(prefix, idx) {
            const c = (state.clientsDB || [])[idx];
            if (!c) return;
            const nameEl = document.getElementById(`${prefix}ClientName`);
            const nitEl = document.getElementById(`${prefix}ClientNit`);
            const phoneEl = document.getElementById(`${prefix}ClientPhone`);
            if (nameEl) nameEl.value = c.name || '';
            if (nitEl) nitEl.value = c.nit || '';
            if (phoneEl) phoneEl.value = c.phone || '';
            const box = document.getElementById(`clientSuggest-${prefix}`);
            if (box) box.classList.add('hidden');
            mostrarToast(`Cliente "${c.name}" cargado.`);
        }
        function guardarCotizacion() {
            const editingId = state.editingQuoteId || null;
            const total = state.quoteRows.reduce((s, r) => s + (parseFloat(r.qty) || 0) * (parseFloat(r.price) || 0), 0);
            const cName = document.getElementById('quoteClientName').value.trim() || 'Cliente General';
            const cNit = document.getElementById('quoteClientNit').value.trim() || '-';
            const cPhone = document.getElementById('quoteClientPhone').value.trim() || '-';
            const qDate = document.getElementById('quoteDate').value || new Date().toISOString().slice(0, 10);
            guardarClienteAuto(cName, cNit, cPhone);

            if (editingId) {
                const existing = (state.quotesHistory || []).find(x => String(x.id) === String(editingId));
                if (existing) {
                    existing.date = qDate;
                    existing.clientName = cName;
                    existing.clientNit = cNit;
                    existing.clientPhone = cPhone;
                    existing.items = JSON.parse(JSON.stringify(state.quoteRows));
                    existing.total = total;
                    const numEdit = existing.number;
                    state.editingQuoteId = null;
                    const btn = document.getElementById('btnSaveQuote');
                    if (btn) btn.textContent = 'Guardar Cotización';
                    guardarPersistencia();
                    actualizarNumeracion();
                    renderHistoriales();
                    mostrarToast(`Cotización ${numEdit} actualizada correctamente.`);
                    return;
                }
            }

            const qPref = state.biz.quotePrefix || 'COT-';
            const num = qPref + String(state.biz.quoteNext || 1).padStart(4, '0');
            state.quotesHistory.unshift({
                id: 'q_' + Date.now(),
                number: num,
                date: qDate,
                clientName: cName,
                clientNit: cNit,
                clientPhone: cPhone,
                items: JSON.parse(JSON.stringify(state.quoteRows)),
                status: 'EMITIDA',
                total
            });
            state.biz.quoteNext = (state.biz.quoteNext || 1) + 1;

            guardarPersistencia();
            actualizarNumeracion();
            renderHistoriales();
            mostrarToast(`Cotización ${num} guardada. Siguiente: ${qPref}${String(state.biz.quoteNext).padStart(4, '0')}`);
        }
        function nuevaCotizacionLimpia() {
            state.editingQuoteId = null;
            const btn = document.getElementById('btnSaveQuote');
            if (btn) btn.textContent = 'Guardar Cotización';
            state.quoteRows = [
                { detail: '', brand: '', model: '', color: '', unit: 'Unidad', qty: 1, price: 0, stock: 'Manual', maxStock: null },
                { detail: '', brand: '', model: '', color: '', unit: 'Unidad', qty: 1, price: 0, stock: 'Manual', maxStock: null },
                { detail: '', brand: '', model: '', color: '', unit: 'Unidad', qty: 1, price: 0, stock: 'Manual', maxStock: null },
                { detail: '', brand: '', model: '', color: '', unit: 'Unidad', qty: 1, price: 0, stock: 'Manual', maxStock: null }
            ];
            const n = document.getElementById('quoteClientName'); if (n) n.value = '';
            const nit = document.getElementById('quoteClientNit'); if (nit) nit.value = '';
            const ph = document.getElementById('quoteClientPhone'); if (ph) ph.value = '';
            renderRows('quote');
            mostrarToast('Formulario de cotización limpiado.');
        }
        function convertirCotizacionAVenta() {
            const validRows = (state.quoteRows || []).filter(r => r && ((r.detail || '').trim() !== '' || (parseFloat(r.price) || 0) > 0));
            if (!validRows.length) {
                mostrarToast('Agrega al menos un producto para convertir a Nota de Venta.');
                return;
            }
            const cName = document.getElementById('quoteClientName')?.value.trim() || 'Cliente General';
            const cNit = document.getElementById('quoteClientNit')?.value.trim() || 'S/N';
            const cPhone = document.getElementById('quoteClientPhone')?.value.trim() || '-';
            const qPref = state.biz.quotePrefix || 'COT-';
            const qNum = qPref + String(state.biz.quoteNext || 1).padStart(4, '0');
            state.pendingSourceQuote = { id: 'pending_' + Date.now(), number: qNum, type: 'PRODUCTO' };

            const sName = document.getElementById('saleClientName'); if (sName) sName.value = cName;
            const sNit = document.getElementById('saleClientNit'); if (sNit) sNit.value = cNit;
            const sPhone = document.getElementById('saleClientPhone'); if (sPhone) sPhone.value = cPhone;
            const sDisc = document.getElementById('saleDiscountInput'); if (sDisc) sDisc.value = '0';
            state.saleRows = validRows.map(r => ({
                detail: (r.detail || '').trim(),
                brand: r.brand || '',
                model: r.model || '',
                color: r.color || '',
                unit: r.unit || 'Unidad',
                qty: parseFloat(r.qty) || 1,
                price: parseFloat(r.price) || 0
            }));
            renderRows('sale');

            // Limpiar automáticamente el formulario de Cotización de Productos
            state.quoteRows = [
                { detail: '', brand: '', model: '', color: '', unit: 'Unidad', qty: 1, price: 0, stock: 'Manual', maxStock: null },
                { detail: '', brand: '', model: '', color: '', unit: 'Unidad', qty: 1, price: 0, stock: 'Manual', maxStock: null },
                { detail: '', brand: '', model: '', color: '', unit: 'Unidad', qty: 1, price: 0, stock: 'Manual', maxStock: null },
                { detail: '', brand: '', model: '', color: '', unit: 'Unidad', qty: 1, price: 0, stock: 'Manual', maxStock: null }
            ];
            const qNameEl = document.getElementById('quoteClientName'); if (qNameEl) qNameEl.value = '';
            const qNitEl = document.getElementById('quoteClientNit'); if (qNitEl) qNitEl.value = '';
            const qPhoneEl = document.getElementById('quoteClientPhone'); if (qPhoneEl) qPhoneEl.value = '';
            renderRows('quote');

            switchTab('sale');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            mostrarToast(`Cotización ${qNum} transferida a Nota de Venta y formulario limpiado.`);
        }
        function convertirServicioAVenta() {
            const validRows = (state.serviceRows || []).filter(r => r && ((r.detail || '').trim() !== '' || (parseFloat(r.price) || 0) > 0));
            if (!validRows.length) {
                mostrarToast('Agrega al menos un servicio para convertir a Nota de Venta.');
                return;
            }
            const cName = document.getElementById('serviceClientName')?.value.trim() || 'Cliente General';
            const cNit = document.getElementById('serviceClientNit')?.value.trim() || 'S/N';
            const cPhone = document.getElementById('serviceClientPhone')?.value.trim() || '-';
            const sDiscVal = parseFloat(document.getElementById('serviceDiscountInput')?.value) || 0;
            const srvPref = state.biz.servicePrefix || 'SRV-';
            const srvNum = srvPref + String(state.biz.serviceNext || 1).padStart(4, '0');
            state.pendingSourceQuote = { id: 'pending_' + Date.now(), number: srvNum, type: 'SERVICIO' };

            const sName = document.getElementById('saleClientName'); if (sName) sName.value = cName;
            const sNit = document.getElementById('saleClientNit'); if (sNit) sNit.value = cNit;
            const sPhone = document.getElementById('saleClientPhone'); if (sPhone) sPhone.value = cPhone;
            const sDisc = document.getElementById('saleDiscountInput'); if (sDisc) sDisc.value = sDiscVal;
            state.saleRows = validRows.map(r => ({
                detail: (r.detail || '').trim(),
                brand: r.brand || '',
                model: r.model || '',
                color: r.color || '',
                unit: r.unit || 'Servicio',
                qty: parseFloat(r.qty) || 1,
                price: parseFloat(r.price) || 0
            }));
            renderRows('sale');

            // Limpiar automáticamente el formulario de Cotización de Servicios
            state.serviceRows = [{ detail: '', qty: 1, price: 0 }];
            const srvNameEl = document.getElementById('serviceClientName'); if (srvNameEl) srvNameEl.value = '';
            const srvNitEl = document.getElementById('serviceClientNit'); if (srvNitEl) srvNitEl.value = '';
            const srvPhoneEl = document.getElementById('serviceClientPhone'); if (srvPhoneEl) srvPhoneEl.value = '';
            const srvDiscEl = document.getElementById('serviceDiscountInput'); if (srvDiscEl) srvDiscEl.value = '0';
            const srvNotesEl = document.getElementById('serviceNotes'); if (srvNotesEl) srvNotesEl.value = '';
            const srvValEl = document.getElementById('serviceValidity'); if (srvValEl) srvValEl.value = '15 días';
            const srvDelEl = document.getElementById('serviceDelivery'); if (srvDelEl) srvDelEl.value = '3 días';
            renderRows('service');

            switchTab('sale');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            mostrarToast(`Cotización de servicio ${srvNum} transferida a Nota de Venta y formulario limpiado.`);
        }
        function convertirHistorialCotizacionAVenta(id) {
            const q = (state.quotesHistory || []).find(x => String(x.id) === String(id));
            if (!q) {
                mostrarToast('No se encontró la cotización en el historial.');
                return;
            }
            const validRows = (q.items || []).filter(r => r && ((r.detail || '').trim() !== '' || (parseFloat(r.price) || 0) > 0));
            if (!validRows.length) {
                mostrarToast('Esta cotización no tiene ítems válidos para convertir.');
                return;
            }
            const isService = q.type === 'SERVICIO' || String(q.id || '').startsWith('qs_') || String(q.number || '').startsWith(state.biz.servicePrefix || 'SRV-');
            state.pendingSourceQuote = { id: q.id, number: q.number || '', type: isService ? 'SERVICIO' : 'PRODUCTO' };

            const sName = document.getElementById('saleClientName'); if (sName) sName.value = q.clientName || 'Cliente General';
            const sNit = document.getElementById('saleClientNit'); if (sNit) sNit.value = q.clientNit || 'S/N';
            const sPhone = document.getElementById('saleClientPhone'); if (sPhone) sPhone.value = q.clientPhone || '-';
            const sDisc = document.getElementById('saleDiscountInput'); if (sDisc) sDisc.value = q.discount || 0;

            state.saleRows = validRows.map(r => ({
                detail: (r.detail || '').trim(),
                brand: r.brand || '',
                model: r.model || '',
                color: r.color || '',
                unit: r.unit || (isService ? 'Servicio' : 'Unidad'),
                qty: parseFloat(r.qty) || 1,
                price: parseFloat(r.price) || 0
            }));
            renderRows('sale');
            switchTab('sale');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            mostrarToast(`Cotización ${q.number} transferida a Nota de Venta.`);
        }
        function guardarCotizacionServicio() {
            const editingId = state.editingServiceId || null;
            const subtotal = state.serviceRows.reduce((s, r) => s + (parseFloat(r.qty) || 0) * (parseFloat(r.price) || 0), 0);
            const discount = parseFloat(document.getElementById('serviceDiscountInput')?.value) || 0;
            const total = Math.max(0, subtotal - discount);
            const cName = document.getElementById('serviceClientName')?.value.trim() || 'Cliente General';
            const cNit = document.getElementById('serviceClientNit')?.value.trim() || '-';
            const cPhone = document.getElementById('serviceClientPhone')?.value.trim() || '-';
            const srvDate = document.getElementById('serviceDate')?.value || new Date().toISOString().slice(0, 10);
            const validity = document.getElementById('serviceValidity')?.value.trim() || '15 días';
            const delivery = document.getElementById('serviceDelivery')?.value.trim() || '3 días';
            const notes = document.getElementById('serviceNotes')?.value.trim() || '';
            guardarClienteAuto(cName, cNit, cPhone);

            if (editingId) {
                const existing = (state.quotesHistory || []).find(x => String(x.id) === String(editingId));
                if (existing) {
                    existing.date = srvDate;
                    existing.clientName = cName;
                    existing.clientNit = cNit;
                    existing.clientPhone = cPhone;
                    existing.validity = validity;
                    existing.delivery = delivery;
                    existing.notes = notes;
                    existing.discount = discount;
                    existing.items = JSON.parse(JSON.stringify(state.serviceRows));
                    existing.total = total;
                    const numEdit = existing.number;
                    state.editingServiceId = null;
                    const btn = document.getElementById('btnSaveService');
                    if (btn) btn.textContent = 'Guardar Servicio';
                    guardarPersistencia();
                    actualizarNumeracion();
                    renderHistoriales();
                    mostrarToast(`Cotización de servicio ${numEdit} actualizada correctamente.`);
                    return;
                }
            }

            const srvPref = state.biz.servicePrefix || 'SRV-';
            const num = srvPref + String(state.biz.serviceNext || 1).padStart(4, '0');
            const qId = 'qs_' + Date.now();

            state.quotesHistory.unshift({
                id: qId,
                number: num,
                date: srvDate,
                clientName: cName,
                clientNit: cNit,
                clientPhone: cPhone,
                validity,
                delivery,
                notes,
                discount,
                items: JSON.parse(JSON.stringify(state.serviceRows)),
                type: 'SERVICIO',
                status: 'EMITIDA',
                total
            });
            state.biz.serviceNext = (state.biz.serviceNext || 1) + 1;

            // Limpiar automáticamente los campos para registrar un nuevo servicio
            state.serviceRows = [{ detail: '', qty: 1, price: 0 }];
            const sName = document.getElementById('serviceClientName'); if (sName) sName.value = '';
            const sNit = document.getElementById('serviceClientNit'); if (sNit) sNit.value = '';
            const sPhone = document.getElementById('serviceClientPhone'); if (sPhone) sPhone.value = '';
            const sDisc = document.getElementById('serviceDiscountInput'); if (sDisc) sDisc.value = '0';
            const sNotes = document.getElementById('serviceNotes'); if (sNotes) sNotes.value = '';
            const sVal = document.getElementById('serviceValidity'); if (sVal) sVal.value = '15 días';
            const sDel = document.getElementById('serviceDelivery'); if (sDel) sDel.value = '3 días';

            guardarPersistencia();
            actualizarNumeracion();
            renderRows('service');
            renderHistoriales();
            mostrarToast(`Cotización de servicio ${num} guardada.`);
        }

        function editarCotizacion(id) {
            const q = (state.quotesHistory || []).find(x => String(x.id) === String(id));
            if (!q) {
                mostrarToast('No se encontró la cotización.');
                return;
            }
            const isService = q.type === 'SERVICIO' || String(q.id || '').startsWith('qs_') || String(q.number || '').startsWith(state.biz.servicePrefix || 'SRV-');
            if (isService) {
                state.editingServiceId = q.id;
                const numEl = document.getElementById('serviceNumberDisplay'); if (numEl) numEl.textContent = `Editando N° ${q.number || ''}`;
                const dEl = document.getElementById('serviceDate'); if (dEl) dEl.value = q.date || new Date().toISOString().slice(0, 10);
                const cName = document.getElementById('serviceClientName'); if (cName) cName.value = q.clientName || '';
                const cNit = document.getElementById('serviceClientNit'); if (cNit) cNit.value = q.clientNit || '';
                const cPhone = document.getElementById('serviceClientPhone'); if (cPhone) cPhone.value = q.clientPhone || '';
                const discEl = document.getElementById('serviceDiscountInput'); if (discEl) discEl.value = q.discount || 0;
                const valEl = document.getElementById('serviceValidity'); if (valEl) valEl.value = q.validity || '15 días';
                const delEl = document.getElementById('serviceDelivery'); if (delEl) delEl.value = q.delivery || '3 días';
                const notesEl = document.getElementById('serviceNotes'); if (notesEl) notesEl.value = q.notes || '';
                state.serviceRows = Array.isArray(q.items) && q.items.length
                    ? JSON.parse(JSON.stringify(q.items))
                    : [{ detail: '', qty: 1, price: 0 }];
                const btn = document.getElementById('btnSaveService'); if (btn) btn.textContent = 'Actualizar Servicio';
                renderRows('service');
                switchTab('service');
                window.scrollTo({ top: 0, behavior: 'smooth' });
                mostrarToast(`Editando Cotización de Servicio ${q.number}.`);
            } else {
                state.editingQuoteId = q.id;
                const numEl = document.getElementById('quoteNumberDisplay'); if (numEl) numEl.textContent = `Editando N° ${q.number || ''}`;
                const dEl = document.getElementById('quoteDate'); if (dEl) dEl.value = q.date || new Date().toISOString().slice(0, 10);
                const cName = document.getElementById('quoteClientName'); if (cName) cName.value = q.clientName || '';
                const cNit = document.getElementById('quoteClientNit'); if (cNit) cNit.value = q.clientNit || '';
                const cPhone = document.getElementById('quoteClientPhone'); if (cPhone) cPhone.value = q.clientPhone || '';
                state.quoteRows = Array.isArray(q.items) && q.items.length
                    ? JSON.parse(JSON.stringify(q.items))
                    : [{ detail: '', brand: '', model: '', color: '', unit: 'Unidad', qty: 1, price: 0, stock: 'Manual', maxStock: null }];
                const btn = document.getElementById('btnSaveQuote'); if (btn) btn.textContent = 'Actualizar Cotización';
                renderRows('quote');
                switchTab('quote');
                window.scrollTo({ top: 0, behavior: 'smooth' });
                mostrarToast(`Editando Cotización ${q.number}.`);
            }
        }
        function parsearBloqueFirebase(raw) {
            if (!raw || !raw.trim()) return null;
            let text = raw.trim();
            try {
                return JSON.parse(text);
            } catch (e) {}
            const match = text.match(/\{[\s\S]*\}/);
            if (!match) return null;
            let objText = match[0]
                .replace(/\/\/.*$/gm, '')
                .replace(/\/\*[\s\S]*?\*\//g, '')
                .replace(/([{,]\s*)([a-zA-Z0-9_]+)\s*:/g, '$1"$2":')
                .replace(/'/g, '"')
                .replace(/,\s*([}\]])/g, '$1');
            try {
                return JSON.parse(objText);
            } catch (e) {
                return null;
            }
        }
        function guardarConfigFirebase(e) {
            if (e && e.preventDefault) e.preventDefault();
            const raw = document.getElementById('fbConfigTextarea')?.value || '';
            const cfg = parsearBloqueFirebase(raw);
            if (!cfg || !cfg.apiKey || !cfg.projectId) {
                mostrarToast('El bloque firebaseConfig no es válido. Debe incluir apiKey y projectId.');
                return;
            }
            try {
                localStorage.setItem('msconfig_firebase_cfg', JSON.stringify(cfg));
                const ok = inicializarFirebaseReal(cfg);
                const b = document.getElementById('fbStatusBadge');
                if (b) {
                    if (ok) {
                        b.textContent = `Estado: Conectado a ${cfg.projectId}`;
                        b.className = 'px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold shrink-0';
                    } else {
                        b.textContent = `Estado: Configurado (${cfg.projectId})`;
                        b.className = 'px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold shrink-0';
                    }
                }
                const ta = document.getElementById('fbConfigTextarea');
                if (ta) ta.value = JSON.stringify(cfg, null, 2);
                mostrarToast(`Firebase conectado a "${cfg.projectId}".`);
            } catch (err) {
                console.warn('Error guardando configuración de Firebase:', err);
                mostrarToast('No se pudo guardar la configuración de Firebase.');
            }
        }
        function subirDatosFirebase() {
            const raw = localStorage.getItem('msconfig_firebase_cfg');
            if (!raw) {
                mostrarToast('Primero pega y guarda tu bloque firebaseConfig.');
                return;
            }
            try {
                const cfg = JSON.parse(raw);
                if (!fbConnected) inicializarFirebaseReal(cfg);
                sincronizarEstadoAFirebase(true);
            } catch (e) {
                mostrarToast('Configuración de Firebase inválida.');
            }
        }
        function descargarDatosFirebase() {
            if (!fbConnected || !fbDb) {
                const raw = localStorage.getItem('msconfig_firebase_cfg');
                if (!raw) {
                    mostrarToast('Primero pega y guarda tu bloque firebaseConfig.');
                    return;
                }
                try {
                    const cfg = JSON.parse(raw);
                    inicializarFirebaseReal(cfg);
                } catch (e) {
                    mostrarToast('Configuración de Firebase inválida.');
                    return;
                }
            }
            fbDb.collection('msconfig_sistema').doc('estado_global').get()
                .then(snap => {
                    if (!snap.exists) {
                        mostrarToast('No se encontró el documento estado_global en Firebase.');
                        return;
                    }
                    const data = snap.data() || {};
                    if (Array.isArray(data.productsDB)) state.productsDB = data.productsDB;
                    if (Array.isArray(data.quotesHistory)) state.quotesHistory = data.quotesHistory;
                    if (Array.isArray(data.salesHistory)) state.salesHistory = data.salesHistory;
                    if (Array.isArray(data.purchasesDB)) state.purchasesDB = data.purchasesDB;
                    if (Array.isArray(data.clientsDB)) state.clientsDB = data.clientsDB;
                    if (Array.isArray(data.usersDB) && data.usersDB.length) state.usersDB = data.usersDB;
                    if (data.biz && typeof data.biz === 'object') state.biz = { ...state.biz, ...data.biz };
                    try {
                        localStorage.setItem(DB_KEY, JSON.stringify({ productsDB: state.productsDB, quotesHistory: state.quotesHistory, salesHistory: state.salesHistory, purchasesDB: state.purchasesDB || [], clientsDB: state.clientsDB || [], usersDB: state.usersDB }));
                        localStorage.setItem(BIZ_KEY, JSON.stringify(state.biz));
                    } catch (e) {}
                    actualizarNumeracion();
                    renderHistoriales();
                    renderUsuariosDB();
                    renderInventarioTabla();
                    renderizarCajaYReportes();
                    mostrarToast('Datos recuperados desde Firebase Firestore.');
                })
                .catch(err => {
                    console.warn('Error leyendo Firestore:', err);
                    mostrarToast('No se pudo leer de Firebase. Revisa tu conexión o reglas.');
                });
        }
        function desconectarConfigFirebase() {
            if (fbUnsubscribe) { try { fbUnsubscribe(); } catch (e) {} fbUnsubscribe = null; }
            fbConnected = false;
            fbDb = null;
            localStorage.removeItem('msconfig_firebase_cfg');
            const ta = document.getElementById('fbConfigTextarea');
            if (ta) ta.value = '';
            const b = document.getElementById('fbStatusBadge');
            if (b) {
                b.textContent = 'Estado: Sin conectar (Solo local)';
                b.className = 'px-4 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold shrink-0';
            }
            mostrarToast('Configuración de Firebase desconectada.');
        }
        function confirmarVenta() {
            const editingId = state.editingSaleId || null;
            const subtotal = state.saleRows.reduce((s, r) => s + (parseFloat(r.qty) || 0) * (parseFloat(r.price) || 0), 0);
            const discount = parseFloat(document.getElementById('saleDiscountInput')?.value) || 0;
            const total = Math.max(0, subtotal - discount);
            const now = new Date();
            const itemsCopia = JSON.parse(JSON.stringify(state.saleRows));
            const cName = document.getElementById('saleClientName').value.trim() || 'Cliente General';
            const cNit = document.getElementById('saleClientNit')?.value.trim() || 'S/N';
            const cPhone = document.getElementById('saleClientPhone')?.value.trim() || '-';
            const payMethod = document.getElementById('salePaymentMethod')?.value || 'Efectivo';
            const saleDate = document.getElementById('saleDate')?.value || now.toISOString().slice(0, 10);
            const notes = document.getElementById('saleNotes')?.value.trim() || '';
            const payType = document.getElementById('salePayType')?.value || 'COMPLETO';
            let paidAmount = payType === 'PARCIAL' ? Math.max(0, parseFloat(document.getElementById('salePaidAmount')?.value) || 0) : total;
            if (paidAmount > total) paidAmount = total;
            const pendingAmount = Math.max(0, total - paidAmount);
            const dueDate = payType === 'PARCIAL' ? (document.getElementById('saleDueDate')?.value || '') : '';
            const paymentStatus = pendingAmount > 0.009 ? 'PENDIENTE' : 'PAGADO COMPLETO';
            guardarClienteAuto(cName, cNit, cPhone);

            if (editingId) {
                const existing = (state.salesHistory || []).find(x => x.id === editingId);
                if (existing) {
                    // Restaurar stock previo antes de aplicar las nuevas cantidades
                    (existing.items || []).forEach(item => {
                        const nombre = (item.detail || '').trim().toLowerCase();
                        if (!nombre) return;
                        const cantPrev = Math.max(0, parseInt(item.qty, 10) || 0);
                        const prod = (state.productsDB || []).find(p => (p.detail || '').trim().toLowerCase() === nombre);
                        if (prod) prod.qty = (parseInt(prod.qty, 10) || 0) + cantPrev;
                    });
                    // Descontar stock con las nuevas cantidades
                    itemsCopia.forEach(item => {
                        const nombre = (item.detail || '').trim().toLowerCase();
                        if (!nombre) return;
                        const cantNueva = Math.max(0, parseInt(item.qty, 10) || 0);
                        const prod = (state.productsDB || []).find(p => (p.detail || '').trim().toLowerCase() === nombre);
                        if (prod) prod.qty = Math.max(0, (parseInt(prod.qty, 10) || 0) - cantNueva);
                    });

                    existing.date = saleDate;
                    existing.clientName = cName;
                    existing.clientNit = cNit;
                    existing.clientPhone = cPhone;
                    existing.paymentMethod = payMethod;
                    existing.discount = discount;
                    existing.notes = notes;
                    existing.items = itemsCopia;
                    existing.total = total;
                    existing.payType = payType;
                    existing.paidAmount = paidAmount;
                    existing.pendingAmount = pendingAmount;
                    existing.dueDate = dueDate;
                    existing.paymentStatus = paymentStatus;
                    existing.updatedAt = now.toLocaleString('es-BO');

                    const numEdit = existing.number;
                    cancelarEdicionVenta(true);
                    guardarPersistencia();
                    actualizarNumeracion();
                    renderHistoriales();
                    renderInventarioTabla();
                    mostrarToast(`Nota de venta ${numEdit} actualizada correctamente.`);
                    return;
                }
            }

            const num = (state.biz.salePrefix || 'NV-') + String(state.biz.saleNext).padStart(4, '0');

            // Descontar automáticamente del stock en la Base de Datos
            itemsCopia.forEach(item => {
                const nombre = (item.detail || '').trim().toLowerCase();
                if (!nombre) return;
                const cantVendida = Math.max(0, parseInt(item.qty, 10) || 0);
                const prod = (state.productsDB || []).find(p => (p.detail || '').trim().toLowerCase() === nombre);
                if (prod) {
                    prod.qty = Math.max(0, (parseInt(prod.qty, 10) || 0) - cantVendida);
                }
            });

            const srcQuote = state.pendingSourceQuote || null;
            state.pendingSourceQuote = null;
            const inferredType = srcQuote?.type
                || (srcQuote?.number && String(srcQuote.number).startsWith(state.biz.servicePrefix || 'SRV-') ? 'SERVICIO' : null)
                || (itemsCopia.some(r => String(r.unit || '').toLowerCase() === 'servicio') ? 'SERVICIO' : 'PRODUCTO');

            state.salesHistory.unshift({
                id: 's_' + Date.now(),
                number: num,
                date: saleDate,
                registeredAt: now.toLocaleString('es-BO'),
                clientName: cName,
                clientNit: cNit,
                clientPhone: cPhone,
                paymentMethod: payMethod,
                discount,
                notes,
                items: itemsCopia,
                total,
                payType,
                paidAmount,
                pendingAmount,
                dueDate,
                paymentStatus,
                sourceQuoteId: srcQuote ? srcQuote.id : null,
                sourceQuoteNumber: srcQuote ? srcQuote.number : null,
                saleType: inferredType,
                status: 'CONFIRMADA'
            });

            state.biz.saleNext = (state.biz.saleNext || 1) + 1;

            // Limpiar formulario de Nota de Venta para una nueva operación
            state.saleRows = [{ detail: '', unit: 'Unidad', qty: 1, price: 0 }];
            const sName = document.getElementById('saleClientName'); if (sName) sName.value = '';
            const sNit = document.getElementById('saleClientNit'); if (sNit) sNit.value = '';
            const sPhone = document.getElementById('saleClientPhone'); if (sPhone) sPhone.value = '';
            const sDisc = document.getElementById('saleDiscountInput'); if (sDisc) sDisc.value = '0';
            const sNotes = document.getElementById('saleNotes'); if (sNotes) sNotes.value = '';
            const sPayType = document.getElementById('salePayType'); if (sPayType) sPayType.value = 'COMPLETO';
            const sPaid = document.getElementById('salePaidAmount'); if (sPaid) sPaid.value = '0';
            const sDue = document.getElementById('saleDueDate'); if (sDue) sDue.value = '';
            toggleCamposPagoParcial();

            guardarPersistencia();
            actualizarNumeracion();
            renderRows('sale');
            renderHistoriales();
            renderInventarioTabla();
            if (typeof renderizarCajaYReportes === 'function') renderizarCajaYReportes();
            mostrarToast(`Nota de venta ${num} confirmada y formulario limpiado.`);
        }

        function calcularFechaMasDias(dateStr, dias) {
            const base = dateStr ? new Date(dateStr + 'T12:00:00') : new Date();
            if (isNaN(base.getTime())) return '';
            base.setDate(base.getDate() + (dias || 30));
            return base.toISOString().slice(0, 10);
        }

        function actualizarFechaCompromisoAuto() {
            const type = document.getElementById('salePayType')?.value || 'COMPLETO';
            if (type !== 'PARCIAL') return;
            const saleDate = document.getElementById('saleDate')?.value || new Date().toISOString().slice(0, 10);
            const dueEl = document.getElementById('saleDueDate');
            if (dueEl) dueEl.value = calcularFechaMasDias(saleDate, 30);
        }

        function verificarCuentasVencidas() {
            const hoy = new Date().toISOString().slice(0, 10);
            const vencidas = (state.salesHistory || []).filter(s => {
                if (s.status === 'ANULADA') return false;
                const pending = parseFloat(s.pendingAmount) || 0;
                return pending > 0.009 && s.dueDate && s.dueDate <= hoy;
            });
            if (vencidas.length > 0) {
                const detalle = vencidas.slice(0, 2).map(s => `${s.number} (${s.clientName})`).join(', ');
                mostrarToast(`⚠️ Aviso: ${vencidas.length} cuenta(s) por cobrar vencida(s) o vencen hoy: ${detalle}`);
            }
        }

        function toggleCamposPagoParcial() {
            const type = document.getElementById('salePayType')?.value || 'COMPLETO';
            const wrap = document.getElementById('salePartialFields');
            if (!wrap) return;
            if (type === 'PARCIAL') {
                wrap.classList.remove('hidden');
                actualizarFechaCompromisoAuto();
            } else {
                wrap.classList.add('hidden');
            }
            actualizarCalculoSaldoVenta();
        }

        function actualizarCalculoSaldoVenta() {
            const subtotal = state.saleRows.reduce((s, r) => s + (parseFloat(r.qty) || 0) * (parseFloat(r.price) || 0), 0);
            const disc = parseFloat(document.getElementById('saleDiscountInput')?.value) || 0;
            const total = Math.max(0, subtotal - disc);
            const paid = Math.max(0, parseFloat(document.getElementById('salePaidAmount')?.value) || 0);
            const pending = Math.max(0, total - paid);
            const el = document.getElementById('salePendingDisplay');
            if (el) el.textContent = fmt(pending);
        }

        let saleHistFiltro = 'ALL';
        function setFiltroVentasHistorial(filtro) {
            saleHistFiltro = filtro || 'ALL';
            document.querySelectorAll('.sale-hist-filter').forEach(b => {
                b.className = 'sale-hist-filter px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold';
            });
            const active = document.getElementById(`saleFilter-${saleHistFiltro}`);
            if (active) {
                active.className = 'sale-hist-filter px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold';
            }
            renderHistoriales();
        }

        function saldarCuentaVenta(id) {
            const s = (state.salesHistory || []).find(x => x.id === id);
            if (!s) return;
            s.paidAmount = parseFloat(s.total) || 0;
            s.pendingAmount = 0;
            s.paymentStatus = 'PAGADO COMPLETO';
            s.settledAt = new Date().toLocaleString('es-BO');
            guardarPersistencia();
            renderHistoriales();
            if (typeof renderizarCajaYReportes === 'function') renderizarCajaYReportes();
            mostrarToast(`Cuenta ${s.number} saldada. Estado cambiado a PAGADO COMPLETO.`);
        }

        function editarNotaVenta(id) {
            const s = (state.salesHistory || []).find(x => x.id === id);
            if (!s) return;
            state.editingSaleId = s.id;

            const nEl = document.getElementById('saleNumberDisplay');
            if (nEl) nEl.textContent = `Editando N° ${s.number || ''}`;
            const dEl = document.getElementById('saleDate');
            if (dEl) dEl.value = s.date || new Date().toISOString().slice(0, 10);
            const pmEl = document.getElementById('salePaymentMethod');
            if (pmEl) pmEl.value = s.paymentMethod || 'Efectivo';
            const cName = document.getElementById('saleClientName');
            if (cName) cName.value = s.clientName || '';
            const cNit = document.getElementById('saleClientNit');
            if (cNit) cNit.value = s.clientNit || '';
            const cPhone = document.getElementById('saleClientPhone');
            if (cPhone) cPhone.value = s.clientPhone || '';
            const discEl = document.getElementById('saleDiscountInput');
            if (discEl) discEl.value = s.discount || 0;
            const notesEl = document.getElementById('saleNotes');
            if (notesEl) notesEl.value = s.notes || '';

            const payTypeEl = document.getElementById('salePayType');
            if (payTypeEl) payTypeEl.value = s.payType || ((parseFloat(s.pendingAmount) || 0) > 0.009 ? 'PARCIAL' : 'COMPLETO');
            const paidEl = document.getElementById('salePaidAmount');
            if (paidEl) paidEl.value = s.paidAmount ?? (s.total || 0);
            const dueEl = document.getElementById('saleDueDate');
            if (dueEl) dueEl.value = s.dueDate || '';
            toggleCamposPagoParcial();

            state.saleRows = Array.isArray(s.items) && s.items.length
                ? JSON.parse(JSON.stringify(s.items))
                : [{ detail: '', unit: 'Unidad', qty: 1, price: 0 }];
            renderRows('sale');

            const btnConfirm = document.getElementById('btnConfirmSale');
            if (btnConfirm) btnConfirm.textContent = 'Actualizar Venta';
            document.getElementById('btnCancelSaleEdit')?.classList.remove('hidden');

            switchTab('sale');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            mostrarToast(`Editando Nota de Venta ${s.number}.`);
        }

        function cancelarEdicionVenta(silent = false) {
            state.editingSaleId = null;
            state.saleRows = [{ detail: '', unit: 'Unidad', qty: 1, price: 0 }];
            const discEl = document.getElementById('saleDiscountInput');
            if (discEl) discEl.value = '0';
            const notesEl = document.getElementById('saleNotes');
            if (notesEl) notesEl.value = '';
            const payTypeEl = document.getElementById('salePayType');
            if (payTypeEl) payTypeEl.value = 'COMPLETO';
            const paidEl = document.getElementById('salePaidAmount');
            if (paidEl) paidEl.value = '0';
            const dueEl = document.getElementById('saleDueDate');
            if (dueEl) dueEl.value = '';
            toggleCamposPagoParcial();

            const btnConfirm = document.getElementById('btnConfirmSale');
            if (btnConfirm) btnConfirm.textContent = 'Confirmar Venta';
            document.getElementById('btnCancelSaleEdit')?.classList.add('hidden');
            actualizarNumeracion();
            renderRows('sale');
            if (!silent) mostrarToast('Edición de venta cancelada.');
        }

        function anularVenta(id) {
            const s = (state.salesHistory || []).find(x => x.id === id);
            if (!s || s.status === 'ANULADA') return;

            // Restaurar el stock de los productos vendidos en la Base de Datos
            (s.items || []).forEach(item => {
                const nombre = (item.detail || '').trim().toLowerCase();
                if (!nombre) return;
                const cant = Math.max(0, parseInt(item.qty, 10) || 0);
                const prod = (state.productsDB || []).find(p => (p.detail || '').trim().toLowerCase() === nombre);
                if (prod) {
                    prod.qty = (parseInt(prod.qty, 10) || 0) + cant;
                }
            });

            s.status = 'ANULADA';
            guardarPersistencia();
            renderHistoriales();
            renderInventarioTabla();
            if (typeof renderizarCajaYReportes === 'function') renderizarCajaYReportes();
            mostrarToast(`Nota de venta ${s.number || ''} anulada y stock restaurado.`);
        }

        function verPdf(id) {
            const q = (state.quotesHistory || []).find(x => x.id === id);
            if (!q) return;
            const isService = q.type === 'SERVICIO' || String(q.id || '').startsWith('qs_');
            document.getElementById('pdfModalTitle').textContent = `Vista Previa PDF — ${q.number}`;
            const rows = (q.items || []).filter(r => r.detail || r.price > 0);
            let calcSubtotal = 0;
            const rowsHtml = rows.map((r, i) => {
                const qty = parseFloat(r.qty) || 1;
                const price = parseFloat(r.price) || 0;
                const sub = qty * price;
                calcSubtotal += sub;
                const dbMatch = (state.productsDB || []).find(p => (p.detail || '').trim().toLowerCase() === (r.detail || '').trim().toLowerCase());
                const brand = r.brand || dbMatch?.brand || '-';
                const model = r.model || dbMatch?.model || '-';
                const color = r.color || dbMatch?.color || '-';
                return `<tr class="border-b border-slate-200 text-[10px] leading-tight">
                    <td class="py-1.5 px-1.5 text-center text-slate-600">${i + 1}</td>
                    <td class="py-1.5 px-1.5 font-semibold text-slate-900">${r.detail || '-'}</td>
                    <td class="py-1.5 px-1.5 text-slate-700">${brand}</td>
                    <td class="py-1.5 px-1.5 text-slate-700">${model}</td>
                    <td class="py-1.5 px-1.5 text-slate-700">${color}</td>
                    <td class="py-1.5 px-1.5 text-center text-slate-700">${r.unit || (isService ? 'Servicio' : 'Unidad')}</td>
                    <td class="py-1.5 px-1.5 text-center font-bold text-slate-900">${qty}</td>
                    <td class="py-1.5 px-1.5 text-right text-slate-800">${price.toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                    <td class="py-1.5 px-1.5 text-right font-bold text-slate-900">${sub.toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                </tr>`;
            }).join('');
            const discount = parseFloat(q.discount) || 0;
            const totalFinal = parseFloat(q.total) || Math.max(0, calcSubtotal - discount);
            const notesText = (q.notes || '').trim() || 'Precios expresados en Bolivianos. Cotización sujeta a disponibilidad de stock.';
            const badgeLabel = isService ? 'Cotización de Servicios' : 'Cotización';
            const accentBg = isService ? 'bg-indigo-50 border-indigo-200' : 'bg-blue-50 border-blue-200';
            const accentBadge = isService ? 'bg-indigo-600' : 'bg-blue-600';
            const accentHead = isService ? 'bg-indigo-900' : 'bg-slate-900';
            const accentText = isService ? 'text-indigo-700' : 'text-blue-700';

            document.getElementById('pdfPrintableArea').innerHTML = `
                <div class="mx-auto w-full max-w-[620px] bg-white text-slate-900 space-y-2.5 p-1">
                    <div class="flex items-start justify-between gap-2.5 border-b border-slate-900 pb-2.5">
                        <div class="flex items-center gap-2.5">
                            <div class="w-28 h-12 rounded-lg border border-slate-200 p-1 flex items-center justify-center bg-white shrink-0 overflow-hidden">
                                <img src="${obtenerLogoSrc()}" alt="MSCONFIG" class="msconfig-logo-img max-w-full max-h-full w-auto h-auto object-contain block" onerror="this.onerror=null;this.src=MSCONFIG_FALLBACK_LOGO;">
                            </div>
                            <div class="text-[9.5px] text-slate-600 leading-tight space-y-0.5">
                                <div class="text-sm font-extrabold text-slate-900 tracking-tight leading-none">${state.biz.name}</div>
                                <div class="text-sky-600 font-semibold">${state.biz.slogan || 'Equipos y Servicios Tecnológicos'}</div>
                                <div class="flex flex-wrap items-center gap-x-2">
                                    <span>NIT: <strong>${state.biz.nit}</strong></span>
                                    <span>${state.biz.email || 'msconfigbeni@gmail.com'}</span>
                                </div>
                                <div>Tel: <strong>${state.biz.phone}</strong></div>
                                <div>Dir: ${state.biz.address || 'Zona Sitraluz, Calle #3 S/N, Trinidad - Beni'}</div>
                                <div class="flex flex-wrap items-center gap-x-2.5 pt-0.5 text-[9px] font-semibold">
                                    <span class="inline-flex items-center gap-1 text-blue-600"><svg class="w-2.5 h-2.5 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>${state.biz.facebook || 'fb.com/msconfigbeni'}</span>
                                    <span class="inline-flex items-center gap-1 text-pink-600"><svg class="w-2.5 h-2.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>${state.biz.instagram || '@msconfigbeni'}</span>
                                </div>
                            </div>
                        </div>
                        <div class="${accentBg} border rounded-lg px-3 py-1.5 text-right min-w-[145px] shrink-0">
                            <span class="inline-block ${accentBadge} text-white text-[8.5px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider">${badgeLabel}</span>
                            <div class="text-xs font-extrabold text-slate-900 mt-0.5">N° ${q.number}</div>
                            <div class="text-[9.5px] text-slate-600">Fecha: <strong class="text-slate-900">${q.date || '-'}</strong></div>
                            <div class="text-[9.5px] text-slate-600">Validez: <strong class="text-slate-900">${q.validity || '15 días'}</strong></div>
                        </div>
                    </div>

                    <div class="grid grid-cols-3 gap-2 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200 text-[9.5px]">
                        <div><span class="text-slate-500 block">Cliente / Razón Social:</span><strong class="text-slate-900 text-[10px]">${q.clientName || 'Cliente General'}</strong></div>
                        <div><span class="text-slate-500 block">NIT / CI:</span><strong class="text-slate-900 text-[10px]">${q.clientNit || 'S/N'}</strong></div>
                        <div><span class="text-slate-500 block">Celular / Contacto:</span><strong class="text-slate-900 text-[10px]">${q.clientPhone || '-'}</strong></div>
                    </div>

                    <div class="rounded-lg overflow-hidden border border-slate-200">
                        <table class="w-full text-left border-collapse">
                            <thead>
                                <tr class="${accentHead} text-white text-[8.5px] uppercase tracking-wider">
                                    <th class="py-1.5 px-1 text-center">NRO.</th>
                                    <th class="py-1.5 px-1">Nombre / Detalle</th>
                                    <th class="py-1.5 px-1">Marca</th>
                                    <th class="py-1.5 px-1">Modelo</th>
                                    <th class="py-1.5 px-1">Color</th>
                                    <th class="py-1.5 px-1 text-center">Unidad</th>
                                    <th class="py-1.5 px-1 text-center">Cant.</th>
                                    <th class="py-1.5 px-1 text-right">P. Unit.</th>
                                    <th class="py-1.5 px-1 text-right">Subtotal</th>
                                </tr>
                            </thead>
                            <tbody>${rowsHtml}</tbody>
                        </table>
                    </div>

                    <div class="grid grid-cols-12 gap-2.5 pt-0.5 items-stretch">
                        <div class="col-span-7 flex flex-col justify-between">
                            <div class="text-[8.5px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">Observaciones y Condiciones</div>
                            <div class="flex-1 rounded-lg bg-slate-50 border border-slate-200 px-2.5 py-1.5 text-[9px] text-slate-600 leading-snug">
                                ${notesText}
                            </div>
                        </div>
                        <div class="col-span-5 rounded-lg bg-slate-50 border border-slate-200 px-3 py-1.5 text-[9.5px] space-y-0.5 flex flex-col justify-center">
                            <div class="flex justify-between text-slate-600">
                                <span>Subtotal:</span>
                                <strong class="text-slate-900">${fmt(calcSubtotal)}</strong>
                            </div>
                            <div class="flex justify-between text-slate-600 border-b border-slate-200 pb-0.5">
                                <span>Descuento:</span>
                                <strong class="text-slate-900">${fmt(discount)}</strong>
                            </div>
                            <div class="flex justify-between items-center pt-0.5">
                                <span class="font-extrabold text-slate-900 uppercase text-[9px]">Total Cotización:</span>
                                <span class="text-xs font-extrabold ${accentText}">${fmt(totalFinal)}</span>
                            </div>
                        </div>
                    </div>

                    <div class="pt-1.5 border-t border-slate-200 text-center text-[9px] text-slate-400">
                        ${state.biz.name} • ${state.biz.phone} • ${state.biz.email || 'msconfigbeni@gmail.com'} • Trinidad - Beni
                    </div>
                    <div class="text-center text-[8.5px] text-slate-400 pt-0.5">
                        Documento generado desde el sistema de Msconfig: Soluciones y Servicios | ${new Date().toLocaleString('es-BO')}
                    </div>
                </div>
            `;
            document.getElementById('pdfModal').classList.remove('hidden');
        }

        function verPdfVenta(id) {
            const s = (state.salesHistory || []).find(x => x.id === id);
            if (!s) return;
            document.getElementById('pdfModalTitle').textContent = `Vista Previa PDF — ${s.number}`;
            const rows = (s.items || []).filter(r => r.detail || r.price > 0);
            let calcSubtotal = 0;
            const rowsHtml = rows.map((r, i) => {
                const qty = parseFloat(r.qty) || 1;
                const price = parseFloat(r.price) || 0;
                const sub = qty * price;
                calcSubtotal += sub;
                const dbMatch = (state.productsDB || []).find(p => (p.detail || '').trim().toLowerCase() === (r.detail || '').trim().toLowerCase());
                const brand = r.brand || dbMatch?.brand || '-';
                const model = r.model || dbMatch?.model || '-';
                const color = r.color || dbMatch?.color || '-';
                return `<tr class="border-b border-slate-200 text-[10px] leading-tight">
                    <td class="py-1.5 px-1.5 text-center text-slate-600">${i + 1}</td>
                    <td class="py-1.5 px-1.5 font-semibold text-slate-900">${r.detail || '-'}</td>
                    <td class="py-1.5 px-1.5 text-slate-700">${brand}</td>
                    <td class="py-1.5 px-1.5 text-slate-700">${model}</td>
                    <td class="py-1.5 px-1.5 text-slate-700">${color}</td>
                    <td class="py-1.5 px-1.5 text-center text-slate-700">${r.unit || 'Unidad'}</td>
                    <td class="py-1.5 px-1.5 text-center font-bold text-slate-900">${qty}</td>
                    <td class="py-1.5 px-1.5 text-right text-slate-800">${price.toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                    <td class="py-1.5 px-1.5 text-right font-bold text-slate-900">${sub.toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                </tr>`;
            }).join('');
            const discount = parseFloat(s.discount) || 0;
            const totalPagado = parseFloat(s.total) || Math.max(0, calcSubtotal - discount);
            const pendingAmount = Math.max(0, parseFloat(s.pendingAmount) || 0);
            const isDeuda = pendingAmount > 0.009;
            const paidAmount = isDeuda ? Math.max(0, parseFloat(s.paidAmount) || (totalPagado - pendingAmount)) : totalPagado;
            const notesText = (s.notes || '').trim() || 'Mercadería entregada a conformidad del cliente. Conserve esta Nota de Venta para respaldo y garantía.';
            document.getElementById('pdfPrintableArea').innerHTML = `
                <div class="mx-auto w-full max-w-[620px] bg-white text-slate-900 space-y-2.5 p-1">
                    <!-- Cabecera estilo Medio Carta Compacto -->
                    <div class="flex items-start justify-between gap-2.5 border-b border-slate-900 pb-2.5">
                        <div class="flex items-center gap-2.5">
                            <div class="w-28 h-12 rounded-lg border border-slate-200 p-1 flex items-center justify-center bg-white shrink-0 overflow-hidden">
                                <img src="${obtenerLogoSrc()}" alt="MSCONFIG" class="msconfig-logo-img max-w-full max-h-full w-auto h-auto object-contain block" onerror="this.onerror=null;this.src=MSCONFIG_FALLBACK_LOGO;">
                            </div>
                            <div class="text-[9.5px] text-slate-600 leading-tight space-y-0.5">
                                <div class="text-sm font-extrabold text-slate-900 tracking-tight leading-none">${state.biz.name}</div>
                                <div class="text-sky-600 font-semibold">${state.biz.slogan || 'Equipos y Servicios Tecnológicos'}</div>
                                <div class="flex flex-wrap items-center gap-x-2">
                                    <span>NIT: <strong>${state.biz.nit}</strong></span>
                                    <span>${state.biz.email || 'msconfigbeni@gmail.com'}</span>
                                </div>
                                <div>Tel: <strong>${state.biz.phone}</strong></div>
                                <div>Dir: ${state.biz.address || 'Zona Sitraluz, Calle #3 S/N, Trinidad - Beni'}</div>
                                <div class="flex flex-wrap items-center gap-x-2.5 pt-0.5 text-[9px] font-semibold">
                                    <span class="inline-flex items-center gap-1 text-blue-600"><svg class="w-2.5 h-2.5 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>${state.biz.facebook || 'fb.com/msconfigbeni'}</span>
                                    <span class="inline-flex items-center gap-1 text-pink-600"><svg class="w-2.5 h-2.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>${state.biz.instagram || '@msconfigbeni'}</span>
                                </div>
                            </div>
                        </div>
                        <div class="bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1.5 text-right min-w-[145px] shrink-0">
                            <span class="inline-block bg-emerald-600 text-white text-[8.5px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider">Nota de Venta</span>
                            <div class="text-xs font-extrabold text-slate-900 mt-0.5">N° ${s.number}</div>
                            <div class="text-[9.5px] text-slate-600">Fecha: <strong class="text-slate-900">${s.date || '-'}</strong></div>
                            <div class="text-[9.5px] text-slate-600">Pago: <strong class="text-slate-900">${s.paymentMethod || 'Efectivo'}</strong></div>
                        </div>
                    </div>

                    <!-- Datos del Cliente -->
                    <div class="grid grid-cols-3 gap-2 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200 text-[9.5px]">
                        <div><span class="text-slate-500 block">Cliente / Razón Social:</span><strong class="text-slate-900 text-[10px]">${s.clientName || 'Cliente General'}</strong></div>
                        <div><span class="text-slate-500 block">NIT / CI:</span><strong class="text-slate-900 text-[10px]">${s.clientNit || 'S/N'}</strong></div>
                        <div><span class="text-slate-500 block">Celular / Contacto:</span><strong class="text-slate-900 text-[10px]">${s.clientPhone || '-'}</strong></div>
                    </div>

                    <!-- Tabla de Productos con cabecera verde oscuro -->
                    <div class="rounded-lg overflow-hidden border border-slate-200">
                        <table class="w-full text-left border-collapse">
                            <thead>
                                <tr class="bg-emerald-900 text-white text-[8.5px] uppercase tracking-wider">
                                    <th class="py-1.5 px-1 text-center">NRO.</th>
                                    <th class="py-1.5 px-1">Nombre / Detalle</th>
                                    <th class="py-1.5 px-1">Marca</th>
                                    <th class="py-1.5 px-1">Modelo</th>
                                    <th class="py-1.5 px-1">Color</th>
                                    <th class="py-1.5 px-1 text-center">Unidad</th>
                                    <th class="py-1.5 px-1 text-center">Cant.</th>
                                    <th class="py-1.5 px-1 text-right">P. Unit.</th>
                                    <th class="py-1.5 px-1 text-right">Subtotal</th>
                                </tr>
                            </thead>
                            <tbody>${rowsHtml}</tbody>
                        </table>
                    </div>

                    <!-- Observaciones y Totales -->
                    <div class="grid grid-cols-12 gap-2.5 pt-0.5 items-stretch">
                        <div class="col-span-7 flex flex-col justify-between">
                            <div class="text-[8.5px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">Observaciones y Condiciones</div>
                            <div class="flex-1 rounded-lg bg-slate-50 border border-slate-200 px-2.5 py-1.5 text-[9px] text-slate-600 leading-snug">
                                ${notesText}
                            </div>
                        </div>
                        <div class="col-span-5 rounded-lg bg-slate-50 border border-slate-200 px-3 py-1.5 text-[9.5px] space-y-0.5 flex flex-col justify-center">
                            <div class="flex justify-between text-slate-600">
                                <span>Subtotal:</span>
                                <strong class="text-slate-900">${fmt(calcSubtotal)}</strong>
                            </div>
                            <div class="flex justify-between text-slate-600 border-b border-slate-200 pb-0.5">
                                <span>Descuento:</span>
                                <strong class="text-slate-900">${fmt(discount)}</strong>
                            </div>
                            ${isDeuda ? `
                            <div class="flex justify-between text-slate-600 pt-0.5">
                                <span>Total Venta:</span>
                                <strong class="text-slate-900">${fmt(totalPagado)}</strong>
                            </div>
                            <div class="flex justify-between text-slate-600">
                                <span>A Cuenta / Pagado:</span>
                                <strong class="text-emerald-700">${fmt(paidAmount)}</strong>
                            </div>
                            <div class="flex justify-between items-center pt-0.5 border-t border-rose-200">
                                <span class="font-extrabold text-rose-700 uppercase text-[9px]">Debe Saldo:</span>
                                <span class="text-xs font-extrabold text-rose-700">${fmt(pendingAmount)}</span>
                            </div>
                            ${s.dueDate ? `<div class="text-right text-[8.5px] font-semibold text-rose-600">Vence: ${s.dueDate}</div>` : ''}
                            ` : `
                            <div class="flex justify-between items-center pt-0.5">
                                <span class="font-extrabold text-slate-900 uppercase text-[9px]">Total Pagado:</span>
                                <span class="text-xs font-extrabold text-emerald-700">${fmt(totalPagado)}</span>
                            </div>
                            `}
                        </div>
                    </div>

                    <!-- Pie de página centrado -->
                    <div class="pt-1.5 border-t border-slate-200 text-center text-[9px] text-slate-400">
                        ${state.biz.name} • ${state.biz.phone} • ${state.biz.email || 'msconfigbeni@gmail.com'} • Trinidad - Beni
                    </div>
                    <div class="text-center text-[8.5px] text-slate-400 pt-0.5">
                        Documento generado desde el sistema de Msconfig: Soluciones y Servicios | ${new Date().toLocaleString('es-BO')}
                    </div>
                </div>
            `;
            document.getElementById('pdfModal').classList.remove('hidden');
        }
        function cerrarPdfModal() { document.getElementById('pdfModal').classList.add('hidden'); }
        function imprimirPdfActual() {
            const area = document.getElementById('pdfPrintableArea');
            if (!area) return;
            try {
                window.print();
            } catch (e) {
                mostrarToast('No se pudo abrir el cuadro de impresión.');
            }
        }
        function descargarPdfDirecto() {
            const el = document.getElementById('pdfPrintableArea');
            const title = (document.getElementById('pdfModalTitle')?.textContent || 'documento').replace(/[^a-zA-Z0-9_-]/g, '_');
            html2pdf().set({
                margin: [8, 12, 8, 12],
                filename: title + '.pdf',
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2, scrollY: 0, scrollX: 0, useCORS: true, backgroundColor: '#ffffff' },
                jsPDF: { unit: 'mm', format: 'letter', orientation: 'portrait' }
            }).from(el).save();
        }

        function descargarArchivoLocal(filename) {
            let content = '';
            if (filename === 'index.html') {
                // Clonar el documento para exportar siempre con el Login visible y la app oculta
                const docClone = document.documentElement.cloneNode(true);
                const loginEl = docClone.querySelector('#loginScreen');
                const mainEl = docClone.querySelector('#mainApp');
                if (loginEl) loginEl.classList.remove('hidden');
                if (mainEl) mainEl.classList.add('hidden');

                // Dejar campos de login vacíos en el archivo exportado
                const uEl = docClone.querySelector('#loginUsername');
                const pEl = docClone.querySelector('#loginPassword');
                if (uEl) uEl.setAttribute('value', '');
                if (pEl) pEl.setAttribute('value', '');

                // Dejar activa la pestaña inicial (Cotización Productos) y ocultar las demás
                docClone.querySelectorAll('.tab-panel').forEach(p => {
                    if (p.id === 'tab-quote') p.classList.remove('hidden');
                    else p.classList.add('hidden');
                });
                docClone.querySelectorAll('.tab-btn').forEach(b => {
                    if (b.id === 'tabBtn-quote') {
                        b.className = 'tab-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-blue-600 text-white shrink-0 flex items-center gap-1.5';
                    } else {
                        b.className = 'tab-btn px-3 py-1.5 rounded-xl text-xs font-bold text-slate-300 hover:bg-white/10 shrink-0 flex items-center gap-1.5';
                    }
                });

                content = '<!DOCTYPE html>\n' + docClone.outerHTML;
            }
            else if (filename === 'styles.css') content = Array.from(document.querySelectorAll('style')).map(s => s.textContent).join('\n');
            else if (filename === 'app.js') content = Array.from(document.querySelectorAll('script')).filter(s => !s.src).map(s => s.textContent).join('\n');
            else if (filename === 'database_seed.json') content = JSON.stringify(state, null, 2);

            const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            a.remove();
            mostrarToast(`Descargado: ${filename}`);
        }

        function obtenerLogoSrc() {
            try {
                const saved = localStorage.getItem(LOGO_KEY);
                if (saved && (saved.startsWith('data:image/') || saved.startsWith('http'))) {
                    return saved;
                }
            } catch (e) {}
            return MSCONFIG_FALLBACK_LOGO;
        }

        function aplicarLogos() {
            const src = obtenerLogoSrc();
            document.querySelectorAll('.msconfig-logo-img').forEach(img => {
                img.onerror = function() {
                    this.onerror = null;
                    this.src = MSCONFIG_FALLBACK_LOGO;
                };
                img.src = src;
            });
            // Configurar ícono y manifiesto PWA para iOS / Android
            const iosIcon = document.getElementById('iosTouchIcon');
            if (iosIcon) iosIcon.href = src;
            const manifestLink = document.getElementById('pwaManifestLink');
            if (manifestLink && !manifestLink.href) {
                const manifest = {
                    name: state.biz.name || 'MSCONFIG',
                    short_name: 'MSCONFIG',
                    start_url: '.',
                    display: 'standalone',
                    background_color: '#0f172a',
                    theme_color: '#0f172a',
                    icons: [{ src: src, sizes: '192x192 512x512', type: 'image/png' }]
                };
                manifestLink.href = 'data:application/manifest+json;charset=utf-8,' + encodeURIComponent(JSON.stringify(manifest));
            }
        }

        function eliminarCompra(id) {
            const idx = (state.purchasesDB || []).findIndex(c => c.id === id);
            if (idx === -1) return;
            state.purchasesDB.splice(idx, 1);
            guardarPersistencia();
            renderizarCajaYReportes();
            mostrarToast('Registro de compra eliminado del balance.');
        }

        function exportarArqueoCSV() {
            const { confirmadas } = obtenerVentasFiltradasCaja();
            const rows = [['N° Venta', 'Fecha', 'Cliente', 'NIT/CI', 'Método Pago', 'Total']];
            confirmadas.forEach(s => {
                rows.push([s.number || '', s.date || '', `"${(s.clientName || '').replace(/"/g, '""')}"`, s.clientNit || '', s.paymentMethod || 'Efectivo', s.total || 0]);
            });
            const csv = rows.map(r => r.join(',')).join('\n');
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'arqueo_caja_msconfig.csv';
            document.body.appendChild(a);
            a.click();
            a.remove();
            mostrarToast('Arqueo CSV exportado.');
        }

        function exportarVentasCSV() {
            exportarArqueoCSV();
        }

        function exportarExcelCSV() {
            const rows = [['Producto', 'Marca', 'Modelo', 'Color', 'Unidad', 'Stock', 'Disponibilidad', 'Estado', 'Precio']];
            (state.productsDB || []).forEach(p => {
                rows.push([`"${(p.detail || '').replace(/"/g, '""')}"`, p.brand || '', p.model || '', p.color || '', p.unit || 'Unidad', p.qty || 0, p.avail || 'En Stock', p.status || 'N/A', p.price || 0]);
            });
            const csv = rows.map(r => r.join(',')).join('\n');
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'inventario_msconfig.csv';
            document.body.appendChild(a);
            a.click();
            a.remove();
            mostrarToast('Inventario CSV exportado.');
        }

        function exportarRespaldoJSON() {
            const payload = {
                productsDB: state.productsDB || [],
                quotesHistory: state.quotesHistory || [],
                salesHistory: state.salesHistory || [],
                purchasesDB: state.purchasesDB || [],
                clientsDB: state.clientsDB || [],
                usersDB: state.usersDB || [],
                biz: state.biz || {},
                exportedAt: new Date().toISOString()
            };
            const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = `respaldo_msconfig_${new Date().toISOString().slice(0, 10)}.json`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            mostrarToast('Respaldo JSON descargado.');
        }

        function importarRespaldoJSON(e) {
            const file = e.target.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(ev) {
                try {
                    const data = JSON.parse(ev.target.result);
                    if (!data || typeof data !== 'object') {
                        mostrarToast('El archivo JSON no tiene un formato válido.');
                        return;
                    }
                    if (Array.isArray(data.productsDB)) state.productsDB = data.productsDB;
                    if (Array.isArray(data.quotesHistory)) state.quotesHistory = data.quotesHistory;
                    if (Array.isArray(data.salesHistory)) state.salesHistory = data.salesHistory;
                    if (Array.isArray(data.purchasesDB)) state.purchasesDB = data.purchasesDB;
                    if (Array.isArray(data.clientsDB)) state.clientsDB = data.clientsDB;
                    if (Array.isArray(data.usersDB) && data.usersDB.length) state.usersDB = data.usersDB;
                    if (data.biz && typeof data.biz === 'object') state.biz = { ...state.biz, ...data.biz };

                    guardarPersistencia();
                    actualizarNumeracion();
                    renderInventarioTabla();
                    renderHistoriales();
                    renderUsuariosDB();
                    renderizarCajaYReportes();
                    mostrarToast('Respaldo JSON importado correctamente.');
                } catch (err) {
                    console.warn('Error importando JSON:', err);
                    mostrarToast('Error al leer el archivo JSON. Verifica que sea un respaldo válido.');
                } finally {
                    e.target.value = '';
                }
            };
            reader.readAsText(file, 'utf-8');
        }

        function renderSlidesEditor() {
            const grid = document.getElementById('slidesEditorGrid');
            if (!grid) return;
            let imgs = ['', '', ''];
            try { imgs = JSON.parse(localStorage.getItem('msconfig_slide_imgs') || '["","",""]'); } catch (e) {}
            grid.innerHTML = [0, 1, 2].map(i => `
                <div class="rounded-xl border border-slate-200 p-3 bg-slate-50 space-y-2.5">
                    <div class="h-28 rounded-lg bg-slate-900 bg-cover bg-center flex items-center justify-center text-white text-xs font-bold overflow-hidden" style="${imgs[i] ? `background-image:url('${imgs[i]}')` : ''}">
                        ${imgs[i] ? '' : `<span>Slide ${i + 1} (Fondo por defecto)</span>`}
                    </div>
                    <div class="flex items-center justify-between gap-2 text-xs">
                        <label class="cursor-pointer px-2.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg">
                            Subir imagen
                            <input type="file" accept="image/*" onchange="cambiarImagenSlide(event, ${i})" class="hidden">
                        </label>
                        <button type="button" onclick="restaurarImagenSlide(${i})" class="text-rose-600 hover:underline font-semibold">Quitar</button>
                    </div>
                </div>
            `).join('');
        }

        function cambiarImagenSlide(e, idx) {
            const file = e.target.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(ev) {
                let imgs = ['', '', ''];
                try { imgs = JSON.parse(localStorage.getItem('msconfig_slide_imgs') || '["","",""]'); } catch (err) {}
                imgs[idx] = ev.target.result;
                localStorage.setItem('msconfig_slide_imgs', JSON.stringify(imgs));
                renderSlidesEditor();
                actualizarSlide();
                mostrarToast(`Imagen del Slide ${idx + 1} actualizada.`);
            };
            reader.readAsDataURL(file);
        }

        function restaurarImagenSlide(idx) {
            let imgs = ['', '', ''];
            try { imgs = JSON.parse(localStorage.getItem('msconfig_slide_imgs') || '["","",""]'); } catch (err) {}
            imgs[idx] = '';
            localStorage.setItem('msconfig_slide_imgs', JSON.stringify(imgs));
            renderSlidesEditor();
            actualizarSlide();
            mostrarToast(`Slide ${idx + 1} restaurado.`);
        }

        function renderUsuariosDB() {
            const body = document.getElementById('usersListBody');
            const badge = document.getElementById('badgeUsersCount');
            const list = state.usersDB || [];
            if (badge) badge.textContent = `${list.length} usuario(s)`;
            if (!body) return;
            body.innerHTML = list.map((u, idx) => `
                <tr class="hover:bg-slate-50">
                    <td class="py-2.5 px-4 font-bold text-slate-900">${u.user}</td>
                    <td class="py-2.5 px-4"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${u.role === 'superadmin' ? 'bg-indigo-100 text-indigo-700' : 'bg-blue-100 text-blue-700'}">${u.role || 'admin'}</span></td>
                    <td class="py-2.5 px-4"><span class="text-emerald-600 font-bold text-xs">Activo</span></td>
                    <td class="py-2.5 px-4 text-right">
                        ${u.user !== 'admin' ? `<button type="button" onclick="state.usersDB.splice(${idx},1);guardarPersistencia();renderUsuariosDB();mostrarToast('Usuario eliminado.')" class="text-rose-600 hover:underline text-xs font-bold">Eliminar</button>` : `<span class="text-xs text-slate-400">Principal</span>`}
                    </td>
                </tr>
            `).join('');
        }

        let invFiltroActivo = 'Todos';
        function setFiltroInventario(filtro) {
            invFiltroActivo = filtro;
            document.querySelectorAll('.inv-filter-chip').forEach(btn => {
                const isAct = btn.textContent.trim() === filtro;
                btn.className = isAct
                    ? 'inv-filter-chip px-3 py-1 rounded-full bg-slate-900 text-white font-bold'
                    : 'inv-filter-chip px-3 py-1 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 font-semibold';
            });
            renderInventarioTabla();
        }

        function onCambioDisponibilidadProducto() {
            const avail = document.getElementById('prodAvail')?.value || 'En Stock';
            const statusEl = document.getElementById('prodStatus');
            if (!statusEl) return;
            if (avail === 'A Pedido') {
                statusEl.disabled = false;
                statusEl.className = 'w-full px-3 py-2 text-xs sm:text-sm bg-white text-slate-900 border border-slate-300 rounded-xl focus:outline-none';
                if (statusEl.value === 'N/A') statusEl.value = 'No Entregado';
            } else {
                statusEl.value = 'N/A';
                statusEl.disabled = true;
                statusEl.className = 'w-full px-3 py-2 text-xs sm:text-sm bg-slate-100 text-slate-400 border border-slate-200 rounded-xl focus:outline-none';
            }
        }

        function renderInventarioTabla() {
            const all = state.productsDB || [];
            const kpiItems = document.getElementById('invKpiItems');
            const kpiUnits = document.getElementById('invKpiUnits');
            const kpiValue = document.getElementById('invKpiValue');
            const kpiPending = document.getElementById('invKpiPending');

            const totalUnits = all.reduce((s, p) => s + (parseInt(p.qty, 10) || 0), 0);
            const totalValue = all.reduce((s, p) => s + ((parseInt(p.qty, 10) || 0) * (parseFloat(p.price) || 0)), 0);
            const pendingCount = all.filter(p => p.avail === 'A Pedido' && p.status === 'No Entregado').length;

            if (kpiItems) kpiItems.textContent = all.length;
            if (kpiUnits) kpiUnits.textContent = totalUnits;
            if (kpiValue) kpiValue.textContent = fmt(totalValue);
            if (kpiPending) kpiPending.textContent = pendingCount;

            const q = (document.getElementById('invSearchInput')?.value || '').toLowerCase().trim();
            const filtered = all.map((p, idx) => ({ p, idx })).filter(({ p }) => {
                if (invFiltroActivo === 'En Stock' && (p.avail || 'En Stock') !== 'En Stock') return false;
                if (invFiltroActivo === 'A Pedido' && p.avail !== 'A Pedido') return false;
                if (invFiltroActivo === 'No Entregado' && p.status !== 'No Entregado') return false;
                if (invFiltroActivo === 'Entregado' && p.status !== 'Entregado') return false;
                if (q) {
                    const hay = `${p.detail || ''} ${p.brand || ''} ${p.model || ''} ${p.color || ''}`.toLowerCase();
                    if (!hay.includes(q)) return false;
                }
                return true;
            });

            const body = document.getElementById('inventoryBody');
            if (!body) return;
            if (!filtered.length) {
                body.innerHTML = `<tr><td colspan="10" class="py-6 text-center text-xs text-slate-400">No hay productos registrados para este filtro.</td></tr>`;
                return;
            }
            body.innerHTML = filtered.map(({ p, idx }) => `
                <tr class="hover:bg-slate-50">
                    <td class="py-2.5 px-3 font-bold text-slate-900">${p.detail || '-'}</td>
                    <td class="py-2.5 px-3 text-slate-600">${p.brand || '-'}</td>
                    <td class="py-2.5 px-3 text-slate-600">${p.model || '-'}</td>
                    <td class="py-2.5 px-3 text-slate-600">${p.color || '-'}</td>
                    <td class="py-2.5 px-3 text-center text-slate-600">${p.unit || 'Unidad'}</td>
                    <td class="py-2.5 px-3 text-center font-extrabold ${(parseInt(p.qty, 10) || 0) > 0 ? 'text-emerald-700' : 'text-rose-600'}">${p.qty ?? 0}</td>
                    <td class="py-2.5 px-3 text-center"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${(p.avail || 'En Stock') === 'A Pedido' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-700'}">${p.avail || 'En Stock'}</span></td>
                    <td class="py-2.5 px-3 text-center text-xs text-slate-600">${p.status || 'N/A'}</td>
                    <td class="py-2.5 px-3 text-right font-extrabold text-blue-700">${fmt(p.price)}</td>
                    <td class="py-2.5 px-3 text-center">
                        <div class="inline-flex items-center gap-1">
                            <button type="button" onclick="editarProducto(${idx})" class="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-[11px] font-bold">Editar</button>
                            <button type="button" onclick="state.productsDB.splice(${idx},1);guardarPersistencia();renderInventarioTabla();renderHistoriales();mostrarToast('Producto eliminado.')" class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold">Eliminar</button>
                        </div>
                    </td>
                </tr>
            `).join('');
        }

        function editarProducto(idx) {
            const p = (state.productsDB || [])[idx];
            if (!p) return;
            document.getElementById('prodEditIndex').value = idx;
            document.getElementById('prodDetail').value = p.detail || '';
            document.getElementById('prodBrand').value = p.brand || '';
            document.getElementById('prodModel').value = p.model || '';
            document.getElementById('prodColor').value = p.color || '';
            document.getElementById('prodUnit').value = p.unit || 'Unidad';
            document.getElementById('prodPrice').value = p.price ?? 0;
            document.getElementById('prodQty').value = p.qty ?? 1;
            document.getElementById('prodAvail').value = p.avail || 'En Stock';
            onCambioDisponibilidadProducto();
            document.getElementById('prodStatus').value = p.status || 'N/A';
            const btnSave = document.getElementById('btnSaveProd');
            if (btnSave) btnSave.textContent = 'Actualizar Producto';
            document.getElementById('btnCancelProdEdit')?.classList.remove('hidden');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function cancelarEdicionProducto() {
            document.getElementById('prodForm')?.reset();
            document.getElementById('prodEditIndex').value = '-1';
            onCambioDisponibilidadProducto();
            const btnSave = document.getElementById('btnSaveProd');
            if (btnSave) btnSave.textContent = 'Guardar en Base de Datos';
            document.getElementById('btnCancelProdEdit')?.classList.add('hidden');
        }

        function agregarProducto(e) {
            e.preventDefault();
            const idx = parseInt(document.getElementById('prodEditIndex')?.value, 10);
            const item = {
                id: (idx >= 0 && state.productsDB[idx]?.id) ? state.productsDB[idx].id : 'p_' + Date.now(),
                detail: document.getElementById('prodDetail').value.trim(),
                brand: document.getElementById('prodBrand').value.trim(),
                model: document.getElementById('prodModel').value.trim(),
                color: document.getElementById('prodColor').value.trim(),
                unit: document.getElementById('prodUnit').value || 'Unidad',
                price: parseFloat(document.getElementById('prodPrice').value) || 0,
                qty: parseInt(document.getElementById('prodQty').value, 10) || 0,
                avail: document.getElementById('prodAvail').value || 'En Stock',
                status: document.getElementById('prodStatus').value || 'N/A',
                date: new Date().toISOString().slice(0, 10)
            };
            if (idx >= 0 && state.productsDB[idx]) {
                state.productsDB[idx] = item;
                mostrarToast(`Producto "${item.detail}" actualizado.`);
            } else {
                state.productsDB.unshift(item);
                mostrarToast(`Producto "${item.detail}" guardado en Base de Datos.`);
            }
            cancelarEdicionProducto();
            guardarPersistencia();
            renderInventarioTabla();
            renderHistoriales();
            renderizarCajaYReportes();
        }

        function obtenerVentasFiltradasCaja() {
            const from = document.getElementById('repFromDate')?.value || '';
            const to = document.getElementById('repToDate')?.value || '';
            const pay = document.getElementById('repPaymentFilter')?.value || 'ALL';
            const cli = (document.getElementById('repClientFilter')?.value || '').toLowerCase().trim();
            const all = state.salesHistory || [];
            const confirmadas = all.filter(s => {
                if (s.status === 'ANULADA') return false;
                if (from && (s.date || '') < from) return false;
                if (to && (s.date || '') > to) return false;
                if (pay !== 'ALL' && (s.paymentMethod || 'Efectivo') !== pay) return false;
                if (cli && !(s.clientName || '').toLowerCase().includes(cli)) return false;
                return true;
            });
            const anuladas = all.filter(s => s.status === 'ANULADA');
            return { confirmadas, anuladas };
        }

        function renderizarCajaYReportes() {
            const { confirmadas, anuladas } = obtenerVentasFiltradasCaja();
            const totalVentas = confirmadas.reduce((s, x) => s + (parseFloat(x.total) || 0), 0);
            const totalDesc = confirmadas.reduce((s, x) => s + (parseFloat(x.discount) || 0), 0);
            const totalUnits = confirmadas.reduce((s, x) => s + (x.items || []).reduce((a, r) => a + (parseFloat(r.qty) || 0), 0), 0);
            const totalCompras = (state.productsDB || []).reduce((s, p) => s + ((parseInt(p.qty, 10) || 0) * (parseFloat(p.price) || 0)), 0);
            const balanceNeto = totalVentas - totalCompras;

            const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
            set('repMoneyTotal', fmt(balanceNeto));
            set('repSalesTotal', confirmadas.length);
            set('repSalesSub', `${anuladas.length} venta(s) anulada(s) excluida(s)`);
            set('repUnitsTotal', totalUnits);
            set('repUnitsSub', `Ticket promedio: ${fmt(confirmadas.length ? totalVentas / confirmadas.length : 0)}`);
            set('repDiscountsTotal', fmt(totalDesc));
            set('repSubtotalGross', `Subtotal bruto: ${fmt(totalVentas + totalDesc)}`);
            set('repBalanceIncome', fmt(totalVentas));
            set('repBalanceExpenses', fmt(totalCompras));
            set('repBalanceNet', fmt(balanceNeto));

            const payMap = {};
            confirmadas.forEach(s => {
                const m = s.paymentMethod || 'Efectivo';
                payMap[m] = (payMap[m] || 0) + (parseFloat(s.total) || 0);
            });
            const payBox = document.getElementById('repPaymentBreakdown');
            if (payBox) {
                const keys = Object.keys(payMap);
                payBox.innerHTML = keys.length
                    ? keys.map(k => `<div class="rounded-xl border border-slate-200 bg-slate-50 p-3"><div class="text-[11px] font-bold text-slate-500">${k}</div><div class="text-base font-extrabold text-slate-900 mt-0.5">${fmt(payMap[k])}</div></div>`).join('')
                    : `<div class="text-xs text-slate-400">Sin ventas confirmadas en este periodo.</div>`;
            }

            const prodSummary = {};
            confirmadas.forEach(s => {
                (s.items || []).forEach(r => {
                    const key = (r.detail || 'Sin nombre').trim();
                    if (!prodSummary[key]) prodSummary[key] = { detail: key, meta: [r.brand, r.model].filter(Boolean).join(' / ') || '-', clients: new Set(), ops: 0, qty: 0, total: 0 };
                    prodSummary[key].ops += 1;
                    prodSummary[key].qty += parseFloat(r.qty) || 0;
                    prodSummary[key].total += (parseFloat(r.qty) || 0) * (parseFloat(r.price) || 0);
                    if (s.clientName) prodSummary[key].clients.add(s.clientName);
                });
            });
            const pArr = Object.values(prodSummary);
            set('repProdCountBadge', `${pArr.length} producto(s)`);
            const pBody = document.getElementById('repProdSummaryBody');
            if (pBody) {
                pBody.innerHTML = pArr.length
                    ? pArr.map(p => `<tr class="hover:bg-slate-50"><td class="py-2.5 px-4 font-bold text-slate-900">${p.detail}</td><td class="py-2.5 px-4 text-slate-600">${p.meta}</td><td class="py-2.5 px-4 text-slate-700">${Array.from(p.clients).join(', ') || '-'}</td><td class="py-2.5 px-4 text-center">${p.ops}</td><td class="py-2.5 px-4 text-center font-bold">${p.qty}</td><td class="py-2.5 px-4 text-right font-extrabold text-emerald-700">${fmt(p.total)}</td></tr>`).join('')
                    : `<tr><td colspan="6" class="py-6 text-center text-xs text-slate-400">No hay unidades vendidas en este periodo.</td></tr>`;
            }

            const purList = state.productsDB || [];
            set('repPurchasesCountBadge', `${purList.length} producto(s)`);
            const purBody = document.getElementById('repPurchasesBody');
            if (purBody) {
                purBody.innerHTML = purList.length
                    ? purList.map((p, idx) => `<tr class="hover:bg-slate-50"><td class="py-2.5 px-4 text-slate-600">${p.date || '-'}</td><td class="py-2.5 px-4 font-bold text-slate-900">${p.detail || '-'}</td><td class="py-2.5 px-4 text-slate-600">${[p.brand, p.model].filter(Boolean).join(' / ') || '-'}</td><td class="py-2.5 px-4 text-center font-bold">${p.qty ?? 0}</td><td class="py-2.5 px-4 text-right">${fmt(p.price)}</td><td class="py-2.5 px-4 text-right font-extrabold text-rose-600">${fmt((parseInt(p.qty, 10) || 0) * (parseFloat(p.price) || 0))}</td><td class="py-2.5 px-4 text-center"><button type="button" onclick="state.productsDB.splice(${idx},1);guardarPersistencia();renderInventarioTabla();renderizarCajaYReportes()" class="text-rose-600 hover:underline text-xs font-bold">Eliminar</button></td></tr>`).join('')
                    : `<tr><td colspan="7" class="py-6 text-center text-xs text-slate-400">No hay productos en stock registrados.</td></tr>`;
            }
        }

        function setPeriodoCaja(period) {
            const now = new Date();
            const fromEl = document.getElementById('repFromDate');
            const toEl = document.getElementById('repToDate');
            const toIso = now.toISOString().slice(0, 10);
            if (period === 'all') {
                if (fromEl) fromEl.value = '';
                if (toEl) toEl.value = '';
            } else if (period === 'today') {
                if (fromEl) fromEl.value = toIso;
                if (toEl) toEl.value = toIso;
            } else if (period === '7d') {
                const d = new Date(now);
                d.setDate(d.getDate() - 7);
                if (fromEl) fromEl.value = d.toISOString().slice(0, 10);
                if (toEl) toEl.value = toIso;
            } else if (period === 'month') {
                if (fromEl) fromEl.value = toIso.slice(0, 8) + '01';
                if (toEl) toEl.value = toIso;
            }
            document.querySelectorAll('.rep-period-btn').forEach(b => {
                b.className = 'rep-period-btn px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold';
            });
            const act = document.getElementById(`repPeriod-${period}`);
            if (act) act.className = 'rep-period-btn px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold';
            renderizarCajaYReportes();
        }

        function cambiarVistaCaja(vista) {
            if (vista === 'units') {
                document.getElementById('repProdSection')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else if (vista === 'sales') {
                switchTab('sale');
            }
        }

        function actualizarVerificadorEfectivo() {
            const { confirmadas } = obtenerVentasFiltradasCaja();
            const efectivoEsperado = confirmadas
                .filter(s => (s.paymentMethod || 'Efectivo') === 'Efectivo')
                .reduce((sum, s) => sum + (parseFloat(s.total) || 0), 0);
            const contado = parseFloat(document.getElementById('repCashCounted')?.value);
            const box = document.getElementById('repCashDiffBox');
            if (!box) return;
            if (isNaN(contado)) {
                box.textContent = 'Ingresa efectivo contado';
                box.className = 'px-3.5 py-2 rounded-lg bg-slate-100 text-xs font-bold text-slate-600';
                return;
            }
            const diff = contado - efectivoEsperado;
            if (Math.abs(diff) < 0.01) {
                box.textContent = 'Caja cuadrada exactamente';
                box.className = 'px-3.5 py-2 rounded-lg bg-emerald-100 text-xs font-bold text-emerald-700';
            } else if (diff > 0) {
                box.textContent = `Sobrante: ${fmt(diff)}`;
                box.className = 'px-3.5 py-2 rounded-lg bg-blue-100 text-xs font-bold text-blue-700';
            } else {
                box.textContent = `Faltante: ${fmt(Math.abs(diff))}`;
                box.className = 'px-3.5 py-2 rounded-lg bg-rose-100 text-xs font-bold text-rose-700';
            }
        }

        function cargarConfigFirebase() {
            const b = document.getElementById('fbStatusBadge');
            const ta = document.getElementById('fbConfigTextarea');
            try {
                const raw = localStorage.getItem('msconfig_firebase_cfg');
                if (!raw) {
                    if (b) {
                        b.textContent = 'Estado: Sin conectar (Solo local)';
                        b.className = 'px-4 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold shrink-0';
                    }
                    return;
                }
                const cfg = JSON.parse(raw);
                if (ta) ta.value = JSON.stringify(cfg, null, 2);
                if (cfg && cfg.apiKey && cfg.projectId) {
                    const ok = inicializarFirebaseReal(cfg);
                    if (b) {
                        if (ok) {
                            b.textContent = `Estado: Conectado a ${cfg.projectId}`;
                            b.className = 'px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold shrink-0';
                        } else {
                            b.textContent = `Estado: Configurado (${cfg.projectId})`;
                            b.className = 'px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold shrink-0';
                        }
                    }
                }
            } catch (e) {
                console.warn('Error cargando configuración de Firebase:', e);
            }
        }

        function eliminarCotizacion(id) {
            const idx = (state.quotesHistory || []).findIndex(q => String(q.id) === String(id));
            if (idx === -1) return;
            const num = state.quotesHistory[idx].number || '';
            state.quotesHistory.splice(idx, 1);
            guardarPersistencia();
            renderHistoriales();
            mostrarToast(`Cotización ${num} eliminada.`);
        }

        function renderHistoriales() {
            const quotes = state.quotesHistory || [];
            const srvPref = state.biz.servicePrefix || 'SRV-';
            const isSrv = q => q.type === 'SERVICIO' || String(q.id || '').startsWith('qs_') || String(q.number || '').startsWith(srvPref);

            const prodQuotes = quotes.filter(q => !isSrv(q));
            const srvQuotes = quotes.filter(q => isSrv(q));

            const badgeQ = document.getElementById('badgeQuotesCount');
            if (badgeQ) badgeQ.textContent = prodQuotes.length;
            const badgeSrv = document.getElementById('badgeServiceQuotesCount');
            if (badgeSrv) badgeSrv.textContent = srvQuotes.length;
            const navBadgeProds = document.getElementById('navBadgeProds');
            if (navBadgeProds) navBadgeProds.textContent = (state.productsDB || []).length;

            // 1. Historial de Cotizaciones de Productos
            const qBody = document.getElementById('quotesHistoryBody');
            if (qBody) {
                qBody.innerHTML = prodQuotes.length
                    ? prodQuotes.map(q => `
                        <tr class="hover:bg-slate-50">
                            <td class="py-2.5 px-3 font-extrabold text-slate-900">${q.number || '-'}</td>
                            <td class="py-2.5 px-3 text-slate-600">${q.date || '-'}</td>
                            <td class="py-2.5 px-3 font-semibold text-slate-800">${q.clientName || 'Cliente General'}</td>
                            <td class="py-2.5 px-3 text-right font-extrabold text-blue-700">${fmt(q.total)}</td>
                            <td class="py-2.5 px-3 text-center"><span class="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold uppercase">${q.status || 'EMITIDA'}</span></td>
                            <td class="py-2.5 px-3 text-center">
                                <div class="inline-flex flex-wrap items-center justify-center gap-1">
                                    <button type="button" onclick="editarCotizacion('${q.id}')" class="px-2 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 text-[11px] font-bold">Editar</button>
                                    <button type="button" onclick="verPdf('${q.id}')" class="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold">PDF</button>
                                    <button type="button" onclick="convertirHistorialCotizacionAVenta('${q.id}')" class="px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-[11px] font-bold">Convertir a Nota de Venta</button>
                                    <button type="button" onclick="eliminarCotizacion('${q.id}')" class="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold">Eliminar</button>
                                </div>
                            </td>
                        </tr>
                    `).join('')
                    : `<tr><td colspan="6" class="py-6 text-center text-xs text-slate-400">No hay cotizaciones de productos registradas.</td></tr>`;
            }

            // 2. Historial de Cotizaciones de Servicios
            const srvBody = document.getElementById('serviceQuotesHistoryBody');
            if (srvBody) {
                srvBody.innerHTML = srvQuotes.length
                    ? srvQuotes.map(q => `
                        <tr class="hover:bg-slate-50">
                            <td class="py-2.5 px-3 font-extrabold text-slate-900">${q.number || '-'}</td>
                            <td class="py-2.5 px-3 text-slate-600">${q.date || '-'}</td>
                            <td class="py-2.5 px-3 font-semibold text-slate-800">${q.clientName || 'Cliente General'}</td>
                            <td class="py-2.5 px-3 text-right font-extrabold text-indigo-700">${fmt(q.total)}</td>
                            <td class="py-2.5 px-3 text-center"><span class="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-[10px] font-bold uppercase">${q.status || 'EMITIDA'}</span></td>
                            <td class="py-2.5 px-3 text-center">
                                <div class="inline-flex flex-wrap items-center justify-center gap-1">
                                    <button type="button" onclick="editarCotizacion('${q.id}')" class="px-2 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 text-[11px] font-bold">Editar</button>
                                    <button type="button" onclick="verPdf('${q.id}')" class="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold">PDF</button>
                                    <button type="button" onclick="convertirHistorialCotizacionAVenta('${q.id}')" class="px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-[11px] font-bold">Convertir a Nota de Venta</button>
                                    <button type="button" onclick="eliminarCotizacion('${q.id}')" class="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold">Eliminar</button>
                                </div>
                            </td>
                        </tr>
                    `).join('')
                    : `<tr><td colspan="6" class="py-6 text-center text-xs text-slate-400">No hay cotizaciones de servicios registradas.</td></tr>`;
            }

            // 3. Historial de Notas de Venta Emitidas
            const allSales = state.salesHistory || [];
            const hoy = new Date().toISOString().slice(0, 10);
            const navBadgeSales = document.getElementById('navBadgeSales');
            if (navBadgeSales) navBadgeSales.textContent = allSales.length;
            const badgeSales = document.getElementById('badgeSalesCount');
            if (badgeSales) badgeSales.textContent = allSales.length;

            const filteredSales = allSales.filter(s => {
                const pending = parseFloat(s.pendingAmount) || 0;
                if (saleHistFiltro === 'DEUDA') return s.status !== 'ANULADA' && pending > 0.009;
                if (saleHistFiltro === 'PAGADO') return s.status !== 'ANULADA' && pending <= 0.009;
                return true;
            });

            const sBody = document.getElementById('salesHistoryBody');
            if (sBody) {
                sBody.innerHTML = filteredSales.length
                    ? filteredSales.map(s => {
                        const isAnulada = s.status === 'ANULADA';
                        const pending = Math.max(0, parseFloat(s.pendingAmount) || 0);
                        const hasDebt = !isAnulada && pending > 0.009;
                        const isOverdue = hasDebt && s.dueDate && s.dueDate <= hoy;

                        const typeVal = s.saleType
                            || (s.sourceQuoteNumber && String(s.sourceQuoteNumber).startsWith(srvPref) ? 'SERVICIO' : null)
                            || ((s.items || []).some(r => String(r.unit || '').toLowerCase() === 'servicio') ? 'SERVICIO' : 'PRODUCTO');
                        const typeBadge = typeVal === 'SERVICIO'
                            ? `<span class="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-[10px] font-bold">Servicio</span>`
                            : `<span class="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold">Producto</span>`;

                        let statusBadge = `<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">Pagado</span>`;
                        if (isAnulada) {
                            statusBadge = `<span class="px-2 py-0.5 rounded-full bg-slate-200 text-slate-600 text-[10px] font-bold">ANULADA</span>`;
                        } else if (hasDebt) {
                            statusBadge = `<div class="inline-flex flex-col items-center gap-0.5">
                                <span class="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-bold">Debe ${fmt(pending)}</span>
                                ${isOverdue ? `<span class="text-[9px] font-extrabold text-rose-600">⚠️ VENCIDA (${s.dueDate})</span>` : (s.dueDate ? `<span class="text-[9px] text-slate-500">Vence: ${s.dueDate}</span>` : '')}
                            </div>`;
                        }

                        return `<tr class="hover:bg-slate-50 ${isAnulada ? 'opacity-60' : ''}">
                            <td class="py-2.5 px-3 font-extrabold text-slate-900">${s.number || '-'}</td>
                            <td class="py-2.5 px-3 text-slate-600">${s.date || '-'}</td>
                            <td class="py-2.5 px-3">${typeBadge}</td>
                            <td class="py-2.5 px-3 font-semibold text-slate-800">${s.clientName || 'Cliente General'}</td>
                            <td class="py-2.5 px-3 text-slate-600">${s.paymentMethod || 'Efectivo'}</td>
                            <td class="py-2.5 px-3 text-right font-extrabold text-emerald-700">${fmt(s.total)}</td>
                            <td class="py-2.5 px-3 text-center">${statusBadge}</td>
                            <td class="py-2.5 px-3 text-center">
                                <div class="inline-flex flex-wrap items-center justify-center gap-1">
                                    <button type="button" onclick="verPdfVenta('${s.id}')" class="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold">PDF</button>
                                    ${!isAnulada ? `<button type="button" onclick="editarNotaVenta('${s.id}')" class="px-2 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 text-[11px] font-bold">Editar</button>` : ''}
                                    ${hasDebt ? `<button type="button" onclick="saldarCuentaVenta('${s.id}')" class="px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-[11px] font-bold">Saldar</button>` : ''}
                                    ${!isAnulada ? `<button type="button" onclick="anularVenta('${s.id}')" class="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold">Anular</button>` : ''}
                                </div>
                            </td>
                        </tr>`;
                    }).join('')
                    : `<tr><td colspan="8" class="py-6 text-center text-xs text-slate-400">No hay notas de venta para este filtro.</td></tr>`;
            }
        }

        function guardarMiNegocio(e) {
            if (e && e.preventDefault) e.preventDefault();
            state.biz = {
                ...state.biz,
                name: document.getElementById('bizName')?.value.trim() || 'MSCONFIG',
                nit: document.getElementById('bizNit')?.value.trim() || '',
                slogan: document.getElementById('bizSlogan')?.value.trim() || 'Equipos y Servicios Tecnológicos',
                phone: document.getElementById('bizPhone')?.value.trim() || '',
                email: document.getElementById('bizEmail')?.value.trim() || '',
                currency: document.getElementById('bizCurrency')?.value || 'Bs.',
                address: document.getElementById('bizAddress')?.value.trim() || '',
                facebook: document.getElementById('bizFb')?.value.trim() || '',
                instagram: document.getElementById('bizIg')?.value.trim() || '',
                quotePrefix: document.getElementById('bizQuotePrefix')?.value.trim() || 'COT-',
                quoteNext: Math.max(1, parseInt(document.getElementById('bizQuoteNext')?.value, 10) || 1),
                servicePrefix: document.getElementById('bizServicePrefix')?.value.trim() || 'SRV-',
                serviceNext: Math.max(1, parseInt(document.getElementById('bizServiceNext')?.value, 10) || 1),
                salePrefix: document.getElementById('bizSalePrefix')?.value.trim() || 'NV-',
                saleNext: Math.max(1, parseInt(document.getElementById('bizSaleNext')?.value, 10) || 1)
            };
            guardarPersistencia();
            actualizarNumeracion();
            mostrarToast('Configuración de Mi Negocio guardada.');
        }

        function cambiarLogoNegocio(e) {
            const file = e.target.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(ev) {
                try {
                    localStorage.setItem(LOGO_KEY, ev.target.result);
                } catch (err) {}
                aplicarLogos();
                mostrarToast('Logotipo actualizado.');
            };
            reader.readAsDataURL(file);
        }

        function restaurarLogoNegocio() {
            localStorage.removeItem(LOGO_KEY);
            aplicarLogos();
            mostrarToast('Logo MSCONFIG restaurado.');
        }

        function quitarLogoNegocio() {
            localStorage.setItem(LOGO_KEY, '');
            aplicarLogos();
            mostrarToast('Logo quitado.');
        }

        function reiniciarHistorialesYContadores() {
            state.quotesHistory = [];
            state.salesHistory = [];
            state.biz.quoteNext = 1;
            state.biz.serviceNext = 1;
            state.biz.saleNext = 1;
            guardarPersistencia();
            actualizarNumeracion();
            renderHistoriales();
            renderizarCajaYReportes();
            mostrarToast('Historiales vaciados y contadores reiniciados a 1.');
        }

        function agregarUsuarioDB(e) {
            if (e && e.preventDefault) e.preventDefault();
            const user = document.getElementById('newUserName')?.value.trim();
            const pass = document.getElementById('newUserPass')?.value;
            const role = document.getElementById('newUserRole')?.value || 'admin';
            if (!user || !pass) return;
            if ((state.usersDB || []).some(u => u.user.toLowerCase() === user.toLowerCase())) {
                mostrarToast(`El usuario "${user}" ya existe.`);
                return;
            }
            state.usersDB.push({ user, pass, role });
            const uEl = document.getElementById('newUserName'); if (uEl) uEl.value = '';
            const pEl = document.getElementById('newUserPass'); if (pEl) pEl.value = '';
            guardarPersistencia();
            renderUsuariosDB();
            mostrarToast(`Usuario "${user}" agregado.`);
        }

        function cambiarMiContrasenaDB(e) {
            if (e && e.preventDefault) e.preventDefault();
            const oldPass = document.getElementById('chgOldPass')?.value;
            const newPass = document.getElementById('chgNewPass')?.value;
            const adminUser = (state.usersDB || []).find(u => u.user === 'admin');
            if (!adminUser || adminUser.pass !== oldPass) {
                mostrarToast('La contraseña actual es incorrecta.');
                return;
            }
            adminUser.pass = newPass;
            const oEl = document.getElementById('chgOldPass'); if (oEl) oEl.value = '';
            const nEl = document.getElementById('chgNewPass'); if (nEl) nEl.value = '';
            guardarPersistencia();
            mostrarToast('Contraseña actualizada correctamente.');
        }

        window.onload = function() {
            // Forzar pantalla de inicio de sesión siempre al abrir o recargar
            document.getElementById('mainApp')?.classList.add('hidden');
            document.getElementById('loginScreen')?.classList.remove('hidden');
            const loginU = document.getElementById('loginUsername');
            const loginP = document.getElementById('loginPassword');
            if (loginU) loginU.value = '';
            if (loginP) loginP.value = '';

            cargarPersistencia();
            const todayIso = new Date().toISOString().slice(0, 10);
            ['quoteDate', 'serviceDate', 'saleDate'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.value = todayIso;
            });
            aplicarLogos();
            actualizarNumeracion();
            renderRows('quote');
            renderRows('service');
            renderRows('sale');
            renderHistoriales();
            renderSlidesEditor();
            renderUsuariosDB();
            renderInventarioTabla();
            renderizarCajaYReportes();
            cargarConfigFirebase();
            actualizarSlide();
            verificarCuentasVencidas();
            if (window.lucide) lucide.createIcons();
        };
    