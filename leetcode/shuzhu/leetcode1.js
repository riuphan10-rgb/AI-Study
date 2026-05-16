//时间复杂度
//空间复杂度
let nums=[2,7,11,15]
let target=9

var twoSum = function(arr, targ) {
    let obj={}
    for(let i=0;i<arr.length;i++){
        if(obj[targ-arr[i]] !== undefined){
            return [obj[targ-arr[i]], i]
        }
        obj[arr[i]]=i
    }
}

