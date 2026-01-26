// Introduction to Functions - Part 2
// Domain, Range, and Variables
// Standards: MA.8.F.1.1, MA.K12.MTR.2.1

// State management
let currentPhase = 1;
let exercisesCompleted = 0;
let independentScore = 0;
let independentAnswered = 0;
const totalIndependent = 20;

// Correct answers for independent practice
// Answer key:
// 1: 'b' - Domain of {(1,4),(2,5),(3,6),(4,7)} is {1,2,3,4}
// 2: 'a' - Range of {(1,4),(2,5),(3,6),(4,7)} is {4,5,6,7}
// 3: 'b' - Range of {(0,3),(1,3),(2,3),(3,3)} is {3}
// 4: 'a' - Independent variable in "score depends on hours" is Hours
// 5: 'b' - Dependent variable in "cost depends on tickets" is Cost
// 6: 'a' - Domain of x(2,4,6,8)→y(1,2,3,4) is {2,4,6,8}
// 7: 'b' - Range of {(-2,4),(-1,1),(0,0),(1,1),(2,4)} is {0,1,4}
// 8: 'a' - Independent variable in "height depends on days" is Days
// 9: 'a' - Domain of points (1,2),(2,4),(3,6),(4,8) is {1,2,3,4}
// 10: 'b' - Range of points (1,2),(2,4),(3,6),(4,8) is {2,4,6,8}
// 11: 'b' - Domain of {(5,10),(6,11),(7,12),(8,13)} is {5,6,7,8}
// 12: 'a' - Range of {(5,10),(6,11),(7,12),(8,13)} is {10,11,12,13}
// 13: 'a' - Domain of {(0,0),(1,1),(2,2),(3,3)} is {0,1,2,3}
// 14: 'a' - Independent variable in "distance depends on speed" is Speed
// 15: 'b' - Dependent variable in "temperature depends on time" is Temperature
// 16: 'b' - Range of x(1,3,5,7)→y(2,6,10,14) is {2,6,10,14}
// 17: 'a' - Domain of {(0,5),(2,5),(4,5),(6,5)} is {0,2,4,6}
// 18: 'b' - Dependent variable in "pay depends on hours" is Pay
// 19: 'b' - Range of points (0,1),(1,3),(2,5),(3,7) is {1,3,5,7}
// 20: 'a' - Domain of points (0,1),(1,3),(2,5),(3,7) is {0,1,2,3}
const independentAnswers = {
    1: 'b',
    2: 'a',
    3: 'b',
    4: 'a',
    5: 'b',
    6: 'a',
    7: 'b',
    8: 'a',
    9: 'a',
    10: 'b',
    11: 'b',
    12: 'a',
    13: 'a',
    14: 'a',
    15: 'b',
    16: 'b',
    17: 'a',
    18: 'b',
    19: 'b',
    20: 'a'
};

// Problem descriptions for print results
const problemDescriptions = {
    1: "{(1,4),(2,5),(3,6),(4,7)} - Domain?",
    2: "{(1,4),(2,5),(3,6),(4,7)} - Range?",
    3: "{(0,3),(1,3),(2,3),(3,3)} - Range?",
    4: "Score depends on hours - Independent?",
    5: "Cost depends on tickets - Dependent?",
    6: "x(2,4,6,8)→y(1,2,3,4) - Domain?",
    7: "{(-2,4),(-1,1),(0,0),(1,1),(2,4)} - Range?",
    8: "Height depends on days - Independent?",
    9: "Points (1,2),(2,4),(3,6),(4,8) - Domain?",
    10: "Points (1,2),(2,4),(3,6),(4,8) - Range?",
    11: "{(5,10),(6,11),(7,12),(8,13)} - Domain?",
    12: "{(5,10),(6,11),(7,12),(8,13)} - Range?",
    13: "{(0,0),(1,1),(2,2),(3,3)} - Domain?",
    14: "Distance depends on speed - Independent?",
    15: "Temperature depends on time - Dependent?",
    16: "x(1,3,5,7)→y(2,6,10,14) - Range?",
    17: "{(0,5),(2,5),(4,5),(6,5)} - Domain?",
    18: "Pay depends on hours - Dependent?",
    19: "Points (0,1),(1,3),(2,5),(3,7) - Range?",
    20: "Points (0,1),(1,3),(2,5),(3,7) - Domain?"
};

// Answer labels for printing
const answerLabels = {
    1: { a: '{4,5,6,7}', b: '{1,2,3,4}' },
    2: { a: '{4,5,6,7}', b: '{1,2,3,4}' },
    3: { a: '{0,1,2,3}', b: '{3}' },
    4: { a: 'Hours', b: 'Score' },
    5: { a: 'Tickets', b: 'Cost' },
    6: { a: '{2,4,6,8}', b: '{1,2,3,4}' },
    7: { a: '{-2,-1,0,1,2}', b: '{0,1,4}' },
    8: { a: 'Days', b: 'Height' },
    9: { a: '{1,2,3,4}', b: '{2,4,6,8}' },
    10: { a: '{1,2,3,4}', b: '{2,4,6,8}' },
    11: { a: '{10,11,12,13}', b: '{5,6,7,8}' },
    12: { a: '{10,11,12,13}', b: '{5,6,7,8}' },
    13: { a: '{0,1,2,3}', b: '{0,1,4,9}' },
    14: { a: 'Speed', b: 'Distance' },
    15: { a: 'Time', b: 'Temperature' },
    16: { a: '{1,3,5,7}', b: '{2,6,10,14}' },
    17: { a: '{0,2,4,6}', b: '{5}' },
    18: { a: 'Hours', b: 'Pay' },
    19: { a: '{0,1,2,3}', b: '{1,3,5,7}' },
    20: { a: '{0,1,2,3}', b: '{1,3,5,7}' }
};

