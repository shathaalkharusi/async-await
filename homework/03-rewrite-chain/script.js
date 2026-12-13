// Task 3: rewriteChain (Medium)
// Rewrite a chain of then calls with async / await.
//
// - The old code is in the comment below. It logs three lines.
// - Write the same logic with async / await, try / catch / finally. The output must stay the same.
// - Call your function.
//
// Expected result:
// User: Aisha
// Orders: 3
// Done

function delay(ms, value) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), ms);
  });
}

// Old code. Rewrite it with async / await:
//
// delay(200, "Aisha")
//   .then((name) => {
//     console.log("User: " + name);
//     return delay(200, 3);
//   })
//   .then((count) => {
//     console.log("Orders: " + count);
//   })
//   .catch((error) => console.log("Error: " + error.message))
//   .finally(() => console.log("Done"));

// your code
