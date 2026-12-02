const QUESTION_PAIRS = 5;
const positive_copy = positive_sentences.slice();
const negative_copy = negative_sentences.slice();

// Typo Trials Main Function
function buildSentenceTrials(jsPsych) {
    let trials = [];

    for (let i = 0; i < QUESTION_PAIRS; i++) {
        let [[pos_sen, neg_sen], [pos_q, neg_q]] = getSentencePair(positive_copy, negative_copy, true);

        // Positive Sentence Screen
        trials.push(buildSentenceScreen(pos_sen, "positive"));
        
        // Positive trials 0 and 3 have comprehension questions
        if (i == 0 || i == 3) {
            trials.push(buildQuestionScreen(pos_sen, pos_q[0], pos_q[1], "positive"));
            trials.push(buildFeedbackScreen(jsPsych))
        };

        // Negative Sentence Screen
        trials.push(buildSentenceScreen(neg_sen, "negative"));

        // Negative trials 1 and 4 have comprehension questions
        if (i == 1 || i == 4) {
            trials.push(buildQuestionScreen(neg_sen, neg_q[0], neg_q[1], "negative"));
            trials.push(buildFeedbackScreen(jsPsych))
        };
    };

    return trials;
};

// Sentence Display Helper Functions
function buildSentenceScreen(sentence, tone) {
    return {
        type: jsPsychHtmlButtonResponse,
        stimulus: `<p>${sentence}</p>`,
        choices: ['Continue'],
        prompt: '<p>Read the sentence.</p>',
        data: {
            sentence: sentence,
            tone: tone,
        },
    };
};

function buildQuestionScreen(sentence, question, answer, tone) {
    return {
        type: jsPsychHtmlButtonResponse,
        stimulus: `<p>${question}</p>`,
        choices: ['Yes', 'No'],
        prompt: '<p>Choose an answer.</p>',
        data: {
            correct_answer: answer,
            sentence: sentence,
            tone: tone,
        },
    };
};

function buildFeedbackScreen(jsPsych) {
    return {
        type: jsPsychHtmlButtonResponse,
        stimulus: function () {
            const last = jsPsych.data.get().last(1).values()[0];
            const correct = (last.response === 0) === last.correct_answer;
            return correct ? "<p>Correct!</p>" : "<p>Incorrect</p>";
        },
        choices: ["Continue"],
    };
};

// Sentence Logic Helper Functions
function getSentencePair(positive_array, negative_array, question = false) {
    if (positive_array.length === 0 || negative_array.length === 0) {
        return false
    };

    const [positive_sentence, positive_question] = randomSentence(positive_array);
    const [negative_sentence, negative_question] = randomSentence(negative_array);

    if (question === true) {
        return [[positive_sentence, negative_sentence], [positive_question, negative_question]];
    }
    else {
        return [[positive_sentence, negative_sentence]];
    };
};

function randomSentence(sentences) {
    const length = sentences.length;
    if (length === 0) {
        return false;
    };
    const sentence_index = Math.floor(Math.random() * length);
    const sentence = sentences.splice(sentence_index, 1);
    return sentence[0];
};