function concat(string1, string2) {
    if (!concat.count) {
        concat.count = 0;
    }

    if(!string2) {
        function phrase() {
            let inputString = prompt("Enter string2."); // Always prompt for input
            phrase.count++; // Increase count each time the prompt appears
            return string1 + " " + inputString;
        }
        phrase.count = concat.count;
    }
    else {
        return string1 + " " + string2;
    }
    
    return phrase;
}
