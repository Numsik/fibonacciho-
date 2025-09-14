function fib (n){
    if (n < 0) return [];
    if (n === 1) return [0];

    let result = [0, 1];

    for (i =2; i < n; i++){
        let next = result[i - 1] + result[i - 2];
        result.push(next);
    }
    return result;
}



function fibsRec(n){
    if (n === 1) return [1];
    if (n === 2) return [0, 1];

    let prev = fibsRec(n - 1)
    let next = prev[prev.length - 1] + prev[prev.length - 2];
    prev.push(next)
    return prev;
}


function mergeSort(array){

    if (array.length <= 1) return array;

    let middle = Math.floor(array.length / 2);

    let left = array.slice(0, middle)
    let right = array.slice(middle);

    left = mergeSort(left);
    right = mergeSort(right);


    let result = [];
    while (left.length && right.length){
        if (left[0] <= right[0]){
            result.push(left.shift())
        }else{
            result.push(right.shift())
        }
    }
    return result.concat(left, right)

}
console.log(mergeSort([5, 3, 8, 1])); // [1, 3, 5, 8]
console.log(mergeSort([10, 2, 7, 4, 6])); // [2, 4, 6, 7, 10]