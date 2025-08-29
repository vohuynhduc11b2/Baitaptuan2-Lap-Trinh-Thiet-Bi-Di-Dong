"use strict";
async function doubleAfterOneSecond1(num) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(num * 2);
        }, 1000);
    });
}
async function runParallel() {
    console.log("Bắt đầu...");
    // Chạy song song 3 hàm async
    const results = await Promise.all([
        doubleAfterOneSecond1(2),
        doubleAfterOneSecond1(4),
        doubleAfterOneSecond1(6),
    ]);
    console.log("Kết quả:", results); // [4, 8, 12]
    console.log("Hoàn thành!");
}
runParallel();
