function sortEvenOdd(arr) {
    let left = 0;
    let right = arr.length - 1;
    // array partition
    while (left < right) {
        while (arr[left] % 2 === 0 && left < right) {
            left++;
        }
        while (arr[right] % 2 !== 0 && left < right) {
            right--;
        }
        if (left < right) {
            [arr[left], arr[right]] = [arr[right], arr[left]];
            left++;
            right--;
        }
    }
    // number sorting
    arr.slice(0, left).sort((a, b) => a - b).forEach((val, idx) => arr[idx] = val);
    arr.slice(left).sort((a, b) => a - b).forEach((val, idx) => arr[left + idx] = val);
}
