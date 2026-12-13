// Task 7: parallelTime (Medium)
// Measure the time of sequential and parallel requests.
//
// - loadUser() and loadPosts() take 300 ms each. rounded(start) returns the time since start in milliseconds, rounded to 100.
// - Write sequential(): await loadUser(), then await loadPosts(). Log "Sequential: " and rounded(start) and " ms".
// - Write parallel(): start both with Promise.all. Log "Parallel: " and the time in the same way.
// - Call sequential() and then parallel(), one after another.
//
// Expected result:
// Sequential: 600 ms
// Parallel: 300 ms

function loadUser() {
  return new Promise((resolve) => setTimeout(() => resolve("Aisha"), 300));
}

function loadPosts() {
  return new Promise((resolve) => setTimeout(() => resolve([1, 2, 3]), 300));
}

function rounded(start) {
  return Math.round((Date.now() - start) / 100) * 100;
}

// your code
async function sequential() {
  const start = Date.now();

  await loadUser();
  await loadPosts();

  console.log("Sequential: " + rounded(start) + " ms");
}

async function parallel() {
  const start = Date.now();

  await Promise.all([loadUser(),loadPosts()]);
  console.log("Parallel: " + rounded(start) + " ms");
  
}

async function main(){
  await sequential();
  await parallel();
}
main();