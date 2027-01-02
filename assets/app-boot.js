// Option B (8 Dec 2026, Lewis: search visitors landed on the plain match page, not the app's): a static match page loads
// the app on the same address. The page's own HTML stays for search engines and for anyone without JavaScript; here the
// app (index.html, usually cached) is fetched, its styles and markup replace the page's body, its scripts run, and it
// opens on this match (#sport/game/<id>). The address keeps its path while the match is shown; moving elsewhere in the
// app switches it to "/#…". Title, description, canonical and structured data stay the page's own. The page's preview,
// Q&A and links stay visible under the app's match page ("About this match"), so search engines still read them.
(function () {
  var me = document.currentScript, target = me && me.getAttribute("data-app");
  var home = me && me.getAttribute("data-home"), label = (me && me.getAttribute("data-label")) || "About this page";
  var noKeep = me && me.getAttribute("data-keep") === "0";          // hubs, ratings, teams …: the app's page, nothing of the plain one
  var reveal = function () { document.documentElement.className = document.documentElement.className.replace(" booting", ""); };
  if (!target || !window.fetch || !window.DOMParser) { reveal(); return; }
  var KEEP = /^(preview|our preview|questions and answers|how accurate|how these|why there's no|more )/i;
  fetch("/index.html", { credentials: "same-origin" }).then(function (r) {
    if (!r.ok) throw new Error(r.status);
    return r.text();
  }).then(function (html) {
    var doc = new DOMParser().parseFromString(html, "text/html");
    var main = document.querySelector("main"), keep = document.createElement("section");
    keep.className = "boot-keep wrap";
    var whole = document.createElement("div");      // the complete original page, for when the app no longer holds this match (just finished: 26 Dec 2026)
    whole.className = "boot-keep boot-whole";
    if (main && !noKeep) Array.prototype.forEach.call(main.children, function (n) {
      if (n.tagName !== "H1" && n.tagName !== "SCRIPT" && !n.classList.contains("cta") && !n.querySelector(".cta")) whole.appendChild(n.cloneNode(true));
    });
    var take = false, nodes = main ? Array.prototype.slice.call(main.children) : [];
    if (!noKeep) nodes.forEach(function (n) {
      if (n.tagName === "H2") take = KEEP.test(n.textContent.trim());
      if (take && !n.querySelector(".cta")) keep.appendChild(n);
    });
    var crumbs = document.querySelector(".crumbs"), foot = document.querySelector("footer nav");
    if (noKeep) {
      // 26 Dec 2026 (visitors never saw this writing: the app replaced it): the page's own written paragraphs stay, under the app's page; its lists,
      // tables and links don't (the app shows those in full). A heading is kept only with a paragraph under it.
      while (keep.firstChild) keep.removeChild(keep.firstChild);
      var heads = [];
      if (target.indexOf("#page/") !== 0) (main ? Array.prototype.slice.call(main.querySelectorAll("h2, h3, p")) : []).forEach(function (n) {
        if (n.closest("li, table, .cta")) return;
        if (n.tagName !== "P") { if (n.tagName === "H2") heads = []; else heads = heads.filter(function (x) { return x.tagName === "H2"; }); heads.push(n); return; }
        var tx = n.textContent.trim();
        if (tx.length < 60 || /(^| )(sub|muted|note)( |$)/.test(n.className) || n.querySelector(".cta") || /^More:/.test(tx)) return;
        heads.forEach(function (x) { keep.appendChild(x); }); heads = [];
        keep.appendChild(n);
      });
      if (keep.children.length) keep.insertAdjacentHTML("afterbegin", "<h2 class='boot-h'>" + label + "</h2>");
    }
    else {
      if (crumbs) keep.insertBefore(crumbs, keep.firstChild);
      if (foot) keep.appendChild(foot);
      if (keep.children.length) keep.insertAdjacentHTML("afterbegin", "<h2 class='boot-h'>" + label + "</h2>");
    }

    Array.prototype.forEach.call(document.querySelectorAll('link[href^="/assets/seo.css"]'), function (l) { l.remove(); });
    Array.prototype.forEach.call(doc.head.querySelectorAll("style, link[rel=stylesheet], link[rel=manifest]"), function (n) {
      document.head.appendChild(document.importNode(n, true));
    });
    var st = document.createElement("style");
    st.textContent = ".boot-keep{padding-top:8px;padding-bottom:40px;color:var(--text);line-height:1.6}.boot-prev{padding:4px 0 6px}.boot-prev h2{font-size:18px!important;margin:12px 0 4px!important}.boot-keep [hidden],.boot-dup{display:none}.boot-keep h2{font-family:'Saira',sans-serif;font-style:italic;font-size:22px;margin:22px 0 8px}"
      + ".boot-keep .boot-h{font-size:26px;border-top:1px solid rgba(255,255,255,.1);padding-top:18px}.boot-keep a{color:#c9a6ff}.boot-keep ul{padding-left:18px}"
      + ".boot-keep .crumbs{font-size:13px;color:var(--muted)}.boot-keep nav{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:20px;font-size:13px}"
      + ".boot-keep table{border-collapse:collapse;width:100%;font-size:14px}.boot-keep td,.boot-keep th{padding:5px 6px;border-bottom:1px solid rgba(255,255,255,.07);text-align:left}";
    document.head.appendChild(st);

    if (!location.hash) history.replaceState(history.state, "", location.pathname + location.search + target);
    var norm = function (h) { try { return decodeURIComponent(h); } catch (e) { return h; } };
    var gameHash = norm(location.hash);
    var body = document.createElement("body"), scripts = [];
    Array.prototype.forEach.call(doc.body.childNodes, function (n) {
      if (n.nodeName === "SCRIPT" && (!n.type || n.type === "text/javascript" || n.type === "module")) scripts.push(n);
      else body.appendChild(document.importNode(n, true));
    });
    var slot = body.querySelector("#about-page");                 // under the app's page, above its footer
    if (slot) { keep.classList.remove("wrap"); slot.appendChild(keep); } else body.appendChild(keep);
    // the written preview moves up beside the pick (it used to start below every table)
    var prev = document.createElement("section"), ph = null;
    prev.className = "boot-keep boot-prev";
    if (!noKeep) Array.prototype.slice.call(keep.children).some(function (n) {
      if (n.tagName === "H2" && !n.classList.contains("boot-h")) { if (ph) return true; if (/^(our )?preview/i.test(n.textContent.trim())) { ph = n; prev.appendChild(n); } return false; }
      if (ph && n.tagName === "P" && !/^Why:/.test(n.textContent.trim())) prev.appendChild(n);      // the reasons are already in the box above it
      return false;
    });
    var pageH1 = main && main.querySelector("h1") ? main.querySelector("h1").textContent.trim() : "", appH1 = "";
    var squash = function (s) { return s.replace(/\s+/g, " ").trim().toLowerCase(); };
    document.body.replaceWith(body);
    reveal();
    window.scrollTo(0, 0);
    var appTitle = doc.title, pageTitle = document.title;
    var pagePath = location.pathname + location.search;
    var sync = function () {                                     // on the match: the page's address, title and extras
      var on = norm(location.hash) === gameHash || (home && norm(location.hash) === home);
      keep.hidden = !on;
      var h = document.querySelector("h1.sr");
      if (h && pageH1) { appH1 = appH1 || h.textContent; h.textContent = on ? pageH1 : appH1; }
      document.title = on ? pageTitle : appTitle;
    };
    ["replaceState", "pushState"].forEach(function (k) {         // the app moves between views with these ("#…" urls)
      var orig = history[k].bind(history);
      history[k] = function (st, t, url) {
        if (typeof url === "string" && url.charAt(0) === "#") url = (norm(url) === gameHash || (home && norm(url) === home) ? pagePath : "/") + url;
        orig(st, t, url);
        sync();
      };
    });
    window.addEventListener("hashchange", function () {
      if (norm(location.hash) !== gameHash && !(home && norm(location.hash) === home) && location.pathname !== "/") history.replaceState(history.state, "", location.hash);
      sync();
    });
    window.addEventListener("popstate", sync);
    // called by the app after every draw: puts the preview back beside the pick, and hides any kept paragraph the app already shows
    window.FC_AFTER = function (out) {
      if (keep.hidden) return 0;
      var words = function (el) { return Array.prototype.reduce.call(el.querySelectorAll("p"), function (a, p) { return a + (p.hidden ? 0 : p.textContent.trim().length); }, 0); };
      var gone = !noKeep && whole.children.length && norm(location.hash) === gameHash && out.querySelector(":scope > .empty");
      keep.classList.toggle("boot-dup", !!gone);
      if (gone) { gone.insertAdjacentElement("afterend", whole); return words(whole); }
      if (prev.children.length > 1 && norm(location.hash) === gameHash) {
        var at = out.querySelector(".whybox") || out.querySelector(".gp .vs");
        if (at) at.insertAdjacentElement("afterend", prev);
      }
      if (noKeep) {
        var shown = squash(out.textContent), any = false, hs = [];
        Array.prototype.forEach.call(keep.children, function (n) {
          if (n.classList.contains("boot-h")) return;
          if (n.tagName !== "P") { if (n.tagName === "H2") hs = []; hs.push(n); n.hidden = true; return; }
          n.hidden = shown.indexOf(squash(n.textContent).slice(0, 60)) >= 0;
          if (!n.hidden) { any = true; hs.forEach(function (x) { x.hidden = false; }); hs = []; }
        });
        var bh = keep.querySelector(".boot-h"); if (bh) bh.hidden = !any;
        if (!any) return 0;
      }
      return words(keep) + (prev.isConnected ? words(prev) : 0);
    };
    if (norm(location.hash) !== gameHash && !(home && norm(location.hash) === home) && location.pathname !== "/") history.replaceState(history.state, "", location.hash);
    sync();
    window.FC_BOOTED = true;                               // the app's first view count is this page's own
    (function run(i) {                                           // the app's scripts, in order (inserted ones don't run)
      if (i >= scripts.length) return;
      var s = document.createElement("script"), o = scripts[i];
      Array.prototype.forEach.call(o.attributes, function (a) { s.setAttribute(a.name, a.value); });
      if (o.src) { s.onload = s.onerror = function () { run(i + 1); }; document.body.appendChild(s); }
      else { s.textContent = o.textContent; document.body.appendChild(s); run(i + 1); }
    })(0);
  }).catch(function () { reveal(); /* the app couldn't load: the static page stays as it is */ });
})();
