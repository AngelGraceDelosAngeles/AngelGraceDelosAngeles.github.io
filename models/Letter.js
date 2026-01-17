const mongoose = require('mongoose');
const LetterSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    recipientEmail: String,
    message: String,
    signature: String,
    sendDate: Date,
    isSent: { type: Boolean, default: false }
});

module.exports = mongoose.model('Letter', LetterSchema);