// const pro = new Promise((resolve,reject)=>
//     {
//         resolve('OK');
//     })

//     const pro2 = new Promise((resolve,reject)=>
//     {
//         reject('Failed');
//     })


    // pro.then((data)=>console.log(data))
    // pro2.then((data)=>console.log(data)).catch((err) =>console.log(err))

    // async function num() {
    //   return 10
    // }

    //  num().then((p)=>console.log(p));


//      function getError() {
//   return Promise.reject("Boom");
// }

// (async()=>
//     {
//         try {
//             const j = await getError()
//         } catch (error) {
//             console.log(error)
//         }

//     })();

function step1() {
  return Promise.resolve(1);
}
function step2(n) {
  return Promise.resolve(n + 1);
}

// step1().then(step2(data)).then((data)=>console.log(data))
//correct verison 
step1().then(step2).then(console.log);

async function jesus() {
    let x = await step1()
    // console.log(x);
    let y = await step2(x)
    console.log(y)
}

jesus()