const houseMixin = {
    wordReplace(target, replacement) {
        this.description = this.description.replace(new RegExp(target, 'g'), replacement);
    },
    
    wordInsertAfter(target, word) {
        this.description = this.description.replace(new RegExp(target, 'g'), `${target} ${word}`);
    },
    
    wordDelete(target) {
        this.description = this.description.replace(new RegExp(target, 'g'), '');
    },
    
    wordEncrypt() {
        this.description = this.description.replace(/[a-zA-Z]/g, (char) => {
            const base = char <= 'Z' ? 65 : 97;
            return String.fromCharCode(((char.charCodeAt(0) - base + 13) % 26) + base);
        });
    },
    
    wordDecrypt() {
        this.wordEncrypt(); // ROT13 is symmetrical
    }
};
