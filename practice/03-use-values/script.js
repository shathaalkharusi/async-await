// Task 3: useValues (Easy)
// Await two promises and use both values.
//
// - getPrice() and getDiscount() return promises. You do not need to change them.
// - In an async function: await both (one after another).
// - Log "Price to pay: " and the price minus the discount (price - price * discount).
//
// Expected result:
// Price to pay: 90

function getPrice() {
  return new Promise((resolve) => setTimeout(() => resolve(100), 200));
}

function getDiscount() {
  return new Promise((resolve) => setTimeout(() => resolve(0.1), 200));
}

// your code
async function getFinalPrice(){
  const price= await getPrice();
  const discount= await getDiscount()
  return price - price * discount
  
}
getFinalPrice(). then((FinalPrice) => {
  console.log("Price to pay: " + FinalPrice);
});