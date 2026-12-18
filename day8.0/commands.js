function hello(args) {
 console.log("Hello", args.join(" "));
}
function bye() {
 console.log("Bye!");
}
const commands = new Map([
 ["hello", hello],
 ["bye", bye],
]);
const [name, ...args] = process.argv.slice(2);
const run = commands.get(name);
if (run) run(args);
else console.log(`Unknown command: ${name}. Try: ${[...commands.keys()].join(", ")}`);