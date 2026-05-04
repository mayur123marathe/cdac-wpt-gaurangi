// 1. Async function to sum elements
const sumArray = async (arr) => {
  return arr.reduce((acc, curr) => acc + curr, 0);
};

// 2. Async function to square elements
const squareArray = async (arr) => {
  return arr.map(num => num * num);
};

// 3. Using squareArray output as sumArray input
const inputArr = [1, 2, 3];

squareArray(inputArr)
  .then(res => {
    console.log("Squared Array:", res);
    return sumArray(res);
  })
  .then(sum => {
    console.log("Sum of squared elements:", sum);
  })
  .catch(err => console.error(err));

// 4. Nested array iteration using Promise.all and map
var arr = [
  [1, 2, 3],
  [3, 4, 5],
  [7, 8, 9]
];

// Map each sub-array to the sum function (using the logic from Q1)
// Note: To get the output [6, 12, 24], we sum the original elements as per your example.
const processNestedArray = async (nestedArr) => {
  const promises = nestedArr.map(subArr => sumArray(subArr));
  return Promise.all(promises);
};

processNestedArray(arr)
  .then(result => {
    arr = result;
    console.log("Processed Nested Array:", arr); // [6, 12, 24]
  })
  .catch(err => console.error(err));
