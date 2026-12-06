# ELEC 3 – Node.js

- **Name:** King Charles Arwin C. Volante
- **Section:** IV-BSIT B
- **Course:** ELEC 3 – Node.js
- **Instructor:** Carl Gustaf Patrik B. Ferrer

Self-paced learning assignment covering npm and package.json, Node.js modules, the fs and path utilities, HTTP servers, REST APIs, and middleware. This repository contains the Set 1 (N1 to N3) and Set 2 (N4 to N6) activities.

## Activities

### Set 1 (November 23–29, 2026)

| Activity | Description | Folder |
|---|---|---|
| N1 | Project setup with `npm init`, a dependency, a dev dependency, and an `npm start` script, with written answers in `N1_answers.docx` | [set-1/n1-setup](set-1/n1-setup/) |
| N2 | Modular calculator split into `operations.js` and `formatter.js`, using command-line input with `process.argv` | [set-1/n2-calculator](set-1/n2-calculator/) |
| N3 | File manager that creates, reads, updates, deletes, and lists text files using the `fs` and `path` modules | [set-1/n3-file-manager](set-1/n3-file-manager/) |

### Set 2 (November 30–December 6, 2026)

| Activity | Description | Folder |
|---|---|---|
| N4 | Basic HTTP server built with the `http` module, with home, about, and contact pages and a 404 page | [set-2/n4-server](set-2/n4-server/) |
| N5 | REST-style API for students with GET, POST, PUT, and DELETE endpoints, see its [README](set-2/n5-api/README.md) | [set-2/n5-api](set-2/n5-api/) |
| N6 | The N5 API extended with logger and JSON middleware, tested with Thunder Client, with written answers in `N6_answers.docx` | [set-2/n6-middleware](set-2/n6-middleware/) |

## How to Run

Requires Node.js and npm. Run each set of commands from the root folder of this repository.

| Activity | Commands |
|---|---|
| N1 | `cd set-1/n1-setup`, then `npm install`, then `npm start` |
| N2 | `cd set-1/n2-calculator`, then `node index.js add 12 8` (also `subtract`, `multiply`, `divide`, and `average 4 6 8`) |
| N3 | `cd set-1/n3-file-manager`, then `node index.js create notes.txt "Hello"` (also `read`, `update`, `delete`, and `list`) |
| N4 | `cd set-2/n4-server`, then `node server.js`, then open `http://localhost:8000` (also `/about`, `/contact`) |
| N5 | `cd set-2/n5-api`, then `node server.js`, then use `http://localhost:8000/api/students` |
| N6 | `cd set-2/n6-middleware`, then `node server.js`, then use `http://localhost:8000/api/students` |

The `node_modules` folder is not included in this repository. Running `npm install` in `set-1/n1-setup` creates it again from `package.json`.

## Screenshots

### N1: Project Setup and Package Management

![N1 version check](set-1/n1-setup/screenshots/n1_versions.png)
![N1 package.json](set-1/n1-setup/screenshots/n1_package_json.png)
![N1 npm start](set-1/n1-setup/screenshots/n1_npm_start.png)

### N2: Modular Calculator

![N2 operations](set-1/n2-calculator/screenshots/n2_operations.png)
![N2 error cases](set-1/n2-calculator/screenshots/n2_errors.png)

### N3: File Manager

![N3 create](set-1/n3-file-manager/screenshots/n3_create.png)
![N3 read](set-1/n3-file-manager/screenshots/n3_read.png)
![N3 update](set-1/n3-file-manager/screenshots/n3_update.png)
![N3 delete](set-1/n3-file-manager/screenshots/n3_delete.png)
![N3 list](set-1/n3-file-manager/screenshots/n3_list.png)
![N3 errors](set-1/n3-file-manager/screenshots/n3_errors.png)

### N4: Basic HTTP Server
![N4 home](set-2/n4-server/screenshots/n4_home.png)
![N4 about](set-2/n4-server/screenshots/n4_about.png)
![N4 contact](set-2/n4-server/screenshots/n4_contact.png)
![N4 404](set-2/n4-server/screenshots/n4_404.png)

### N5: REST-style API
![N5 get all](set-2/n5-api/screenshots/n5_get_all.png)

### N6: Middleware and API Testing
![N6 get all](set-2/n6-middleware/screenshots/n6_get_all.png)
![N6 get one](set-2/n6-middleware/screenshots/n6_get_one.png)
![N6 post](set-2/n6-middleware/screenshots/n6_post.png)
![N6 put](set-2/n6-middleware/screenshots/n6_put.png)
![N6 delete](set-2/n6-middleware/screenshots/n6_delete.png)
![N6 logger output](set-2/n6-middleware/screenshots/n6_logger.png)