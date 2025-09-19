function copyObj(obj) {
    if (obj === null || typeof obj !== 'object') {
        return obj;
    }
    let newObj = Object.create(Object.getPrototypeOf(obj));

    Object.keys(obj).forEach(key => {
        let value = obj[key];
        if (typeof value === 'object' && value !== null) {
            newObj[key] = copyObj(value);
        }
        else {
            newObj[key] = value;
        }
    });
    return newObj;
}
