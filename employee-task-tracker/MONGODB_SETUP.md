# MongoDB Setup Guide

The application has been converted from SQLite/Sequelize to MongoDB/Mongoose.

## Quick Start with Docker (Recommended)

The easiest way to run the application with MongoDB is using Docker Compose:

```bash
docker-compose up --build
```

This will:
- Start MongoDB container
- Start backend container (connected to MongoDB)
- Start frontend container
- Automatically seed the database

Access:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- MongoDB: localhost:27017

## Local Development Setup

### 1. Install MongoDB

#### Windows
Download and install from: https://www.mongodb.com/try/download/community

Or use Chocolatey:
```bash
choco install mongodb
```

#### Mac
```bash
brew tap mongodb/brew
brew install mongodb-community
```

#### Linux (Ubuntu/Debian)
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
```

### 2. Start MongoDB

#### Windows
MongoDB should start automatically as a service. If not:
```bash
net start MongoDB
```

#### Mac
```bash
brew services start mongodb-community
```

#### Linux
```bash
sudo systemctl start mongod
sudo systemctl enable mongod
```

### 3. Verify MongoDB is Running

```bash
# Check if MongoDB is listening on port 27017
netstat -an | findstr 27017  # Windows
lsof -i :27017               # Mac/Linux

# Or connect with mongo shell
mongosh
```

### 4. Setup Backend

```bash
cd backend
npm install
npm run seed
npm run dev
```

### 5. Setup Frontend

```bash
cd frontend
npm install
npm run dev
```

## MongoDB Atlas (Cloud - Production)

For production deployment, use MongoDB Atlas:

### 1. Create Account
Go to https://www.mongodb.com/cloud/atlas and sign up

### 2. Create Cluster
- Choose free tier (M0)
- Select region closest to your users
- Create cluster (takes 3-5 minutes)

### 3. Setup Database Access
- Database Access → Add New Database User
- Choose password authentication
- Save username and password

### 4. Setup Network Access
- Network Access → Add IP Address
- Choose "Allow Access from Anywhere" (0.0.0.0/0) for development
- Or add your specific IP

### 5. Get Connection String
- Clusters → Connect → Connect your application
- Copy connection string
- Replace `<password>` with your database user password

### 6. Update Environment Variables

```bash
# backend/.env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/employee_tracker?retryWrites=true&w=majority
```

### 7. Deploy
Follow DEPLOYMENT.md for Railway, Render, or other platforms

## Environment Variables

### Development (.env)
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/employee_tracker
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN=7d
```

### Production (.env)
```env
PORT=5000
NODE_ENV=production
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/employee_tracker?retryWrites=true&w=majority
JWT_SECRET=your-strong-production-secret
JWT_EXPIRES_IN=7d
```

### Docker (.env)
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://mongo:27017/employee_tracker
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
```

## Database Operations

### Seed Database
```bash
cd backend
npm run seed
```

This will:
- Clear existing data
- Create 4 employees
- Create 8 tasks

### Clear Database
```bash
# Using mongosh
mongosh
use employee_tracker
db.employees.deleteMany({})
db.tasks.deleteMany({})
```

### View Data
```bash
# Using mongosh
mongosh
use employee_tracker
db.employees.find().pretty()
db.tasks.find().pretty()
```

### Backup Database
```bash
mongodump --db employee_tracker --out ./backup
```

### Restore Database
```bash
mongorestore --db employee_tracker ./backup/employee_tracker
```

## MongoDB GUI Tools

### MongoDB Compass (Official)
Download: https://www.mongodb.com/products/compass

Connection string: `mongodb://localhost:27017`

### Studio 3T
Download: https://studio3t.com/

### Robo 3T
Download: https://robomongo.org/

## Troubleshooting

### MongoDB not starting
```bash
# Windows
net start MongoDB

# Mac
brew services restart mongodb-community

# Linux
sudo systemctl restart mongod
```

### Connection refused
- Check if MongoDB is running
- Verify port 27017 is not blocked
- Check MONGO_URI in .env file

### Authentication failed
- Verify username and password
- Check MongoDB Atlas IP whitelist
- Ensure connection string is correct

### Database not found
- MongoDB creates databases automatically
- Run `npm run seed` to populate data

## Migration from SQLite

The application has been fully migrated from SQLite/Sequelize to MongoDB/Mongoose:

### Changes Made:
- ✅ Replaced Sequelize with Mongoose
- ✅ Updated all models (Employee, Task)
- ✅ Updated all routes and controllers
- ✅ Updated database configuration
- ✅ Updated seed script
- ✅ Updated tests
- ✅ Updated Docker Compose with MongoDB service
- ✅ Updated environment variables

### Key Differences:
- **IDs**: Changed from integer `id` to ObjectId `_id`
- **Relationships**: Using ObjectId references instead of foreign keys
- **Queries**: Using Mongoose query syntax
- **Validation**: Using Mongoose schema validation
- **No Migrations**: MongoDB is schema-less, no migration files needed

## Testing

### Run Tests
```bash
cd backend
npm test
```

Tests require MongoDB to be running on localhost:27017

### Test with Docker
```bash
docker-compose up -d mongo
cd backend
npm test
docker-compose down
```

## Performance Tips

### Indexes
The application automatically creates indexes on:
- Employee email (unique)
- Task assigneeId (for faster lookups)

### Connection Pooling
Mongoose handles connection pooling automatically.

### Query Optimization
- Use `.select()` to limit returned fields
- Use `.lean()` for read-only queries
- Use `.populate()` carefully to avoid N+1 queries

## Security

### Production Checklist
- [ ] Use MongoDB Atlas or managed MongoDB service
- [ ] Enable authentication
- [ ] Use strong passwords
- [ ] Whitelist specific IPs
- [ ] Enable SSL/TLS
- [ ] Regular backups
- [ ] Monitor database access
- [ ] Keep MongoDB updated

## Resources

- MongoDB Documentation: https://docs.mongodb.com/
- Mongoose Documentation: https://mongoosejs.com/
- MongoDB University: https://university.mongodb.com/
- MongoDB Atlas: https://www.mongodb.com/cloud/atlas

---

**Need Help?**
- Check if MongoDB is running: `mongosh`
- View logs: `tail -f /var/log/mongodb/mongod.log` (Linux)
- Check connection: Test with MongoDB Compass
- Verify environment variables in `.env`
