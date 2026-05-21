// const str = 'hello' //字符串字面量  v8眼中：const str = new String('hello')

// str.name = 'aa'  //str.name = 'aa'
//                   //delete str.name v8发现错误移除了name
//                   // 输出str.[[PrinmitiveVelue]]

// console.log(str);



var num = 123   //new Number()
num.len = 3     //
console.log(num);


var str = 'abc' //const strObj = new string('abc') 
str.length = 4 //length根本不在对象中，是继承过来的
console.log(str.length);//3

