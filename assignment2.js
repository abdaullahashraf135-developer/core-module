// // Assignment 2: Node.js Core Modules & HTTP CRUD Operations


const path = require('path');
const fs = require('fs');
const http = require('http');
const os = require('os');
const EventEmitter = require('events');
const zlib = require('zlib');
const { pipeline } = require('stream');


// PART 1: Node.js Core Modules 


// Question 1: Write a function that logs the current file path and directory.
// function logCurrentFilePathAndDir() {
//     const info = {
//         File: __filename,
//         Dir: __dirname
//     };
//     console.log(info);
//     return info;
// }

// logCurrentFilePathAndDir()


// Question 2: Write a function that takes a file path and returns its file name.
// function getFileName(filePath) {
//     const fileName = path.basename(filePath);
//     return fileName;
// }

// getFileName("");

// Question 3: Write a function that builds a path from an object 
// function buildPathFromObject(pathObject) {
//     const formattedPath = path.format(pathObject);
//     return formattedPath.replace(/\\/g, '/');
// }



// Question 4: Write a function that returns the file extension from a given file path.
// function getFileExtension(filePath) {
//     return path.extname(filePath);
// }


// Question 5: Write a function that parses a given path and returns its name and ext. 
// function parsePathNameAndExt(filePath) {
//     const parsed = path.parse(filePath);
//     return {
//         Name: parsed.name,
//         Ext: parsed.ext
//     };
// }


// Question 6: Write a function that checks whether a given path is absolute.
// function isAbsolutePath(filePath) {
//     return path.isAbsolute(filePath);
// }


// Question 7: Write a function that joins multiple segments 
// function joinSegments(...segments) {
//     return path.join(...segments).replace(/\\/g, '/');
// }


// // Question 8: Write a function that resolves a relative path to an absolute one.
// function resolveToAbsolutePath(relativePath) {
//     return path.resolve(relativePath);
// }


// // Question 9: Write a function that joins two paths. 
// function joinTwoPaths(path1, path2) {
//     return path.join(path1, path2).replace(/\\/g, '/');
// }


// // Question 10: Write a function that deletes a file asynchronously.
// function deleteFileAsync(filePath, callback) {
//     fs.unlink(filePath, (err) => {
//         if (err) {
//             console.error(`Error deleting ${filePath}:`, err.message);
//             if (callback) callback(err);
//             return;
//         }
//         const fileName = path.basename(filePath);
//         console.log(`The ${fileName} is deleted.`);
//         if (callback) callback(null, `The ${fileName} is deleted.`);
//     });
// }
// deleteFileAsync(path.join(__dirname, 'file_to_delete.txt'), (err, message) => {
//     if (err) {
//         console.error("Delete operation failed:", err.message);
//     } else {
//         console.log(message);
//     }
// })


// // Question 11: Write a function that creates a folder synchronously. 
// function createFolderSync(folderPath) {
//     try {
//         if (!fs.existsSync(folderPath)) {
//             fs.mkdirSync(folderPath, { recursive: true });
//         }
//         console.log("Success");
//         return "Success";
//     } catch (err) {
//         console.error("Error creating folder synchronously:", err.message);
//         throw err;
//     }
// }


// // Question 12: Create an event emitter that listens for a "start" event and logs a welcome message. 
// function setupStartEventEmitter() {
//     const emitter = new EventEmitter();
//     emitter.on('start', () => {
//         console.log("Welcome event triggered!");
//     });
//     return emitter;
// }


// // Question 13: Emit a custom "login" event with a username parameter. 
// function emitLoginEvent(username) {
//     const emitter = new EventEmitter();
//     emitter.on('login', (name) => {
//         console.log(`User logged in: ${name}`);
//     });
//     emitter.emit('login', username);
//     return emitter;
// }


// // Question 14: Read a file synchronously and log its contents. 
// function readFileContentSync(filePath) {
//     try {
//         const content = fs.readFileSync(filePath, 'utf-8');
//         console.log(`the file content => "${content}"`);
//         return content;
//     } catch (err) {
//         console.error(`Error reading ${filePath} synchronously:`, err.message);
//         throw err;
//     }
// }


