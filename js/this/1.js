function identify(context) {
    return context.name.toUpperCase()//将上下文中的name转换为大写
}

function speek(context) {
    var greeting = 'hello, I am ' + identify(context)
    console.log(greeting);
    
}

var me = {
    name: 'tom'
}

speek(me)




function identify() {
    return this.name.toUpperCase()
}

function speek() {
    var greeting = 'hello, I am ' + identify.call(this)
    console.log(greeting);
    
}

var me = {
    name: 'tom'
}

speek.call(me)