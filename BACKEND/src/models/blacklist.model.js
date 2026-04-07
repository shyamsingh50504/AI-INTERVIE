const mongoose = require("mongoose");

const blacklistSchema = new mongoose.Schema({   
    token: {
        type: String,
        required: true,
    },
    expiresAt: {
        type: Date,
        required: true,
    },
});

// TTL Index (auto delete expired tokens)
blacklistSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const blacklistModel = mongoose.model("Blacklist", blacklistSchema);
module.exports = blacklistModel;