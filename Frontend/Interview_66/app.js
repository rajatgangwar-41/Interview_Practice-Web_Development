const array1 = [1, 2, 3, 4, 5, 6];

function getMaxProduct(array) {
  return array
    .sort((a, b) => b - a)
    .reduce((acc, val, ind) => {
      if (ind < 2) return acc * val;
      else return acc;
    }, 1);
}

// // Works for only positive numbers
console.log(getMaxProduct(array1));

// Empty the array
const array2 = [1, 2, 3, 4, 5, 6];
array2.fill();
array2.splice(0, array2.length);
console.log("🚀 ~ array2:", array2);

const ob1 = { name: "Rajat", num: 1 };
const ob2 = { name: "Ram", num: 2 };

const ob3 = { ...ob1, ...ob2 };
const ob4 = Object.assign({}, ob1, ob2);
const ob5 = new Object({ ...ob1, ...ob2 });
console.log("🚀 ~ ob3:", ob3);
console.log("🚀 ~ ob4:", ob4);
console.log("🚀 ~ ob5:", ob5);
// // We can not have same keys with different values.

const [first, second] = [1, 2];
const { firstKey, secondKey } = { 1: 1, 2: 2 };
console.log("🚀 ~ secondKey:", secondKey);
console.log("🚀 ~ firstKey:", firstKey);
console.log("🚀 ~ second:", second);
console.log("🚀 ~ first:", first);

var x = 100;

{
  var x = 500; //Var has no block scope i.e only function scope
}

let a = x; //Here, x will be 500 and so it will be assigned to a

{
  let a = 10_000; //let variables have block-scope
}

console.log(a); // So ,its value will be 500

// for
// for..in
// for..of
//while
//do..while
//for..each

// So, these are the looping methods which can be applied to any iterable object i.e. arrays, maps, sets, etc but not object as it is not iterable.

/* <a src="" alt="" width={} height={} />; */
