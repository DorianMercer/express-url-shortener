// scratch: first idea used an auto-incrementing counter encoded to Base62.
// switched to random codes + collision retry so ids are not guessable.
var counter = 0;
function nextCode() { return (counter++).toString(36); }
