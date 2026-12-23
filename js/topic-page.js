/* ===============================================
   Topic Page - Interactive Reading Features
   Editorial Textbook Reader (UI/UX Pro Max)
   =============================================== */

document.addEventListener('DOMContentLoaded', function () {
    initTopReadingProgressBar();
    initTOCToggle();
    initFAQAccordion();
    initSectionNavigation();
    initMobileQuickJumpDrawer();
    initFloatingNav();
    initReadingProgress();
    initSmoothScrolling();
});

/* ===============================================
   1. Top Viewport Reading Progress Bar
   =============================================== */
function initTopReadingProgressBar() {
    var content = document.querySelector('.topic-content') || document.querySelector('main');
    if (!content || document.querySelector('.reading-progress-rail')) return;

    var rail = document.createElement('div');
    rail.className = 'reading-progress-rail';
    rail.setAttribute('aria-hidden', 'true');

    var bar = document.createElement('div');
    bar.className = 'reading-progress-bar';
    rail.appendChild(bar);
    document.body.appendChild(rail);

    var ticking = false;
    function updateBar() {
        var rect = content.getBoundingClientRect();
        var contentTop = rect.top + window.scrollY;
        var total = Math.max(1, content.offsetHeight - window.innerHeight);
        var ratio = (window.scrollY - contentTop) / total;
        ratio = Math.max(0, Math.min(1, ratio));
        bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
        ticking = false;
    }

    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(updateBar);
            ticking = true;
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateBar, { passive: true });
    updateBar();
}

/* ===============================================
   2. Smooth Collapsible Table of Contents
   =============================================== */
function initTOCToggle() {
    var tocToggle = document.querySelector('.toc-toggle');
    var tocList = document.querySelector('.toc-list');

    if (!tocToggle || !tocList) return;

    tocToggle.addEventListener('click', function () {
        var isExpanded = this.getAttribute('aria-expanded') === 'true';
        this.setAttribute('aria-expanded', String(!isExpanded));
        var icon = this.querySelector('.toggle-icon');
        if (icon) icon.textContent = isExpanded ? '+' : '−';
        tocList.classList.toggle('is-collapsed', isExpanded);
        tocList.style.display = isExpanded ? 'none' : '';
    });
}

/* ===============================================
   3. FAQ Accordion
   =============================================== */
function initFAQAccordion() {
    var faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(function (item) {
        var question = item.querySelector('.faq-question');
        if (!question) return;

        question.addEventListener('click', function () {
            var isActive = item.classList.contains('active');

            faqItems.forEach(function (otherItem) {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    var q = otherItem.querySelector('.faq-question');
                    if (q) q.setAttribute('aria-expanded', 'false');
                }
            });

            item.classList.toggle('active');
            this.setAttribute('aria-expanded', String(!isActive));
        });
    });
}

/* ===============================================
   4. Scroll-Spy (Active Highlight for TOC + Sidebar + Mobile Drawer)
   =============================================== */
function initSectionNavigation() {
    var sections = document.querySelectorAll('.content-section[id]');
    if (!sections.length) return;

    function getNavLinks() {
        return document.querySelectorAll('.section-nav-list a, .toc-list a, .mobile-toc-list a');
    }

    function setActive(id) {
        getNavLinks().forEach(function (link) {
            var match = link.getAttribute('href') === '#' + id;
            link.classList.toggle('active', match);
            if (match) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    }

    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    setActive(entry.target.getAttribute('id'));
                }
            });
        }, {
            root: null,
            rootMargin: '-18% 0px -65% 0px',
            threshold: 0
        });

        sections.forEach(function (section) { observer.observe(section); });
    }

    // Ensure first section highlights on initial load if at top
    if (sections[0]) {
        setActive(sections[0].getAttribute('id'));
    }
}

/* ===============================================
   5. Mobile / Tablet Quick-Jump TOC Drawer
   =============================================== */
