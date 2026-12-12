/* Nilaya Hospitals — site behaviour */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const page = document.body.dataset.page;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger) && !reduce;
  document.documentElement.classList.add("js");

  const icon = {
    arrow: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>',
    left: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4"/></svg>',
    check: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 8.5l3 3 7-7"/></svg>',
    close: '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg>',
  };
  const logo = `<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#12454a"/><path d="M11 31V19a9 9 0 0 1 18 0v12" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><path d="M20 16.5v8M16 20.5h8" stroke="#e9a23b" stroke-width="2.6" stroke-linecap="round"/></svg>`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const initials = (n) => n.replace("Dr. ", "").split(" ").map((w) => w[0]).join("").slice(0, 2);

  /* ---------- Shared chrome ---------- */
  const links = [
    ["index.html", "Home", "home"],
    ["departments.html", "Departments", "departments"],
    ["doctors.html", "Doctors", "doctors"],
    ["facilities.html", "Facilities", "facilities"],
    ["about.html", "About us", "about"],
  ];
  const navHtml = links
    .map(([href, label, key]) => `<a href="${href}"${key === page ? ' aria-current="page"' : ""}>${label}</a>`)
    .join("");

  const headerSlot = $("#site-header");
  if (headerSlot) {
    headerSlot.outerHTML = `
    <a class="skip" href="#main">Skip to content</a>
    <div class="util"><div class="wrap">
      <a class="er" href="tel:${HOSPITAL.emergencyTel}"><span class="pulse"></span>Emergency, 24 hours: ${HOSPITAL.emergency}</a>
      <span class="hide-sm">Outpatient clinics Mon to Sat, 8 am to 8 pm</span>
      <span class="push hide-sm">${HOSPITAL.address}</span>
    </div></div>
    <header class="site-header"><div class="wrap">
      <a class="brand" href="index.html" aria-label="${HOSPITAL.name} home">${logo}
        <span class="brand-name">Nilaya<small>Hospitals, Pune</small></span></a>
      <nav class="nav" aria-label="Main">${navHtml}</nav>
      <a class="btn btn-primary header-cta" href="contact.html">Book appointment</a>
      <button class="menu-btn" aria-expanded="false" aria-controls="mobile-nav" aria-label="Open menu"><span></span></button>
    </div></header>
    <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile">${navHtml}
      <a class="btn btn-primary" href="contact.html">Book appointment</a></nav>`;
  }

  const footerSlot = $("#site-footer");
  if (footerSlot) {
    footerSlot.outerHTML = `
    <section class="er-band" aria-labelledby="er-band-h"><div class="wrap">
      <div>
        <span class="label"><span class="pulse"></span>Emergency department open now</span>
        <h2 id="er-band-h">In an emergency, call us first. An ambulance can reach most of Pune within 20 minutes.</h2>
      </div>
      <div>
        <a class="num" href="tel:${HOSPITAL.emergencyTel}">${HOSPITAL.emergency}</a>
        <p class="small">Toll-free, answered by a paramedic. For walk-ins, use the Riverside Road entrance.</p>
      </div>
    </div></section>
    <footer class="site-footer"><div class="wrap">
      <div class="foot-grid">
        <div>
          <a class="brand" href="index.html">${logo}<span class="brand-name">Nilaya<small>Hospitals, Pune</small></span></a>
          <p class="foot-about">A 420-bed multispeciality hospital caring for Pune since 2004.</p>
        </div>
        <div><h4>Care</h4><ul>
          ${DEPARTMENTS.slice(0, 5).map((d) => `<li><a href="departments.html#${d.slug}">${d.name}</a></li>`).join("")}
          <li><a href="departments.html">All departments</a></li></ul></div>
        <div><h4>Patients</h4><ul>
          <li><a href="contact.html">Book an appointment</a></li>
          <li><a href="doctors.html">Find a doctor</a></li>
          <li><a href="index.html#packages">Health checks</a></li>
          <li><a href="facilities.html">Facilities</a></li>
          <li><a href="about.html">About us</a></li></ul></div>
        <div><h4>Reach us</h4><ul>
          <li><a href="tel:${HOSPITAL.deskTel}">${HOSPITAL.desk}</a></li>
          <li><a href="mailto:${HOSPITAL.email}">${HOSPITAL.email}</a></li>
          <li>${HOSPITAL.address}</li></ul></div>
      </div>
      <div class="foot-base"><span>&copy; ${new Date().getFullYear()} Nilaya Hospitals. Demo website, all people and data are fictional.</span><span>Privacy policy</span></div>
    </div></footer>`;
  }

  /* Menu */
  const menuBtn = $(".menu-btn");
  menuBtn?.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.classList.contains("menu-open")) menuBtn.click();
  });

  /* Header border on scroll */
  const header = $(".site-header");
  const onScroll = () => header?.classList.toggle("scrolled", scrollY > 60);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    if (hasGsap) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
    $$('a[href^="#"]').forEach((a) =>
      a.addEventListener("click", (e) => {
        const t = a.getAttribute("href");
        if (t.length > 1 && $(t)) { e.preventDefault(); lenis.scrollTo(t, { offset: -90 }); }
      })
    );
  }
  if (hasGsap) gsap.registerPlugin(ScrollTrigger);

  /* ---------- Renderers ---------- */
  const docCard = (d, tag = "a") => {
    const attrs = tag === "a" ? `href="doctors.html?doc=${encodeURIComponent(d.name)}"` : `type="button" data-doc="${esc(d.name)}"`;
    const ph = d.img
      ? `<img src="${d.img}" alt="Portrait of ${esc(d.name)}" loading="lazy">`
      : `<span class="mono" aria-hidden="true">${initials(d.name)}</span>`;
    return `<${tag} class="doc" ${attrs}>
      <div class="ph">${ph}</div>
      <h3>${esc(d.name)}</h3>
      <p class="role">${esc(d.role)}</p>
      <span class="dep">${deptName(d.dept)}</span>
    </${tag}>`;
  };

  /* ER live card (demo values drift gently) */
  const erCard = $(".er-card");
  if (erCard) {
    const timeEl = $("time", erCard), waitEl = $("[data-wait]", erCard), bedsEl = $("[data-beds]", erCard);
    let wait = 12, beds = 7;
    const tick = () => {
      const now = new Date();
      timeEl.textContent = now.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
      timeEl.dateTime = now.toISOString();
    };
    tick();
    setInterval(tick, 15000);
    setInterval(() => {
      wait = Math.max(6, Math.min(22, wait + Math.round(Math.random() * 4 - 2)));
      beds = Math.max(3, Math.min(11, beds + Math.round(Math.random() * 2 - 1)));
      waitEl.textContent = wait;
      bedsEl.textContent = beds;
    }, 6000);
  }

  /* ---------- Home ---------- */
  if (page === "home") {
    // Department explorer
    const list = $(".dept-list"), panel = $(".dept-panel");
    list.innerHTML = DEPARTMENTS.map(
      (d, i) => `<li${i === 0 ? ' class="open"' : ""}>
        <button role="tab" id="dt-${d.slug}" aria-selected="${i === 0}" aria-controls="dept-panel" data-i="${i}">
          <span class="n">${d.name}</span><span class="s">${d.short}</span>
          <span class="arrow">${icon.arrow}</span>
        </button>
        <div class="detail"><img src="${d.img}" alt="" loading="lazy"><p>${d.blurb}</p>
          <p style="margin-top:.75rem"><a class="link-u" href="departments.html#${d.slug}">More about ${d.name}</a></p></div>
      </li>`
    ).join("");
    const show = (i) => {
      const d = DEPARTMENTS[i];
      $$("button", list).forEach((b, j) => {
        b.setAttribute("aria-selected", i === j);
        b.parentElement.classList.toggle("open", i === j);
      });
      const fig = $("figure", panel);
      const old = $("img", fig);
      const img = new Image();
      img.alt = d.name;
      img.src = d.img;
      img.className = "out";
      fig.appendChild(img);
      const swap = () => requestAnimationFrame(() => {
        img.classList.remove("out");
        if (old) { old.classList.add("out"); setTimeout(() => old.remove(), 600); }
      });
      img.complete ? swap() : (img.onload = swap, img.onerror = swap);
      $("h3", panel).textContent = d.name;
      $("p", panel).textContent = d.blurb;
      $(".tags", panel).innerHTML = d.treats.map((t) => `<li>${t}</li>`).join("");
      $("a", panel).href = `departments.html#${d.slug}`;
      $("a", panel).textContent = `More about ${d.name}`;
    };
    let current = 0;
    list.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (b) { current = +b.dataset.i; show(current); }
    });
    list.addEventListener("mouseover", (e) => {
      const b = e.target.closest("button");
      if (b && +b.dataset.i !== current && matchMedia("(hover:hover) and (min-width:901px)").matches) {
        current = +b.dataset.i; show(current);
      }
    });
    show(0);
    DEPARTMENTS.forEach((d) => { const i = new Image(); i.src = d.img; });

    // Journey steps
    const steps = $$(".steps li"), bar = $(".progress i");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => en.isIntersecting && en.target.classList.add("on"));
        const on = steps.filter((s) => s.classList.contains("on")).length;
        bar.style.width = `${(on / steps.length) * 100}%`;
      },
      { rootMargin: "0px 0px -38% 0px" }
    );
    steps.forEach((s) => io.observe(s));

    // Doctors track
    $(".doc-track").innerHTML = DOCTORS.filter((d) => d.img).map((d) => docCard(d)).join("");

    // Facilities rail
    const rail = $(".fac-rail");
    rail.innerHTML =
      FACILITIES.map(
        (f) => `<article class="fac-card"><div class="ph"><img src="${f.img}" alt="${f.name}" loading="lazy"></div>
          <h3>${f.name}</h3><p>${f.text}</p></article>`
      ).join("") +
      `<div class="fac-end"><p>Everything a hospital stay needs, in one building on Riverside Road.</p>
        <a class="btn btn-light" href="facilities.html">See all facilities</a></div>`;
    const pinFac = () => {
      if (!hasGsap || innerWidth < 900) { $(".fac").classList.add("no-pin"); return; }
      const dist = () => rail.scrollWidth - innerWidth;
      gsap.to(rail, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: { trigger: ".fac-pin", start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true },
      });
    };
    pinFac();

    // Stories
    let si = 0;
    const qa = $(".quote-anim");
    const renderStory = () => {
      const s = STORIES[si];
      $(".quote").textContent = s.quote;
      $(".quote-by b").textContent = s.who;
      $(".quote-by span").textContent = s.what;
      $(".q-ctrl .count").textContent = `${si + 1} of ${STORIES.length}`;
    };
    const go = (dir) => {
      qa.classList.add("hide");
      setTimeout(() => { si = (si + dir + STORIES.length) % STORIES.length; renderStory(); qa.classList.remove("hide"); }, reduce ? 0 : 380);
    };
    $(".q-prev").addEventListener("click", () => go(-1));
    $(".q-next").addEventListener("click", () => go(1));
    renderStory();

    // Packages
    $(".pk-grid").innerHTML = PACKAGES.map(
      (p) => `<article class="pk${p.featured ? " featured" : ""}">
        ${p.featured ? '<span class="flag">Most booked</span>' : ""}
        <h3>${p.name}</h3><p class="for">${p.for}</p>
        <p class="price"><sup>₹</sup>${p.price}</p>
        <ul>${p.items.map((i) => `<li>${icon.check}<span>${i}</span></li>`).join("")}</ul>
        <a class="btn ${p.featured ? "btn-amber" : "btn-primary"}" href="contact.html?package=${encodeURIComponent(p.name)}">Book this check</a>
      </article>`
    ).join("");

    // Finder
    $(".finder").addEventListener("submit", (e) => {
      e.preventDefault();
      const q = $("#finder-q").value.trim();
      location.href = "doctors.html" + (q ? `?q=${encodeURIComponent(q)}` : "");
    });

    // Hero entrance — the one orchestrated moment
    if (hasGsap) {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".hero h1 .line > span", { yPercent: 110, duration: 1.3, stagger: 0.09 })
        .from(".hero-photo", { clipPath: "inset(100% 0% 0% 0% round 220px 220px 28px 28px)", duration: 1.6 }, 0.15)
        .from(".hero-photo img", { scale: 1.25, duration: 2 }, 0.15)
        .from(".hero-copy .lede, .hero-actions, .finder", { opacity: 0, y: 20, duration: 1, stagger: 0.08 }, 0.55)
        .from(".er-card", { opacity: 0, y: 30, duration: 1.1 }, 0.9);
    }
  }

  /* ---------- Departments page ---------- */
  if (page === "departments") {
    $(".dept-index").innerHTML = DEPARTMENTS.map((d) => `<a href="#${d.slug}">${d.name}</a>`).join("");
    $(".dept-rows").innerHTML = DEPARTMENTS.map((d) => {
      const leads = DOCTORS.filter((x) => x.dept === d.slug);
      return `<article class="dept-row" id="${d.slug}">
        <div class="ph" data-parallax><img src="${d.img}" alt="${d.name}" loading="lazy"></div>
        <div class="reveal">
          <h2>${d.name}</h2><p class="short">${d.short}</p>
          <p class="blurb">${d.blurb}</p>
          <ul class="tags">${d.treats.map((t) => `<li>${t}</li>`).join("")}</ul>
          ${leads.length ? `<p class="leads small">Led by ${leads.map((l) => `<a href="doctors.html?doc=${encodeURIComponent(l.name)}">${l.name}</a>`).join(" and ")}</p>` : ""}
          <div class="dept-actions" style="margin-top:1.75rem">
            <a class="btn btn-primary" href="contact.html?dept=${d.slug}">Book in ${d.name}</a>
            <a class="link-u" href="doctors.html?dept=${d.slug}">See the doctors</a>
          </div>
        </div></article>`;
    }).join("");
  }

  /* ---------- Doctors page ---------- */
  if (page === "doctors") {
    const grid = $(".doc-grid"), q = $("#q"), sel = $("#dept"), count = $(".filters .count");
    sel.innerHTML = `<option value="">All departments</option>` + DEPARTMENTS.map((d) => `<option value="${d.slug}">${d.name}</option>`).join("");
    const params = new URLSearchParams(location.search);
    q.value = params.get("q") || "";
    sel.value = params.get("dept") || "";
    const render = () => {
      const term = q.value.trim().toLowerCase();
      const res = DOCTORS.filter((d) =>
        (!sel.value || d.dept === sel.value) &&
        (!term || [d.name, d.role, deptName(d.dept), d.edu].join(" ").toLowerCase().includes(term))
      );
      count.textContent = `${res.length} ${res.length === 1 ? "doctor" : "doctors"}`;
      grid.innerHTML = res.length
        ? res.map((d) => docCard(d, "button")).join("")
        : `<div class="empty" style="grid-column:1/-1"><p>No doctors match “${esc(q.value)}”. Try a department name such as heart or kidney.</p>
           <button class="btn btn-ghost" type="button" data-clear>Clear filters</button></div>`;
    };
    q.addEventListener("input", render);
    sel.addEventListener("change", render);
    grid.addEventListener("click", (e) => {
      if (e.target.closest("[data-clear]")) { q.value = ""; sel.value = ""; render(); q.focus(); return; }
      const b = e.target.closest("[data-doc]");
      if (b) openProfile(b.dataset.doc);
    });
    render();

    const dlg = $("dialog.profile");
    function openProfile(name) {
      const d = DOCTORS.find((x) => x.name === name);
      if (!d) return;
      dlg.innerHTML = `<button class="close-x" aria-label="Close profile">${icon.close}</button>
        <div class="profile-inner">
          <div class="ph">${d.img ? `<img src="${d.img}" alt="Portrait of ${esc(d.name)}">` : `<span class="mono" aria-hidden="true">${initials(d.name)}</span>`}</div>
          <div class="info">
            <h2>${esc(d.name)}</h2><p class="role">${esc(d.role)}</p>
            <dl>
              <dt>Department</dt><dd>${deptName(d.dept)}</dd>
              <dt>Experience</dt><dd>${d.exp} years</dd>
              <dt>Qualifications</dt><dd>${esc(d.edu)}</dd>
              <dt>Clinic days</dt><dd>${d.days}</dd>
              <dt>Languages</dt><dd>${d.langs}</dd>
              <dt>Consultation</dt><dd>₹${d.exp > 15 ? "1,500" : "1,000"}, in person or video</dd>
            </dl>
            <a class="btn btn-primary" href="contact.html?doc=${encodeURIComponent(d.name)}">Book with ${esc(d.name.replace("Dr. ", "Dr "))}</a>
          </div>
        </div>`;
      $(".close-x", dlg).addEventListener("click", () => dlg.close());
      dlg.showModal();
      lenis?.stop();
    }
    dlg.addEventListener("close", () => lenis?.start());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    if (params.get("doc")) openProfile(params.get("doc"));
  }

  /* ---------- Facilities page ---------- */
  if (page === "facilities") {
    $(".fac-list").innerHTML = FACILITIES.map(
      (f) => `<article class="fac-item reveal"><div class="ph"><img src="${f.img}" alt="${f.name}" loading="lazy"></div>
        <h3>${f.name}</h3><p>${f.text}</p></article>`
    ).join("");
  }

  /* ---------- Booking page ---------- */
  if (page === "contact") {
    const form = $("#book"), sets = $$("fieldset", form), bars = $$(".form-steps span");
    const deptSel = $("#f-dept"), docSel = $("#f-doc"), date = $("#f-date");
    deptSel.innerHTML = `<option value="">Choose a department</option>` +
      DEPARTMENTS.map((d) => `<option value="${d.slug}">${d.name}</option>`).join("") +
      `<option value="checkup">Preventive health check</option>`;
    const fillDocs = () => {
      const list = DOCTORS.filter((d) => d.dept === deptSel.value);
      docSel.innerHTML = `<option value="">First available doctor</option>` + list.map((d) => `<option>${d.name}</option>`).join("");
    };
    deptSel.addEventListener("change", fillDocs);
    fillDocs();

    const t = new Date(); t.setDate(t.getDate() + 1);
    date.min = t.toISOString().slice(0, 10);
    date.value = date.min;

    const p = new URLSearchParams(location.search);
    if (p.get("dept")) { deptSel.value = p.get("dept"); fillDocs(); }
    if (p.get("doc")) {
      const d = DOCTORS.find((x) => x.name === p.get("doc"));
      if (d) { deptSel.value = d.dept; fillDocs(); docSel.value = d.name; }
    }
    if (p.get("package")) { deptSel.value = "checkup"; fillDocs(); $("#f-notes").value = `Package: ${p.get("package")}`; }

    let step = 0;
    const setStep = (n) => {
      step = n;
      sets.forEach((f, i) => (f.hidden = i !== n));
      bars.forEach((b, i) => b.classList.toggle("on", i <= n));
      $(".f-back").hidden = n === 0;
      $(".f-next").textContent = n === sets.length - 1 ? "Confirm booking" : "Continue";
      const first = $("input, select", sets[n]);
      if (first && n > 0) first.focus();
    };
    const validate = () => {
      let ok = true;
      $$("[required]", sets[step]).forEach((el) => {
        const field = el.closest(".field");
        let msg = "";
        if (el.type === "radio") {
          if (!$(`input[name="${el.name}"]:checked`, form)) msg = "Choose a time slot.";
        } else if (!el.value.trim()) msg = `Enter ${el.dataset.label || "this field"}.`;
        else if (el.type === "tel" && !/^[0-9+\s-]{10,15}$/.test(el.value.trim())) msg = "Enter a 10-digit mobile number.";
        else if (el.type === "email" && !/^\S+@\S+\.\S+$/.test(el.value)) msg = "Enter an email address like name@example.com.";
        if (field) {
          field.classList.toggle("invalid", !!msg);
          const err = $(".err", field);
          if (err) err.textContent = msg;
        }
        if (msg) ok = false;
      });
      return ok;
    };
    $(".f-back").addEventListener("click", () => setStep(step - 1));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validate()) { $(".invalid input, .invalid select", form)?.focus(); return; }
      if (step < sets.length - 1) return setStep(step + 1);
      const fd = new FormData(form);
      const dname = deptSel.value === "checkup" ? "Preventive health check" : deptName(deptSel.value);
      const ref = "NH-" + Math.random().toString(36).slice(2, 7).toUpperCase();
      const when = new Date(fd.get("date")).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
      $(".form-card").innerHTML = `<div class="confirm" role="status">
        <div class="tick">${icon.check}</div>
        <h2>Appointment requested</h2>
        <p class="small" style="margin-top:.5rem">We have sent the details to ${esc(fd.get("phone"))}. Our desk will call to confirm within 30 minutes during clinic hours.</p>
        <dl><dt>Reference</dt><dd>${ref}</dd>
          <dt>Patient</dt><dd>${esc(fd.get("name"))}</dd>
          <dt>Department</dt><dd>${dname}</dd>
          <dt>Doctor</dt><dd>${esc(fd.get("doctor") || "First available doctor")}</dd>
          <dt>When</dt><dd>${when}, ${esc(fd.get("slot"))}</dd></dl>
        <p class="small">Please arrive 15 minutes early with a photo ID and any previous reports.</p>
        <p style="margin-top:1.5rem"><a class="btn btn-primary" href="index.html">Back to home</a></p></div>`;
      $(".form-card").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    });
    setStep(0);
  }

  /* ---------- Shared scroll effects ---------- */
  const reveals = $$(".reveal");
  if (reduce || !("IntersectionObserver" in window)) reveals.forEach((r) => r.classList.add("in"));
  else {
    const ro = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); } }),
      { rootMargin: "0px 0px -10% 0px" }
    );
    reveals.forEach((r) => ro.observe(r));
  }

  if (hasGsap) {
    $$("[data-parallax]").forEach((el) => {
      const img = $("img", el);
      gsap.fromTo(img, { yPercent: -14 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    });
    // Images finishing loading can change layout; keep pin math in sync.
    addEventListener("load", () => ScrollTrigger.refresh());
  }
})();
