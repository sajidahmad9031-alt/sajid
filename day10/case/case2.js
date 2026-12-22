
// Suspicion: forEach() does not wait for asynchronous downloads.
// Promise.all() must wait for all three downloads.

const photos = ["photo1", "photo2", "photo3"];
const saved = [];

async function download(photo) {
    await new Promise((resolve) => setTimeout(resolve, 100));

    saved.push(photo);
    console.log("Downloaded:", photo);
}

async function main() {
    await Promise.all(
        photos.map((photo) => download(photo))
    );

    console.log(`Report: ${saved.length} of ${photos.length} photos saved`);
}

main();
