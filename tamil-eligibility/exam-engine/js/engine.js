// Tamil Language Eligibility Test — MCQ Exam Engine

let activeQuestions = [];
let currentIndex = 0;
let userAnswers = [];
let flaggedQuestions = [];
let examMode = 'practice';
let totalDuration = 30;
let timeRemaining = 0;
let timeElapsed = 0;
let timerInterval = null;

window.addEventListener('DOMContentLoaded', () => { initExam(); });

function loadScript(url) {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = url;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error(`Failed to load: ${url}`));
        document.body.appendChild(script);
    });
}

const SCOPE_MAP = { unit1:1, unit2:2, unit3:3, unit4:4, unit5:5, unit6:6, unit7:7 };
const SCOPE_NAMES = {
    all:    ['Full Tamil Mock (All 7 Units — 30 Qs)', 'Full-Length Tamil Eligibility Mock Exam'],
    unit1:  ['Unit I: மொழி — Language', 'மொழி — Language Drill'],
    unit2:  ['Unit II: இயற்கை, சுற்றுச்சூழல் — Nature & Environment', 'இயற்கை, சுற்றுச்சூழல் Drill'],
    unit3:  ['Unit III: பண்பாடு — Culture', 'பண்பாடு — Culture Drill'],
    unit4:  ['Unit IV: அறிவியல், தொழில்நுட்பம் — Science & Technology', 'அறிவியல், தொழில்நுட்பம் Drill'],
    unit5:  ['Unit V: கல்வி — Education', 'கல்வி — Education Drill'],
    unit6:  ['Unit VI: விதை நெல் நாகரிகம், நாடு, சமூகம் — Civilisation, Nation, Society', 'விதை நெல் நாகரிகம் Drill'],
    unit7:  ['Unit VII: பெருவழி அறம், தத்துவம், சிந்தனை — Ethics, Philosophy & Thought', 'பெருவழி அறம் Drill'],
};

