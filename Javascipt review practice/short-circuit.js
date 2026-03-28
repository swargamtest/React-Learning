const username = "";

// TASK:
// Use || to provide default "Guest"
// Log the result
console.log(username||"guest")


const score = 0;

console.log(score??10)


const items = 0;

console.log(items && "No items");

const isLoggedIn = true;
console.log(isLoggedIn&&"Welcome")

const onSave = null;

onSave?.onSave()

const value = 10;

console.log(value??100)

const config = {
  timeout: null
};

console.log(config.timeout??5000)