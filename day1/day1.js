import { open } from "node:fs/promises"

const document_file = await open("input.txt");

let docs = [];
let password = 0;
let current_dial = 50;

// circle of 0 to 99
let dial_circle = 99;


for await (const line of document_file.readLines()) {
  docs.push(line);
}

for (const doc of docs) {
  let direction = doc.charAt(0);
  let distance = Number(doc.slice(1));

  // in case the direction is to left
  if (direction == 'L') {
    distance = -distance;
  }

  current_dial += distance;

  while (current_dial < 0 || current_dial > 99) {
    if (current_dial < 0) {
      current_dial = current_dial + dial_circle + 1;
    }

    if (current_dial > 99) {
      current_dial = current_dial - dial_circle - 1;
    }

  }

  if (current_dial == 0) {
    password++;
  }
}

console.log(`The password is ${password}`);
