import http, { IncomingMessage, ServerResponse } from "node:http";
import { URL } from "node:url";



const server = http.createServer((req: IncomingMessage, res: ServerResponse) => {
    const method = req.method;

    const requestUrl = new URL(req.url ?? "/", `http:${req.headers.host}`);
    const pathName = requestUrl.pathname;
    console.log(requestUrl);

    res.setHeader("Content-Type", "text/plain");

    if (method == "GET" && pathName == "/health") {
        res.statusCode = 200;
        res.end("Server is healthy");
        return;
    }
    if (method == "GET" && pathName == "/users") {
        res.statusCode = 200;
        res.end("User list is given");
        return;
    }
    if (method == "POST" && pathName == "/users") {
        res.statusCode = 201;
        res.end("User is created successfully.");
        return;
    }

    res.statusCode = 404;
    res.end("Route not found");
    return;
})

server.listen(5001, () => {
    console.log("Server is listening on port 5001");
})