// Math Tutor Game Logic

let currentMode = '';
let num1 = 0, num2 = 0;
let mixedProblem = null;
let correctAnswer = 0;
let currentExplanationHTML = '';
let currentSessionScore = 0;
// Updated high scores for Grade 1-6
let highScores = {
    'grade1': 0, 'grade2': 0, 'grade3': 0,
    'grade4': 0, 'grade5': 0, 'grade6': 0
};

function initMathGame() {
    loadHighScores();
    updateMenuScores();
}

function loadHighScores() {
    const saved = localStorage.getItem('mathTutorHighScores_v2');
    if (saved) highScores = JSON.parse(saved);
}

function saveHighScores() {
    localStorage.setItem('mathTutorHighScores_v2', JSON.stringify(highScores));
}

function updateMenuScores() {
    for (const [m, s] of Object.entries(highScores)) {
        const el = document.getElementById(`score-${m}`);
        if (el) el.innerText = `紀錄: ${s}`;
    }
}

function startPractice(mode) {
    currentMode = mode;
    currentSessionScore = 0;
    document.getElementById('home-menu').style.display = 'none';
    document.getElementById('practice-area').style.display = 'block';

    const titles = {
        'grade1': '一年級：20以內加減法',
        'grade2': '二年級：100以內加減 + 九九乘法',
        'grade3': '三年級：千以內加減 + 直式乘除',
        'grade4': '四年級：萬以內加減 + 二位數乘除',
        'grade5': '五年級：大數運算 + 四則混合',
        'grade6': '六年級：進階混合運算挑戰'
    };

    document.getElementById('mode-title').innerText = titles[mode] || '數學練習';
    updateScoreUI();
    generateProblem();
}

function updateScoreUI() {
    const currEl = document.getElementById('current-score');
    currEl.innerText = currentSessionScore;
    document.getElementById('best-score').innerText = highScores[currentMode] || 0;
    if (highScores[currentMode] > 0 && currentSessionScore > highScores[currentMode]) {
        currEl.classList.add('new-record-anim');
    } else {
        currEl.classList.remove('new-record-anim');
    }
}

function goHome() {
    document.getElementById('practice-area').style.display = 'none';
    document.getElementById('home-menu').style.display = 'block';
    updateMenuScores();
    resetUI();
}

function generateProblem() {
    resetUI();
    const input = document.getElementById('answer-input');
    input.value = '';
    generateGradeProblem(currentMode);
}

function generateGradeProblem(grade) {
    let type, n1, n2;

    // Grade 1: Add/Sub within 20
    if (grade === 'grade1') {
        type = Math.random() > 0.5 ? 'add' : 'sub';
        if (type === 'add') {
            n1 = r(1, 10); n2 = r(1, 10);
            correctAnswer = n1 + n2;
            setProblem(`${n1} + ${n2} = ?`);
            prepareBasicExplanation(n1, n2, '+');
        } else {
            n1 = r(5, 19); n2 = r(1, n1);
            correctAnswer = n1 - n2;
            setProblem(`${n1} - ${n2} = ?`);
            prepareBasicExplanation(n1, n2, '-');
        }
    }
    // Grade 2: Add/Sub within 100, Mul 1-9
    else if (grade === 'grade2') {
        const rand = Math.random();
        if (rand < 0.4) { // Add
            n1 = r(10, 89); n2 = r(10, 100 - n1);
            if (n1 + n2 > 100) n2 = r(1, 9);
            correctAnswer = n1 + n2;
            setProblem(`${n1} + ${n2} = ?`);
            prepareBasicExplanation(n1, n2, '+');
        } else if (rand < 0.8) { // Sub
             n1 = r(20, 99); n2 = r(10, n1 - 10);
             correctAnswer = n1 - n2;
             setProblem(`${n1} - ${n2} = ?`);
             prepareBasicExplanation(n1, n2, '-');
        } else { // Mul
            n1 = r(2, 9); n2 = r(2, 9);
            correctAnswer = n1 * n2;
            setProblem(`${n1} × ${n2} = ?`);
            prepareBasicExplanation(n1, n2, '×');
        }
    }
    // Grade 3: Add/Sub within 1000, Mul 2d*1d, Div 2d/1d
    else if (grade === 'grade3') {
        const rand = Math.random();
        if (rand < 0.25) { // Add
            n1 = r(100, 800); n2 = r(100, 999 - n1);
            correctAnswer = n1 + n2;
            setProblem(`${n1} + ${n2} = ?`);
            prepareBasicExplanation(n1, n2, '+');
        } else if (rand < 0.5) { // Sub
            n1 = r(200, 999); n2 = r(100, n1 - 100);
            correctAnswer = n1 - n2;
            setProblem(`${n1} - ${n2} = ?`);
            prepareBasicExplanation(n1, n2, '-');
        } else if (rand < 0.75) { // Mul 2d * 1d
            n1 = r(10, 99); n2 = r(2, 9);
            correctAnswer = n1 * n2;
            setProblem(`${n1} × ${n2} = ?`);
            prepareBasicExplanation(n1, n2, '×');
        } else { // Div 2d / 1d
            n2 = r(2, 9);
            correctAnswer = r(11, 99);
            n1 = n2 * correctAnswer;
            setProblem(`${n1} ÷ ${n2} = ?`);
            prepareBasicExplanation(n1, n2, '÷');
        }
    }
    // Grade 4: Larger numbers + Mul 2d*2d + Div 3d/1d
    else if (grade === 'grade4') {
        const rand = Math.random();
        if (rand < 0.2) { // Add
            n1 = r(1000, 8000); n2 = r(1000, 9000 - n1);
            correctAnswer = n1 + n2;
            setProblem(`${n1} + ${n2} = ?`);
            prepareBasicExplanation(n1, n2, '+');
        } else if (rand < 0.4) { // Sub
            n1 = r(2000, 9999); n2 = r(1000, n1 - 1000);
            correctAnswer = n1 - n2;
            setProblem(`${n1} - ${n2} = ?`);
            prepareBasicExplanation(n1, n2, '-');
        } else if (rand < 0.7) { // Mul 2d * 2d
            n1 = r(11, 99); n2 = r(11, 99);
            correctAnswer = n1 * n2;
            setProblem(`${n1} × ${n2} = ?`);
            prepareBasicExplanation(n1, n2, '×');
        } else { // Div 3d / 1d or 3d / 2d
            n2 = r(2, 20);
            correctAnswer = r(10, 200);
            n1 = n2 * correctAnswer;
            setProblem(`${n1} ÷ ${n2} = ?`);
            prepareBasicExplanation(n1, n2, '÷');
        }
    }
    // Grade 5 & 6: Mixed Operations
    else if (grade === 'grade5' || grade === 'grade6') {
        generateMixedProblem(grade);
    }
}