// // Question 15: Write asynchronously to a file.
// function writeFileAsync(filePath, content, callback) {
//     fs.writeFile(filePath, content, 'utf-8', (err) => {
//         if (err) {
//             console.error(`Error writing to ${filePath} asynchronously:`, err.message);
//             if (callback) callback(err);
//             return;
//         }
//         console.log(`Successfully wrote asynchronously to ${filePath}`);
//         if (callback) callback(null);
//     });
// }


// // Question 16: Check if a directory exists. 
// function checkDirectoryExists(dirPath) {
//     const exists = fs.existsSync(dirPath);
//     console.log(exists);
//     return exists;
// }


// // Question 17: Write a function that returns the OS platform and CPU architecture.
// function getOsPlatformAndArch() {
//     const systemInfo = {
//         Platform: os.platform(),
//         Arch: os.arch()
//     };
//     return systemInfo;
// }


// // Question 18: Use a readable stream to read a file in chunks and log each chunk. 
// function readFileInChunks(filePath, onDone) {
//     const readableStream = fs.createReadStream(filePath, {
//         encoding: 'utf-8',
//         highWaterMark: 64 // small chunk size for clear demonstration
//     });

//     readableStream.on('data', (chunk) => {
//         console.log("Chunk read:", chunk);
//     });

//     readableStream.on('end', () => {
//         console.log("Finished reading all chunks.");
//         if (onDone) onDone();
//     });

//     readableStream.on('error', (err) => {
//         console.error("Readable stream error:", err.message);
//         if (onDone) onDone(err);
//     });

//     return readableStream;
// }


// // Question 19: Use readable and writable streams to copy content from one file to another.
// function copyFileUsingStreams(sourcePath, destPath, callback) {
//     const readable = fs.createReadStream(sourcePath);
//     const writable = fs.createWriteStream(destPath);

//     readable.pipe(writable);

//     writable.on('finish', () => {
//         console.log("File copied using streams");
//         if (callback) callback(null);
//     });

//     readable.on('error', (err) => {
//         console.error("Read stream error during copy:", err.message);
//         if (callback) callback(err);
//     });

//     writable.on('error', (err) => {
//         console.error("Write stream error during copy:", err.message);
//         if (callback) callback(err);
//     });
// }


// // Question 20: Create a pipeline that reads a file, compresses it, and writes it to another file.
// function compressFilePipeline(sourcePath, destPath, callback) {
//     const sourceStream = fs.createReadStream(sourcePath);
//     const gzipStream = zlib.createGzip();
//     const destinationStream = fs.createWriteStream(destPath);

//     pipeline(sourceStream, gzipStream, destinationStream, (err) => {
//         if (err) {
//             console.error("Pipeline failed during compression:", err.message);
//             if (callback) callback(err);
//             return;
//         }
//         console.log(`Pipeline completed: File compressed to ${destPath}`);
//         if (callback) callback(null);
//     });
// }



// // PART 2: Simple CRUD Operations Using HTTP

// const USERS_FILE_PATH = path.join(__dirname, 'users.json');

// // Helper function to read users directly from users.json file using fs
// function readUsersFromFile() {
//     try {
//         if (!fs.existsSync(USERS_FILE_PATH)) {
//             fs.writeFileSync(USERS_FILE_PATH, JSON.stringify([], null, 2), 'utf-8');
//             return [];
//         }
//         const data = fs.readFileSync(USERS_FILE_PATH, 'utf-8');
//         return data.trim() ? JSON.parse(data) : [];
//     } catch (err) {
//         console.error("Error reading users.json:", err.message);
//         return [];
//     }
// }


// function writeUsersToFile(users) {
//     try {
//         fs.writeFileSync(USERS_FILE_PATH, JSON.stringify(users, null, 2), 'utf-8');
//     } catch (err) {
//         console.error("Error writing to users.json:", err.message);
//         throw err;
//     }
// }


