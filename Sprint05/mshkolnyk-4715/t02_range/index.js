i = {
    checkDivision(n, m) {
        if (!n) {
            n = 1;
        }

        if (!m) {
            m = 60;
        }

        for (let i = n; i <= m; i++) {
            let output = `The number ${i} is `;
            let parts = [];

            if (i % 2 === 0) {
                parts.push("divisible by 2");
            }

            if (i % 3 === 0) {
                parts.push("divisible by 3");
            }

            if (i % 10 === 0) {
                parts.push("divisible by 10");
            }

            if (parts.length === 0) {
                parts.push("-");
            }

            output += parts.join(", ");

            process.stdout.write(`\r${output}\n`);
        }
    }
}

module.exports = i;
