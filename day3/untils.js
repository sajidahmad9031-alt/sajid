
export function underPrice(list, max) {
    return list
        .filter(p => p.price < max)
        .map(p => p.name);
}

export function topRated(list, n) {
    return list
        .toSorted((a, b) => b.rating - a.rating)
        .slice(0, n)
        .map(p => `${p.name} (${p.rating})`);
}

