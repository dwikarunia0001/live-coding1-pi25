console.log(`Live Coding Start..`)

function searchNumber(arr, search) {
    for (let i = 0; i<=arr.length; i++) {
        let numValidation = arr[i] === search
        console.log(numValidation)
        // if (numValidation) {
        //     console.log(search)
        // } else if(!numValidation) {
        //     console.log("inputan harus number")
        // }   
    }
}

searchNumber([1,2,3], 3)