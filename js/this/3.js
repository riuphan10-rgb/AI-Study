var a = 1 // == window: {a:1}
function foo(){
    // console.log(a);    
    console.log(this.a);
}

function bar(){
    var a = 2
    foo()
    console.log(this.a)
}
bar()


