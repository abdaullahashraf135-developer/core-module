const path = require('path');
const fs = require('fs');
const assert = require('assert');
const { Readable, Writable } = require('stream');

const assignment2 = require('./assignment2');
const bonus = require('./bonus');

function simulateHttpRequest(server, method, url, body) {
    return new Promise((resolve) => {
        const req = new Readable();
        req._read = () => {};
        req.method = method;
        req.url = url;
        req.headers = { host: 'localhost:3000', 'content-type': 'application/json' };

        const res = new Writable();
        let responseData = '';
        res.statusCode = 200;
        res.headers = {};
        res.writeHead = function(code, headers) {
            this.statusCode = code;
            if (headers) Object.assign(this.headers, headers);
        };
        res._write = function(chunk, encoding, callback) {
            responseData += chunk.toString();
            callback();
        };
        res.end = function(data) {
            if (data) responseData += data.toString();
            let parsed = responseData;
            try { parsed = JSON.parse(responseData); } catch {}
            resolve({ statusCode: this.statusCode, headers: this.headers, body: parsed });
        };

        server.emit('request', req, res);

        if (body) {
            req.push(typeof body === 'string' ? body : JSON.stringify(body));
        }
        req.push(null);
    });
}

async function runTests() {
    const fileInfo = assignment2.logCurrentFilePathAndDir();
    assert(fileInfo.File && fileInfo.Dir, "Q1 Failed: File or Dir missing");

    const fileName = assignment2.getFileName('/user/files/report.pdf');
    assert.strictEqual(fileName, 'report.pdf', "Q2 Failed: File name mismatch");

    const builtPath = assignment2.buildPathFromObject({ dir: "/folder", name: "app", ext: ".js" });
    assert.strictEqual(builtPath, '/folder/app.js', "Q3 Failed: Built path mismatch");

    const ext = assignment2.getFileExtension('/docs/readme.md');
    assert.strictEqual(ext, '.md', "Q4 Failed: Extension mismatch");

    const parsedPath = assignment2.parsePathNameAndExt('/home/app/main.js');
    assert.strictEqual(parsedPath.Name, 'main');
    assert.strictEqual(parsedPath.Ext, '.js');

    assert.strictEqual(assignment2.isAbsolutePath('/home/user/file.txt'), true);

    const joinedSegs = assignment2.joinSegments("src", "components", "App.js");
    assert.strictEqual(joinedSegs, 'src/components/App.js');

    const resolvedPath = assignment2.resolveToAbsolutePath("./index.js");
    assert(path.isAbsolute(resolvedPath));

    const joinedTwo = assignment2.joinTwoPaths("/folder1", "folder2/file.txt");
    assert.strictEqual(joinedTwo, '/folder1/folder2/file.txt');

    const testFolder = path.join(__dirname, 'test_unit_folder');
    const folderRes = assignment2.createFolderSync(testFolder);
    assert.strictEqual(folderRes, "Success");
    assert(fs.existsSync(testFolder));
    fs.rmdirSync(testFolder);

    let welcomeTriggered = false;
    const startEmitter = assignment2.setupStartEventEmitter();
    startEmitter.on('start', () => { welcomeTriggered = true; });
    startEmitter.emit('start');
    assert(welcomeTriggered);

    let loggedUser = null;
    const origLog = console.log;
    console.log = (msg) => {
        if (typeof msg === 'string' && msg.includes("User logged in:")) {
            loggedUser = msg;
        }
        origLog(msg);
    };
    assignment2.emitLoginEvent("Ahmed");
    console.log = origLog;
    assert.strictEqual(loggedUser, "User logged in: Ahmed");

    const testNoteFile = path.join(__dirname, 'test_notes.txt');
    fs.writeFileSync(testNoteFile, "This is a note.", 'utf-8');
    const content = assignment2.readFileContentSync(testNoteFile);
    assert.strictEqual(content, "This is a note.");

    const exists = assignment2.checkDirectoryExists(testNoteFile);
    assert.strictEqual(exists, true);

    const sysInfo = assignment2.getOsPlatformAndArch();
    assert(sysInfo.Platform && sysInfo.Arch);

    fs.unlinkSync(testNoteFile);

    await new Promise((resolve) => {
        const asyncFile = path.join(__dirname, 'test_async.txt');
        assignment2.writeFileAsync(asyncFile, "Async save", (err) => {
            assert(!err, "Q15 Failed");

            assignment2.deleteFileAsync(asyncFile, (errDel) => {
                assert(!errDel, "Q10 Failed");
                assert(!fs.existsSync(asyncFile), "Q10 File not deleted");

                const streamSource = path.join(__dirname, 'stream_src.txt');
                const streamDest = path.join(__dirname, 'stream_dest.txt');
                fs.writeFileSync(streamSource, "Testing stream copy", 'utf-8');

                assignment2.copyFileUsingStreams(streamSource, streamDest, (errCopy) => {
                    assert(!errCopy, "Q19 Failed");
                    assert.strictEqual(fs.readFileSync(streamDest, 'utf-8'), "Testing stream copy");

                    const gzipDest = path.join(__dirname, 'stream_dest.txt.gz');
                    assignment2.compressFilePipeline(streamSource, gzipDest, (errZip) => {
                        assert(!errZip, "Q20 Failed");
                        assert(fs.existsSync(gzipDest));

                        fs.unlinkSync(streamSource);
                        fs.unlinkSync(streamDest);
                        fs.unlinkSync(gzipDest);
                        resolve();
                    });
                });
            });
        });
    });

    fs.writeFileSync(assignment2.USERS_FILE_PATH, JSON.stringify([], null, 2), 'utf-8');

    const postRes = await simulateHttpRequest(assignment2.server, 'POST', '/user', {
        name: "User 1",
        age: 27,
        email: "user@email.com"
    });

    assert.strictEqual(postRes.statusCode, 201);
    assert.strictEqual(postRes.body.message, "User added successfully.");

    const duplicateRes = await simulateHttpRequest(assignment2.server, 'POST', '/user', {
        name: "User 2",
        age: 30,
        email: "user@email.com"
    });

    assert.strictEqual(duplicateRes.statusCode, 409);
    assert.strictEqual(duplicateRes.body.message, "Email already exists.");

    const getAllRes = await simulateHttpRequest(assignment2.server, 'GET', '/user');
    assert.strictEqual(getAllRes.statusCode, 200);
    assert(Array.isArray(getAllRes.body));
    assert.strictEqual(getAllRes.body.length, 1);
    assert.strictEqual(getAllRes.body[0].email, "user@email.com");

    const getOneRes = await simulateHttpRequest(assignment2.server, 'GET', '/user/1');
    assert.strictEqual(getOneRes.statusCode, 200);
    assert.strictEqual(getOneRes.body.id, 1);
    assert.strictEqual(getOneRes.body.name, "User 1");

    const getNotFoundRes = await simulateHttpRequest(assignment2.server, 'GET', '/user/99');
    assert.strictEqual(getNotFoundRes.statusCode, 404);
    assert.strictEqual(getNotFoundRes.body.message, "User not found.");

    const patchRes = await simulateHttpRequest(assignment2.server, 'PATCH', '/user/1', {
        age: 30
    });
    assert.strictEqual(patchRes.statusCode, 200);
    assert.strictEqual(patchRes.body.message, "User age updated successfully.");

    const verifyGetRes = await simulateHttpRequest(assignment2.server, 'GET', '/user/1');
    assert.strictEqual(verifyGetRes.body.age, 30);

    const patchNotFoundRes = await simulateHttpRequest(assignment2.server, 'PATCH', '/user/99', {
        age: 30
    });
    assert.strictEqual(patchNotFoundRes.statusCode, 404);
    assert.strictEqual(patchNotFoundRes.body.message, "User ID not found.");

    const deleteRes = await simulateHttpRequest(assignment2.server, 'DELETE', '/user/1');
    assert.strictEqual(deleteRes.statusCode, 200);
    assert.strictEqual(deleteRes.body.message, "User deleted successfully.");

    const verifyDeleteRes = await simulateHttpRequest(assignment2.server, 'GET', '/user/1');
    assert.strictEqual(verifyDeleteRes.statusCode, 404);

    const deleteNotFoundRes = await simulateHttpRequest(assignment2.server, 'DELETE', '/user/99');
    assert.strictEqual(deleteNotFoundRes.statusCode, 404);
    assert.strictEqual(deleteNotFoundRes.body.message, "User ID not found.");

    assert.strictEqual(bonus.findKthPositive([2, 3, 4, 7, 11], 5), 9);
    assert.strictEqual(bonus.findKthPositive([1, 2, 3, 4], 2), 6);
    assert.strictEqual(bonus.findKthPositive([5, 6, 7, 8, 9], 1), 1);
    assert.strictEqual(bonus.findKthPositive([1, 3], 1), 2);

    assert.strictEqual(bonus.findKthPositiveLinear([2, 3, 4, 7, 11], 5), 9);
    assert.strictEqual(bonus.findKthPositiveLinear([1, 2, 3, 4], 2), 6);

    fs.writeFileSync(assignment2.USERS_FILE_PATH, JSON.stringify([], null, 2), 'utf-8');
}

runTests().catch((err) => {
    console.error("Test execution failed:", err);
    process.exit(1);
});
