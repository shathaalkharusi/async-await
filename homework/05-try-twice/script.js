// Task 5: tryTwice (Hard)
// Write a function that tries a task a second time when it fails.
//
// - Write an async function tryTwice(task). task is a function that returns a promise.
// - Call task(). If the promise is rejected, call task() one more time and return its result. If the second call also fails, do not catch that error: it leaves the function as a rejected promise.
// - In main: log the result of tryTwice(flaky). Then try tryTwice(alwaysFails) and log "Error: " and the message in catch.
//
// Expected result:
// OK on try 2
// Error: Always fails

let calls = 0;

function flaky() {
  calls++;

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (calls === 1) {
        reject(new Error("First try failed"));
      } else {
        resolve("OK on try " + calls);
      }
    }, 100);
  });
}

function alwaysFails() {
  return Promise.reject(new Error("Always fails"));
}

// your code
async function tryTwice(task) {
  try {
    return await task();
  } catch (error) {
    return await task();
  }
}

async function main() {
  console.log(await tryTwice(flaky));

  try {
    console.log(await tryTwice(alwaysFails));
  } catch (error) {
    console.log("Error: " + error.message);
  }
}

main();