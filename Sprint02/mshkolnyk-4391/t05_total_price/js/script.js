function total(addCount, addPrice, currentTotal = 0) {
    addCount = Number(addCount);
    addPrice = Number(addPrice);
    currentTotal = Number(currentTotal);
    if (Number.isNaN(addCount) || Number.isNaN(addPrice) || Number.isNaN(currentTotal)) {
        return NaN; // error
    }
    if (addCount < 0 || addPrice < 0) {
        return -1; // invalid input error
    }
    let newTotal = Number((currentTotal + addCount * addPrice) * 1);
    return newTotal;
}

/*// Edge test cases -- replace js/test.js with these if testing raw
console.log(total(0, 10, sum)); // adding zero items, should not change sum
console.log(total(5, 0, sum)); // price is zero, should not change sum
console.log(total(-1, 0.5, sum)); // invalid negative count, should log error
console.log(total(2, -0.5, sum)); // invalid negative price, should log error
console.log(total("3", "0.33", sum)); // string inputs that can be converted to numbers
console.log(total(NaN, 0.5, sum)); // NaN input, should log error */
