
const API = "https://jsonplaceholder.typicode.com/users/1";


async function externalCall() {
    const abortController = new AbortController();

    const timeout = setTimeout(() => {
        abortController.abort();
    }, 5000);

    try {
        const response = await fetch(API, {
            method: "GET",
            signal: abortController.signal
        })

        const users = await response.json();
        console.log(users);
        if (!response.ok) {
            console.error("Upstream api failed");
            return;
        }
    } catch (error) {
        if (error instanceof Error && error.name == "Abort") {
            console.error(`Requent took too long`);
            return;
        }
        const message = error instanceof Error ? error.message : "unknown";
        console.log('External APi failed', message);

    } finally {
        clearTimeout(timeout)
    }

}

externalCall();