const express = require("express");
const router = express.Router();
const Report = require("../Models/Report");

// CREATE report
router.post("/", async (req, res) => {
  try {
    const report = await Report.create(req.body);
    res.status(201).json(report);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get("/stats", async (req, res) => {
  try {
    const totalDisasters = await Report.countDocuments();

    const totalDisastersResponded = await Report.countDocuments({
      status: "RESPONDED",
    });

    const totalPending = await Report.countDocuments({
      status: "PENDING",
    });

    const cities = await Report.distinct("location");
    const totalCities = cities.length;

    res.status(200).json({
      totalDisasters,
      totalDisastersResponded,
      totalPending,
      totalCities,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET all reports
router.get("/", async (req, res) => {
  const reports = await Report.find().sort({ createdAt: -1 });
  res.json({
    reports,
  });
});

// GET single report
router.get("/:id", async (req, res) => {
  const report = await Report.findById(req.params.id);
  res.json(report);
});

// Update report
// CREATE report
router.put("/:id", async (req, res) => {
  try {
    const report = await Report.findByIdAndUpdate(req.params.id, req.body);

    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    res.status(201).json(report);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

//
router.delete("/:id", async (req, res) => {
  try {
    await Report.findByIdAndDelete(req.params.id);
    res.json({ message: "Report deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
