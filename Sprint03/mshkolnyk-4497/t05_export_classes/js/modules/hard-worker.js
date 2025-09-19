export class HardWorker {
    constructor(name, age, salary) {
        this.name = name;
        this._age = undefined;
        this._salary = undefined;
        this.age = age;
        this.salary = salary;
    }

    get age() {
        return this._age;
    }
    
    get salary() {
        return this._salary;
    }

    set age(value) {
        if (value >= 1 && value < 100) {
            this._age = value;
        }
        else {}
    }

    set salary(value) {
        if (value >= 100 && value < 10000) {
            this._salary = value;
        }
        else {}
    }

    toObject() {
        return JSON.parse(JSON.stringify({ 
            name: this.name, 
            age: this.age, 
            salary: this.salary 
        }));
    }
}
