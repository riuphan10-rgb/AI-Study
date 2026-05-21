

function add(){
let count = 0

return function(){
count++
return count
}
}
var bar = add()
console.log(bar()) //1
console.log(bar()) //2
console.log(bar()) //3

// console.log(add()()) //1
// console.log(add()()) //2
// console.log(add()()) //3
