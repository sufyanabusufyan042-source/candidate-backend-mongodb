import Candidate from "../models/Candidate.js";

// GET /api/candidates?search=&status=&location=&page=&limit=
export async function getCandidates(req, res) {
  try {
    const { search, status, location, page = 1, limit = 10 } = req.query;

    const query = {};

    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: "i" } },
        { skills: { $regex: search, $options: "i" } },
      ];
    }

    if (status) {
      query.status = status;
    }

    if (location) {
      query.location = { $regex: location, $options: "i" };
    }

    const pageNum = Number(page) || 1;
    const limitNum = Number(limit) || 10;
    const skip = (pageNum - 1) * limitNum;

    const [candidates, total] = await Promise.all([
      Candidate.find(query).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      Candidate.countDocuments(query),
    ]);

    res.json({
      candidates,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum),
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch candidates", error: err.message });
  }
}

// GET /api/candidates/:id
export async function getCandidateById(req, res) {
  try {
    const candidate = await Candidate.findById(req.params.id);
    if (!candidate) {
      return res.status(404).json({ message: "Candidate not found" });
    }
    res.json(candidate);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch candidate", error: err.message });
  }
}

// POST /api/candidates
export async function createCandidate(req, res) {
  try {
    const candidate = await Candidate.create(req.body);
    res.status(201).json(candidate);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: "Validation failed", error: err.message });
    }
    res.status(500).json({ message: "Failed to create candidate", error: err.message });
  }
}

// PUT /api/candidates/:id
export async function updateCandidate(req, res) {
  try {
    const candidate = await Candidate.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!candidate) {
      return res.status(404).json({ message: "Candidate not found" });
    }
    res.json(candidate);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: "Validation failed", error: err.message });
    }
    res.status(500).json({ message: "Failed to update candidate", error: err.message });
  }
}

// DELETE /api/candidates/:id
export async function deleteCandidate(req, res) {
  try {
    const candidate = await Candidate.findByIdAndDelete(req.params.id);
    if (!candidate) {
      return res.status(404).json({ message: "Candidate not found" });
    }
    res.json({ message: "Candidate deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete candidate", error: err.message });
  }
}

// GET /api/candidates/stats/summary  (for Dashboard)
export async function getCandidateStats(req, res) {
  try {
    const [total, newCount, interview, selected, rejected, recent] = await Promise.all([
      Candidate.countDocuments(),
      Candidate.countDocuments({ status: "New" }),
      Candidate.countDocuments({ status: "Interview" }),
      Candidate.countDocuments({ status: "Selected" }),
      Candidate.countDocuments({ status: "Rejected" }),
      Candidate.find().sort({ createdAt: -1 }).limit(5),
    ]);

    res.json({ total, newCount, interview, selected, rejected, recent });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch stats", error: err.message });
  }
}
