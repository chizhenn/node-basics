// Node.js Basics — a walkthrough of core Node.js concepts, ending with an Express server.

const { EventEmitter } = require('events');
const fs = require('fs');
const fsPromises = require('fs').promises;
const express = require('express');
const myModule = require('./my-module.js');

// 1. Basics: global object and process info
console.log('Hi');

globalThis.num = '23';
console.log(globalThis.num);

console.log(process.platform);
console.log(process.env.USER || process.env.USERNAME); // current OS user

// 2. Events: register a listener, then emit the event
const eventEmitter = new EventEmitter();

eventEmitter.on('lunch', () => {
  console.log('yum 🍣');
});

eventEmitter.emit('lunch');
eventEmitter.emit('lunch');

// 3. File system
// Blocking: waits for the file before running the next line
const txt = fs.readFileSync('./hello.txt', 'utf8');
console.log(txt);
console.log('do this ASAP');

// Non-blocking: the callback runs later, so 'do this ASAP' prints first
fs.readFile('./hello.txt', 'utf8', (err, txt2) => {
  if (err) return console.error(err);
  console.log(txt2);
});
console.log('do this ASAP');

// Non-blocking but in sequence: async/await with fs.promises
async function readInOrder() {
  const txt3 = await fsPromises.readFile('./hello.txt', 'utf8');
  console.log(txt3);
  console.log('later');
}
readInOrder();

// 4. Modules: import from a local file
console.log(myModule);

// 5. Web server with Express
// request  = the user's incoming data
// response = your outgoing data
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (request, response) => {
  fs.readFile('./home.html', 'utf8', (err, html) => {
    if (err) {
      return response.status(500).send('Sorry, out of order');
    }
    response.send(html);
  });
});

app.listen(PORT, () => {
  console.log(`App available on http://localhost:${PORT}`);
});
