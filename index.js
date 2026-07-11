const express = require('express');
const app = express();
const port = 3000;
app.get('/', (req, res) => {
  res.json({
    message: 'Hello, World!',
    "name":"sathvik",
    "age":20
  });
});
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});