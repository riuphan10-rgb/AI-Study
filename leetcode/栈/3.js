let s = '({[]})'

var isValid = function(s) {
    const match = {
        '(':')',
        '[':']',
        '{':'}'
    }

    const stack = []//定义一个“栈”
    for(let i = 0;i<s.length;i++){
        const cur = s[i]
        //判断是左括号，就入栈，否则，出栈一个值进行配对
        if (cur == '('|| cur == '[' || cur == '{'){
            stack.push(cur)//存入栈
        }else{
            //const key = stack.pop()//取出
            if (stack.length == 0 || match[stack.pop()] !== cur){
                return false
            }
            
        }
    }

    return !stack.length //转布尔类型
    // if(stack.length == 0){
    //     return true
    // }else{
    //     return false
    // }
};