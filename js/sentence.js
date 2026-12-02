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