function foo(){
    console.log(this);
}
var obj = {
    a:1,
    foo:foo   //引用函数
}

obj.foo() //非独立调用，this 指向 obj 对象    //隐式绑定


function foo(){
    console.log(this);
}
var obj = {
    a:1,
    foo:foo()   //引用函数
}
var oo = {
    a:2,
    foo:obj
}

obj.foo.foo() //非独立调用，this 指向 obj 对象