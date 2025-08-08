const express = require('express');
const router = express.Router();
const placement = require('../models/Placement');
const PlacementController=require('../Controllers/placementContollers');

router.post('/createPlacement',placementController.createplacement);
router.get('/getsPlacementAll',placementController.getPlacementGetAll);

module.exports = router;