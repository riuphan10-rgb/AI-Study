// var a=1
// var a=2
// console.log(a)//输出2

// console.log(a)
// let a=1

// let b=1
// let b=2
// console.log(b)

// if (true) {
//     var a=1
// }
// console.log(a)//输出1

// if (true) {
//     let a=1
//     var c=2
// }
// console.log(a)//报错
// console.log(c)//输出2

var a= 100
if (true) {
    console.log(a)//暂时性死区，从块开始到变量声明之间的区域，在此区域内访问变量会报错：
    let a=10
}

const c=1//常量，不能重新赋值
