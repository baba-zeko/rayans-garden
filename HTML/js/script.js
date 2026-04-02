document.addEventListener("DOMContentLoaded", () => {
  applySavedAccessibilitySettings();
  insertSiteChrome();
  initAccessibilityControls();
  initMobileNav();
  setActiveNavLink();
  initProductPage();
  initAccordion();
  initPoll();
  initAdviceChat();
  initCompetitionForm();
  initContactForm();
});

function insertSiteChrome() {
  const headerHost = document.querySelector("[data-site-header]");
  const footerHost = document.querySelector("[data-site-footer]");

  if (headerHost) {
    headerHost.innerHTML = `
      <header class="site-header">
        <div class="container header-inner">
          <div class="header-start">
            <a class="brand" href="index.html" aria-label="الانتقال إلى الصفحة الرئيسية لموقع Rayan's Garden">
              <span class="brand-mark" aria-hidden="true">R</span>
              <span>
                <strong>Rayan's Garden</strong>
                <small>صناديق زراعية وخدمات بسيطة للمبتدئين</small>
              </span>
            </a>
          </div>
          <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">
            <span class="sr-only">فتح أو إغلاق قائمة التنقل</span>
            <span class="nav-toggle-box" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
          <nav class="site-nav" id="site-nav" aria-label="التنقل الرئيسي">
            <ul>
              <li><a href="index.html">الرئيسية</a></li>
              <li><a href="about.html">من نحن</a></li>
              <li><a href="products.html">المنتجات</a></li>
              <li><a href="services.html">الخدمات</a></li>
              <li><a href="advice.html">النصائح</a></li>
              <li><a href="competition.html">المسابقة</a></li>
              <li><a href="contact.html">تواصل معنا</a></li>
            </ul>
          </nav>
          <div class="accessibility-menu">
            <button class="accessibility-toggle" type="button" aria-expanded="false" aria-controls="accessibility-panel" aria-label="إمكانية الوصول">
              <span aria-hidden="true">♿</span>
            </button>
            <div class="accessibility-panel" id="accessibility-panel" hidden>
              <p class="accessibility-title">إمكانية الوصول</p>
              <div class="accessibility-controls">
                <button class="accessibility-action" type="button" data-font-action="increase">تكبير النص</button>
                <button class="accessibility-action" type="button" data-font-action="decrease">تصغير النص</button>
                <button class="accessibility-action" type="button" data-theme-toggle>الوضع الداكن</button>
              </div>
              <p class="accessibility-note" data-accessibility-status aria-live="polite"></p>
            </div>
          </div>
        </div>
      </header>
    `;
  }

  if (footerHost) {
    footerHost.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <section>
              <h2>Rayan's Garden</h2>
              <p>موقع بسيط يساعد المبتدئين والهواة على اختيار الصندوق المناسب والوصول إلى نصائح وخدمات زراعية واضحة.</p>
            </section>
            <section>
              <h3>روابط سريعة</h3>
              <ul>
                <li><a href="about.html">من نحن</a></li>
                <li><a href="products.html">المنتجات</a></li>
                <li><a href="services.html">الخدمات</a></li>
                <li><a href="contact.html">تواصل معنا</a></li>
              </ul>
            </section>
            <section>
              <h3>التواصل</h3>
              <ul>
                <li><a href="mailto:info@rayansgarden.example">info@rayansgarden.example</a></li>
                <li><a href="tel:+441603555845">+44 1603 555 845</a></li>
                <li>الصناديق المخصصة تحتاج إلى تواصل مباشر مع الفريق.</li>
              </ul>
            </section>
          </div>
          <div class="footer-note">
            <p>واجهة مختصرة وواضحة مناسبة لمشروع دراسي بسيط.</p>
          </div>
        </div>
      </footer>
    `;
  }
}

const ACCESSIBILITY_KEYS = {
  fontScale: "rayansGardenFontScale",
  theme: "rayansGardenTheme"
};

const FONT_SCALE_MIN = 90;
const FONT_SCALE_MAX = 120;
const FONT_SCALE_STEP = 10;

function applySavedAccessibilitySettings() {
  const savedScale = readStoredNumber(ACCESSIBILITY_KEYS.fontScale, 100);
  const savedTheme = readStoredValue(ACCESSIBILITY_KEYS.theme, "light");

  setFontScale(savedScale, false);
  setTheme(savedTheme, false);
}

function initAccessibilityControls() {
  const menu = document.querySelector(".accessibility-menu");
  const toggle = document.querySelector(".accessibility-toggle");
  const panel = document.getElementById("accessibility-panel");

  if (!menu || !toggle || !panel) {
    return;
  }

  const increaseButton = panel.querySelector('[data-font-action="increase"]');
  const decreaseButton = panel.querySelector('[data-font-action="decrease"]');
  const themeButton = panel.querySelector("[data-theme-toggle]");

  updateAccessibilityPanelState(panel);

  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    panel.hidden = expanded;
  });

  panel.addEventListener("click", (event) => {
    event.stopPropagation();
  });

  if (increaseButton) {
    increaseButton.addEventListener("click", () => {
      const currentScale = readStoredNumber(ACCESSIBILITY_KEYS.fontScale, 100);
      setFontScale(currentScale + FONT_SCALE_STEP);
      updateAccessibilityPanelState(panel);
    });
  }

  if (decreaseButton) {
    decreaseButton.addEventListener("click", () => {
      const currentScale = readStoredNumber(ACCESSIBILITY_KEYS.fontScale, 100);
      setFontScale(currentScale - FONT_SCALE_STEP);
      updateAccessibilityPanelState(panel);
    });
  }

  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const currentTheme = readStoredValue(ACCESSIBILITY_KEYS.theme, "light");
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      setTheme(nextTheme);
      updateAccessibilityPanelState(panel);
    });
  }

  document.addEventListener("click", () => {
    closeAccessibilityPanel(toggle, panel);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeAccessibilityPanel(toggle, panel);
    }
  });
}

function updateAccessibilityPanelState(panel) {
  const status = panel.querySelector("[data-accessibility-status]");
  const increaseButton = panel.querySelector('[data-font-action="increase"]');
  const decreaseButton = panel.querySelector('[data-font-action="decrease"]');
  const themeButton = panel.querySelector("[data-theme-toggle]");

  const currentScale = readStoredNumber(ACCESSIBILITY_KEYS.fontScale, 100);
  const currentTheme = readStoredValue(ACCESSIBILITY_KEYS.theme, "light");

  if (status) {
    status.textContent = `حجم النص الحالي: ${currentScale}%`;
  }

  if (increaseButton) {
    increaseButton.disabled = currentScale >= FONT_SCALE_MAX;
  }

  if (decreaseButton) {
    decreaseButton.disabled = currentScale <= FONT_SCALE_MIN;
  }

  if (themeButton) {
    themeButton.textContent = currentTheme === "dark" ? "الوضع الفاتح" : "الوضع الداكن";
  }
}

function closeAccessibilityPanel(toggle, panel) {
  toggle.setAttribute("aria-expanded", "false");
  panel.hidden = true;
}

function setFontScale(scale, persist = true) {
  const nextScale = Math.max(FONT_SCALE_MIN, Math.min(FONT_SCALE_MAX, Number(scale) || 100));
  document.documentElement.style.fontSize = `${nextScale}%`;

  if (persist) {
    writeStoredValue(ACCESSIBILITY_KEYS.fontScale, String(nextScale));
  }

  return nextScale;
}

function setTheme(mode, persist = true) {
  const nextMode = mode === "dark" ? "dark" : "light";
  document.body.classList.toggle("theme-dark", nextMode === "dark");

  if (persist) {
    writeStoredValue(ACCESSIBILITY_KEYS.theme, nextMode);
  }
}

function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");

  if (!toggle || !nav) {
    return;
  }

  const closeNav = () => {
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("is-open", !expanded);
    document.body.classList.toggle("menu-open", !expanded);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeNav();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) {
      closeNav();
    }
  });
}

function setActiveNavLink() {
  const currentFile = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".site-nav a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentFile || (currentFile === "product.html" && href === "products.html")) {
      link.setAttribute("aria-current", "page");
    }
  });
}

function initProductPage() {
  const host = document.querySelector("[data-product-page]");

  if (!host) {
    return;
  }

  const products = {
    oddbox: {
      name: "أود بوكس",
      summary: "صندوق أسبوعي مناسب لمن يحب تجربة خضروات غير معتادة مع دعم بسيط للمبتدئين.",
      frequency: "شحن أسبوعي",
      includes: [
        "خضروات غير معتادة تم رفضها من بعض المتاجر الكبرى.",
        "بذور خضروات للزراعة المنزلية.",
        "فكرة واضحة لمن يريد تنوعاً أسبوعياً."
      ],
      suitable: "مناسب للمبتدئين ومحبي زراعة الخضروات في مساحات صغيرة أو متوسطة."
    },
    flourish: {
      name: "فلوريش",
      summary: "صندوق موسمي هادئ يصل أربع مرات في السنة ويجمع بين الزراعة والعناية اليومية.",
      frequency: "أربع مرات في السنة",
      includes: [
        "بذور مع صواني للبدء بشكل منظم.",
        "مرش ماء بسيط للاستخدام اليومي.",
        "صابون يدوي غير مجرب على الحيوانات."
      ],
      suitable: "مناسب لمن يفضل وتيرة أبطأ وتجربة مرتبة على مدار السنة."
    },
    cottage: {
      name: "كوتيدج",
      summary: "صندوق شهري يساعد على زراعة الزهور البرية وتنظيم المساحات الصغيرة بطريقة سهلة.",
      frequency: "صندوق شهري",
      includes: [
        "بذور زهور برية.",
        "بطاقات حقائق ومعلومات قصيرة.",
        "علامات للبذور وخيط للتنظيم."
      ],
      suitable: "مناسب للهواة والمبتدئين الذين يريدون نتائج جميلة بخطوات بسيطة."
    }
  };

  const params = new URLSearchParams(window.location.search);
  const key = params.get("box") || "oddbox";
  const product = products[key] || products.oddbox;

  const title = document.getElementById("product-title");
  const summary = document.getElementById("product-summary");
  const frequency = document.getElementById("product-frequency");
  const suitable = document.getElementById("product-suitable");
  const includes = document.getElementById("product-includes");
  const cta = document.getElementById("product-cta-label");

  if (title) {
    title.textContent = product.name;
  }

  if (summary) {
    summary.textContent = product.summary;
  }

  if (frequency) {
    frequency.textContent = product.frequency;
  }

  if (suitable) {
    suitable.textContent = product.suitable;
  }

  if (cta) {
    cta.textContent = `اطلب معلومات عن ${product.name}`;
  }

  if (includes) {
    includes.innerHTML = "";
    product.includes.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      includes.appendChild(li);
    });
  }

  document.title = `Rayan's Garden | ${product.name}`;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) {
    meta.setAttribute("content", `${product.name} من Rayan's Garden: ${product.summary}`);
  }
}

