// Task 2: safePrice (Easy)
// Return a default value when the request fails.
//
// - loadPrice(id) returns a promise. It is rejected for an unknown id.
// - Write an async function getPriceOrZero(id). Return the price. If loadPrice fails, return 0. Use try / catch.
// - In an async function main log getPriceOrZero(1) and then getPriceOrZero(99).
//
// Expected result:
// 12
// 0

const prices = { 1: 12, 2: 5 };

function loadPrice(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (prices[id] === undefined) {
        reject(new Error("Unknown product"));
      } else {
        resolve(prices[id]);
      }
    }, 100);
  });
}

// your code
async function getPriceOrZero(id) {
  try{
    const price = await loadPrice(id);
    return price;
  }catch(error){
    return 0;
  }
  
}

async function main() {
  console.log(await getPriceOrZero(1));
  console.log(await getPriceOrZero(99));
}

main();
