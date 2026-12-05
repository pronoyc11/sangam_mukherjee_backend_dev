

//There are three types of streams : 
// 1) Readale, transform, writable - connecting all we get pipeline.

import { pipeline, Readable, Transform, Writable } from "node:stream";

const readable = Readable.from(["hello", "node", "sangam"]);

const transformUppercase = new Transform({
    transform(chunk, encoding, callback) {
        const text = chunk.toString();
        callback(null, text.toUpperCase());
    }
});

const writables = new Writable({
    write(chunk, encoding, callback) {
        console.log(chunk.toString());
        callback();
    }
})

async function runStream(): Promise<void> {

    try {
        await pipeline(readable, transformUppercase, writables, () => { });
    } catch (error) {
        console.log(error);
    }
}

runStream()