function initMobileQuickJumpDrawer() {
    var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc-list > li > a'));
    if (!tocLinks.length) {
        // Fallback: build from .content-section[id] headings
        var sections = Array.prototype.slice.call(document.querySelectorAll('.content-section[id]'));
        if (sections.length < 2) return;
        tocLinks = sections.map(function (sec) {
            var heading = sec.querySelector('.section-heading, h2');
            var a = document.createElement('a');
            a.setAttribute('href', '#' + sec.id);
            a.textContent = heading ? heading.textContent.trim() : sec.id;
            return a;
        });
    }

    // Create FAB pill button
    var fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'mobile-toc-fab';
    fab.setAttribute('aria-label', 'Open chapter contents');
    fab.setAttribute('aria-expanded', 'false');
    fab.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/>' +
        '<line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>' +
        '</svg><span>Contents</span>';

    // Backdrop
    var backdrop = document.createElement('div');
    backdrop.className = 'mobile-toc-backdrop';

    // Slide-up Drawer
    var drawer = document.createElement('div');
    drawer.className = 'mobile-toc-drawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-label', 'Chapter table of contents');

    var header = document.createElement('div');
    header.className = 'mobile-toc-drawer-header';
    header.innerHTML = '<h3>Jump to Section</h3>';

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'mobile-toc-close';
    closeBtn.setAttribute('aria-label', 'Close contents menu');
    closeBtn.innerHTML = '&times;';
    header.appendChild(closeBtn);

    var list = document.createElement('ul');
    list.className = 'mobile-toc-list';

    tocLinks.forEach(function (src) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = src.getAttribute('href');
        a.textContent = src.textContent.trim();
        a.addEventListener('click', function () {
            closeDrawer();
        });
        li.appendChild(a);
        list.appendChild(li);
    });

    drawer.appendChild(header);
    drawer.appendChild(list);

    function openDrawer() {
        backdrop.classList.add('open');
        drawer.classList.add('open');
        fab.setAttribute('aria-expanded', 'true');
        closeBtn.focus();
    }

    function closeDrawer() {
        backdrop.classList.remove('open');
        drawer.classList.remove('open');
        fab.setAttribute('aria-expanded', 'false');
    }

    fab.addEventListener('click', openDrawer);
    closeBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && drawer.classList.contains('open')) {
            closeDrawer();
            fab.focus();
        }
    });

    document.body.appendChild(fab);
    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);
}

/* ===============================================
   6. Floating Navigation Buttons
   =============================================== */
function initFloatingNav() {
    var prevBtn = document.querySelector('.prev-section');
    var nextBtn = document.querySelector('.next-section');
    var scrollTopBtn = document.querySelector('.scroll-top');
    var sections = document.querySelectorAll('.content-section');

    if (!prevBtn || !nextBtn || !scrollTopBtn) return;

    var currentSectionIndex = 0;

    function updateCurrentSection() {
        var scrollPosition = window.scrollY + 150;
        sections.forEach(function (section, index) {
            var sectionTop = section.offsetTop;
            var sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionIndex = index;
            }
        });
    }

    prevBtn.addEventListener('click', function () {
        updateCurrentSection();
        if (currentSectionIndex > 0) {
            sections[currentSectionIndex - 1].scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });

    nextBtn.addEventListener('click', function () {
        updateCurrentSection();
        if (currentSectionIndex < sections.length - 1) {
            sections[currentSectionIndex + 1].scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });

    scrollTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('scroll', function () {
        scrollTopBtn.style.display = window.scrollY > 500 ? 'flex' : 'none';
    }, { passive: true });

    scrollTopBtn.style.display = 'none';
}

/* ===============================================
   7. Sidebar Reading Progress Indicator
   =============================================== */
function initReadingProgress() {
    var progressFill = document.querySelector('.progress-fill');
    var progressPercent = document.querySelector('.progress-percent');
    var topicContent = document.querySelector('.topic-content');

    if (!progressFill || !progressPercent || !topicContent) return;

    function updateProgress() {
        var contentTop = topicContent.offsetTop;
        var contentHeight = topicContent.offsetHeight;
        var scrollableHeight = Math.max(1, contentHeight - window.innerHeight);
        var currentScroll = window.scrollY - contentTop;
        var progress = Math.max(0, Math.min(100, (currentScroll / scrollableHeight) * 100));

        progressFill.style.width = progress + '%';
        progressPercent.textContent = Math.round(progress) + '%';
    }

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
}

/* ===============================================
   8. Smooth Scrolling for Anchor Links
   =============================================== */
function initSmoothScrolling() {
    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener('click', function (e) {
            var href = this.getAttribute('href');
            if (!href || href === '#') return;
            var targetElement = document.getElementById(href.substring(1));
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: prefersReduced ? 'auto' : 'smooth',
                    block: 'start'
                });
                history.pushState(null, null, href);
            }
        });
    });
}

/* ===============================================
   9. Optional Helpers
   =============================================== */
function printTopic() {
    window.print();
}

document.addEventListener('keydown', function (e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key === 'j') {
        var nextBtn = document.querySelector('.next-section');
        if (nextBtn) nextBtn.click();
    } else if (e.key === 'k') {
        var prevBtn = document.querySelector('.prev-section');
        if (prevBtn) prevBtn.click();
    } else if (e.key === 't') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});
