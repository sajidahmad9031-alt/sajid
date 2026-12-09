const sentence = "the cat and the hat and the bat";
const counts = {};

for (const word of sentence.split(" ")) {
  counts[word] = (counts[word] || 0) + 1;
}

console.log(counts);

const [word, count] = Object.entries(counts)
  .sort((a, b) => b[1] - a[1])[0];

console.log(`Most common: ${word} (${count} times)`);
