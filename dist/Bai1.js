"use strict";
function helloAsync() {
    return new Promise((print) => {
        setTimeout(() => {
            print("Hello Async");
        }, 2000);
    });
}
helloAsync().then((message) => {
    console.log(message);
});
