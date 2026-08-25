/**
 * TRB Physics - Main JavaScript
 * Premium EdTech Website
 */

document.addEventListener('DOMContentLoaded', function () {
    initMobileMenu();
    initMegaMenu();
    initBackToTop();
    initHeaderScroll();
    initStatsCounter();
    initTopicTabs();
    initChapterAccordion();
    initSmoothScroll();
    initNoticeBar();
    initFlashcards();
    initScrollSpy();
    initDocTreeSidebar();
});

/**
 * Announcement Bar - Dismiss with persistence (homepage notice)
 */
function initNoticeBar() {
    const bar = document.getElementById('notice-bar');
    const closeBtn = document.getElementById('notice-bar-close');
    if (!bar || !closeBtn) {
        return;
    }

    // Keep the hero clear of the fixed header, which now includes the banner
    const hero = document.getElementById('hero');
    const header = document.querySelector('.header');
    const navMenu = document.getElementById('nav-menu');

    function applyOffsets() {
        if (!hero || !header) {
            return;
        }
        // Reset any inline values so the breakpoint CSS re-applies first
        hero.style.paddingTop = '';
        if (navMenu) {
            navMenu.style.top = '';
        }
        // Add the banner's actual height to the hero's top padding
        const basePadding = parseInt(getComputedStyle(hero).paddingTop, 10) || 0;
        hero.style.paddingTop = (basePadding + bar.offsetHeight) + 'px';
        // The mobile slide-in menu must start below the (taller) header
        if (navMenu && getComputedStyle(navMenu).position === 'fixed') {
            navMenu.style.top = header.offsetHeight + 'px';
        }
    }

    applyOffsets();
    window.addEventListener('resize', debounce(applyOffsets, 150));
    window.addEventListener('load', applyOffsets);

    if (localStorage.getItem('trb_notice_dismissed') === '1') {
        bar.style.display = 'none';
        return;
    }
    closeBtn.addEventListener('click', function () {
        bar.style.display = 'none';
        localStorage.setItem('trb_notice_dismissed', '1');
        applyOffsets();
    });
}

/**
 * Mega Menu - Desktop hover and mobile touch support
 */
function initMegaMenu() {
    const megaMenuWrappers = document.querySelectorAll('.mega-menu-wrapper');
    const isMobile = window.innerWidth <= 1024;

    megaMenuWrappers.forEach(wrapper => {
        const trigger = wrapper.querySelector('.mega-menu-trigger');
        const megaMenu = wrapper.querySelector('.mega-menu');
        const columns = wrapper.querySelectorAll('.mega-menu-column');

        if (!trigger || !megaMenu) return;

        // Mobile: Toggle on click
        if (isMobile) {
            trigger.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                wrapper.classList.toggle('active');

                // Create/show overlay
                let overlay = document.querySelector('.mega-menu-overlay');
                if (!overlay) {
                    overlay = document.createElement('div');
                    overlay.className = 'mega-menu-overlay';
                    document.body.appendChild(overlay);
                }

                if (wrapper.classList.contains('active')) {
                    overlay.classList.add('active');
                    document.body.style.overflow = 'hidden';
                } else {
                    overlay.classList.remove('active');
                    document.body.style.overflow = '';
                }

                // Close when clicking overlay
                overlay.addEventListener('click', function () {
                    wrapper.classList.remove('active');
                    overlay.classList.remove('active');
                    document.body.style.overflow = '';
                });
            });

            // Mobile accordion for columns
            columns.forEach(column => {
                const header = column.querySelector('.mega-menu-column-header');
                if (header) {
                    header.addEventListener('click', function (e) {
                        e.stopPropagation();
                        column.classList.toggle('active');
                    });
                }
            });
        }

        // Desktop: Prevent menu from closing when hovering inside
        megaMenu.addEventListener('mouseenter', function () {
            wrapper.classList.add('hovering');
        });

        megaMenu.addEventListener('mouseleave', function () {
            wrapper.classList.remove('hovering');
        });

        // Close menu when clicking outside (desktop)
        document.addEventListener('click', function (e) {
            if (!wrapper.contains(e.target)) {
                wrapper.classList.remove('active');
                const overlay = document.querySelector('.mega-menu-overlay');
                if (overlay) {
                    overlay.classList.remove('active');
                    document.body.style.overflow = '';
                }
            }
        });

        // Handle keyboard navigation
        trigger.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                wrapper.classList.toggle('active');
            }
            if (e.key === 'Escape') {
                wrapper.classList.remove('active');
            }
        });
    });

    // Re-check on resize
    window.addEventListener('resize', debounce(function () {
        const newIsMobile = window.innerWidth <= 1024;
        if (newIsMobile !== isMobile) {
            // Reset states on breakpoint change
            megaMenuWrappers.forEach(wrapper => {
                wrapper.classList.remove('active', 'hovering');
            });
            document.body.style.overflow = '';
            const overlay = document.querySelector('.mega-menu-overlay');
            if (overlay) overlay.classList.remove('active');
        }
    }, 250));
}

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');

    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', function () {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', function (e) {
            if (!menuBtn.contains(e.target) && !navMenu.contains(e.target)) {
                menuBtn.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });

        // Close menu when clicking on a link
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuBtn.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