function initAccordion() {
  const items = document.querySelectorAll(".accordion-item");

  if (!items.length) {
    return;
  }

  items.forEach((item) => {
    const button = item.querySelector(".accordion-trigger");
    const panel = item.querySelector(".accordion-panel");
    const icon = item.querySelector("[data-accordion-icon]");

    if (!button || !panel) {
      return;
    }

    button.addEventListener("click", () => {
      const expanded = button.getAttribute("aria-expanded") === "true";

      items.forEach((other) => {
        const otherButton = other.querySelector(".accordion-trigger");
        const otherPanel = other.querySelector(".accordion-panel");
        const otherIcon = other.querySelector("[data-accordion-icon]");

        if (otherButton && otherPanel) {
          otherButton.setAttribute("aria-expanded", "false");
          otherPanel.hidden = true;
        }

        if (otherIcon) {
          otherIcon.textContent = "+";
        }
      });

      if (!expanded) {
        button.setAttribute("aria-expanded", "true");
        panel.hidden = false;
        if (icon) {
          icon.textContent = "−";
        }
      }
    });
  });
}

function initPoll() {
  const form = document.getElementById("seasonal-poll-form");
  const results = document.querySelector("[data-poll-results]");
  const error = document.querySelector("[data-poll-error]");

  if (!form || !results) {
    return;
  }

  const storageKey = "rayansGardenPoll";
  const baseVotes = {
    "إرشادات البيوت الزجاجية": 4,
    "أفكار لصيانة سهلة": 3,
    "نباتات مناسبة للمبتدئين": 5
  };

  const votes = { ...baseVotes, ...readStoredObject(storageKey) };

  renderPollResults(results, votes);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const selected = form.querySelector("input[name='poll-topic']:checked");

    if (!selected) {
      if (error) {
        error.textContent = "يرجى اختيار خيار قبل إرسال التصويت.";
      }
      return;
    }

    if (error) {
      error.textContent = "";
    }

    votes[selected.value] = (votes[selected.value] || 0) + 1;
    writeStoredValue(storageKey, JSON.stringify(votes));
    renderPollResults(results, votes);
    form.reset();
  });
}

