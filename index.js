const arth = require('./arithmeticFunctions');
const express = require('express')
const app = express();

// Add middleware to parse JSON from request body
app.use(express.json());

//POST endpoint to perform arithmetic operations
app.post('/operations', (req, res) => {
    const data = {
        operation: req.body.operation,
        value1: req.body.value1,
        value2: req.body.value2
    }

    let result;

switch(true){
    case data.operation === 'add':
        result = arth.add(data.value1, data.value2);
        break;
    case data.operation === 'sub':
      result = arth.sub(data.value1, data.value2);
        break;
    case data.operation === 'multiply':
        result = arth.multiply(data.value1, data.value2);
        break;
    case data.operation === 'divide':
       result = arth.divide(data.value1, data.value2);
        break;
    default:
        res.status(400).send('Invalid request. Please check the operation provided.')
}
  res.send(`Result of ${data.operation} is: ${result}`);
})

app.listen(3001, () => {
    console.log("Server is running on port 3001");
})
