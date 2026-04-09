import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { COLORS } from "../../constants/theme";
import { API_BASE_URL } from "../../constants/api";
import Btn from "../../components/ui/Btn";
import ApplianceTag from "../../components/ui/ApplianceTag";
import Badge from "../../components/ui/Badge";

export default function OwnerDashboard({ showToast }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("new");
  const [showQuote, setShowQuote] = useState(false);
  const [charge, setCharge] = useState("");
  const [repairability, setRepairability] = useState("");
  const [note, setNote] = useState("");
  const [stats, setStats] = useState({ pending: 0, inProgress: 0, completed: 0 });
  const [repairs, setRepairs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
    fetchRepairs();
  }, [activeTab]);

  const fetchStats = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/dashboard/stats`);
      const result = await response.json();
      if (result.success) {
        setStats(result.data);
      }
    } catch (error) {
      console.error('Stats fetch error:', error);
    }
  };

  const fetchRepairs = async () => {
    try {
      setLoading(true);
      const status = activeTab === 'new' ? 'pending' : activeTab === 'accepted' ? 'accepted' : activeTab === 'progress' ? 'in_progress' : 'completed';
      const response = await fetch(`${API_BASE_URL}/api/dashboard/repairs?status=${status}&limit=20`);
      const result = await response.json();
      if (result.success) {
        setRepairs(result.data.repairs);
      }
    } catch (error) {
      console.error('Repairs fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateRepairStatus = async (repairId, status, updates = {}) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/dashboard/repairs/${repairId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status, ...updates })
      });

      const result = await response.json();
      if (result.success) {
        showToast(`✅ Updated: ${status.replace('_', ' ')}`);
        fetchStats();
        fetchRepairs();
      } else {
        showToast("❌ Failed to update status");
      }
    } catch (error) {
      console.error('Status update error:', error);
      showToast("❌ Network error");
    }
  };

  return (
    <main style={{ background: COLORS.bg, minHeight: "100vh", paddingBottom: 40 }}>
      <section style={{ maxWidth: 640, margin: "0 auto", padding: "28px 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 4 }}>
          <div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>Owner Dashboard</div>
            <div style={{ fontSize: 12, color: COLORS.muted }}>Anand Electrical Works — Manage all repairs</div>
          </div>
          <Btn variant="ghost" sm onClick={() => navigate("/")}>← Exit</Btn>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10, marginTop: 20, marginBottom: 20 }}>
          <div style={{ background: COLORS.orangeLight, borderRadius: 10, padding: 14, textAlign: "center" }}>
            <div style={{ fontSize: 26, fontWeight: 900, color: COLORS.orange }}>{stats.pending}</div>
            <div style={{ fontSize: 10, color: COLORS.muted, fontWeight: 600, marginTop: 6 }}>Pending</div>
          </div>
          <div style={{ background: COLORS.blueLight, borderRadius: 10, padding: 14, textAlign: "center" }}>
            <div style={{ fontSize: 26, fontWeight: 900, color: COLORS.blue }}>{stats.inProgress}</div>
            <div style={{ fontSize: 10, color: COLORS.muted, fontWeight: 600, marginTop: 6 }}>In Progress</div>
          </div>
          <div style={{ background: COLORS.greenLight, borderRadius: 10, padding: 14, textAlign: "center" }}>
            <div style={{ fontSize: 26, fontWeight: 900, color: COLORS.green }}>{stats.completed}</div>
            <div style={{ fontSize: 10, color: COLORS.muted, fontWeight: 600, marginTop: 6 }}>Completed</div>
          </div>
        </div>

        <div style={{ display: "flex", borderBottom: `2px solid ${COLORS.border}`, gap: 12, flexWrap: "wrap" }}>
          {[
            { id: "new", label: "🆕 New Requests" },
            { id: "accepted", label: "✅ Accepted" },
            { id: "progress", label: "🔧 In Progress" },
            { id: "done", label: "✅ Completed" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                border: "none",
                background: "none",
                padding: "10px 16px",
                cursor: "pointer",
                color: activeTab === tab.id ? COLORS.orange : COLORS.muted,
                fontWeight: 600,
                borderBottom: activeTab === tab.id ? `2px solid ${COLORS.orange}` : "2px solid transparent",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "new" && (
          <div style={{ marginTop: 20, display: "grid", gap: 18 }}>
            {loading ? (
              <div style={{ textAlign: "center", padding: 40, color: COLORS.muted }}>Loading...</div>
            ) : repairs.length === 0 ? (
              <div style={{ textAlign: "center", padding: 40, color: COLORS.muted }}>No pending requests</div>
            ) : (
              repairs.map((repair) => (
                <div key={repair._id} style={{ background: COLORS.white, borderRadius: 12, border: `1px solid ${COLORS.border}`, padding: 18, boxShadow: "0 2px 8px rgba(0,0,0,0.07)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
                    <div>
                      <ApplianceTag>{repair.appliance}</ApplianceTag>
                      <div style={{ fontWeight: 800, marginTop: 8 }}>{repair.name}</div>
                    </div>
                    <Badge type="pending">Pending Review</Badge>
                  </div>
                  <div style={{ color: COLORS.muted, fontSize: 13, marginTop: 10 }}>
                    📞 {repair.phone} · 📍 {repair.address}, {repair.city} · 🕐 {new Date(repair.createdAt).toLocaleDateString()}
                  </div>
                  <div style={{ marginTop: 10, fontSize: 14 }}>Problem: {repair.problem}</div>
                  <div style={{ marginTop: 8, fontSize: 13, color: COLORS.muted }}>
                    {repair.brand && `Brand: ${repair.brand}`} {repair.year && `| Year: ${repair.year}`} {repair.warranty && `| Warranty: ${repair.warranty}`}
                  </div>
                  {repair.photos && repair.photos.length > 0 && (
                    <div style={{ display: "flex", gap: 10, marginTop: 12, flexWrap: "wrap" }}>
                      {repair.photos.slice(0, 2).map((photo, index) => (
                        <img
                          key={index}
                          src={`${API_BASE_URL}/uploads/${photo.filename}`}
                          alt={`repair-${index}`}
                          style={{ width: 68, height: 68, borderRadius: 10, objectFit: "cover", border: `1px solid ${COLORS.border}` }}
                        />
                      ))}
                    </div>
                  )}

                  {!showQuote ? (
                    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 18 }}>
                      <Btn sm variant="fill" onClick={() => setShowQuote(repair._id)}>📋 Review & Send Quote</Btn>
                      <Btn sm variant="red" onClick={() => {
                        if (window.confirm("Decline this request?")) {
                          updateRepairStatus(repair._id, 'declined');
                        }
                      }}>✕ Decline</Btn>
                    </div>
                  ) : showQuote === repair._id && (
                    <div style={{ marginTop: 18, display: "grid", gap: 14 }}>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                        <input
                          type="number"
                          placeholder="Estimated Repair Charge (₹)"
                          value={charge}
                          onChange={(e) => setCharge(e.target.value)}
                          style={{ width: "100%", padding: 10, borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 14 }}
                        />
                        <select
                          value={repairability}
                          onChange={(e) => setRepairability(e.target.value)}
                          style={{ width: "100%", padding: 10, borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 14 }}
                        >
                          <option value="">Repairable?</option>
                          <option value="Yes — definitely">Yes — definitely</option>
                          <option value="Might be">Might be</option>
                          <option value="Unlikely">Unlikely</option>
                        </select>
                      </div>
                      <input
                        placeholder="Note to Customer"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        style={{ width: "100%", padding: 10, borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 14 }}
                      />
                      <Btn
                        variant="green"
                        block
                        onClick={() => {
                          if (!charge.trim()) {
                            showToast("⚠️ Enter an estimated repair charge first.");
                            return;
                          }
                          updateRepairStatus(repair._id, 'accepted', {
                            estimatedCharge: parseInt(charge),
                            repairable: repairability,
                            repairNote: note
                          });
                          setShowQuote(false);
                          setCharge("");
                          setRepairability("");
                          setNote("");
                        }}
                      >
                        ✓ Accept & Send Quote to Customer
                      </Btn>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === "accepted" && (
          <div style={{ marginTop: 20, display: "grid", gap: 18 }}>
            {loading ? (
              <div style={{ textAlign: "center", padding: 40, color: COLORS.muted }}>Loading...</div>
            ) : repairs.length === 0 ? (
              <div style={{ textAlign: "center", padding: 40, color: COLORS.muted }}>No accepted requests</div>
            ) : (
              repairs.map((repair) => (
                <div key={repair._id} style={{ background: COLORS.white, borderRadius: 12, border: `1px solid ${COLORS.border}`, padding: 18, boxShadow: "0 2px 8px rgba(0,0,0,0.07)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
                    <div>
                      <ApplianceTag>{repair.appliance}</ApplianceTag>
                      <div style={{ fontWeight: 800, marginTop: 8 }}>{repair.name}</div>
                    </div>
                    <Badge type="accepted">Accepted</Badge>
                  </div>
                  <div style={{ color: COLORS.muted, fontSize: 13, marginTop: 10 }}>
                    📞 {repair.phone} · 📍 {repair.address}, {repair.city} · 🕐 {new Date(repair.createdAt).toLocaleDateString()}
                  </div>
                  <div style={{ marginTop: 10, fontSize: 14 }}>Problem: {repair.problem}</div>
                  <div style={{ marginTop: 8, fontSize: 13, color: COLORS.muted }}>
                    {repair.brand && `Brand: ${repair.brand}`} {repair.year && `| Year: ${repair.year}`} {repair.warranty && `| Warranty: ${repair.warranty}`}
                  </div>
                  {repair.estimatedCharge && (
                    <div style={{ marginTop: 12, padding: 12, background: COLORS.greenLight, borderRadius: 8, border: `1px solid ${COLORS.green}` }}>
                      <div style={{ fontWeight: 600, color: COLORS.green }}>Quote Sent: ₹{repair.estimatedCharge}</div>
                      {repair.repairable && <div style={{ fontSize: 13, marginTop: 4 }}>Repairable: {repair.repairable}</div>}
                      {repair.repairNote && <div style={{ fontSize: 13, marginTop: 4 }}>Note: {repair.repairNote}</div>}
                    </div>
                  )}
                  {repair.photos && repair.photos.length > 0 && (
                    <div style={{ display: "flex", gap: 10, marginTop: 12, flexWrap: "wrap" }}>
                      {repair.photos.slice(0, 2).map((photo, index) => (
                        <img
                          key={index}
                          src={`${API_BASE_URL}/uploads/${photo.filename}`}
                          alt={`repair-${index}`}
                          style={{ width: 68, height: 68, borderRadius: 10, objectFit: "cover", border: `1px solid ${COLORS.border}` }}
                        />
                      ))}
                    </div>
                  )}

                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 18 }}>
                    <Btn sm variant="blue" onClick={() => updateRepairStatus(repair._id, 'in-progress')}>🔧 Start Repair</Btn>
                    <Btn sm variant="orange" onClick={() => updateRepairStatus(repair._id, 'waiting-parts')}>⏳ Waiting for Parts</Btn>
                    <Btn sm variant="red" onClick={() => {
                      if (window.confirm("Cancel this repair?")) {
                        updateRepairStatus(repair._id, 'cancelled');
                      }
                    }}>✕ Cancel</Btn>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === "progress" && (
          <div style={{ marginTop: 20, display: "grid", gap: 18 }}>
            {loading ? (
              <div style={{ textAlign: "center", padding: 40, color: COLORS.muted }}>Loading...</div>
            ) : repairs.length === 0 ? (
              <div style={{ textAlign: "center", padding: 40, color: COLORS.muted }}>No repairs in progress</div>
            ) : (
              repairs.map((repair) => (
                <div key={repair._id} style={{ background: COLORS.white, borderRadius: 12, border: `1px solid ${COLORS.border}`, padding: 18, boxShadow: "0 2px 8px rgba(0,0,0,0.07)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
                    <div>
                      <ApplianceTag>{repair.appliance}</ApplianceTag>
                      <div style={{ fontWeight: 800, marginTop: 8 }}>{repair.name}</div>
                    </div>
                    <Badge type="transit">{repair.status === 'in-progress' ? 'In Progress' : repair.status === 'waiting-parts' ? 'Waiting Parts' : 'In Transit'}</Badge>
                  </div>
                  <div style={{ color: COLORS.muted, fontSize: 13, marginTop: 10 }}>
                    📞 {repair.phone} · 📍 {repair.address}, {repair.city} · 🕐 {new Date(repair.createdAt).toLocaleDateString()}
                  </div>
                  <div style={{ marginTop: 10, fontSize: 14 }}>Problem: {repair.problem}</div>
                  <div style={{ marginTop: 8, fontSize: 13, color: COLORS.muted }}>
                    {repair.brand && `Brand: ${repair.brand}`} {repair.year && `| Year: ${repair.year}`} {repair.warranty && `| Warranty: ${repair.warranty}`}
                  </div>
                  {repair.estimatedCharge && (
                    <div style={{ marginTop: 12, padding: 12, background: COLORS.greenLight, borderRadius: 8, border: `1px solid ${COLORS.green}` }}>
                      <div style={{ fontWeight: 600, color: COLORS.green }}>Quote: ₹{repair.estimatedCharge}</div>
                      {repair.repairable && <div style={{ fontSize: 13, marginTop: 4 }}>Repairable: {repair.repairable}</div>}
                      {repair.repairNote && <div style={{ fontSize: 13, marginTop: 4 }}>Note: {repair.repairNote}</div>}
                    </div>
                  )}
                  {repair.photos && repair.photos.length > 0 && (
                    <div style={{ display: "flex", gap: 10, marginTop: 12, flexWrap: "wrap" }}>
                      {repair.photos.slice(0, 2).map((photo, index) => (
                        <img
                          key={index}
                          src={`${API_BASE_URL}/uploads/${photo.filename}`}
                          alt={`repair-${index}`}
                          style={{ width: 68, height: 68, borderRadius: 10, objectFit: "cover", border: `1px solid ${COLORS.border}` }}
                        />
                      ))}
                    </div>
                  )}

                  <div style={{ fontSize: 12, fontWeight: 700, marginTop: 14 }}>Update repair stage:</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
                    {[
                      { label: "🚐 Picked Up", status: "picked-up" },
                      { label: "🏪 At Centre", status: "at-centre" },
                      { label: "🔧 Repairing", status: "repairing" },
                      { label: "✅ Testing", status: "testing" },
                      { label: "🏠 Out for Drop", status: "out-for-delivery" },
                    ].map((stage) => (
                      <button
                        key={stage.label}
                        onClick={() => updateRepairStatus(repair._id, stage.status)}
                        style={{
                          border: `1px solid ${COLORS.blue}`,
                          color: COLORS.blue,
                          padding: "6px 12px",
                          borderRadius: 6,
                          background: "transparent",
                          fontSize: 11,
                          fontWeight: 600,
                          cursor: "pointer",
                        }}
                      >
                        {stage.label}
                      </button>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 14 }}>
                    <Btn sm variant="green" onClick={() => updateRepairStatus(repair._id, 'completed')}>✅ Mark Complete</Btn>
                    <Btn sm variant="red" onClick={() => {
                      if (window.confirm("Cancel this repair?")) {
                        updateRepairStatus(repair._id, 'cancelled');
                      }
                    }}>✕ Cancel</Btn>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === "done" && (
          <div style={{ marginTop: 20, display: "grid", gap: 18 }}>
            {loading ? (
              <div style={{ textAlign: "center", padding: 40, color: COLORS.muted }}>Loading...</div>
            ) : repairs.length === 0 ? (
              <div style={{ textAlign: "center", padding: 40, color: COLORS.muted }}>No completed repairs</div>
            ) : (
              repairs.map((repair) => (
                <div key={repair._id} style={{ background: COLORS.white, borderRadius: 12, border: `1px solid ${COLORS.border}`, padding: 18, boxShadow: "0 2px 8px rgba(0,0,0,0.07)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
                    <div>
                      <ApplianceTag>{repair.appliance}</ApplianceTag>
                      <div style={{ fontWeight: 800, marginTop: 8 }}>{repair.name}</div>
                    </div>
                    <Badge type="done">✓ Delivered</Badge>
                  </div>
                  <div style={{ color: COLORS.muted, fontSize: 13, marginTop: 10 }}>
                    📞 {repair.phone} · 📍 {repair.address}, {repair.city} · 🕐 {new Date(repair.createdAt).toLocaleDateString()}
                  </div>
                  <div style={{ marginTop: 10, fontSize: 14 }}>Problem: {repair.problem}</div>
                  <div style={{ marginTop: 8, fontSize: 13, color: COLORS.muted }}>
                    {repair.brand && `Brand: ${repair.brand}`} {repair.year && `| Year: ${repair.year}`} {repair.warranty && `| Warranty: ${repair.warranty}`}
                  </div>
                  {repair.estimatedCharge && (
                    <div style={{ marginTop: 12, padding: 12, background: COLORS.greenLight, borderRadius: 8, border: `1px solid ${COLORS.green}` }}>
                      <div style={{ fontWeight: 600, color: COLORS.green }}>Final Charge: ₹{repair.estimatedCharge}</div>
                      {repair.repairNote && <div style={{ fontSize: 13, marginTop: 4 }}>Fix: {repair.repairNote}</div>}
                    </div>
                  )}
                  {repair.photos && repair.photos.length > 0 && (
                    <div style={{ display: "flex", gap: 10, marginTop: 12, flexWrap: "wrap" }}>
                      {repair.photos.slice(0, 2).map((photo, index) => (
                        <img
                          key={index}
                          src={`${API_BASE_URL}/uploads/${photo.filename}`}
                          alt={`repair-${index}`}
                          style={{ width: 68, height: 68, borderRadius: 10, objectFit: "cover", border: `1px solid ${COLORS.border}` }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </section>
    </main>
  );
}
