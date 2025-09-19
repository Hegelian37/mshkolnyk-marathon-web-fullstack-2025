i = {
    firstUpper (string) {
        if (string) {
            let index = -1;
            let counter = 0;

            for (let char of string) {
                if (char === char.toUpperCase() && char !== char.toLowerCase()) {
                    index = counter;
                    string = string.slice(0, index) + char.replace(char, char.toLowerCase()) + string.slice(index + 1);
                }
                counter++;
            }
            
            string = string.trim();
            string = string.charAt(0).toUpperCase() + string.slice(1);

            return string;
        }
        else {
            return "";
        }
    }
}

module.exports = i;