function renderPollResults(container, votes) {
  const total = Object.values(votes).reduce((sum, count) => sum + count, 0);
  container.innerHTML = "";

  Object.entries(votes).forEach(([label, count]) => {
    const percentage = total ? Math.round((count / total) * 100) : 0;
    const card = document.createElement("div");
    card.className = "poll-result";
    card.innerHTML = `
      <div class="poll-result-head">
        <span>${label}</span>
        <span>${percentage}%</span>
      </div>
      <div class="poll-bar" aria-hidden="true"><span style="width: ${percentage}%"></span></div>
    `;
    container.appendChild(card);
  });
}

function initAdviceChat() {
  const form = document.querySelector("[data-chat-form]");
  const input = document.getElementById("chat-message");
  const log = document.querySelector("[data-chat-log]");

  if (!form || !input || !log) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const question = input.value.trim();

    if (question.length < 2) {
      return;
    }

    appendChatMessage(log, question, "user");
    input.value = "";

    window.setTimeout(() => {
      appendChatMessage(log, buildReply(question), "assistant");
    }, 300);
  });
}

function appendChatMessage(log, message, role) {
  const item = document.createElement("div");
  item.className = `chat-message ${role}`;
  item.textContent = message;
  log.appendChild(item);
  log.scrollTop = log.scrollHeight;
}