/**
 * Back to Top Button
 */
function initBackToTop() {
    const backToTop = document.getElementById('back-to-top');

    if (backToTop) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });

        backToTop.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

/**
 * Header Scroll Effect
 */
function initHeaderScroll() {
    const header = document.getElementById('header');

    if (header) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

/**
 * Stats Counter Animation
 */
function initStatsCounter() {
    const stats = document.querySelectorAll('.stats-number[data-count]');

    if (stats.length === 0) return;

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const count = parseFloat(target.dataset.count);
                animateCounter(target, count);
                observer.unobserve(target);
            }
        });
    }, observerOptions);

    stats.forEach(stat => observer.observe(stat));
}

function animateCounter(element, target) {
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();
    const isDecimal = target % 1 !== 0;

    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = start + (target - start) * easeOut;

        if (isDecimal) {
            element.textContent = current.toFixed(1);
        } else if (target >= 1000) {
            element.textContent = Math.floor(current).toLocaleString() + '+';
        } else {
            element.textContent = Math.floor(current) + '+';
        }

        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }

    requestAnimationFrame(updateCounter);
}

/**
 * Topic Tabs
 */
function initTopicTabs() {
    const tabs = document.querySelectorAll('.topic-tab');
    const grids = document.querySelectorAll('.topics-grid');

    if (tabs.length === 0) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', function () {
            const targetTab = this.dataset.tab;

            // Update active tab
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            // Show corresponding grid (in real implementation)
            // For now, we just show the first grid
            grids.forEach(grid => {
                grid.style.display = grid.id === `topics-${targetTab}` ? 'grid' : 'none';
            });
        });
    });
}

/**
 * Chapter Accordion
 */
function initChapterAccordion() {
    const chapterHeaders = document.querySelectorAll('.chapter-header');

    chapterHeaders.forEach(header => {
        header.addEventListener('click', function () {
            const section = this.closest('.chapter-section');
            const isOpen = section.classList.contains('open');

            // Close all sections
            document.querySelectorAll('.chapter-section').forEach(s => {
                s.classList.remove('open');
            });

            // Open clicked section if it wasn't open
            if (!isOpen) {
                section.classList.add('open');
            }
        });
    });
}

/**
 * Smooth Scroll for Anchor Links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                const headerHeight = document.getElementById('header')?.offsetHeight || 0;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Form Validation (for Contact page)
 */
function initContactForm() {
    const form = document.getElementById('contact-form');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            // Basic validation
            const name = form.querySelector('#name');
            const email = form.querySelector('#email');
            const message = form.querySelector('#message');

            let isValid = true;

            if (!name.value.trim()) {
                showError(name, 'Name is required');
                isValid = false;
            }

            if (!email.value.trim() || !isValidEmail(email.value)) {
                showError(email, 'Valid email is required');
                isValid = false;
            }

            if (!message.value.trim()) {
                showError(message, 'Message is required');
                isValid = false;
            }

            if (isValid) {
                // Show success message
                showSuccessMessage(form);
                form.reset();
            }
        });
    }
}

