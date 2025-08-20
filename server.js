// // server.js

// // --- 1. IMPORT NECESSARY PACKAGES ---
// // 'express' is the main framework for building our web server.
// const express = require('express'); 
// // 'path' is a built-in Node.js module that helps work with file paths.
// const path = require('path');

// // --- 2. INITIALIZE THE EXPRESS APP ---
// // We create an instance of the express application.
// const app = express();
// // We define a port number for our server to listen on.
// const PORT = process.env.PORT || 3003;

// // --- 3. SETUP A BASIC ROUTE ---
// // This handles GET requests to the root URL ('/').
// app.get('/', (req, res) => {
//     // res.send() sends a simple text response back to the browser.
//     res.send('Hello, World! Our server is running.');
// });

// // --- 4. START THE SERVER ---
// // We tell our app to start "listening" for incoming requests on our port.
// app.listen(PORT, () => {
//     // This message logs to your terminal so you know it's working.
//     console.log(`Server is running and listening on port ${PORT}`);
//     console.log(`You can view the app at http://localhost:${PORT}`);
// });




// server.js

// // --- 1. IMPORT NECESSARY PACKAGES ---
// const express = require('express');
// const path = require('path');
// // 'multer' is the middleware we'll use to handle file uploads.
// const multer = require('multer');
// // 'uuid' will help us generate unique filenames.
// const { v4: uuidv4 } = require('uuid');
// // 'fs' (File System) is a built-in Node.js module to work with files.
// const fs = require('fs');


// // --- 2. INITIALIZE THE EXPRESS APP ---
// const app = express();
// // We've changed the port to 3003 as requested.
// const PORT = process.env.PORT || 3003;


// // --- 3. SETUP FOR FILE UPLOADS ---

// // Define the directory where uploaded files will be stored.
// const UPLOADS_DIR = path.join(__dirname, 'uploads');

// // Before we start, let's make sure the 'uploads' directory actually exists.
// // If it doesn't, we create it.
// if (!fs.existsSync(UPLOADS_DIR)) {
//     fs.mkdirSync(UPLOADS_DIR);
//     console.log(`Created directory: ${UPLOADS_DIR}`);
// }

// // Configure Multer's storage engine. This tells Multer two things:
// // 1. destination: Where to save the uploaded files.
// // 2. filename: How to name the files.
// const storage = multer.diskStorage({
//     destination: (req, file, cb) => {
//         // We tell Multer to save files in our 'uploads' directory.
//         cb(null, UPLOADS_DIR);
//     },
//     filename: (req, file, cb) => {
//         // To avoid files overwriting each other, we generate a unique name.
//         // We take the unique ID from uuidv4() and append the original file extension (like .zip, .jpg).
//         const uniqueName = `${uuidv4()}${path.extname(file.originalname)}`;
//         cb(null, uniqueName);
//     }
// });

// // Initialize Multer with our storage configuration.
// const upload = multer({ storage: storage });


// // --- 4. SETUP ROUTES ---

// // This route will serve our main HTML page (which we will create next).
// app.get('/', (req, res) => {
//     // res.sendFile sends a specific file as the response.
//     // path.join(__dirname, 'index.html') creates a safe, absolute path to our HTML file.
//     res.sendFile(path.join(__dirname, 'index.html'));
// });

// // This is the new endpoint for handling file uploads.
// // It will only accept POST requests to '/upload'.
// // 'upload.single('file')' is the Multer middleware. It tells Multer to expect one
// // file from the HTML form, and that the file input field is named 'file'.
// app.post('/upload', upload.single('file'), (req, res) => {
//     // If the upload is successful, Multer adds a 'file' object to the 'req' object.
//     if (!req.file) {
//         // If no file was uploaded for some reason, we send back an error.
//         return res.status(400).json({ error: 'No file was uploaded.' });
//     }

//     // Construct the unique download link for the file.
//     // This is the link we will send back to the frontend to be put in the QR code.
//     const fileLink = `${req.protocol}://${req.get('host')}/file/${req.file.filename}`;
    
//     // Send a success response back to the frontend.
//     // We send it as JSON, which is easy for JavaScript to read.
//     res.json({ downloadLink: fileLink });
// });


// // --- 5. START THE SERVER ---
// app.listen(PORT, () => {
//     console.log(`Server is running and listening on port ${PORT}`);
//     // The link in the console now correctly points to port 3003.
//     console.log(`Open http://localhost:${PORT} in your browser.`);
// });


// server.js

// --- 1. GATHERING OUR TOOLS (IMPORTING PACKAGES) ---
// Think of this like a chef getting all their ingredients and tools ready before cooking.
// We are telling our program what tools it will need to work.

// 'express' is our main tool. It's a framework that makes it easy to build a web server, like a blueprint for a house.
const express = require('express');
// 'path' helps us work with file and folder locations (paths) on the computer. It's like a map for our files.
const path = require('path');
// 'multer' is a special helper for Express that knows how to handle files that people upload.
const multer = require('multer');
// 'uuid' is a tool that creates unique, random names. We use this so that every uploaded file has its own special name.
const { v4: uuidv4 } = require('uuid');
// 'fs' stands for "File System". It's a built-in tool that lets our program read, write, and delete files on the computer.
const fs = require('fs');
// 'os' stands for "Operating System". We use this to get information about the computer, like its network address.
const os = require('os');


// --- 2. SETTING UP OUR KITCHEN (INITIALIZING THE APP) ---
// Here, we start building our server.

// We create our app. This 'app' is like our main kitchen where all the action will happen.
const app = express();
// We pick a "port" number for our server. Think of it like a house number. 
// When a browser wants to talk to our server, it will look for it at this address. We chose 3003.
const PORT = process.env.PORT || 3003;