function prepareBasicExplanation(a, b, op) {
    let logic = "";
    if (op === '+') logic = `把 ${a} 和 ${b} 加在一起。`;
    if (op === '-') logic = `從 ${a} 減去 ${b}。`;
    if (op === '×') logic = `${a} 乘以 ${b}。`;
    if (op === '÷') logic = `${a} 除以 ${b}。`;
    currentExplanationHTML = `<p style="font-size:1.2rem;">${logic}</p><div class="step-box">答案是： ${correctAnswer}</div>`;
}

function generateMixedProblem(grade) {
    const type = Math.floor(Math.random() * 5);
    let n1, n2, n3, op2, midVal;

    // Adjust difficulty for Grade 6 (larger numbers)
    const isG6 = grade === 'grade6';
    const scale = isG6 ? 2 : 1;

    if (type === 0) { // A +- B +- C
        n1 = r(20 * scale, 90 * scale); n2 = r(10 * scale, 50 * scale); n3 = r(10 * scale, 50 * scale);
        let op1 = Math.random() > 0.5 ? '+' : '-';
        op2 = Math.random() > 0.5 ? '+' : '-';
        if (op1 === '-' && n1 < n2) n1 += n2;
        let val1 = (op1 === '+') ? n1 + n2 : n1 - n2;
        if (op2 === '-' && val1 < n3) op2 = '+';
        correctAnswer = (op2 === '+') ? val1 + n3 : val1 - n3;
        mixedProblem = {
            text: `${n1} ${op1} ${n2} ${op2} ${n3} = ?`,
            html: generateStepHTML('只有加減法時，從左算到右', `${n1} ${op1} ${n2} = ${val1}`, `${val1} ${op2} ${n3} = ${correctAnswer}`)
        };
    } else if (type === 1) { // A x B +- C
        n1 = r(2, 9 + (isG6?5:0)); n2 = r(2, 9 + (isG6?5:0)); midVal = n1 * n2; n3 = r(10, 90 * scale);
        op2 = Math.random() > 0.5 ? '+' : '-';
        if (op2 === '-' && midVal < n3) n3 = r(1, midVal - 1);
        correctAnswer = (op2 === '+') ? midVal + n3 : midVal - n3;
        mixedProblem = {
            text: `${n1} × ${n2} ${op2} ${n3} = ?`,
            html: generateStepHTML('由左而右，先算乘法', `${n1} × ${n2} = ${midVal}`, `${midVal} ${op2} ${n3} = ${correctAnswer}`)
        };
    } else if (type === 2) { // A +- B x C
        n2 = r(2, 9 + (isG6?5:0)); n3 = r(2, 9 + (isG6?5:0)); midVal = n2 * n3; n1 = r(10, 90 * scale);
        let op1 = Math.random() > 0.5 ? '+' : '-';
        if (op1 === '-' && n1 < midVal) n1 = midVal + r(5, 20);
        correctAnswer = (op1 === '+') ? n1 + midVal : n1 - midVal;
        mixedProblem = {
            text: `${n1} ${op1} ${n2} × ${n3} = ?`,
            html: generateStepHTML('注意！先乘除，後加減', `先算後面： ${n2} × ${n3} = ${midVal}`, `再算前面： ${n1} ${op1} ${midVal} = ${correctAnswer}`)
        };
    } else if (type === 3) { // A / B +- C
        n2 = r(2, 9); let q = r(2, 9 + (isG6?5:0)); n1 = n2 * q; n3 = r(10, 90 * scale);
        op2 = Math.random() > 0.5 ? '+' : '-';
        if (op2 === '-' && q < n3) op2 = '+';
        if (op2 === '-' && q > n3) correctAnswer = q - n3; else { op2 = '+'; correctAnswer = q + n3; }
        mixedProblem = {
            text: `${n1} ÷ ${n2} ${op2} ${n3} = ?`,
            html: generateStepHTML('由左而右，先算除法', `${n1} ÷ ${n2} = ${q}`, `${q} ${op2} ${n3} = ${correctAnswer}`)
        };
    } else { // A +- B / C
        n2 = r(2, 9); let q = r(2, 9 + (isG6?5:0)); let divPart = n2 * q;
        let C = n2; let Q = q; let B = divPart; let A = r(10, 90 * scale);
        let op1 = Math.random() > 0.5 ? '+' : '-';
        if (op1 === '-' && A < Q) A = Q + r(5, 20);
        correctAnswer = (op1 === '+') ? A + Q : A - Q;
        mixedProblem = {
            text: `${A} ${op1} ${B} ÷ ${C} = ?`,
            html: generateStepHTML('看到除號要先算！(先乘除後加減)', `先算後面： ${B} ÷ ${C} = ${Q}`, `再算前面： ${A} ${op1} ${Q} = ${correctAnswer}`)
        };
    }
    setProblem(mixedProblem.text);
}

