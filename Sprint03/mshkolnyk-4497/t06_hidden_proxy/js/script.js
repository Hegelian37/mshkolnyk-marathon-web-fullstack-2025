const validator = {
    get: function(target, prop) {
      if (prop in target) {
        console.log(`Trying to access the property '${prop}'...`);
        return target[prop];
      }
      else {
        return false;
      }
    },
  
    set: function(target, prop, value) {
      let errors = [];
      if (prop === 'age') {
        if (typeof value !== 'number') {
          errors.push(new TypeError('The age is not an integer'));
        }
        if (value < 0 || value > 200) {
          errors.push(new RangeError('The age is invalid'));
        }
      }
  
      if (errors.length > 0) {
        errors.forEach(error => setTimeout(() => { throw error; }, 0)); // Throw errors asynchronously
        return false;
      }
  
      console.log(`Setting value '${value}' to '${prop}'`);
      target[prop] = value;
      return true;
    }
  };
  