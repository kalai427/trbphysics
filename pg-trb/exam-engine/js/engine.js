// Core Controller for the MCQ Exam Engine

// State variables
let activeQuestions = [];
let currentIndex = 0;
let userAnswers = [];
let flaggedQuestions = [];
let examMode = 'practice'; // default
let totalDuration = 15; // default in minutes
let timeRemaining = 0; // in seconds
let timeElapsed = 0; // in seconds
let timerInterval = null;

// Parse parameters and initialize exam on load
window.addEventListener('DOMContentLoaded', () => {
    initExam();
});

// Dynamic script loader helper returning a Promise
function loadScript(url) {
    return new Promise((resolve, reject) => {
        // Prevent duplicate script loading
        const existing = document.querySelector(`script[src="${url}"]`);
        if (existing) {
            resolve();
            return;
        }
        const script = document.createElement('script');
        script.src = url;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error(`Failed to load script: ${url}`));
        document.body.appendChild(script);
    });
}

async function initExam() {
    const params = new URLSearchParams(window.location.search);
    const scope = params.get('scope') || 'all';
    examMode = params.get('mode') || 'practice';
    totalDuration = parseInt(params.get('duration')) || 15;
    
    // Show premium themed loading state
    const questionBox = document.getElementById('question-text-box');
    questionBox.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 50px 20px; color: var(--text-secondary); text-align: center;">
            <div class="logo-icon" style="font-size: 48px; margin-bottom: 20px; color: var(--accent-blue); animation: spin 2.5s linear infinite;">⚛</div>
            <h3 style="font-family: 'Outfit', sans-serif; font-size: 18px; font-weight: 700; color: var(--text-primary); margin: 0 0 8px 0;">Loading Assessment Arena</h3>
            <p style="font-size: 13px; margin: 0; max-width: 320px;">Fetching modular question bank and compiling equations via MathJax...</p>
        </div>
    `;
    
    try {
        // NOTE: bump the ?v= query string on the unit script URLs whenever the
        // question bank files (js/questions/unitN.js) are edited, or browsers
        // may serve stale cached questions.
        if (scope === 'all') {
            // Load all 10 unit scripts in parallel for optimal speed
            const promises = [];
            for (let i = 1; i <= 10; i++) {
                promises.push(loadScript(`js/questions/unit${i}.js?v=2`));
            }
            await Promise.all(promises);
            
            // Sample exactly 15 questions from each unit to compile the 150-question mock
            activeQuestions = [];
            for (let i = 1; i <= 10; i++) {
                const globalName = `UNIT_${i}_QUESTIONS`;
                // Use window[] directly — unit files now use var (not const) so this is reliable
                const unitQs = window[globalName];

                if (unitQs && Array.isArray(unitQs)) {
                    const shuffledQs = [...unitQs];
                    shuffleArray(shuffledQs);
                    activeQuestions.push(...shuffledQs.slice(0, 15));
                } else {
                    throw new Error(`Question bank not found: ${globalName}. Check that unit${i}.js loaded correctly.`);
                }
            }
        } else {
            // Determine unit number from scope value
            const scopeMap = {
                unit1: 1, unit2: 2, mechanics: 2, unit3: 3, emtheory: 3,
                unit4: 4, unit5: 5, unit6: 6, unit7: 7, unit8: 8,
                unit9: 9, electronics: 9, unit10: 10
            };
            const unitNum = scopeMap[scope] || 9;

            // Dynamically load selected unit script
            await loadScript(`js/questions/unit${unitNum}.js?v=2`);

            const globalName = `UNIT_${unitNum}_QUESTIONS`;
            const unitQs = window[globalName];

            if (unitQs && Array.isArray(unitQs)) {
                activeQuestions = [...unitQs];
            } else {
                throw new Error(`Question bank not found: ${globalName}. Check that unit${unitNum}.js loaded correctly.`);
            }
        }
        
        // Handle empty/error states
        if (activeQuestions.length === 0) {
            questionBox.innerHTML = `
                <div style="color: var(--accent-crimson); padding: 20px; text-align: center;">
                    <strong>⚠️ Error:</strong> No questions found matching your chosen scope.
                </div>
            `;
            return;
        }
        
        // Shuffle the compiled exam questions array
        shuffleArray(activeQuestions);
        
        // Initialize user answers and flags arrays matching exact questions count
        userAnswers = new Array(activeQuestions.length).fill(null);
        flaggedQuestions = new Array(activeQuestions.length).fill(false);
        
        // Set total questions count in sidebar summary
        const totalDisplay = document.getElementById('total-q-display');
        if (totalDisplay) totalDisplay.innerText = activeQuestions.length;
        const countUnanswered = document.getElementById('count-unanswered');
        if (countUnanswered) countUnanswered.innerText = activeQuestions.length;

        // Update labels, navigations, timer and load first question
        updateHeaderLabels(scope);
        setupNavigationGrid();
        setupTimer();
        loadQuestion(0);
        
    } catch (err) {
        console.error(err);
        questionBox.innerHTML = `
            <div style="color: var(--accent-crimson); padding: 30px; text-align: center; font-family: 'Inter', sans-serif;">
                <div style="font-size: 32px; margin-bottom: 12px;">⚠️</div>
                <strong style="font-size: 15px;">Failed to initialize Assessment Arena</strong>
                <p style="font-size: 13px; color: var(--text-secondary); margin: 8px 0 0 0;">${err.message}</p>
                <a href="index.html" class="btn-action" style="margin-top: 15px; display: inline-flex; text-decoration: none; justify-content: center; background: var(--bg-hover);">Return to Portal</a>
            </div>
        `;
    }
}

// Fisher-Yates array shuffle utility
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function updateHeaderLabels(scope) {
    const scopeLabel = document.getElementById('arena-scope');
    const titleLabel = document.getElementById('arena-title');
    
    let scopeText = "";
    let titleText = "";
    
    if (scope === 'all') {
        scopeText = "General Mock Test";
        titleText = "Full-Length Physics Mock Exam";
    } else if (scope === 'unit1') {
        scopeText = "Unit I: Mathematical Physics Practice";
        titleText = "Mathematical Physics Specialty Drill";
    } else if (scope === 'unit2' || scope === 'mechanics') {
        scopeText = "Unit II: Classical Mechanics Practice";
        titleText = "Classical Mechanics Specialty Drill";
    } else if (scope === 'unit3' || scope === 'emtheory') {
        scopeText = "Unit III: Electromagnetic Theory Practice";
        titleText = "Electromagnetic Theory Specialty Drill";
    } else if (scope === 'unit4') {
        scopeText = "Unit IV: Quantum Mechanics Practice";
        titleText = "Quantum Mechanics Specialty Drill";
    } else if (scope === 'unit5') {
        scopeText = "Unit V: Thermodynamics & Statistical Physics Practice";
        titleText = "Thermodynamics Specialty Drill";
    } else if (scope === 'unit6') {
        scopeText = "Unit VI: Atomic & Molecular Physics Practice";
        titleText = "Atomic Physics Specialty Drill";
    } else if (scope === 'unit7') {
        scopeText = "Unit VII: Solid State Physics Practice";
        titleText = "Solid State Physics Specialty Drill";
    } else if (scope === 'unit8') {
        scopeText = "Unit VIII: Nuclear & Particle Physics Practice";
        titleText = "Nuclear Physics Specialty Drill";
    } else if (scope === 'unit9' || scope === 'electronics') {
        scopeText = "Unit IX: Electronics Practice";
        titleText = "Electronics Specialty Drill";
    } else if (scope === 'unit10') {
        scopeText = "Unit X: Experimental Physics Practice";
        titleText = "Experimental Physics Specialty Drill";
    }
    
    const modeTag = examMode === 'practice' ? 'Practice Mode' : 'Timed Exam';
    scopeLabel.innerText = `${scopeText} (${modeTag})`;
    titleLabel.innerText = titleText;

    // Also update infobar
    const infoBarScope = document.getElementById('arena-scope-bar');
    if (infoBarScope) infoBarScope.innerText = `${scopeText} · ${modeTag}`;
}

// Initialize navigation grid square cards
function setupNavigationGrid() {
    const gridBox = document.getElementById('grid-navigation-box');
    gridBox.innerHTML = ""; // clear
    
    activeQuestions.forEach((_, idx) => {
        const btn = document.createElement('button');
        btn.className = "grid-btn";
        btn.id = `grid-btn-${idx}`;
        btn.innerText = idx + 1;
        btn.onclick = () => goToQuestion(idx);
        gridBox.appendChild(btn);
    });
}

// Timer Setup
function setupTimer() {
    const timerCard = document.getElementById('timer-side-card');
    const clockDisplay = document.getElementById('clock-display');
    
    if (examMode === 'practice') {
        // Hide timer completely in Practice Mode
        timerCard.style.display = 'none';
        return;
    }
    
    // Timed Exam Mode
    timerCard.style.display = 'block';
    timeRemaining = totalDuration * 60;
    timeElapsed = 0;
    
    updateClockDisplay();
    
    timerInterval = setInterval(() => {
        timeRemaining--;
        timeElapsed++;
        
        updateClockDisplay();
        
        // Threshold check for warning visual states
        const tenPercent = (totalDuration * 60) * 0.1;
        const fivePercent = (totalDuration * 60) * 0.05;
        
        if (timeRemaining <= fivePercent) {
            clockDisplay.className = "timer-clock critical";
        } else if (timeRemaining <= tenPercent) {
            clockDisplay.className = "timer-clock warning";
        }
        
        // Auto-submit when time expires
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            alert("⏰ Time has expired! Your exam will be submitted automatically.");
            submitExam();
        }
    }, 1000);
}

function updateClockDisplay() {
    const clockDisplay = document.getElementById('clock-display');
    
    const hours = Math.floor(timeRemaining / 3600);
    const minutes = Math.floor((timeRemaining % 3600) / 60);
    const seconds = timeRemaining % 60;
    
    const format = (num) => String(num).padStart(2, '0');
    clockDisplay.innerText = `${format(hours)}:${format(minutes)}:${format(seconds)}`;
}

// Load dynamic Question Panel content
function loadQuestion(idx) {
    currentIndex = idx;
    const q = activeQuestions[idx];
    
    // 1. Update question count label
    document.getElementById('question-index-label').innerText = `Question ${idx + 1} of ${activeQuestions.length}`;
    
    // 2. Update badge labels
    document.getElementById('badge-unit-label').innerText = q.unit;
    document.getElementById('badge-topic-label').innerText = q.topic;
    document.getElementById('badge-diff-label').innerText = q.difficulty;
    
    // Set dynamic difficulty class
    const badgeDiff = document.getElementById('badge-diff-label');
    if (q.difficulty === 'Easy') {
        badgeDiff.style.background = 'rgba(16, 185, 129, 0.15)';
        badgeDiff.style.color = 'var(--accent-emerald)';
    } else if (q.difficulty === 'Medium') {
        badgeDiff.style.background = 'rgba(245, 158, 11, 0.15)';
        badgeDiff.style.color = 'var(--accent-amber)';
    } else {
        badgeDiff.style.background = 'rgba(239, 68, 68, 0.15)';
        badgeDiff.style.color = 'var(--accent-crimson)';
    }
    
    // 3. Set question text
    document.getElementById('question-text-box').innerHTML = q.question;
    
    // Remove any practice-mode explanation from previous question
    const prevExp = document.getElementById('practice-explanation-box');
    if (prevExp) prevExp.remove();

    // 4. Render option cards
    const optionsBox = document.getElementById('options-list-box');
    optionsBox.innerHTML = ""; // clear
    
    const answeredIdx = userAnswers[idx];
    const correctIdx = q.correct;
    const alreadyAnswered = answeredIdx !== null;

    q.options.forEach((optText, optIdx) => {
        const optionCard = document.createElement('div');
        optionCard.className = "option-card";

        // Show selected state only — no correct/wrong feedback during the test
        if (answeredIdx === optIdx) optionCard.classList.add('selected');
        optionCard.onclick = () => selectOption(optIdx);

        const radio = document.createElement('input');
        radio.type = "radio";
        radio.className = "option-radio";
        radio.name = "option-group";
        radio.checked = (answeredIdx === optIdx);
        radio.disabled = false;
        radio.onclick = (e) => e.stopPropagation();
        radio.onchange = () => selectOption(optIdx);

        const textSpan = document.createElement('span');
        textSpan.className = "option-text";
        textSpan.innerHTML = optText;

        optionCard.appendChild(radio);
        optionCard.appendChild(textSpan);
        optionsBox.appendChild(optionCard);
    });
    
    // 5. Update Navigation button states
    document.getElementById('btn-prev-question').disabled = (idx === 0);
    document.getElementById('btn-prev-question').style.opacity = (idx === 0) ? '0.4' : '1.0';
    
    const nextBtn = document.getElementById('btn-next-question');
    if (idx === activeQuestions.length - 1) {
        nextBtn.innerHTML = `Submit Exam ✓`;
        nextBtn.className = "nav-btn btn-submit";
        nextBtn.onclick = () => promptSubmit();
    } else {
        nextBtn.innerHTML = `Next <span>→</span>`;
        nextBtn.className = "btn-action btn-next";
        nextBtn.onclick = () => navigateNext();
    }
    
    // Update Flag status button outline
    const flagBtn = document.getElementById('btn-flag-question');
    if (flaggedQuestions[idx]) {
        flagBtn.classList.add('active');
        flagBtn.innerHTML = `<span>⚑</span> Flagged`;
    } else {
        flagBtn.classList.remove('active');
        flagBtn.innerHTML = `<span>⚑</span> Flag for Review`;
    }
    
    // 6. Update Navigation grid active highlight styles
    updateNavigationGridUI();
    
    // 7. Refresh MathJax equations layout
    if (window.MathJax && MathJax.typesetPromise) {
        MathJax.typesetPromise();
    }
}

function selectOption(optIdx) {
    userAnswers[currentIndex] = optIdx;

    const cards = document.querySelectorAll('.option-card');

    // Reset all cards, then mark the chosen one
    cards.forEach(card => {
        card.classList.remove('selected', 'practice-correct', 'practice-wrong');
        card.querySelector('.option-radio').checked = false;
    });

    cards[optIdx].classList.add('selected');
    cards[optIdx].querySelector('.option-radio').checked = true;

    updateProgressIndicator();
    updateNavigationGridUI();
}

function clearSelection() {
    if (userAnswers[currentIndex] === null) return; // nothing to clear

    userAnswers[currentIndex] = null;

    const cards = document.querySelectorAll('.option-card');
    cards.forEach(card => {
        card.classList.remove('selected', 'practice-correct', 'practice-wrong');
        card.querySelector('.option-radio').checked = false;
    });

    updateProgressIndicator();
    updateNavigationGridUI();
}

function toggleFlag() {
    flaggedQuestions[currentIndex] = !flaggedQuestions[currentIndex];

    const flagBtn = document.getElementById('btn-flag-question');
    if (flaggedQuestions[currentIndex]) {
        flagBtn.classList.add('active');
        flagBtn.innerHTML = `★ Bookmarked`;
    } else {
        flagBtn.classList.remove('active');
        flagBtn.innerHTML = `☆ Bookmark this Question`;
    }

    updateNavigationGridUI();
    updateProgressIndicator(); // keep summary counts in sync
}

function navigateNext() {
    if (currentIndex < activeQuestions.length - 1) {
        loadQuestion(currentIndex + 1);
    }
}

function navigatePrev() {
    if (currentIndex > 0) {
        loadQuestion(currentIndex - 1);
    }
}

function goToQuestion(idx) {
    loadQuestion(idx);
}

// Progress metrics calculations
function updateProgressIndicator() {
    const total = activeQuestions.length;

    // Categorise each question into one of four states
    const answeredOnly        = userAnswers.filter((a, i) => a !== null && !flaggedQuestions[i]).length;
    const answeredAndFlagged  = userAnswers.filter((a, i) => a !== null &&  flaggedQuestions[i]).length;
    const flaggedOnly         = userAnswers.filter((a, i) => a === null &&  flaggedQuestions[i]).length;
    const answeredCount       = answeredOnly + answeredAndFlagged;
    const unanswered          = total - answeredCount - flaggedOnly;

    const pct = Math.round((answeredCount / total) * 100);

    document.getElementById('progress-percent-label').innerText = `${pct}%`;
    document.getElementById('progress-fill-display').style.width = `${pct}%`;
    document.getElementById('progress-numerical-label').innerText = `Answered: ${answeredCount} / ${total}`;

    // Update sidebar summary counts
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.innerText = val; };
    set('count-answered',    answeredOnly);
    set('count-flagged-ans', answeredAndFlagged);
    set('count-flagged',     flaggedOnly);
    set('count-unanswered',  unanswered);
}

// Update the CSS classes on the side numbers grid
function updateNavigationGridUI() {
    activeQuestions.forEach((_, idx) => {
        const btn = document.getElementById(`grid-btn-${idx}`);
        if (!btn) return;
        
        btn.className = "grid-btn"; // reset classes
        
        if (idx === currentIndex) {
            btn.classList.add('current');
        }
        
        const isAnswered = (userAnswers[idx] !== null);
        const isFlagged = flaggedQuestions[idx];
        
        if (isAnswered && isFlagged) {
            btn.classList.add('flagged-answered');
        } else if (isAnswered) {
            btn.classList.add('answered');
        } else if (isFlagged) {
            btn.classList.add('flagged');
        }
    });
}

function promptSubmit() {
    const unansweredCount = userAnswers.filter(ans => ans === null).length;
    let msg = "Are you sure you want to submit your mock test?";
    if (unansweredCount > 0) {
        msg = `You have ${unansweredCount} unanswered questions remaining. Are you sure you want to submit and view your results?`;
    }
    
    if (confirm(msg)) {
        submitExam();
    }
}

// Scoring & results compiles
function submitExam() {
    // 1. Halt timer interval
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    // 2. Hide active arena split screen layout
    document.getElementById('active-exam-layout').style.display = 'none';
    
    // Hide active intro paragraph
    document.getElementById('arena-intro').style.display = 'none';
    
    // Update headers
    document.getElementById('arena-category').innerText = "Report Card Portal";
    document.getElementById('arena-scope').innerText = examMode === 'practice' ? "Practice Results Detailed Review" : "Official Assessment Report";
    document.getElementById('arena-title').innerText = "Test Performance Analytics";
    
    // 3. Compile Score & metrics variables
    let score = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let skippedCount = 0;
    
    // Group analysis objects by topic
    const topicStats = {};
    
    activeQuestions.forEach((q, idx) => {
        const userAns = userAnswers[idx];
        const isCorrect = (userAns === q.correct);
        
        if (userAns === null) {
            skippedCount++;
        } else if (isCorrect) {
            correctCount++;
            score++;
        } else {
            incorrectCount++;
        }
        
        // Topic breakdown calculations
        if (!topicStats[q.topic]) {
            topicStats[q.topic] = {
                unit: q.unit,
                total: 0,
                correct: 0
            };
        }
        topicStats[q.topic].total++;
        if (isCorrect) {
            topicStats[q.topic].correct++;
        }
    });
    
    const accuracy = Math.round((correctCount / activeQuestions.length) * 100);
    
    // Format elapsed duration
    let durationText = "Unlimited";
    if (examMode === 'exam') {
        const minutes = Math.floor(timeElapsed / 60);
        const seconds = timeElapsed % 60;
        durationText = `${minutes}m ${seconds}s`;
    }
    
    // 4. Render Statistics Cards DOM
    const metricsRow = document.getElementById('metrics-summary-cards');
    metricsRow.innerHTML = `
        <div class="metric-card score">
            <div class="metric-value">${score} / ${activeQuestions.length}</div>
            <div class="metric-name">Total Marks</div>
        </div>
        <div class="metric-card" style="border-color: var(--accent-purple)">
            <div class="metric-value" style="color: var(--accent-purple)">${accuracy}%</div>
            <div class="metric-name">Accuracy Rate</div>
        </div>
        <div class="metric-card correct">
            <div class="metric-value">${correctCount}</div>
            <div class="metric-name">Correct Answers</div>
        </div>
        <div class="metric-card incorrect">
            <div class="metric-value">${incorrectCount}</div>
            <div class="metric-name">Wrong Answers</div>
        </div>
    `;
    
    // Add skipped and duration cards under it or custom spacing
    const subCardText = document.createElement('div');
    subCardText.style.cssText = "display: flex; justify-content: space-between; font-size: 13px; color: var(--text-secondary); margin-bottom: 25px; padding: 0 10px;";
    subCardText.innerHTML = `
        <span><strong>Skipped/Unanswered:</strong> ${skippedCount} Questions</span>
        <span><strong>Total Pacing Duration:</strong> ${durationText}</span>
    `;
    metricsRow.parentNode.insertBefore(subCardText, document.getElementById('metrics-summary-cards').nextSibling);
    
    // 5. Draw Topic-Wise Strength analytics charts
    const analyticsBox = document.getElementById('analytics-list-box');
    analyticsBox.innerHTML = ""; // clear
    
    Object.keys(topicStats).forEach(topic => {
        const stat = topicStats[topic];
        const rate = Math.round((stat.correct / stat.total) * 100);
        
        let labelClass = "fill-poor";
        let rating = "Needs Revision";
        
        if (rate >= 80) {
            labelClass = "fill-excel";
            rating = "Excellent (Mastery)";
        } else if (rate >= 50) {
            labelClass = "fill-avg";
            rating = "Average (Review Recommended)";
        }
        
        const item = document.createElement('div');
        item.className = "analytics-item";
        item.innerHTML = `
            <div class="analytics-header">
                <span>${topic} (${stat.unit})</span>
                <span class="analytics-meta">${stat.correct} / ${stat.total} Correct (${rate}%)</span>
            </div>
            <div class="analytics-bar-track">
                <div class="analytics-bar-fill ${labelClass}" style="width: ${rate}%;"></div>
            </div>
            <div style="font-size: 11px; color: var(--text-secondary); margin-top: 6px; text-align: right;">
                Strength Status: <strong>${rating}</strong>
            </div>
        `;
        analyticsBox.appendChild(item);
    });
    
    // 6. Populate Deep Solutions review lists
    const reviewList = document.getElementById('solutions-review-list');
    reviewList.innerHTML = ""; // clear
    
    activeQuestions.forEach((q, idx) => {
        const userAns = userAnswers[idx];
        const isCorrect = (userAns === q.correct);
        
        const itemBox = document.createElement('div');
        itemBox.className = "review-item";
        
        let statusBadgeClass = "status-skipped";
        let statusText = "SKIPPED";
        if (userAns !== null) {
            if (isCorrect) {
                statusBadgeClass = "status-correct";
                statusText = "CORRECT";
                itemBox.classList.add('correct-box');
            } else {
                statusBadgeClass = "status-incorrect";
                statusText = "WRONG";
                itemBox.classList.add('incorrect-box');
            }
        } else {
            itemBox.classList.add('skipped-box');
        }
        
        // Build option items HTML
        let optionsHTML = "";
        q.options.forEach((optText, optIdx) => {
            let stateClass = "";
            let selectionMarker = "";
            
            if (optIdx === q.correct) {
                stateClass = "is-correct";
                selectionMarker = " (Correct Option)";
            } else if (optIdx === userAns) {
                stateClass = "user-selected";
                selectionMarker = " (Your Selection)";
            }
            
            optionsHTML += `
                <div class="review-option ${stateClass}">
                    <strong>${optText}</strong>${selectionMarker}
                </div>
            `;
        });
        
        itemBox.innerHTML = `
            <div class="review-header">
                <span style="font-family: 'Outfit'; font-weight: bold; color: var(--text-primary);">Question ${idx + 1}</span>
                <span class="review-status-badge ${statusBadgeClass}">${statusText}</span>
            </div>
            <div class="q-badge-row" style="margin-bottom: 12px;">
                <span class="q-badge badge-unit">${q.unit}</span>
                <span class="q-badge badge-topic">${q.topic}</span>
            </div>
            <div class="review-question">
                ${q.question}
            </div>
            <div class="options-list">
                ${optionsHTML}
            </div>
            <div class="review-explanation">
                <strong style="color: var(--accent-blue);">Step-by-Step Solution Proof:</strong>
                <p style="margin-top: 6px;">${q.explanation}</p>
            </div>
        `;
        reviewList.appendChild(itemBox);
    });
    
    // 7. Show final results dashboard DOM
    document.getElementById('results-portal-layout').style.display = 'block';
    
    // 8. Scroll page smoothly to the report card top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // 9. Force MathJax equations recompilation
    if (window.MathJax && MathJax.typesetPromise) {
        MathJax.typesetPromise();
    }
}
