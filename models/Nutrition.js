const mongoose = require('mongoose');

const nutritionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: String, required: true },
    meal: { type: String, required: true },
    food: { type: String, required: true },
    calories: { type: Number, required: true },
    protein: { type: Number, default: 0 },
    carbs: { type: Number, default: 0 },
    fat: { type: Number, default: 0 },
    notes: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Nutrition', nutritionSchema);
