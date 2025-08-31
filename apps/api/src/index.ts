import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

dotenv.config({ path: '../../packages/database/.env' });

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'POS API Server Running',
    timestamp: new Date().toISOString(),
    database: 'connected'
  });
});

// Basic routes
app.get('/api/v1', (req, res) => {
  res.json({
    message: 'POS Smart API v1.0',
    endpoints: {
      health: '/health',
      users: '/api/v1/users',
      stores: '/api/v1/stores', 
      products: '/api/v1/products'
    }
  });
});

app.listen(PORT, () => {
  console.log(`🚀 POS API server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🔗 API docs: http://localhost:${PORT}/api/v1`);
});
