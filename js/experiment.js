function startExperiment() {
    const jsPsych = initJsPsych({
        display_element: document.getElementById("gorilla"),
        on_data_update: function (data) {
            if (typeof gorilla !== "undefined") {
                gorilla.metric(data);
            }
        },
        on_finish: function () {
            if (typeof gorilla !== "undefined") {
                gorilla.finish();
            }
        },
    });
    const positive_copy = positive_sentences.slice();
    const negative_copy = negative_sentences.slice();
    const timeline = [];

    jsPsych.run(timeline);
}

if (typeof gorilla !== "undefined" && gorilla.ready) {
    gorilla.ready(startExperiment);
} else {
    startExperiment();
}
