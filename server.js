const express = require("express");

const app = express()

app.get("/hello", (req, res) => {
    res.send("hello");
})

app.get("/", (req, res) => {
    res.send("hello in Forsa New");
})

app.get("/N", (req, res) => {
  let numbers = " ";
     for (let i = 0; i <= 100; i++) {
        numbers += i + "-";
     }
  //  res.send(`the numbers are: ${numbers}`);
  //res.send(__dirname + "/views/numbrs.html");
   res.sendFile(__dirname + "/views/numbrs.html");
});
app.get("/findSummation/:number1/:number2", (req, res) => {
   const num1 = req.params.number1;
    const num2 = req.params.number2;
    console.log(req.params);
    res.send(`the numbers summation is: ${num1} / ${num2}`);
});

app.put("/test", (req, res) => {
    res.send("you visited test ");
});

app.listen(3000, () => {
    console.log("I'm listening in port 3000");
});

