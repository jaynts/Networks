// daytimetcpcli.js
const net = require("net");

// Check command-line args
if (process.argv.length !== 3) {
  console.error("Usage: node daytimetcpcli.js <IPaddress>");
  process.exit(1);
}

const host = process.argv[2];
const port = 13; // daytime server port

// 1. Create a TCP socket and connect
const client = net.createConnection({ host, port }, () => {
  console.log(`Connected to ${host}:${port}`);
});

// 2. When data is received, print it
client.on("data", (data) => {
  process.stdout.write(data.toString());
});

// 3. When server closes the connection
client.on("end", () => {
  console.log("\nDisconnected from server");
});

// 4. Handle errors
client.on("error", (err) => {
  console.error("Connection error:", err.message);
  process.exit(1);
});


//run a server on another terminal, command for that is
// nc -l 13
// and then write whatever messages you want