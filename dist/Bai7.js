"use strict";
// promiseRaceExample.ts
function simulateTask2(time) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Task finished in ${time} ms`);
        }, time);
    });
}
Promise.race([
    simulateTask2(1000),
    simulateTask2(2000),
    simulateTask2(3000),
])
    .then((result) => {
    console.log("First completed:", result);
})
    .catch((err) => {
    console.error("Error:", err);
});
