const Grievance = require("../models/Grievance");

// ADD
exports.createGrievance = async (req, res) => {
  try {
    const grievance = await Grievance.create({
      ...req.body,
      student: req.user,
    });

    res.json(grievance);
  } catch (err) {
    res.status(500).json({ msg: "Error creating grievance" });
  }
};

// GET ALL
exports.getGrievances = async (req, res) => {
  const data = await Grievance.find().populate("student", "name email");
  res.json(data);
};

// GET ONE
exports.getGrievanceById = async (req, res) => {
  const data = await Grievance.findById(req.params.id);
  res.json(data);
};

// UPDATE
exports.updateGrievance = async (req, res) => {
  const data = await Grievance.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(data);
};

// DELETE
exports.deleteGrievance = async (req, res) => {
  await Grievance.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
};