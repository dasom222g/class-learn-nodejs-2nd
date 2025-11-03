console.log("Hello world");

const http = require("http"); // node.js의 http 모듈
const fs = require("fs"); // 파일시스템 모듈
const path = require("path"); // 경로처리를 위한 모듈

const server = http.createServer((req, res) => {
  // res.statusCode = 200; // 응답코드 (성공)
  // res.setHeader("Cotent-Type", "text-plain"); // 응답헤더
  // res.end("Hello node.js"); // 응답종료와 메시지 전송

  if (req.method === "GET") {
    if (req.url === "/") {
      // index.html응답
      fs.readFile(path.join(__dirname, "index.html"), "utf-8", (err, data) => {
        if (err) {
          // 파일 불러올때 에러가 난 경우
          res.statusCode = 500;
          res.end("Error");
        } else {
          // 정상 동작 구문
          res.statusCode = 200;
          res.setHeader("Content-Type", "text/html");
          res.end(data);
        }
      });
    } else if (req.url === "/about") {
      // about.html 파일 제공
      fs.readFile(path.join(__dirname, "about.html"), "utf-8", (err, data) => {
        if (err) {
          // 파일 불러올때 에러가 난 경우
          res.statusCode = 500;
          res.end("Error");
        } else {
          // 정상 동작 구문
          res.statusCode = 200;
          res.setHeader("Content-Type", "text/html");
          res.end(data);
        }
      });
    } else {
      // contact.html 파일 제공
      fs.readFile(
        path.join(__dirname, "contact.html"),
        "utf-8",
        (err, data) => {
          if (err) {
            // 파일 불러올때 에러가 난 경우
            res.statusCode = 500;
            res.end("Error");
          } else {
            // 정상 동작 구문
            res.statusCode = 200;
            res.setHeader("Content-Type", "text/html");
            res.end(data);
          }
        }
      );
    }
  }

  // 미션: about.html, contact.html파일 불러와서 응답하기
});

// 서버 실행
server.listen(8080, () => {
  console.log("Server running!");
});
