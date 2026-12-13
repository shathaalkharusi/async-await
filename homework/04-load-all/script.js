// Task 4: loadAll (Medium)
// Load three things at the same time.
//
// - loadA(), loadB() and loadC() take 200 ms each. rounded(start) gives the time in milliseconds, rounded to 100.
// - Write an async function loadAll() that starts all three at once with Promise.all and returns the array of results.
// - In main: log the array that loadAll() returns as text with join(", "), then log "Done in " and the time and " ms".
//
// Expected result:
// A, B, C
// Done in 200 ms

const loadA = () => new Promise((resolve) => setTimeout(() => resolve("A"), 200));
const loadB = () => new Promise((resolve) => setTimeout(() => resolve("B"), 200));
const loadC = () => new Promise((resolve) => setTimeout(() => resolve("C"), 200));

function rounded(start) {
  return Math.round((Date.now() - start) / 100) * 100;
}

// your code
async function loadAll(){
  const results = await Promise.all([loadA(), loadB(), loadC()]);
  return results;
}
async function main() {
  const start = Date.now();

  const results = await loadAll();
  
  console.log(results.join(", "));
  console.log("Done in " + rounded(start) + " ms");
  
}
main();