// function parseRequestBody(req) {
//     return new Promise((resolve, reject) => {
//         let body = '';
//         req.on('data', (chunk) => {
//             body += chunk.toString();
//         });
//         req.on('end', () => {
//             if (!body.trim()) {
//                 resolve({});
//                 return;
//             }
//             try {
//                 const parsed = JSON.parse(body);
//                 resolve(parsed);
//             } catch (err) {
//                 reject(new Error("Invalid JSON body"));
//             }
//         });
//         req.on('error', (err) => {
//             reject(err);
//         });
//     });
// }

// function sendJsonResponse(res, statusCode, data) {
//     res.writeHead(statusCode, { 'Content-Type': 'application/json' });
//     res.end(JSON.stringify(data));
// }



// const server = http.createServer(async (req, res) => {
//     const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
//     const pathname = parsedUrl.pathname;
//     const method = req.method;

//     // Part 2 - Question 1: Create an API that adds a new user to your users stored in a JSON file
//     if (method === 'POST' && pathname === '/user') {
//         try {
//             const body = await parseRequestBody(req);

//             if (!body.name || body.age === undefined || !body.email) {
//                 sendJsonResponse(res, 400, { message: "Name, age, and email are required." });
//                 return;
//             }

//             // Read fresh user list directly from users.json via fs
//             const users = readUsersFromFile();

//             // Check if email already exists
//             const emailExists = users.some(
//                 (user) => user.email && user.email.toLowerCase() === body.email.toLowerCase()
//             );

//             if (emailExists) {
//                 sendJsonResponse(res, 409, { message: "Email already exists." });
//                 return;
//             }

//             // Generate unique user ID
//             const newId = users.length > 0
//                 ? Math.max(...users.map((u) => Number(u.id) || 0)) + 1
//                 : 1;

//             const newUser = {
//                 id: newId,
//                 name: body.name,
//                 age: Number(body.age),
//                 email: body.email
//             };

//             users.push(newUser);

//             // Persist changes immediately to users.json using fs
//             writeUsersToFile(users);

//             sendJsonResponse(res, 201, { message: "User added successfully." });
//         } catch (err) {
//             sendJsonResponse(res, 400, { message: err.message || "Failed to process request." });
//         }
//         return;
//     }


//     // Part 2 - Question 2: Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the URL 

//     const patchMatch = pathname.match(/^\/user\/([^/]+)$/);
//     if (method === 'PATCH' && patchMatch) {
//         try {
//             const userId = patchMatch[1];
//             const body = await parseRequestBody(req);

//             // Read fresh data directly from users.json via fs
//             const users = readUsersFromFile();
//             const userIndex = users.findIndex((u) => String(u.id) === String(userId));

//             if (userIndex === -1) {
//                 sendJsonResponse(res, 404, { message: "User ID not found." });
//                 return;
//             }

//             // If updating email, ensure it doesn't collide with another user's email
//             if (body.email) {
//                 const emailInUse = users.some(
//                     (u, idx) => idx !== userIndex && u.email && u.email.toLowerCase() === body.email.toLowerCase()
//                 );
//                 if (emailInUse) {
//                     sendJsonResponse(res, 409, { message: "Email already exists." });
//                     return;
//                 }
//             }

//             const updatedFields = [];
//             if (body.name !== undefined) {
//                 users[userIndex].name = body.name;
//                 updatedFields.push('name');
//             }
//             if (body.age !== undefined) {
//                 users[userIndex].age = Number(body.age);
//                 updatedFields.push('age');
//             }
//             if (body.email !== undefined) {
//                 users[userIndex].email = body.email;
//                 updatedFields.push('email');
//             }

//             // Persist updated list to users.json
//             writeUsersToFile(users);

//             // Match assignment example output message ("User age updated successfully.")
//             let responseMessage = "User updated successfully.";
//             if (updatedFields.length === 1) {
//                 responseMessage = `User ${updatedFields[0]} updated successfully.`;
//             }

//             sendJsonResponse(res, 200, { message: responseMessage });
//         } catch (err) {
//             sendJsonResponse(res, 400, { message: err.message || "Failed to update user." });
//         }
//         return;
//     }


//     // Part 2 - Question 3: Create an API that deletes a User by ID. The user id should be retrieved from the URL 
//     const deleteMatch = pathname.match(/^\/user\/([^/]+)$/);
//     if (method === 'DELETE' && deleteMatch) {
//         try {
//             const userId = deleteMatch[1];

