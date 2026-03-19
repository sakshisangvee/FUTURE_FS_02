import React, { useState, useEffect } from 'react';
import { leadsAPI } from '../services/api';
import './Dashboard.css';

export const Dashboard = () => {
  const [leads, setLeads] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ status: '', source: '', search: '' });
  const [showNewLeadForm, setShowNewLeadForm] = useState(false);
  const [newLead, setNewLead] = useState({ name: '', email: '', phone: '', source: '', company: '', notes: '' });

  useEffect(() => {
    fetchLeads();
    fetchAnalytics();
  }, [filters]);

  const fetchLeads = async () => {
    try {
      setLoading(true);
      const res = await leadsAPI.getLeads(filters);
      setLeads(res.data.leads);
    } catch (err) {
      console.error('Error fetching leads:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchAnalytics = async () => {
    try {
      const res = await leadsAPI.getAnalytics();
      setAnalytics(res.data.analytics);
    } catch (err) {
      console.error('Error fetching analytics:', err);
    }
  };

  const handleAddLead = async (e) => {
    e.preventDefault();
    try {
      await leadsAPI.createLead(newLead);
      setNewLead({ name: '', email: '', phone: '', source: '', company: '', notes: '' });
      setShowNewLeadForm(false);
      fetchLeads();
    } catch (err) {
      alert('Error creating lead: ' + err.response?.data?.message);
    }
  };

  const handleStatusChange = async (leadId, newStatus) => {
    try {
      await leadsAPI.updateLeadStatus(leadId, newStatus);
      fetchLeads();
    } catch (err) {
      alert('Error updating lead status');
    }
  };

  const handleDeleteLead = async (leadId) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      try {
        await leadsAPI.deleteLead(leadId);
        fetchLeads();
      } catch (err) {
        alert('Error deleting lead');
      }
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Lead Management Dashboard</h1>
        <button className="btn-primary" onClick={() => setShowNewLeadForm(!showNewLeadForm)}>
          {showNewLeadForm ? 'Cancel' : '+ New Lead'}
        </button>
      </div>

      {/* Analytics Section */}
      {analytics && (
        <div className="analytics-section">
          <div className="stat-card">
            <h3>Total Leads</h3>
            <p className="stat-value">{analytics.totalLeads}</p>
          </div>
          <div className="stat-card">
            <h3>Converted</h3>
            <p className="stat-value">{analytics.convertedLeads}</p>
          </div>
          <div className="stat-card">
            <h3>Conversion Rate</h3>
            <p className="stat-value">{analytics.conversionRate}</p>
          </div>
          <div className="stat-card">
            <h3>Total Value</h3>
            <p className="stat-value">${analytics.totalConversionValue}</p>
          </div>
        </div>
      )}

      {/* New Lead Form */}
      {showNewLeadForm && (
        <div className="form-section">
          <h2>Add New Lead</h2>
          <form onSubmit={handleAddLead}>
            <div className="form-row">
              <div className="form-group">
                <label>Name *</label>
                <input
                  type="text"
                  value={newLead.name}
                  onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  value={newLead.email}
                  onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  value={newLead.phone}
                  onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Company</label>
                <input
                  type="text"
                  value={newLead.company}
                  onChange={(e) => setNewLead({ ...newLead, company: e.target.value })}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Source</label>
                <select
                  value={newLead.source}
                  onChange={(e) => setNewLead({ ...newLead, source: e.target.value })}
                >
                  <option value="">Select Source</option>
                  <option value="website">Website</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="referral">Referral</option>
                  <option value="event">Event</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Notes</label>
              <textarea
                value={newLead.notes}
                onChange={(e) => setNewLead({ ...newLead, notes: e.target.value })}
              ></textarea>
            </div>
            <button type="submit" className="btn-primary">Submit</button>
          </form>
        </div>
      )}

      {/* Filter Section */}
      <div className="filter-section">
        <input
          type="text"
          name="search"
          placeholder="Search by name or email..."
          value={filters.search}
          onChange={handleFilterChange}
          className="search-input"
        />
        <select name="status" value={filters.status} onChange={handleFilterChange} className="filter-select">
          <option value="">All Statuses</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="qualified">Qualified</option>
          <option value="converted">Converted</option>
          <option value="lost">Lost</option>
        </select>
        <select name="source" value={filters.source} onChange={handleFilterChange} className="filter-select">
          <option value="">All Sources</option>
          <option value="website">Website</option>
          <option value="linkedin">LinkedIn</option>
          <option value="referral">Referral</option>
          <option value="event">Event</option>
          <option value="other">Other</option>
        </select>
      </div>

      {/* Leads Table */}
      <div className="leads-section">
        <h2>Leads List</h2>
        {loading ? (
          <p>Loading leads...</p>
        ) : leads.length === 0 ? (
          <p>No leads found</p>
        ) : (
          <div className="table-responsive">
            <table className="leads-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Company</th>
                  <th>Source</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead._id}>
                    <td>{lead.name}</td>
                    <td>{lead.email}</td>
                    <td>{lead.phone || '-'}</td>
                    <td>{lead.company || '-'}</td>
                    <td><span className="badge">{lead.source}</span></td>
                    <td>
                      <select
                        value={lead.status}
                        onChange={(e) => handleStatusChange(lead._id, e.target.value)}
                        className="status-select"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="qualified">Qualified</option>
                        <option value="converted">Converted</option>
                        <option value="lost">Lost</option>
                      </select>
                    </td>
                    <td>{new Date(lead.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button
                        className="btn-delete"
                        onClick={() => handleDeleteLead(lead._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
