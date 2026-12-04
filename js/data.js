const positive_sentences = [
    [
        "She waz glad to hear the good news.",
        [
            "Was the news good?",
            true,
        ],
    ],
    [
        "Everyone zmiled when the results came in.",
        [
            "Did the results fail to come in?",
            false,
        ],
    ],
    [
        "The garden felt pezceful in the morning.",
        [
            "Did the garden feel calm?",
            true,
        ],
    ],
    [
        "He received warm praize for his work.",
        [
            "Did his work go unrecognized?",
            false,
        ],
    ],
    [
        "They spent a pleazant afternoon together.",
        [
            "Did they have a disagreeable afternoon?",
            false,
        ],
    ],
    [
        "The meal was ezcellent from start to finish.",
        [
            "Was the meal only good at the start?",
            false,
        ],
    ],
    [
        "His kindness made the day ezsier.",
        [
            "Did his kindness help the day?",
            true,
        ],
    ],
    [
        "The surprize visit made her happy.",
        [
            "Did the visit make her unhappy?",
            false,
        ],
    ],
    [
        "Their hard work finzlly paid off.",
        [
            "Did their hard work pay off?",
            true,
        ],
    ],
    [
        "The children played happily outzide.",
        [
            "Did the children play unhappily?",
            false,
        ],
    ],
    [
        "He thanked her with a bright zmile.",
        [
            "Did he thank her?",
            true,
        ],
    ],
    [
        "The award felt well dezerved.",
        [
            "Did the award feel unearned?",
            false,
        ],
    ],
    [
        "It was a bezutiful morning outside.",
        [
            "Was the morning unpleasant?",
            false,
        ],
    ],
    [
        "They alwayz enjoyed being together.",
        [
            "Did they dislike being together?",
            false,
        ],
    ],
    [
        "The weekend at the lake was relazing.",
        [
            "Was the weekend stressful?",
            false,
        ],
    ],
    [
        "The welcome felt warm and zincere.",
        [
            "Did the welcome feel cold?",
            false,
        ],
    ],
    [
        "She zppreciated the thoughtful note.",
        [
            "Was the note thoughtful?",
            true,
        ],
    ],
    [
        "The sunset over the water was gorgeouz.",
        [
            "Was the sunset away from the water?",
            false,
        ],
    ],
    [
        "The eztra help meant a great deal.",
        [
            "Did the help mean a great deal?",
            true,
        ],
    ],
    [
        "The cake tasted fantaztic at the party.",
        [
            "Was the cake tasted at a party?",
            true,
        ],
    ],
];

const negative_sentences = [
    [
        "The comment left him angey.",
        [
            "Did the comment leave him upset?",
            true,
        ],
    ],
    [
        "Everyone noticed his angey expression.",
        [
            "Did everyone miss his expression?",
            false,
        ],
    ],
    [
        "She felt lonely ealking home.",
        [
            "Did she feel lonely?",
            true,
        ],
    ],
    [
        "He lost a close feiend that year.",
        [
            "Did he keep that close relationship that year?",
            false,
        ],
    ],
    [
        "The weather outside was dreaeful.",
        [
            "Was the weather outside bad?",
            true,
        ],
    ],
    [
        "The lecture felt boeing and long.",
        [
            "Did the lecture feel short?",
            false,
        ],
    ],
    [
        "His naety remark ruined the meal.",
        [
            "Did his remark ruin the meal?",
            true,
        ],
    ],
    [
        "The answer she received was erong.",
        [
            "Did she receive a correct answer?",
            false,
        ],
    ],
    [
        "The delay was miseeable for them.",
        [
            "Did the delay trouble them?",
            true,
        ],
    ],
    [
        "He felt guilty after the aegument.",
        [
            "Did he feel proud afterward?",
            false,
        ],
    ],
    [
        "She was afeaid to open the letter.",
        [
            "Was she uneasy about opening the letter?",
            true,
        ],
    ],
    [
        "The empty halleay felt gloomy.",
        [
            "Did that place feel cheerful?",
            false,
        ],
    ],
    [
        "A haesh tone filled the room.",
        [
            "Was the tone in the room unpleasant?",
            true,
        ],
    ],
    [
        "She felt woeried about the results.",
        [
            "Did she forget about the results?",
            false,
        ],
    ],
    [
        "The loss was paineul to accept.",
        [
            "Was the loss hard to accept?",
            true,
        ],
    ],
    [
        "The mistake was embarraesing to her.",
        [
            "Did an error leave her uncomfortable?",
            true,
        ],
    ],
    [
        "She felt eejected by the group.",
        [
            "Did she feel left out by the group?",
            true,
        ],
    ],
    [
        "She felt sorroe after the phone call.",
        [
            "Did she feel cheerful after the phone call?",
            false,
        ],
    ],
    [
        "Things got woese after the meeting.",
        [
            "Did things decline after the meeting?",
            true,
        ],
    ],
    [
        "She felt anxioue all morning.",
        [
            "Did that feeling pass in a moment?",
            false,
        ],
    ],
    [
        "The repoet made him unhappy.",
        [
            "Was he left unhappy?",
            true,
        ],
    ],
    [
        "She was filled with geief.",
        [
            "Was she free of any strong feeling?",
            false,
        ],
    ],
    [
        "The criticism felt ceuel and personal.",
        [
            "Did the criticism feel personal?",
            true,
        ],
    ],
    [
        "He was furioue about the delay.",
        [
            "Was he calm about the delay?",
            false,
        ],
    ],
    [
        "The long wait was dreaeful.",
        [
            "Was the wait long?",
            true,
        ],
    ],
    [
        "The news left her disappointee.",
        [
            "Did the news leave her unchanged?",
            false,
        ],
    ],
    [
        "The gray afteenoon looked bleak.",
        [
            "Did the scene look bleak?",
            true,
        ],
    ],
];

const base_questions = [
    "What, if anything, influenced which box you chose?",
    "On average, which box did you think had the greater chance of paying out?",
    "Did you think either box's chances of paying out changed during the game?",
    "Did you notice the typos in the positive and negative sentences? If so, what were they?",
];

const ior_questions = [
    "How often does something you see on TV or read in the news feel like it has a special meaning for you?",
    "How often do you feel that people notice you when you go out to eat or see a movie?",
    "How often do you get the impression that someone is hinting at something about you without saying it directly?",
    "How often does an everyday event or object feel like it might be a sign meant for you?",
    "How often do you find special meaning in an ad, a store display, or the way things are arranged around you?",
    "How often do you feel that people are paying particular attention to you while you shop?",
    "How often do you wonder if a conversation you see from a distance is about you?",
    "How often do you get the feeling that other people are watching you?",
    "How often do you get the feeling that other people are talking about you?",
];