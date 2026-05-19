// function bar(){
//     console.log(myName)
// }
// function foo(){
//     var myName = '11'
//     bar()
// }
// var myName = '22'
// foo()



let count = 1
function main(){
    let count = 2
    function bar(){
        let count = 3
        
        foo()
    }
    bar()
}
function foo(){
            // let count = 4
            console.log(count);//1
        }
main()