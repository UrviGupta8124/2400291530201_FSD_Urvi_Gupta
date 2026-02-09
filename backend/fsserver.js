const http = require("http");  //http- leta u create web server
const fs = require("fs");//fs (File System) → lets you read/write files on your computer
const server = http.createServer((req, res) => { //server create krne k liye http module ka createServer method use krte hai


// createServer creates an HTTP server

// This callback runs every time a request comes in

// req → request (URL, method, headers, etc.)

// res → response (what you send back to the browser)


//read

//     if (req.url === "/read-employee") {
//         fs.readFile("employeeData.txt", "utf-8", (err, data) => {
//             if (err) {
//                 res.writeHead(500, { "Content-Type": "text/plain" });
//                 res.end("File not found");
//                 return;
//             }

//             res.writeHead(200, { "Content-Type": "text/plain" });
//             res.end(data);
//         });
//     } else {
//         res.writeHead(404, { "Content-Type": "text/plain" });
//         res.end("Route not found");
//     }
// });

// server.listen(3000, () => {
//     console.log("Server running on port 3000");
// });


//read ka hai upper wala



// if (req.url === "/write-employee") {


// This checks:

// Did the user visit
// 👉 http://localhost:3000/write-employee ?

// If YES → run the code inside.



    // const empData = { //This is a normal JavaScript object, but we will convert it to JSON before writing to the file.
    //     id: 101,
    //     name: "John Doe",
    //     department: "IT",
    // };
    //abhi data string form me tha isko json me covert karenge
    //JSON.stringify() → converts a JavaScript object to a JSON string.
    
    //fs.writeFile

        // Creates a file if it doesn’t exist

        // Overwrites it if it already exists




    //JSON.stringify(empData, null, 2)

        // Converts JS object → JSON text

        // null → no custom formatting

        // 2 → pretty-print with indentation


//     fs.writeFile("empData.JSON",
//         JSON.stringify(empData, null, 2), (err) => {
//         if (err) {
//             //if something goes wrong while writing the file, we send a 500 Internal Server Error response with an error message.
//             res.writeHead(500, { "Content-Type": "text/plain" });
//             res.end("Error writing JSON file");
//             return;
//         }
//         //success response with a message indicating that the JSON file was written successfully.
//         res.writeHead(200, { "Content-Type": "application/json" });
//         res.end(JSON.stringify({ message: "Employee JSON written successfully" }));
// }
// );


//If route does NOT match

// If user visits anything else:

// (/)

// (/abc)

// They get:

    // 404 Not Found

    // Message: "Route not found"



// } else {
//     res.writeHead(404, { "Content-Type": "text/plain" });
//     res.end("Route not found");
// }
// });
// server.listen(3000, () => {
//     console.log("Server running http://localhost:3000");
// });

if (req.url === "/read") {
    fs.readFile("empData.json", "utf-8", (err, data) => {
        if (err) {
            res.writeHead(500, { "Content-Type": "text/plain" });
            res.end("File not found");
            return;
        }
        const employee = JSON.parse(data); //JSON.parse() → converts a JSON string back to a JavaScript object.
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(employee));
    });
} else{
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Route not found");
}
});
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}/read`);
});


