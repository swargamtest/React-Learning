// //Exercise 1
// const user = {
//   name: "Aman",
//   age: 24,
//   city: "Pune"
// };

// // 1st Object destructing
// const name0 = user.name;
// const city0 = user.city;
// //2nd Object destructing
// const name1 = user["name"];
// const city1 = user["city"];
// //3rd Object destructing
// const {name , city } = user;
// // console.log(name);

//Exercise 2
// const response = {
//   status: 200,
//   data: {
//     user: {
//       id: 42,
//       profile: {
//         name: "Suresh",
//         address: {
//           city: "Bangalore"
//         }
//       }
//     }
//   }
// };

// TASK:
// Extract:
// - id
// const { data :{user:{id}} } = response;
// console.log(id);

// // - name as userName
// const { data :{user:{profile:{name:userName}}} } = response;
// console.log(userName);
// // - city
// const { data :{user:{profile:{address:{city}}}} } = response;
// console.log(city);
// // - country (default = "India")
// const { data :{user:{profile:{address:{country}}}} } = response;
// console.log(country??'india');


// const settings = {
//   theme: "dark"
// };

// const  
// {
// theme,
// defaultSize =14
// } =settings

// console.log(theme,defaultSize)

function logOrder({id,customer:{name},items:[{price}]}) {
  console.log(id,name,price);
  // console.log(order.id, order.customer.name, order.items[0].price);
}

const order = {
  id: "ORD123",
  customer: {
    name: "Ravi"
  },
  items: [
    { name: "Pen", price: 10 },
    { name: "Notebook", price: 50 }
  ]
};

// logOrder(order);

// TASK:
// Rewrite function using destructuring in parameters

const matrix = [
  [1, 2],
  [3, 4],
  [5, 6]
];

const [x,y]=matrix
console.log(x[0],y[1])

const data = [100,, 300, 400];

const [first,second=200,...third]=data;
console.log(first,second,third);