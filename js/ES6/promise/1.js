let a = 1   //不耗时,同步任务

setTimeout(() => {
    a = 2
},1000) //异步任务，需要耗时1秒

console.log(a);//1
