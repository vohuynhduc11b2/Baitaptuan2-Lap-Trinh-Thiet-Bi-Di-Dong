"use strict";
function rejectOnesecond() {
    return new Promise((_, reject) => {
        setTimeout(() => {
            reject(new Error("Something went wrong"));
        }, 1000);
    });
}
rejectOnesecond()
    .then((message) => {
    console.log("Success:", message);
})
    .catch((err) => {
    console.error("Error:", err.message);
});
