class Calculator {
    constructor() {
        this.number = 0;
    }
  
    init(number) {
        this.number = number;
        return this;
    }
  
    add(number) {
        this.number += number;
        return this;
    }
  
    sub(number) {
        this.number -= number;
        return this;
    }
  
    div(number) {
        if (number !== 0) {
            this.number /= number;
        }
        else {
            console.log("Cannot divide by zero!");
        }
        return this;
    }
  
    mul(number) {
        this.number *= number;
        return this;
    }

    get result() {
        return this.number;
    }
    
    alert() {
        setTimeout(() => alert(this.number), 5000);
    }
}
