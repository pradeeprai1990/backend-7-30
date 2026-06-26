let http = require("http"); //Inbuild | Third Party | Custom

let server = http.createServer((req, res) => {
  //http://localhost:8000/news -->GET

  if (req.url == "/") {
    //http://localhost:8000/
    res.end("welcome");
  }
  if (req.url == "/news" && req.method=="POST") {
    //http://localhost:8000/
    let obj = {
      status: true,
      message: "News",
      data: [
        {
          title: "News1",
          desc: "News1",
        },
        {
          title: "News2",
          desc: "News2",
        },
      ],
    };

    res.end(JSON.stringify(obj));
  }

  if (req.url == "/product") {
    //http://localhost:8000/product
    let obj = {
      status: true,
      message: "Product",
      data: [
        {
          title: "Product1",
          desc: "Product1",
        },
        {
          title: "Product2",
          desc: "Product2",
        },
      ],
    };

    res.end(JSON.stringify(obj));
  }
});

server.listen("8000");
//http://localhost:8000

////http://localhost:8000/news

//http://localhost:8000/product
