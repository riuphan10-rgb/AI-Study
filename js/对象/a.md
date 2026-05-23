## 对象属性操作

### 属性访问方式

```javascript
const obj = {
    name: 'aa'
}
let hello = 'world'
obj[hello] = 123      // 使用变量作为属性名
delete obj[hello]     // 删除属性
console.log(obj)      // { name: 'aa' }
```

**要点：**
- 使用点语法 `obj.name` 访问已知属性名
- 使用方括号 `obj[variable]` 动态访问属性
- `delete` 操作符用于删除对象属性

---

## 构造函数详解

### 什么是构造函数

构造函数是专门用来创建对象的特殊函数。它的作用就像一个**对象工厂**，可以批量生产具有相同结构的对象。

构造函数的命名约定：**首字母大写**，这是约定俗成的规范，方便区分普通函数。

### 基本构造函数

```javascript
// 定义一个构造函数
function Person() {
    // 当使用 new 调用时，JavaScript 会自动创建一个空对象 this
    // 我们可以在函数体内给 this 添加属性
    this.name = '小明'
    this.age = 18
}

// 两种调用方式：

// 1. 普通调用（当作普通函数）
Person()              // 没有返回值，this 指向全局对象（不推荐）

// 2. new 调用（当作构造函数）
const person1 = new Person() // 返回一个新对象
console.log(person1)  // { name: '小明', age: 18 }
```

**初学者理解要点：**
- 构造函数本身就是一个普通函数
- 关键在于调用方式：是否使用 `new` 关键字
- 使用 `new` 调用时，函数内部会自动创建一个空对象 `this`

### 带参数的构造函数

为了让每个对象有不同的属性值，我们可以给构造函数添加参数：

```javascript
// 带参数的构造函数
function Car(color) {
    // 给每个实例对象添加属性
    this.name = 'su7'        // 固定值：所有汽车都叫 su7
    this.height = 1400       // 固定值：高度 1400mm
    this.length = 4800       // 固定值：长度 4800mm
    this.weight = 1500       // 固定值：重量 1500kg
    this.color = color       // 动态值：通过参数传入
}

// 创建第一个实例
const zCar = new Car('pink')
console.log(zCar.color)  // 'pink'

// 创建第二个实例
const qCar = new Car('blue')
console.log(qCar.color)  // 'blue'

// 修改实例属性
qCar.name = '劳斯莱斯'   // 只修改 qCar 的 name
console.log(zCar.name)   // 'su7'（不受影响）
console.log(qCar.name)   // '劳斯莱斯'
```

**实例之间相互独立**：

```javascript
const car1 = new Car('red')
const car2 = new Car('black')

// 修改 car1 的属性
car1.price = 250000

console.log(car1.price)  // 250000
console.log(car2.price)  // undefined（car2 没有这个属性）
```

### 为什么需要构造函数

假设我们需要创建100个汽车对象：

**没有构造函数的写法（麻烦）：**
```javascript
const car1 = { name: 'su7', color: 'red' }
const car2 = { name: 'su7', color: 'blue' }
const car3 = { name: 'su7', color: 'white' }
// ... 重复100次
```

**使用构造函数（简洁）：**
```javascript
const cars = []
const colors = ['red', 'blue', 'white', ...]

for (let i = 0; i < 100; i++) {
    cars.push(new Car(colors[i % colors.length]))
}
```

**关键点总结：**
1. 每个 `new` 调用都会创建一个**全新的对象**
2. 实例之间**相互独立**，修改一个不影响其他
3. 构造函数可以**批量创建**结构相同的对象
4. 通过**参数**可以让每个实例有不同的属性值

---

## 包装类深入理解

### 什么是包装类

JavaScript 中有**原始类型**（string、number、boolean 等）和**引用类型**（object）。

原始类型本身**不能**添加属性和方法：

```javascript
// 错误示范：原始类型不能添加属性
var str = 'hello'
str.name = '小明'      // 看起来好像成功了？
console.log(str.name)  // undefined（实际上并没有添加成功）
```

但是你可能会疑惑：为什么 `'hello'.length` 可以正常访问？这就涉及到**包装类**的概念。

### 原始类型的包装机制

当我们对原始类型调用属性或方法时，V8 引擎会自动进行以下操作：

```javascript
var str = 'abc'
console.log(str.length)  // 3
```

**V8 内部发生了什么：**

```
步骤1: var str = 'abc'           // 创建原始值
步骤2: str.length                // 访问属性
步骤3: V8 自动执行 new String('abc')  // 包装成对象
步骤4: 从 String.prototype 找到 length 属性
步骤5: 返回结果 3
步骤6: 立即销毁这个临时对象（拆箱）
```

### 包装类示例详解

```javascript
var num = 123           // 原始值
num.len = 3             // V8 做了什么？
                        // 1. 自动包装：new Number(123)
                        // 2. 给包装对象添加 len = 3
                        // 3. 立即销毁包装对象（拆箱）
console.log(num)        // 123（原始值，没有 len 属性）
console.log(num.len)    // undefined（包装对象已被销毁）

var str = 'abc'
str.length = 4          // 尝试修改 length
console.log(str.length) // 3（length 是原型属性，无法修改）
```

**初学者理解要点：**
- 原始类型**不能**拥有属性和方法
- 访问属性时，V8 会**临时包装**成对象
- 操作完成后，临时对象**立即销毁**
- `length`、`charAt()` 等都是原型上的属性和方法

### 为什么需要包装类

```javascript
// 如果没有包装类，我们就无法这样写：
'hello'.toUpperCase()   // 'HELLO'
'world'.length          // 5
(123).toFixed(2)        // '123.00'
```

包装类让我们可以方便地使用内置方法，同时保持原始类型的高效性。

