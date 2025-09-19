let number = 42;
let bigInt = 9007199254740991n;
let string = "Hello, world!";
let boolean = true;
let nullVar = null;
let undefinedVar;
let object = { key: "value" };
let symbol = Symbol("s"); // how else can I assign a symbol?
let func = function() { return "function"; };

alert(
    `number is ${typeof number}\n` +
    `bigInt is ${typeof bigInt}\n` +
    `string is ${typeof string}\n` +
    `boolean is ${typeof boolean}\n` +
    `nullVar is ${typeof nullVar}\n` +
    `undefinedVar is ${typeof undefinedVar}\n` +
    `object is ${typeof object}\n` +
    `symbol is ${typeof symbol}\n` +
    `func is ${typeof func}`
);
