String.prototype.removeDuplicates = function() {
    return this.trim()
        .replace(/\s+/g, ' ')
        .split(' ')
        .filter((value, index, self) => self.indexOf(value) === index)
        .join(' ');
};
