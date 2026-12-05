import fs, { stat } from "node:fs";
import path from "node:path";
import fsPromises from "node:fs/promises";


type FileResult = {
    style: string,
    filename: string,
    content: string,
    sizeInBytes: number
}

const folder_path = path.join(process.cwd(), "file-system", "syncFile");
const file_path = path.join(folder_path, "new.txt");
const callback_path = path.join(folder_path, "callback.txt");
const promise_path = path.join(folder_path, "promise.txt");

function filePathExist() {
    if (!fs.existsSync(folder_path)) {
        fs.mkdirSync(folder_path, { recursive: true })
    }
}


function fileOpExamples(): FileResult {

    fs.writeFileSync(file_path, "This is written newly here", "utf-8");

    fs.appendFileSync(file_path, "This is appended content", "utf-8");

    const content = fs.readFileSync(file_path, "utf-8");

    const stats = fs.statSync(file_path);

    return {
        style: "sync",
        content,
        filename: path.basename(file_path),
        sizeInBytes: stats.size
    }


}

function callbackExamples(): Promise<FileResult> {
    return new Promise((resolve, reject) => {
        fs.writeFile(callback_path, "This is callback txt", "utf-8", (callbackErr) => {
            if (callbackErr) {

                reject(callbackErr);
            }
            fs.appendFile(callback_path, " This text is appended", "utf-8", (appendErr) => {
                if (appendErr) {

                    reject(appendErr);
                }
                fs.readFile(callback_path, "utf-8", (readFileErr, result) => {
                    if (readFileErr) {
                        console.log(readFileErr);
                        reject(readFileErr);
                    }
                    const stats = fs.stat(callback_path, (statErr, stat) => {
                        if (statErr) {
                            reject(statErr);
                        }
                        resolve({
                            style: "callback",
                            filename: path.basename(callback_path),
                            content: result,
                            sizeInBytes: stat.size
                        }

                        )
                    })

                })
            })
        })
    })
}

async function runPromiseExample(): Promise<FileResult> {
    await fsPromises.writeFile(promise_path, "This is promise txt", "utf-8");

    await fsPromises.appendFile(promise_path, " this is appended", "utf-8");

    const content = await fsPromises.readFile(promise_path, "utf-8");

    const stat = await fsPromises.stat(promise_path);

    return {
        style: "promises",
        filename: path.basename(promise_path),
        content,
        sizeInBytes: stat.size
    }
}
async function main(): Promise<void> {

    try {
        filePathExist();
        const statResult = fileOpExamples();
        const callbackResult = await callbackExamples();
        const promiseResult = await runPromiseExample();
        console.log([statResult, callbackResult, promiseResult]);
    } catch (error) {
        const message = error instanceof Error ? error.message : "unknown";
        console.log(message);
    }

}

main();