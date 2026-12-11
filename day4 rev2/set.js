const tags = new Set(["node", "js", "node"]);
console.log(tags); // Set(2) { 'node', 'js' } the duplicate is gone
console.log(tags.has("js")); // true
tags.add("git");
console.log(tags.size); // 3
console.log([...tags]); // [ 'node', 'js', 'git' ] back to an arra