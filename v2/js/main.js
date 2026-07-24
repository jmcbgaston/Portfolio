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
	var sections = Array.prototype.slice.call(document.querySelectorAll('main [id]'));
	var navLinks = document.querySelectorAll('.nav-link[href^="#"]');
	var header = document.querySelector('.site-header');

	if (sections.length && navLinks.length) {
		var ticking = false;

		var setActive = function () {
			var headerH = header ? header.offsetHeight : 0;
			var atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;

			var current = null;
			sections.forEach(function (section) {
				if (atBottom || section.getBoundingClientRect().top <= headerH + 8) current = section;
			});

			navLinks.forEach(function (link) {
				link.classList.toggle('is-active', !!current && link.getAttribute('href') === '#' + current.id);
			});

			ticking = false;
		};

		window.addEventListener('scroll', function () {
			if (ticking) return;
			ticking = true;
			window.requestAnimationFrame(setActive);
		}, { passive: true });

		setActive();
	}
})();