function buildReply(question) {
  const text = question.toLowerCase();

  if (text.includes("بيت") || text.includes("زجاج")) {
    return "احرص على التهوية اليومية داخل البيت الزجاجي، ولا تكثر من الماء في المساحات المغلقة.";
  }

  if (text.includes("ماء") || text.includes("ري")) {
    return "الأفضل هو الري المنتظم عند جفاف سطح التربة، بدلاً من كميات صغيرة متكررة جداً.";
  }

  if (text.includes("بذور") || text.includes("زراعة")) {
    return "ابدأ بعدد قليل من البذور، واستخدم بطاقة تعريف لكل وعاء حتى تتابع التقدم بسهولة.";
  }

  return "ابدأ بخطوات بسيطة، واختر صندوقاً يناسب وقتك ومساحة الزراعة المتوفرة لديك.";
}

function initCompetitionForm() {
  const form = document.querySelector("[data-form='competition']");
  if (!form) {
    return;
  }

  attachClearHandlers(form);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearFormSuccess(form);

    const nameInput = form.querySelector("#entry-name");
    const emailInput = form.querySelector("#entry-email");
    const photoInput = form.querySelector("#entry-photo");
    const descriptionInput = form.querySelector("#entry-description");

    const valid = [
      validateName(nameInput, "يرجى كتابة الاسم الكامل."),
      validateEmail(emailInput),
      validateFile(photoInput, "يرجى اختيار صورة للمسابقة."),
      validateMinLength(descriptionInput, 10, "يرجى كتابة وصف قصير لا يقل عن 10 أحرف.")
    ].every(Boolean);

    if (!valid) {
      return;
    }

    showFormSuccess(form, "تم إرسال المشاركة بنجاح.");
    form.reset();
  });
}

