// Task 2: awaitOrder (Easy)
// Use await and see which lines run first.
//
// - Write an async function main().
// - In main: log "Start", then await delay(300, "Aisha") and log "Name: " and the name, then log "End".
// - Call main(). After the call, log "After main()".
//
// Expected result:
// Start
// After main()
// Name: Aisha
// End

function delay(ms, value) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), ms);
  });
}

// your code
async function main(){
  console.log("Start");
 const name= await delay(300, "Aisha");
 console.log("Name: " + name);
  console.log("End");
}
main()
console.log("After main()");