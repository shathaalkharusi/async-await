// Task 8: loopAwait (Hard)
// Process the items of an array one after another.
//
// - Use a for...of loop inside an async function.
// - For every id: await delay(200), then log "Processed " and the id.
// - After the loop log "All done".
// - Do not use forEach: it does not wait.
//
// Expected result:
// Processed 1
// Processed 2
// Processed 3
// All done

function delay(ms, value) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), ms);
  });
}

const ids = [1, 2, 3];

// your code

async function main() {
  for (const id of ids){
    await delay(200);
    console.log("Processed " + id);
  }
  console.log("All done");
}

main();
