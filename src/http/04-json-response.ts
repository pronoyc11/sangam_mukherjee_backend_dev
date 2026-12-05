import http, { IncomingMessage, ServerResponse } from "node:http";
import { URL } from "node:url";


type ApiResponse<T> = {
    success: boolean;
    message: string;
    data?: T,
    error?: string
}

function sendJson<T>(res: ServerResponse, statusCode: number, body: ApiResponse<T>): void {

    res.statusCode = statusCode;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(body));
}

const server = http.createServer((req: IncomingMessage, res: ServerResponse) => {
    const method = req.method;
    const requestUrl = new URL(req.url ?? "/", `http:${req.headers.host}`);
    const pathname = requestUrl.pathname;

    if (method == "GET" && pathname == "/users") {
        sendJson(res, 200, {
            success: true,
            message: "All the data is got",
            data: {
                hello: "hello"
            }
        })
        return;
    }
    sendJson(res, 404, {
        success: false,
        message: "Route not found"
    });
})

server.listen(5003, () => {

    console.log("Server is listening on port 5003");
})