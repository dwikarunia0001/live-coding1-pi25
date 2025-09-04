console.log(`Live Coding Start..`)

function searchNumber(arr, search) {
    for (let i = 0; i<=arr.length; i++) {
        if (arr[i] == search) {
            console.log(arr[i])
        } else if (arr[i] === search) {
            console.log("inputan harus number")
        } else {
            console.log(false)
        }
    }
}

filterArrayNumber([1,2,3], 0)