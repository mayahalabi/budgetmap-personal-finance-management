# 💸 BudgetMap – Personal Finance Manager

BudgetMap is a full-stack personal finance application built with **Node.js**, **Express**, **PostgreSQL**, and a **React frontend**.  
It helps users manage budgets, categories, transactions, goals, notifications, reports, and personal settings with a clean and secure system.

---

## 🚀 Features

### ✅ Authentication
- Register, login, logout  
- JWT-based authentication  
- Change password  
- Avatar selection  
- Secure protected routes  

### ✅ Categories
- Create categories  
- Edit or delete them  
- Search categories  
- Load only the categories of the logged-in user  

### ✅ Budgets
- Create monthly budgets  
- Update and delete budgets  
- Search budgets  
- Retrieve all budgets for the logged-in user  

### ✅ Transactions
- Income & Expense support  
- CRUD operations  
- Search transactions  
- Spending by category  
- Sends email + notification on creation  

### ✅ Goals
- Create savings goals  
- Update goals  
- Track progress  
- Email + notification when a new goal is created  

### ✅ Notifications
- Automatically created after goal/transaction  
- Fetch notifications per user  
- View unread notifications  

### ✅ Dashboard
Dynamic dashboard displaying:  
- Total income  
- Total expenses  
- Remaining budget  
- Spending by category (chart)  
- Monthly income vs expense trends  
- Goal progress  

### ✅ Reports
- Export monthly CSV containing budgets, transactions, and goals  

### ✅ Contact Form
- Users can send messages directly to admin email using Nodemailer  

---

## ⚙️ Installation & Setup

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd midtermProject
```

### 2. Backend Setup

#### Install backend dependencies
```bash
cd api
npm install
```

#### Configure environment variables
Create a `.env` file in the `api` folder:
```env
PORT=4000
DATABASE_URL=postgresql://username:password@localhost:5432/budgetmap
JWT_SECRET=your-secret-key
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-email-password
```

#### Run backend
```bash
npm run dev
```

### 3. Frontend Setup

#### Install frontend dependencies
```bash
cd ../frontend
npm install
```

#### Run frontend
```bash
npm start
```

---

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user profile
- `DELETE /api/users/:id` - Delete user

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Budgets
- `GET /api/budgets` - Get all budgets
- `POST /api/budgets` - Create budget
- `PUT /api/budgets/:id` - Update budget
- `DELETE /api/budgets/:id` - Delete budget

### Transactions
- `GET /api/transactions` - Get all transactions
- `POST /api/transactions` - Create transaction
- `PUT /api/transactions/:id` - Update transaction
- `DELETE /api/transactions/:id` - Delete transaction

### Goals
- `GET /api/goals` - Get all goals
- `POST /api/goals` - Create goal
- `PUT /api/goals/:id` - Update goal
- `DELETE /api/goals/:id` - Delete goal

### Notifications
- `GET /api/notifications/user/:userId` - Get user notifications
- `PUT /api/notifications/:id/read` - Mark notification as read

### Dashboard
- `GET /api/dashboard?user_id=1` - Get dashboard data

### Reports
- `GET /api/reports/monthly?user_id=1&year=2025&month=01` - Export monthly report

### Contact
- `POST /api/contact` - Send contact message

---

## 🏃 Run the Full App

1. **Start backend server**
   ```bash
   cd api
   npm run dev
   ```

2. **Start frontend application**
   ```bash
   cd frontend
   npm start
   ```

3. **Access the application**
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:4000`

4. **Usage Flow**
   - Sign up or log in
   - Add categories → budgets → transactions → goals
   - Dashboard updates automatically
   - Export reports or view notifications

---

## 🛠️ Technologies Used

### Backend
- Node.js
- Express.js
- PostgreSQL
- JSON Web Tokens (JWT)
- Nodemailer
- express-validator

### Frontend
- React
- React Router
- Axios
- CSS3

---

## 📝 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

Created as a personal finance management solution for tracking budgets, expenses, and financial goals.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

## ⭐ Show your support

Give a ⭐️ if this project helped you!