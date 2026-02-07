# Hydrogen Data Governance Platform

A comprehensive, production-ready platform for **Data Governance, Privacy & Open Datasets for Hydrogen Research**. This project provides a modern, feature-rich solution for managing hydrogen research data with advanced governance, privacy controls, and analytics.

## 🌟 Features

### Core Functionality
- **📊 Comprehensive Dashboard** - Real-time analytics, metrics, and visualizations
- **🗄️ Dataset Catalog** - Browse, search, and filter hydrogen research datasets
- **🛡️ Data Governance** - Policies, standards, compliance tracking, and audit logs
- **🔒 Privacy Controls** - Encryption, access logging, anonymization, and consent management
- **📈 Analytics & Insights** - Usage trends, category distribution, and user activity patterns
- **🎨 Modern UI** - Beautiful, responsive design with smooth animations

### Technical Features
- **Next.js 14** with App Router and TypeScript
- **Tailwind CSS** for modern, responsive styling
- **Framer Motion** for smooth animations
- **Recharts** for data visualization
- **Express.js** backend API
- **SQLite** database (easily upgradeable to PostgreSQL)
- **RESTful API** architecture

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   cd GHT
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   # Terminal 1: Start Next.js frontend
   npm run dev

   # Terminal 2: Start backend API server
   npm run server:dev
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001

## 📁 Project Structure

```
GHT/
├── app/                    # Next.js app directory
│   ├── dashboard/         # Dashboard page
│   ├── datasets/          # Dataset catalog page
│   ├── governance/        # Data governance page
│   ├── privacy/           # Privacy controls page
│   ├── analytics/         # Analytics page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   └── Navbar.tsx        # Navigation component
├── server/               # Backend API
│   └── index.js         # Express server
├── package.json         # Dependencies
├── tailwind.config.js   # Tailwind configuration
└── tsconfig.json        # TypeScript configuration
```

## 🎯 Key Pages

### Home Page (`/`)
- Hero section with compelling call-to-action
- Feature showcase
- Platform statistics

### Dashboard (`/dashboard`)
- Real-time metrics and KPIs
- Growth charts and trends
- Category distribution
- Compliance status
- Recent activity feed

### Datasets (`/datasets`)
- Searchable dataset catalog
- Category filtering
- Dataset details and metadata
- Download tracking
- Quality scores

### Governance (`/governance`)
- Data governance policies
- Compliance standards
- Audit history
- Role-based access control

### Privacy (`/privacy`)
- Privacy controls overview
- Compliance status (GDPR, CCPA, HIPAA)
- Data subject rights
- Privacy policy summary

### Analytics (`/analytics`)
- Usage trends and patterns
- Top datasets
- User activity analysis
- Category distribution

## 🔧 API Endpoints

### Datasets
- `GET /api/datasets` - Get all datasets (supports search and category filters)
- `GET /api/datasets/:id` - Get dataset by ID
- `POST /api/datasets/:id/download` - Increment download count

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

### Governance
- `GET /api/governance/policies` - Get governance policies

### Analytics
- `GET /api/analytics/usage` - Get usage analytics data

### Health
- `GET /api/health` - Health check endpoint

## 🎨 Design Features

- **Modern Color Scheme**: Primary blue and hydrogen green gradients
- **Smooth Animations**: Framer Motion for page transitions and interactions
- **Glass Morphism**: Modern glass-effect cards and components
- **Responsive Design**: Mobile-first, works on all devices
- **Custom Fonts**: Inter and Poppins for professional typography
- **Interactive Charts**: Recharts for beautiful data visualizations

## 📊 Sample Data

The platform includes sample datasets covering:
- Hydrogen production capacity
- Storage material properties
- Safety incidents
- Electrolyzer performance
- Transport infrastructure
- Fuel cell vehicles
- Purity standards
- Cost analysis

## 🔐 Security Features

- Data encryption (AES-256)
- Access logging and audit trails
- Role-based access control
- Privacy controls and compliance
- GDPR, CCPA, HIPAA compliance tracking

## 🚀 Production Deployment

### Build for Production

```bash
# Build Next.js application
npm run build

# Start production server
npm start
```

### Environment Variables

Create a `.env.local` file for production:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
PORT=3001
```

### Database Migration

For production, consider migrating to PostgreSQL:

1. Install PostgreSQL adapter
2. Update database connection in `server/index.js`
3. Run migration scripts

## 📝 Course Alignment

This project aligns with the **Green and Hydrogen Technology** course requirements:

- **Unit I**: Hydrogen properties and types (covered in datasets)
- **Unit II**: Hydrogen generation (production datasets)
- **Unit III**: Hydrogen storage (storage datasets and materials)
- **Unit IV**: Hydrogen handling and safety (safety datasets, governance, privacy)
- **Unit V**: Hydrogen applications (transport, automotive, industrial datasets)

## 🎓 Project Highlights

- **Comprehensive**: Covers all aspects of data governance and privacy
- **Production-Ready**: Professional code quality and architecture
- **Modern Stack**: Latest technologies and best practices
- **Beautiful UI**: Highly appealing design with animations
- **Fully Featured**: Dashboard, analytics, governance, privacy controls
- **Well-Documented**: Clear code structure and README

## 🤝 Contributing

This is a course project. For improvements:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is created for educational purposes as part of the Green and Hydrogen Technology course.

## 👨‍💻 Author

Created for the **Institutional Elective-II (Group G)** course on Green and Hydrogen Technology.

---

**Note**: This is a comprehensive, production-quality project demonstrating best practices in web development, data governance, and user interface design.

