# ELEC 3 – Node.js

- **Name:** King Charles Arwin C. Volante
- **Section:** IV-BSIT B
- **Course:** ELEC 3 – Node.js
- **Instructor:** Carl Gustaf Patrik B. Ferrer

Self-paced learning assignment covering npm and package.json, Node.js modules, and the fs and path utilities. This repository contains the Set 1 activities (N1 to N3).

## Activities

### Set 1 (November 23–29, 2026)

| Activity | Description | Folder |
|---|---|---|
| N1 | Project setup with `npm init`, a dependency, a dev dependency, and an `npm start` script, with written answers in `N1_answers.docx` | [set-1/n1-setup](set-1/n1-setup/) |
| N2 | Modular calculator split into `operations.js` and `formatter.js`, using command-line input with `process.argv` | [set-1/n2-calculator](set-1/n2-calculator/) |
| N3 | File manager that creates, reads, updates, deletes, and lists text files using the `fs` and `path` modules | [set-1/n3-file-manager](set-1/n3-file-manager/) |

## How to Run

Requires Node.js and npm. Run each set of commands from the root folder of this repository.

| Activity | Commands |
|---|---|
| N1 | `cd set-1/n1-setup`, then `npm install`, then `npm start` |
| N2 | `cd set-1/n2-calculator`, then `node index.js add 12 8` (also `subtract`, `multiply`, `divide`, and `average 4 6 8`) |
| N3 | `cd set-1/n3-file-manager`, then `node index.js create notes.txt "Hello"` (also `read`, `update`, `delete`, and `list`) |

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