---

## 原型链查找机制

### 什么是原型链

每个 JavaScript 对象都有一个内部属性 `[[Prototype]]`（通常通过 `__proto__` 访问），它指向另一个对象。当访问一个对象的属性时：

1. 先在**对象自身**查找
2. 找不到则到 `__proto__` 指向的对象查找
3. 还找不到就继续往上找
4. 直到找到或到达原型链末端（`null`）

这个查找链条就叫**原型链**。

### 原型链示例

```javascript
const obj = {}
obj.toString()          // 能调用，但 obj 自身没有 toString

// 为什么能调用？
console.log(obj.__proto__ === Object.prototype)  // true
console.log(Object.prototype.hasOwnProperty('toString'))  // true
```

**查找过程图解：**

```
obj (空对象)
    ↓ 访问 toString
    ↓ 自身没有 toString
    ↓ 查找 obj.__proto__
Object.prototype
    ↓ 找到 toString 方法
    ↓ 调用成功
```

### 原型链完整链条

```javascript
const arr = [1, 2, 3]

console.log(arr.__proto__ === Array.prototype)        // true
console.log(Array.prototype.__proto__ === Object.prototype)  // true
console.log(Object.prototype.__proto__)                // null
```

```
arr
    ↓ __proto__
Array.prototype (有 push、pop 等方法)
    ↓ __proto__
Object.prototype (有 toString、hasOwnProperty 等方法)
    ↓ __proto__
null (原型链终点)
```

---

## 原型链实战

### 修改内置对象原型

我们可以给内置对象的原型添加新方法：

```javascript
// 给 String 原型添加一个自定义属性
String.prototype.len = 5

const str = 'hello'
console.log(str.len)              // 5（通过原型链访问）
console.log(str.__proto__.len)    // 5
console.log(String.prototype.len) // 5

// 所有字符串都能访问
const str2 = 'world'
console.log(str2.len)             // 5
```

**原理图解：**

```
str (原始值 'hello')
    ↓ 访问 str.len
    ↓ 自身没有 len 属性
    ↓ 查找 __proto__
str.__proto__ (String.prototype)
    ↓ 找到 len = 5
    ↓ 返回结果
输出: 5
```

### 实际应用示例

```javascript
// 给数组添加一个求和方法
Array.prototype.sum = function() {
    return this.reduce((a, b) => a + b, 0)
}

const nums = [1, 2, 3, 4, 5]
console.log(nums.sum())  // 15

const nums2 = [10, 20, 30]
console.log(nums2.sum()) // 60
```

**注意事项：**
- 修改内置原型会影响**所有实例**（包括后续创建的）
- 不推荐在生产环境中修改内置原型
- 可能与第三方库冲突，导致难以排查的 bug
- 如果要扩展，建议使用 **ES6 的 class 继承**

---


### 初学者常见错误

```javascript
function Person(name) {
    this.name = name
}

// 错误：忘记写 new
const p1 = Person('小明')  // this 指向 window
console.log(p1)            // undefined
console.log(window.name)   // '小明'（污染全局）

// 正确：使用 new
const p2 = new Person('小红')
console.log(p2)            // { name: '小红' }
```

---

## new 操作符完整流程

### new 做了什么

当执行 `new Constructor()` 时，JavaScript 内部会自动完成以下步骤：

```javascript
function Car(color) {
    this.name = 'su7'
    this.color = color
}

const myCar = new Car('pink')
```

**内部执行流程：**

```javascript
// 步骤1：创建一个空对象
var this = {}

// 步骤2：绑定原型（让新对象继承构造函数的原型）
this.__proto__ = Car.prototype

// 步骤3：执行构造函数代码（this 指向新对象）
this.name = 'su7'
this.color = 'pink'

// 步骤4：返回这个新对象
return this
```

### 手动模拟 new

```javascript
function myNew(Constructor, ...args) {
    // 步骤1：创建空对象，并绑定原型
    const obj = Object.create(Constructor.prototype)
    
    // 步骤2：执行构造函数，绑定 this
    const result = Constructor.apply(obj, args)
    
    // 步骤3：返回结果
    // 如果构造函数返回了对象，就用那个对象
    // 否则返回新创建的对象
    return result instanceof Object ? result : obj
}

// 测试
function Car(color) {
    this.name = 'su7'
    this.color = color
}

const myCar = myNew(Car, 'pink')
console.log(myCar)  // { name: 'su7', color: 'pink' }
```

### 特殊情况：构造函数返回对象

```javascript
function Person(name) {
    this.name = name
    return { age: 18 }  // 显式返回一个对象
}

const p = new Person('小明')
console.log(p)          // { age: 18 }（返回的是显式的对象）
console.log(p.name)     // undefined
```

**规则：**
- 如果构造函数**显式返回对象**，new 表达式的结果就是那个对象
- 如果返回**原始值**或**不返回**，则返回新创建的对象

---

## 总结

JavaScript 的对象系统基于**原型链**机制，理解以下核心概念至关重要：

| 概念 | 说明 | 初学者重点 |
|------|------|-----------|
| **对象创建** | 字面量、`new Object()`、构造函数 | 推荐使用构造函数批量创建 |
| **new 原理** | 创建对象 → 绑定原型 → 执行函数 → 返回对象 | 记住四步流程 |
| **包装类** | 原始类型临时包装为对象 | 原始类型不能添加属性 |
| **原型链** | 属性查找链：自身 → `__proto__` → ... → `null` | 理解查找顺序 |
| **函数二义性** | 普通调用 vs new 调用 | 构造函数记得加 new |

通过这些机制，JavaScript 实现了灵活的面向对象编程能力。掌握这些概念，是成为 JavaScript 高手的必经之路。
