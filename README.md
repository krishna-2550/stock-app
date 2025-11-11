# GPS Management App

A comprehensive GPS Management System with features for managing GPS devices, SIM cards, software, customers, purchases, service calls, and renewals.

## Features

### 📱 Main Modules

1. **GPS Stock Management**
   - Add, view, edit, and delete GPS devices
   - Track device status (available, sold, defective)
   - Assign devices to customers
   - Stock summary and statistics

2. **SIM Card Management**
   - Add SIM card details (number, operator, activation/expiry dates)
   - Track SIM status (active, expired, inactive)
   - Automatic expiry checking
   - Renewal reminders

3. **Software Management**
   - Manage GPS tracking software versions
   - Track installation logs
   - Assign software to devices

4. **User Account Management**
   - Customer details (name, phone, email, vehicle info)
   - Link GPS devices to customers
   - Track renewal and support records
   - Search functionality

5. **Purchase History**
   - Record purchases with device, SIM, and customer details
   - Track payment status
   - Automatic invoice number generation
   - Purchase history tracking

6. **Service Call Management**
   - Log customer complaints and service requests
   - Track issue status (pending, in-progress, completed, cancelled)
   - Assign to technicians
   - Priority levels (low, medium, high, urgent)

7. **Renewal Management**
   - View upcoming SIM renewals
   - Track expired SIMs
   - User renewal records
   - Configurable renewal period (7, 15, 30, 60, 90 days)

8. **Admin Dashboard**
   - Overview statistics
   - Quick actions
   - Real-time data visualization

## Tech Stack

- **Frontend**: React.js
- **Backend**: Node.js + Express.js
- **Database**: MongoDB with Mongoose
- **Styling**: Custom CSS with modern UI

## Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Setup Instructions

1. **Clone or navigate to the project directory**
   ```bash
   cd /Users/krishnadandekar/Desktop/app
   ```

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```
   
   Or install separately:
   ```bash
   # Root dependencies
   npm install
   
   # Backend dependencies
   cd backend
   npm install
   
   # Frontend dependencies
   cd ../frontend
   npm install
   ```

3. **Configure MongoDB**
   
   Create a `.env` file in the `backend` directory:
   ```bash
   cd backend
   cp .env.example .env
   ```
   
   Edit `.env` and set your MongoDB connection string:
   ```
   MONGODB_URI=mongodb://localhost:27017/gps-management
   PORT=5000
   JWT_SECRET=your-secret-key-here
   ```

4. **Start MongoDB** (if running locally)
   ```bash
   mongod
   ```

5. **Run the application**
   
   From the root directory, run both backend and frontend:
   ```bash
   npm run dev
   ```
   
   Or run separately:
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm run dev
   
   # Terminal 2 - Frontend
   cd frontend
   npm start
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## API Endpoints

### GPS Devices
- `GET /api/gps` - Get all devices
- `GET /api/gps/:id` - Get device by ID
- `POST /api/gps` - Create new device
- `PUT /api/gps/:id` - Update device
- `DELETE /api/gps/:id` - Delete device
- `GET /api/gps/stock/summary` - Get stock summary

### SIM Cards
- `GET /api/sim` - Get all SIM cards
- `GET /api/sim/:id` - Get SIM by ID
- `POST /api/sim` - Create new SIM
- `PUT /api/sim/:id` - Update SIM
- `DELETE /api/sim/:id` - Delete SIM
- `GET /api/sim/check/expired` - Check and update expired SIMs

### Software
- `GET /api/software` - Get all software versions
- `GET /api/software/:id` - Get software by ID
- `POST /api/software` - Create new software
- `PUT /api/software/:id` - Update software
- `POST /api/software/:id/install` - Add installation log
- `DELETE /api/software/:id` - Delete software

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `GET /api/users/search/:query` - Search users

### Purchases
- `GET /api/purchases` - Get all purchases
- `GET /api/purchases/:id` - Get purchase by ID
- `POST /api/purchases` - Create new purchase
- `PUT /api/purchases/:id` - Update purchase
- `DELETE /api/purchases/:id` - Delete purchase

### Service Calls
- `GET /api/service-calls` - Get all service calls
- `GET /api/service-calls/:id` - Get service call by ID
- `POST /api/service-calls` - Create new service call
- `PUT /api/service-calls/:id` - Update service call
- `DELETE /api/service-calls/:id` - Delete service call

### Renewals
- `GET /api/renewals/upcoming` - Get upcoming renewals
- `GET /api/renewals/expired` - Get expired SIMs
- `POST /api/renewals/user/:userId` - Add renewal record

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

## Project Structure

```
app/
├── backend/
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── server.js        # Express server
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/      # Page components
│   │   ├── services/   # API services
│   │   └── App.js
│   └── package.json
└── package.json
```

## Usage

1. **Add GPS Devices**: Navigate to GPS Stock and click "Add New Device"
2. **Manage SIM Cards**: Go to SIM Cards section to add and track SIMs
3. **Create Users**: Add customer accounts in the Users section
4. **Record Purchases**: Link devices, SIMs, and customers in Purchases
5. **Track Service Calls**: Log and manage customer service requests
6. **Monitor Renewals**: Check the Renewals page for upcoming and expired SIMs
7. **View Dashboard**: See overview statistics on the main dashboard

## Features in Detail

### Status Tracking
- GPS devices: available, sold, defective
- SIM cards: active, expired, inactive
- Service calls: pending, in-progress, completed, cancelled
- Payment status: pending, paid, partial

### Automatic Features
- Invoice number generation for purchases
- Automatic device status update on purchase
- SIM expiry checking
- Renewal reminders

### Search & Filter
- Filter devices by status
- Filter SIMs by status
- Filter service calls by status
- Search users by name, phone, or email

## Future Enhancements

- User authentication and authorization
- Export reports (Excel/PDF)
- Email notifications for renewals
- Advanced analytics and charts
- Mobile app version
- Multi-language support

## License

MIT

## Support

For issues or questions, please check the code comments or create an issue in the repository.

