
function startExperiment() {
    const jsPsych = initJsPsych({
        display_element: document.getElementById("gorilla"),
        on_data_update: function (data) {
            if (typeof gorilla !== "undefined" && typeof gorilla.metric === "function") {
                const row = Object.assign({}, data);
                if (row.response && typeof row.response === "object") {
                    row.choice_influence = row.response.choice_influence || "";
                    row.response = row.choice_influence;
                }
                gorilla.metric(row);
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
