import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { COLORS } from "../constants/theme";
import { API_BASE_URL } from "../constants/api";
import Btn from "../components/ui/Btn";
import ApplianceTag from "../components/ui/ApplianceTag";
import Badge from "../components/ui/Badge";
import FormInput from "../components/ui/FormInput";
import Divider from "../components/ui/Divider";

const steps = [
  { label: "Booked", icon: "📋" },
  { label: "Picked Up", icon: "🚐" },
  { label: "At Centre", icon: "🏪" },
  { label: "Repairing", icon: "🔧" },
  { label: "Testing", icon: "🔍" },
  { label: "Delivered", icon: "🏠" },
];

const statusToBadge = {
  pending: "pending",
  accepted: "accepted",
  picked_up: "transit",
  at_centre: "transit",
  repairing: "transit",
  testing: "transit",
  delivered: "done",
  declined: "pending"
};

const statusToStep = {
  pending: 0,
  accepted: 1,
  picked_up: 2,
  at_centre: 3,
  repairing: 3,
  testing: 4,
  delivered: 5,
  declined: 0
};

export default function TrackPage({ showToast }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [tracked, setTracked] = useState(false);
  const [repairData, setRepairData] = useState(null);

  const handleTrack = async () => {
    if (!query.trim()) {
      showToast("⚠️ Please enter phone number or Booking ID");
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/repairs?phone=${query}`);
      const result = await response.json();

      if (result.success && result.data.length > 0) {
        const latestRepair = result.data[0]; // Get the most recent repair
        setRepairData(latestRepair);
        setTracked(true);
        showToast("✅ Repair status loaded");
      } else {
        showToast("❌ No repair requests found for this phone number");
      }
    } catch (error) {
      console.error('Track error:', error);
      showToast("❌ Network error. Please try again.");
    }
  };

  return (
    <main style={{ background: COLORS.bg, minHeight: "100vh", paddingBottom: 40 }}>
      <section style={{ maxWidth: 640, margin: "0 auto", padding: "28px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 6 }}>
          <button
            onClick={() => navigate("/")}
            style={{ border: "none", background: "none", color: COLORS.orange, cursor: "pointer", fontSize: 14, fontWeight: 700 }}
          >
            ← Back
          </button>
          <div style={{ fontSize: 20, fontWeight: 800 }}>Track Your Repair</div>
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 18 }}>
          <FormInput
            placeholder="Phone Number or Booking ID"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ flex: 1, minWidth: 200 }}
          />
          <Btn variant="fill" onClick={handleTrack}>Track →</Btn>
        </div>

        {tracked && repairData && (
          <div style={{ background: COLORS.white, borderRadius: 12, border: `1px solid ${COLORS.border}`, padding: 18, boxShadow: "0 2px 8px rgba(0,0,0,0.07)", marginBottom: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
              <div>
                <ApplianceTag>{repairData.appliance}</ApplianceTag>
                <div style={{ fontWeight: 800, fontSize: 16, marginTop: 8 }}>{repairData.name}</div>
                <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 4 }}>Booking ID: {repairData.bookingId} · {repairData.city}</div>
              </div>
              <Badge type={statusToBadge[repairData.status] || "pending"}>
                {repairData.status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </Badge>
            </div>

            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 16, color: COLORS.muted, fontSize: 13 }}>
              <div>📞 {repairData.phone}</div>
              <div>🛠 {repairData.problem}</div>
            </div>

            <Divider style={{ margin: "18px 0" }} />

            <div style={{ position: "relative", marginBottom: 14 }}>
              <div style={{ position: "absolute", top: 14, left: 0, right: 0, height: 2.5, background: COLORS.border, zIndex: 0 }} />
              <div style={{ display: "flex", justifyContent: "space-between", position: "relative", zIndex: 1 }}>
                {steps.map((step, index) => {
                  const currentStep = statusToStep[repairData.status] || 0;
                  const done = index < currentStep;
                  const active = index === currentStep;
                  return (
                    <div key={step.label} style={{ flex: 1, textAlign: "center", position: "relative" }}>
                      <div
                        style={{
                          margin: "0 auto",
                          width: 30,
                          height: 30,
                          borderRadius: "50%",
                          background: done ? COLORS.green : active ? COLORS.orange : COLORS.border,
                          color: COLORS.white,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: 700,
                          boxShadow: active ? "0 0 0 4px rgba(232,93,4,0.2)" : "none",
                        }}
                      >
                        {done ? "✓" : active ? step.icon : index + 1}
                      </div>
                      <div
                        style={{
                          marginTop: 8,
                          fontSize: 9,
                          color: done ? COLORS.green : active ? COLORS.orange : COLORS.muted,
                          fontWeight: active ? 800 : 600,
                        }}
                      >
                        {step.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {repairData.estimatedDelivery && (
              <div style={{ background: COLORS.blueLight, borderRadius: 8, padding: "10px 14px", color: COLORS.blue, fontSize: 13 }}>
                Estimated Delivery: {new Date(repairData.estimatedDelivery).toLocaleDateString()} by 7:00 PM
              </div>
            )}
          </div>
        )}

        {tracked && repairData && (
          <div style={{ background: COLORS.orangeLight, borderRadius: 10, border: `1px solid rgba(232,93,4,0.25)`, padding: 16 }}> 
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <div>Repair charge (estimated)</div>
              <div>₹{repairData.estimatedCharge || 0}</div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <div>Pickup & drop logistics</div>
              <div>₹{repairData.logisticsCharge}</div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800 }}>
              <div>Total Estimated</div>
              <div>₹{repairData.totalCharge || repairData.logisticsCharge}</div>
            </div>
          </div>
        )}

        {tracked && (
          <div style={{ marginTop: 18, textAlign: "center", color: COLORS.muted, fontSize: 13 }}>
            Questions? Call us: +91 98XXX XXXXX
          </div>
        )}
      </section>
    </main>
  );
}
