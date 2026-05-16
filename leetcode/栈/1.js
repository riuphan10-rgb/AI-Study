//const arr = [1,2,3,'a','b']

//

// const a = {//const 常量
//     age:18
// }
// a.age = 19//只是引用地址无法更改，可以改里面的内容

// a = {}//报错


let nums1 = [1,2,3,0,0,0],m=3,nums2=[2,5,6],n=3
var merge = function(nums1, m, nums2, n) {
    //两个指针分别指向两个数组的末尾的有效值
    //取更大的值，从数组1的末尾往前填补
    let i = m - 1
    let j = n - 1
    let k = m + n - 1

    while(i >= 0 && j >= 0){
    if(nums1[i]>=nums2[j]){//大值在数组1
        nums1[k]=nums1[i]
        i--
        k--
    }
    else{//大值数组2
        nums1[k]=nums2[j]
        j--
        k--
    }
    //万一数组2还有剩余值
    
    }
    while (j >= 0){
        nums1[k]=num2[j]
        k--
        j--
    }
}