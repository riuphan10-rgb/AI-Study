// function foo(){  //函数声明
//     console.log(this);
    
// }
// foo()

// var bar = function(){// 函数表达式

// }

// var fn = () => {//箭头函数:没有this
//     console.log(this.a)//此时this相当于在外层（全局），指向window
// }
// var obj = {
//     a:1,
//     fn:fn
// }
// obj.fn()//undefined


function foo(){
    var fn = ()=> {
        this.a = 2
    }
    fn()
}
var obj = {
    a: 1,
    bar: foo
}
obj.bar()
console.log(obj);//2
