console.log(`Live Coding Start..`)

function searchNumber(arr, search) {
    for (let i = 0; i<=arr.length; i++) {
        if (arr[i] === search) {
            console.log(arr[i])
        // } else if (search == "") {
        //     console.log("inputan harus number")
        } else {
            console.log(false)
        }
    }
}

searchNumber([1,2,3], 1)