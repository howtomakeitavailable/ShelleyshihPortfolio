// app.js — 組裝渲染（便當盒的裝盒手）
// 只讀 RESUME_DATA、產生帶 class 的 DOM；不含履歷文案、不寫行內樣式、不用 innerHTML。

(function () {
  "use strict";

  /* ================= 共用工具 ================= */

  const SAFE_PROTOCOLS = ["https:", "mailto:"];

  /** 只接受 https:、mailto: 與站內相對路徑；其他一律回傳 null */
  function safeUrl(url) {
    if (typeof url !== "string" || url.trim() === "") return null;
    const trimmed = url.trim();
    if (trimmed.startsWith("#") || trimmed.startsWith("./") || /^[\w-]+(\/[\w.-]+)*\.\w+([?#][\w=&.%-]*)?$/.test(trimmed)) {
      return trimmed;
    }
    try {
      const parsed = new URL(trimmed);
      return SAFE_PROTOCOLS.includes(parsed.protocol) ? parsed.href : null;
    } catch (_) {
      return null;
    }
  }

  /** 建立元素：attrs 一律走 setAttribute；children 字串一律走 textContent */
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        const value = attrs[key];
        if (value === null || value === undefined || value === false) return;
        if (key === "className") node.className = value;
        else node.setAttribute(key, value === true ? "" : String(value));
      });
    }
    appendChildren(node, children);
    return node;
  }

  function appendChildren(node, children) {
    if (children === null || children === undefined) return;
    (Array.isArray(children) ? children : [children]).forEach(function (child) {
      if (child === null || child === undefined || child === false) return;
      node.appendChild(child instanceof Node ? child : document.createTextNode(String(child)));
    });
  }

  /** 統一的連結工廠：外部連結強制 target=_blank + rel="noopener noreferrer" */
  function createLink(url, text, className) {
    const href = safeUrl(url);
    if (!href) return null;
    const isExternal = href.startsWith("https:");
    return el("a", {
      className: className || null,
      href: href,
      target: isExternal ? "_blank" : null,
      rel: isExternal ? "noopener noreferrer" : null
    }, text);
  }

  function formatPeriod(period, presentLabel) {
    if (!period) return "";
    const fmt = function (v) { return v === "present" ? presentLabel : String(v).replace("-", "."); };
    return fmt(period.start) + " – " + fmt(period.end);
  }

  function evidenceClass(evidence) {
    if (evidence === "估算") return "tag tag--estimate";
    if (evidence === "概念階段") return "tag tag--concept";
    return "tag";
  }

  function sectionHead(id, index, title) {
    return el("div", { className: "section__head" }, [
      el("span", { className: "section__index", "aria-hidden": "true" }, index),
      el("h2", { className: "section__title", id: id + "-title" }, title)
    ]);
  }

  /** 文字區塊：陣列顯示成列點，字串顯示成段落（resume-data.js 可任選其一） */
  function hasText(value) {
    return Array.isArray(value) ? value.length > 0 : Boolean(value);
  }
  function textBlock(value, className) {
    if (Array.isArray(value)) {
      return el("ul", { className: "bullets" + (className ? " " + className : "") }, value.map(function (t) { return el("li", null, t); }));
    }
    return el("p", { className: className || null }, value);
  }

  function mount(selector, nodes) {
    const target = document.querySelector(selector);
    if (!target) return null;
    target.replaceChildren();
    appendChildren(target, nodes);
    return target;
  }

  /** 每個區塊各自 try/catch：一塊壞掉只隱藏那一塊，不拖垮整頁 */
  function safeRender(name, selector, fn) {
    try {
      fn();
    } catch (err) {
      console.warn("[render] " + name + " 渲染失敗，已隱藏該區塊。", err);
      const target = document.querySelector(selector);
      if (target) target.classList.add("is-hidden");
    }
  }

  /* ================= 主題切換 ================= */

  const theme = {
    storageKey: "portfolio-theme",
    current: "light",
    init: function (ui) {
      let saved = null;
      try { saved = localStorage.getItem(this.storageKey); } catch (_) { /* 隱私模式 */ }
      const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      this.apply(saved === "dark" || saved === "light" ? saved : (prefersDark ? "dark" : "light"), ui);
    },
    apply: function (mode, ui) {
      this.current = mode;
      document.documentElement.setAttribute("data-theme", mode);
      const btn = document.querySelector('[data-slot="theme-toggle"]');
      if (btn) {
        btn.setAttribute("aria-pressed", mode === "dark" ? "true" : "false");
        btn.setAttribute("aria-label", ui.themeToggle);
        btn.textContent = mode === "dark" ? ui.themeLight : ui.themeDark;
      }
    },
    toggle: function (ui) {
      const next = this.current === "dark" ? "light" : "dark";
      try { localStorage.setItem(this.storageKey, next); } catch (_) { /* 隱私模式 */ }
      this.apply(next, ui);
    }
  };

  /**
   * 全站偏好設定（視覺風格、版面結構）：切換 <html> 上的一個 data 屬性，選擇存在 localStorage。
   * 可用選項一律來自 RESUME_DATA.ui，不在這裡寫死。
   */
  function createPreference(attr, storageKey) {
    return {
      current: null,
      buttons: [],
      options: [],
      isValid: function (id) {
        return this.options.some(function (o) { return o.id === id; });
      },
      init: function (options) {
        this.options = options;
        let saved = null;
        try { saved = localStorage.getItem(storageKey); } catch (_) { /* 隱私模式 */ }
        this.apply(this.isValid(saved) ? saved : options[0].id);
      },
      apply: function (id) {
        this.current = id;
        document.documentElement.setAttribute(attr, id);
        this.buttons.forEach(function (b) {
          b.setAttribute("aria-pressed", b.getAttribute("data-option-id") === id ? "true" : "false");
        });
      },
      choose: function (id) {
        if (!this.isValid(id)) return;
        try { localStorage.setItem(storageKey, id); } catch (_) { /* 隱私模式 */ }
        this.apply(id);
      }
    };
  }

  const visualStyle = createPreference("data-style", "portfolio-style");
  const pageLayout = createPreference("data-page-layout", "portfolio-page-layout");

  /* ================= 各區塊渲染 ================= */

  /** 單色線條 SVG 圖示（只用固定路徑，不接受資料輸入） */
  const ICON_PATHS = {
    grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
    close: "M6 6l12 12M18 6L6 18"
  };
  function svgIcon(name) {
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "icon icon--" + name);
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    const path = document.createElementNS(NS, "path");
    path.setAttribute("d", ICON_PATHS[name]);
    svg.appendChild(path);
    return svg;
  }

  /** 抽屜裡的一組選項：標題 + 雙欄按鈕網格；視覺風格與版面結構共用 */
  function switcherGroup(label, hint, options, pref) {
    pref.buttons = options.map(function (o, i) {
      return el("button", {
        className: "chip studio__option",
        type: "button",
        "data-option-id": o.id,
        "aria-pressed": "false"
      }, [el("span", { className: "studio__num", "aria-hidden": "true" }, String(i + 1) + "."), o.label]);
    });
    const list = el("ul", { className: "studio__grid" }, pref.buttons.map(function (b) { return el("li", null, b); }));
    list.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-option-id]");
      if (btn) pref.choose(btn.getAttribute("data-option-id"));
    });
    pref.apply(pref.current);
    return el("section", { className: "studio__group", role: "group", "aria-label": hint }, [
      el("h3", { className: "studio__label" }, [label, el("span", { className: "studio__hint" }, hint)]),
      list
    ]);
  }

  /** 右下角懸浮鈕 + 右側抽屜（原生 <dialog>：Esc 關閉、焦點鎖定由瀏覽器處理） */
  function renderStudio(data) {
    const ui = data.ui;
    const fab = document.querySelector('[data-slot="studio-toggle"]');
    const drawer = document.getElementById("studio");
    if (!fab || !drawer || typeof drawer.showModal !== "function") return;

    const close = el("button", { className: "studio__close", type: "button", "aria-label": ui.studioClose }, svgIcon("close"));
    const groups = [
      [ui.styleSwitcherLabel, ui.styleSwitcherHint, ui.styles, visualStyle],
      [ui.layoutSwitcherLabel, ui.layoutSwitcherHint, ui.layouts, pageLayout]
    ].filter(function (g) { return g[2] && g[2].length; });

    const head = el("div", { className: "studio__head" }, [el("h2", { className: "studio__title", id: "studio-title" }, ui.studioTitle), close]);
    mount("#studio", el("div", { className: "studio__panel" }, [head].concat(groups.map(function (g) {
      return switcherGroup(g[0], g[1], g[2], g[3]);
    }))));
    mount('[data-slot="studio-toggle"]', [svgIcon("grid"), el("span", null, ui.studioOpen)]);

    fab.addEventListener("click", function () {
      drawer.showModal();
      fab.setAttribute("aria-expanded", "true");
    });
    function markClosed() { fab.setAttribute("aria-expanded", "false"); }
    function closeDrawer() { drawer.close(); markClosed(); }
    close.addEventListener("click", closeDrawer);
    // 點到遮罩（dialog 本身、抽屜面板以外）就關閉
    drawer.addEventListener("click", function (e) { if (e.target === drawer) closeDrawer(); });
    drawer.addEventListener("cancel", markClosed);   // Esc
    drawer.addEventListener("close", markClosed);
  }
  function renderMeta(data) {
    document.documentElement.setAttribute("lang", data.meta.lang);
    document.title = data.meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", data.meta.description);
  }

  function renderHeader(data) {
    const brand = document.querySelector('[data-slot="brand"]');
    if (brand) brand.textContent = data.profile.name;

    const skip = document.querySelector('[data-ui="skipToContent"]');
    if (skip) skip.textContent = data.ui.skipToContent;

    const navItems = ["projects", "experience", "skills", "education", "faq", "contact"];
    const list = el("ul", { className: "site-nav__list" }, navItems.map(function (key) {
      return el("li", null, el("a", { className: "site-nav__link", href: "#" + key }, data.sections[key]));
    }));
    const nav = mount('[data-slot="nav"]', list);
    if (nav) nav.setAttribute("aria-label", data.ui.navLabel);

    const btn = document.querySelector('[data-slot="theme-toggle"]');
    if (btn) btn.addEventListener("click", function () { theme.toggle(data.ui); });
  }

  // OPEN TO WORK：value 可為字串或陣列（陣列每個元素一行）；沒有資料就不顯示
  function renderLookingFor(items, title) {
    if (!Array.isArray(items) || !items.length) return null;
    return el("div", { className: "hero__card hero__looking" }, [
      el("h2", { className: "hero__card-title" }, title),
      el("dl", { className: "hero__looking-list" }, items.map(function (item) {
        const lines = [].concat(item.value).map(function (v) {
          return el("span", { className: "hero__looking-line" }, v);
        });
        return el("div", { className: "hero__looking-row" }, [el("dt", null, item.label), el("dd", null, lines)]);
      }))
    ]);
  }

  /** 複製文字：可用剪貼簿 API 時直接複製；否則選取文字讓使用者按 Ctrl+C */
  function copyText(text, fallbackNode, onDone) {
    const selectNode = function () {
      const range = document.createRange();
      range.selectNodeContents(fallbackNode);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      let copied = false;
      try { copied = document.execCommand("copy"); } catch (_) { copied = false; }
      onDone(copied);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { onDone(true); }, selectNode);
    } else {
      selectNode();
    }
  }

  // CONTACT 小卡：取 profile.links 中第一個 mailto: 連結
  function renderContactCard(links, ui) {
    const mail = (links || []).find(function (l) { return /^mailto:/i.test(l.url); });
    const send = mail ? createLink(mail.url, ui.sendEmail, "btn btn--primary") : null;
    if (!send) return null;
    const address = mail.display || mail.url.replace(/^mailto:/i, "");
    const addressNode = el("p", { className: "hero__contact-address" }, address);
    const status = el("span", { className: "hero__contact-status", "aria-live": "polite" });
    const copyBtn = el("button", { className: "btn", type: "button" }, ui.copyEmail);
    let timer = null;
    copyBtn.addEventListener("click", function () {
      copyText(address, addressNode, function (ok) {
        status.textContent = ok ? ui.copyDone : ui.copyManual;
        clearTimeout(timer);
        timer = setTimeout(function () { status.textContent = ""; }, 2500);
      });
    });
    return el("div", { className: "hero__card hero__contact" }, [
      el("h2", { className: "hero__card-title" }, ui.contactCardTitle),
      el("p", { className: "hero__contact-label" }, ui.contactEmailLabel),
      addressNode,
      el("div", { className: "hero__contact-actions" }, [send, copyBtn, status])
    ]);
  }

  function renderHero(data) {
    const p = data.profile;
    const langTags = p.languagesShort ? [p.languagesShort] : data.languages;
    mount("#top", [
      el("div", { className: "hero__meta" }, [p.location].concat(langTags).map(function (text) {
        return el("span", { className: "tag" }, text);
      })),
      el("h1", { className: "hero__title", id: "hero-title" }, [
        p.altName ? el("span", { className: "hero__title-alt" }, p.altName) : null,
        p.altName ? " " : null,
        p.name
      ]),
      el("p", { className: "hero__role" }, p.role),
      textBlock(p.summary, "hero__summary"),
      renderContactCard(p.links, data.ui),
      renderLookingFor(p.lookingFor, data.sections.lookingFor),
      // 名片式版面才顯示的技能標籤（顯示與否由 style.css 依 data-page-layout 決定）
      data.skills && data.skills.length ? el("div", { className: "hero__skills" }, [
        el("p", { className: "hero__skills-label" }, data.ui.heroSkillsLabel),
        el("ul", { className: "tag-list" }, data.skills.map(function (s) {
          return el("li", null, el("span", { className: "tag" }, s.name));
        }))
      ]) : null
    ]);
  }
  function renderHighlights(data) {
    mount("#highlights", [
      sectionHead("highlights", "01", data.sections.highlights),
      el("ul", { className: "highlight-grid" }, data.highlights.map(function (h) {
        return el("li", { className: "highlight" }, [
          el("p", { className: "highlight__value" }, [
            h.value,
            h.unit ? el("span", { className: "highlight__unit" }, h.unit) : null
          ]),
          el("p", { className: "highlight__label" }, h.label),
          el("p", { className: "highlight__context" }, h.context)
        ]);
      }))
    ]);
  }

  function renderProjects(data) {
    const ui = data.ui;
    const allTags = [];
    data.projects.forEach(function (proj) {
      proj.tags.forEach(function (t) { if (!allTags.includes(t)) allTags.push(t); });
    });

    const grid = el("ul", { className: "project-grid" });
    const empty = el("p", { className: "empty-state is-hidden", role: "status" }, ui.emptyFilter);

    const chips = [ui.filterAll].concat(allTags).map(function (tag, i) {
      return el("button", {
        className: "chip",
        type: "button",
        "aria-pressed": i === 0 ? "true" : "false",
        "data-filter": i === 0 ? "*" : tag
      }, tag);
    });
    const filterBar = el("div", { className: "filter-bar", role: "group", "aria-label": ui.filterLabel }, chips);

    function draw(filter) {
      const list = data.projects.filter(function (proj) {
        return filter === "*" || proj.tags.includes(filter);
      });
      grid.replaceChildren();
      list.forEach(function (proj) { grid.appendChild(projectCard(proj, ui)); });
      empty.classList.toggle("is-hidden", list.length > 0);
    }

    filterBar.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      chips.forEach(function (c) { c.setAttribute("aria-pressed", c === btn ? "true" : "false"); });
      draw(btn.getAttribute("data-filter"));
    });

    grid.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-case]");
      if (!btn) return;
      const proj = data.projects.find(function (p) { return p.id === btn.getAttribute("data-case"); });
      if (proj) openCase(proj, ui, btn);
    });

    mount("#projects", [
      sectionHead("projects", "02", data.sections.projects),
      el("p", { className: "evidence-note" }, ui.evidenceNote),
      filterBar,
      grid,
      empty
    ]);
    draw("*");
  }

  function projectCard(proj, ui) {
    const lead = proj.result && proj.result[0];
    return el("li", { className: "project-card" + (proj.featured ? " project-card--featured" : "") }, [
      el("div", { className: "project-card__top" }, [
        el("span", { className: "project-card__code" }, proj.code + " · " + proj.period),
        proj.featured ? el("span", { className: "tag tag--accent" }, ui.featured) : null
      ]),
      el("h3", { className: "project-card__title" }, proj.title),
      el("p", { className: "project-card__role" }, proj.role),
      el("p", { className: "project-card__summary" }, proj.summary),
      // Bento 版面用的 Problem / Action / Result 摘要（其他版面由 style.css 隱藏）
      el("dl", { className: "project-card__par" }, [
        el("dt", null, ui.parProblem), el("dd", null, [].concat(proj.problem).join("；")),
        el("dt", null, ui.parAction), el("dd", null, proj.action[0] || ""),
        lead ? el("dt", null, ui.parResult) : null,
        lead ? el("dd", null, lead.value + " " + lead.metric + "：" + lead.note) : null
      ]),
      el("ul", { className: "tag-list", "aria-label": ui.tagsLabel }, proj.tags.map(function (t) {
        return el("li", null, el("span", { className: "tag" }, t));
      }).concat([
        proj.demo && safeUrl(proj.demo.src) ? el("li", null, el("span", { className: "tag tag--accent" }, ui.hasDemo)) : null,
        proj.userFlow ? el("li", null, el("span", { className: "tag tag--accent" }, ui.hasFlow)) : null
      ])),
      lead ? el("div", { className: "project-card__metric" }, [
        el("span", { className: "project-card__metric-value" }, lead.value),
        el("span", { className: "project-card__metric-label" }, lead.metric),
        el("span", { className: evidenceClass(lead.evidence) }, lead.evidence)
      ]) : null,
      el("button", {
        className: "btn project-card__cta",
        type: "button",
        "data-case": proj.id,
        "aria-haspopup": "dialog"
      }, ui.readCase + " →")
    ]);
  }

  /* ================= 案例對話框 ================= */

  function caseBlock(label, body, wide) {
    return el("section", { className: "case__block" + (wide ? " case__block--wide" : "") }, [
      el("h3", { className: "case__label" }, label),
      el("div", { className: "case__body" }, body)
    ]);
  }

  const FLOW_KINDS = ["action", "system", "rule", "gap"];

  function flowKindLabel(kind, ui) {
    return {
      action: ui.flowAction,
      system: ui.flowSystem,
      rule: ui.flowRule,
      gap: ui.flowGap
    }[kind];
  }

  /** User Flow：階段 × 步驟。只有一個階段時改成橫向線性流程 */
  function renderFlow(flow, ui) {
    if (!flow || !Array.isArray(flow.stages) || flow.stages.length === 0) return null;
    const used = [];
    const stages = flow.stages.map(function (stage) {
      return el("section", { className: "flow__stage" }, [
        el("h4", { className: "flow__stage-title" }, stage.title),
        el("ol", { className: "flow__steps" }, stage.steps.map(function (step) {
          const kind = FLOW_KINDS.includes(step.kind) ? step.kind : "action";
          if (!used.includes(kind)) used.push(kind);
          return el("li", { className: "flow__step flow__step--" + kind }, [
            el("span", { className: "sr-only" }, flowKindLabel(kind, ui) + "："),
            step.text
          ]);
        }))
      ]);
    });
    const legend = FLOW_KINDS.filter(function (k) { return used.includes(k); }).map(function (k) {
      return el("span", { className: "flow__key flow__key--" + k, "aria-hidden": "true" }, flowKindLabel(k, ui));
    });
    return el("figure", { className: "flow-figure" }, [
      el("div", { className: "flow" + (flow.stages.length === 1 ? " flow--linear" : "") }, stages),
      el("figcaption", { className: "flow__legend" }, [
        flow.caption ? el("span", { className: "flow__caption" }, flow.caption) : null,
        legend
      ].flat())
    ]);
  }

  /** Demo 嵌入：有安全網址就用 sandbox iframe；沒有就顯示準備中 */
  // Demo 以固定的虛擬視窗尺寸（由 style.css 定義）渲染，再等比縮放塞進固定比例的框，
  // 讓網站不論在多寬的螢幕上，都像在真的電腦或手機上瀏覽。
  // 唯一寫入的樣式是 --demo-scale 這個比例值（見 AGENTS.md 變更紀錄）。
  function fitDemoScale(viewport, frame) {
    function update() {
      const virtualWidth = frame.offsetWidth;
      if (virtualWidth > 0) viewport.style.setProperty("--demo-scale", String(viewport.clientWidth / virtualWidth));
    }
    if (typeof ResizeObserver === "function") new ResizeObserver(update).observe(viewport);
    requestAnimationFrame(update);
  }

  function renderDemo(demo, ui, fallbackTitle) {
    if (!demo) return null;
    const device = demo.device === "mobile" ? "mobile" : "desktop";
    const src = safeUrl(demo.src);
    if (!src) {
      return el("div", { className: "demo demo--" + device }, [
        el("div", { className: "demo__viewport demo__viewport--placeholder", "data-device": device },
          el("p", { className: "demo__pending" }, ui.demoPending)),
        demo.note ? el("div", { className: "demo__meta" }, el("p", { className: "demo__note" }, demo.note)) : null
      ]);
    }
    // 以 file:// 直接開啟時，sandbox iframe 的來源是 null，瀏覽器不准它讀取其他本機檔案，
    // 站內 Demo 會是一片空白；改顯示說明，避免看起來像壞掉
    if (location.protocol === "file:" && !src.startsWith("https:")) {
      return el("div", { className: "demo demo--" + device }, [
        el("div", { className: "demo__viewport demo__viewport--placeholder", "data-device": device },
          el("p", { className: "demo__pending" }, ui.demoNeedsServer)),
        // 不提供「在新分頁開啟」：用網址路徑切換畫面的 Demo（如 Boom）在 file:// 下連單獨開啟都無法運作
        demo.note ? el("div", { className: "demo__meta" }, el("p", { className: "demo__note" }, demo.note)) : null
      ]);
    }
    const frame = el("iframe", {
        className: "demo__frame",
        src: src,
        title: demo.title || fallbackTitle,
        loading: "lazy",
        referrerpolicy: "no-referrer",
        // 站內 Demo 與作品集同源：不給 allow-same-origin，避免 Demo 碰到作品集頁面
        // 外部 https Demo 本來就跨源：給 allow-same-origin 讓它能用自己的儲存空間
        sandbox: "allow-scripts allow-forms allow-popups allow-downloads allow-modals" +
          (src.startsWith("https:") ? " allow-same-origin" : "")
      });
    const viewport = el("div", { className: "demo__viewport", "data-device": device }, frame);
    fitDemoScale(viewport, frame);
    return el("div", { className: "demo demo--" + device }, [
      viewport,
      el("div", { className: "demo__meta" }, [
        demo.note ? el("p", { className: "demo__note" }, demo.note) : null,
        createLink(src, ui.openDemo + " ↗", "btn")
      ])
    ]);
  }

  function openCase(proj, ui, trigger) {
    const dialog = document.getElementById("case-dialog");
    if (!dialog || typeof dialog.showModal !== "function") return;

    const closeBtn = el("button", { className: "btn case__close", type: "button" }, ui.closeDialog + " ×");
    closeBtn.addEventListener("click", function () { dialog.close(); });

    const resultTable = el("table", { className: "result-table" }, el("tbody", null, proj.result.map(function (r) {
      return el("tr", null, [
        el("th", { scope: "row" }, r.metric),
        el("td", { className: "result-table__value" }, r.value),
        el("td", { className: "result-table__note" }, r.note),
        el("td", null, el("span", { className: evidenceClass(r.evidence) }, r.evidence))
      ]);
    })));

    const blocks = [
      el("header", { className: "case__head" }, [
        el("p", { className: "case__meta" }, proj.code + " · " + proj.period),
        el("h2", { className: "case__title", id: "case-dialog-title" }, proj.title),
        el("p", { className: "case__meta" }, proj.role),
        proj.tools.length ? el("ul", { className: "tag-list" }, proj.tools.map(function (t) {
          return el("li", null, el("span", { className: "tag" }, t));
        })) : null
      ]),
      proj.demo ? caseBlock(ui.demo, renderDemo(proj.demo, ui, proj.title), true) : null,
      caseBlock(ui.problem, textBlock(proj.problem)),
      caseBlock(ui.action, el("ol", { className: "bullets" }, proj.action.map(function (a) { return el("li", null, a); }))),
      proj.userFlow ? caseBlock(ui.userFlow, renderFlow(proj.userFlow, ui), true) : null,
      caseBlock(ui.result, resultTable),
      proj.limits && proj.limits.length
        ? caseBlock(ui.limits, textBlock(proj.limits))
        : null,
      hasText(proj.reflection) ? caseBlock(ui.reflection, textBlock(proj.reflection)) : null,
      proj.links && proj.links.length
        ? caseBlock(ui.links,el("ul", { className: "tag-list" }, proj.links.map(function (l) {
            const a = createLink(l.url, l.label, "btn");
            return a ? el("li", null, a) : null;
          })))
        : null
    ];

    dialog.replaceChildren(closeBtn, el("article", { className: "case" }, blocks));
    dialog.addEventListener("close", function onClose() {
      dialog.removeEventListener("close", onClose);
      if (trigger) trigger.focus();
    });
    dialog.showModal();
    dialog.scrollTop = 0;
    closeBtn.focus();
  }

  function bindDialogBackdrop() {
    const dialog = document.getElementById("case-dialog");
    if (!dialog) return;
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) dialog.close();
    });
  }

  /* ================= 經歷、能力、學歷、FAQ、聯絡 ================= */

  function timelineItem(period, title, org, summary, list) {
    return el("li", { className: "timeline__item" }, [
      el("p", { className: "timeline__period" }, period),
      el("div", { className: "timeline__content" }, [
        el("h3", { className: "timeline__title" }, title),
        el("p", { className: "timeline__org" }, org),
        hasText(summary) ? textBlock(summary) : null,
        list && list.length ? el("ul", { className: "timeline__list" }, list.map(function (t) { return el("li", null, t); })) : null
      ])
    ]);
  }

  function renderExperience(data) {
    mount("#experience", [
      sectionHead("experience", "03", data.sections.experience),
      el("ol", { className: "timeline" }, data.experience.map(function (x) {
        return timelineItem(
          formatPeriod(x.period, data.ui.present),
          x.title,
          x.company + (x.location ? " · " + x.location : ""),
          x.summary,
          x.achievements
        );
      }))
    ]);
  }

  function renderSkills(data) {
    mount("#skills", [
      sectionHead("skills", "04", data.sections.skills),
      el("table", { className: "skill-table" }, [
        el("thead", null, el("tr", null, [
          el("th", { scope: "col" }, data.ui.skillColName),
          el("th", { scope: "col" }, data.ui.skillColApplied),
          el("th", { scope: "col" }, data.ui.skillColSolved)
        ])),
        el("tbody", null, data.skills.map(function (s) {
          return el("tr", null, [
            el("th", { scope: "row" }, s.name),
            el("td", { className: "skill-table__applied" }, s.appliedIn),
            el("td", { className: "skill-table__solved" }, s.solved)
          ]);
        }))
      ])
    ]);
  }

  function renderEducation(data) {
    const present = data.ui.present;
    mount("#education", [
      sectionHead("education", "05", data.sections.education),
      el("ol", { className: "timeline" }, data.education.map(function (e) {
        return timelineItem(formatPeriod(e.period, present), e.degree, e.school, null, e.notes);
      })),
      el("ol", { className: "timeline" }, data.activities.map(function (a) {
        return timelineItem(formatPeriod(a.period, present), a.title, a.org, null, a.achievements);
      }))
    ]);
  }

  function renderFaq(data) {
    mount("#faq", [
      sectionHead("faq", "06", data.sections.faq),
      el("div", { className: "faq-list" }, data.faq.map(function (f) {
        return el("details", { className: "faq-item" }, [
          el("summary", { className: "faq-item__q" }, f.q),
          textBlock(f.a, "faq-item__a")
        ]);
      }))
    ]);
  }

  function renderFooter(data) {
    mount("#contact", el("div", { className: "site-footer__inner" }, [
      el("h2", { className: "site-footer__title", id: "contact-title" }, data.sections.contact),
      el("ul", { className: "site-footer__links" }, data.profile.links.map(function (link) {
        const a = createLink(link.url, link.display || link.label, "btn");
        return a ? el("li", null, a) : null;
      })),
      el("p", { className: "site-footer__note" }, data.ui.footer)
    ]));
  }

  /* ================= 啟動 ================= */

  function boot() {
    if (typeof RESUME_DATA === "undefined") {
      console.error("[boot] 找不到 RESUME_DATA，請確認 resume-data.js 已載入。");
      return;
    }
    const data = RESUME_DATA;
    theme.init(data.ui);

    safeRender("meta", "head", function () { renderMeta(data); });
    // 先套用偏好設定，就算抽屜渲染失敗，網站仍維持使用者上次的風格與版面
    safeRender("preferences", ".studio-fab", function () {
      if (data.ui.styles && data.ui.styles.length) visualStyle.init(data.ui.styles);
      if (data.ui.layouts && data.ui.layouts.length) pageLayout.init(data.ui.layouts);
    });
    safeRender("studio", ".studio-fab", function () { renderStudio(data); });
    safeRender("header", ".site-header", function () { renderHeader(data); });
    safeRender("hero", "#top", function () { renderHero(data); });
    safeRender("highlights", "#highlights", function () { renderHighlights(data); });
    safeRender("projects", "#projects", function () { renderProjects(data); });
    safeRender("experience", "#experience", function () { renderExperience(data); });
    safeRender("skills", "#skills", function () { renderSkills(data); });
    safeRender("education", "#education", function () { renderEducation(data); });
    safeRender("faq", "#faq", function () { renderFaq(data); });
    safeRender("footer", "#contact", function () { renderFooter(data); });
    bindDialogBackdrop();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
