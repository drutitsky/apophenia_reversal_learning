const WIN_CHANCE = 0.7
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
    const eChance = 1 - zChance;
    const left = drawPoints(zChance);
    const right = drawPoints(eChance);

    return {
        type: jsPsychHtmlButtonResponse,
        stimulus: `<p class="task-prompt">Choose one.</p>`,
        choices: ["z", "e"],
        button_html: function (choice) {
            return `<button class="choice-box"><span class="choice-letter">${choice}</span></button>`;
        },
        data: {
            choice_number: trialIndex,
            phase: beforeSwitch ? "pre" : "post",
            left_symbol: "z",
            right_symbol: "e",
            left_chance: zChance,
            right_chance: eChance,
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
        stimulus: `<p class="task-prompt task-prompt-spacer">Choose one.</p>`,
        choices: ["z", "e"],
        trial_duration: OUTCOME_DISPLAY_TIME,
        response_ends_trial: false,
        button_html: function (choice, choiceIndex) {
            const last = jsPsych.data.get().last(1).values()[0];
            const chosen = last.response === choiceIndex;
            const points = choiceIndex === 0 ? last.left_points : last.right_points;
            const won = points > 0;
            const shown = won ? `+${points}` : String(points);
            const label = chosen
                ? `<span class="choice-points">${shown}</span>`
                : `<span class="choice-letter">${choice}</span>`;
            const outcomeClass = chosen ? (won ? " choice-win" : " choice-loss") : "";
            return `<button type="button" class="choice-box choice-outcome${outcomeClass}" disabled>${label}</button>`;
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
function drawPoints(chance) {
    const [win_pts, lose_pts] = getRewards();
    const won = Math.random() < chance;
    return {
        won: won,
        points: won ? win_pts : lose_pts,
    };
};

function getRewards() {
    const win_pts = Math.floor(Math.random() * (WIN_MAX_PTS - WIN_MIN_PTS + 1)) + WIN_MIN_PTS;
    const lose_pts = Math.floor(Math.random() * (LOSE_MAX_PTS - LOSE_MIN_PTS + 1)) + LOSE_MIN_PTS;

    return [win_pts, lose_pts];
};