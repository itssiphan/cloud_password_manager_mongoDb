import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import Credential from './model/Credential.js';

const port = 3000;
const app = express();

app.use(express.json());
app.use(cors());

function initDatabase() {
  return mongoose.connect('mongodb://localhost:27017/SavedPassword')
    .then(() => console.log("MongoDB Connected Successfully!"))
    .catch(error => {
      console.error("MongoDB Connection Failed:", error);
      process.exit(1);
    });
}

initDatabase().then(() => {
  app.get('/', (req, res) => {
    Credential.find({})
      .then(data => res.json(data || [])) 
      .catch(error => {
        console.error("GET Error:", error);
        res.status(500).json({ error: "Server Error" });
      });
  });

  app.post('/insert_password', (req, res) => {
    Credential.create(req.body)
      .then(savedData => {
        res.json({ 
          success: true,
          message: "Password inserted!", 
          data: savedData 
        });
      })
      .catch(error => {
        console.error("INSERT Error:", error);
        res.status(500).json({ 
          success: false, 
          error: "Server Error" 
        });
      });
  });

  app.put('/update_password', (req, res) => {
    const { id, ...updateData } = req.body;
    
    Credential.findByIdAndUpdate(id, updateData, { new: true })
      .then(updatedData => {
        if (!updatedData) {
          return res.status(404).json({ 
            success: false, 
            message: "Password not found" 
          });
        }
        res.json({ 
          success: true,
          message: "Password updated!", 
          data: updatedData 
        });
      })
      .catch(error => {
        console.error("UPDATE Error:", error);
        res.status(500).json({ 
          success: false, 
          error: "Server Error" 
        });
      });
  });

  app.delete('/delete_password', (req, res) => {
    const { id } = req.body;
    
    Credential.findByIdAndDelete(id)
      .then(deletedData => {
        if (!deletedData) {
          return res.status(404).json({ 
            success: false, 
            message: "Password not found" 
          });
        }
        res.json({ 
          success: true, 
          message: "Password deleted!",
          id: id 
        });
      })
      .catch(error => {
        console.error("DELETE Error:", error);
        res.status(500).json({ 
          success: false, 
          error: "Server Error" 
        });
      });
  });

  app.delete('/clear_database', (req, res) => {
    Credential.deleteMany({})
      .then(result => {
        res.json({ 
          success: true, 
          message: "All passwords deleted!",
          deletedCount: result.deletedCount 
        });
      })
      .catch(error => {
        console.error("CLEAR Error:", error);
        res.status(500).json({ 
          success: false, 
          error: "Server Error" 
        });
      });
  });

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });

}).catch(error => {
  console.log("Server cannot start due to database connection issue");
});