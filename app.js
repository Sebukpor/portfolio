/* ============================================
   DIVINE SEBUKPOR — PREMIUM PORTFOLIO
   Interactive Layer
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    /* ─── Page Loader ─── */
    const pageLoader = document.getElementById('pageLoader');
    if (pageLoader) {
        let loaderHidden = false;
        const hideLoader = () => {
            if (loaderHidden) return;
            loaderHidden = true;
            pageLoader.classList.add('is-hidden');
            setTimeout(() => { pageLoader.style.display = 'none'; }, 500);
        };
        // Hide once everything (fonts, images, styles) has actually loaded...
        window.addEventListener('load', hideLoader, { once: true });
        // ...but never make people wait more than 2s regardless of network conditions.
        setTimeout(hideLoader, 2000);
    }

    /* ─── Theme Toggle ─── */
    const themeToggle = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;
    
    // Load saved theme or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);
    
    function toggleTheme() {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Update meta theme-color
        const metaThemeColor = document.querySelector('meta[name="theme-color"]');
        if (metaThemeColor) {
            metaThemeColor.setAttribute('content', newTheme === 'light' ? '#FFFFFF' : '#09090B');
        }
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

    /* ─── Custom Cursor ─── */
    if (!isTouchDevice && !prefersReducedMotion) {
        const cursor = document.querySelector('.cursor');
        const follower = document.querySelector('.cursor-follower');
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        let followerX = 0, followerY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateCursor() {
            cursorX += (mouseX - cursorX) * 0.2;
            cursorY += (mouseY - cursorY) * 0.2;
            followerX += (mouseX - followerX) * 0.1;
            followerY += (mouseY - followerY) * 0.1;

            cursor.style.left = cursorX + 'px';
            cursor.style.top = cursorY + 'px';
            follower.style.left = followerX + 'px';
            follower.style.top = followerY + 'px';

            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        document.querySelectorAll('a, button, .magnetic-btn, .showcase-card, .exp-card, .bento-card, .research-card, .award-card').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hover');
                follower.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover');
                follower.classList.remove('hover');
            });
        });
    }

    /* ─── Scroll Progress ─── */
    const scrollProgressBar = document.querySelector('.scroll-progress-bar');
    function updateScrollProgress() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        scrollProgressBar.style.width = progress + '%';
    }

    /* ─── Header Scroll Effect ─── */
    const header = document.getElementById('header');
    function updateHeader() {
        const currentScroll = window.scrollY;
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    /* ─── Mobile Menu ─── */
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    function toggleMenu() {
        const isOpen = menuToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        menuToggle.setAttribute('aria-expanded', isOpen);
        mobileMenu.setAttribute('aria-hidden', !isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    menuToggle.addEventListener('click', toggleMenu);
    mobileNavLinks.forEach(link => link.addEventListener('click', () => {
        if (menuToggle.classList.contains('active')) toggleMenu();
    }));

    /* ─── Scroll Spy ─── */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveNav() {
        const scrollPos = window.scrollY + 200;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('data-section') === id);
                });
            }
        });
    }

    /* ─── Add reveal / stagger classes BEFORE setting up the observer ───
       (This ordering matters: an IntersectionObserver only ever watches the
       elements it was told to .observe() at call-time. These classes used to
       get added much later in the script, so the observer was watching an
       empty list — sections only ever appeared if they happened to already
       be on-screen at the exact moment a 100ms fallback timer fired, which
       is why it felt random and needed repeated refreshes to "catch" content.) */
    document.querySelectorAll('.section-header, .bento-card, .exp-card, .showcase-card, .research-card, .award-card, .speaking-card, .edu-card, .pub-card, .das-feature-row, .contact-method').forEach((el, i) => {
        el.classList.add('reveal');
        if (i % 5 === 0) el.classList.add('reveal-delay-1');
        if (i % 5 === 1) el.classList.add('reveal-delay-2');
        if (i % 5 === 2) el.classList.add('reveal-delay-3');
        if (i % 5 === 3) el.classList.add('reveal-delay-4');
        if (i % 5 === 4) el.classList.add('reveal-delay-5');
    });

    document.querySelectorAll('.experience-list, .projects-showcase, .research-grid, .awards-grid, .das-features, .expertise-grid').forEach(el => {
        el.classList.add('stagger-children');
    });

    /* ─── Intersection Observer for Reveals ───
       Now that the elements above already carry the .reveal/.stagger-children
       classes, observe() finds them for real. Per spec, IntersectionObserver
       fires an initial callback immediately for anything already on-screen,
       so above-the-fold sections reveal on first paint with no timers needed. */
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal, .stagger-children').forEach(el => {
        revealObserver.observe(el);
    });

    /* ─── Animated Counters ─── */
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counters = entry.target.querySelectorAll('.metric-value[data-count]');
                counters.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-count'));
                    const duration = 2000;
                    const startTime = performance.now();
                    const suffix = counter.nextElementSibling?.textContent || '';

                    function updateCounter(currentTime) {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        const easeOut = 1 - Math.pow(1 - progress, 3);
                        const current = Math.floor(easeOut * target);
                        counter.textContent = current;
                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target;
                        }
                    }
                    requestAnimationFrame(updateCounter);
                });
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const metricsContainer = document.querySelector('.hero-metrics');
    if (metricsContainer) counterObserver.observe(metricsContainer);

    /* ─── Experience Accordion ─── */
    document.querySelectorAll('.exp-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.exp-card');
            const details = card.querySelector('.exp-details');
            const isOpen = btn.getAttribute('aria-expanded') === 'true';

            btn.setAttribute('aria-expanded', !isOpen);
            details.hidden = isOpen;

            // Allow transition
            requestAnimationFrame(() => {
                if (!isOpen) {
                    details.classList.add('open');
                    btn.querySelector('.toggle-text').textContent = 'Hide details';
                } else {
                    details.classList.remove('open');
                    btn.querySelector('.toggle-text').textContent = 'View details';
                }
            });
        });
    });

    /* ─── Project Filtering ─── */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.showcase-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;

            filterBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            projectCards.forEach(card => {
                const category = card.dataset.category;
                const shouldShow = filter === 'all' || category === filter;

                if (shouldShow) {
                    card.style.display = '';
                    requestAnimationFrame(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    });
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => { card.style.display = 'none'; }, 300);
                }
            });
        });
    });

    /* ─── Publication Toggle ─── */
    const pubToggle = document.querySelector('.pub-toggle');
    const pubAbstract = document.getElementById('pub-abstract');
    if (pubToggle && pubAbstract) {
        pubToggle.addEventListener('click', () => {
            const isOpen = pubToggle.getAttribute('aria-expanded') === 'true';
            pubToggle.setAttribute('aria-expanded', !isOpen);
            pubAbstract.classList.toggle('expanded');
            pubToggle.querySelector('.toggle-text').textContent = isOpen ? 'Expand abstract' : 'Collapse abstract';
        });
    }

    /* ─── Copy DOI ─── */
    const copyDoiBtn = document.getElementById('copyDoi');
    if (copyDoiBtn) {
        copyDoiBtn.addEventListener('click', () => {
            const doi = '10.3390/diagnostics15233066';
            navigator.clipboard.writeText(doi).then(() => {
                const originalText = copyDoiBtn.querySelector('span').textContent;
                copyDoiBtn.querySelector('span').textContent = 'Copied!';
                copyDoiBtn.classList.add('copied');
                setTimeout(() => {
                    copyDoiBtn.querySelector('span').textContent = originalText;
                    copyDoiBtn.classList.remove('copied');
                }, 2000);
            });
        });
    }

    /* ─── Magnetic Buttons ─── */
    if (!isTouchDevice && !prefersReducedMotion) {
        document.querySelectorAll('.magnetic-btn').forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0, 0)';
            });
        });
    }

    /* ─── Button Ripple Effect ─── */
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
            ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    /* ─── Form Handling ─── */
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalContent = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin" aria-hidden="true"></i>';
            submitBtn.disabled = true;

            // Formspree handles the actual submission
            setTimeout(() => {
                submitBtn.innerHTML = '<span>Sent!</span><i class="fas fa-check" aria-hidden="true"></i>';
                submitBtn.classList.add('success');
                setTimeout(() => {
                    submitBtn.innerHTML = originalContent;
                    submitBtn.disabled = false;
                    submitBtn.classList.remove('success');
                }, 3000);
            }, 1500);
        });
    }

    /* ─── Back to Top ─── */
    const backToTop = document.getElementById('backToTop');
    function toggleBackToTop() {
        if (window.scrollY > 600) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });

    /* ─── Smooth Scroll for Anchor Links ─── */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offset = 100;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: prefersReducedMotion ? 'auto' : 'smooth'
                });
            }
        });
    });

    /* ─── Parallax Effects ─── */
    const parallaxElements = !prefersReducedMotion
        ? document.querySelectorAll('.hero-gradient, .portrait-glow')
        : [];
    function updateParallax() {
        const scrollY = window.scrollY;
        parallaxElements.forEach(el => {
            const speed = el.classList.contains('hero-gradient') ? 0.3 : 0.1;
            el.style.transform = `translateY(${scrollY * speed}px)`;
        });
    }

    /* ─── Single rAF-throttled scroll handler ───
       Combines progress bar, header, nav spy, back-to-top and parallax
       into one listener so scroll doesn't trigger repeated layout reads/writes. */
    let scrollTicking = false;
    function onScroll() {
        if (scrollTicking) return;
        scrollTicking = true;
        requestAnimationFrame(() => {
            updateScrollProgress();
            updateHeader();
            updateActiveNav();
            toggleBackToTop();
            if (parallaxElements.length) updateParallax();
            scrollTicking = false;
        });
    }
    window.addEventListener('scroll', onScroll, { passive: true });

    /* ─── Accuracy Ring Animation ─── */
    const ringObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const rings = entry.target.querySelectorAll('.ring-progress');
                rings.forEach(ring => {
                    const finalOffset = ring.getAttribute('stroke-dashoffset');
                    ring.style.strokeDashoffset = '94.2';
                    requestAnimationFrame(() => {
                        ring.style.transition = 'stroke-dashoffset 1.5s cubic-bezier(0.16, 1, 0.3, 1)';
                        ring.style.strokeDashoffset = finalOffset;
                    });
                });
                ringObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('.showcase-card').forEach(card => ringObserver.observe(card));

    /* ─── Keyboard Navigation Enhancement ─── */
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menuToggle.classList.contains('active')) {
            toggleMenu();
        }
    });

    /* ─── Initialize ─── */
    updateScrollProgress();
    updateHeader();
    updateActiveNav();
});
