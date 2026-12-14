(function () {
  const cfg = window.GOODDAY_CONFIG;
  if (!cfg) return;

  // 0. Optional photo swap from site-config.js
  function applyPhotos() {
    if (!cfg.photos) return;
    if (cfg.photos.hero) {
      const heroSlot = document.getElementById("heroVisualSlot");
      if (heroSlot) {
        heroSlot.innerHTML = `<img class="hero-visual" src="${cfg.photos.hero}" alt="굿데이짐 스튜디오 전경" />`;
      }
    }
    const swapZone = (id, src, alt) => {
      if (!src) return;
      const el = document.getElementById(id);
      if (el) el.innerHTML = `<img src="${src}" alt="${alt}" loading="lazy" />`;
    };
    swapZone("weightZoneVisual", cfg.photos.weightZone, "굿데이짐 웨이트 존 — 프리미엄 머신 및 프리웨이트");
    swapZone("pilatesZoneVisual", cfg.photos.pilatesZone, "굿데이짐 필라테스 존 — 캐딜락·리포머·래더 바렐");
  }

  // 1. Mobile drawer
  const menuBtn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Real-time Operating Status & Hours
  function parseMinutes(hhmm) {
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
  }

  function updateOperatingStatus() {
    const now = new Date();
    const day = now.getDay();
    const mins = now.getHours() * 60 + now.getMinutes();

    const todayRule = cfg.hours.schedule.find((s) => s.days.includes(day));
    let isOpen = false;
    let statusLabel = "금일 휴무";

    if (todayRule && todayRule.open && todayRule.close) {
      const openM = parseMinutes(todayRule.open);
      const closeM = parseMinutes(todayRule.close);
      if (mins >= openM && mins < closeM) {
        isOpen = true;
        statusLabel = `운영 중 · ${todayRule.close} 마감`;
      } else if (mins < openM) {
        statusLabel = `오픈 전 · ${todayRule.open} 시작`;
      } else {
        statusLabel = "금일 운영 마감";
      }
    }

    [
      { pill: "headerStatusPill", text: "headerStatusText" },
      { pill: "cardStatusPill", text: "cardStatusText" },
    ].forEach(({ pill, text }) => {
      const pEl = document.getElementById(pill);
      const tEl = document.getElementById(text);
      if (pEl && tEl) {
        pEl.classList.toggle("closed", !isOpen);
        tEl.textContent = statusLabel;
      }
    });
  }

  function renderHours() {
    const summaryEl = document.getElementById("hoursSummary");
    if (summaryEl) {
      summaryEl.innerHTML = cfg.hours.schedule
        .map((row) => {
          const timeText = row.open && row.close ? `${row.open} — ${row.close}` : row.note || "정기 휴무";
          return `<div style="display:flex;justify-content:space-between;gap:16px;max-width:300px;"><span style="color:#524a44;">${row.label}</span><strong>${timeText}</strong></div>`;
        })
        .join("");
    }
    const notice = document.getElementById("hoursNotice");
    if (notice) notice.textContent = cfg.hours.notice;
    updateOperatingStatus();
  }

  // 3. 5 Core Programs Underline Tabs
  function renderPrograms() {
    const tabsEl = document.getElementById("programTabs");
    const keys = Object.keys(cfg.programs);
    if (!tabsEl || keys.length === 0) return;

    function selectProgram(key) {
      const p = cfg.programs[key];
      if (!p) return;
      tabsEl.querySelectorAll(".program-tab").forEach((btn) => {
        const active = btn.dataset.key === key;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", String(active));
      });
      document.getElementById("progSynergy").textContent = p.synergy;
      document.getElementById("progTitle").textContent = p.title;
      document.getElementById("progDesc").textContent = p.desc;
      document.getElementById("progPoints").innerHTML = p.points.map((x) => `<li>${x}</li>`).join("");
      document.getElementById("progTargets").innerHTML = p.targets.map((x) => `<li>${x}</li>`).join("");
    }

    tabsEl.innerHTML = keys
      .map(
        (key, idx) =>
          `<button class="program-tab ${idx === 0 ? "active" : ""}" role="tab" aria-selected="${idx === 0}" data-key="${key}" type="button">${cfg.programs[key].tabLabel}</button>`
      )
      .join("");

    tabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".program-tab");
      if (btn) selectProgram(btn.dataset.key);
    });

    selectProgram(keys[0]);
  }

  // 4. Editorial Director / Trainer
  function renderTrainers() {
    const container = document.getElementById("trainerGrid");
    if (!container) return;

    if (cfg.trainers.length === 1) {
      const t = cfg.trainers[0];
      const careersHtml = (t.careers || []).map((c) => `<li>${c}</li>`).join("");
      const credsHtml = (t.credentials || []).map((c) => `<li>${c}</li>`).join("");

      container.innerHTML = `
        <article class="trainer-feature">
          <figure class="trainer-portrait">
            ${t.photo ? `<img src="${t.photo}" alt="${t.name} ${t.role}" loading="lazy" />` : ""}
          </figure>
          <div class="trainer-content">
            <div class="trainer-role-line">${t.role}</div>
            <h3 class="trainer-name">${t.name}</h3>
            <div class="trainer-spec">${t.specialty}${t.career ? " · " + t.career : ""}</div>
            <blockquote class="trainer-quote">${t.quote}</blockquote>
            <div class="trainer-columns">
              <div class="trainer-col">
                <h4>주요 이력</h4>
                <ul class="trainer-list">${careersHtml}</ul>
              </div>
              <div class="trainer-col">
                <h4>전문 자격 및 수료</h4>
                <ul class="trainer-list">${credsHtml}</ul>
              </div>
            </div>
          </div>
        </article>
      `;
      return;
    }

    container.innerHTML = `
      <div class="trainer-multi-grid">
        ${cfg.trainers
          .map(
            (t) => `
          <article>
            ${t.photo ? `<figure class="trainer-portrait" style="margin-bottom:20px;"><img src="${t.photo}" alt="${t.name}" loading="lazy" /></figure>` : ""}
            <div class="trainer-role-line">${t.role}</div>
            <h3 class="trainer-name" style="font-size:24px;">${t.name}</h3>
            <div class="trainer-spec">${t.specialty}</div>
            <blockquote class="trainer-quote" style="font-size:14.5px;margin-bottom:20px;">${t.quote}</blockquote>
            <ul class="trainer-list">${(t.credentials || []).map((c) => `<li>${c}</li>`).join("")}</ul>
          </article>
        `
          )
          .join("")}
      </div>
    `;
  }

  // 5. Minimal Architectural Pricing Columns
  function renderPricing() {
    const grid = document.getElementById("pricingGrid");
    if (!grid) return;
    grid.innerHTML = cfg.pricing
      .map(
        (p) => `
          <article class="price-col ${p.featured ? "featured" : ""}">
            <div>
              <div class="price-tag">${p.badge}</div>
              <h3>${p.title}</h3>
              <div class="price-num">${p.price}</div>
              <div class="price-unit">${p.sub}</div>
            </div>
            <p class="price-desc">${p.desc}</p>
          </article>
        `
      )
      .join("");
  }

  // 6. Location, Links & Footer
  function renderLocationAndLinks() {
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setText("locationShortGuide", cfg.location.shortGuide);
    setText("locAddress", cfg.location.address);
    setText("locTransit", cfg.location.transit);
    setText("locParking", cfg.location.parking);

    const locPhone = document.getElementById("locPhone");
    if (locPhone) {
      locPhone.textContent = cfg.brand.phone;
      locPhone.href = cfg.brand.phoneHref;
    }

    const setHref = (id, url) => {
      const el = document.getElementById(id);
      if (el && url) el.href = url;
    };
    setHref("btnNaverMap", cfg.links.naverMap);
    setHref("btnKakaoMap", cfg.links.kakaoMap);
    setHref("btnKakaoChannel", cfg.links.kakaoChannel);
    setHref("btnNaverBooking", cfg.links.naverBooking);
    setHref("stickyCall", cfg.brand.phoneHref);

    const copyBtn = document.getElementById("btnCopyAddress");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(cfg.location.address);
          const old = copyBtn.textContent;
          copyBtn.textContent = "주소 복사 완료";
          setTimeout(() => (copyBtn.textContent = old), 2000);
        } catch {
          alert(`주소: ${cfg.location.address}`);
        }
      });
    }

    const footer = document.getElementById("footerInfo");
    if (footer) {
      const bizPart =
        cfg.brand.businessNumber && cfg.brand.businessNumber !== "000-00-00000"
          ? ` · 사업자등록번호: ${cfg.brand.businessNumber}`
          : "";
      footer.innerHTML = `
        <strong>${cfg.brand.nameKo} (${cfg.brand.nameEn})</strong> · ${cfg.brand.subTitle}<br />
        대표: ${cfg.brand.representative}${bizPart} · 연락처: <a href="${cfg.brand.phoneHref}" style="color:#f6f3ed;text-decoration:none;">${cfg.brand.phone}</a><br />
        ${cfg.location.address}<br />
        © ${new Date().getFullYear()} ${cfg.brand.nameEn}. All rights reserved.
      `;
    }
  }

  // 7. Hairline FAQ Accordion
  function initFaq() {
    document.querySelectorAll(".faq-q").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.parentElement;
        const open = item.classList.toggle("open");
        const icon = btn.querySelector("span");
        if (icon) icon.textContent = open ? "−" : "+";
      });
    });
  }

  // 8. Consultation Form
  function initForm() {
    const form = document.getElementById("bookingForm");
    const feedback = document.getElementById("formFeedback");
    const submitBtn = document.getElementById("submitBtn");
    if (!form || !feedback) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const summary = `[굿데이짐 체험·상담 신청]\n성함: ${data.name}\n연락처: ${data.phone}\n프로그램: ${data.program}\n희망시간: ${data.preferredTime}\n문의: ${data.memo || "없음"}`;

      if (cfg.links.formEndpoint) {
        submitBtn.disabled = true;
        submitBtn.textContent = "신청 전송 중...";
        try {
          const res = await fetch(cfg.links.formEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(data),
          });
          if (res.ok) {
            feedback.innerHTML = "<strong>신청이 정상적으로 접수되었습니다.</strong><br />영업시간 기준 빠르게 연락드리겠습니다.";
            form.reset();
          } else {
            throw new Error("Submit failed");
          }
        } catch {
          feedback.innerHTML = "전송 중 일시적인 오류가 발생했습니다. 아래 네이버 예약 또는 전화로 바로 문의해 주세요.";
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = "무료 상담 · 체험 PT 신청하기";
          feedback.classList.add("show");
        }
      } else {
        try {
          await navigator.clipboard.writeText(summary);
          feedback.innerHTML =
            "<strong>신청 내용이 클립보드에 복사되었습니다.</strong><br />아래 <strong>네이버 예약</strong> 또는 <strong>카카오톡 상담</strong>에 바로 붙여넣어 문의해 주세요.";
        } catch {
          feedback.innerHTML =
            "<strong>신청 내용이 확인되었습니다.</strong><br />아래 네이버 예약 또는 전화(010-2886-3829)로 빠르게 예약하실 수 있습니다.";
        }
        feedback.classList.add("show");
      }
    });
  }

  // 9. Reveal
  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => observer.observe(el));
  }

  applyPhotos();
  renderHours();
  renderPrograms();
  renderTrainers();
  renderPricing();
  renderLocationAndLinks();
  initFaq();
  initForm();
  initReveal();
})();
