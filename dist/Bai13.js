"use strict";
// simulateTaskError.ts
function simulateTask(time) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (time > 0) {
                resolve("Task done in " + time + " ms");
            }
            else {
                reject(new Error("Invalid time: " + time));
            }
        }, time);
    });
}
async function runTask() {
    try {
        const result = await simulateTask(2000);
        console.log(result);
        const fail = await simulateTask(-1000);
        console.log(fail);
    }
    catch (err) {
        console.error("Caught error:", err.message);
    }
}
runTask();
