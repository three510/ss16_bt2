/*...........Sử dụng Math.min(max) của mảng Array............*/

// let arr1 = [3, 5, 1, 8, -3, 7, 8];
// let arr2 = [7, 12, 6, 9, 20, 56, 89];
// let arr3 = [];
// let arr4 = [0, 0, 0, 0, 0, 0];

// function outputMinNumber(arr){
//     if(arr.length === 0) {
//         return null };
//     return Math.min(...arr);
// }
// console.log(outputMinNumber(arr1));
// console.log(outputMinNumber(arr2));
// console.log(outputMinNumber(arr3));
// console.log(outputMinNumber(arr4));


/*...........Sử dụng phương thức reduce............*/
let arr1 = [3, 5, 1, 8, -3, 7, 8];
let arr2 = [7, 12, 6, 9, 20, 56, 89];
let arr3 = [];
let arr4 = [0, 0, 0, 0, 0, 0];

let result = function outputMinNumber(arr){
    if(arr.length === 0) {
        return null };
        return arr.reduce(function(acc, cur){
            if (acc < cur){
                return acc;
            }else {
                return cur;
            } 
        });
}
console.log(result(arr1));
console.log(result(arr2));
console.log(result(arr3));
console.log(result(arr4));



