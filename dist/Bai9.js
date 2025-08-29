"use strict";
function evenNumbers(arr) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const evens = arr.filter((num) => num % 2 === 0);
            resolve(evens);
        }, 1000); // 1 giây
    });
}
evenNumbers([1, 2, 3, 4, 5, 6, 7, 8])
    .then((evens) => {
    console.log("Even numbers:", evens);
})
    .catch((err) => {
    console.error("Error:", err);
});
