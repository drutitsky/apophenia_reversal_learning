const WIN_CHANCE = 0.8
const WIN_MAX_PTS = 100
const WIN_MIN_PTS = 20
const LOSE_MAX_PTS = -20
const LOSE_MIN_PTS = -100
const TRIAL_COUNT = 100
const REVERSAL_TRIAL_NUM = 50
const OUTCOME_DISPLAY_TIME = 1000

let totalPoints = 0;

// Reversal Trials Main Function
function buildReversalTrials(jsPsych) {
    let trials = [];
    totalPoints = 0;

    for (let i = 0; i < TRIAL_COUNT; i++) {
        trials.push(buildChoiceScreen(i));
        trials.push(buildOutcomeScreen(jsPsych));
    };

    return trials;
};


// Choice Display Helper Functions
function buildChoiceScreen(trialIndex) {
    const beforeSwitch = trialIndex < REVERSAL_TRIAL_NUM;
    const zChance = beforeSwitch ? WIN_CHANCE : 1 - WIN_CHANCE;
    const jChance = 1 - zChance;
    const firstFlippedTrial = trialIndex === REVERSAL_TRIAL_NUM;
    const [left, right] = drawPoints(zChance, firstFlippedTrial);

    return {
        type: jsPsychHtmlButtonResponse,
        stimulus: `<p class="task-prompt"></p>`,
        choices: ["z", "j"],
        button_html: function (choice) {
            return `<button class="choice-box"><span class="choice-letter">${choice}</span></button>`;
        },
        data: {
            choice_number: trialIndex,
            phase: beforeSwitch ? "pre" : "post",
            left_symbol: "z",
            right_symbol: "j",
            left_chance: zChance,
            right_chance: jChance,
            left_won: left.won,
            right_won: right.won,
            left_points: left.points,
            right_points: right.points,
        },
        prompt: function() {
            return `<p class="score">Total points: ${totalPoints}</p>`;
        },
    };
};

function buildOutcomeScreen(jsPsych) {
    return {
        type: jsPsychHtmlButtonResponse,
        stimulus: `<p class="task-prompt task-prompt-spacer"></p>`,
        choices: ["z", "j"],
        trial_duration: OUTCOME_DISPLAY_TIME,
        response_ends_trial: false,
        button_html: function (_choice, choiceIndex) {
            const last = jsPsych.data.get().last(1).values()[0];
            const points = choiceIndex === 0 ? last.left_points : last.right_points;
            const won = points > 0;
            const shown = won ? `+${points}` : String(points);
            const outcomeClass = won ? " choice-win" : " choice-loss";
            return `<button type="button" class="choice-box choice-outcome${outcomeClass}" disabled><span class="choice-points">${shown}</span></button>`;
        },

        // Total points display
        prompt: function () {
            const last = jsPsych.data.get().last(1).values()[0];
            const points = last.response === 0 ? last.left_points : last.right_points;
            totalPoints += points;
            return `<p class="score">Total points: ${totalPoints}</p>`;
        },
    };
}

// Reward Calculation Helper Functions
function drawPoints(chance, forceLeftLoss) {
    const [win_pts, lose_pts] = getRewards();
    const leftWon = forceLeftLoss ? false : Math.random() < chance;
    return [
        { won: leftWon, points: leftWon ? win_pts : lose_pts },
        { won: !leftWon, points: leftWon ? lose_pts : win_pts },
    ];
};

function getRewards() {
    return [1, -1];
}

// Switching to now be +1 or -1
// function getRewards() {
//     const win_pts = Math.floor(Math.random() * (WIN_MAX_PTS - WIN_MIN_PTS + 1)) + WIN_MIN_PTS;
//     const lose_pts = Math.floor(Math.random() * (LOSE_MAX_PTS - LOSE_MIN_PTS + 1)) + LOSE_MIN_PTS;

//     return [win_pts, lose_pts];
// };