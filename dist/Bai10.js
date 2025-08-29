"use strict";
function randomTask() {
    return new Promise((resolve, reject) => {
        const num = Math.random();
        setTimeout(() => {
            if (num > 1) {
                resolve("Success! Number: " + num);
            }
            else {
                reject(new Error("Failure! Number: " + num));
            }
        }, 1000);
    });
}
randomTask()
    .then((msg) => {
    console.log("Resolved:", msg);
})
    .catch((err) => {
    console.error("Rejected:", err.message);
})
    .finally(() => {
    console.log("Done");
});
