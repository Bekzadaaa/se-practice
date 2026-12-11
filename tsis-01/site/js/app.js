/*
 * app.js — language switching (FR-02, FR-03), navigation (FR-01, NFR-01) and the contact form (FR-07).
 * Texts come from window.I18N[lang], defined in i18n/kk.js, ru.js and en.js.
 */
(function () {
  "use strict";

  var SUPPORTED = ["kk", "ru", "en"];
  var DEFAULT_LANG = "en";
  var STORAGE_KEY = "lang";

  function readStoredLang() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function storeLang(lang) {
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage blocked: the URL still carries ?lang= */ }
  }

  function detectLang() {
    var fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (SUPPORTED.indexOf(fromUrl) !== -1) return fromUrl;
    var stored = readStoredLang();
    if (SUPPORTED.indexOf(stored) !== -1) return stored;
    return DEFAULT_LANG;
  }

  var currentLang = detectLang();

  function t(key) {
    var dict = (window.I18N && window.I18N[currentLang]) || {};
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    var fallback = (window.I18N && window.I18N[DEFAULT_LANG]) || {};
    return Object.prototype.hasOwnProperty.call(fallback, key) ? fallback[key] : key;
  }

  /* Adds ?lang= to every internal .html link so the language follows the visitor (FR-03). */
  function updateLinks() {
    var links = document.querySelectorAll("a[href]");
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var href = a.getAttribute("href");
      if (!href || /^(https?:|mailto:|#)/i.test(href)) continue;
      var path = href.split("?")[0].split("#")[0];
      if (!/\.html$/i.test(path) && path !== "/") continue;
      var hash = href.indexOf("#") !== -1 ? href.slice(href.indexOf("#")) : "";
      a.setAttribute("href", path + "?lang=" + currentLang + hash);
    }
  }

  function applyLang() {
    document.documentElement.lang = currentLang;

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].textContent = t(nodes[i].getAttribute("data-i18n"));
    }

    /* data-i18n-attr="aria-label:nav.label;placeholder:form.name" */
    var attrNodes = document.querySelectorAll("[data-i18n-attr]");
    for (var j = 0; j < attrNodes.length; j++) {
      var pairs = attrNodes[j].getAttribute("data-i18n-attr").split(";");
      for (var k = 0; k < pairs.length; k++) {
        var parts = pairs[k].split(":");
        if (parts.length === 2) attrNodes[j].setAttribute(parts[0].trim(), t(parts[1].trim()));
      }
    }

    var titleKey = document.body.getAttribute("data-title");
    if (titleKey) document.title = t(titleKey);
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t("meta.desc"));

    var buttons = document.querySelectorAll("[data-lang]");
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].setAttribute("aria-pressed", buttons[b].getAttribute("data-lang") === currentLang ? "true" : "false");
    }

    updateLinks();
    refreshFormErrors();
  }

  function setLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) return;
    currentLang = lang;
    storeLang(lang);
    var url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    applyLang();
  }

  function initLangSwitch() {
    var buttons = document.querySelectorAll("[data-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function (e) {
        setLang(e.currentTarget.getAttribute("data-lang"));
      });
    }
  }

  function initNav() {
    var page = document.body.getAttribute("data-page");
    var current = document.querySelector('.site-nav a[data-page="' + page + '"]');
    if (current) current.setAttribute("aria-current", "page");

    var toggle = document.querySelector(".menu-btn");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", open ? "false" : "true");
      nav.classList.toggle("is-open", !open);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* ---------- contact form (FR-07): validation in the current language, then mailto ---------- */

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var shownErrors = {};

  function validators() {
    return {
      name: function (v) { return v.trim().length >= 2; },
      email: function (v) { return EMAIL_RE.test(v.trim()); },
      message: function (v) { return v.trim().length >= 10; }
    };
  }

  function showError(field, show) {
    var input = document.getElementById("f-" + field);
    var box = document.getElementById("err-" + field);
    if (!input || !box) return;
    shownErrors[field] = show;
    box.textContent = show ? t("err." + field) : "";
    input.setAttribute("aria-invalid", show ? "true" : "false");
  }

  function refreshFormErrors() {
    for (var f in shownErrors) {
      if (shownErrors[f]) showError(f, true);
    }
  }

  function initForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;
    var status = document.getElementById("form-status");
    var checks = validators();

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstBad = null;
      for (var field in checks) {
        var input = document.getElementById("f-" + field);
        var ok = checks[field](input.value);
        showError(field, !ok);
        if (!ok && !firstBad) firstBad = input;
      }
      if (firstBad) {
        status.textContent = "";
        firstBad.focus();
        return;
      }
      var name = document.getElementById("f-name").value.trim();
      var email = document.getElementById("f-email").value.trim();
      var message = document.getElementById("f-message").value.trim();
      var subject = t("form.subject") + " — " + name;
      var body = message + "\n\n" + t("form.from") + ": " + name + " <" + email + ">";
      status.textContent = t("form.ok");
      window.location.href = "mailto:bek_sultan@kbtu.kz?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
    });

    var fields = ["name", "email", "message"];
    for (var i = 0; i < fields.length; i++) {
      (function (field) {
        var input = document.getElementById("f-" + field);
        input.addEventListener("input", function () {
          if (shownErrors[field] && checks[field](input.value)) showError(field, false);
        });
      })(fields[i]);
    }
  }

  function initYear() {
    var y = document.getElementById("year");
    if (y) y.textContent = String(new Date().getFullYear());
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLangSwitch();
    initNav();
    initForm();
    initYear();
    applyLang();
    document.documentElement.classList.add("ready");
  });
})();
