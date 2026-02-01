// Math Tutor Game Logic

let currentMode = '';
let num1 = 0, num2 = 0;
let problemData = null; // Store current problem details
let correctAnswer = 0;
let currentExplanationHTML = '';
let currentSessionScore = 0;
let highScores = {
    'grade1': 0, 'grade2': 0, 'grade3': 0,
    'grade4': 0, 'grade5': 0, 'grade6': 0
};

function initMathGame() {
    loadHighScores();
    updateMenuScores();
}

function loadHighScores() {
    const saved = localStorage.getItem('mathTutorHighScores');
    if (saved) {
        const parsed = JSON.parse(saved);
        // Merge saved scores with default structure to handle old data or missing keys
        highScores = { ...highScores, ...parsed };
    }
}
function saveHighScores() { localStorage.setItem('mathTutorHighScores', JSON.stringify(highScores)); }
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
        'grade1': '一年級 (基礎加減)',
        'grade2': '二年級 (進階加減+乘法)',
        'grade3': '三年級 (千位加減+乘除)',
        'grade4': '四年級 (萬位加減+大數乘除)',
        'grade5': '五年級 (四則混合運算)',
        'grade6': '六年級 (高階運算挑戰)'
    };

    document.getElementById('mode-title').innerText = titles[mode] || '練習模式';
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
    generateGradeProblem();
}

function generateGradeProblem() {
    switch (currentMode) {
        case 'grade1': generateGrade1Problem(); break;
        case 'grade2': generateGrade2Problem(); break;
        case 'grade3': generateGrade3Problem(); break;
        case 'grade4': generateGrade4Problem(); break;
        case 'grade5': generateGrade5Problem(); break;
        case 'grade6': generateGrade6Problem(); break;
        default: generateGrade1Problem();
    }
}

// Grade 1: Addition and subtraction within 20, answer non-negative
function generateGrade1Problem() {
    const type = Math.random() > 0.5 ? '+' : '-';
    if (type === '+') {
        num1 = r(1, 10);
        num2 = r(1, 10);
        correctAnswer = num1 + num2;
        problemData = { text: `${num1} + ${num2} = ?`, hint: '把兩個數合起來' };
    } else {
        num1 = r(5, 20);
        num2 = r(1, num1 - 1); // Ensure result > 0
        correctAnswer = num1 - num2;
        problemData = { text: `${num1} - ${num2} = ?`, hint: '從第一個數拿走第二個數' };
    }
    setProblem(problemData.text);
}

// Grade 2: Add/Sub within 100, Multiplication table (1-9)
function generateGrade2Problem() {
    const type = Math.floor(Math.random() * 3); // 0: +, 1: -, 2: *
    if (type === 0) {
        num1 = r(10, 80);
        num2 = r(10, 99 - num1);
        correctAnswer = num1 + num2;
        problemData = { text: `${num1} + ${num2} = ?`, hint: '兩位數加法' };
    } else if (type === 1) {
        num1 = r(20, 99);
        num2 = r(10, num1 - 10);
        correctAnswer = num1 - num2;
        problemData = { text: `${num1} - ${num2} = ?`, hint: '兩位數減法' };
    } else {
        num1 = r(2, 9);
        num2 = r(2, 9);
        correctAnswer = num1 * num2;
        problemData = { text: `${num1} × ${num2} = ?`, hint: '九九乘法表' };
    }
    setProblem(problemData.text);
}

// Grade 3: Add/Sub within 1000. Mul (2-digit x 1-digit). Div (2-digit / 1-digit)
function generateGrade3Problem() {
    const type = Math.floor(Math.random() * 4);
    if (type === 0) { // Add
        num1 = r(100, 800);
        num2 = r(50, 900 - num1);
        correctAnswer = num1 + num2;
        problemData = { text: `${num1} + ${num2} = ?`, hint: '三位數加法' };
    } else if (type === 1) { // Sub
        num1 = r(200, 999);
        num2 = r(50, num1 - 50);
        correctAnswer = num1 - num2;
        problemData = { text: `${num1} - ${num2} = ?`, hint: '三位數減法' };
    } else if (type === 2) { // Mul
        num1 = r(10, 50);
        num2 = r(2, 9);
        correctAnswer = num1 * num2;
        problemData = { text: `${num1} × ${num2} = ?`, hint: '兩位數乘一位數' };
    } else { // Div
        num2 = r(2, 9);
        correctAnswer = r(10, 50); // Quotient
        num1 = num2 * correctAnswer;
        problemData = { text: `${num1} ÷ ${num2} = ?`, hint: '兩位數除一位數' };
    }
    setProblem(problemData.text);
}

// Grade 4: Add/Sub within 10000. Mul (3-digit x 1-digit). Div (3-digit / 1-digit)
function generateGrade4Problem() {
    const type = Math.floor(Math.random() * 4);
    if (type === 0) {
        num1 = r(1000, 8000);
        num2 = r(500, 9000 - num1);
        correctAnswer = num1 + num2;
        problemData = { text: `${num1} + ${num2} = ?`, hint: '四位數加法' };
    } else if (type === 1) {
        num1 = r(2000, 9999);
        num2 = r(500, num1 - 500);
        correctAnswer = num1 - num2;
        problemData = { text: `${num1} - ${num2} = ?`, hint: '四位數減法' };
    } else if (type === 2) {
        num1 = r(100, 500);
        num2 = r(2, 9);
        correctAnswer = num1 * num2;
        problemData = { text: `${num1} × ${num2} = ?`, hint: '三位數乘一位數' };
    } else {
        num2 = r(2, 9);
        correctAnswer = r(100, 500);
        num1 = num2 * correctAnswer;
        problemData = { text: `${num1} ÷ ${num2} = ?`, hint: '三位數除一位數' };
    }
    setProblem(problemData.text);
}

