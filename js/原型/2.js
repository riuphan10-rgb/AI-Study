Car.prototype.name = 'su7'
Car.prototype.lang = 4800
Car.prototype.height = 1400

function Car(color){
    // this.name = 'su7'
    // this.lang = 4800
    // this.height = 1400    //重复代码，无需多次执行直接写原型中
    this.color = color
}

const car = new Car('blue')// 构造函数new后：  var this = {}   然后返回this对象，因此car是对象
console.log(car);
