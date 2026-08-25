// Core Controller for the GK MCQ Exam Engine

let activeQuestions = [];
let currentIndex = 0;
let userAnswers = [];
let flaggedQuestions = [];
let examMode = 'practice';
let totalDuration = 15;
let timeRemaining = 0;
let timeElapsed = 0;
let timerInterval = null;

window.addEventListener('DOMContentLoaded', () => { initExam(); });

function loadScript(url) {
    return new Promise((resolve, reject) => {
        const existing = document.querySelector(`script[src="${url}"]`);
        if (existing) { resolve(); return; }
        const script = document.createElement('script');
        script.src = url;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error(`Failed to load: ${url}`));
        document.body.appendChild(script);
    });
}

async function initExam() {
    const params = new URLSearchParams(window.location.search);
    const scope = params.get('scope') || 'all';
    examMode = params.get('mode') || 'practice';
    totalDuration = parseInt(params.get('duration')) || 15;

    const questionBox = document.getElementById('question-text-box');
    questionBox.innerHTML = '<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:50px 20px;color:var(--text-secondary);text-align:center;"><h3 style="font-family:Outfit,sans-serif;font-size:18px;font-weight:700;color:var(--text-primary);margin:0 0 8px 0;">Loading Questions…</h3><p style="font-size:13px;margin:0;max-width:320px;">Fetching question bank…</p></div>';

    try {
        if (scope === 'all') {
            const promises = [];
            for (let i = 1; i <= 10; i++) promises.push(loadScript(`js/questions/unit${i}.js?v=1`));
            await Promise.all(promises);
            activeQuestions = [];
            for (let i = 1; i <= 10; i++) {
                const unitQs = window[`UNIT_${i}_QUESTIONS`];
                if (unitQs && Array.isArray(unitQs)) {
                    const shuffled = [...unitQs]; shuffleArray(shuffled);
                    activeQuestions.push(...shuffled.slice(0, 20));
                } else { throw new Error(`Question bank not found: UNIT_${i}_QUESTIONS`); }
            }
        } else {
            const scopeMap = { unit1:1, unit2:2, unit3:3, unit4:4, unit5:5, unit6:6, unit7:7, unit8:8, unit9:9, unit10:10 };
            const unitNum = scopeMap[scope] || 1;
            await loadScript(`js/questions/unit${unitNum}.js?v=1`);
            const unitQs = window[`UNIT_${unitNum}_QUESTIONS`];
            if (unitQs && Array.isArray(unitQs)) { activeQuestions = [...unitQs]; }
            else { throw new Error(`Question bank not found: UNIT_${unitNum}_QUESTIONS`); }
        }

        if (activeQuestions.length === 0) {
            questionBox.innerHTML = '<div style="color:var(--accent-crimson);padding:20px;text-align:center;"><strong>⚠️ Error:</strong> No questions found.</div>';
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
        questionBox.innerHTML = `<div style="color:var(--accent-crimson);padding:30px;text-align:center;"><strong>⚠️ Failed to load</strong><p style="font-size:13px;margin:8px 0 0 0;">${err.message}</p><a href="index.html" style="margin-top:15px;display:inline-flex;text-decoration:none;background:var(--bg-hover);padding:8px 16px;border-radius:8px;">Return to Portal</a></div>`;
    }
}

function shuffleArray(a) { for (let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} }

function updateHeaderLabels(scope) {
    const scopeLabel = document.getElementById('arena-scope');
    const titleLabel = document.getElementById('arena-title');
    const names = {
        unit1:'History of India', unit2:'History of Tamil Nadu', unit3:'Indian Polity',
        unit4:'Geography', unit5:'General Science', unit6:'Current Affairs & Sports',
        unit7:'Indian Economy', unit8:'Science & Technology', unit9:'Aptitude & Mental Ability', unit10:'Abbreviations'
    };
    let scopeText, titleText;
    if (scope === 'all') { scopeText = 'General Mock Test'; titleText = 'Full-Length GK Mock Exam'; }
    else { scopeText = `${names[scope] || scope} Practice`; titleText = `${names[scope] || scope} Specialty Drill`; }
    const modeTag = examMode === 'practice' ? 'Practice Mode' : 'Timed Exam';
    scopeLabel.innerText = `${scopeText} (${modeTag})`;
    titleLabel.innerText = titleText;
    const infoBar = document.getElementById('arena-scope-bar');
    if (infoBar) infoBar.innerText = `${scopeText} · ${modeTag}`;
}

function setupNavigationGrid() {
    const gridBox = document.getElementById('grid-navigation-box');
    gridBox.innerHTML = "";
    activeQuestions.forEach((_, idx) => {
        const btn = document.createElement('button');
        btn.className = "grid-btn"; btn.id = `grid-btn-${idx}`; btn.innerText = idx + 1;
        btn.onclick = () => goToQuestion(idx);
        gridBox.appendChild(btn);
    });
}

function setupTimer() {
    const timerCard = document.getElementById('timer-side-card');
    if (examMode === 'practice') { timerCard.style.display = 'none'; return; }
    timerCard.style.display = 'block';
    timeRemaining = totalDuration * 60; timeElapsed = 0;
    updateClockDisplay();
    timerInterval = setInterval(() => {
        timeRemaining--; timeElapsed++; updateClockDisplay();
        const pct = (totalDuration * 60) * 0.1;
        const p5 = (totalDuration * 60) * 0.05;
        const cd = document.getElementById('clock-display');
        if (timeRemaining <= p5) cd.className = "timer-clock critical";
        else if (timeRemaining <= pct) cd.className = "timer-clock warning";
        if (timeRemaining <= 0) { clearInterval(timerInterval); alert("⏰ Time expired! Submitting…"); submitExam(); }
    }, 1000);
}

function updateClockDisplay() {
    const cd = document.getElementById('clock-display');
    const h = Math.floor(timeRemaining/3600), m = Math.floor((timeRemaining%3600)/60), s = timeRemaining%60;
    cd.innerText = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

function loadQuestion(idx) {
    currentIndex = idx;
    const q = activeQuestions[idx];
    document.getElementById('question-index-label').innerText = `Question ${idx+1} of ${activeQuestions.length}`;
    document.getElementById('badge-unit-label').innerText = q.unit;
    document.getElementById('badge-topic-label').innerText = q.topic;
    document.getElementById('badge-diff-label').innerText = q.difficulty;
    const bd = document.getElementById('badge-diff-label');
    if (q.difficulty==='Easy'){bd.style.background='rgba(16,185,129,0.15)';bd.style.color='var(--accent-emerald)';}
    else if (q.difficulty==='Medium'){bd.style.background='rgba(245,158,11,0.15)';bd.style.color='var(--accent-amber)';}
    else{bd.style.background='rgba(239,68,68,0.15)';bd.style.color='var(--accent-crimson)';}

    document.getElementById('question-text-box').innerHTML = q.question;
    const prevExp = document.getElementById('practice-explanation-box');
    if (prevExp) prevExp.remove();

    const optionsBox = document.getElementById('options-list-box');
    optionsBox.innerHTML = "";
    const answeredIdx = userAnswers[idx];

    q.options.forEach((optText, optIdx) => {
        const card = document.createElement('div');
        card.className = "option-card";
        if (answeredIdx === optIdx) card.classList.add('selected');
        card.onclick = () => selectOption(optIdx);
        const radio = document.createElement('input');
        radio.type = "radio"; radio.className = "option-radio"; radio.name = "opt-group";
        radio.checked = (answeredIdx === optIdx); radio.onclick = e => e.stopPropagation();
        radio.onchange = () => selectOption(optIdx);
        const span = document.createElement('span');
        span.className = "option-text"; span.innerHTML = optText;
        card.appendChild(radio); card.appendChild(span);
        optionsBox.appendChild(card);
    });

    document.getElementById('btn-prev-question').disabled = (idx===0);
    document.getElementById('btn-prev-question').style.opacity = (idx===0)?'0.4':'1.0';
    const nextBtn = document.getElementById('btn-next-question');
    if (idx === activeQuestions.length - 1) {
        nextBtn.innerHTML = 'Submit Exam ✓'; nextBtn.className = "nav-btn btn-submit";
        nextBtn.onclick = () => promptSubmit();
    } else {
        nextBtn.innerHTML = 'Next →'; nextBtn.className = "nav-btn btn-next";
        nextBtn.onclick = () => navigateNext();
    }

    const flagBtn = document.getElementById('btn-flag-question');
    if (flaggedQuestions[idx]) { flagBtn.classList.add('active'); flagBtn.innerHTML = '★ Bookmarked'; }
    else { flagBtn.classList.remove('active'); flagBtn.innerHTML = '☆ Bookmark this Question'; }

    updateNavigationGridUI();
}

function selectOption(optIdx) {
    userAnswers[currentIndex] = optIdx;
    const cards = document.querySelectorAll('.option-card');
    cards.forEach(c => { c.classList.remove('selected','practice-correct','practice-wrong'); c.querySelector('.option-radio').checked=false; });
    cards[optIdx].classList.add('selected'); cards[optIdx].querySelector('.option-radio').checked = true;
    updateProgressIndicator(); updateNavigationGridUI();
}

function clearSelection() {
    if (userAnswers[currentIndex]===null) return;
    userAnswers[currentIndex] = null;
    document.querySelectorAll('.option-card').forEach(c => { c.classList.remove('selected','practice-correct','practice-wrong'); c.querySelector('.option-radio').checked=false; });
    updateProgressIndicator(); updateNavigationGridUI();
}

function toggleFlag() {
    flaggedQuestions[currentIndex] = !flaggedQuestions[currentIndex];
    const fb = document.getElementById('btn-flag-question');
    if (flaggedQuestions[currentIndex]) { fb.classList.add('active'); fb.innerHTML = '★ Bookmarked'; }
    else { fb.classList.remove('active'); fb.innerHTML = '☆ Bookmark this Question'; }
    updateNavigationGridUI(); updateProgressIndicator();
}

function navigateNext() { if (currentIndex < activeQuestions.length-1) loadQuestion(currentIndex+1); }
function navigatePrev() { if (currentIndex > 0) loadQuestion(currentIndex-1); }
function goToQuestion(idx) { loadQuestion(idx); }

function updateProgressIndicator() {
    const total = activeQuestions.length;
    const answeredOnly = userAnswers.filter((a,i)=>a!==null&&!flaggedQuestions[i]).length;
    const answeredFlagged = userAnswers.filter((a,i)=>a!==null&&flaggedQuestions[i]).length;
    const flaggedOnly = userAnswers.filter((a,i)=>a===null&&flaggedQuestions[i]).length;
    const answered = answeredOnly + answeredFlagged;
    const unanswered = total - answered - flaggedOnly;
    const pct = Math.round((answered/total)*100);
    document.getElementById('progress-percent-label').innerText = `${pct}%`;
    document.getElementById('progress-fill-display').style.width = `${pct}%`;
    document.getElementById('progress-numerical-label').innerText = `Answered: ${answered} / ${total}`;
    const set=(id,v)=>{const e=document.getElementById(id);if(e)e.innerText=v;};
    set('count-answered',answeredOnly); set('count-flagged-ans',answeredFlagged);
    set('count-flagged',flaggedOnly); set('count-unanswered',unanswered);
}

function updateNavigationGridUI() {
    activeQuestions.forEach((_,idx)=>{
        const btn = document.getElementById(`grid-btn-${idx}`);
        if (!btn) return;
        btn.className = "grid-btn";
        if (idx===currentIndex) btn.classList.add('current');
        const ans = userAnswers[idx]!==null, fl = flaggedQuestions[idx];
        if (ans&&fl) btn.classList.add('flagged-answered');
        else if (ans) btn.classList.add('answered');
        else if (fl) btn.classList.add('flagged');
    });
}

function promptSubmit() {
    const unanswered = userAnswers.filter(a=>a===null).length;
    let msg = "Submit your mock test?";
    if (unanswered > 0) msg = `${unanswered} unanswered questions. Submit now?`;
    if (confirm(msg)) submitExam();
}

function submitExam() {
    if (timerInterval) clearInterval(timerInterval);
    document.getElementById('active-exam-layout').style.display = 'none';
    document.getElementById('arena-intro').style.display = 'none';
    document.getElementById('arena-category').innerText = "Report Card";
    document.getElementById('arena-scope').innerText = examMode==='practice'?"Practice Results":"Assessment Report";
    document.getElementById('arena-title').innerText = "Performance Analytics";

    let score=0, correct=0, incorrect=0, skipped=0;
    const topicStats = {};
    activeQuestions.forEach((q,idx)=>{
        const ua = userAnswers[idx], isCorrect = (ua===q.correct);
        if (ua===null) skipped++; else if (isCorrect){correct++;score++;} else incorrect++;
        if (!topicStats[q.topic]) topicStats[q.topic]={unit:q.unit,total:0,correct:0};
        topicStats[q.topic].total++;
        if (isCorrect) topicStats[q.topic].correct++;
    });

    const accuracy = Math.round((correct/activeQuestions.length)*100);
    let durationText = "Unlimited";
    if (examMode==='exam'){const m=Math.floor(timeElapsed/60),s=timeElapsed%60;durationText=`${m}m ${s}s`;}

    const metricsRow = document.getElementById('metrics-summary-cards');
    metricsRow.innerHTML = `
        <div class="metric-card score"><div class="metric-value">${score} / ${activeQuestions.length}</div><div class="metric-name">Total Marks</div></div>
        <div class="metric-card" style="border-color:var(--accent-purple)"><div class="metric-value" style="color:var(--accent-purple)">${accuracy}%</div><div class="metric-name">Accuracy</div></div>
        <div class="metric-card correct"><div class="metric-value">${correct}</div><div class="metric-name">Correct</div></div>
        <div class="metric-card incorrect"><div class="metric-value">${incorrect}</div><div class="metric-name">Wrong</div></div>`;
    const sub = document.createElement('div');
    sub.style.cssText = "display:flex;justify-content:space-between;font-size:13px;color:var(--text-secondary);margin-bottom:25px;padding:0 10px;";
    sub.innerHTML = `<span><strong>Skipped:</strong> ${skipped}</span><span><strong>Duration:</strong> ${durationText}</span>`;
    metricsRow.parentNode.insertBefore(sub, metricsRow.nextSibling);

    const analyticsBox = document.getElementById('analytics-list-box');
    analyticsBox.innerHTML = "";
    Object.keys(topicStats).forEach(topic=>{
        const st=topicStats[topic], rate=Math.round((st.correct/st.total)*100);
        let lc="fill-poor",rt="Needs Revision";
        if(rate>=80){lc="fill-excel";rt="Excellent";} else if(rate>=50){lc="fill-avg";rt="Average";}
        const item=document.createElement('div');item.className="analytics-item";
        item.innerHTML=`<div class="analytics-header"><span>${topic} (${st.unit})</span><span class="analytics-meta">${st.correct}/${st.total} (${rate}%)</span></div><div class="analytics-bar-track"><div class="analytics-bar-fill ${lc}" style="width:${rate}%;"></div></div><div style="font-size:11px;color:var(--text-secondary);margin-top:6px;text-align:right;">${rt}</div>`;
        analyticsBox.appendChild(item);
    });

    const reviewList = document.getElementById('solutions-review-list');
    reviewList.innerHTML = "";
    activeQuestions.forEach((q,idx)=>{
        const ua=userAnswers[idx],isCorrect=(ua===q.correct);
        const itemBox=document.createElement('div');itemBox.className="review-item";
        let sc="status-skipped",st="SKIPPED";
        if(ua!==null){if(isCorrect){sc="status-correct";st="CORRECT";itemBox.classList.add('correct-box');}else{sc="status-incorrect";st="WRONG";itemBox.classList.add('incorrect-box');}}else{itemBox.classList.add('skipped-box');}
        let optHTML="";
        q.options.forEach((ot,oi)=>{
            let cls="",mk="";
            if(oi===q.correct){cls="is-correct";mk=" (Correct)";}else if(oi===ua){cls="user-selected";mk=" (Your Answer)";}
            optHTML+=`<div class="review-option ${cls}"><strong>${ot}</strong>${mk}</div>`;
        });
        itemBox.innerHTML=`<div class="review-header"><span style="font-family:Outfit;font-weight:bold;">Q${idx+1}</span><span class="review-status-badge ${sc}">${st}</span></div><div class="q-badge-row" style="margin-bottom:12px;"><span class="q-badge badge-unit">${q.unit}</span><span class="q-badge badge-topic">${q.topic}</span></div><div class="review-question">${q.question}</div><div class="options-list">${optHTML}</div><div class="review-explanation"><strong style="color:var(--accent-blue);">Solution:</strong><p style="margin-top:6px;">${q.explanation}</p></div>`;
        reviewList.appendChild(itemBox);
    });

    document.getElementById('results-portal-layout').style.display = 'block';
    window.scrollTo({top:0,behavior:'smooth'});
}
