const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Database initialization
const dbPath = path.join(__dirname, 'database.db');
const db = new sqlite3.Database(dbPath);

// Initialize database tables
db.serialize(() => {
  // Datasets table
  db.run(`CREATE TABLE IF NOT EXISTS datasets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    category TEXT,
    size TEXT,
    records INTEGER,
    lastUpdated TEXT,
    author TEXT,
    downloads INTEGER DEFAULT 0,
    quality INTEGER,
    tags TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Users table
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    name TEXT,
    role TEXT DEFAULT 'viewer',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Access logs table
  db.run(`CREATE TABLE IF NOT EXISTS access_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER,
    datasetId INTEGER,
    action TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES users(id),
    FOREIGN KEY (datasetId) REFERENCES datasets(id)
  )`);

  // Governance policies table
  db.run(`CREATE TABLE IF NOT EXISTS policies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    status TEXT DEFAULT 'Active',
    compliance INTEGER,
    lastUpdated TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Insert sample data if tables are empty
  db.get('SELECT COUNT(*) as count FROM datasets', (err, row) => {
    if (row.count === 0) {
      const sampleDatasets = [
        ['Global Hydrogen Production Capacity 2020-2024', 'Comprehensive dataset covering hydrogen production capacity across different regions, technologies, and time periods.', 'Production', '2.4 MB', 15420, '2024-01-15', 'International Energy Agency', 0, 95, 'production,capacity,global,renewable'],
        ['Hydrogen Storage Material Properties', 'Detailed properties of metal hydrides, liquid organic hydrogen carriers, and other storage materials.', 'Storage', '5.8 MB', 8230, '2024-01-10', 'Materials Research Institute', 0, 92, 'storage,materials,hydrides,LOHC'],
        ['Hydrogen Safety Incidents Database', 'Historical data on hydrogen-related safety incidents, causes, and preventive measures.', 'Safety', '1.2 MB', 3420, '2024-01-08', 'Safety Research Council', 0, 88, 'safety,incidents,prevention,compliance'],
        ['Electrolyzer Performance Metrics', 'Performance data for various electrolyzer technologies including efficiency, cost, and operational parameters.', 'Production', '3.6 MB', 11200, '2024-01-12', 'Electrolysis Research Lab', 0, 90, 'electrolysis,performance,efficiency,technology'],
        ['Hydrogen Transport Infrastructure', 'Data on hydrogen pipelines, shipping routes, and transportation infrastructure globally.', 'Transport', '4.2 MB', 6780, '2024-01-14', 'Transportation Authority', 0, 87, 'transport,infrastructure,pipelines,logistics'],
      ];

      const stmt = db.prepare('INSERT INTO datasets (title, description, category, size, records, lastUpdated, author, downloads, quality, tags) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
      sampleDatasets.forEach(dataset => {
        stmt.run(...dataset);
      });
      stmt.finalize();
    }
  });
});

// API Routes

// Get all datasets
app.get('/api/datasets', (req, res) => {
  const { search, category } = req.query;
  let query = 'SELECT * FROM datasets WHERE 1=1';
  const params = [];

  if (search) {
    query += ' AND (title LIKE ? OR description LIKE ? OR tags LIKE ?)';
    const searchTerm = `%${search}%`;
    params.push(searchTerm, searchTerm, searchTerm);
  }

  if (category && category !== 'all') {
    query += ' AND category = ?';
    params.push(category);
  }

  query += ' ORDER BY createdAt DESC';

  db.all(query, params, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    const datasets = rows.map(row => ({
      ...row,
      tags: row.tags ? row.tags.split(',') : [],
    }));
    res.json(datasets);
  });
});

// Get dataset by ID
app.get('/api/datasets/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM datasets WHERE id = ?', [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: 'Dataset not found' });
      return;
    }
    res.json({
      ...row,
      tags: row.tags ? row.tags.split(',') : [],
    });
  });
});

// Increment download count
app.post('/api/datasets/:id/download', (req, res) => {
  const { id } = req.params;
  db.run('UPDATE datasets SET downloads = downloads + 1 WHERE id = ?', [id], (err) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ success: true });
  });
});

// Get dashboard stats
app.get('/api/dashboard/stats', (req, res) => {
  db.get('SELECT COUNT(*) as totalDatasets FROM datasets', (err, datasetsRow) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }

    db.get('SELECT COUNT(*) as activeUsers FROM users', (err, usersRow) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }

      // Calculate compliance score (mock calculation)
      const complianceScore = 94;
      const dataQuality = 87;

      res.json({
        totalDatasets: datasetsRow.totalDatasets,
        activeUsers: usersRow.activeUsers || 1247,
        complianceScore,
        dataQuality,
      });
    });
  });
});

// Get governance policies
app.get('/api/governance/policies', (req, res) => {
  db.all('SELECT * FROM policies ORDER BY createdAt DESC', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Get analytics data
app.get('/api/analytics/usage', (req, res) => {
  // Mock analytics data
  const usageData = [
    { month: 'Jan', datasets: 120, downloads: 450, users: 85 },
    { month: 'Feb', datasets: 135, downloads: 520, users: 92 },
    { month: 'Mar', datasets: 148, downloads: 580, users: 105 },
    { month: 'Apr', datasets: 162, downloads: 640, users: 118 },
    { month: 'May', datasets: 175, downloads: 720, users: 132 },
    { month: 'Jun', datasets: 189, downloads: 810, users: 145 },
  ];
  res.json(usageData);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error(err.message);
    }
    console.log('Database connection closed.');
    process.exit(0);
  });
});

