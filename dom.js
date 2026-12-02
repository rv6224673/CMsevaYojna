/**
 * @fileoverview XSS-Safe DOM & Accessible SVG Construction Toolkit.
 * Enforces strict CSP (`script-src 'self'; style-src 'self'`) by eliminating
 * `innerHTML` injection sinks and inline style mutations while batching DOM
 * updates via `DocumentFragment` for O(1) layout reflows.
 */
(function (root) {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const BLOCKED_ATTR_PREFIX = /^on/i;

  /**
   * Safely creates an HTML element with whitelisted attributes and children.
   * Never interprets strings as HTML and rejects inline event/style attributes.
   *
   * @param {string} tag
   * @param {Object<string, any>} [attrs]
   * @param {Array<Node|string|number|null|undefined|boolean>|Node|string|number} [children]
   * @returns {HTMLElement}
   */
  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);

    if (attrs && typeof attrs === "object") {
      for (const [key, val] of Object.entries(attrs)) {
        if (val === undefined || val === null || val === false) continue;
        if (key === "style" || BLOCKED_ATTR_PREFIX.test(key)) continue;

        if (key === "className") {
          node.className = String(val);
        } else if (key === "dataset" && typeof val === "object") {
          for (const [dKey, dVal] of Object.entries(val)) {
            if (dVal !== undefined && dVal !== null) {
              node.dataset[dKey] = String(dVal);
            }
          }
        } else if (key === "text") {
          node.textContent = String(val);
        } else if (key === "value" && ("value" in node)) {
          node.value = val;
        } else if (key === "checked" && ("checked" in node)) {
          node.checked = Boolean(val);
        } else if (key === "disabled" && ("disabled" in node)) {
          node.disabled = Boolean(val);
        } else if (key === "href") {
          const safeHref = sanitizeUrl(val);
          if (safeHref) node.setAttribute("href", safeHref);
        } else if (val === true) {
          node.setAttribute(key, "");
        } else {
          node.setAttribute(key, String(val));
        }
      }
    }

    appendChildren(node, children);
    return node;
  }

  /**
   * Safely creates an SVG element in the SVG XML namespace without inline styles.
   *
   * @param {string} tag
   * @param {Object<string, any>} [attrs]
   * @param {Array<Node|string|number|null|undefined|boolean>|Node|string|number} [children]
   * @returns {SVGElement}
   */
  function svgEl(tag, attrs = {}, children = []) {
    const node = document.createElementNS(SVG_NS, tag);

    if (attrs && typeof attrs === "object") {
      for (const [key, val] of Object.entries(attrs)) {
        if (val === undefined || val === null || val === false) continue;
        if (key === "style" || BLOCKED_ATTR_PREFIX.test(key)) continue;

        if (key === "className") {
          node.setAttribute("class", String(val));
        } else if (key === "dataset" && typeof val === "object") {
          for (const [dKey, dVal] of Object.entries(val)) {
            if (dVal !== undefined && dVal !== null) {
              node.dataset[dKey] = String(dVal);
            }
          }
        } else if (key === "text") {
          node.textContent = String(val);
        } else {
          node.setAttribute(key, String(val));
        }
      }
    }

    appendChildren(node, children);
    return node;
  }

  /**
   * Allows only http/https/hash URLs to neutralize `javascript:` protocol XSS.
   * @param {string} rawUrl
   * @returns {string}
   */
  function sanitizeUrl(rawUrl) {
    const str = String(rawUrl || "").trim();
    if (str.startsWith("#") || str.startsWith("/")) return str;
    try {
      const parsed = new URL(str);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.href;
      }
    } catch (_err) {
      return "";
    }
    return "";
  }

  function appendChildren(parent, children) {
    const list = Array.isArray(children) ? children : [children];
    for (const child of list) {
      if (child === null || child === undefined || child === false) continue;
      if (child instanceof Node) {
        parent.appendChild(child);
      } else {
        parent.appendChild(document.createTextNode(String(child)));
      }
    }
  }

  /**
   * Replaces all children of `container` in a single reflow using DocumentFragment.
   *
   * @param {Element|null} container
   * @param {Array<Node|string>|Node|string} nodes
   */
  function mount(container, nodes) {
    if (!container) return;
    const frag = document.createDocumentFragment();
    appendChildren(frag, nodes);
    container.replaceChildren(frag);
  }

  /**
   * Creates a styled status badge pill.
   * @param {string} text
   * @param {"green"|"red"|"amber"|"skin"|"slate"} [variant]
   * @returns {HTMLSpanElement}
   */
  function createPill(text, variant = "slate") {
    return el("span", { className: `pill pill-${variant}`, text });
  }

  /**
   * Creates a CSP-safe accessible progress bar row using native `<progress>`.
   *
   * @param {string} ariaLabel
   * @param {number} pct 0..100
   * @param {"slate"|"amber"|"red"} [variant]
   * @returns {HTMLDivElement}
   */
  function createProgressRow(ariaLabel, pct, variant = "slate") {
    const clamped = Math.max(0, Math.min(100, Number(pct) || 0));
    return el("div", { className: "bar-row" }, [
      el("progress", {
        className: `metric-progress prog-${variant}`,
        max: "100",
        value: String(clamped),
        "aria-label": `${ariaLabel}: ${clamped}%`
      }),
      el("span", { className: "bar-val", text: `${clamped}%` })
    ]);
  }

  /**
   * Creates an accessible empty-state table row.
   * @param {number} colSpan
   * @param {string} message
   * @returns {HTMLTableRowElement}
   */
  function createEmptyRow(colSpan, message) {
    return el("tr", {}, [
      el("td", { colspan: String(colSpan), className: "muted-text", text: message })
    ]);
  }

  /**
   * Announces status updates to assistive technologies via the ARIA live region.
   * @param {string} message
   */
  function announce(message) {
    const region = document.getElementById("srAnnouncer");
    if (!region) return;
    region.textContent = "";
    window.requestAnimationFrame(() => {
      region.textContent = String(message || "");
    });
  }

  const SevaDOM = {
    el,
    svgEl,
    sanitizeUrl,
    mount,
    createPill,
    createProgressRow,
    createEmptyRow,
    announce
  };

  if (typeof root !== "undefined") {
    root.SevaDOM = SevaDOM;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = SevaDOM;
  }
})(typeof window !== "undefined" ? window : globalThis);