// --- A HELPER TO FIND OUR COMPUTER'S ADDRESS ---
// This is a special function to find our computer's address on the Wi-Fi network.
function getLocalIpAddress() {
    const networkInterfaces = os.networkInterfaces(); // Get all network connections on the computer.
    for (const interfaceName in networkInterfaces) {
        const networkInterface = networkInterfaces[interfaceName];
        for (const interfaceInfo of networkInterface) {
            // We're looking for an "IPv4" address that isn't a secret internal one.
            if (interfaceInfo.family === 'IPv4' && !interfaceInfo.internal) {
                // Found it! Return the address (like 192.168.1.10).
                return interfaceInfo.address;
            }
        }
    }
    return 'localhost'; // If we can't find one, just use 'localhost'.
}

// We run the function and store our computer's network address in a variable.
const LOCAL_IP = getLocalIpAddress();


// --- 3. PREPARING THE STORAGE ROOM (SETUP FOR FILE UPLOADS) ---
// We need a place to keep the files that people upload.

// We define where our 'uploads' folder should be. `path.join` makes sure the path is correct for any computer.
const UPLOADS_DIR = path.join(__dirname, 'uploads');

// Let's check if the 'uploads' folder already exists.
if (!fs.existsSync(UPLOADS_DIR)) {
    // If it doesn't exist, we create it.
    fs.mkdirSync(UPLOADS_DIR);
    console.log(`Created directory: ${UPLOADS_DIR}`);
}

// Now we tell our file helper, Multer, how to store files.
const storage = multer.diskStorage({
    // 'destination' tells Multer WHERE to save the files.
    destination: (req, file, cb) => {
        cb(null, UPLOADS_DIR); // Save them in our 'uploads' folder.
    },
    // 'filename' tells Multer WHAT to name the files.
    filename: (req, file, cb) => {
        // We create a unique name using our 'uuid' tool and add the original file extension (like .png or .zip).
        const uniqueName = `${uuidv4()}${path.extname(file.originalname)}`;
        cb(null, uniqueName);
    }
});

// Finally, we create our 'upload' tool using the storage rules we just made.
const upload = multer({ storage: storage });


// --- 4. CREATING THE RECIPES (DEFINING ROUTES) ---
// Routes are like recipes. They tell the server what to do when a user visits a specific URL.

// RECIPE 1: The Homepage ('/')
// This is what happens when someone visits our website's main page.
app.get('/', (req, res) => {
    // We send them the 'index.html' file, which is our user interface.
    res.sendFile(path.join(__dirname, 'index.html'));
});

// RECIPE 2: The Upload Page ('/upload')
// This is what happens when the user sends a file to the server.
app.post('/upload', upload.single('file'), (req, res) => {
    if (!req.file) {
        // If there's no file, send an error message.
        return res.status(400).json({ error: 'No file was uploaded.' });
    }
    // We build the special download link using our computer's network address.
    const fileLink = `${req.protocol}://${LOCAL_IP}:${PORT}/file/${req.file.filename}`;

    // --- NEW: AUTOMATIC DELETION TIMER ---
    // We start a countdown timer. After 10 minutes, the file will be deleted.
    // 10 minutes = 600 seconds = 600,000 milliseconds.
    const filePath = req.file.path;
    setTimeout(() => {
        // This code runs after 10 minutes.
        fs.unlink(filePath, (err) => {
            if (err) {
                console.error(`Error deleting timed-out file ${req.file.filename}:`, err);
            } else {
                console.log(`Automatically deleted file due to 10-minute timeout: ${req.file.filename}`);
            }
        });
    }, 600000); // The timer is set for 600,000 milliseconds.

    // We send the download link back to the user's browser so it can make a QR code.
    res.json({ downloadLink: fileLink });
});

// RECIPE 3: The Download Page ('/file/:filename')
// This is what happens when someone scans the QR code and visits the download link.
app.get('/file/:filename', (req, res) => {
    // We get the unique filename from the URL.
    const { filename } = req.params;
    // We figure out the full path to that file in our 'uploads' folder.
    const filePath = path.join(UPLOADS_DIR, filename);

    // First, we check if the file actually exists.
    if (fs.existsSync(filePath)) {
        // If it exists, we tell the browser to download it.
        // `res.download` is a special command that starts a file download.
        res.download(filePath, (err) => {
            if (err) {
                console.error(`An error occurred during download for ${filename}:`, err);
            } else {
                console.log(`File ${filename} was downloaded successfully.`);
            }
        });
    } else {
        // If the file doesn't exist (maybe the 10-minute timer ran out),
        // we send a friendly "Link Expired" webpage.
        console.log(`File not found. Sending friendly 404 page for: ${filename}`);
        res.status(404).send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Link Expired</title>
                <script src="https://cdn.tailwindcss.com"></script>
            </head>
            <body class="bg-slate-100 flex items-center justify-center min-h-screen font-sans">
                <div class="text-center bg-white p-8 rounded-lg shadow-md max-w-sm w-full">
                    <h1 class="text-2xl font-bold text-slate-800">Link Expired</h1>
                    <p class="text-slate-600 mt-2">This link is no longer valid. Files are automatically deleted after 10 minutes for security.</p>
                    <a href="/" class="mt-6 inline-block bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">Share Another File</a>
                </div>
            </body>
            </html>
        `);
    }
});


// --- 5. OPEN THE RESTAURANT (START THE SERVER) ---
// This is the final step. We turn on our server and tell it to start listening for visitors.
app.listen(PORT, () => {
    // This message will show up in our terminal so we know the server is working.
    console.log(`Server is running!`);
    console.log(`> Local:    http://localhost:${PORT}`);
    console.log(`> Network:  http://${LOCAL_IP}:${PORT}`);
    console.log(`\nOn your phone, use the Network URL or scan the QR code.`);
});
