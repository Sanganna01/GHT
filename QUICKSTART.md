# Quick Start Guide

## 🚀 Getting Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start the Development Servers

**Terminal 1 - Frontend (Next.js)**
```bash
npm run dev
```
Access at: http://localhost:3000

**Terminal 2 - Backend API (Express)**
```bash
npm run server:dev
```
API running at: http://localhost:3001

### Step 3: Explore the Platform

1. **Home Page** (`/`) - Landing page with features and statistics
2. **Dashboard** (`/dashboard`) - Analytics and metrics
3. **Datasets** (`/datasets`) - Browse and search datasets
4. **Governance** (`/governance`) - Data governance policies
5. **Privacy** (`/privacy`) - Privacy controls and compliance
6. **Analytics** (`/analytics`) - Detailed analytics and insights

## 📋 Available Scripts

- `npm run dev` - Start Next.js development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run server` - Start backend API server
- `npm run server:dev` - Start backend with auto-reload

## 🎯 Key Features to Explore

### Dashboard
- Real-time statistics
- Growth charts
- Compliance status
- Recent activity

### Datasets
- Search and filter functionality
- Category-based browsing
- Dataset details page
- Download tracking

### Governance
- Policy management
- Compliance standards
- Audit history
- Role-based access

### Privacy
- Privacy controls
- Compliance tracking (GDPR, CCPA, HIPAA)
- Data subject rights
- Security measures

### Analytics
- Usage trends
- Top datasets
- User activity patterns
- Category distribution

## 🔧 Troubleshooting

### Port Already in Use
If port 3000 or 3001 is already in use:
- Change port in `package.json` scripts
- Or kill the process using the port

### Database Issues
- The SQLite database is created automatically
- Database file: `server/database.db`
- Delete the file to reset the database

### Build Errors
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`

## 📚 Next Steps

1. Explore all pages and features
2. Review the code structure
3. Customize the design and content
4. Add your own datasets
5. Extend the API endpoints

## 🎓 Course Alignment

This project demonstrates:
- Data governance principles
- Privacy and security controls
- Open dataset management
- Analytics and visualization
- Modern web development practices

---

**Happy Coding! 🚀**

