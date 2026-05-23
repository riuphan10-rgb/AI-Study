Grand.prototype.house = function(){
console.log('ccc');

}

function Grand(){
  this.card = 1000
}
Father.prototype = new Grand()//{card:1000}
function Father() {
  this.lastName = '张'
}
Child.prototype = new Father() // {name:'张'}
function Child() {
  this.age = 18
}

const p = new Child()//// p.__proto__ = Child.prototype.__proto__ = Object.prototype.__proto__ = null
console.log(p.lastName);//undefined  
