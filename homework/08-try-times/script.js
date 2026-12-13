// Task 8: tryTimes (Hard)
// Write a function that tries a task several times.
//
// - Write an async function tryTimes(task, times). task is a function that returns a promise.
// - Call task() up to times times. Return the result of the first call that works.
// - If every call fails, throw the last error.
// - In main: log the result of tryTimes(unstable, 3). Then try tryTimes(broken, 3) and log "Error: " and the message in catch.
//
// Expected result:
// OK on try 3
// Error: Always broken

let calls = 0;

function unstable() {
  calls++;

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (calls < 3) {
        reject(new Error("Try " + calls + " failed"));
      } else {
        resolve("OK on try " + calls);
      }
    }, 100);
  });
}

function broken() {
  return Promise.reject(new Error("Always broken"));
}

// your code
async function tryTimes(task, times) {
  let lastError;

  for (let i = 0; i < times; i++) {
    try {
      return await task();
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError;
}

async function main() {
  console.log(await tryTimes(unstable, 3));

  try {
    console.log(await tryTimes(broken, 3));
  } catch (error) {
    console.log("Error: " + error.message);
  }
}

main();
