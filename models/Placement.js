const mongoose = require('mongoose');

const placementcel = new mongoose.Schema({
    studentname: { type: String, required: true },
    age: { type: Number, required: true },
    email: { type: String, required: true, unique: true},
    course: { type: String, required: true},
    enrollmentDate: { type: string, required: true},
    isActive: { type:Boolean, default: true}
});
const placement = mongoose.model('placement',placementcel);
module.exports = mongoose.model('placement',placementcel);