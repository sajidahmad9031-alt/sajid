

// ===================================
// TASK 3: STRING CHALLENGES
// ===================================

// 1. Capitalize every word
export function capitalizeWords(text) {
  return text
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .map(word => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

// 2. Count vowels
export function countVowels(text) {
  return [...text.toLowerCase()]
    .filter(ch => "aeiou".includes(ch))
    .length;
}

// 3. Check palindrome
export function isPalindrome(text) {
  const word = text.toLowerCase();
  const reversed = [...word].reverse().join("");
  return word === reversed;
}

// ===================================
// TASK 4: ARRAY CHALLENGES
// ===================================


// TASK 4: ARRAY CHALLENGES

// 1. Remove duplicates and sort numbers
export function uniqueSorted(numbers) {
  return [...new Set(numbers)].sort((a, b) => a - b);
}

// 2. Add values of a particular key
export function sumBy(items, key) {
  return items.reduce((sum, item) => {
    return sum + item[key];
  }, 0);
}

// 3. Get top N names without changing original array
export function topN(items, key, n) {
  return items
    .toSorted((a, b) => b[key] - a[key])
    .slice(0, n)
    .map(item => item.name);
}


// ===================================
// TASK 5: OBJECT CHALLENGES
// ===================================


// ===================================
// TASK 5: OBJECT CHALLENGES
// ===================================

// 1. Group words by their length
export function groupByLength(words) {
  return Object.groupBy(words, (word) => word.length);
}

// 2. Swap object keys and values
export function invert(obj) {
  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => [value, key])
  );
}

// 3. Pick only selected keys
export function pick(obj, keys) {
  return Object.fromEntries(
    keys.map((key) => [key, obj[key]])
  );
}

// ===================================
// TASK 6: CLASS AND ERROR CHALLENGES
// ===================================

// TASK 6: CLASS AND ERROR CHALLENGES

export class Stack {
  constructor() {
    this.items = [];
  }

  // Add item on top
  push(item) {
    this.items.push(item);
  }

  // Remove and return top item
  pop() {
    if (this.isEmpty()) {
      throw new Error("Stack is empty");
    }
    return this.items.pop();
  }

  // Return top item without removing it
  peek() {
    return this.items.at(-1);
  }

  // Return number of items
  size() {
    return this.items.length;
  }

  // Check if stack is empty
  isEmpty() {
    return this.items.length === 0;
  }
}

// Divide two numbers
export function safeDivide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
}

