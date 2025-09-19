const fs = require('fs');
const path = require('path');
const { TMP_DIR, ensureTmpDirExists } = require('./script');

class File {
    constructor(filename) {
        this.filename = filename;
        this.filePath = path.join(TMP_DIR, this.filename);
    }

    write(content) {
        ensureTmpDirExists();
        fs.appendFileSync(this.filePath, content);
    }

    read() {
        if (fs.existsSync(this.filePath)) {
            return fs.readFileSync(this.filePath, 'utf-8');
        }
        return null;
    }

    delete() {
        if (fs.existsSync(this.filePath)) {
            fs.unlinkSync(this.filePath);
        }
    }
}

module.exports = File;
