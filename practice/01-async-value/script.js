// Task 1: asyncValue (Easy)
// Write an async function and see that it returns a promise.
//
// - Write an async function getGreeting() that returns "Hello, Aisha!".
// - Call it and log whether the result is a Promise (use instanceof Promise).
// - Use then to log the value.
//
// Expected result:
// true
// Hello, Aisha!

// your code
async function getGreeting() {
    return "Hello, Aisha!";
}
const greetingPromise = getGreeting();
console.log(greetingPromise instanceof Promise);
greetingPromise.then((value)=> {
    console.log(value);
});
