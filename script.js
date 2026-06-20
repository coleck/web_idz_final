// MOBILE MENU
const burger = document.getElementById('burger');
const mobileNav = document.getElementById('mobileNav');

burger?.addEventListener('click', () => {
  mobileNav.classList.toggle('is-open');
});

// SERVICE SLIDER
const serviceTrack = document.getElementById('serviceTrack');
const servicePrev = document.getElementById('servicePrev');
const serviceNext = document.getElementById('serviceNext');
const serviceDots = document.getElementById('serviceDots');
const slides = serviceTrack ? Array.from(serviceTrack.children) : [];
let serviceIndex = 0;

function renderDots() {
  if (!serviceDots) return;
  serviceDots.innerHTML = '';
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === serviceIndex ? ' is-active' : '');
    dot.type = 'button';
    dot.addEventListener('click', () => goToSlide(i));
    serviceDots.appendChild(dot);
  });
}

function updateSlider() {
  if (!serviceTrack) return;
  serviceTrack.style.transform = `translateX(-${serviceIndex * 100}%)`;
  renderDots();
}

function goToSlide(index) {
  serviceIndex = (index + slides.length) % slides.length;
  updateSlider();
}

servicePrev?.addEventListener('click', () => goToSlide(serviceIndex - 1));
serviceNext?.addEventListener('click', () => goToSlide(serviceIndex + 1));
updateSlider();

// FAQ ACCORDION
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach((item) => {
  const btn = item.querySelector('.faq-question');
  btn?.addEventListener('click', () => {
    const isOpen = item.classList.contains('is-open');
    faqItems.forEach((other) => other.classList.remove('is-open'));
    if (!isOpen) item.classList.add('is-open');
  });
});

// INTERACTIVE BEFORE / AFTER SLIDER
const comparison = document.getElementById('comparison');
const before = document.getElementById('comparisonBefore');
const divider = document.getElementById('comparisonDivider');
const handle = document.getElementById('comparisonHandle');
let dragging = false;
let currentPercent = 50;

function setComparison(percent) {
  currentPercent = Math.max(0, Math.min(100, percent));
  if (before) before.style.clipPath = `inset(0 ${100 - currentPercent}% 0 0)`;
  if (divider) divider.style.left = `${currentPercent}%`;
  if (handle) handle.style.left = `${currentPercent}%`;
}

function percentFromEvent(event) {
  if (!comparison) return 50;
  const rect = comparison.getBoundingClientRect();
  const x = event.clientX ?? (event.touches && event.touches[0] ? event.touches[0].clientX : rect.left + rect.width / 2);
  return ((x - rect.left) / rect.width) * 100;
}

function startDrag(event) {
  dragging = true;
  event.preventDefault();
  setComparison(percentFromEvent(event));
}

function moveDrag(event) {
  if (!dragging) return;
  setComparison(percentFromEvent(event));
}

function stopDrag() {
  dragging = false;
}

comparison?.addEventListener('pointerdown', startDrag);
window.addEventListener('pointermove', moveDrag);
window.addEventListener('pointerup', stopDrag);
comparison?.addEventListener('touchstart', startDrag, { passive: false });
window.addEventListener('touchmove', moveDrag, { passive: false });
window.addEventListener('touchend', stopDrag);

setComparison(50);

// TABS SWITCHER (Гигиена / Стрижки / Спа-уход)
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.tab-panel');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;

    // Убрать активный класс со всех табов и панелей
    tabs.forEach((t) => t.classList.remove('is-active'));
    panels.forEach((p) => p.classList.remove('is-active'));

    // Добавить активный класс на выбранный таб и панель
    tab.classList.add('is-active');
    const activePanel = document.querySelector(`.tab-panel[data-panel="${target}"]`);
    if (activePanel) activePanel.classList.add('is-active');
  });
});

// RADIO-BUTTONS (кнопки с data-radio-group)
document.querySelectorAll('[data-radio-group]').forEach((group) => {
  const buttons = group.querySelectorAll('.btn-radio');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      // Убрать active со всех кнопок в этой группе
      buttons.forEach((b) => b.classList.remove('active'));
      // Добавить active на нажатую
      btn.classList.add('active');
    });
  });
});

// ========================================
//  МОДАЛЬНОЕ ОКНО
// ========================================

(function() {
    const modal = document.getElementById('consultModal');
    const modalFormWrapper = document.getElementById('modalFormWrapper');
    const modalSuccess = document.getElementById('modalSuccess');
    const form = document.getElementById('consultForm');
    const cancelBtn = document.getElementById('formCancel');

    const openTriggers = document.querySelectorAll('.btn-pill, .hero-card__cta');

    function openModal() {
        modal.classList.add('is-open');
        document.body.style.overflow = 'hidden';

        // Сброс
        modalFormWrapper.style.display = 'block';
        modalSuccess.classList.remove('is-show');
        form.classList.remove('hidden');
        form.reset();

        // Установить сегодняшнюю дату
        const dateInput = document.getElementById('formDate');
        if (dateInput) {
            const today = new Date();
            const yyyy = today.getFullYear();
            const mm = String(today.getMonth() + 1).padStart(2, '0');
            const dd = String(today.getDate()).padStart(2, '0');
            dateInput.value = `${yyyy}-${mm}-${dd}`;
            dateInput.min = `${yyyy}-${mm}-${dd}`;
        }
    }

    function closeModal() {
        modal.classList.remove('is-open');
        document.body.style.overflow = '';
    }

    openTriggers.forEach(btn => {
        btn.addEventListener('click', openModal);
    });

    cancelBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', function(e) {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) {
            closeModal();
        }
    });

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Валидация
        const inputs = form.querySelectorAll('input, select');
        let allFilled = true;
        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.style.borderColor = '#e74c3c';
                allFilled = false;
            } else {
                input.style.borderColor = '';
            }
        });

        if (!allFilled) return;

        // Успех
        modalFormWrapper.style.display = 'none';
        modalSuccess.classList.add('is-show');

        setTimeout(closeModal, 2500);
    });

    // Убрать ошибки
    form.querySelectorAll('input, select').forEach(el => {
        el.addEventListener('input', function() {
            this.style.borderColor = '';
        });
        el.addEventListener('change', function() {
            this.style.borderColor = '';
        });
    });
})();