function checkAnswer() {
    const userVal = document.getElementById('answer-input').value;
    if (userVal === '') { return; }
    const userAnswer = parseInt(userVal);
    const feedback = document.getElementById('mini-feedback');
    prepareExplanation();

    if (userAnswer === correctAnswer) {
        currentSessionScore += 10;
        let isNewRecord = false;
        if (currentSessionScore > (highScores[currentMode] || 0)) {
            highScores[currentMode] = currentSessionScore;
            saveHighScores();
            isNewRecord = true;
        }
        updateScoreUI();
        document.getElementById('keypad').style.display = 'none';
        document.getElementById('result-panel').style.display = 'block';
        const resultMsg = document.getElementById('result-msg');
        const resultScore = document.getElementById('result-score-text');
        if (isNewRecord && currentSessionScore > 10) {
            resultMsg.innerHTML = "🏆 破紀錄啦！";
            resultMsg.style.color = "#d0021b";
        } else {
            resultMsg.innerHTML = "🎉 答對了！";
            resultMsg.style.color = "var(--success-color)";
        }
        resultScore.innerText = `本次得分: ${currentSessionScore}`;
        feedback.innerHTML = "";
    } else {
        feedback.innerHTML = "<span style='color:red'>💪 加油，看看解題思路！</span>";
        document.getElementById('explain-trigger').style.display = 'inline-block';
        document.getElementById('explain-trigger').innerText = "💡 點我看怎麼算";
    }
}

function appendNumber(num) { const input = document.getElementById('answer-input'); if (input.value.length < 6) input.value += num; }
function backspace() { const input = document.getElementById('answer-input'); input.value = input.value.slice(0, -1); }
function clearInput() { document.getElementById('answer-input').value = ''; }
function setProblem(text) { document.getElementById('problem-text').innerText = text; }

function resetUI() {
    document.getElementById('mini-feedback').innerHTML = "";
    document.getElementById('keypad').style.display = 'grid';
    document.getElementById('result-panel').style.display = 'none';
    document.getElementById('check-btn').style.display = 'none';
    document.getElementById('next-btn').style.display = 'none';
    document.getElementById('explain-trigger').style.display = 'none';
    document.getElementById('explain-trigger').innerText = "💡 查看解題思路";
}

function generateStepHTML(hint, s1, s2) { return `<div style="color:#666; margin-bottom:10px;">💡 提示：${hint}</div><div class="step-box"><strong>Step 1:</strong><br> ${s1}</div><div class="step-box" style="border-left-color: var(--success-color);"><strong>Step 2:</strong><br> ${s2}</div>`; }

function prepareExplanation() {
    if (currentMode === 'grade5' || currentMode === 'grade6') currentExplanationHTML = mixedProblem.html;
    // For other grades, explanation is already prepared in generateGradeProblem or basic types
}

function openModal() { document.getElementById('modal-body').innerHTML = currentExplanationHTML; const modal = document.getElementById('explanation-modal'); modal.style.display = 'flex'; setTimeout(() => modal.classList.add('active'), 10); document.getElementById('answer-input').blur(); }
function closeModal() { const modal = document.getElementById('explanation-modal'); modal.classList.remove('active'); setTimeout(() => modal.style.display = 'none', 300); }
function closeModalOutside(event) { if (event.target.id === 'explanation-modal') closeModal(); }
