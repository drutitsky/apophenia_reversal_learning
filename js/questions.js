function buildQuestionTrials() {
    const trials = [];

    trials.push(buildOpenQuestion(base_questions[0], "choice_influence"));
    trials.push(buildSliderQuestion(
        base_questions[1],
        ["Left box", "Neither", "Right box"],
        "payout_box",
    ));
    trials.push(buildSliderQuestion(
        base_questions[2],
        ["Definitely stayed the same", "Definitely changed"],
        "payout_change",
    ));
    trials.push(buildOpenQuestion(base_questions[3], "noticed_typos"));

    for (let i = 0; i < ior_questions.length; i++) {
        trials.push(buildSliderQuestion(
            ior_questions[i],
            ["Never", "Sometimes", "Very often"],
            `referential_${i}`,
        ));
    }

    return trials;
}

function buildOpenQuestion(question, name) {
    return {
        type: jsPsychSurveyText,
        questions: [
            {
                prompt: question,
                rows: 5,
                columns: 60,
                required: true,
                name: name,
            },
        ],
        data: {
            question_name: name,
            question_text: question,
        },
    };
}

function buildSliderQuestion(question, labels, name) {
    return {
        type: jsPsychHtmlSliderResponse,
        stimulus: `<p class="question">${question}</p>`,
        labels: labels,
        min: 0,
        max: 1,
        slider_start: 0,
        require_movement: true,
        button_label: "Continue",
        on_load: function () {
            const slider = document.querySelector("#jspsych-html-slider-response-response");
            slider.min = "0";
            slider.max = "1";
            slider.step = "0.01";
            slider.value = "0.5";
        },
        on_finish: function (data) {
            if (typeof data.response === "number" && !Number.isNaN(data.response)) {
                data.response = Math.round(data.response * 100) / 100;
            }
            data.slider_start = 0.5;
        },
        data: {
            question_name: name,
            question_text: question,
        },
    };
}
