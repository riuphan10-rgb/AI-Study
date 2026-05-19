// function a(){
//     console.log(myname);
    
// }
// function b(){
//     var myname = 'bb'
//     a()
// }
// var myname = 'aa'
// b()

// function c(){
//     console.log(1)
// }
// c()




function foo(){
    var myname = 'aa'
    var age = 18
    function bar(){
        console.log(myname);
//如果内层作用域需要访问外层作用域的的变量，外层执行上下文销毁后会留下一个“小包裹”保留内层作用域要访问的变量
        
    }
    return bar
}

var baz = foo()
baz()