// Suspicion: Both people are sharing the same array.
// We need separate arrays for each shopping list.

const emptyList = {
    items: []
};

const asha = {
    ...emptyList,
    items: [...emptyList.items]
};

const ravi = {
    ...emptyList,
    items: [...emptyList.items]
};

asha.items.push("rice");
ravi.items.push("milk");

console.log("Asha", asha.items);
console.log("Ravi", ravi.items);