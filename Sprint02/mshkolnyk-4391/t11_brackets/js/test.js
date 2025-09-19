mocha.setup('bdd');
const { assert } = chai;

describe('checkBrackets', function () {
    // valid cases
    it('should return 2 for "1)()(())2(()"', function () {
        assert.strictEqual(checkBrackets('1)()(())2(()'), 2);
    });

    it('should return 0 for "()()"', function () {
        assert.strictEqual(checkBrackets('()()'), 0);
    });

    it('should return 1 for "((())"', function () {
        assert.strictEqual(checkBrackets('((())'), 1);
    });

    it('should return 1 for "())"', function () {
        assert.strictEqual(checkBrackets('())'), 1);
    });

    it('should return 2 for "(()))(()"', function () {
        assert.strictEqual(checkBrackets('(()))(()'), 2);
    });

    it('should return 0 for "(a+b)"', function () {
        assert.strictEqual(checkBrackets('(a+b)'), 0);
    });

    it('should return 2 for "((()))())(()"', function () {
        assert.strictEqual(checkBrackets('((()))())(()'), 2);
    });

    it('should return 0 for "(())(())"', function () {
        assert.strictEqual(checkBrackets('(())(())'), 0);
    });

    it('should return 6 for ")))((("', function () {
        assert.strictEqual(checkBrackets(')))((('), 6);
    });
    
    it('should return 3 for ")([]()"', function () {
        assert.strictEqual(checkBrackets(')([]()'), 2);
    });

    // invalid cases
    it('should return 0 for "no brackets"', function () {
        assert.strictEqual(checkBrackets('no brackets'), -1);
    });

    it('should return -1 for NaN', function () {
        assert.strictEqual(checkBrackets(NaN), -1);
    });

    it('should return -1 for empty string ""', function () {
        assert.strictEqual(checkBrackets(''), -1);
    });

    it('should return -1 for an object {}', function () {
        assert.strictEqual(checkBrackets({}), -1);
    });

    it('should return -1 for an array []', function () {
        assert.strictEqual(checkBrackets([]), -1);
    });
});

mocha.run();
