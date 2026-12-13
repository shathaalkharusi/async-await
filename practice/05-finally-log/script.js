// Task 5: finallyLog (Medium)
// Use finally to run code after success and after failure.
//
// - Write an async function show(shouldFail). Log "Loading...", then try / catch / finally.
// - On success log the data. On failure log "Error: " and the message. In finally log "Finished".
// - Write an async function run() that awaits show(false) and then show(true). Call run().
//
// Expected result:
// Loading...
// Data loaded
// Finished
// Loading...
// Error: Server error
// Finished

function loadData(shouldFail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Server error"));
      } else {
        resolve("Data loaded");
      }
    }, 300);
  });
}

// your code
async function show(shouldFail){
  console.log("Loading...");

  try{
    const data= await loadData(shouldFail);
    console.log(data);
  }catch(error){
    console.log("Error: " + error.message);
  }finally {
    console.log("Finished");                 
  }
}

async function run() {
  await show(false);
  await show(true);
}

run();

