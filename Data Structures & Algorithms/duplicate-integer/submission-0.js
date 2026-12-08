// Params: Given an arr (nums) 
// Return: false = no duplicates, true = duplicates

// Example:
    // [1,2,2,3] -> true
    // [1,2,3,4] -> false
    // [1,2,2,3,4,5,5] -> true
class Solution {
    // create a new Set() to add numbers from array
    // loop through each number in array
    // check if they are in create set
    // return true if so
    // if false add number to set and return false then run again
    hasDuplicate(nums) {
        const seen = new Set();
        for (const num of nums){
            if(seen.has(num)){
                return true;
            }
            seen.add(num);
        }
        return false
    }
}
