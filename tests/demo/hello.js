exports.hello = function f1() {
    return 'hello'
}
exports.helloworld = function f2() {
    return 'hello world'
}

function hello() {
    console.log("Sanaur");

}

hello()
console.log(this.helloworld())

function sumOfTwoNumber(num1, num2) {
    console.log(`Sum of two number = ${num1 + num2}`)
}
sumOfTwoNumber(2, 2);
sumOfTwoNumber(20, 40);