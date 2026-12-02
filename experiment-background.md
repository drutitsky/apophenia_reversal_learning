# Experiment background for coding assistants

## What the study is testing

The study asks whether people who tend to find personal meaning in coincidences keep relying on an earlier emotional association after the better choice changes. Apophenia is the tendency to perceive meaningful patterns or connections in unrelated events. This study focuses on **referential thinking**, the tendency to interpret ordinary events as personally meaningful.

The reading phase gives two otherwise arbitrary symbols different emotional associations. The choice task then gives participants their own evidence about which symbol is more rewarding. At first, the positive association and the reward history point toward the same option. After the reversal, the positive association and the old reward history point toward the formerly better option, while new feedback favors the other option. Post-reversal persistence could reflect slow updating, a preference for the positive symbol, or both. The analysis uses trial-by-trial choices and rewards to examine that distinction.

## How this affects small implementation decisions

| Part of the study | Intent and implications |
| --- | --- |
| Reading | Use readable positive and negative sentences with comparable presentation. The symbols appear as incidental typos, with one symbol consistently paired with each emotional tone. Comprehension questions should ask about sentence meaning. Highlighting the typos or asking participants to identify them would draw attention to the association. |
| Optional user badge | The badge may be omitted entirely. If included, it presents the positively associated symbol as the participant’s own. A shuffle animation is one possible presentation. The badge adds a self-association to the emotional pairing, so its inclusion is a study-design decision. |
| Repeated choices | Give both options equal visual emphasis. Participants infer the payout chances from feedback. An individual outcome can differ from what is most likely, including a missed reward from the better option. |
| Reversal | Swap the reward chances without announcing the change. Keep each symbol in its original position and use the same layout and feedback across the switch. The participant should discover the reversal through outcomes. |
| Questionnaire | Ask about choice strategy and perceived payout changes after the choice task. Ask the open-ended strategy question before more specific prompts that could suggest an explanation. The referential-thinking ratings capture how often everyday experiences feel personally meaningful. |
| Data and pilot | Keep the ordered choices, outcomes, reversal point, and questionnaire responses linkable for each participant. The pilot should show whether participants learn the initial preference and provide enough post-reversal choices to observe adaptation. |

## What the analysis needs to preserve

The model-free prediction is that higher referential-thinking scores will be associated with more persistent choices of the formerly better option after the reversal. The model-based prediction is that higher scores will predict a stronger preference for the positively associated symbol after accounting for reward values estimated from experience. A final score or overall choice count would lose the order needed to evaluate both predictions.

Routine decisions about code organization and visual details can follow the existing project conventions. If a choice changes what participants see, learn, or report, check the study design before treating it as a default. This includes changing the symbol pairings, reward schedule, reversal timing, questionnaire wording or scoring, or whether the badge appears. Treat example screens in the presentation as illustrations and follow the latest study decisions for exact settings.

Source: *How Incidental Associations Shape Choices in Reversal Learning*, project presentation.
