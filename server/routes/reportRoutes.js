const express = require('express');
const Report = require('../models/Report');
const auth = require('../middleware/auth');
const router = express.Router();

// Create new report
router.post('/', auth, async (req, res) => {
    try {
        const reportData = { ...req.body, userId: req.userId };
        // Assuming location is sent as { lat, lng }
        if (req.body.lat && req.body.lng) {
            reportData.location = {
                type: 'Point',
                coordinates: [Number(req.body.lng), Number(req.body.lat)]
            };
        }

        const report = new Report(reportData);
        await report.save();

        res.status(201).json(report);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get user's reports
router.get('/my-reports', auth, async (req, res) => {
    try {
        const reports = await Report.find({ userId: req.userId }).sort({ createdAt: -1 });
        res.json(reports);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Basic Match Search
router.get('/matches/:reportId', auth, async (req, res) => {
    try {
        const report = await Report.findById(req.params.reportId);
        if (!report) return res.status(404).json({ message: 'Report not found' });

        // Find opposite type
        const targetType = report.type === 'lost' ? 'found' : 'lost';

        // Base query: opposite type, same category, open status
        // and within 25km radius if location exists
        const matchPipeline = [];

        if (report.location && report.location.coordinates) {
            matchPipeline.push({
                $geoNear: {
                    near: { type: 'Point', coordinates: report.location.coordinates },
                    distanceField: 'distance',
                    maxDistance: 25000, // 25 km in meters
                    spherical: true
                }
            });
        }

        // Add match criteria
        matchPipeline.push({
            $match: {
                type: targetType,
                category: report.category,
                status: 'open'
            }
        });

        // Add time filter (e.g., within 14 days)
        const fourteenDaysMs = 14 * 24 * 60 * 60 * 1000;
        const timeLostOrFound = new Date(report.timeLostOrFound).getTime();

        matchPipeline.push({
            $match: {
                timeLostOrFound: {
                    $gte: new Date(timeLostOrFound - fourteenDaysMs),
                    $lte: new Date(timeLostOrFound + fourteenDaysMs)
                }
            }
        });

        const matches = await Report.aggregate(matchPipeline);
        res.json(matches);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
