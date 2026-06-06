// const arr = [1, 2, 3];

// // forEach - yangi massiv qaytarmaydi
// arr.forEach((x) => {
//   console.log(x * 2);
// });

// // map - yangi massiv qaytaradi
// const result2 = arr.map((x) => x * 2);
// console.log(result2); // [2, 4, 6]

// 1)savol forEach ni qanday joyda ishlatiladi?

// const original = {
//   name: "John",
//   age: 30,
//   address: {
//     city: "Toshkent",
//     zip: 100000,
//   },
//   hobbies: ["kitob o'qish", "shaxmat"],
// };

// // Object.assign bilan shallow copy
// const assignCopy = Object.assign({}, original);
// assignCopy.address.city = "Surxandaryo";
// assignCopy.name = "Kamoliddin";

// console.log(original);
// console.log(assignCopy);

// const original = {
//   name: "John",
//   age: 30,
//   address: { city: "Toshkent", zip: 100000 },
//   hobbies: ["kitob o'qish", "shaxmat"],
// };

// // Deep copy - JSON usuli
// const deepCopy = JSON.parse(JSON.stringify(original));

// deepCopy.address.city = "Samarqand";
// deepCopy.hobbies.push("sayohat");
// deepCopy.age = 10000;

// console.log(original, "original");
// console.log(deepCopy, "deepCopy");

// let obj = {
//   name: "Kamoliddin",
//   age: 26,
//   fin: function () {
//     console.log(this.name);
//   },
// };
// obj.fin();

// let newObj = { name: "Asad" };

// let callFunction = obj.fin.call(newObj);

// console.log(callFunction);
// let newPush = [];

// let arr = [1, 435, 56, 34, "jfhfg", 8586];
// for (const element of arr) {
//   console.log(element, "OF OF OF");
// }

// for (const element in arr) {
//   // newPush.push(element);
//   console.log(element, "IN IN IN");
// }
// console.log(newPush, "newPush newPush newPush");

// function sum(...num) {
//   let x = num.flat(Infinity).reduce((a, b) => a + b, 0);
//   return function sum1(num1) {
//     return function sum2(num2) {
//       let y = num2.flat(Infinity).reduce((a, b) => a + b, 0);
//       return console.log(x + num1 + y);
//     };
//   };
// }
// sum(5, [1, 2, [2, 44]])(2)([1, 3, [7, 3]]);

const getBtn = document.getElementById("get");
const postBtn = document.getElementById("post");
const putBtn = document.getElementById("put");

let BASE_URL = "http://localhost:3000/users";

function getUser() {
  fetch(BASE_URL)
    .then((resp) => resp.json())
    .then((results) => {
      let html = "";
      results.forEach((v) => {
        html += `<div key="${v.id}">${v.name}</div>`;
      });
      document.body.innerHTML += html;
    });
}

function postUser(e) {
  fetch(BASE_URL, {
    method: "POST",
    body: JSON.stringify({
      name: "Jahon wwwwwwwwwwwwwww",
      username: "Nima gaplare",
      email: "Karley_Dach@jasper.info",
      phone: "1-477-935-8478 x6430",
      website: "ola.org",
    }),
  })
    .then((resp) => resp.json())
    .then((results) => console.log(results));
}

function putUser() {
  fetch(`${BASE_URL}/3`, {
    method: "PUT",
    body: JSON.stringify({
      name: "iiiii eeeee",
      username: "Nkkkkkkkkkkkkkkkk",
      email: "Karley_Dach@jasper.info",
      phone: "1-477-935-8478 x6430",
      website: "ola.org",
    }),
  })
    .then((resp) => resp.json())
    .then((results) => console.log(results));
}

getBtn.addEventListener("click", getUser);

postBtn.addEventListener("click", postUser);

putBtn.addEventListener("click", putUser);

// console.log(myVar);
// let myVar = 5;

function add(a, b) {
  return a + b;
}

let divCreate = document.createElement("mark");
divCreate.innerHTML = add(3, 57);
document.body.append(divCreate);
