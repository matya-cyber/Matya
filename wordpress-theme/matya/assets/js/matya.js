(function () {
  'use strict';

  // Mobile drawer toggle
  var toggleBtn = document.querySelector('[data-toggle-menu]');
  var drawer = document.getElementById('matya-mobile-drawer');
  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', function () {
      var isOpen = drawer.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  // Search modal
  var searchModal = document.getElementById('matya-search-modal');
  var openSearchBtns = document.querySelectorAll('[data-open-search]');
  var closeSearchBtns = document.querySelectorAll('[data-close-search]');

  function openSearch() {
    if (!searchModal) return;
    searchModal.classList.add('open');
    var input = searchModal.querySelector('input[type="search"]');
    if (input) setTimeout(function () { input.focus(); }, 50);
  }
  function closeSearch() {
    if (!searchModal) return;
    searchModal.classList.remove('open');
  }

  openSearchBtns.forEach(function (btn) {
    btn.addEventListener('click', openSearch);
  });
  closeSearchBtns.forEach(function (btn) {
    btn.addEventListener('click', closeSearch);
  });
  if (searchModal) {
    searchModal.addEventListener('click', function (e) {
      if (e.target === searchModal) closeSearch();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSearch();
  });

  // Hero carousel navigation & pointer drag (RTL aware)
  var track = document.getElementById('matya-hero-carousel');
  var prevBtn = document.querySelector('[data-carousel-prev]');
  var nextBtn = document.querySelector('[data-carousel-next]');

  if (track) {
    var step = 360;
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        track.scrollBy({ left: step, behavior: 'smooth' });
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        track.scrollBy({ left: -step, behavior: 'smooth' });
      });
    }

    var isDown = false;
    var startX = 0;
    var scrollLeft = 0;
    track.addEventListener('mousedown', function (e) {
      isDown = true;
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
    });
    track.addEventListener('mouseleave', function () { isDown = false; });
    track.addEventListener('mouseup', function () { isDown = false; });
    track.addEventListener('mousemove', function (e) {
      if (!isDown) return;
      e.preventDefault();
      var x = e.pageX - track.offsetLeft;
      track.scrollLeft = scrollLeft - (x - startX) * 1.4;
    });
  }

  // Interactive Moroccan cities weather selector
  var citySelect = document.getElementById('matya-city-select');
  var weatherData = {
    casablanca: { temp: '23°', cond: 'صافٍ ومشمس', hum: '64%', wind: '16 كم/س', feel: '24°' },
    rabat: { temp: '22°', cond: 'غائم جزئياً', hum: '68%', wind: '14 كم/س', feel: '22°' },
    marrakech: { temp: '29°', cond: 'مشمس ودافئ', hum: '34%', wind: '11 كم/س', feel: '30°' },
    tangier: { temp: '20°', cond: 'نسيم بحري منعش', hum: '71%', wind: '22 كم/س', feel: '19°' },
    agadir: { temp: '25°', cond: 'صافٍ ومعتدل', hum: '58%', wind: '15 كم/س', feel: '25°' },
    fez: { temp: '26°', cond: 'مشمس', hum: '40%', wind: '10 كم/س', feel: '27°' }
  };

  if (citySelect) {
    citySelect.addEventListener('change', function () {
      var data = weatherData[citySelect.value];
      if (!data) return;
      var t = document.getElementById('matya-w-temp');
      var c = document.getElementById('matya-w-cond');
      var h = document.getElementById('matya-w-hum');
      var w = document.getElementById('matya-w-wind');
      var f = document.getElementById('matya-w-feel');
      if (t) t.textContent = data.temp;
      if (c) c.textContent = data.cond;
      if (h) h.textContent = data.hum;
      if (w) w.textContent = data.wind;
      if (f) f.textContent = data.feel;
    });
  }

  // Inline YouTube playlist switcher (full-length videos only)
  var ytIframe = document.getElementById('matya-main-yt-iframe');
  var ytTitle = document.getElementById('matya-yt-title');
  var ytDate = document.getElementById('matya-yt-date');
  var ytViews = document.getElementById('matya-yt-views');
  var playlistCards = document.querySelectorAll('[data-yt-id]');

  playlistCards.forEach(function (card) {
    card.addEventListener('click', function () {
      var id = card.getAttribute('data-yt-id');
      var title = card.getAttribute('data-yt-title') || '';
      var date = card.getAttribute('data-yt-date') || '';
      var views = card.getAttribute('data-yt-views') || '';
      if (ytIframe && id) {
        ytIframe.src = 'https://www.youtube.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0';
        ytIframe.title = title;
      }
      if (ytTitle) ytTitle.textContent = title;
      if (ytDate) ytDate.textContent = date;
      if (ytViews) ytViews.textContent = views;
    });
  });

  // Footer newsletter feedback (client-side confirmation)
  var newsletterForm = document.querySelector('[data-newsletter-form]');
  var newsletterMsg = document.querySelector('[data-newsletter-msg]');
  if (newsletterForm && newsletterMsg) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      newsletterMsg.style.display = 'block';
      newsletterForm.reset();
    });
  }
})();
