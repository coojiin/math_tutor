// Math Tutor Game Logic

let currentMode = '';
let currentProblem = null;
let currentSessionScore = 0;
// Keyed by grade ID
let highScores = {
    'grade1': 0,
    'grade2': 0,
    'grade3': 0,
    'grade4': 0,
    'grade5': 0,
    'grade6': 0
};

function initMathGame() {
    loadHighScores();
    updateMenuScores();
}

function loadHighScores() {
    const saved = localStorage.getItem('mathTutorHighScores');
    if (saved) {
        const loaded = JSON.parse(saved);
        // Merge loaded scores, respecting new keys
        for (let key in highScores) {
            if (loaded[key] !== undefined) highScores[key] = loaded[key];
        }
    }
}

function saveHighScores() {
    localStorage.setItem('mathTutorHighScores', JSON.stringify(highScores));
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
        'grade1': '一年級：20以內加減與圖形',
        'grade2': '二年級：100以內加減與乘法',
        'grade3': '三年級：三位數與分數初步',
        'grade4': '四年級：大數、小數與角度',
        'grade5': '五年級：因倍數、面積與體積',
        'grade6': '六年級：比值、速率與混合運算'
    };
    document.getElementById('mode-title').innerText = titles[mode] || '數學練習';

    // Set theme color based on grade (optional visual feedback)
    const container = document.getElementById('practice-area');
    container.className = `grade-theme-${mode}`; // We can style this later

    updateScoreUI();
    generateProblem();
}

