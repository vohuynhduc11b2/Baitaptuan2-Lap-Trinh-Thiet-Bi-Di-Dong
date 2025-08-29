"use strict";
// randomPromise.ts
function getRandomNumber() {
    return new Promise((resolve, reject) => {
        const num = Math.floor(Math.random() * 30);
        setTimeout(() => {
            if (num >= 5) {
                resolve(num);
            }
            else {
                reject(new Error("So random qua nho: " + num));
            }
        }, 1000);
    });
}
getRandomNumber()
    .then((num) => {
    console.log("Thanh cong! So random:", num);
})
    .catch((err) => {
    console.error("Loi:", err.message);
});
