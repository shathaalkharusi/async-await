// Task 6: tryToBuy (Medium)
// Rewrite a then / catch chain from S17 with async / await.
//
// - buyProduct(product) returns a promise. It is fulfilled with "Bought " and the name, or rejected when the product is not in stock.
// - Write an async function tryToBuy(product). Use try / catch. Log the message or "Error: " and the error message.
// - Buy the keyboard and then the mouse, one after another.
//
// Expected result:
// Bought Keyboard
// Error: Mouse is out of stock

function buyProduct(product) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (product.inStock) {
        resolve("Bought " + product.name);
      } else {
        reject(new Error(product.name + " is out of stock"));
      }
    }, 100);
  });
}

const keyboard = { name: "Keyboard", inStock: true };
const mouse = { name: "Mouse", inStock: false };

// your code
async function tryToBuy(product){
  try{
    const message = await buyProduct(product);
    console.log(message);
  } catch(error){
    console.log("Error: " + error.message);
  }
}
async function main(){
  await tryToBuy(keyboard);
  await tryToBuy(mouse);
}
main();
