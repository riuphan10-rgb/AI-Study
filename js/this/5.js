function foo(x,y){
    console.log(this.a, x + y);
}

var l = {
    a:1,
}

// foo.call(l,1,2) //将this指向l对象，传递参数1,2

// foo.apply(l,[1,2]) //apply 参数必须是数组

// const bar = foo.bind(l,1,2) //bind一定会返回一个新的函数
// bar()

// const bar = foo.bind(l)
// bar(1,2)

const bar = foo.bind(l,1)
bar(2)