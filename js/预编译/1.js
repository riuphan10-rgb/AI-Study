//console.log(a)
//var a = 1
//此时变量a声明提升到当前作用域顶部
//var a
//console.log(a)
//a=1

//声明提升：变量提升到当前作用域顶部

var a = 1
function fn() {
  console.log(a);
  var a = 2
  function a() {}
}
fn()