// const raqamlar = [1, 2, 3, 4, 5, 6, 7];
// raqamlar.forEach((number, i, array) => {
//     console.log(array);
    
// });

// const barcelonaPlayers = [
//   {
//     name: "Marc-André ter Stegen",
//     age: 32,
//     position: "Goalkeeper"
//   },
//   {
//     name: "Jules Koundé",
//     age: 26,
//     position: "Defender"
//   },
//   {
//     name: "Ronald Araújo",
//     age: 26,
//     position: "Defender"
//   },
//   {
//     name: "Alejandro Balde",
//     age: 21,
//     position: "Defender"
//   },
//   {
//     name: "Frenkie de Jong",
//     age: 28,
//     position: "Midfielder"
//   },
//   {
//     name: "Pedri",
//     age: 22,
//     position: "Midfielder"
//   },
//   {
//     name: "Gavi",
//     age: 21,
//     position: "Midfielder"
//   },
//   {
//     name: "Fermín López",
//     age: 22,
//     position: "Midfielder"
//   },
//   {
//     name: "Robert Lewandowski",
//     age: 37,
//     position: "Forward"
//   },
//   {
//     name: "Raphinha",
//     age: 28,
//     position: "Forward"
//   },
//   {
//     name: "Lamine Yamal",
//     age: 18,
//     position: "Forward"
//   }
// ];


// let Age = 0;
// barcelonaPlayers.forEach((player) => {
//     Age += player.age;
// });
// console.log(Math.floor(Age / barcelonaPlayers.length));


// const forwards = [];
// barcelonaPlayers.forEach((player) => {
//     if (player.position === "Forward") {
//         forwards.push(player);
//     }
// });
// console.log(forwards);

// const oldPlayers = [];
// barcelonaPlayers.forEach((player) => {
//     if (player.age > 25){
//         oldPlayers.push(player);
//     }
// });
// console.log(oldPlayers);


// const uzbekPeople = [
//   {
//     name: "Shohjahon",
//     age: 20,
//     gender: "male"
//   },
//   {
//     name: "Mushtariy",
//     age: 19,
//     gender: "female"
//   },
//   {
//     name: "Jasurbek",
//     age: 25,
//     gender: "male"
//   },
//   {
//     name: "Malika",
//     age: 23,
//     gender: "female"
//   },
//   {
//     name: "Otabek",
//     age: 30,
//     gender: "male"
//   },
//   {
//     name: "Nigora",
//     age: 27,
//     gender: "female"
//   },
//   {
//     name: "Bekzod",
//     age: 21,
//     gender: "male"
//   },
//   {
//     name: "Dilnoza",
//     age: 24,
//     gender: "female"
//   }
// ];

// const maleUzbekPeople = uzbekPeople.filter(person => person.gender === "male");
// const femaleUzbekPeople = uzbekPeople.filter(person=>{person.gender ==="female"});
// console.log(maleUzbekPeople);
// console.log(maleUzbekPeople);

// const males = [];
// const females = [];
// uzbekPeople.forEach((person)=>{
//     if(person.gender === "male" ){
//         males.push(person);
//     } else if (person.gender === "female") {
//         females.push(person);
//     }
// })
// console.log(males);
// console.log(females);


// const newUzbekPeople = [];
// uzbekPeople.forEach((person) => {
//     if (person.gender === "male") {
//         newUzbekPeople.push({ ...person, name: person.name + "jon" });
//     } else if (person.gender === "female") {
//         newUzbekPeople.push({ ...person, name: person.name +"xon" });
//     }
// });
// console.log(newUzbekPeople);



//  1. Arrayga element qo'shish (push)
 function addFruit(arr, fruit) {
    arr.push(fruit);
    return arr;
}
const fruits = ["apple", "banana"];
 console.log(addFruit(fruits, "orange"));
 

//  2. Oxirgi elementni o'chirish (pop)
  function removeLast(arr) {
    arr.pop();
    return arr;
  }
  const numbers = [1, 2, 3, 4];
  console.log(removeLast(numbers));
  

//  3. Birinchi elementni o'chirish (shift)
  function removeFirst(arr) {
    arr.shift();
    return arr;  
  }
  const letters = ["a", "b", "c"];
  console.log(removeFirst(letters));


//  4. Boshiga element qo'shish (unshift)
function addFirst(arr, element) {
  arr.unshift(element);
  return arr;
}
const nums = [2, 3, 4];
console.log(addFirst(nums, 1));


//  5. Arrayni teskari qilish (reverse)
 function reverseArray(arr) {
    arr.reverse();
    return arr;
 }
 const arr = [1, 2, 3, 4];
 console.log(reverseArray(arr));
 

//  6. Array elementlarini stringga aylantirish (join)
function joinWords(arr) {
    return arr.join(" ");
}
const words = ["hello", "world"];
console.log(joinWords(words));


//  7. Array elementlarini yig'ish (forEach)
function sumArray(arr) {
    let sum = 0;
    arr.forEach((num) => {
        sum += num;
    });
    return sum;
}
const nums1 = [1, 2, 3];
console.log(sumArray(nums1));


//  8. String uzunligini aniqlash
function getLength(str) {
    return str.length;
}
const name = "Asadbek";
console.log(getLength("Asadbek"));


//  9. Kichik harflarni katta harflarga aylantirish
function toUpper(str) {
    return str.toUpperCase();
}
const city = "tashkent";
console.log(toUpper(city));


//  10. Katta harflarni kichik harflarga aylantirish
function toLower(str) {
    return str.toLowerCase();
}
const viloyat = "FARG'ONA";
console.log(toLower(viloyat));


//  11. Object kalitlarini olish
function getKeys(obj) {
    return Object.keys(obj);
}
const person = {name: "Ali", age: 25};
console.log(getKeys(person));


//  12. Object qiymatlarini olish
function getValues(obj) {
    return Object.values(obj);
}
const user = {name: "Ali", age: 25};
console.log(getValues(user));


//  13. Stringda substring mavjudligini tekshirish
function includesText(str, sub) {
  return str.includes(sub);
}
console.log(includesText("JavaScript is fun", "Script"));


//  14. Arrayga object qo'shish
 function addPerson(arr, person) {
    arr.push(person);
    return arr;
 }
  const people = [{name: "Ali"}, {name: "Vali"}];
  console.log(addPerson(people, {name: "Hasan"}));


//  15. Array elementlarini katta harflarga aylantirib konsolga chiqarish
 function printUpper(arr) {
    arr.forEach((fruit) => {
        console.log(fruit.toUpperCase());
    });
 }
  const fruits1 = ["apple", "banana"];
  printUpper(fruits1);


// 16. Oxirgi elementni o'chirib stringga aylantirish
function popAndJoin(arr) {
  arr.pop();
  return arr.join(",");
}
console.log(popAndJoin(["a", "b", "c"]));


//  17. Birinchi elementni o'chirib oxiriga element qo'shish
function shiftAndPush(arr, element) {
   arr.shift();
   arr.push(element);
   return arr;
}
console.log(shiftAndPush([1, 2, 3], 4));


//  18. Arrayni teskari qilib stringga aylantirish
function reverseJoin(arr) {
   return arr.reverse().join(",");
}
console.log(reverseJoin(["x", "y", "z"]));


//  19. Array of objects dan property chiqarish
function printNames(arr) {
  arr.forEach(student => console.log(student.name));
}
printNames([{name: "Ali"}, {name: "Vali"}]);


//  20. Array ichida element mavjudligini tekshirish
function hasFruit(arr, element) {
  return arr.includes(element);
}
console.log(hasFruit(["apple", "banana", "orange"], "banana")); 