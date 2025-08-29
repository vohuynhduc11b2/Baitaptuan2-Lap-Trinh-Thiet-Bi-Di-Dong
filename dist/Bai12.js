"use strict";
function simulateTask3(time) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Task done");
        }, time);
    });
}
async function runTask1() {
    const result = await simulateTask3(2000);
    console.log(result);
}
// Gọi hàm
runTask1();
