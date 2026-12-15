/**
 * 橄欖樹下 L'Olivier Brunch & Garden
 * 原生 JavaScript 互動功能：漢堡選單、平滑捲動、捲動淡入、菜單頁籤、FAQ 手風琴、訂位表單驗證
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initSmoothScroll();
  initScrollFadeIn();
  initMenuTabs();
  initFaqAccordion();
  initReservationForm();
});

/* 1. 手機版漢堡選單 */
function initMobileNav() {
  const toggleBtn = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  if (!toggleBtn || !nav) return;

  const closeMenu = () => {
    nav.classList.remove('is-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.setAttribute('aria-label', '開啟導覽選單');
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute('aria-label', isOpen ? '關閉導覽選單' : '開啟導覽選單');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu();
      toggleBtn.focus();
    }
  });
}

/* 2. 平滑捲動（避開固定導覽列遮擋） */
function initSmoothScroll() {
  const header = document.querySelector('.site-header');

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      const headerHeight = header ? header.offsetHeight : 0;
      const top = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight - 12;

      window.scrollTo({
        top: Math.max(0, top),
        behavior: 'smooth'
      });
    });
  });
}

/* 3. 捲動淡入動畫 */
function initScrollFadeIn() {
  const elements = document.querySelectorAll('.fade-in');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* 4. 菜單分類頁籤切換 */
function initMenuTabs() {
  const tabs = document.querySelectorAll('.menu-tab');
  const panels = document.querySelectorAll('.menu-panel');
  if (!tabs.length || !panels.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.dataset.target;

      tabs.forEach((btn) => {
        const isActive = btn === tab;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });

      panels.forEach((panel) => {
        const isMatch = panel.id === targetId;
        panel.classList.toggle('active', isMatch);
        panel.hidden = !isMatch;
      });
    });
  });
}

/* 5. 常見問題手風琴 */
function initFaqAccordion() {
  const questions = document.querySelectorAll('.faq-question');
  if (!questions.length) return;

  questions.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      const answer = btn.nextElementSibling;
      if (!answer) return;

      // 一次展開一題，保持閱讀整潔
      questions.forEach((otherBtn) => {
        if (otherBtn !== btn) {
          otherBtn.setAttribute('aria-expanded', 'false');
          if (otherBtn.nextElementSibling) {
            otherBtn.nextElementSibling.hidden = true;
          }
        }
      });

      btn.setAttribute('aria-expanded', String(!isExpanded));
      answer.hidden = isExpanded;
    });
  });
}

/* 6. 訂位表單前端驗證與成功訊息 */
function initReservationForm() {
  const form = document.getElementById('reservation-form');
  if (!form) return;

  const nameInput = document.getElementById('res-name');
  const phoneInput = document.getElementById('res-phone');
  const dateInput = document.getElementById('res-date');
  const timeInput = document.getElementById('res-time');
  const guestsInput = document.getElementById('res-guests');
  const seatingInput = document.getElementById('res-seating');
  const successBox = document.getElementById('form-success');
  const successDetail = document.getElementById('form-success-detail');

  // 設定最小可選日期為今日
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  const todayStr = `${yyyy}-${mm}-${dd}`;
  dateInput.min = todayStr;

  const setFieldError = (input, errorId, message) => {
    const errorEl = document.getElementById(errorId);
    if (message) {
      input.classList.add('is-invalid');
      if (errorEl) errorEl.textContent = message;
      return false;
    }
    input.classList.remove('is-invalid');
    if (errorEl) errorEl.textContent = '';
    return true;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    successBox.hidden = true;

    const nameVal = nameInput.value.trim();
    const phoneVal = phoneInput.value.trim();
    const dateVal = dateInput.value;
    const timeVal = timeInput.value;
    const guestsVal = guestsInput.value;

    let isValid = true;

    if (!nameVal) {
      isValid = setFieldError(nameInput, 'err-name', '請輸入訂位大名') && isValid;
    } else {
      setFieldError(nameInput, 'err-name', '');
    }

    const phonePattern = /^[0-9+\-\s()]{8,15}$/;
    if (!phoneVal) {
      isValid = setFieldError(phoneInput, 'err-phone', '請輸入聯絡電話') && isValid;
    } else if (!phonePattern.test(phoneVal)) {
      isValid = setFieldError(phoneInput, 'err-phone', '請輸入正確的電話格式（例如 0912-345-678）') && isValid;
    } else {
      setFieldError(phoneInput, 'err-phone', '');
    }

    if (!dateVal) {
      isValid = setFieldError(dateInput, 'err-date', '請選擇用餐日期') && isValid;
    } else if (dateVal < todayStr) {
      isValid = setFieldError(dateInput, 'err-date', '無法預約過去的日期') && isValid;
    } else {
      const selectedDate = new Date(`${dateVal}T00:00:00`);
      if (selectedDate.getDay() === 2) {
        isValid = setFieldError(dateInput, 'err-date', '每週二為花園休園公休日，請選擇其他日期') && isValid;
      } else {
        setFieldError(dateInput, 'err-date', '');
      }
    }

    if (!timeVal) {
      isValid = setFieldError(timeInput, 'err-time', '請選擇預約時段') && isValid;
    } else {
      setFieldError(timeInput, 'err-time', '');
    }

    if (!guestsVal) {
      isValid = setFieldError(guestsInput, 'err-guests', '請選擇用餐人數') && isValid;
    } else {
      setFieldError(guestsInput, 'err-guests', '');
    }

    if (!isValid) return;

    const seatingVal = seatingInput ? seatingInput.value : '皆可';
    successDetail.textContent = `親愛的 ${nameVal} 您好，我們已收到您於 ${dateVal} ${timeVal}（${guestsVal} 位，座位偏好：${seatingVal}）的預約申請，將盡快以電話 ${phoneVal} 與您確認座位保留！`;
    successBox.hidden = false;
    form.reset();
    dateInput.min = todayStr;
  });
}
