console.log(`Live Coding Start..`)

function filterArrayNumber(arr, search) {
    for (let i = 0; i<=arr.length; i++) {
        //console.log(arr[i])
        if (arr[i] === search) {
            console.log(arr[i])
        } 
    }
}

filterArrayNumber([1,2,3], 1)