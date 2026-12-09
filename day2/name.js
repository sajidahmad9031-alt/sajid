function cleanName(name) {
    return name
        .trim()
        .split(/\s+/)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(" ");
}
function initials(name) {
    return name
        .split(" ")
        .map(word => word[0])
        .join("");
}
function username(name) {
    const parts = name.toLowerCase().split(" ");
    return parts.length > 1
        ? `${parts[0]}.${parts[parts.length - 1]}`
        : parts[0];
}

for (const raw of [" sajid, amkit,"]) {
    const name = cleanName(raw);
    console.log(`${name.padEnd(18)} ${initials(name).padEnd(4)} ${username(name)}`);
}

