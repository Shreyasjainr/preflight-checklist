const express = require('express');
const corsMiddleware = require('./middleware/corsConfig');
const { errorHandler } = require('./middleware/errorHandler');
const { initializeDatabase } = require('./config/database');
const checklistRoutes = require('./routes/checklistRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(corsMiddleware);
app.use(express.json());

app.use('/api/checklists', checklistRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use(errorHandler);

async function startServer() {
  try {
    await initializeDatabase();
    
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();

module.exports = app;
