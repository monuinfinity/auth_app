const mongoose = require('mongoose');
let MongoMemoryServer;

try {
  MongoMemoryServer = require('mongodb-memory-server').MongoMemoryServer;
} catch (e) {
}

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 5000
        });
        console.log('MongoDB Connected...');
    } catch (err) {
        console.error('Local MongoDB connection failed:', err.message);
        
        if (MongoMemoryServer) {
            console.log('Attempting to start In-Memory MongoDB...');
            try {
                const mongod = await MongoMemoryServer.create();
                const uri = mongod.getUri();
                await mongoose.connect(uri);
                console.log(`In-Memory MongoDB Connected at ${uri}`);
            } catch (memErr) {
                 console.error('In-Memory MongoDB failed:', memErr.message);
                 process.exit(1);
            }
        } else {
             process.exit(1);
        }
    }
};

module.exports = connectDB;
