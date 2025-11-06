const express = require('express');
const app = express();
app.get('/', (req, res) => {
  res.json({ status: 'Backend Running', time: new Date() });
});
app.listen(3000, () => console.log('Backend on port 3000'));
