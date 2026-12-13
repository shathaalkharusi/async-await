// Task 1: fixMissingAwait (Easy)
// The output is wrong. Find the problem and fix it.
//
// - Run the code. The Console shows "Total: NaN" instead of a number.
// - Fix the code. Do not change getPrice().
//
// Expected result:
// Total: 200

function getPrice() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(100), 200);
  });
}

async function main() {
  const price =  await getPrice();
  console.log("Total:", price * 2);
}

main();
