const mongoose = require ('mongoose')

const userData = new mongoose.Schema({
     email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, "Please use a valid email"]
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: [6, "Password must be at least 6 characters"]
    }
})
const User = mongoose.model ("User",userData)
module.exports =User