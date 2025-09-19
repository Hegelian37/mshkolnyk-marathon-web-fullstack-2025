function checkBrackets(str) {
    if (typeof str !== 'string' || (!str.includes('(') && !str.includes(')'))) {
        return -1; // invalid input
    }
    let openCount = 0;
    let closeCount = 0;

    for (const char of str) {
        if (char === '(') {
            openCount++;
        }
        else if (char === ')') {
            if (openCount > 0) {
                openCount--;
            }
            else {
                closeCount++;
            }
        }
    }
    return openCount + closeCount;
}

/* Example
console.log(checkBrackets('1)()(())2(()')); // 2
console.log(checkBrackets(NaN)); // -1 */

/* // test cases for console, no Mocha -- if 'true', then passed
// valid cases
if (checkBrackets('1)()(())2(()') === 2) { console.log(true); } else console.log(false); // Expected: 2
if (checkBrackets('()()') === 0) { console.log(true); } else console.log(false); // Expected: 0
if (checkBrackets('((())') === 1) { console.log(true); } else console.log(false); // Expected: 1
if (checkBrackets('())') === 1) { console.log(true); } else console.log(false); // Expected: 1
if (checkBrackets('(()))(()') === 2) { console.log(true); } else console.log(false); // Expected: 2
if (checkBrackets('(a+b)') === 0) { console.log(true); } else console.log(false); // Expected: 0
if (checkBrackets('((()))())(()') === 2) { console.log(true); } else console.log(false); // Expected: 2
if (checkBrackets('(())(())') === 0) { console.log(true); } else console.log(false); // Expected: 0
if (checkBrackets(')))(((') === 6) { console.log(true); } else console.log(false); // Expected: 6
if (checkBrackets(')([]()') === 2) { console.log(true); } else console.log(false); // Expected: 2

// invalid cases
if (checkBrackets('no brackets') === -1) { console.log(true); } else console.log(false); // Expected: -1
if (checkBrackets(NaN) === -1) { console.log(true); } else console.log(false); // Expected: -1
if (checkBrackets('') === -1) { console.log(true); } else console.log(false); // Expected: -1
if (checkBrackets({}) === -1) { console.log(true); } else console.log(false); // Expected: -1
if (checkBrackets([]) === -1) { console.log(true); } else console.log(false); // Expected: -1
*/
