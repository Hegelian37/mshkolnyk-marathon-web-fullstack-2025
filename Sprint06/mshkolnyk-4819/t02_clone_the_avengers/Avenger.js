class Avenger {
    constructor(name, alias, gender, age, powers, hp) {
        const avengerFunction = function () {
            return [alias.toUpperCase(), ...powers].join('\n');
        };
    
        avengerFunction.toString = function () {
            return `name: ${name}\ngender: ${gender}\nage: ${age}`;
        };
        
        avengerFunction._name = name;
        avengerFunction.alias = alias;
        avengerFunction.gender = gender;
        avengerFunction.age = age;
        avengerFunction.powers = powers;
        avengerFunction.hp = hp;
        return avengerFunction;
    }
}
    
module.exports = { Avenger };
