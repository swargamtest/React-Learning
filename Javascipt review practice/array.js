const nums = [1, 2, 3, 4, 5, 6];

const x=nums.filter(el=>el%2==0).map(el=>el*el)
console.log(x);

const users = [
  { name: "A", age: 17 },
  { name: "B", age: 22 },
  { name: "C", age: 19 }
];

const y = users.filter((el) => el.age < 18).map(el =>el.name)
console.log(y)


const prices = [100, 200, 300];

const z = prices.map(el =>(el*0.18)+el)
console.log(z);

const votes = ["yes", "no", "yes", "yes", "no"];
const g = votes.filter(el =>el ==='yes').reduce((count,el)=>count+1,0);
console.log(g);


const users1 = [{id:1}, {id:2}];

// const byId = users1.reduce((acc, u) => {
//   acc[u.id] = u;
//   return acc;
// }, {});

// console.log(byId)


const people = [
  { id: 1, city: "Delhi" },
  { id: 2, city: "Mumbai" },
  { id: 3, city: "Delhi" }
];

const jesus = people.reduce((state,u)=>
    {
        if(state[u.city]=u.city)
            {
                state[u.city]=u
            }
        return state;
    },{})

    console.log(jesus)

    const grouped = people.reduce((state, u) => {
  if (!state[u.city]) {
    state[u.city] = [];
  }
  state[u.city].push(u);
  return state;
}, {});

console.log(grouped);


const orders = [
  { id: 1, amount: 200 },
  { id: 2, amount: 600 },
  { id: 3, amount: 400 }
];


const sa = orders.filter(el=>el.amount>300).reduce((acc,el)=>acc+el.amount,0)
console.log(sa)