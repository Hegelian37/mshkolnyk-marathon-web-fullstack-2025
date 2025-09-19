function addWords(obj, wrds) {
    const currentWords = new Set(obj.words.split(' ').filter(Boolean));
    const newWords = wrds.split(' ').filter(Boolean);

    newWords.forEach(word => currentWords.add(word.trim()));

    obj.words = Array.from(currentWords).join(' ');
}

function removeWords(obj, wrds) {
    const wordsSet = new Set(obj.words.split(' ').filter(Boolean));
    const wordsToRemove = new Set(wrds.split(' ').filter(Boolean));

    wordsToRemove.forEach(word => wordsSet.delete(word));

    obj.words = Array.from(wordsSet).join(' ');
}

function changeWords(obj, oldWrds, newWrds) {
    let wordsArray = obj.words.split(' ').filter(Boolean);
    const oldWordsArray = oldWrds.split(' ').filter(Boolean);
    const newWordsArray = newWrds.split(' ').filter(Boolean);

    const wordSet = new Set(wordsArray);
    oldWordsArray.forEach(word => wordSet.delete(word));
    newWordsArray.forEach(word => wordSet.add(word));

    obj.words = Array.from(wordSet).join(' ');
}
