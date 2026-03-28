// // PART 1: Spread Operator

// // Exercise 1 — Array copy (immutability)
// const nums = [1, 2, 3];

// // TASK:
// // Create a new array with same values
// let newarr = [...nums]
// // console.log(newarr);
// // Then add 4 at the end WITHOUT modifying original
// newarr = [...newarr,4]
// // console.log(newarr);


// // Exercise 2 — Merge arrays
// const a = [10, 20];
// const b = [30, 40];

// // console.log([...a,...b])

// // Exercise 3 — Object copy + override
// const user = {
//   name: "Amit",
//   age: 25,
//   city: "Delhi"
// };

// // TASK:
// // Create new object
// // const newuser ={...user}
// // console.log(newuser);
// // Change city to "Mumbai"
// const newuser ={...user,city:"Mumbai"}
// // console.log(newuser);
// // Original object must stay unchanged


const state = {
  user: {
    name: "Ravi",
    address: {
      city: "Pune",
      pin: 411001
    }
  }
};

// let newstate =
// {
//     ...state,
//     user:{...state.user,
//         address:
//         {
//             ...state.user.address,
//             city:'Delhi'
//         }

//     }
// }

// console.log(newstate);

// PART 2: Rest Operator
// Exercise 5 — Rest in array destructuring
const scores = [90, 85, 80, 75];

// TASK:
// Extract first score
// Store remaining scores in another array
// const [first,...rest] =scores;
// console.log(first,rest);


// Exercise 6 — Rest in object destructuring
const config = {
  host: "localhost",
  port: 3000,
  protocol: "http"
};

// // TASK:
// // Extract host
const {host,...rest}=config;
console.log(host,rest)
// // Store remaining properties in another object

// Exercise 7 — Rest parameters in function
function sum(...n) {
  let x = 0
  n.forEach(element => {
    return x+=element
  });
  return x;
  // Return their sum
}

add=sum(1,313,1313,13,14)
console.log(add);