async function initExam() {
    const params = new URLSearchParams(window.location.search);
    const scope = params.get('scope') || 'all';
    examMode = params.get('mode') || 'practice';
    totalDuration = parseInt(params.get('duration')) || 30;

    const questionBox = document.getElementById('question-text-box');
    questionBox.innerHTML = `
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:50px 20px;color:var(--text-secondary);text-align:center;">
            <div style="font-size:48px;margin-bottom:20px;animation:spin 2.5s linear infinite;">📚</div>
            <h3 style="font-family:'Outfit',sans-serif;font-size:18px;font-weight:700;color:var(--text-primary);margin:0 0 8px 0;">Loading Tamil Eligibility Exam</h3>
            <p style="font-size:13px;margin:0;max-width:320px;">Fetching question bank…</p>
        </div>`;

    try {
        if (scope === 'all') {
            // Load all 7 unit scripts sequentially to avoid race conditions
            for (let i = 1; i <= 7; i++) {
                await loadScript(`js/questions/unit${i}.js`);
            }
            // Collect the full 201-question pool, then sample 30 for the real paper pattern
            const fullPool = [];
            for (let i = 1; i <= 7; i++) {
                const unitQs = window[`UNIT_${i}_QUESTIONS`];
                if (unitQs && Array.isArray(unitQs) && unitQs.length > 0) {
                    fullPool.push(...unitQs);
                } else {
                    throw new Error(`Question bank missing or empty: UNIT_${i}_QUESTIONS`);
                }
            }
            shuffleArray(fullPool);
            activeQuestions = fullPool.slice(0, 30);
        } else {
            const unitNum = SCOPE_MAP[scope] || 1;
            await loadScript(`js/questions/unit${unitNum}.js`);
            const unitQs = window[`UNIT_${unitNum}_QUESTIONS`];
            if (unitQs && Array.isArray(unitQs)) {
                activeQuestions = [...unitQs];
            } else {
                throw new Error(`Question bank not found: UNIT_${unitNum}_QUESTIONS`);
            }
        }

        if (activeQuestions.length === 0) {
            questionBox.innerHTML = `<div style="color:var(--accent-crimson);padding:20px;text-align:center;"><strong>⚠️ Error:</strong> No questions found.</div>`;
            return;
        }

        shuffleArray(activeQuestions);
        userAnswers = new Array(activeQuestions.length).fill(null);
        flaggedQuestions = new Array(activeQuestions.length).fill(false);

        const totalDisplay = document.getElementById('total-q-display');
        if (totalDisplay) totalDisplay.innerText = activeQuestions.length;
        const countUnanswered = document.getElementById('count-unanswered');
        if (countUnanswered) countUnanswered.innerText = activeQuestions.length;

        updateHeaderLabels(scope);
        setupNavigationGrid();
        setupTimer();
        loadQuestion(0);

    } catch (err) {
        console.error(err);
        questionBox.innerHTML = `
            <div style="color:var(--accent-crimson);padding:30px;text-align:center;font-family:'Inter',sans-serif;">
                <div style="font-size:32px;margin-bottom:12px;">⚠️</div>
                <strong style="font-size:15px;">Failed to initialize Exam</strong>
                <p style="font-size:13px;color:var(--text-secondary);margin:8px 0 0 0;">${err.message}</p>
                <a href="index.html" style="margin-top:15px;display:inline-flex;text-decoration:none;justify-content:center;background:var(--bg-hover);padding:10px 20px;border-radius:8px;color:var(--text-primary);">Return to Portal</a>
            </div>`;
    }
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function updateHeaderLabels(scope) {
    const scopeLabel = document.getElementById('arena-scope');
    const titleLabel = document.getElementById('arena-title');

    const [scopeText, titleText] = SCOPE_NAMES[scope] || SCOPE_NAMES['unit1'];
    const modeTag = examMode === 'practice' ? 'Practice Mode' : 'Timed Exam';

    if (scopeLabel) scopeLabel.innerText = `${scopeText} (${modeTag})`;
    if (titleLabel) titleLabel.innerText = titleText;

    const infoBarScope = document.getElementById('arena-scope-bar');
    if (infoBarScope) infoBarScope.innerText = `${scopeText} · ${modeTag}`;
}

function setupNavigationGrid() {
    const gridBox = document.getElementById('grid-navigation-box');
    gridBox.innerHTML = '';
    activeQuestions.forEach((_, idx) => {
        const btn = document.createElement('button');
        btn.className = 'grid-btn';
        btn.id = `grid-btn-${idx}`;
        btn.innerText = idx + 1;
        btn.onclick = () => goToQuestion(idx);
        gridBox.appendChild(btn);
    });
}

function setupTimer() {
    const timerCard = document.getElementById('timer-side-card');
    const clockDisplay = document.getElementById('clock-display');

    if (examMode === 'practice') {
        timerCard.style.display = 'none';
        return;
    }

    timerCard.style.display = 'block';
    timeRemaining = totalDuration * 60;
    timeElapsed = 0;
    updateClockDisplay();

    timerInterval = setInterval(() => {
        timeRemaining--;
        timeElapsed++;
        updateClockDisplay();

        const tenPct = (totalDuration * 60) * 0.1;
        const fivePct = (totalDuration * 60) * 0.05;

        if (timeRemaining <= fivePct) {
            clockDisplay.className = 'timer-clock critical';
        } else if (timeRemaining <= tenPct) {
            clockDisplay.className = 'timer-clock warning';
        }

        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            alert('⏰ Time has expired! Your exam will be submitted automatically.');
            submitExam();
        }
    }, 1000);
}

function updateClockDisplay() {
    const clockDisplay = document.getElementById('clock-display');
    const h = Math.floor(timeRemaining / 3600);
    const m = Math.floor((timeRemaining % 3600) / 60);
    const s = timeRemaining % 60;
    const fmt = n => String(n).padStart(2, '0');
    clockDisplay.innerText = `${fmt(h)}:${fmt(m)}:${fmt(s)}`;
}

