//栈 阉割版数组
const stack =[]
stack.push(1)
stack.push(2)
stack.push(3)

let index = stack
while(stack.length > 0){
    const val = stack.pop()
    console.log(val)
}