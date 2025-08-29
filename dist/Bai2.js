"use strict";
function getNumber() {
    return new Promise((print) => {
        setTimeout(() => {
            print(10);
        }, 1000);
    });
}
getNumber().then((num) => {
    console.log("Kết quả 1s:", num);
});
