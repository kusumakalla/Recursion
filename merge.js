
function merge(arr1, arr2){
    let arr3 = [];
    let i=j=k=0;
    while(i<arr1.length && j<arr2.length){
        if(arr1[i]<arr2[j]){
            arr3[k] = arr1[i]
            k++;
            i++;
        }
        else{
            arr3[k] = arr2[j]
            k++;
            j++;
        }
    }
    if(i<arr1.length){
        while(i<arr1.length){
            arr3[k]=arr1[i];
            k++;
            i++;
        }
    }
    else if(j<arr2.length){
        while(j<arr2.length){
            arr3[k]=arr2[j];
            k++;
            j++;
        }
    }
    return arr3;
}


function mergeSort(arr){
    if(arr.length <= 1)
        return arr
    let mid = Math.floor((arr.length)/2); 
    console.log(mid);
    let div1 = arr.slice(0,mid);
    let div2 = arr.slice(mid,arr.length);
    let nA = merge(mergeSort(div1),mergeSort(div2));
    return nA;
}

let a = [105, 79, 100, 110];
console.log(mergeSort(a));

// 4
// div 1= 3,2,1,13
// div2 = 8,5,0,1
// nA = merge(1               2)
//         3 2   1,13      8,5 0,1
//         3  2  1   13    8  5   0  1 
