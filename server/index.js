const express = require('express');
const cors = require('cors');


const checkinRoutes = require('./routes/checkinRoutes');
const entriesRoutes = require('./routes/entriesRoutes');
const authRoutes = require('./routes/authRoutes');
const statsRoutes = require('./routes/statsRoutes');



const app = express();
app.use(express.json());

const cookieParser = require('cookie-parser');
app.use(cookieParser())

const port = 3000;

app.use(cors({
  origin: process.env.CLIENT_ORIGIN, 
  credentials: true, 
}));

app.use('/checkin', checkinRoutes);
app.use('/entries', entriesRoutes);
app.use('/auth', authRoutes);
app.use('/stats', statsRoutes);


app.get('/', (req, res) => {
  res.send('Deenlog, Bismillah.');
});

app.get('/hello', (req, res) => {
    res.send('Deenlog, Hello.');
  });

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});