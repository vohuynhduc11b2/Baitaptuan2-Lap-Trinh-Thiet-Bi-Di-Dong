"use strict";
// helloAsyncAwait.ts
function helloAsync1() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Hello Async");
        }, 2000);
    });
}
// Dùng async/await
async function run() {
    const message = await helloAsync1();
    console.log(message);
}
run();
