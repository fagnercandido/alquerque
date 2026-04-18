/* Alquerque landing — small UX helpers */
(function () {
  // Smooth-scroll for in-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = this.getAttribute('href');
      if (id.length > 1) {
        var target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // Privacy/Support: language tabs (client-side)
  var tabsContainer = document.querySelector('.lang-tabs[data-doc-tabs]');
  if (tabsContainer) {
    var tabs = tabsContainer.querySelectorAll('a');
    var panels = document.querySelectorAll('.doc-lang');
    function activate(code) {
      tabs.forEach(function (t) {
        t.classList.toggle('active', t.getAttribute('data-lang') === code);
      });
      panels.forEach(function (p) {
        p.classList.toggle('active', p.getAttribute('data-lang') === code);
      });
      try { localStorage.setItem('alq-doc-lang', code); } catch (e) {}
      if (history.replaceState) {
        history.replaceState(null, '', '#' + code);
      }
    }
    tabs.forEach(function (t) {
      t.addEventListener('click', function (e) {
        e.preventDefault();
        activate(t.getAttribute('data-lang'));
      });
    });
    // Initial selection: url hash -> localStorage -> browser -> default
    var initial = (location.hash || '').replace('#', '');
    if (!initial) {
      try { initial = localStorage.getItem('alq-doc-lang') || ''; } catch (e) {}
    }
    if (!initial) {
      var b = (navigator.language || 'en').slice(0, 2).toLowerCase();
      if (['en','pt','es','fr','de'].indexOf(b) !== -1) initial = b;
    }
    if (!initial) initial = 'en';
    activate(initial);
  }

  // Reveal-on-scroll for feature/character cards
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = 1;
          entry.target.style.transform = 'translateY(0)';
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.feature, .char, .timeline-item').forEach(function (el) {
      el.style.opacity = 0;
      el.style.transform = 'translateY(18px)';
      el.style.transition = 'opacity .6s ease, transform .6s ease';
      io.observe(el);
    });
  }
})();
