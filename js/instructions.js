function buildReadingInstructions() {
    return buildInstructionScreen(
        `<p>You will read a series of short sentences.</p>
        <p>Read each one carefully, then press Continue.</p>
        <p>Sometimes you will be asked a yes-or-no question about the sentence you just read.</p>`,
        "reading",
    );
}

function buildChoiceInstructions() {
    return buildInstructionScreen(
        `<p>You will now choose between two boxes, one on the left and one on the right.</p>
        <p>Each choice can gain or lose points. Try to earn as many points as you can.</p>
        <p>After you choose, the points from both boxes will appear briefly, and then the next choice will begin.</p>
        <p>There are 100 trials in total.</p>`,
        "choice",
    );
}

function buildQuestionInstructions() {
    return buildInstructionScreen(
        `<p>Last are a few questions about the choices you just made, followed by questions about everyday experiences.</p>
        <p>There are no right or wrong answers.</p>
        <p>On the sliding scales, place the marker anywhere between the labels. You do not have to choose one end.</p>`,
        "questions",
    );
}

function buildInstructionScreen(text, section) {
    return {
        type: jsPsychHtmlButtonResponse,
        stimulus: `<div class="instructions">${text}</div>`,
        choices: ["Continue"],
        data: {
            section: section,
        },
    };
}
