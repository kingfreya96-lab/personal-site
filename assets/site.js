// ============================================================
// 站点交互层 —— 全站共用
// 依赖 assets/works.js 挂载的 PROFILE / WORKS / SERVICES /
// SCENARIOS / METHOD / WRITING
// 纯原生 JS，无依赖，file:// 直接可跑。
// ============================================================
(function () {
  "use strict";

  const P = window.PROFILE || {};
  const W = window.WORKS || [];
  const SV = window.SERVICES || [];
  const SC = window.SCENARIOS || [];
  const MT = window.METHOD || [];
  const WR = window.WRITING || [];

  const esc = (s) =>
    String(s == null ? "" : s).replace(
      /[&<>"]/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])
    );
  const byId = (id) => W.find((w) => w.id === id);

  // 中文长句按句号分段，段内不再随意断词，段间强制换行
  function sentences(text) {
    const parts = String(text == null ? "" : text)
      .split(/(?<=[。！？])/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (!parts.length) return "";
    return parts.map((p) => "<span class=\"nb-sent\">" + esc(p) + "</span>").join("");
  }

  // ---------- 共享渲染片段 ----------

  function metricRow(w, n) {
    return (
      '<div class="mini-metrics">' +
      w.metrics
        .slice(0, n || 3)
        .map((m) => '<div><b>' + esc(m.value) + "</b> " + esc(m.label) + "</div>")
        .join("") +
      "</div>"
    );
  }

  function workCard(w, opts) {
    opts = opts || {};
    const own = w.tagType === "own";
    return (
      '<a class="card' + (own ? " own" : "") + '" href="work.html?id=' + esc(w.id) + '">' +
      (w.cover
        ? '<div class="card-cover"><img src="' + esc(w.cover) + '" alt="' + esc(w.coverAlt || w.title) +
          '" decoding="sync"></div>'
        : "") +
      '<div class="card-top"><span class="pill' + (own ? " own" : "") + '">' + esc(w.tag) + "</span>" +
      '<span class="period">' + esc(w.period) + "</span></div>" +
      "<h3>" + esc(w.title) + "</h3>" +
      '<div class="sub">' + esc(w.subtitle) + "</div>" +
      '<p class="desc">' + esc(w.summary) + "</p>" +
      metricRow(w, opts.metrics || 3) +
      '<div class="card-foot"><span>查看详情 →</span>' +
      '<span class="conf">' + esc(w.stage) + "</span></div>" +
      "</a>"
    );
  }

  // ---------- 二维码放大 ----------
  function initQrLightbox() {
    const box = document.getElementById("qrLightbox");
    if (!box) return;
    const img = box.querySelector("#qrLightboxImg");
    const cap = box.querySelector("#qrLightboxCap");
    const closeBtn = box.querySelector("#qrLightboxClose");

    function open(src, alt) {
      if (!img) return;
      img.setAttribute("src", src);
      img.setAttribute("alt", alt || "");
      if (cap) cap.textContent = alt || "";
      box.classList.add("is-open");
      box.setAttribute("aria-hidden", "false");
      document.body.classList.add("qr-lock");
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      box.classList.remove("is-open");
      box.setAttribute("aria-hidden", "true");
      document.body.classList.remove("qr-lock");
      if (img) img.removeAttribute("src");
    }

    document.querySelectorAll(".soc-card-qr").forEach((btn) => {
      btn.addEventListener("click", () => {
        open(btn.getAttribute("data-qr"), btn.getAttribute("data-qr-alt"));
      });
    });

    box.addEventListener("click", (e) => {
      if (e.target === box || e.target.closest("#qrLightboxClose")) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && box.classList.contains("is-open")) close();
    });
  }

  // ---------- 首页 ----------
  // 自媒体账号卡片：真实账号给链接，缺失账号显式标「账号待确认」，绝不伪造 URL
  function renderSocials(el) {
    if (typeof SOCIALS === "undefined" || !SOCIALS.length) return;
    el.innerHTML = SOCIALS.map((s) => {
      // 三种形态：pending 占位 / qr 二维码（无网页链接）/ link 普通外链
      const isQr = !s.pending && !!s.qr;
      const head = s.pending
        ? '<span class="soc-card-h soc-card-h-pending">' + esc(s.handle) + "</span>"
        : isQr
          ? '<span class="soc-card-h">' + esc(s.handle) + "</span>"
          : '<a class="soc-card-h" href="' + esc(s.href) + '" target="_blank" rel="noopener">' +
            esc(s.handle) + " ↗</a>";
      const what = '<p class="soc-card-what">' + esc(s.what) + "</p>";
      const cta = s.pending
        ? '<span class="soc-card-cta soc-card-cta-pending">账号待确认</span>'
        : isQr
          ? '<span class="soc-card-cta soc-card-cta-qr">微信扫码关注</span>'
          : '<a class="soc-card-cta" href="' + esc(s.href) + '" target="_blank" rel="noopener">去看看 →</a>';
      const qr = isQr
        ? '<button class="soc-card-qr" type="button" data-qr="' + esc(s.qr) +
          '" data-qr-alt="' + esc(s.qrAlt || s.handle) + '" aria-label="放大查看二维码">' +
          '<img src="' + esc(s.qr) + '" alt="' + esc(s.qrAlt || s.handle) + '"/>' +
          '<span class="soc-card-qr-tip">点击放大</span></button>'
        : "";
      return (
        '<div class="soc-card' + (s.pending ? " soc-card-pending" : "") +
        (isQr ? " soc-card-hasqr" : "") + '">' +
        '<div class="soc-card-top"><span class="soc-card-plat">' + esc(s.platform) + "</span>" +
        '<span class="soc-card-role">' + esc(s.role) + "</span></div>" +
        qr + head + what +
        '<div class="soc-card-meta"><span class="soc-card-cad">更新：' + esc(s.cadence) + "</span>" +
        '<span class="soc-card-for">' + esc(s.forWho) + "</span></div>" +
        cta + "</div>"
      );
    }).join("");
  }

  function initHome() {
    // Hero 侧栏季度标签：按当前日期自动推进，避免硬编码过期
    const when = document.getElementById("heroWhen");
    if (when) {
      const d = new Date();
      when.textContent = d.getFullYear() + " Q" + (Math.floor(d.getMonth() / 3) + 1);
    }

    const lede = document.getElementById("heroLede");
    if (lede) lede.innerHTML = P.ledeHTML || "";

    const stats = document.getElementById("heroStats");
    if (stats) {
      stats.innerHTML = (P.stats || [])
        .map(
          (s) =>
            '<div class="stat"><b>' + esc(s.value) + "</b><span>" + esc(s.label) + "</span></div>"
        )
        .join("");
    }

    // 服务卡片：可展开
    const svc = document.getElementById("svcGrid");
    if (svc) {
      svc.innerHTML = SV.map(
        (s, i) =>
          '<div class="svc" data-svc="' + esc(s.id) + '" data-open="' + (i === 0 ? "1" : "0") + '">' +
          '<div class="svc-head">' +
          '<span class="svc-idx">' + esc(s.index) + "</span>" +
          "<h3>" + esc(s.name) + "</h3>" +
          '<span class="svc-toggle" aria-hidden="true">＋</span>' +
          "</div>" +
          '<p class="svc-promise">' + esc(s.promise) + "</p>" +
          '<div class="svc-body">' +
          '<div class="svc-col">' +
          "<h4>交付什么</h4><ul>" +
          s.deliverables.map((d) => "<li>" + esc(d) + "</li>").join("") +
          "</ul></div>" +
          '<div class="svc-col">' +
          "<h4>适合谁</h4><p>" + esc(s.fit) + "</p>" +
          '<p class="svc-metric">' + esc(s.metric) + "</p>" +
          '<div class="svc-cases">' +
          s.cases
            .map((id) => {
              const w = byId(id);
              return w
                ? '<a href="work.html?id=' + esc(w.id) + '">' + esc(w.title) + " →</a>"
                : "";
            })
            .join("") +
          "</div></div>" +
          "</div></div>"
      ).join("");

      svc.querySelectorAll(".svc-head").forEach((h) => {
        h.addEventListener("click", () => {
          const item = h.parentElement;
          const open = item.getAttribute("data-open") === "1";
          item.setAttribute("data-open", open ? "0" : "1");
        });
      });
    }

    // 场景诊断器
    const tabs = document.getElementById("scnTabs");
    const panel = document.getElementById("scnPanel");
    if (tabs && panel) {
      tabs.innerHTML = SC.map(
        (s, i) =>
          '<button class="scn-tab" role="tab" id="scn-tab-' + esc(s.id) + '" data-scn="' +
          esc(s.id) + '" aria-controls="scnPanel" aria-selected="' +
          (i === 0 ? "true" : "false") + '" tabindex="' + (i === 0 ? "0" : "-1") + '">' +
          esc(s.label) + "</button>"
      ).join("");

      function showScn(id) {
        const s = SC.find((x) => x.id === id) || SC[0];
        tabs.querySelectorAll(".scn-tab").forEach((b) => {
          const on = b.getAttribute("data-scn") === s.id;
          b.setAttribute("aria-selected", on ? "true" : "false");
          b.setAttribute("tabindex", on ? "0" : "-1");
          b.classList.toggle("on", on);
        });
        panel.setAttribute("aria-labelledby", "scn-tab-" + s.id);
        const cases = s.cases.map((id) => byId(id)).filter(Boolean);
        panel.innerHTML =
          '<div class="scn-left">' +
          '<div class="scn-tags">' + s.tags.map((t) => "<span>" + esc(t) + "</span>").join("") + "</div>" +
          '<p class="scn-judgment">' + sentences(s.judgment) + "</p>" +
          '<div class="scn-actions">' +
          '<a class="btn btn-primary btn-sm" href="#contact">就这个场景，聊一聊</a>' +
          (cases.length
            ? '<a class="btn btn-ghost btn-sm" href="work.html?id=' + esc(cases[0].id) + '">先看作品</a>'
            : "") +
          "</div></div>" +
          '<div class="scn-right">' +
          '<h4 class="scn-num-title">这个场景下我拿到的数字</h4>' +
          '<div class="scn-nums">' +
          s.numbers
            .map((n) => '<div class="scn-num"><b>' + esc(n.value) + "</b><span>" + esc(n.label) + "</span></div>")
            .join("") +
          "</div>" +
          (cases.length
            ? '<h4 class="scn-num-title">相关作品</h4><div class="scn-cases">' +
              cases
                .map((w) => {
                  const own = w.tagType === "own";
                  return (
                    '<a class="scn-case" href="work.html?id=' + esc(w.id) + '">' +
                    '<span class="pill' + (own ? " own" : "") + '">' + esc(w.tag) + "</span>" +
                    "<b>" + esc(w.title) + "</b>" +
                    '<em>' + esc(w.subtitle) + "</em>" +
                    '<span class="scn-case-metrics">' +
                    w.metrics
                      .slice(0, 2)
                      .map((m) => esc(m.value) + " " + esc(m.label))
                      .join(" · ") +
                    "</span></a>"
                  );
                })
                .join("") +
              "</div>"
            : '<div class="scn-none">这个场景还没有现成作品——正好，说明我们得从拆需求开始聊。</div>') +
          "</div>";
      }

      tabs.querySelectorAll(".scn-tab").forEach((b) => {
        b.addEventListener("click", () => showScn(b.getAttribute("data-scn")));
      });
      // 方向键切换（tab 模式要求左右方向键可在选项间移动）
      tabs.addEventListener("keydown", (e) => {
        const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!dir) return;
        const list = Array.from(tabs.querySelectorAll(".scn-tab"));
        const cur = list.indexOf(document.activeElement);
        if (cur < 0) return;
        e.preventDefault();
        const nxt = list[(cur + dir + list.length) % list.length];
        nxt.focus();
        showScn(nxt.getAttribute("data-scn"));
      });
      showScn(SC[0].id);
    }

    // 方法论：可点步骤
    const mSteps = document.getElementById("mthSteps");
    const mDetail = document.getElementById("mthDetail");
    if (mSteps && mDetail) {
      mSteps.innerHTML = MT.map(
        (m, i) =>
          '<button class="mth-step' + (i === 0 ? " on" : "") + '" role="tab" id="mth-tab-' +
          esc(m.id) + '" data-mth="' + esc(m.id) + '" aria-controls="mthDetail" aria-selected="' +
          (i === 0 ? "true" : "false") + '" tabindex="' + (i === 0 ? "0" : "-1") + '">' +
          '<span class="mth-n">' + esc(m.step) + "</span>" +
          '<span class="mth-t">' + esc(m.title) + "</span></button>"
      ).join("");

      function showMth(id) {
        const m = MT.find((x) => x.id === id) || MT[0];
        mSteps.querySelectorAll(".mth-step").forEach((b) => {
          const on = b.getAttribute("data-mth") === m.id;
          b.classList.toggle("on", on);
          b.setAttribute("aria-selected", on ? "true" : "false");
          b.setAttribute("tabindex", on ? "0" : "-1");
        });
        mDetail.setAttribute("aria-labelledby", "mth-tab-" + m.id);
        const c = byId(m.case);
        mDetail.innerHTML =
          '<h3>' + esc(m.title) + "</h3>" +
          "<p>" + esc(m.body) + "</p>" +
          '<div class="mth-proof"><span>证据</span>' + esc(m.proof) + "</div>" +
          (c
            ? '<a class="mth-case" href="work.html?id=' + esc(c.id) + '">相关作品：' +
              esc(c.title) + " →</a>"
            : "");
      }

      mSteps.querySelectorAll(".mth-step").forEach((b) => {
        b.addEventListener("click", () => showMth(b.getAttribute("data-mth")));
      });
      mSteps.addEventListener("keydown", (e) => {
        const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!dir) return;
        const list = Array.from(mSteps.querySelectorAll(".mth-step"));
        const cur = list.indexOf(document.activeElement);
        if (cur < 0) return;
        e.preventDefault();
        const nxt = list[(cur + dir + list.length) % list.length];
        nxt.focus();
        showMth(nxt.getAttribute("data-mth"));
      });
      showMth(MT[0].id);
    }

    // 作品：首页改为编号目录（01→09），每条 = 年份 + 标签 + 一句结论
    const dir = document.getElementById("workDir");
    if (dir) {
      dir.innerHTML = W.slice()
        .sort((a, b) => (a.order || 0) - (b.order || 0))
        .map((w, i) => {
          const own = w.tagType === "own";
          const n = String(i + 1).padStart(2, "0");
          const m0 = (w.metrics || [])[0];
          return (
            '<a class="wd' + (own ? " own" : "") + '" href="work.html?id=' + esc(w.id) + '">' +
            '<span class="wd-n">' + n + "</span>" +
            '<span class="wd-main">' +
            '<span class="wd-head"><b class="wd-title">' + esc(w.title) + "</b>" +
            '<span class="pill' + (own ? " own" : "") + '">' + esc(w.tag) + "</span>" +
            (w.demo ? '<span class="wd-demo" aria-hidden="true">▶ 可体验</span>' : "") +
            "</span>" +
            '<span class="wd-note">' + esc(w.stage) + "</span>" +
            "</span>" +
            '<span class="wd-period">' + esc(w.period) + "</span>" +
            (m0
              ? '<span class="wd-metric"><b>' + esc(m0.value) + "</b><span>" + esc(m0.label) + "</span></span>"
              : '<span class="wd-metric"></span>') +
            '<span class="wd-go" aria-hidden="true">→</span>' +
            "</a>"
          );
        })
        .join("");

      // 「可体验」标记嵌在整行链接里，点击时改为跳到本区块内的可运行原型
      // 注意：不设 role/tabindex，避免 <a> 内嵌可聚焦交互元素；键盘用户走整行链接
      dir.querySelectorAll(".wd-demo").forEach((chip) => {
        const jump = (e) => {
          e.preventDefault();
          e.stopPropagation();
          const target = document.getElementById("runs");
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        };
        chip.addEventListener("click", jump);
      });
    }

    // 旧版卡片网格（保留兼容，若其他页复用）
    const grid = document.getElementById("workGrid");
    if (grid) {
      const own = W.filter((w) => w.tagType === "own");
      const jobs = W.filter((w) => w.tagType === "job");
      const picked = own.concat(jobs.slice(0, 4));
      grid.innerHTML = picked.map((w) => workCard(w)).join("");
    }

    // 经历时间线
    const exp = document.getElementById("expList");
    if (exp) {
      const EX = window.EXPERIENCE || [];
      exp.innerHTML = EX.map(
        (e) =>
          '<div class="exp-row">' +
          '<div class="exp-org"><b>' + esc(e.org) + "</b><span>" + esc(e.role) + "</span></div>" +
          '<div class="exp-when">' + esc(e.when) + "</div>" +
          '<div class="exp-res"><span class="exp-metric">' + esc(e.metric) + "</span>" +
          "<p>" + esc(e.result) + "</p></div>" +
          "</div>"
      ).join("");
    }

    // 自媒体账号
    const socGrid = document.getElementById("socGrid");
    if (socGrid) {
      renderSocials(socGrid);
      initQrLightbox();
    }

    // Vibe Coding 实验室已并入作品目录，不再单独渲染

    // 沉淀
    const wri = document.getElementById("wriGrid");
    if (wri) {
      wri.innerHTML = WR.map(
        (x) =>
          '<div class="wri"><div class="wri-kind">' + esc(x.kind) + "</div>" +
          "<h4>" + esc(x.title) + "</h4>" +
          "<p>" + esc(x.note) + "</p></div>"
      ).join("");
    }
  }

  // ---------- 作品索引页 ----------
  function initIndex() {
    const total = document.getElementById("totalCount");
    const grid = document.getElementById("grid");
    const empty = document.getElementById("empty");
    if (!grid) return;

    const own = W.filter((w) => w.tagType === "own").length;
    const job = W.filter((w) => w.tagType === "job").length;
    if (total)
      total.textContent =
        "共 " + W.length + " 个作品：自有产品 " + own + " 个、前雇主项目 " + job + " 个。";

    let active = "all";

    // 分类按钮
    const fbar = document.getElementById("filters");
    if (fbar) {
      const cats = [
        { key: "all", label: "全部", n: W.length },
        { key: "own", label: "自有产品", n: own },
        { key: "job", label: "前雇主项目", n: job },
      ];
      fbar.innerHTML = cats
        .map(
          (c) =>
            '<button class="filter-btn' + (c.key === "all" ? " on" : "") + '" data-cat="' +
            esc(c.key) + '">' + esc(c.label) + ' <span class="filter-count">' + c.n + "</span></button>"
        )
        .join("");
    }

    function render() {
      const list = active === "all" ? W : W.filter((w) => w.tagType === active);
      let html = list.map((w) => workCard(w)).join("");
      if (active === "all") {
        html +=
          '<div class="card card-cta"><div class="card-top"><span class="pill own">继续了解</span></div>' +
          "<h3>还有别的问题？</h3>" +
          '<div class="sub">合作、顾问、面试或只是想聊聊</div>' +
          '<p class="desc">这些作品里的流程拆解和 Agent 编排方法，都可以拿出来细讲。</p>' +
          '<div class="card-foot"><a href="index.html#contact" style="font-weight:600">联系 →</a>' +
          '<span class="conf">杭州 · 可远程</span></div></div>';
      }
      grid.innerHTML = html;
      if (empty) empty.style.display = list.length ? "none" : "block";
    }

    document.querySelectorAll("[data-cat]").forEach((b) => {
      b.addEventListener("click", () => {
        active = b.getAttribute("data-cat");
        document.querySelectorAll("[data-cat]").forEach((x) =>
          x.classList.toggle("on", x.getAttribute("data-cat") === active)
        );
        render();
      });
    });

    render();
  }

  // ---------- 作品详情页 ----------
  function initDetail() {
    const host = document.getElementById("detail");
    if (!host) return;
    const id = new URLSearchParams(location.search).get("id");
    // 按 order 排序后再定位，前后条跳转不受数组插入顺序影响
    const list = W.slice().sort((a, b) => (a.order || 0) - (b.order || 0));
    const idx = list.findIndex((w) => w.id === id);
    const w = idx >= 0 ? list[idx] : null;

    if (!w) {
      host.innerHTML =
        '<div class="empty-detail"><h2>没找到这个作品</h2>' +
        "<p>链接里的作品编号不存在，可能是改了或者输错了。</p>" +
        '<a class="btn btn-primary" href="works.html">回到作品索引</a></div>';
      return;
    }

    const own = w.tagType === "own";
    const prev = idx > 0 ? list[idx - 1] : null;
    const next = idx < list.length - 1 ? list[idx + 1] : null;

    host.innerHTML =
      '<a class="back" href="works.html">← 作品索引</a>' +
      '<div class="d-head">' +
      '<div class="d-tags"><span class="pill' + (own ? " own" : "") + '">' + esc(w.tag) + "</span>" +
      '<span class="period">' + esc(w.period) + "</span>" +
      '<span class="stage">' + esc(w.stage) + "</span></div>" +
      "<h1>" + esc(w.title) + "</h1>" +
      '<div class="d-sub">' + esc(w.subtitle) + "</div>" +
      '<p class="d-summary">' + esc(w.summary) + "</p>" +
      '<div class="d-metrics">' +
      w.metrics
        .map(
          (m) =>
            '<div class="d-metric"><b>' + esc(m.value) + "</b><span>" + esc(m.label) + "</span></div>"
        )
        .join("") +
      "</div></div>" +

      // 作品解剖：可点四段
      (w.cover
        ? '<figure class="d-cover"><img src="' + esc(w.cover) + '" alt="' + esc(w.coverAlt || w.title) +
          '" decoding="sync"><figcaption>' + esc(w.coverAlt || "") + "</figcaption></figure>"
        : "") +

      (w.screenshots && w.screenshots.length
        ? '<section class="d-sec shots"><h2 class="d-h2">真实界面</h2>' +
          '<p class="shots-note">以下画面截自本项目实际运行的界面，未做修饰。</p>' +
          (w.screenshots.some((s) => s.tall)
            ? '<div class="phones"><div class="phones-track">' +
              w.screenshots
                .filter((s) => s.tall)
                .map(
                  (s) =>
                    '<figure class="phone"><div class="phone-screen"><img src="' + esc(s.src) + '" alt="' +
                    esc(s.caption || "") + '" decoding="sync"></div><figcaption>' + esc(s.caption || "") +
                    "</figcaption></figure>"
                )
                .join("") +
              "</div></div>"
            : "") +
          '<div class="shots-grid">' +
          w.screenshots
            .filter((s) => !s.tall)
            .map(
              (s) =>
                '<figure class="shot"><img src="' + esc(s.src) + '" alt="' + esc(s.caption || "") +
                '" decoding="sync"><figcaption>' + esc(s.caption || "") + "</figcaption></figure>"
            )
            .join("") +
          "</div></section>"
        : "") +

      '<section class="anat"><h2 class="anat-title">作品解剖</h2>' +
      '<div class="anat-tabs">' +
      w.anatomy
        .map(
          (a, i) =>
            '<button class="anat-tab' + (i === 0 ? " on" : "") + '" data-anat="' + i + '">' +
            esc(a.k) + "</button>"
        )
        .join("") +
      '</div><div class="anat-body" id="anatBody"></div></section>' +

      '<section class="d-sec"><h2 class="d-h2">我具体做了什么</h2><ul class="hl">' +
      w.highlights.map((h) => "<li>" + esc(h) + "</li>").join("") +
      "</ul></section>" +

      '<section class="d-sec"><h2 class="d-h2">证据</h2><div class="ev-grid">' +
      w.evidence
        .map(
          (e) =>
            '<div class="ev"><b>' + esc(e.label) + "</b><span>" + esc(e.note) + "</span></div>"
        )
        .join("") +
      '</div><p class="conf-note"><b>保密状态：</b>' + esc(w.confidentiality) + "</p>" +
      '<p class="conf-note"><b>公开来源：</b>' + esc(w.source) + "</p></section>" +

      '<section class="d-sec"><h2 class="d-h2">标签</h2><div class="tagrow">' +
      w.tags.map((t) => "<span>" + esc(t) + "</span>").join("") +
      "</div></section>" +

      '<nav class="d-nav">' +
      (prev
        ? '<a class="d-nav-item" href="work.html?id=' + esc(prev.id) + '"><span>← 上一条</span><b>' +
          esc(prev.title) + "</b></a>"
        : '<span class="d-nav-item d-nav-empty"></span>') +
      (next
        ? '<a class="d-nav-item d-nav-next" href="work.html?id=' + esc(next.id) + '"><span>下一条 →</span><b>' +
          esc(next.title) + "</b></a>"
        : '<span class="d-nav-item d-nav-empty"></span>') +
      "</nav>" +
      '<div class="d-cta"><a class="btn btn-primary" href="index.html#contact">有类似场景，聊一聊</a>' +
      '<a class="btn btn-ghost" href="works.html">看全部作品</a></div>';

    // 解剖 tab
    const body = document.getElementById("anatBody");
    const tabs = document.querySelectorAll(".anat-tab");
    function showAnat(i) {
      const a = w.anatomy[i];
      tabs.forEach((b) => b.classList.toggle("on", Number(b.getAttribute("data-anat")) === i));
      body.innerHTML =
        '<div class="anat-k">' + esc(a.k) + "</div><p>" + esc(a.v) + "</p>";
    }
    tabs.forEach((b) => {
      b.addEventListener("click", () => showAnat(Number(b.getAttribute("data-anat"))));
    });
    showAnat(0);
  }

  // ---------- 启动 ----------
  function boot() {
    // 页脚年份：三个页面共用，统一在这里赋值
    const yr = document.getElementById("year");
    if (yr) yr.textContent = new Date().getFullYear();

    // 首页判定：编号目录容器（workDir）或旧版卡片网格（workGrid）任一存在即首页
    if (
      document.getElementById("workDir") ||
      document.getElementById("workGrid")
    ) {
      initHome();
    } else if (document.getElementById("grid")) initIndex();
    else if (document.getElementById("detail")) initDetail();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();