function loadQuestion(idx) {
    currentIndex = idx;
    const q = activeQuestions[idx];

    document.getElementById('question-index-label').innerText = `Question ${idx + 1} of ${activeQuestions.length}`;
    document.getElementById('badge-unit-label').innerText = q.unit;
    document.getElementById('badge-topic-label').innerText = q.topic;
    document.getElementById('badge-diff-label').innerText = q.difficulty;

    const badgeDiff = document.getElementById('badge-diff-label');
    if (q.difficulty === 'Easy') {
        badgeDiff.style.background = 'rgba(5,150,105,0.15)';
        badgeDiff.style.color = 'var(--primary)';
    } else if (q.difficulty === 'Medium') {
        badgeDiff.style.background = 'rgba(245,158,11,0.15)';
        badgeDiff.style.color = 'var(--accent-amber)';
    } else {
        badgeDiff.style.background = 'rgba(220,38,38,0.15)';
        badgeDiff.style.color = 'var(--accent-crimson)';
    }

    document.getElementById('question-text-box').innerHTML = q.question;

    const prevExp = document.getElementById('practice-explanation-box');
    if (prevExp) prevExp.remove();

    const optionsBox = document.getElementById('options-list-box');
    optionsBox.innerHTML = '';

    const answeredIdx = userAnswers[idx];

    q.options.forEach((optText, optIdx) => {
        const optionCard = document.createElement('div');
        optionCard.className = 'option-card';
        if (answeredIdx === optIdx) optionCard.classList.add('selected');
        optionCard.onclick = () => selectOption(optIdx);

        const letter = String.fromCharCode(65 + optIdx);
        const label = document.createElement('span');
        label.className = 'option-letter';
        label.innerText = letter;

        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.className = 'option-radio';
        radio.name = 'option-group';
        radio.checked = (answeredIdx === optIdx);
        radio.onclick = e => e.stopPropagation();
        radio.onchange = () => selectOption(optIdx);

        const textSpan = document.createElement('span');
        textSpan.className = 'option-text';
        textSpan.innerHTML = optText;

        optionCard.appendChild(label);
        optionCard.appendChild(radio);
        optionCard.appendChild(textSpan);
        optionsBox.appendChild(optionCard);
    });

    document.getElementById('btn-prev-question').disabled = (idx === 0);
    document.getElementById('btn-prev-question').style.opacity = (idx === 0) ? '0.4' : '1.0';

    const nextBtn = document.getElementById('btn-next-question');
    if (idx === activeQuestions.length - 1) {
        nextBtn.innerHTML = 'Submit Exam ✓';
        nextBtn.className = 'nav-btn btn-submit';
        nextBtn.onclick = () => promptSubmit();
    } else {
        nextBtn.innerHTML = 'Next <span>→</span>';
        nextBtn.className = 'btn-action btn-next';
        nextBtn.onclick = () => navigateNext();
    }

    const flagBtn = document.getElementById('btn-flag-question');
    if (flaggedQuestions[idx]) {
        flagBtn.classList.add('active');
        flagBtn.innerHTML = '<span>⚑</span> Flagged';
    } else {
        flagBtn.classList.remove('active');
        flagBtn.innerHTML = '<span>⚑</span> Flag for Review';
    }

    updateNavigationGridUI();
    if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise();
}

function selectOption(optIdx) {
    userAnswers[currentIndex] = optIdx;
    const q = activeQuestions[currentIndex];
    const cards = document.querySelectorAll('.option-card');
    cards.forEach(card => {
        card.classList.remove('selected', 'practice-correct', 'practice-wrong');
        const radio = card.querySelector('.option-radio');
        if (radio) radio.checked = false;
    });
    cards[optIdx].classList.add('selected');
    const radio = cards[optIdx].querySelector('.option-radio');
    if (radio) radio.checked = true;

    // Practice mode: instant feedback + explanation
    if (examMode === 'practice') {
        cards.forEach((card, i) => {
            if (i === q.correct) card.classList.add('practice-correct');
            else if (i === optIdx) card.classList.add('practice-wrong');
        });
        let exp = document.getElementById('practice-explanation-box');
        if (!exp) {
            exp = document.createElement('div');
            exp.id = 'practice-explanation-box';
            const optsBox = document.getElementById('options-list-box');
            optsBox.parentNode.insertBefore(exp, optsBox.nextSibling);
        }
        exp.innerHTML = `<strong>${optIdx === q.correct ? '✅ Correct — சரியான விடை!' : '❌ Wrong — Correct answer is highlighted below'}</strong><br>${q.explanation}`;
    }

    updateProgressIndicator();
    updateNavigationGridUI();
}

function clearSelection() {
    if (userAnswers[currentIndex] === null) return;
    userAnswers[currentIndex] = null;
    const cards = document.querySelectorAll('.option-card');
    cards.forEach(card => {
        card.classList.remove('selected', 'practice-correct', 'practice-wrong');
        const radio = card.querySelector('.option-radio');
        if (radio) radio.checked = false;
    });
    updateProgressIndicator();
    updateNavigationGridUI();
}

