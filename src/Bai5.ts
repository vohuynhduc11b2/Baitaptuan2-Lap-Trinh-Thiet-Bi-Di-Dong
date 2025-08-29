// simulateTask.ts

function simulateTask0(time: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Task done");
    }, time);
  });
}


simulateTask0(1000) 
  .then((msg) => {
    console.log(msg); 
  })
  .catch((err) => {
    console.error("Error:", err);
  });
