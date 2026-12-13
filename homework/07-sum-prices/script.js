// Task 7: sumPrices (Medium)
// Load many items at the same time and add the results.
//
// - loadPrice(id) returns a promise with the price. The array ids is ready. rounded(start) gives the time in milliseconds, rounded to 100.
// - Use ids.map to start a request for every id, and Promise.all to wait for all of them.
// - Use reduce to add the prices.
// - Log "Sum: ", the sum, " in ", the time and " ms".
//
// Expected result:
// Sum: 60 in 200 ms

function loadPrice(id) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(id * 10), 200);
  });
}

const ids = [1, 2, 3];

function rounded(start) {
  return Math.round((Date.now() - start) / 100) * 100;
}

// your code
async function main() {
  const start = Date.now();

  const prices = await Promise.all(
    ids.map(id => loadPrice(id))
  );

  const sum = prices.reduce((total, price) => total + price, 0);

  console.log("Sum: " + sum + " in " + rounded(start) + " ms");
}

main();
