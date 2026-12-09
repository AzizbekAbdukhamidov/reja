//TASK C

function checkContent(soz1, soz2) {
    if(soz1.length !== soz2.length) {
        return false;
    }

    soz1 = soz1.split("").sort().join("");
    soz2 = soz2.split("").sort().join("");

    return soz1 === soz2;
}
console.log(checkContent("mitgroup", "gmtiprou"));

//TASK B

// const readline = require('readline');
// const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

// function countDigits(son) {
//     let count = 0;
//     const raqamlar = "0123456789";
//     for (let i = 0; i < son.length; i++) {
//         if (raqamlar.includes(son[i])) {
//             count++;
//         }
//     }
//     return count;
// }

// rl.question("Enter a string: ", (input) => {
//     console.log(countDigits(input));
//     rl.close();
// });

// TASK A

// const readline = require('readline');
// const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

// function countLetter(harf, soz) {
//     let count = 0;
//     for (let i = 0; i < soz.length; i++) {
//         if (soz[i] === harf) {
//             count++;
//         }
//     }
//     return count;
// }

// rl.question("Harfni kiriting: ", (harf) => {
//     rl.question("So'zni kiriting: ", (soz) => {
//         console.log(countLetter(harf, soz));
//         rl.close();
//     });
// });

//-------------------------------------------------------------------------------------------


// console.log("Jack Ma maslahatlari:");
// const list = [
//   "yaxshi talaba boling", // 0-20
//   "togri boshliq tanlang va koprok hato qiling", // 20-30
//   "uzingizga ishlashingizni boshlang", // 30-40
//   "siz kuchli bolgan narsalarni qiling", // 40-50
//   "yoshlarga investitsiya qiling", // 50-60
//   "endi dam oling, foydasi yoq endi", // 60
// ];

//CALLBACK FUNCTION

// function maslahatBering(a, callback) {
//     if(typeof a !== 'number') callback("pls insert a number", null);
//     else if(a <= 20) callback(null, list[0]);
//     else if(a > 20 && a <= 30) callback(null, list[1]);
//     else if(a > 30 && a <= 40) callback(null, list[2]);
//     else if(a > 40 && a <= 50) callback(null, list[3]);
//     else if(a > 50 && a <= 60) callback(null, list[4]);
//     else 
//         setTimeout(() => {
//             callback(null, list[5]);
//         }, 5000);
        
// } 

// console.log("passed here 0");
// maslahatBering(65, (err, data) => {
//     if(err) console.log("ERROR: ", err);
//     else{
//         console.log("javob:", data);
//     }
// });
// console.log("passed here 1");

//-------------------------------------------------------------------------------------------

//ASYNC FUNCTION

// async function maslahatBering(a) {
//     if(typeof a !== 'number') throw new Error("pls insert a number");
//     else if(a <= 20) return list[0]; 
//     else if(a > 20 && a <= 30) return list[1];
//     else if(a > 30 && a <= 40) return list[2];
//     else if(a > 40 && a <= 50) return list[3];
//     else if(a > 50 && a <= 60) return list[4];
//     else {
//         // return list[5];
//         return new Promise((resolve, reject) => {  // Promise function
//             setTimeout(() => {
//                 resolve(list[5]);
//             }, 5000);   
//         });

//         // setTimeout(() => {
//         //     return list[5];
//         // }, 5000);
//     }
// }


// call via THEN/CATCH FUNCTION
// console.log("passed here 0");
// maslahatBering(25)
//     .then((data) => {
//         console.log("javob:", data);
//     })
//     .catch((err) => {
//         console.log("ERROR: ", err);
//     });
// console.log("passed here 1");


// call via ASYNC/AWAIT FUNCTION
// async function run() {
//     let javob = await maslahatBering(25);
//     console.log("javob:", javob);
//     javob = await maslahatBering(75);
//     console.log("javob:", javob);
//     javob = await maslahatBering(45);
//     console.log("javob:", javob);
// }
// run();