function showError(input, message) {
    const formGroup = input.closest('.form-group');
    formGroup.classList.add('error');

    let errorEl = formGroup.querySelector('.error-message');
    if (!errorEl) {
        errorEl = document.createElement('span');
        errorEl.className = 'error-message';
        formGroup.appendChild(errorEl);
    }
    errorEl.textContent = message;

    input.addEventListener('input', function () {
        formGroup.classList.remove('error');
        if (errorEl) errorEl.remove();
    }, { once: true });
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showSuccessMessage(form) {
    const successDiv = document.createElement('div');
    successDiv.className = 'form-success';
    successDiv.innerHTML = `
        <span>✓</span>
        <p>Thank you! Your message has been sent successfully.</p>
    `;
    form.parentNode.insertBefore(successDiv, form);

    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

/**
 * Lazy Loading Images
 */
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for older browsers
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    }
}

/**
 * Search Functionality (placeholder for future)
 */
function initSearch() {
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');

    if (searchInput) {
        searchInput.addEventListener('input', debounce(function () {
            const query = this.value.trim().toLowerCase();

            if (query.length < 2) {
                searchResults.innerHTML = '';
                searchResults.classList.remove('visible');
                return;
            }

            // In real implementation, this would search through topics
            // For now, just show placeholder
            searchResults.innerHTML = '<p>Search functionality coming soon...</p>';
            searchResults.classList.add('visible');
        }, 300));
    }
}

/**
 * Utility: Debounce Function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func.apply(this, args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * PDF Download Tracking (placeholder for future analytics)
 */
function trackDownload(filename, category) {
    // This would integrate with analytics in production
    console.log(`Download tracked: ${filename} from ${category}`);
}

/**
 * Interactive Flashcards (Flip on click)
 */
function initFlashcards() {
    document.addEventListener('click', function (e) {
        const card = e.target.closest('.flashcard');
        if (card) {
            card.classList.toggle('flipped');
        }
    });
}

/**
 * ScrollSpy In-Page Navigation Indicator
 */
function initScrollSpy() {
    const sections = document.querySelectorAll('.content-section');
    const navLinks = document.querySelectorAll('.scrollspy-link');
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, { rootMargin: '-10% 0px -65% 0px' });

    sections.forEach(sec => observer.observe(sec));
}

/**
 * Doc-Tree Sidebar Interactive Filtering and Accordion Toggling (Docusaurus Style)
 */
function initDocTreeSidebar() {
    // Cluster toggle
    document.querySelectorAll('.doc-cluster-header').forEach(header => {
        header.addEventListener('click', function () {
            const cluster = this.closest('.doc-cluster');
            if (cluster) {
                cluster.classList.toggle('open');
            }
        });
    });

    // Real-time topic search filter
    const searchInput = document.querySelector('.doc-search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function () {
            const term = this.value.toLowerCase().trim();
            const clusters = document.querySelectorAll('.doc-cluster');

            clusters.forEach(cluster => {
                let matchCount = 0;
                const links = cluster.querySelectorAll('.doc-link');
                links.forEach(link => {
                    const text = link.textContent.toLowerCase();
                    if (text.includes(term)) {
                        link.style.display = 'flex';
                        matchCount++;
                    } else {
                        link.style.display = 'none';
                    }
                });

                if (term.length > 0) {
                    if (matchCount > 0) {
                        cluster.style.display = 'block';
                        cluster.classList.add('open');
                    } else {
                        cluster.style.display = 'none';
                    }
                } else {
                    cluster.style.display = 'block';
                    if (!cluster.querySelector('.doc-link.active')) {
                        cluster.classList.remove('open');
                    } else {
                        cluster.classList.add('open');
                    }
                }
            });
        });
    }
}


