// Name: King Charles Arwin C. Volante
// Section: IV-BSIT B
// Activity: N3 - File Manager with fs and path
// Date: November 29, 2026

const fs = require("fs");
const path = require("path");

const filesFolder = path.join(__dirname, "files");

if (!fs.existsSync(filesFolder)) {
  fs.mkdirSync(filesFolder);
}

const command = process.argv[2];
const fileName = process.argv[3];
const text = process.argv[4];

function getFilePath(name) {
  return path.join(filesFolder, path.basename(name));
}

function createFile(name, content) {
  if (name === undefined || content === undefined) {
    console.log('Usage: node index.js create <file name> "<content>"');
    return;
  }
  const filePath = getFilePath(name);
  if (fs.existsSync(filePath)) {
    console.log("Error: " + name + " already exists. Use update to add text to it.");
    return;
  }
  fs.writeFileSync(filePath, content);
  console.log("Created " + name);
}

function readTextFile(name) {
  if (name === undefined) {
    console.log("Usage: node index.js read <file name>");
    return;
  }
  const filePath = getFilePath(name);
  if (!fs.existsSync(filePath)) {
    console.log("Error: " + name + " does not exist.");
    return;
  }
  const contents = fs.readFileSync(filePath, "utf8");
  console.log("Contents of " + name + ":");
  console.log(contents);
}

function updateFile(name, newText) {
  if (name === undefined || newText === undefined) {
    console.log('Usage: node index.js update <file name> "<text to add>"');
    return;
  }
  const filePath = getFilePath(name);
  if (!fs.existsSync(filePath)) {
    console.log("Error: " + name + " does not exist.");
    return;
  }
  fs.appendFileSync(filePath, "\n" + newText);
  console.log("Updated " + name);
}

function deleteFile(name) {
  if (name === undefined) {
    console.log("Usage: node index.js delete <file name>");
    return;
  }
  const filePath = getFilePath(name);
  if (!fs.existsSync(filePath)) {
    console.log("Error: " + name + " does not exist.");
    return;
  }
  fs.unlinkSync(filePath);
  console.log("Deleted " + name);
}

function listFiles() {
  const names = fs.readdirSync(filesFolder);
  if (names.length === 0) {
    console.log("The files folder is empty.");
    return;
  }
  for (let i = 0; i < names.length; i++) {
    const fullPath = path.join(filesFolder, names[i]);
    console.log("Full path: " + fullPath);
    console.log("File name: " + path.basename(fullPath));
    console.log("Extension: " + path.extname(fullPath));
    console.log("Contents : " + fs.readFileSync(fullPath, "utf8"));
    console.log("------------------------------");
  }
}

if (command === "create") {
  createFile(fileName, text);
} else if (command === "read") {
  readTextFile(fileName);
} else if (command === "update") {
  updateFile(fileName, text);
} else if (command === "delete") {
  deleteFile(fileName);
} else if (command === "list") {
  listFiles();
} else {
  console.log("Commands: create, read, update, delete, list");
  console.log('Example: node index.js create notes.txt "Hello"');
}