function initContactForm() {
  const form = document.querySelector("[data-form='contact']");
  if (!form) {
    return;
  }

  attachClearHandlers(form);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearFormSuccess(form);

    const nameInput = form.querySelector("#contact-name");
    const emailInput = form.querySelector("#contact-email");
    const messageInput = form.querySelector("#contact-message");

    const valid = [
      validateName(nameInput, "يرجى كتابة الاسم الكامل."),
      validateEmail(emailInput),
      validateMinLength(messageInput, 10, "يرجى كتابة رسالة لا تقل عن 10 أحرف.")
    ].every(Boolean);

    if (!valid) {
      return;
    }

    showFormSuccess(form, "تم إرسال الرسالة بنجاح.");
    form.reset();
  });
}

function attachClearHandlers(form) {
  form.querySelectorAll("input, textarea, select").forEach((field) => {
    const eventName = field.type === "file" || field.tagName === "SELECT" ? "change" : "input";
    field.addEventListener(eventName, () => {
      clearFieldError(field);
      clearFormSuccess(form);
    });
  });
}

function validateName(input, message) {
  if (!input || input.value.trim().length < 2) {
    showFieldError(input, message);
    return false;
  }
  clearFieldError(input);
  return true;
}

function validateEmail(input) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!input || !pattern.test(input.value.trim())) {
    showFieldError(input, "يرجى كتابة بريد إلكتروني صحيح.");
    return false;
  }
  clearFieldError(input);
  return true;
}

function validateFile(input, message) {
  if (!input || !input.files || !input.files.length) {
    showFieldError(input, message);
    return false;
  }
  clearFieldError(input);
  return true;
}

function validateMinLength(input, minLength, message) {
  if (!input || input.value.trim().length < minLength) {
    showFieldError(input, message);
    return false;
  }
  clearFieldError(input);
  return true;
}

function showFieldError(input, message) {
  if (!input) {
    return;
  }

  const container = input.closest(".form-group");
  const error = container ? container.querySelector(".field-error") : null;

  if (error) {
    error.textContent = message;
  }

  input.setAttribute("aria-invalid", "true");
}

function clearFieldError(input) {
  if (!input) {
    return;
  }

  const container = input.closest(".form-group");
  const error = container ? container.querySelector(".field-error") : null;

  if (error) {
    error.textContent = "";
  }

  input.removeAttribute("aria-invalid");
}

function showFormSuccess(form, message) {
  const success = form.querySelector(".form-success");
  if (success) {
    success.hidden = false;
    success.textContent = message;
  }
}

function clearFormSuccess(form) {
  const success = form.querySelector(".form-success");
  if (success) {
    success.hidden = true;
    success.textContent = "";
  }
}

function readStoredObject(key) {
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : {};
  } catch (error) {
    return {};
  }
}

function readStoredValue(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return value === null ? fallback : value;
  } catch (error) {
    return fallback;
  }
}

function readStoredNumber(key, fallback) {
  const value = Number(readStoredValue(key, fallback));
  return Number.isFinite(value) ? value : fallback;
}

function writeStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch (error) {
    // تجاهل فشل التخزين المحلي لأن الصفحة تظل قابلة للاستخدام.
  }
}