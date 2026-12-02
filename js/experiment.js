
function startExperiment() {
    const jsPsych = initJsPsych({
        display_element: document.getElementById("gorilla"),
        on_data_update: function (data) {
            if (typeof gorilla !== "undefined" && typeof gorilla.metric === "function") {
                gorilla.metric(data);
            }
        },
        on_finish: function () {
            if (typeof gorilla !== "undefined" && typeof gorilla.finish === "function") {
                gorilla.finish();
            }
        },
    });

    const timeline = [];
    timeline.push(buildReadingInstructions());
    timeline.push(...buildSentenceTrials(jsPsych));
    timeline.push(buildChoiceInstructions());
    timeline.push(...buildReversalTrials(jsPsych));
    timeline.push(buildQuestionInstructions());
    timeline.push(...buildQuestionTrials());

    jsPsych.run(timeline);
}

if (typeof gorilla !== "undefined" && gorilla.ready) {
    gorilla.ready(startExperiment);
} else {
    startExperiment();
}
