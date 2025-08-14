# Manufacturing Company Management System (MCMS)

A comprehensive web-based management system designed for manufacturing companies to streamline operations, track production, manage inventory, handle orders, and oversee employee activities.

## 🏭 Project Overview

The Manufacturing Company Management System is a full-stack application that provides manufacturing companies with tools to efficiently manage their daily operations. The system includes modules for production tracking, inventory management, order processing, employee management, and financial oversight.

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library with hooks
- **TypeScript** - Type-safe development
- **Material-UI (MUI)** - Professional component library
- **React Router** - Client-side routing
- **Chart.js/React-Chartjs-2** - Data visualization (ready for integration)

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL** - Relational database
- **XAMPP** - Local development environment

### Development Tools
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **Git** - Version control
- **npm** - Package management

## 📂 Project Structure

```
Manufacturing Company Management System/
├── frontend/                    # React TypeScript frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Header.tsx
│   │   │   │   ├── Sidebar.tsx
│   │   │   │   └── Footer.tsx
│   │   │   ├── auth/
│   │   │   │   └── AuthGuard.tsx
│   │   │   └── common/
│   │   │       ├── PermissionGuard.tsx
│   │   │       └── LoadingSpinner.tsx
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Inventory.tsx
│   │   │   └── PermissionManagement.tsx
│   │   ├── contexts/
│   │   │   └── AuthContext.tsx
│   │   ├── services/
│   │   │   ├── permissionService.ts
│   │   │   └── mockPermissionAPI.ts
│   │   ├── hooks/
│   │   │   └── usePermissions.ts
│   │   ├── config/
│   │   │   └── sidebarMenu.tsx
│   │   ├── App.tsx
│   │   └── index.tsx
│   ├── package.json
│   └── Dockerfile
├── backend/                     # Node.js Express backend
│   ├── server.js
│   ├── package.json
│   └── Dockerfile
├── database/                    # Database setup and migrations
│   ├── init.sql
│   ├── sample_data.sql
│   └── schema/
├── docker-compose.yml
├── .gitignore
└── README.md
```

## 🚀 Features

### Dashboard
- **Real-time Analytics** - Production metrics, inventory status, order tracking
- **Visual Charts** - Weekly production reports, expense breakdowns
- **KPI Cards** - Today's production, pending orders, employee count
- **Status Monitoring** - Live production status, recent orders overview

### Production Management
- **Production Tracking** - Monitor daily production activities
- **Order Management** - Track orders from placement to delivery
- **Quality Control** - Production status with quality indicators
- **Resource Planning** - Raw material consumption tracking

### Inventory Management
- **Stock Monitoring** - Real-time inventory levels
- **Raw Material Tracking** - Monitor material usage and availability
- **Product Management** - Finished goods inventory
- **Low Stock Alerts** - Automated notifications for reorder points

### Employee Management
- **Role-Based Access Control (RBAC)** - Admin, Manager, Employee roles
- **Permission Management** - Granular access control
- **Employee Directory** - Staff information and statistics
- **Activity Tracking** - Monitor employee activities

### Financial Management
- **Expense Tracking** - Categorized expense management
- **Cost Analysis** - Production cost breakdowns
- **Revenue Monitoring** - Sales and income tracking
- **Financial Reports** - Comprehensive financial analytics

## 🔐 Security Features

### Authentication & Authorization
- **JWT-based Authentication** - Secure token-based auth
- **Role-Based Permissions** - Three-tier access control
- **Session Management** - Secure session handling
- **Route Protection** - Protected routes based on permissions

### Permission System
- **Module-based Access** - Granular module permissions
- **Database-driven Permissions** - Dynamic permission management
- **Permission Caching** - Optimized permission checks
- **Admin Interface** - Easy permission management UI

## 💾 Database Schema

### Core Tables
- **users** - User authentication and basic info
- **user_permissions** - Role-based access control
- **employees** - Employee detailed information
- **production_track** - Production activity tracking
- **preorders** - Customer orders management
- **deliveries** - Order delivery tracking
- **product_usage** - Raw material consumption
- **credits** - Revenue and income records
- **debits** - Expenses and costs