// Track student answers for printing
let studentAnswers = {};

// Track which independent problems have been answered
let answeredProblems = {};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
});

// Navigation functions
function nextPhase() {
    if (currentPhase < 5) {
        document.getElementById(`phase${currentPhase}`).classList.remove('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.remove('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.add('completed');

        currentPhase++;

        document.getElementById(`phase${currentPhase}`).classList.add('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.add('active');

        updateProgress();
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Update final scores when entering phase 5
        if (currentPhase === 5) {
            updateFinalScores();
        }
    }
}

function prevPhase() {
    if (currentPhase > 1) {
        document.getElementById(`phase${currentPhase}`).classList.remove('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.remove('active');

        currentPhase--;

        document.getElementById(`phase${currentPhase}`).classList.add('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.add('active');

        updateProgress();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function updateProgress() {
    const progress = ((currentPhase - 1) / 4) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
    document.getElementById('progressText').textContent = `${Math.round(progress)}%`;
}

// ========== Exercise 1: Domain and Range from Ordered Pairs ==========
function checkStep1Ex1(answer) {
    const result = document.getElementById('ex1-result1');
    const step1 = document.getElementById('ex1-step1');
    const step2 = document.getElementById('ex1-step2');

    // Disable buttons
    step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'b') {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
    } else {
        result.textContent = 'Look at the first numbers: 2, 4, 6, 8';
        result.className = 'result-badge incorrect';
        step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

function checkStep2Ex1(answer) {
    const result = document.getElementById('ex1-result2');
    const step2 = document.getElementById('ex1-step2');
    const step3 = document.getElementById('ex1-step3');

    step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'b') {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
    } else {
        result.textContent = 'Look at the second numbers: 5, 10, 15, 20';
        result.className = 'result-badge incorrect';
        step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

// ========== Exercise 2: Domain and Range from Table ==========
function checkStep1Ex2(answer) {
    const result = document.getElementById('ex2-result1');
    const step1 = document.getElementById('ex2-step1');
    const step2 = document.getElementById('ex2-step2');

    step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'b') {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
    } else {
        result.textContent = 'Domain is all x-values: -2, 0, 2, 4';
        result.className = 'result-badge incorrect';
        step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

function checkStep2Ex2(answer) {
    const result = document.getElementById('ex2-result2');
    const step2 = document.getElementById('ex2-step2');
    const step3 = document.getElementById('ex2-step3');

    step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'a') {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
    } else {
        result.textContent = 'All y-values are 1 - don\'t repeat!';
        result.className = 'result-badge incorrect';
        step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

// ========== Exercise 3: Independent and Dependent Variables ==========
function checkStep1Ex3(answer) {
    const result = document.getElementById('ex3-result1');
    const step1 = document.getElementById('ex3-step1');
    const step2 = document.getElementById('ex3-step2');

    step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'b') {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
    } else {
        result.textContent = 'You choose how long to drive!';
        result.className = 'result-badge incorrect';
        step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

function checkStep2Ex3(answer) {
    const result = document.getElementById('ex3-result2');
    const step2 = document.getElementById('ex3-step2');
    const step3 = document.getElementById('ex3-step3');

    step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'a') {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
    } else {
        result.textContent = 'Distance DEPENDS on time!';
        result.className = 'result-badge incorrect';
        step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

// ========== Exercise 4: Domain and Range from Graph ==========
function checkStep1Ex4(answer) {
    const result = document.getElementById('ex4-result1');
    const step1 = document.getElementById('ex4-step1');
    const step2 = document.getElementById('ex4-step2');

    step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'b') {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
    } else {
        result.textContent = 'Look at x-coordinates: -3, -2, 0, 2, 3';
        result.className = 'result-badge incorrect';
        step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

function checkStep2Ex4(answer) {
    const result = document.getElementById('ex4-result2');
    const step2 = document.getElementById('ex4-step2');
    const step3 = document.getElementById('ex4-step3');

    step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'b') {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
    } else {
        result.textContent = 'Look at y-coordinates: 1, 2, 3, 4, 5';
        result.className = 'result-badge incorrect';
        step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

// Complete exercise and move to next
function completeExercise(exerciseNum) {
    exercisesCompleted++;

    if (exerciseNum < 4) {
        document.getElementById(`exercise${exerciseNum}`).style.display = 'none';
        document.getElementById(`exercise${exerciseNum + 1}`).style.display = 'block';
    } else {
        // All exercises completed - enable continue button
        document.getElementById('phase3Next').disabled = false;
    }
}

// ========== Independent Practice ==========
function checkIndependent(problemNum, answer) {
    // Prevent answering twice
    if (answeredProblems[problemNum]) return;
    answeredProblems[problemNum] = true;

    const result = document.getElementById(`ind${problemNum}-result`);
    const correctAnswer = independentAnswers[problemNum];

    // Disable buttons for this problem
    const problemDiv = result.closest('.independent-problem');
    problemDiv.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    studentAnswers[problemNum] = {
        answer: answerLabels[problemNum][answer],
        correct: answer === correctAnswer,
        correctAnswer: answerLabels[problemNum][correctAnswer]
    };

    if (answer === correctAnswer) {
        result.textContent = '✓';
        result.style.color = '#10b981';
        independentScore++;
    } else {
        result.textContent = '✗';
        result.style.color = '#ef4444';
    }

    independentAnswered++;

    // Update score display
    document.getElementById('independentScore').textContent = independentScore;

    // Check if all problems are completed
    if (independentAnswered === totalIndependent) {
        showFinalScore();
    }
}

function showFinalScore() {
    const finalScoreDiv = document.getElementById('finalScore');
    const finalScoreNumber = document.getElementById('finalScoreNumber');

    finalScoreNumber.textContent = `${independentScore}/${totalIndependent}`;
    finalScoreDiv.style.display = 'block';
    document.getElementById('phase4Next').disabled = false;
}

function updateFinalScores() {
    document.getElementById('finalIndScore').textContent = `${independentScore}/${totalIndependent}`;
    const overallScore = 4 + independentScore;
    document.getElementById('overallScore').textContent = `${overallScore}/24`;
}

// ========== Print Functions ==========
function printWorksheet() {
    document.body.classList.add('printing-worksheet');
    window.print();
    document.body.classList.remove('printing-worksheet');
}

function printResults() {
    // Populate print results
    const resultsContainer = document.getElementById('printIndependentResults');
    resultsContainer.innerHTML = '';

    for (let i = 1; i <= totalIndependent; i++) {
        const answer = studentAnswers[i];
        const div = document.createElement('div');
        div.className = `result-item ${answer && answer.correct ? 'correct' : 'incorrect'}`;

        if (answer) {
            div.innerHTML = `
                <span>${i}. ${problemDescriptions[i]}</span>
                <span>Your answer: ${answer.answer} ${answer.correct ? '✓' : '✗ (Correct: ' + answer.correctAnswer + ')'}</span>
            `;
        } else {
            div.innerHTML = `
                <span>${i}. ${problemDescriptions[i]}</span>
                <span>Not answered</span>
            `;
        }

        resultsContainer.appendChild(div);
    }

    const overallScore = 4 + independentScore;
    const percentage = Math.round((overallScore / 24) * 100);

    document.getElementById('printFinalScore').textContent = `${overallScore}/14`;
    document.getElementById('printPercentage').textContent = `${percentage}%`;

    document.body.classList.remove('printing-worksheet');
    window.print();
}

function restartLesson() {
    // Reset state
    currentPhase = 1;
    exercisesCompleted = 0;
    independentScore = 0;
    independentAnswered = 0;
    studentAnswers = {};
    answeredProblems = {};

    // Reset UI - phases
    document.querySelectorAll('.content-card').forEach(card => card.classList.remove('active'));
    document.getElementById('phase1').classList.add('active');

    // Reset phase dots
    document.querySelectorAll('.phase-dot').forEach((dot, index) => {
        dot.classList.remove('active', 'completed');
        if (index === 0) dot.classList.add('active');
    });

    // Reset exercises
    for (let i = 1; i <= 4; i++) {
        const exercise = document.getElementById(`exercise${i}`);
        exercise.style.display = i === 1 ? 'block' : 'none';

        // Reset steps
        for (let j = 1; j <= 3; j++) {
            const step = document.getElementById(`ex${i}-step${j}`);
            if (step) {
                step.classList.remove('completed', 'active');
                if (j === 1) {
                    step.classList.remove('hidden');
                    step.classList.add('visible', 'active');
                } else {
                    step.classList.add('hidden');
                    step.classList.remove('visible');
                }
                // Re-enable buttons
                step.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
            }
        }

        // Reset result badges
        const result1 = document.getElementById(`ex${i}-result1`);
        const result2 = document.getElementById(`ex${i}-result2`);
        if (result1) { result1.textContent = ''; result1.className = 'result-badge'; }
        if (result2) { result2.textContent = ''; result2.className = 'result-badge'; }
    }

    // Reset independent practice
    for (let i = 1; i <= totalIndependent; i++) {
        const result = document.getElementById(`ind${i}-result`);
        const problemDiv = result.closest('.independent-problem');

        result.textContent = '';
        problemDiv.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }

    // Reset scores and buttons
    document.getElementById('independentScore').textContent = '0';
    document.getElementById('finalScore').style.display = 'none';
    document.getElementById('phase3Next').disabled = true;
    document.getElementById('phase4Next').disabled = true;

    // Reset progress
    updateProgress();

    window.scrollTo({ top: 0, behavior: 'smooth' });
}
