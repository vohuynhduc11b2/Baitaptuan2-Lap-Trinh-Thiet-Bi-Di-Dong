function simulateTask3(time: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Task done");
    }, time);
  });
}

async function runTask1() {
  const result = await simulateTask3(2000); 
  console.log(result); 
}

// Gọi hàm
runTask1();