//             // Read fresh data directly from users.json via fs
//             const users = readUsersFromFile();
//             const userIndex = users.findIndex((u) => String(u.id) === String(userId));

//             if (userIndex === -1) {
//                 sendJsonResponse(res, 404, { message: "User ID not found." });
//                 return;
//             }

//             users.splice(userIndex, 1);

//             // Persist changes to users.json using fs
//             writeUsersToFile(users);

//             sendJsonResponse(res, 200, { message: "User deleted successfully." });
//         } catch (err) {
//             sendJsonResponse(res, 500, { message: err.message || "Failed to delete user." });
//         }
//         return;
//     }


//     // Part 2 - Question 4: Create an API that gets all users from the JSON file. 
//     if (method === 'GET' && (pathname === '/user' || pathname === '/users')) {
//         try {
//             // Read all users directly from users.json using fs
//             const users = readUsersFromFile();
//             sendJsonResponse(res, 200, users);
//         } catch (err) {
//             sendJsonResponse(res, 500, { message: "Failed to read users." });
//         }
//         return;
//     }


//     // Part 2 - Question 5: Create an API that gets User by ID. 
//     const getByIdMatch = pathname.match(/^\/user\/([^/]+)$/);
//     if (method === 'GET' && getByIdMatch) {
//         try {
//             const userId = getByIdMatch[1];

//             // Read users directly from users.json using fs
//             const users = readUsersFromFile();
//             const user = users.find((u) => String(u.id) === String(userId));

//             if (!user) {
//                 sendJsonResponse(res, 404, { message: "User not found." });
//                 return;
//             }

//             sendJsonResponse(res, 200, user);
//         } catch (err) {
//             sendJsonResponse(res, 500, { message: "Failed to get user." });
//         }
//         return;
//     }

//     // Default 404 handler for unmatched routes
//     sendJsonResponse(res, 404, { message: "Endpoint not found." });
// });





// function runPart1Demos(onComplete) {
//     console.log("  Running Part 1: Node.js Core Modules Demonstrations");

//     // Q1
//     console.log("--- Q1: Current File Path and Directory ---");
//     logCurrentFilePathAndDir();

//     // Q2
//     console.log("\n--- Q2: File Name Extraction ---");
//     console.log('Result:', getFileName('/user/files/report.pdf'));

//     // Q3
//     console.log("\n--- Q3: Build Path From Object ---");
//     console.log('Result:', buildPathFromObject({ dir: "/folder", name: "app", ext: ".js" }));

//     // Q4
//     console.log("\n--- Q4: File Extension ---");
//     console.log('Result:', getFileExtension('/docs/readme.md'));

//     // Q5
//     console.log("\n--- Q5: Parse Path Name and Ext ---");
//     console.log('Result:', parsePathNameAndExt('/home/app/main.js'));

//     // Q6
//     console.log("\n--- Q6: Check Absolute Path ---");
//     console.log('Result:', isAbsolutePath('/home/user/file.txt'));

//     // Q7
//     console.log("\n--- Q7: Join Multiple Segments ---");
//     console.log('Result:', joinSegments("src", "components", "App.js"));

//     // Q8
//     console.log("\n--- Q8: Resolve Relative Path ---");
//     console.log('Result:', resolveToAbsolutePath("./index.js"));

//     // Q9
//     console.log("\n--- Q9: Join Two Paths ---");
//     console.log('Result:', joinTwoPaths("/folder1", "folder2/file.txt"));

//     // Q11
//     console.log("\n--- Q11: Create Folder Synchronously ---");
//     const demoDir = path.join(__dirname, 'test_sync_folder');
//     createFolderSync(demoDir);

//     // Q12
//     console.log("\n--- Q12: Event Listener for 'start' ---");
//     const startEmitter = setupStartEventEmitter();
//     startEmitter.emit('start');

//     // Q13
//     console.log("\n--- Q13: Emit Custom 'login' Event ---");
//     emitLoginEvent("Ahmed");

