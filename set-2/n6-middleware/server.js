// Name: King Charles Arwin C. Volante
// Section: IV-BSIT B
// Activity: // Activity: N6 - Middleware and API Testing
// Date: December 5, 2026

const http = require("http");
const PORT = 8000;

let students = [
  { id: 1, name: "Juan Dela Cruz", course: "BSIT" },
  { id: 2, name: "Maria Santos", course: "BSCS" },
  { id: 3, name: "Pedro Reyes", course: "BSIT" },
];
let nextId = 4;

function logger(req, res, next) {
  const now = new Date();
  console.log(req.method + " " + req.url + " - " + now.toLocaleString());
  next();
}

function jsonMiddleware(req, res, next) {
  res.setHeader("Content-Type", "application/json");
  next();
}

function sendJson(res, statusCode, data) {
  res.statusCode = statusCode;
  res.end(JSON.stringify(data));
}

function findIndexById(id) {
  for (let i = 0; i < students.length; i++) {
    if (students[i].id === id) {
      return i;
    }
  }
  return -1;
}

function readBody(req, callback) {
  let body = "";
  req.on("data", function (chunk) {
    body = body + chunk;
  });
  req.on("end", function () {
    callback(body);
  });
}

function handleRequest (req, res) {
  const parts = req.url.split("/");
  if (parts[1] !== "api" || parts[2] !== "students" || parts.length > 4) {
    sendJson(res, 404, { message: "Route not found" });
    return;
  }

  const hasId = parts.length === 4 && parts[3] !== "";
  const index = findIndexById(Number(parts[3]));

  if (req.method === "GET" && !hasId) {
    sendJson(res, 200, students);
  } else if (req.method === "GET" && hasId) {
    if (index === -1) {
      sendJson(res, 404, { message: "Student not found" });
    } else {
      sendJson(res, 200, students[index]);
    }
  } else if (req.method === "POST" && !hasId) {
    readBody(req, function (body) {
      let data;
      try {
        data = JSON.parse(body);
      } catch (error) {
        sendJson(res, 400, { message: "Invalid JSON" });
        return;
      }
      if (!data.name || !data.course) {
        sendJson(res, 400, { message: "name and course are required" });
        return;
      }
      const newStudent = { id: nextId, name: data.name, course: data.course };
      nextId = nextId + 1;
      students.push(newStudent);
      sendJson(res, 201, newStudent);
    });
  } else if (req.method === "PUT" && hasId) {
    if (index === -1) {
      sendJson(res, 404, { message: "Student not found" });
      return;
    }
    readBody(req, function (body) {
      let data;
      try {
        data = JSON.parse(body);
      } catch (error) {
        sendJson(res, 400, { message: "Invalid JSON" });
        return;
      }
      if (data.name) {
        students[index].name = data.name;
      }
      if (data.course) {
        students[index].course = data.course;
      }
      sendJson(res, 200, students[index]);
    });
  } else if (req.method === "DELETE" && hasId) {
    if (index === -1) {
      sendJson(res, 404, { message: "Student not found" });
    } else {
      const removed = students.splice(index, 1)[0];
      sendJson(res, 200, { message: "Student deleted", student: removed });
    }
  } else {
    sendJson(res, 405, { message: "Method not allowed" });
  }
}

const server = http.createServer(function (req, res) {
  logger(req, res, function () {
    jsonMiddleware(req, res, function () {
      handleRequest(req, res);
    });
  });
});

server.listen(PORT, function () {
  console.log("API is running on http://localhost:" + PORT);
});