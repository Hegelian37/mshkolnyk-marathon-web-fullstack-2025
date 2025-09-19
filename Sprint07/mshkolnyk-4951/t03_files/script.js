const fs = require('fs');
const path = require('path');

const TMP_DIR = path.join(__dirname, 'tmp');

function ensureTmpDirExists() {
    if (!fs.existsSync(TMP_DIR)) {
        fs.mkdirSync(TMP_DIR);
    }
}

module.exports = {
    TMP_DIR,
    ensureTmpDirExists
};