function toggleFlag() {
    flaggedQuestions[currentIndex] = !flaggedQuestions[currentIndex];
    const flagBtn = document.getElementById('btn-flag-question');
    if (flaggedQuestions[currentIndex]) {
        flagBtn.classList.add('active');
        flagBtn.innerHTML = '★ Bookmarked';
    } else {
        flagBtn.classList.remove('active');
        flagBtn.innerHTML = '☆ Bookmark this Question';
    }
    updateNavigationGridUI();
    updateProgressIndicator();
}

function navigateNext() {
    if (currentIndex < activeQuestions.length - 1) loadQuestion(currentIndex + 1);
}

function navigatePrev() {
    if (currentIndex > 0) loadQuestion(currentIndex - 1);
}

function goToQuestion(idx) { loadQuestion(idx); }

function updateProgressIndicator() {
    const total = activeQuestions.length;
    const answeredOnly       = userAnswers.filter((a, i) => a !== null && !flaggedQuestions[i]).length;
    const answeredAndFlagged = userAnswers.filter((a, i) => a !== null &&  flaggedQuestions[i]).length;
    const flaggedOnly        = userAnswers.filter((a, i) => a === null &&  flaggedQuestions[i]).length;
    const answeredCount      = answeredOnly + answeredAndFlagged;
    const unanswered         = total - answeredCount - flaggedOnly;
    const pct = Math.round((answeredCount / total) * 100);

    document.getElementById('progress-percent-label').innerText = `${pct}%`;
    document.getElementById('progress-fill-display').style.width = `${pct}%`;
    document.getElementById('progress-numerical-label').innerText = `Answered: ${answeredCount} / ${total}`;

    const set = (id, val) => { const el = document.getElementById(id); if (el) el.innerText = val; };
    set('count-answered',    answeredOnly);
    set('count-flagged-ans', answeredAndFlagged);
    set('count-flagged',     flaggedOnly);
    set('count-unanswered',  unanswered);
}

function updateNavigationGridUI() {
    activeQuestions.forEach((_, idx) => {
        const btn = document.getElementById(`grid-btn-${idx}`);
        if (!btn) return;
        btn.className = 'grid-btn';
        if (idx === currentIndex) btn.classList.add('current');
        const isAnswered = (userAnswers[idx] !== null);
        const isFlagged  = flaggedQuestions[idx];
        if (isAnswered && isFlagged)  btn.classList.add('flagged-answered');
        else if (isAnswered)          btn.classList.add('answered');
        else if (isFlagged)           btn.classList.add('flagged');
    });
}

function promptSubmit() {
    const unansweredCount = userAnswers.filter(a => a === null).length;
    let msg = 'Are you sure you want to submit your mock test?';
    if (unansweredCount > 0) {
        msg = `You have ${unansweredCount} unanswered questions. Submit and view results?`;
    }
    if (confirm(msg)) submitExam();
}

