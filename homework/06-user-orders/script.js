// Task 6: userOrders (Medium)
// Use the result of one request in the next request.
//
// - loadUser(id) and loadOrders(userId) return promises. loadOrders needs the id of the user, so it must wait for loadUser.
// - Write an async function main(). Await loadUser(1). Then await loadOrders with the id of that user.
// - Log the name, " has ", the number of orders, " orders: " and the orders joined with join(", "). Call main().
//
// Expected result:
// Aisha has 2 orders: Book, Pen

function loadUser(id) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id: id, name: "Aisha" }), 200);
  });
}

function loadOrders(userId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(["Book", "Pen"]), 200);
  });
}

// your code
async function main(){
  const user = await loadUser(1);

  const orders = await loadOrders(user.id);

  console.log(user.name + " has " + orders.length + " orders: " + orders.join(", "));
    
}
main();