//     // Q14
//     console.log("\n--- Q14: Read File Synchronously ---");
//     const notesFile = path.join(__dirname, 'notes.txt');
//     fs.writeFileSync(notesFile, "This is a note.", 'utf-8');
//     readFileContentSync(notesFile);

//     // Q16
//     console.log("\n--- Q16: Check Directory/Path Exists ---");
//     checkDirectoryExists(notesFile);

//     // Q17
//     console.log("\n--- Q17: OS Platform and CPU Architecture ---");
//     console.log('Result:', getOsPlatformAndArch());

//     // Q15 (Async write)
//     console.log("\n--- Q15: Write Asynchronously to File ---");
//     const asyncFile = path.join(__dirname, 'async.txt');
//     writeFileAsync(asyncFile, "Async save", (err) => {
//         if (err) return;

//         // Q10 (Async delete)
//         console.log("\n--- Q10: Delete File Asynchronously ---");
//         const fileToDelete = path.join(__dirname, 'file_to_delete.txt');
//         fs.writeFileSync(fileToDelete, 'Temporary content to delete', 'utf-8');
//         deleteFileAsync(fileToDelete, () => {

//             // Q18 (Read in chunks)
//             console.log("\n--- Q18: Read File in Chunks using Streams ---");
//             const bigFile = path.join(__dirname, 'big.txt');
//             fs.writeFileSync(bigFile, "Node.js Streams allow reading large files in chunks without overwhelming memory.", 'utf-8');
//             readFileInChunks(bigFile, () => {

//                 // Q19 (Copy using streams)
//                 console.log("\n--- Q19: Copy Content Using Streams ---");
//                 const sourceFile = path.join(__dirname, 'source.txt');
//                 const destFile = path.join(__dirname, 'dest.txt');
//                 fs.writeFileSync(sourceFile, "Stream copy source content.", 'utf-8');
//                 copyFileUsingStreams(sourceFile, destFile, () => {

//                     // Q20 (Pipeline & Compression)
//                     console.log("\n--- Q20: Stream Pipeline and Compression ---");
//                     const dataFile = path.join(__dirname, 'data.txt');
//                     const compressedFile = path.join(__dirname, 'data.txt.gz');
//                     fs.writeFileSync(dataFile, "Compress this text using zlib gzip stream pipeline.", 'utf-8');
//                     compressFilePipeline(dataFile, compressedFile, () => {
//                         console.log("\nAll Part 1 core module questions executed successfully!\n");
//                         if (onComplete) onComplete();
//                     });
//                 });
//             });
//         });
//     });
// }

// // Start HTTP Server when executed directly
// const PORT = process.env.PORT || 3000;

// if (require.main === module) {
//     runPart1Demos(() => {
//         server.listen(PORT, () => {
//             console.log(`  Part 2: HTTP CRUD Server running on port ${PORT}`);
//             console.log(`  URL: http://localhost:${PORT}`);
//             console.log("Available Endpoints:");
//             console.log("  POST   /user      -> Add user (JSON: { name, age, email })");
//             console.log("  PATCH  /user/:id  -> Update user by ID");
//             console.log("  DELETE /user/:id  -> Delete user by ID");
//             console.log("  GET    /user      -> Get all users");
//             console.log("  GET    /user/:id  -> Get user by ID");
//         });
//     });
// }

// module.exports = {
//     // Part 1 Functions
//     logCurrentFilePathAndDir,
//     getFileName,
//     buildPathFromObject,
//     getFileExtension,
//     parsePathNameAndExt,
//     isAbsolutePath,
//     joinSegments,
//     resolveToAbsolutePath,
//     joinTwoPaths,
//     deleteFileAsync,
//     createFolderSync,
//     setupStartEventEmitter,
//     emitLoginEvent,
//     readFileContentSync,
//     writeFileAsync,
//     checkDirectoryExists,
//     getOsPlatformAndArch,
//     readFileInChunks,
//     copyFileUsingStreams,
//     compressFilePipeline,
//     runPart1Demos,

//     // Part 2 Server & Helpers
//     server,
//     readUsersFromFile,
//     writeUsersToFile,
//     USERS_FILE_PATH
// };