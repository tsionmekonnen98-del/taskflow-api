
import http from "node:http";

const server = http.createServer((req, res) => {


  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, {
      "Content-Type": "application/json"
    });

    res.end(JSON.stringify({
      message: "Welcome to TaskFlow API",
      status: "running"
    }));

    return;
  }

 
  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, {
      "Content-Type": "application/json"
    });

    res.end(JSON.stringify({
      status: "ok"
    }));

    return;
  }

  res.writeHead(404, {
    "Content-Type": "application/json"
  });

  res.end(JSON.stringify({
    message: "Route not found"
  }));

});

server.listen(3000, () => {
  console.log("TaskFlow API is running on port 3000");
});
