const express = require("express") ; 
const sequelize = require("./config/db");
const dotenv = require("dotenv") ;

dotenv.config() ; 
const app = express() ; 

app.use(express.json()) ; // middleware like req comes with json body 

const authRoutes = require("./routes/auth") ;
app.use("/api/auth",authRoutes) ;

// Connect to MySQL
sequelize.authenticate()
  .then(() => {
    console.log("✅ MySQL Connected...");
    return sequelize.sync(); // creates tables if not exist
  })
  .then(() => console.log("✅ Tables synced"))
  .catch(err => console.log("❌ DB Error:", err));

const PORT = process.env.PORT || 5000 ;
app.listen(PORT , () => console.log(`Server running on port ${PORT}`)) ;