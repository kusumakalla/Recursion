function fibs(num){
    let arr = [];
    for(let i=0;i<num;i++){
        if(i==0 || i==1)
            arr[i] = i;
        else
            arr[i] = arr[i-1]+ arr[i-2];
    }
    return arr;
}

function fibRec(num){
    console.log("This was printed recursively");
    if(num <=0){
        return([]);
    }else if(num === 1)
        return([0])
    else if(num ===2)
        return ([0,1]);
    a = fibRec(num -1)
    a.push(a[num-2] + a[num -3])
    return a;     
          
}

// fibRec(8)
//  a = fibRec(7) .push()
//     a = fibRec(6). push
//         a= fibRec(5).push()
//             a = fibRec(4).push
//                 a= fibRec(3).push
//                     a = [0,1]
                    

let a= fibs(1);
let b = fibRec(8);
console.log(a,b);