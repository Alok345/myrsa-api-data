const createApp = require('./app');
require('dotenv').config();

const app = createApp();

if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
    const port = process.env.PORT || 4000;
    app.listen(port, () => {
        console.log(`Backend API running on http://localhost:${port}`);
    });
}

module.exports = app;
