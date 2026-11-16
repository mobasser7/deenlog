const express = require('express');
const checkinRoutes = require('./routes/checkinRoutes');
const entriesRoutes = require('./routes/entriesRoutes');
const authRoutes = require('./routes/authRoutes');



const app = express();
app.use(express.json());

const cookieParser = require('cookie-parser');
app.use(cookieParser())

const port = 3000;

app.use('/checkin', checkinRoutes);
app.use('/entries', entriesRoutes);
app.use('/auth', authRoutes);


app.get('/', (req, res) => {
  res.send('Deenlog, Bismillah.');
});

app.get('/hello', (req, res) => {
    res.send('Deenlog, Hello.');
  });

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

