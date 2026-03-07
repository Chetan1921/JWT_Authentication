const mongoose = require("mongoose");
const sql = require("mssql");

const config = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,   // machine name only
    database: process.env.DB_DATABASE,
  
    options: {
      encrypt: false,
      trustServerCertificate: true
    },
  
    pool: {
      max: 10,
      min: 0,
      idleTimeoutMillis: 30000
    },
  
    port: 1433
  };

const ConnectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
  } catch (ex) {
    console.log(ex.message);
    process.exit(1);
  }
};

const ConnectMSSQL = async () => {
  try {
    await sql.connect(config);
    console.log("Connected to MSSQL");
  } catch (ex) {
    console.error(ex.message);
    process.exit(1);
  }
};

module.exports = { ConnectDB, ConnectMSSQL };