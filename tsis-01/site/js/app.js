/*
 * app.js — language switching (FR-02, FR-03), navigation (FR-01, NFR-01) and the contact form (FR-07).
 * Texts come from window.I18N[lang], defined in i18n/kk.js, ru.js and en.js.
 */
(function () {
  "use strict";


  var SUPPORTED = ["kk", "ru", "en"];
  var DEFAULT_LANG = "en";
  var STORAGE_KEY = "lang";
  var CONTACT_EMAIL = "bek_sultan@kbtu.kz";
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var FORM_FIELDS = {
    name: function (v) { return v.length >= 2; },
    email: function (v) { return EMAIL_RE.test(v); },
    message: function (v) { return v.length >= 10; }
  };

  /* ---------- small helpers ---------- */

  function each(selector, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), fn);
  }

  function isSupported(lang) {
    return SUPPORTED.indexOf(lang) !== -1;
  }

  function lookup(lang, key) {
    var dict = (window.I18N && window.I18N[lang]) || {};
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : null;
  }

  function storage(action, value) {
    try {
      return action === "get" ? window.localStorage.getItem(STORAGE_KEY) : window.localStorage.setItem(STORAGE_KEY, value);
    } catch (e) {
      return null; /* storage blocked: the URL still carries ?lang= */
    }
  }

  function field(name) {
    return document.getElementById("f-" + name);
  }

  /* ---------- language ---------- */

  function detectLang() {
    var fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (isSupported(fromUrl)) return fromUrl;
    var stored = storage("get");
    return isSupported(stored) ? stored : DEFAULT_LANG;
  }

  var currentLang = detectLang();

  /* Current language first, English as the fallback, the key itself as the last resort. */
  function t(key) {
    var text = lookup(currentLang, key);
    if (text === null) text = lookup(DEFAULT_LANG, key);
    return text === null ? key : text;
  }

  /* Adds ?lang= to every internal .html link so the language follows the visitor (FR-03). */
  function updateLinks() {
    each("a[href]", function (a) {
      var href = a.getAttribute("href");
      if (/^(https?:|mailto:|#)/i.test(href)) return;
      var path = href.split("?")[0].split("#")[0];
      if (!/\.html$/i.test(path) && path !== "/") return;
      var hash = href.indexOf("#") !== -1 ? href.slice(href.indexOf("#")) : "";
      a.setAttribute("href", path + "?lang=" + currentLang + hash);
    });
  }

  function applyLang() {
    document.documentElement.lang = currentLang;
    each("[data-i18n]", function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    /* data-i18n-attr="aria-label:nav.label;placeholder:form.name" */
    each("[data-i18n-attr]", function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        if (parts.length === 2) el.setAttribute(parts[0].trim(), t(parts[1].trim()));
      });
    });
    var titleKey = document.body.getAttribute("data-title");
    if (titleKey) document.title = t(titleKey);
    each('meta[name="description"]', function (meta) { meta.setAttribute("content", t("meta.desc")); });
    each("[data-lang]", function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === currentLang));
    });
    updateLinks();
    refreshFormErrors();
  }

  function setLang(lang) {
    if (!isSupported(lang)) return;
    currentLang = lang;
    storage("set", lang);
    var url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    applyLang();
  }

  function initLangSwitch() {
    each("[data-lang]", function (btn) {
      btn.addEventListener("click", function () { setLang(btn.getAttribute("data-lang")); });
    });
  }

  /* ---------- navigation ---------- */

  function initNav() {
    var page = document.body.getAttribute("data-page");
    each('.site-nav a[data-page="' + page + '"]', function (a) { a.setAttribute("aria-current", "page"); });

    var toggle = document.querySelector(".menu-btn");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    }
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* ---------- contact form (FR-07): validation in the current language, then mailto ---------- */

  var shownErrors = {};
  var statusKey = null; /* R-7: the status message is re-translated when the language changes */

  function showError(name, show) {
    var input = field(name);
    var box = document.getElementById("err-" + name);
    if (!input || !box) return;
    shownErrors[name] = show;
    box.textContent = show ? t("err." + name) : "";
    input.setAttribute("aria-invalid", String(show));
  }

  function refreshFormErrors() {
    Object.keys(shownErrors).forEach(function (name) {
      if (shownErrors[name]) showError(name, true);
    });
    var status = document.getElementById("form-status");
    if (status) status.textContent = statusKey ? t(statusKey) : "";
  }

  function isValid(name) {
    return FORM_FIELDS[name](field(name).value.trim());
  }

  function buildMailto(name, email, message) {
    var subject = t("form.subject") + " — " + name;
    var body = message + "\n\n" + t("form.from") + ": " + name + " <" + email + ">";
    return "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  function initForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;
    var status = document.getElementById("form-status");
    var names = Object.keys(FORM_FIELDS);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var invalid = names.filter(function (name) {
        var bad = !isValid(name);
        showError(name, bad);
        return bad;
      });
      if (invalid.length) {
        statusKey = null;
        status.textContent = "";
        field(invalid[0]).focus();
        return;
      }
      statusKey = "form.ok";
      status.textContent = t(statusKey);
      window.location.href = buildMailto(field("name").value.trim(), field("email").value.trim(), field("message").value.trim());
    });

    names.forEach(function (name) {
      field(name).addEventListener("input", function () {
        if (shownErrors[name] && isValid(name)) showError(name, false);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLangSwitch();
    initNav();
    initForm();
    each("#year", function (y) { y.textContent = String(new Date().getFullYear()); });
    applyLang();
    document.documentElement.classList.add("ready");
  });
})();
