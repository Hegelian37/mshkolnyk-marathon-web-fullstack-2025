class StrFrequency {
    constructor(str) {
        this.str = str;
    }

    letterFrequencies() {
        let freq = [];
        for (let char of this.str.toUpperCase()) {
            if (char >= 'A' && char <= 'Z') {
                freq[char] = (freq[char] || 0) + 1;
            }
        }
        return freq;
    }

    wordFrequencies() {
        let freq = [];
        for (let string of this.str.toUpperCase().split(/[ ,.!\-']/)) {
            if (string >= 'A' && string <= 'Z') {
                freq[string] = (freq[string] || 0) + 1;
            }
            else if (this.str == '') {
                freq[string] = 1;
            }
        }
        return freq;
    }

    reverseString() {
        let reverseStr = this.str.split('').reverse('').join('');
        return reverseStr;
    }
}

module.exports = StrFrequency;
