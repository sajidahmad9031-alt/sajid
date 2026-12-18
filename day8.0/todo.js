const commands = new Map([
 ["add", add],
 ["list", list],
 ["done", done],
 ["delete", remove],
 ["clear", clear],
]);
const [command, ...args] = process.argv.slice(2);
const run = commands.get(command);
if (command === undefined) {
 console.log(HELP);
} else if (!run) {
 console.error(`Unknown command: ${command}\n\n${HELP}`);
 process.exitCode = 1;
} else {
 try {
 await run(args);
 } catch (err) {
 console.error(err.message); // a clear message, not a crash with a long stack trace
 process.exitCode = 1;
 }
}