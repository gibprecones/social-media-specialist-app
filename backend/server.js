const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/social', require('./routes/social'));
app.use('/api/email', require('./routes/email'));
app.use('/api/analytics', require('./routes/analytics'));
app.use('/api/media', require('./routes/media'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
