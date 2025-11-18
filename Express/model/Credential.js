import mongoose from 'mongoose';

const credentialSchema = new mongoose.Schema({
  url: String,
  username: String,
  password: String
});

export default mongoose.model('credentials', credentialSchema);