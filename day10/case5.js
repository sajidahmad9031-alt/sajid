// Suspicion: The empty catch block hides the original error.
// Show a helpful error message instead.

function loadSettings() {
    const badJson = '{"city":"Pune",}';

    try {
        return JSON.parse(badJson);
    } catch (err) {
        throw new Error(`Bad settings file: ${err.message}`);
    }
}

function startApp() {
    console.log("Starting in Pune");

    try {
        const settings = loadSettings();
        console.log(`Starting in ${settings.city}`);
    } catch (err) {
        console.error(err.message);
    }
}

startApp();