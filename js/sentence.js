function getSentencePair(positive, negative) {
    const positive_sentence = randomSentence(positive);
    const negative_sentence = randomSentence(negative);

    return [positive_sentence, negative_sentence]
};

function randomSentence(sentences) {
    const length = sentences.length
    if (length === 0) {
        return false;
    }
    const sentence_index = Math.floor(Math.random() * length);
    const sentence = sentences.splice(sentence_index, 1);
    return sentence[0]
};