import process from "node:process";


const command = process.argv[2] ?? "start";

console.log(process.argv)

const shouldFail = process.argv.includes("--fail");
const shouldCrash = process.argv.includes("--crash");

process.on("exit", (code) => {
    console.log(`Process exited with code ${code}`);
})

function runApp():void{
    console.log({command});

    if(shouldFail){
        console.log("Manual fail with flag --fail");
        process.exit(1);
    }
    if(shouldCrash){
        console.log("Manual crash with flag --crash");
        process.exit(1);
    }
}

runApp();