const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const placement = require('../models/Placement')

const createplacement = async (req, res) => {
    try {
        const placement = new Placement(req.body);
        await placement.save();
        res.status(201).json(placement);
    } catch (error) {
        res.status(400).json ({ message: error.message});
    }
};
const getPlacementGetAll = async (req, res) => {
    try {
        const placement = await Placement.find();
        res.status(200).json(placement);
    } catch (error) {
        res.status(500).json ({ message: error.message});
    }
};

module.exports = {createplacement,getPlacementGetAll};