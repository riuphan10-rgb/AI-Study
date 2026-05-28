function Promise(fn){
    this.state = 'pending'//准备状态
    this.arr = [foo]//.then()方法的回调函数数组

    const resolve = (res) =>{
        this.state = 'resolve'//变为成功状态，此时才能触发.then()
        
    }
    const reject = (err) =>{
        this.state = 'reject'
    }
    fn(resolve,reject)
}//官方promise原型写好了resolve reject