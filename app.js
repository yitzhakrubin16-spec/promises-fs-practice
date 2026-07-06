// // 1
// const fs = require("fs");

// function writeFileAsPromise(filePath, content) {
//   return new Promise((resolve, reject) => {
//     fs.writeFile(filePath, content, (err) => {
//       if (err) {
//         reject(err);
//         return;
//       }

//       resolve();
//     });
//   });
// }

// writeFileAsPromise("data/message.txt", "Hello Promise")
//   .then(() => {
//     console.log("File created");
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// // 2
// const fs = require("fs");

// function readFileAsPromise(filePath) {
//   return new Promise((resolve, reject) => {
//     fs.readFile(filePath, "utf-8", (err, data) => {
//       if (err) {
//         reject(err);
//         return;
//       }

//       resolve(data);
//     });
//   });
// }

// readFileAsPromise("data/message.txt")
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// // 4

// const fs = require("fs");

// function writeFileAsPromise(filePath, content) {
//   return new Promise((resolve, reject) => {
//     fs.writeFile(filePath, content, (err) => {
//       if (err) {
//         reject(err);
//         return;
//       }

//       resolve();
//     });
//   });
// }

// function appendFileAsPromise(filePath, content) {
//   return new Promise((resolve, reject) => {
//     fs.appendFile(filePath, content, (err) => {
//       if (err) {
//         reject(err);
//         return;
//       }

//       resolve();
//     });
//   });
// }

// writeFileAsPromise("data/log.txt", "Step 1 done\n")
//   .then(() => {
//     console.log("Step 1 done");

//     return appendFileAsPromise("data/log.txt", "Step 2 done\n");
//   })
//   .then(() => {
//     console.log("Step 2 done");
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// // 6

// const fs = require("fs");

// function writeFileAsPromise(filePath, content) {
//   return new Promise((resolve, reject) => {
//     fs.writeFile(filePath, content, (err) => {
//       if (err) {
//         reject(err);
//         return;
//       }

//       resolve();
//     });
//   });
// }

// function readFileAsPromise(filePath) {
//   return new Promise((resolve, reject) => {
//     fs.readFile(filePath, "utf-8", (err, data) => {
//       if (err) {
//         reject(err);
//         return;
//       }

//       resolve(data);
//     });
//   });
// }

// writeFileAsPromise("data/report-title.txt", "Daily Report")
//   .then(() => {
//     return writeFileAsPromise("data/report-body.txt", "Everything is working");
//   })
//   .then(() => {
//     return Promise.all([
//       readFileAsPromise("data/report-title.txt"),
//       readFileAsPromise("data/report-body.txt")
//     ]);
//   })
//   .then(([title, body]) => {
//     const finalReport = title + "\n" + body;

//    return writeFileAsPromise("data/final-report.txt", finalReport);
//   })
//   .then(() => {
//     console.log("Final report created");
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// // 7

// const fs = require('fs').promises;


// fs.readFile("data/message.txt", "utf-8")
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((err) => {
//     console.log(err);
//   });
