console.log(`Live Coding Start..`)

function searchNumber(arr, search) {
    for (let i = 0; i<=arr.length; i++) {
        if (search === arr[i] && typeof search !== arr[i]) {
            console.log(arr[i])
        } else if (typeof search !== arr[i]) {
            console.log("inputan harus number")
        } else {
            console.log("false")
        }
    }
}

searchNumber([1,2,3], 3)

