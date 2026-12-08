// Task 10: lock (Hard)
// Write a lock that closes after three wrong codes.
//
// - makeLock(code) returns a function tryCode(attempt).
// - tryCode returns "Open" for the right code and "Wrong" for a wrong code.
// - After three wrong codes it always returns "Locked", also for the right code.
// - Create a lock with "1234". Try "1111", "1234", "2222", "3333", "1234" and log every result.
//
// Expected result:
// Wrong
// Open
// Wrong
// Wrong
// Locked

// your code
function makeLock(code) {
    let wrongAttempts = 0;

    return function tryCode(attempt) {
        if (wrongAttempts >= 3) {
            return "Locked";
        }

        if (attempt === code) {
            return "Open";
        }

        wrongAttempts++;
        return "Wrong";
    };
}

const unlock = makeLock("1234");

console.log(unlock("1111")); 
console.log(unlock("1234")); 
console.log(unlock("2222")); 
console.log(unlock("3333")); 
console.log(unlock("1234")); 
 

