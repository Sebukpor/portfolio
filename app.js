/* ============================================================
   DIVINE SEBUKPOR — PORTFOLIO
   Interactive layer (vanilla JS, no dependencies)
   ============================================================ */

(function () {
    'use strict';

    document.documentElement.classList.add('js');

    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function $(selector, scope) { return (scope || document).querySelector(selector); }
    function $$(selector, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(selector)); }

    /* ────────────────────────────────────────────────
       1. THEME TOGGLE
       Persisted in localStorage; default follows the
       initial inline <head> script (stored → system → light).
       ──────────────────────────────────────────────── */
    var themeToggle = $('#themeToggle');
    var metaTheme = $('#metaTheme');
    var THEME_BG = { light: '#FAFAF7', dark: '#0B0E0D' };

    function currentTheme() {
        return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    }

    function applyMetaTheme(theme) {
        if (metaTheme) metaTheme.setAttribute('content', THEME_BG[theme]);
    }

    applyMetaTheme(currentTheme());

    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            var next = currentTheme() === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            try { localStorage.setItem('theme', next); } catch (e) { /* private mode */ }
            applyMetaTheme(next);
        });
    }

    /* ────────────────────────────────────────────────
       2. HEADER STATE + BACK TO TOP (single scroll handler)
       ──────────────────────────────────────────────── */
    var header = $('#siteHeader');
    var backToTop = $('#backToTop');
    var scrollTicking = false;

    function onScroll() {
        if (scrollTicking) return;
        scrollTicking = true;
        window.requestAnimationFrame(function () {
            var y = window.scrollY;
            if (header) header.classList.toggle('is-scrolled', y > 24);
            if (backToTop) backToTop.classList.toggle('is-visible', y > 640);
            scrollTicking = false;
        });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backToTop) {
        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        });
    }

    /* ────────────────────────────────────────────────
       3. MOBILE NAVIGATION
       ──────────────────────────────────────────────── */
    var navToggle = $('#navToggle');
    var mobileNav = $('#mobileNav');

    function setMobileNav(open) {
        if (!navToggle || !mobileNav) return;
        mobileNav.classList.toggle('is-open', open);
        mobileNav.setAttribute('aria-hidden', String(!open));
        navToggle.setAttribute('aria-expanded', String(open));
        navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        document.body.classList.toggle('no-scroll', open);
    }

    if (navToggle && mobileNav) {
        navToggle.addEventListener('click', function () {
            setMobileNav(!mobileNav.classList.contains('is-open'));
        });

        $$('a', mobileNav).forEach(function (link) {
            link.addEventListener('click', function () { setMobileNav(false); });
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
                setMobileNav(false);
                navToggle.focus();
            }
        });
    }

    /* ────────────────────────────────────────────────
       4. SCROLLSPY (active nav link)
       ──────────────────────────────────────────────── */
    var navLinks = $$('.nav-link');
    var sections = navLinks
        .map(function (link) { return $(link.getAttribute('href')); })
        .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                var id = entry.target.getAttribute('id');
                navLinks.forEach(function (link) {
                    link.classList.toggle('is-active', link.getAttribute('data-section') === id);
                });
            });
        }, { rootMargin: '-40% 0px -55% 0px' });

        sections.forEach(function (section) { spy.observe(section); });
    }

    /* ────────────────────────────────────────────────
       5. REVEAL ON SCROLL (with per-container stagger)
       ──────────────────────────────────────────────── */
    var STAGGER_STEP = 70; // ms

    $$('[data-stagger]').forEach(function (group) {
        $$(':scope > .reveal', group).forEach(function (child, i) {
            child.style.setProperty('--d', (i * STAGGER_STEP) + 'ms');
        });
    });

    if ('IntersectionObserver' in window && !prefersReducedMotion) {
        var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        $$('.reveal').forEach(function (el) { revealObserver.observe(el); });
    } else {
        $$('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
    }

    /* ────────────────────────────────────────────────
       6. ANIMATED COUNTERS (hero stats)
       HTML already contains the final values, so the page
       is correct without JS; animation is pure enhancement.
       ──────────────────────────────────────────────── */
    var counters = $$('.stat-value[data-count]');

    function animateCounter(el) {
        var target = parseInt(el.getAttribute('data-count'), 10);
        if (isNaN(target)) return;
        if (prefersReducedMotion) { el.textContent = String(target); return; }

        var duration = 1400;
        var start = null;

        function step(ts) {
            if (start === null) start = ts;
            var progress = Math.min((ts - start) / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = String(Math.round(eased * target));
            if (progress < 1) window.requestAnimationFrame(step);
            else el.textContent = String(target);
        }

        el.textContent = '0';
        window.requestAnimationFrame(step);
    }

    if ('IntersectionObserver' in window && counters.length) {
        var counterObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.6 });

        counters.forEach(function (el) { counterObserver.observe(el); });
    }

    /* ────────────────────────────────────────────────
       7. PROJECT FILTERING
       ──────────────────────────────────────────────── */
    var filterButtons = $$('.filter-btn');
    var projectCards = $$('.project-card');

    filterButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var filter = btn.getAttribute('data-filter');

            filterButtons.forEach(function (b) { b.classList.remove('is-active'); });
            btn.classList.add('is-active');

            projectCards.forEach(function (card) {
                var match = filter === 'all' || card.getAttribute('data-category') === filter;
                card.classList.remove('filter-in');

                if (match) {
                    if (card.classList.contains('is-hidden')) {
                        card.classList.remove('is-hidden');
                        card.classList.add('filter-in');
                    }
                } else {
                    card.classList.add('is-hidden');
                }
            });
        });
    });

    /* ────────────────────────────────────────────────
       8. COPY DOI
       ──────────────────────────────────────────────── */
    var copyBtn = $('#copyDoi');

    if (copyBtn) {
        copyBtn.addEventListener('click', function () {
            var doi = '10.3390/diagnostics15233066';
            var label = $('span', copyBtn);

            function done() {
                if (!label) return;
                var original = 'Copy DOI';
                label.textContent = 'Copied';
                copyBtn.classList.add('is-active');
                window.setTimeout(function () {
                    label.textContent = original;
                    copyBtn.classList.remove('is-active');
                }, 2000);
            }

            function legacyCopy() {
                var tmp = document.createElement('textarea');
                tmp.value = doi;
                tmp.setAttribute('readonly', '');
                tmp.style.position = 'absolute';
                tmp.style.left = '-9999px';
                document.body.appendChild(tmp);
                tmp.select();
                try { document.execCommand('copy'); } catch (e) { /* noop */ }
                document.body.removeChild(tmp);
                done();
            }

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(doi).then(done, legacyCopy);
            } else {
                legacyCopy();
            }
        });
    }

    /* ────────────────────────────────────────────────
       9. CONTACT FORM (Formspree AJAX with graceful status)
       Falls back to a normal POST if fetch fails.
       ──────────────────────────────────────────────── */
    var form = $('#contactForm');

    if (form) {
        var submitBtn = $('#submitBtn');
        var status = $('#formStatus');

        form.addEventListener('submit', function (e) {
            if (!window.fetch) return; // allow native Formspree POST

            e.preventDefault();

            // Native validation
            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            var label = $('.submit-label', submitBtn);
            submitBtn.classList.add('is-loading');
            submitBtn.disabled = true;
            if (status) {
                status.textContent = '';
                status.className = 'form-status';
            }

            fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { 'Accept': 'application/json' }
            })
                .then(function (res) {
                    if (res.ok) {
                        if (status) {
                            status.textContent = 'Thank you — your message has been sent. I will get back to you soon.';
                            status.classList.add('is-success');
                        }
                        form.reset();
                    } else {
                        throw new Error('Formspree error');
                    }
                })
                .catch(function () {
                    if (status) {
                        status.className = 'form-status is-error';
                        status.innerHTML =
                            'Something went wrong sending your message. Please email me directly at ' +
                            '<a href="mailto:divinesebukpor@gmail.com">divinesebukpor@gmail.com</a>.';
                    }
                })
                .then(function () {
                    submitBtn.classList.remove('is-loading');
                    submitBtn.disabled = false;
                    if (label) label.textContent = 'Send Message';
                });
        });
    }

    /* ────────────────────────────────────────────────
       10. FOOTER YEAR
       ──────────────────────────────────────────────── */
    var yearEl = $('#year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
