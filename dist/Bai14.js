"use strict";
async function tripleAfterOneSecond(num) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(num * 3);
        }, 1000); // chờ 1 giây
    });
}
async function run1() {
    const result = await tripleAfterOneSecond(7);
    console.log(result);
}
run1();