function updateScoreUI() {
    const currEl = document.getElementById('current-score');
    currEl.innerText = currentSessionScore;
    document.getElementById('best-score').innerText = highScores[currentMode];
    if (currentSessionScore > highScores[currentMode] && highScores[currentMode] > 0) {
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
    document.getElementById('answer-input').value = '';

    switch(currentMode) {
        case 'grade1': currentProblem = generateGrade1(); break;
        case 'grade2': currentProblem = generateGrade2(); break;
        case 'grade3': currentProblem = generateGrade3(); break;
        case 'grade4': currentProblem = generateGrade4(); break;
        case 'grade5': currentProblem = generateGrade5(); break;
        case 'grade6': currentProblem = generateGrade6(); break;
        default: currentProblem = generateGrade1();
    }

    setProblem(currentProblem.text);
}

// --- Grade Generators ---

function generateGrade1() {
    // 1. Add (<=20)
    // 2. Sub (<=20)
    // 3. Counting/Shapes
    const type = r(0, 3);
    if (type === 0) { // Add
        const a = r(1, 10);
        const b = r(1, 10);
        return {
            text: `${a} + ${b} = ?`,
            answer: a + b,
            html: `把 ${a} 和 ${b} 合起來，數一數共有多少？`
        };
    } else if (type === 1) { // Sub
        const a = r(2, 20);
        const b = r(1, a);
        return {
            text: `${a} - ${b} = ?`,
            answer: a - b,
            html: `有 ${a} 個，拿走 ${b} 個，還剩幾個？`
        };
    } else if (type === 2) { // Comparison
        const a = r(1, 20);
        const b = r(1, 20);
        if (a === b) return generateGrade1(); // Retry
        const larger = a > b ? a : b;
        return {
            text: `${a} 和 ${b} 哪個大？`,
            answer: larger,
            html: `比比看，${a} 和 ${b} 誰的數字比較多？`
        };
    } else { // Shapes/Concepts
        const q = [
            { t: "三角形有幾個角？", a: 3, h: "數數看三角形尖尖的地方有幾個？" },
            { t: "正方形有幾個邊？", a: 4, h: "正方形四四方方的，有幾條邊？" },
            { t: "一雙手有幾根手指頭？", a: 10, h: "把兩隻手伸出來數數看！" }
        ];
        const pick = q[r(0, q.length - 1)];
        return { text: pick.t, answer: pick.a, html: pick.h };
    }
}

function generateGrade2() {
    // 1. Add/Sub (<=100)
    // 2. Mul (1-9)
    // 3. Units/Money
    const type = r(0, 3);
    if (type === 0) { // Add
        const a = r(10, 80);
        const b = r(10, 99 - a);
        return {
            text: `${a} + ${b} = ?`,
            answer: a + b,
            html: `個位加個位，十位加十位。注意進位喔！`
        };
    } else if (type === 1) { // Sub
        const a = r(20, 99);
        const b = r(10, a - 1);
        return {
            text: `${a} - ${b} = ?`,
            answer: a - b,
            html: `不夠減的時候，要跟十位借位喔！`
        };
    } else if (type === 2) { // Mul
        const a = r(2, 9);
        const b = r(2, 9);
        return {
            text: `${a} × ${b} = ?`,
            answer: a * b,
            html: `背背九九乘法表：${a} 乘以 ${b} 等於...`
        };
    } else { // Money/Length
        const q = [
            { t: "1 公尺是幾公分？", a: 100, h: "1 m = 100 cm" },
            { t: "5 個 10 元硬幣是多少元？", a: 50, h: "5 × 10 = 50" },
            { t: "1 個百元可以換幾個 10 元？", a: 10, h: "100 ÷ 10 = 10" },
            { t: "半小時是幾分鐘？", a: 30, h: "一小時是60分鐘，一半是多少？" }
        ];
        const pick = q[r(0, q.length - 1)];
        return { text: pick.t, answer: pick.a, html: pick.h };
    }
}

function generateGrade3() {
    // 1. 3-digit Add/Sub
    // 2. 2-digit Mul/Div
    // 3. Fraction Intro
    // 4. Perimeter/Area
    const type = r(0, 3);
    if (type === 0) { // 3-digit
        const op = Math.random() > 0.5 ? '+' : '-';
        if (op === '+') {
            const a = r(100, 800);
            const b = r(100, 999 - a);
            return { text: `${a} + ${b} = ?`, answer: a + b, html: "三位數加法，注意進位！" };
        } else {
            const a = r(200, 999);
            const b = r(100, a - 1);
            return { text: `${a} - ${b} = ?`, answer: a - b, html: "三位數減法，注意借位！" };
        }
    } else if (type === 1) { // Mul/Div
        if (Math.random() > 0.5) {
            const a = r(11, 50);
            const b = r(2, 9);
            return { text: `${a} × ${b} = ?`, answer: a * b, html: `先算個位 ${a%10}×${b}，再算十位 ${Math.floor(a/10)}×${b}。` };
        } else {
            const b = r(2, 9);
            const ans = r(11, 50);
            const a = b * ans;
            return { text: `${a} ÷ ${b} = ?`, answer: ans, html: "用直式除法算算看。" };
        }
    } else if (type === 2) { // Fraction
        const q = [
            { t: "1/2 加 1/2 等於多少？", a: 1, h: "兩個一半合起來就是 1" },
            { t: "3/5 的分母是多少？", a: 5, h: "分母在下面，分子在上面" },
            { t: "1 公尺的 1/2 是幾公分？", a: 50, h: "100 公分的一半" }
        ];
        const pick = q[r(0, q.length - 1)];
        return { text: pick.t, answer: pick.a, html: pick.h };
    } else { // Area/Perimeter
        if (Math.random() > 0.5) {
            const s = r(2, 9);
            return { text: `邊長 ${s} 的正方形，面積是多少？`, answer: s * s, html: "正方形面積 = 邊長 × 邊長" };
        } else {
            const l = r(5, 10);
            const w = r(2, 4);
            return { text: `長 ${l} 寬 ${w} 的長方形，周長是多少？`, answer: (l + w) * 2, html: "周長 = (長 + 寬) × 2" };
        }
    }
}

function generateGrade4() {
    // 1. Large Numbers
    // 2. Decimals
    // 3. Angles
    const type = r(0, 3);
    if (type === 0) { // Large Numbers
        const a = r(1000, 5000);
        const b = r(1000, 5000);
        return { text: `${a} + ${b} = ?`, answer: a + b, html: "萬位數以內的加法，耐心計算。" };
    } else if (type === 1) { // 3-digit Mul/Div
         if (Math.random() > 0.5) { // Div
             const b = r(2, 9);
             const ans = r(100, 999);
             const a = b * ans;
             return { text: `${a} ÷ ${b} = ?`, answer: ans, html: "三位數除以一位數。" };
         } else { // Mul
             const a = r(100, 999);
             const b = r(2, 9);
             return { text: `${a} × ${b} = ?`, answer: a * b, html: "三位數乘以一位數。" };
         }
    } else if (type === 2) { // Decimals
        const a = r(1, 9) / 10; // 0.1 to 0.9
        const b = r(1, 9) / 10;
        const ans = Math.round((a + b) * 10) / 10; // Avoid float errors
        return { text: `${a} + ${b} = ?`, answer: ans, html: "小數點對齊再相加。" };
    } else { // Angles
        const q = [
            { t: "直角是幾度？", a: 90, h: "垂直的角度是 90 度" },
            { t: "平角是幾度？", a: 180, h: "平平的一條線是 180 度" },
            { t: "三角形三個內角和是幾度？", a: 180, h: "三角形內角和永遠是 180 度" },
            { t: "正方形的四個角加起來是幾度？", a: 360, h: "90 × 4 = 360" }
        ];
        const pick = q[r(0, q.length - 1)];
        return { text: pick.t, answer: pick.a, html: pick.h };
    }
}

function generateGrade5() {
    // 1. Factors/Multiples
    // 2. Fraction/Decimal Mul
    // 3. Area (Triangle/Trapezoid)
    // 4. Volume
    const type = r(0, 3);
    if (type === 0) { // Factors/Multiples
        const sub = Math.random();
        if (sub < 0.33) {
            const n = r(2, 9);
            return { text: `${n} 和 ${n*2} 的最大公因數？`, answer: n, html: `兩數都能被 ${n} 整除。` };
        } else if (sub < 0.66) {
            const a = r(2, 5);
            const b = r(6, 9);
            // Simple LCM logic for small numbers
            const gcd = (x, y) => !y ? x : gcd(y, x % y);
            const lcm = (a * b) / gcd(a, b);
            return { text: `${a} 和 ${b} 的最小公倍數？`, answer: lcm, html: "列出倍數找找看。" };
        } else {
             return { text: "17 是質數還是合數？(質數請輸1, 合數請輸0)", answer: 1, html: "17 只能被 1 和自己整除。" };
        }
    } else if (type === 1) { // Decimal Mul
        const a = r(1, 9);
        const b = r(1, 9);
        // 0.a * b
        const ans = (a * b) / 10;
        return { text: `0.${a} × ${b} = ?`, answer: ans, html: `先算 ${a}×${b}，再點一位小數。` };
    } else if (type === 2) { // Area
        const b = r(4, 10);
        const h = r(2, 8);
        const area = (b * h) / 2;
        // Ensure integer result
        if (area % 1 !== 0) return generateGrade5();
        return { text: `底 ${b} 高 ${h} 的三角形面積？`, answer: area, html: "(底 × 高) ÷ 2" };
    } else { // Volume
        const s = r(2, 5);
        return { text: `邊長 ${s} 的正方體體積？`, answer: s * s * s, html: "邊長 × 邊長 × 邊長" };
    }
}

function generateGrade6() {
    // 1. Ratio/Percent
    // 2. Speed
    // 3. Circle Area
    // 4. Mixed Ops
    const type = r(0, 3);
    if (type === 0) { // Ratio/Percent
        if (Math.random() > 0.5) {
            const base = r(2, 5);
            const ratio = r(2, 4);
            const target = base * ratio;
            return { text: `${base} : 5 = ${target} : ?`, answer: 5 * ratio, html: `內項乘積 = 外項乘積，或者看出放大了 ${ratio} 倍。` };
        } else {
            const total = r(2, 10) * 10;
            const percent = r(1, 9) * 10; // 10% to 90%
            const ans = (total * percent) / 100;
            return { text: `${total} 的 ${percent}% 是多少？`, answer: ans, html: `${total} × 0.${percent/10}` };
        }
    } else if (type === 1) { // Speed
        const speed = r(40, 80);
        const time = r(2, 5);
        const dist = speed * time;
        const qType = r(0, 2);
        if (qType === 0) return { text: `速率 ${speed}，時間 ${time}，距離？`, answer: dist, html: "距離 = 速率 × 時間" };
        if (qType === 1) return { text: `距離 ${dist}，時間 ${time}，速率？`, answer: speed, html: "速率 = 距離 ÷ 時間" };
        return { text: `距離 ${dist}，速率 ${speed}，時間？`, answer: time, html: "時間 = 距離 ÷ 速率" };
    } else if (type === 2) { // Circle (approx pi=3) to keep simple? Or 3.14.
        // Prompt says "Simple integers or decimals".
        // Let's use pi=3 for simplicity or ask for "Area / pi"?
        // Or 3.14 but simple numbers. 10 * 10 * 3.14 = 314.
        const rVal = 10;
        return { text: `半徑 ${rVal} 的圓面積 (圓周率用 3.14)？`, answer: 314, html: "半徑 × 半徑 × 3.14" };
    } else { // Mixed Ops
        const a = r(2, 5);
        const b = r(2, 5);
        const c = r(2, 5);
        // (a + b) * c
        return { text: `(${a} + ${b}) × ${c} = ?`, answer: (a + b) * c, html: "先算括號裡面的！" };
    }
}


function checkAnswer() {
    const userValStr = document.getElementById('answer-input').value;
    if (userValStr === '') return;

    const userVal = parseFloat(userValStr);
    const feedback = document.getElementById('mini-feedback');

    // Check correctness with slight tolerance for floats
    const isCorrect = Math.abs(userVal - currentProblem.answer) < 0.001;

    if (isCorrect) {
        currentSessionScore += 10;
        let isNewRecord = false;
        if (currentSessionScore > highScores[currentMode]) {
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

function appendNumber(num) {
    const input = document.getElementById('answer-input');
    if (input.value.length < 8) input.value += num;
}
function backspace() {
    const input = document.getElementById('answer-input');
    input.value = input.value.slice(0, -1);
}
function clearInput() { document.getElementById('answer-input').value = ''; }
function setProblem(text) { document.getElementById('problem-text').innerText = text; }

function resetUI() {
    document.getElementById('mini-feedback').innerHTML = "";
    document.getElementById('keypad').style.display = 'grid';
    document.getElementById('result-panel').style.display = 'none';
    // document.getElementById('check-btn').style.display = 'none'; // Legacy
    // document.getElementById('next-btn').style.display = 'none'; // Legacy
    document.getElementById('explain-trigger').style.display = 'none';
    document.getElementById('explain-trigger').innerText = "💡 查看解題思路";
}

function openModal() {
    document.getElementById('modal-body').innerHTML = currentProblem.html;
    const modal = document.getElementById('explanation-modal');
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('active'), 10);
    document.getElementById('answer-input').blur();
}
function closeModal() {
    const modal = document.getElementById('explanation-modal');
    modal.classList.remove('active');
    setTimeout(() => modal.style.display = 'none', 300);
}
function closeModalOutside(event) { if (event.target.id === 'explanation-modal') closeModal(); }
