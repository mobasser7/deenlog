const express = require('express');
const cors = require('cors');
const path = require('path');
const rateLimit = require('express-rate-limit');


const checkinRoutes = require('./routes/checkinRoutes');
const entriesRoutes = require('./routes/entriesRoutes');
const authRoutes = require('./routes/authRoutes');
const statsRoutes = require('./routes/statsRoutes');



const app = express();
if (process.env.NODE_ENV === 'production') {
  app.set('trust proxy', 1); // one proxy in front: Caddy
}
app.use(express.json());

const cookieParser = require('cookie-parser');
app.use(cookieParser())

const port = 3000;

app.use(cors({
  origin: process.env.CLIENT_ORIGIN, 
  credentials: true, 
}));


// Loose safety net for all API routes. Login and register have stricter limits.
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many requests, please try again later.' },
});

app.use(['/checkin', '/entries', '/auth', '/stats'], apiLimiter);


app.use('/checkin', checkinRoutes);
app.use('/entries', entriesRoutes);
app.use('/auth', authRoutes);
app.use('/stats', statsRoutes);

app.use(express.static(path.join(__dirname, '..', 'client', 'dist')));


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
