const accountId = 123473// const is not allowed to be changed
let accountEmail = "deepak@gmail.com"// let can be changed

var accountName = "Deepak"// var can be changed

// don't use var, use let or const instead because var has function scope and can lead to unexpected behavior in larger codebases. Use const for variables that should not be reassigned, and let for variables that may need to be updated.

console.log(accountId)
console.log(accountEmail)
console.log(accountName)
accountEmail = "newemail@gmail.com"

console.table([accountId, accountEmail, accountName])
