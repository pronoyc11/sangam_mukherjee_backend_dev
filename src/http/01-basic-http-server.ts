import http, { IncomingMessage, OutgoingMessage, ServerResponse } from "node:http";


const server = http.createServer((req: IncomingMessage, res: ServerResponse) => {

    const method = req.method;
    const url = req.url;

    const user_agent = req.headers["user-agent"];

    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain");
    res.end(`Basic http node server ${method}, url: ${url}, user_agent:  ${user_agent}`)

})

server.listen(3000, () => {
    console.log('Server is listening...');
})