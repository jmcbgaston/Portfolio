(function () {
	'use strict';

	// Footer year.
	var yearEl = document.getElementById('year');
	if (yearEl) yearEl.textContent = new Date().getFullYear();

	// Mobile nav toggle.
	var toggle = document.getElementById('nav-toggle');
	var nav = document.getElementById('primary-nav');

	if (toggle && nav) {
		var closeNav = function () {
			toggle.setAttribute('aria-expanded', 'false');
			nav.setAttribute('data-open', 'false');
		};

		toggle.addEventListener('click', function () {
			var isOpen = toggle.getAttribute('aria-expanded') === 'true';
			toggle.setAttribute('aria-expanded', String(!isOpen));
			nav.setAttribute('data-open', String(!isOpen));
		});

		nav.querySelectorAll('a').forEach(function (link) {
			link.addEventListener('click', closeNav);
		});

		document.addEventListener('keydown', function (event) {
			if (event.key === 'Escape') closeNav();
		});
	}

	// Highlight the nav link for the section currently in view.
	var sections = document.querySelectorAll('main [id]');
	var navLinks = document.querySelectorAll('.nav-link[href^="#"]');

	if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
		var observer = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (!entry.isIntersecting) return;
				navLinks.forEach(function (link) {
					link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
				});
			});
		}, { rootMargin: '-45% 0px -50% 0px' });

		sections.forEach(function (section) { observer.observe(section); });
	}
})();
