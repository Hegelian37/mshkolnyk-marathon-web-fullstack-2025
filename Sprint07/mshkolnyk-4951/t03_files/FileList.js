const fs = require('fs');
const path = require('path');
const { TMP_DIR, ensureTmpDirExists } = require('./script');

class FileList {
    getList() {
        ensureTmpDirExists();
        return fs.readdirSync(TMP_DIR);
    }

    hasFiles() {
        return this.getList().length > 0;
    }

    getHTMLList() {
        const files = this.getList();
        if (!files.length) return '<ul></ul>';
        return `<ul>${files.map(f => `<li><a href="/select-file?file=${f}">${f}</a></li>`).join('')}</ul>`;
    }
}

module.exports = FileList;
