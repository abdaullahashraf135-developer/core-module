var findKthPositive = function(arr, k) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        const missingCount = arr[mid] - (mid + 1);

        if (missingCount < k) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return left + k;
};

function findKthPositiveLinear(arr, k) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] <= k) {
            k++;
        } else {
            break;
        }
    }
    return k;
}

module.exports = {
    findKthPositive,
    findKthPositiveLinear
};