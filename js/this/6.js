function Person(){
    this.name = '张三'
    this.age = 18
}

//new 步骤
//var obj = {}
//obj.__proto__ = Person.prototype
//Person.call(obj)，将Person函数的this指向obj对象
//return obj

const p = new Person()  //将obj引用地址赋值给p，Person指向p