### Key Relationships
- Users have roles (admin, manager, employee)
- Orders link to production and deliveries
- Production tracks material usage
- Financial records tie to orders and operations

## 🏃‍♂️ Getting Started

### Prerequisites
- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MySQL** (v8.0 or higher)
- **XAMPP** (for local development)
- **Docker** (optional, for containerized deployment)

### Local Development Setup

1. **Clone the Repository**
   ```bash
   git clone https://github.com/yourusername/manufacturing-management-system.git
   cd manufacturing-management-system
   ```

2. **Database Setup**
   ```bash
   # Start XAMPP MySQL service
   # Open phpMyAdmin or MySQL CLI
   mysql -u root -p
   
   # Create database
   CREATE DATABASE MC_Management_System;
   
   # Import schema and sample data
   mysql -u root -p MC_Management_System < database/init.sql
   mysql -u root -p MC_Management_System < database/sample_data.sql
   ```

3. **Backend Setup**
   ```bash
   cd backend
   npm install
   npm start
   # Server runs on http://localhost:5000
   ```

4. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm start
   # React app runs on http://localhost:3000
   ```

### Docker Deployment

1. **Using Docker Compose**
   ```bash
   docker-compose up --build
   ```

2. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Database: localhost:3306

## 🔧 Configuration

### Environment Variables

Create `.env` files in respective directories:

**Backend (.env)**
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=MC_Management_System
JWT_SECRET=your_secret_key
NODE_ENV=development
```

**Frontend (.env)**
```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_APP_NAME=MCMS
```

## 👥 User Roles & Permissions

### Admin
- Full system access
- User management
- Permission configuration
- System settings
- All module access

### Manager
- Production oversight
- Order management
- Inventory control
- Employee supervision
- Financial reports (read-only)

### Employee
- Limited dashboard access
- Stock viewing
- Basic production data
- Personal profile management

## 📊 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/profile` - Get user profile

### Dashboard
- `GET /api/dashboard/stats` - Dashboard statistics
- `GET /api/dashboard/charts` - Chart data

### Production
- `GET /api/production` - Production data
- `POST /api/production` - Create production record
- `PUT /api/production/:id` - Update production

### Orders
- `GET /api/orders` - List orders
- `POST /api/orders` - Create order
- `PUT /api/orders/:id` - Update order

### Inventory
- `GET /api/inventory` - Inventory items
- `POST /api/inventory` - Add inventory
- `PUT /api/inventory/:id` - Update inventory

## 🧪 Testing

### Frontend Testing
```bash
cd frontend
npm test
npm run test:coverage
```

### Backend Testing
```bash
cd backend
npm test
npm run test:integration
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow ESLint and Prettier configurations
- Write meaningful component and function names
- Add JSDoc comments for complex functions

### Git Workflow
- Use conventional commit messages
- Create feature branches for new functionality
- Ensure tests pass before merging
- Update documentation with changes

## 🐛 Known Issues

- Chart libraries need to be integrated for full visualization
- Real-time notifications system pending
- Mobile responsiveness needs optimization
- Advanced reporting features in development

## 🗺️ Roadmap

### Version 2.0
- [ ] Real-time notifications
- [ ] Advanced reporting dashboard
- [ ] Mobile application
- [ ] API rate limiting
- [ ] Advanced analytics

### Version 2.1
- [ ] Multi-language support
- [ ] Dark mode theme
- [ ] Export/Import functionality
- [ ] Advanced user management
- [ ] Audit logging

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Authors

- Adarsh M K - *Initial work* - [mkadarsh](https://github.com/mkadarsh)

## 🙏 Acknowledgments

- Material-UI team for the excellent component library
- React community for continuous support
- Node.js and Express.js communities
- MySQL documentation and community

## 📞 Support

For support, email adarshmk199@gmail.com or create an issue in the GitHub repository.

## 🔗 Links

- [Live Demo](https://your-demo-link.com) (if available)
- [Documentation](https://your-docs-link.com) (if available)
- [API Documentation](https://your-api-docs.com) (if available)

---

**Built with ❤️ for Manufacturing Excellence**