# How to View Data in MongoDB Compass

## 📊 Step-by-Step Guide

### **Step 1: Install MongoDB Compass**

If you don't have it installed:

**macOS:**
```bash
brew install --cask mongodb-compass
```

**Or download from:**
https://www.mongodb.com/try/download/compass

---

### **Step 2: Connect to Your Database**

1. **Open MongoDB Compass**

2. **Connection String:**
   - In the connection field, enter:
   ```
   mongodb://localhost:27017
   ```
   - Or click "Fill in connection fields individually" and enter:
     - Host: `localhost`
     - Port: `27017`

3. **Click "Connect"**

---

### **Step 3: Select Your Database**

1. In the left sidebar, you'll see databases
2. Click on: **`gps-management`** (your app's database)
3. You'll see all collections (tables)

---

### **Step 4: View Collections**

You'll see these collections (tables):

#### **1. gps (GPS Devices)**
- Contains all GPS devices
- Fields: `deviceId`, `model`, `manufacturer`, `status`, `assignedTo`, etc.

#### **2. sims (SIM Cards)**
- Contains all SIM cards
- Fields: `simNumber`, `operator`, `activationDate`, `expiryDate`, `status`, etc.

#### **3. software (Software Versions)**
- Contains software versions
- Fields: `version`, `name`, `releaseDate`, `installationLogs`, etc.

#### **4. users (Customers)**
- Contains all customer/user accounts
- Fields: `name`, `phone`, `email`, `vehicleInfo`, `gpsDevices`, etc.

#### **5. purchases (Purchase Records)**
- Contains all purchase transactions
- Fields: `purchaseDate`, `customer`, `gpsDevice`, `simCard`, `amount`, etc.

#### **6. servicecalls (Service Calls)**
- Contains customer service requests
- Fields: `customer`, `issue`, `status`, `priority`, `assignedTo`, etc.

---

### **Step 5: View Data**

1. **Click on any collection** (e.g., `gps`)
2. You'll see:
   - **Documents tab**: All records in table format
   - **Schema tab**: Structure of the data
   - **Indexes tab**: Database indexes

3. **To see a specific document:**
   - Click on any document row
   - It will expand showing all fields in JSON format

---

### **Step 6: Filter and Search**

1. **Use the filter bar** at the top
2. **Example filters:**
   ```
   { "status": "available" }
   ```
   - Shows only available GPS devices
   
   ```
   { "status": "active" }
   ```
   - Shows only active SIM cards

3. **Search:**
   - Use the search box to find specific values
   - Example: Search for a device ID or customer name

---

### **Step 7: Add Sample Data (For Testing)**

If you want to see data in Compass, add some through the app first:

1. **Open your app** at http://localhost:3000
2. **Add a GPS device:**
   - Go to "GPS Stock" → "+ Add New Device"
   - Fill in details and save
3. **Add a SIM card:**
   - Go to "SIM Cards" → "+ Add New SIM"
   - Fill in details and save
4. **Add a user:**
   - Go to "Users" → "+ Add New User"
   - Fill in customer details and save
5. **Refresh MongoDB Compass** → You'll see the new data!

---

## 🔍 Example: Viewing GPS Devices

1. Click on **`gps`** collection
2. You'll see documents like:
   ```json
   {
     "_id": ObjectId("..."),
     "deviceId": "GPS-2024-001",
     "model": "GT-500 Pro",
     "manufacturer": "TechGPS",
     "status": "available",
     "purchaseDate": ISODate("2024-01-15T..."),
     "createdAt": ISODate("2024-01-15T..."),
     "updatedAt": ISODate("2024-01-15T...")
   }
   ```

---

## 🔍 Example: Viewing Users with Devices

1. Click on **`users`** collection
2. You'll see documents like:
   ```json
   {
     "_id": ObjectId("..."),
     "name": "Rajesh Kumar",
     "phone": "9876543210",
     "email": "rajesh@email.com",
     "vehicleInfo": {
       "vehicleNumber": "MH-12-AB-1234",
       "vehicleType": "Car"
     },
     "gpsDevices": [
       ObjectId("...")  // Reference to GPS device
     ],
     "createdAt": ISODate("2024-01-20T...")
   }
   ```

---

## 🔍 Example: Viewing Purchases

1. Click on **`purchases`** collection
2. You'll see documents like:
   ```json
   {
     "_id": ObjectId("..."),
     "purchaseDate": ISODate("2024-01-20T..."),
     "customer": ObjectId("..."),  // Reference to user
     "gpsDevice": ObjectId("..."),  // Reference to GPS
     "simCard": ObjectId("..."),    // Reference to SIM
     "amount": 5000,
     "paymentStatus": "paid",
     "invoiceNumber": "INV-1705747200000-1"
   }
   ```

---

## 💡 Tips for Using MongoDB Compass

### **1. View Relationships:**
- When you see `ObjectId("...")`, it's a reference to another collection
- Click on it to see the referenced document (if available)

### **2. Edit Data:**
- Click on any document
- Click "Edit Document" button
- Modify JSON and save
- ⚠️ Be careful! Changes are permanent

### **3. Delete Data:**
- Click on a document
- Click "Delete Document" button
- Confirm deletion

### **4. Export Data:**
- Select documents
- Click "Export Collection"
- Choose format (JSON, CSV)

### **5. Import Data:**
- Click "Add Data" → "Import File"
- Select JSON or CSV file

---

## 🎯 Quick Connection Summary

**Connection String:**
```
mongodb://localhost:27017
```

**Database Name:**
```
gps-management
```

**Collections to Explore:**
- `gps` - GPS devices
- `sims` - SIM cards  
- `software` - Software versions
- `users` - Customers
- `purchases` - Sales records
- `servicecalls` - Service requests

---

## 🔧 Troubleshooting

### **Can't Connect?**
1. Make sure MongoDB is running:
   ```bash
   mongod
   ```
   Or check if it's running:
   ```bash
   brew services list | grep mongodb
   ```

2. Check if MongoDB is on port 27017:
   ```bash
   lsof -i:27017
   ```

### **Database Not Showing?**
- If `gps-management` doesn't appear, it means no data has been added yet
- Add some data through the app first
- MongoDB creates databases when first document is inserted

### **Collections Empty?**
- Add data through the web app first
- Then refresh Compass to see the data

---

## 📊 What You'll See After Adding Data

Once you add data through the app:

1. **GPS Stock** → Shows in `gps` collection
2. **SIM Cards** → Shows in `sims` collection
3. **Users** → Shows in `users` collection
4. **Purchases** → Shows in `purchases` collection
5. **Service Calls** → Shows in `servicecalls` collection

All data is stored in MongoDB and visible in Compass!

