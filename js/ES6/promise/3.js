function xq(){
    //promise 内部拥有一个状态state = pending
    return new Promise((resolve,reject) =>{
        setTimeout(() => {
        console.log('xqchenggon');
        resolve('成功')//成功
    },2000)//定时器放入promise里,返回一个promise对象
    })
    // setTimeout(() => {
    //     console.log('xqcg');
        
    // },2000)//耗时更长
}

function marry(){
    return new Promise((resolve,reject) =>{
        setTimeout(() => {
        console.log('jiehun');
        resolve('成功')
    }, 1000);//耗时更短
    })
}

function baby(){
    console.log('生子');
}

// xq()
// .then((res) =>{
//     console.log(res);
//     marry().then(() =>{
//         baby()
//     })
// })
// .catch((err) =>{//状态为reject时触发
//     console.log('xq失败',err);
// })
//1. new Promise() 创建一个promise对象,状态为pending
//2. then(foo) then会将foo存在promise对象的arr数组中
//3. 时间到达，resolve被触发，状态变为resolve，将当初then存起来的foo函数也触发


// xq()
// marry()



xq()
.then(() =>{
    return marry()//返回一个promise对象,如果不返回，then()方法会直接执行下一个then()方法的回调函数，而不是等待当前promise对象的状态变为resolve
    })
.then(() =>{
    baby()
})
