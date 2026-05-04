const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static(__dirname)); 

app.post('/add', (req, res) => {
    const { num1, num2 } = req.body;
    const result = Number(num1) + Number(num2);
    
    // THIS LINE PRINTS TO YOUR VS CODE TERMINAL
    console.log(`Addition Requested: ${num1} + ${num2} = ${result}`);
    
    res.json({ result: result });
});

app.post('/subtract', (req, res) => {
    const { num1, num2 } = req.body;
    const result = Number(num1) - Number(num2);
    console.log(`Subtraction Requested: ${num1} - ${num2} = ${result}`);
    res.json({ result: result });
});

app.post('/multiply', (req, res) => {
    const { num1, num2 } = req.body;
    const result = Number(num1) * Number(num2);
    console.log(`Multiplication Requested: ${num1} * ${num2} = ${result}`);
    res.json({ result: result });
});

app.post('/divide', (req, res) => {
    const { num1, num2 } = req.body;
    console.log(`Division Requested: ${num1} / ${num2}`);
    if (Number(num2) === 0) {
        res.json({ result: "Error: Div by 0" });
    } else {
        res.json({ result: Number(num1) / Number(num2) });
    }
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));
