# Full Stack Project Structure Example

```
my-fullstack-app/
│
├── backend/                          # Backend API server
│   ├── src/
│   │   ├── controllers/              # Request handlers
│   │   │   ├── userController.js
│   │   │   └── productController.js
│   │   ├── models/                   # Database models
│   │   │   ├── User.js
│   │   │   └── Product.js
│   │   ├── routes/                   # API routes
│   │   │   ├── userRoutes.js
│   │   │   └── productRoutes.js
│   │   ├── middleware/               # Custom middleware
│   │   │   ├── auth.js
│   │   │   └── errorHandler.js
│   │   ├── config/                   # Configuration files
│   │   │   ├── database.js
│   │   │   └── env.js
│   │   ├── utils/                    # Helper functions
│   │   │   └── helpers.js
│   │   └── server.js                 # Main server file
│   ├── tests/                        # Backend tests
│   │   └── user.test.js
│   ├── package.json
│   └── .env                          # Environment variables
│
├── frontend/                         # Frontend application
│   ├── public/
│   │   ├── index.html
│   │   └── favicon.ico
│   ├── src/
│   │   ├── components/               # React/Vue components
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── ProductCard.jsx
│   │   ├── pages/                   # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Products.jsx
│   │   ├── services/                # API calls
│   │   │   └── api.js
│   │   ├── context/                 # State management (React Context)
│   │   │   └── AuthContext.jsx
│   │   ├── hooks/                   # Custom hooks
│   │   │   └── useAuth.js
│   │   ├── utils/                   # Frontend utilities
│   │   │   └── helpers.js
│   │   ├── styles/                  # CSS/SCSS files
│   │   │   └── App.css
│   │   ├── App.jsx                   # Main app component
│   │   └── index.js                 # Entry point
│   ├── package.json
│   └── vite.config.js               # or webpack.config.js
│
├── database/                         # Database files (if using SQLite)
│   └── schema.sql                   # Database schema
│
├── .gitignore
├── README.md
└── docker-compose.yml               # Optional: for containerization

```
