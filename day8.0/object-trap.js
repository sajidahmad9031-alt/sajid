const commands = { hello() {}, bye() {} };
console.log(typeof commands["hello"]);
console.log(typeof commands["fly"]);
console.log(typeof commands["toString"]); // a hidden key every object has!