function submitExam() {
    if (timerInterval) clearInterval(timerInterval);

    document.getElementById('active-exam-layout').style.display = 'none';
    document.getElementById('arena-intro').style.display = 'none';
    document.getElementById('arena-category').innerText = 'Report Card Portal';
    document.getElementById('arena-scope').innerText = examMode === 'practice' ? 'Practice Results Review' : 'Official Assessment Report';
    document.getElementById('arena-title').innerText = 'Test Performance Analytics';

    let score = 0, correctCount = 0, incorrectCount = 0, skippedCount = 0;
    const topicStats = {};

    activeQuestions.forEach((q, idx) => {
        const userAns = userAnswers[idx];
        const isCorrect = (userAns === q.correct);
        if (userAns === null) skippedCount++;
        else if (isCorrect) { correctCount++; score++; }
        else incorrectCount++;

        if (!topicStats[q.topic]) topicStats[q.topic] = { unit: q.unit, total: 0, correct: 0 };
        topicStats[q.topic].total++;
        if (isCorrect) topicStats[q.topic].correct++;
    });

    const accuracy = Math.round((correctCount / activeQuestions.length) * 100);
    let durationText = 'Unlimited';
    if (examMode === 'exam') {
        const m = Math.floor(timeElapsed / 60);
        const s = timeElapsed % 60;
        durationText = `${m}m ${s}s`;
    }

    const metricsRow = document.getElementById('metrics-summary-cards');
    metricsRow.innerHTML = `
        <div class="metric-card score">
            <div class="metric-value">${score} / ${activeQuestions.length}</div>
            <div class="metric-name">Total Marks</div>
        </div>
        <div class="metric-card" style="border-color:var(--secondary)">
            <div class="metric-value" style="color:var(--secondary)">${accuracy}%</div>
            <div class="metric-name">Accuracy Rate</div>
        </div>
        <div class="metric-card correct">
            <div class="metric-value">${correctCount}</div>
            <div class="metric-name">Correct Answers</div>
        </div>
        <div class="metric-card incorrect">
            <div class="metric-value">${incorrectCount}</div>
            <div class="metric-name">Wrong Answers</div>
        </div>`;

    const subCardText = document.createElement('div');
    subCardText.style.cssText = 'display:flex;justify-content:space-between;font-size:13px;color:var(--text-secondary);margin-bottom:25px;padding:0 10px;';
    subCardText.innerHTML = `<span><strong>Skipped:</strong> ${skippedCount} Questions</span><span><strong>Duration:</strong> ${durationText}</span>`;
    metricsRow.parentNode.insertBefore(subCardText, metricsRow.nextSibling);

    const analyticsBox = document.getElementById('analytics-list-box');
    analyticsBox.innerHTML = '';
    Object.keys(topicStats).forEach(topic => {
        const stat = topicStats[topic];
        const rate = Math.round((stat.correct / stat.total) * 100);
        let labelClass = 'fill-poor', rating = 'Needs Revision';
        if (rate >= 80)      { labelClass = 'fill-excel'; rating = 'Excellent (Mastery)'; }
        else if (rate >= 50) { labelClass = 'fill-avg';   rating = 'Average (Review Recommended)'; }

        const item = document.createElement('div');
        item.className = 'analytics-item';
        item.innerHTML = `
            <div class="analytics-header">
                <span>${topic} (${stat.unit})</span>
                <span class="analytics-meta">${stat.correct} / ${stat.total} Correct (${rate}%)</span>
            </div>
            <div class="analytics-bar-track">
                <div class="analytics-bar-fill ${labelClass}" style="width:${rate}%;"></div>
            </div>
            <div style="font-size:11px;color:var(--text-secondary);margin-top:6px;text-align:right;">
                Strength Status: <strong>${rating}</strong>
            </div>`;
        analyticsBox.appendChild(item);
    });

    const reviewList = document.getElementById('solutions-review-list');
    reviewList.innerHTML = '';
    activeQuestions.forEach((q, idx) => {
        const userAns = userAnswers[idx];
        const isCorrect = (userAns === q.correct);
        const itemBox = document.createElement('div');
        itemBox.className = 'review-item';

        let statusBadgeClass = 'status-skipped', statusText = 'SKIPPED';
        if (userAns !== null) {
            if (isCorrect) { statusBadgeClass = 'status-correct'; statusText = 'CORRECT'; itemBox.classList.add('correct-box'); }
            else           { statusBadgeClass = 'status-incorrect'; statusText = 'WRONG';   itemBox.classList.add('incorrect-box'); }
        } else {
            itemBox.classList.add('skipped-box');
        }

        let optionsHTML = '';
        q.options.forEach((optText, optIdx) => {
            let stateClass = '', selectionMarker = '';
            if (optIdx === q.correct)  { stateClass = 'is-correct';    selectionMarker = ' (Correct Answer)'; }
            else if (optIdx === userAns) { stateClass = 'user-selected'; selectionMarker = ' (Your Answer)'; }
            const letter = String.fromCharCode(65 + optIdx);
            optionsHTML += `<div class="review-option ${stateClass}"><span class="review-opt-letter">${letter}</span><strong>${optText}</strong>${selectionMarker}</div>`;
        });

        itemBox.innerHTML = `
            <div class="review-header">
                <span style="font-family:'Outfit';font-weight:bold;color:var(--text-primary);">Question ${idx + 1}</span>
                <span class="review-status-badge ${statusBadgeClass}">${statusText}</span>
            </div>
            <div class="q-badge-row" style="margin-bottom:12px;">
                <span class="q-badge badge-unit">${q.unit}</span>
                <span class="q-badge badge-topic">${q.topic}</span>
            </div>
            <div class="review-question">${q.question}</div>
            <div class="options-list">${optionsHTML}</div>
            <div class="review-explanation">
                <strong style="color:var(--primary);">Explanation:</strong>
                <p style="margin-top:6px;">${q.explanation}</p>
            </div>`;
        reviewList.appendChild(itemBox);
    });

    document.getElementById('results-portal-layout').style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise();
}
