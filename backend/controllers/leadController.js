const Lead = require('../models/Lead');

// Get all leads
exports.getLeads = async (req, res) => {
  try {
    const { status, source, search, page = 1, limit = 10 } = req.query;
    let query = {};

    // Filter by status
    if (status) {
      query.status = status;
    }

    // Filter by source
    if (source) {
      query.source = source;
    }

    // Search by name or email
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const startIndex = (pageNum - 1) * limitNum;

    const total = await Lead.countDocuments(query);
    const leads = await Lead.find(query)
      .skip(startIndex)
      .limit(limitNum)
      .sort({ createdAt: -1 })
      .populate('assignedTo', 'name email');

    res.status(200).json({
      success: true,
      count: leads.length,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      leads,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single lead
exports.getLead = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id).populate('assignedTo', 'name email');
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    res.status(200).json({
      success: true,
      lead,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create new lead
exports.createLead = async (req, res) => {
  try {
    const { name, email, phone, source, company, notes } = req.body;

    // Validation
    if (!name || !email) {
      return res.status(400).json({ message: 'Please provide name and email' });
    }

    // Check if lead already exists
    let lead = await Lead.findOne({ email });
    if (lead) {
      return res.status(400).json({ message: 'Lead with this email already exists' });
    }

    lead = await Lead.create({
      name,
      email,
      phone,
      source,
      company,
      notes,
      assignedTo: req.user.id,
    });

    res.status(201).json({
      success: true,
      lead,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update lead
exports.updateLead = async (req, res) => {
  try {
    let lead = await Lead.findById(req.params.id);
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }

    lead = await Lead.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      lead,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update lead status
exports.updateLeadStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: 'Please provide a status' });
    }

    const lead = await Lead.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }

    res.status(200).json({
      success: true,
      lead,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete lead
exports.deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Lead deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get analytics
exports.getAnalytics = async (req, res) => {
  try {
    const totalLeads = await Lead.countDocuments();
    const leadsByStatus = await Lead.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const leadsBySource = await Lead.aggregate([
      {
        $group: {
          _id: '$source',
          count: { $sum: 1 },
        },
      },
    ]);

    const convertedLeads = await Lead.countDocuments({ status: 'converted' });
    const totalConversionValue = await Lead.aggregate([
      { $match: { status: 'converted' } },
      { $group: { _id: null, total: { $sum: '$conversionValue' } } },
    ]);

    res.status(200).json({
      success: true,
      analytics: {
        totalLeads,
        convertedLeads,
        conversionRate: totalLeads > 0 ? ((convertedLeads / totalLeads) * 100).toFixed(2) + '%' : '0%',
        totalConversionValue: totalConversionValue[0]?.total || 0,
        leadsByStatus,
        leadsBySource,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
