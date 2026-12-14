(function () {
  const cfg = window.GOODDAY_CONFIG;
  if (!cfg) return;

  // 1. Mobile drawer toggle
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

  // 2. Real-time Operating Status & Hours Table
  function parseMinutes(hhmm) {
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
  }

  function updateOperatingStatus() {
    const now = new Date();
    const day = now.getDay(); // 0=Sun..6=Sat
    const mins = now.getHours() * 60 + now.getMinutes();

    const todayRule = cfg.hours.schedule.find((s) => s.days.includes(day));
    let isOpen = false;
    let statusLabel = "금일 휴무";

    if (todayRule && todayRule.open && todayRule.close) {
      const openM = parseMinutes(todayRule.open);
      const closeM = parseMinutes(todayRule.close);
      if (mins >= openM && mins < closeM) {
        isOpen = true;
        statusLabel = `현재 운영 중 · ${todayRule.close} 마감`;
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
    const tbody = document.getElementById("hoursTableBody");
    if (tbody) {
      tbody.innerHTML = cfg.hours.schedule
        .map((row) => {
          const timeText = row.open && row.close ? `${row.open} – ${row.close}` : "정기 휴무";
          return `
            <tr>
              <th>${row.label}</th>
              <td><strong>${timeText}</strong></td>
              <td style="font-size:12.5px;color:#6e7a72;">${row.note || ""}</td>
            </tr>
          `;
        })
        .join("");
    }
    const notice = document.getElementById("hoursNotice");
    if (notice) notice.textContent = cfg.hours.notice;
    updateOperatingStatus();
  }

  // 3. 4 Core Programs Tabs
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

  // 4. Trainers (1명 대표 프로필 시 프리미엄 가로형 카드, 2명 이상 시 그리드 자동 전환)
  function renderTrainers() {
    const grid = document.getElementById("trainerGrid");
    if (!grid) return;

    if (cfg.trainers.length === 1) {
      const t = cfg.trainers[0];
      grid.classList.add("single-featured");
      const photoInner = t.photo
        ? `<img src="${t.photo}" alt="${t.name} ${t.role}" />`
        : `<div class="trainer-monogram">${t.initial}</div><span style="font-size:12px;color:#556159;">images/trainer-ceo.jpg 교체 가능</span>`;
      const careersHtml = (t.careers || []).map((c) => `<li>${c}</li>`).join("");
      const credsHtml = (t.credentials || []).map((c) => `<li>${c}</li>`).join("");

      grid.innerHTML = `
        <article class="trainer-featured">
          <div class="trainer-featured-left">
            <div class="trainer-photo-frame">${photoInner}</div>
          </div>
          <div class="trainer-featured-right">
            <div>
              <div class="trainer-role" style="margin-bottom:4px;">${t.role}</div>
              <h3 class="trainer-name" style="font-size:24px;margin-bottom:4px;">${t.name}</h3>
              <div class="trainer-spec">${t.specialty}${t.career ? " · " + t.career : ""}</div>
            </div>
            <p class="trainer-quote">${t.quote}</p>
            <div class="trainer-featured-cols">
              <div class="trainer-info-box">
                <h4>주요 이력</h4>
                <ul class="trainer-creds">${careersHtml}</ul>
              </div>
              <div class="trainer-info-box">
                <h4>전문 자격 및 수료</h4>
                <ul class="trainer-creds">${credsHtml}</ul>
              </div>
            </div>
          </div>
        </article>
      `;
      return;
    }

    grid.classList.remove("single-featured");
    grid.innerHTML = cfg.trainers
      .map((t) => {
        const avatarInner = t.photo
          ? `<img src="${t.photo}" alt="${t.name} ${t.role}" />`
          : `<span>${t.initial}</span>`;
        const creds = (t.credentials || []).map((c) => `<li>${c}</li>`).join("");
        return `
          <article class="trainer-card">
            <div class="trainer-top">
              <div class="trainer-avatar ${t.accent === "sun" ? "sun" : ""}">${avatarInner}</div>
              <div>
                <h3 class="trainer-name">${t.name} <span class="trainer-role">${t.role}</span></h3>
                <div class="trainer-spec">${t.specialty}${t.career ? " · " + t.career : ""}</div>
              </div>
            </div>
            <p class="trainer-quote">${t.quote}</p>
            <ul class="trainer-creds">${creds}</ul>
          </article>
        `;
      })
      .join("");
  }

  // 5. Pricing
  function renderPricing() {
    const grid = document.getElementById("pricingGrid");
    if (!grid) return;
    grid.innerHTML = cfg.pricing
      .map(
        (p) => `
          <article class="price-card ${p.featured ? "featured" : ""}">
            ${p.featured ? '<span class="price-pill">가장 추천</span>' : ""}
            <div class="price-badge">${p.badge}</div>
            <h3>${p.title}</h3>
            <div class="price-amount">${p.price}</div>
            <div class="price-sub">${p.sub}</div>
            <p class="price-desc">${p.desc}</p>
          </article>
        `
      )
      .join("");
  }

  // 6. Location, Links & Footer
  function renderLocationAndLinks() {
    const guide = document.getElementById("locationShortGuide");
    if (guide) guide.textContent = cfg.location.shortGuide;

    const details = document.getElementById("locationDetails");
    if (details) {
      details.innerHTML = `
        <div><strong>주소</strong> ${cfg.location.address}</div>
        <div><strong>오시는 법</strong> ${cfg.location.transit}</div>
        <div><strong>주차 안내</strong> ${cfg.location.parking}</div>
        <div><strong>대표 전화</strong> <a href="${cfg.brand.phoneHref}">${cfg.brand.phone}</a></div>
      `;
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
    setHref("stickyKakao", cfg.links.kakaoChannel);

    const copyBtn = document.getElementById("btnCopyAddress");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(cfg.location.address);
          const old = copyBtn.textContent;
          copyBtn.textContent = "주소가 복사되었습니다 ✓";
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
        <strong>${cfg.brand.nameEn} (${cfg.brand.nameKo})</strong> · ${cfg.brand.subTitle}<br />
        대표자: ${cfg.brand.representative}${bizPart} · 문의: <a href="${cfg.brand.phoneHref}" style="color:#ffffff;text-decoration:none;">${cfg.brand.phone}</a><br />
        주소: ${cfg.location.address}<br />
        © ${new Date().getFullYear()} ${cfg.brand.nameEn}. All rights reserved.
      `;
    }
  }

  // 7. FAQ Accordion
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

  // 8. Consultation Form (supports free Formspree/Web3Forms endpoint OR instant clipboard fallback)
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
            feedback.innerHTML = "<strong>✓ 신청이 정상적으로 접수되었습니다!</strong><br />영업시간 기준 빠르게 연락드리겠습니다.";
            form.reset();
          } else {
            throw new Error("Submit failed");
          }
        } catch {
          feedback.innerHTML = "전송 중 일시적인 오류가 발생했습니다. 아래 카카오톡 상담 또는 전화로 바로 문의해 주세요.";
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = "무료 상담 · 체험 PT 신청하기";
          feedback.classList.add("show");
        }
      } else {
        try {
          await navigator.clipboard.writeText(summary);
          feedback.innerHTML =
            "<strong>✓ 신청 내용이 작성·복사되었습니다!</strong><br />현재 무료 폼 연동 전 상태입니다. 아래 <strong>카카오톡 빠른 상담</strong>에 그대로 붙여넣어 보내시거나, <code>site-config.js</code>에 Formspree 주소를 넣으면 이메일로 자동 수신됩니다.";
        } catch {
          feedback.innerHTML =
            "<strong>✓ 신청 내용이 확인되었습니다!</strong><br /><code>site-config.js</code>의 <code>formEndpoint</code>에 무료 Formspree 주소를 연결하면 즉시 자동 접수됩니다.";
        }
        feedback.classList.add("show");
      }
    });
  }

  // 9. Smooth Scroll Reveal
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
      { threshold: 0.1 }
    );
    els.forEach((el) => observer.observe(el));
  }

  // 0. Optional real photo swap from site-config.js
  function applyPhotos() {
    if (!cfg.photos) return;
    const swap = (id, src, alt, isZone) => {
      if (!src) return;
      const el = document.getElementById(id);
      if (el) {
        if (isZone) {
          el.classList.add("has-photo");
          el.innerHTML = `<img src="${src}" alt="${alt}" loading="lazy" />`;
        } else {
          el.innerHTML = `<img src="${src}" alt="${alt}" style="width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:12px;" />`;
        }
      }
    };
    swap("heroVisualSlot", cfg.photos.hero, "굿데이짐 스튜디오 전경", false);
    swap("weightZoneVisual", cfg.photos.weightZone, "굿데이짐 웨이트 존 — 프리미엄 머신 및 프리웨이트", true);
    swap("pilatesZoneVisual", cfg.photos.pilatesZone, "굿데이짐 필라테스 존 — 캐딜락·리포머·래더 바렐", true);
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
