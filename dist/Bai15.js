"use strict";
async function doubleAfterOneSecond(num) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(num * 2);
        }, 1000);
    });
}
async function runSequential() {
    console.log("Bắt đầu...");
    const a = await doubleAfterOneSecond(2);
    console.log("Kết quả A:", a);
    const b = await doubleAfterOneSecond(a);
    console.log("Kết quả B:", b);
    const c = await doubleAfterOneSecond(b);
    console.log("Kết quả C:", c);
    console.log("Hoàn thành!");
}
runSequential();
