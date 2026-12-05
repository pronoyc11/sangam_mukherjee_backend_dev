import http, { IncomingMessage, ServerResponse } from "node:http";
import { URL } from "node:url";


type reqBody = {
    name?: string,
    email?: string
}

const server = http.createServer((req: IncomingMessage, res: ServerResponse) => {

    const method = req.method;

    const requestUrl = new URL(req.url ?? "/", `http:${req.headers.host}`);
    const pathname = requestUrl.pathname;
    res.setHeader("Content-Type", "text/plain")
  
    if (method == 'POST' && pathname == "/users") {

        const chunks: Buffer[] = [];
        //The below event will be triggered everytime a part of the request body will arrive
        req.on("data", (chunk: Buffer) => {
            chunks.push(chunk);
        })

        req.on("end", () => {
            const rawBody = Buffer.concat(chunks).toString("utf-8");
            if (!rawBody) {
                res.statusCode = 400;
                res.end("Request body is required");
                return;
            }
            const body = JSON.parse(rawBody) as reqBody;

            if (!body.name || !body.email) {
                res.statusCode = 400;
                res.end("Some fields are missing");
                return;
            }
            res.statusCode = 201;
            res.end(`User is created successfully : ${body.name} and ${body.email}`);


        })

        req.on("error", () => {
            res.statusCode = 500;
            res.end("Some error has occured");
            return;
        })
   
        return;
    }

    res.statusCode = 404;
    res.end("Route not found")

})


server.listen(5002, () => {
    console.log("Server is listening on port 5002")
})