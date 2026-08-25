/* ===============================================
   Topic Page - Interactive Features
   =============================================== */

document.addEventListener('DOMContentLoaded', function () {
    initTOCToggle();
    initFAQAccordion();
    initSectionNavigation();
    initFloatingNav();
    initReadingProgress();
    initSmoothScrolling();
});

/* ===============================================
   Table of Contents Toggle
   =============================================== */
function initTOCToggle() {
    const tocToggle = document.querySelector('.toc-toggle');
    const tocList = document.querySelector('.toc-list');

    if (!tocToggle || !tocList) return;

    tocToggle.addEventListener('click', function () {
        const isExpanded = this.getAttribute('aria-expanded') === 'true';
        this.setAttribute('aria-expanded', !isExpanded);
        this.querySelector('.toggle-icon').textContent = isExpanded ? '+' : '−';
        tocList.style.display = isExpanded ? 'none' : 'block';
    });
}

/* ===============================================
   FAQ Accordion
   =============================================== */
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', function () {
            const isActive = item.classList.contains('active');

            // Close all other FAQs
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                }
            });

            // Toggle current FAQ
            item.classList.toggle('active');
            this.setAttribute('aria-expanded', !isActive);
        });
    });
}

/* ===============================================
   Section Navigation - Active State Tracking
   =============================================== */
function initSectionNavigation() {
    const sections = document.querySelectorAll('.content-section');
    const navLinks = document.querySelectorAll('.section-nav-list a');

    if (!sections.length || !navLinks.length) return;

    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');

                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
}

/* ===============================================
   Floating Navigation Buttons
   =============================================== */
function initFloatingNav() {
    const prevBtn = document.querySelector('.prev-section');
    const nextBtn = document.querySelector('.next-section');
    const scrollTopBtn = document.querySelector('.scroll-top');
    const sections = document.querySelectorAll('.content-section');

    if (!prevBtn || !nextBtn || !scrollTopBtn) return;

    let currentSectionIndex = 0;

    // Update current section based on scroll position
    function updateCurrentSection() {
        const scrollPosition = window.scrollY + 150;

        sections.forEach((section, index) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionIndex = index;
            }
        });
    }

    // Scroll to previous section
    prevBtn.addEventListener('click', function () {
        updateCurrentSection();
        if (currentSectionIndex > 0) {
            const targetSection = sections[currentSectionIndex - 1];
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });

    // Scroll to next section
    nextBtn.addEventListener('click', function () {
        updateCurrentSection();
        if (currentSectionIndex < sections.length - 1) {
            const targetSection = sections[currentSectionIndex + 1];
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });

    // Scroll to top
    scrollTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Show/hide scroll top button
    window.addEventListener('scroll', function () {
        if (window.scrollY > 500) {
            scrollTopBtn.style.display = 'flex';
        } else {
            scrollTopBtn.style.display = 'none';
        }
    });

    // Initial state
    scrollTopBtn.style.display = 'none';
}

/* ===============================================
   Reading Progress Indicator
   =============================================== */
function initReadingProgress() {
    const progressFill = document.querySelector('.progress-fill');
    const progressPercent = document.querySelector('.progress-percent');
    const topicContent = document.querySelector('.topic-content');

    if (!progressFill || !progressPercent || !topicContent) return;

    function updateProgress() {
        const contentTop = topicContent.offsetTop;
        const contentHeight = topicContent.offsetHeight;
        const scrollPosition = window.scrollY;
        const windowHeight = window.innerHeight;

        // Calculate progress
        const scrollableHeight = contentHeight - windowHeight;
        const currentScroll = scrollPosition - contentTop;
        let progress = (currentScroll / scrollableHeight) * 100;

        // Clamp between 0 and 100
        progress = Math.max(0, Math.min(100, progress));

        progressFill.style.width = `${progress}%`;
        progressPercent.textContent = `${Math.round(progress)}%`;
    }

    window.addEventListener('scroll', updateProgress);
    updateProgress(); // Initial call
}

/* ===============================================
   Smooth Scrolling for Anchor Links
   =============================================== */
function initSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // Skip if it's just "#" or empty
            if (href === '#' || href === '') return;

            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Update URL without jumping
                history.pushState(null, null, href);
            }
        });
    });
}

/* ===============================================
   Copy Formula to Clipboard (Optional Feature)
   =============================================== */
function initFormulaCopy() {
    const formulas = document.querySelectorAll('.formula');

    formulas.forEach(formula => {
        formula.style.cursor = 'pointer';
        formula.title = 'Click to copy';

        formula.addEventListener('click', async function () {
            const text = this.textContent;

            try {
                await navigator.clipboard.writeText(text);

                // Show feedback
                const original = this.textContent;
                this.textContent = 'Copied!';
                this.style.background = '#dcfce7';

                setTimeout(() => {
                    this.textContent = original;
                    this.style.background = '';
                }, 1500);
            } catch (err) {
                console.error('Failed to copy formula:', err);
            }
        });
    });
}

/* ===============================================
   Print-Friendly Mode (Optional Feature)
   =============================================== */
function printTopic() {
    window.print();
}

/* ===============================================
   Keyboard Navigation Support
   =============================================== */
document.addEventListener('keydown', function (e) {
    // Only activate if not in an input/textarea
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    const sections = document.querySelectorAll('.content-section');

    // 'j' key - scroll to next section
    if (e.key === 'j') {
        const nextBtn = document.querySelector('.next-section');
        if (nextBtn) nextBtn.click();
    }

    // 'k' key - scroll to previous section
    if (e.key === 'k') {
        const prevBtn = document.querySelector('.prev-section');
        if (prevBtn) prevBtn.click();
    }

    // 't' key - scroll to top
    if (e.key === 't') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});