// Grade 5: Mixed operations (3 numbers).
function generateGrade5Problem() {
    const type = Math.floor(Math.random() * 3);
    let n1, n2, n3, op1, op2, val1;

    if (type === 0) { // A + B * C
        n2 = r(10, 50); n3 = r(2, 9);
        let mid = n2 * n3;
        n1 = r(10, 100);
        op1 = Math.random() > 0.5 ? '+' : '-';
        if (op1 === '-' && n1 < mid) n1 = mid + r(10, 50);
        correctAnswer = op1 === '+' ? n1 + mid : n1 - mid;
        problemData = {
            text: `${n1} ${op1} ${n2} × ${n3} = ?`,
            html: generateStepHTML('先乘除，後加減', `先算: ${n2} × ${n3} = ${mid}`, `再算: ${n1} ${op1} ${mid} = ${correctAnswer}`)
        };
    } else if (type === 1) { // (A + B) / C  --> Adjusted to be division friendly: A * C / B ?? No, (A+B) needs to be divisible by C
        // Reverse: C * Result = Sum. Sum = A + B.
        let C = r(2, 9);
        correctAnswer = r(10, 50);
        let sum = C * correctAnswer;
        // Split sum into A + B
        let A = r(1, sum - 1);
        let B = sum - A;
        problemData = {
            text: `(${A} + ${B}) ÷ ${C} = ?`,
            html: generateStepHTML('有括號先算括號', `先算: ${A} + ${B} = ${sum}`, `再算: ${sum} ÷ ${C} = ${correctAnswer}`)
        };
    } else { // A * B + C
        n1 = r(10, 50); n2 = r(2, 9);
        let mid = n1 * n2;
        n3 = r(10, 100);
        op2 = Math.random() > 0.5 ? '+' : '-';

        // Ensure non-negative result for subtraction
        if (op2 === '-' && mid < n3) {
            op2 = '+';
        }

        correctAnswer = (op2 === '+') ? mid + n3 : mid - n3;

        problemData = {
            text: `${n1} × ${n2} ${op2} ${n3} = ?`,
            html: generateStepHTML('先乘除，後加減', `先算: ${n1} × ${n2} = ${mid}`, `再算: ${mid} ${op2} ${n3} = ${correctAnswer}`)
        };
    }

    if (problemData.html) {
         // It's already set
    } else {
        problemData.hint = '注意運算順序';
    }
    setProblem(problemData.text);
}

// Grade 6: Complex Mixed
function generateGrade6Problem() {
    const type = Math.floor(Math.random() * 3);

    if (type === 0) { // A * (B + C)
        let n1 = r(10, 30);
        let n2 = r(10, 50);
        let n3 = r(10, 50);
        let sum = n2 + n3;
        correctAnswer = n1 * sum;
        problemData = {
            text: `${n1} × (${n2} + ${n3}) = ?`,
            html: generateStepHTML('有括號先算括號', `先算: ${n2} + ${n3} = ${sum}`, `再算: ${n1} × ${sum} = ${correctAnswer}`)
        };
    } else if (type === 1) { // A + B * C - D
        let n2 = r(10, 20); let n3 = r(2, 9);
        let mid = n2 * n3;
        let n1 = r(50, 200);
        let n4 = r(10, mid); // Ensure we can subtract D
        correctAnswer = n1 + mid - n4;
        problemData = {
            text: `${n1} + ${n2} × ${n3} - ${n4} = ?`,
            html: generateStepHTML('先乘除，後加減', `先算: ${n2} × ${n3} = ${mid}`, `再算: ${n1} + ${mid} - ${n4} = ${correctAnswer}`)
        };
    } else { // (A - B) * C + D
        let n1 = r(50, 100);
        let n2 = r(10, n1 - 10);
        let diff = n1 - n2;
        let n3 = r(2, 9);
        let n4 = r(10, 100);
        correctAnswer = diff * n3 + n4;
        problemData = {
            text: `(${n1} - ${n2}) × ${n3} + ${n4} = ?`,
            html: generateStepHTML('先算括號，再乘除，最後加減', `先算: ${n1} - ${n2} = ${diff}`, `再算: ${diff} × ${n3} + ${n4} = ${correctAnswer}`)
        };
    }
    setProblem(problemData.text);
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

function appendNumber(num) { const input = document.getElementById('answer-input'); if (input.value.length < 9) input.value += num; }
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

function generateStepHTML(hint, s1, s2) {
    return `<div style="color:#666; margin-bottom:10px;">💡 提示：${hint}</div>
            <div class="step-box"><strong>Step 1:</strong><br> ${s1}</div>
            <div class="step-box" style="border-left-color: var(--success-color);"><strong>Step 2:</strong><br> ${s2}</div>`;
}

function prepareExplanation() {
    if (problemData && problemData.html) {
        currentExplanationHTML = problemData.html;
    } else {
        let hint = problemData ? problemData.hint : '';
        currentExplanationHTML = `<p style="font-size:1.1rem;">${hint}</p><div class="step-box">答案是： ${correctAnswer}</div>`;
    }
}

function openModal() { document.getElementById('modal-body').innerHTML = currentExplanationHTML; const modal = document.getElementById('explanation-modal'); modal.style.display = 'flex'; setTimeout(() => modal.classList.add('active'), 10); document.getElementById('answer-input').blur(); }
function closeModal() { const modal = document.getElementById('explanation-modal'); modal.classList.remove('active'); setTimeout(() => modal.style.display = 'none', 300); }
function closeModalOutside(event) { if (event.target.id === 'explanation-modal') closeModal(); }
