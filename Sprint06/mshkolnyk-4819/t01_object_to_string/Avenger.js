class Avenger {
    constructor({ name, alias, gender, age, powers }) {
        const avengerFunction = function () {
            return [alias.toUpperCase(), ...powers].join('\n');
        };
    
        avengerFunction.toString = function () {
            return `name: ${name}\ngender: ${gender}\nage: ${age}`;
        };
        
        avengerFunction.alias = alias;
        avengerFunction.gender = gender;
        avengerFunction.age = age;
        avengerFunction.powers = powers;
        return avengerFunction;
    }
}
    
module.exports = { Avenger };
