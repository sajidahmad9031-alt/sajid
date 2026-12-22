
// TASK 5: Fisher-Yates Shuffle
export function shuffle(list) {
    const result = [...list];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

// TASK 6: CSV Parser
export function parseCsvLine(line) {
    const fields = [];
    let field = "";
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
        const char = line[i];

        if (char === '"' && inQuotes && line[i + 1] === '"') {
            field += '"';
            i++;
        } else if (char === '"') {
            inQuotes = !inQuotes;
        } else if (char === "," && !inQuotes) {
            fields.push(field);
            field = "";
        } else {
            field += char;
        }
    }

    fields.push(field);
    return fields;
}

// TASK 7: Map Limit
export async function mapLimit(items, limit, fn) {
    if (!Number.isInteger(limit) || limit < 1) {
        throw new Error("Limit must be a positive integer");
    }

    const results = new Array(items.length);
    let next = 0;

    async function worker() {
        while (true) {
            const index = next++;

            if (index >= items.length) {
                return;
            }

            results[index] = await fn(items[index], index);
        }
    }

    const workers = Array.from(
        { length: Math.min(limit, items.length) },
        () => worker()
    );

    await Promise.all(workers);

    return results;
}
