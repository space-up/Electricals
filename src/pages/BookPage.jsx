import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { COLORS } from "../constants/theme";
import { API_BASE_URL } from "../constants/api";
import Btn from "../components/ui/Btn";
import Divider from "../components/ui/Divider";
import FormInput from "../components/ui/FormInput";
import FormSelect from "../components/ui/FormSelect";
import FormTextarea from "../components/ui/FormTextarea";

const applianceOptions = [
  "",
  "Washing Machine",
  "Microwave",
  "Motor",
  "Water Motor",
  "Fan Motor",
  "Fan / Cooler",
  "Other Electrical Appliance",
];

export default function BookPage({ showToast }) {
  const navigate = useNavigate();
  const fileRef = useRef(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    address: "",
    appliance: "",
    brand: "",
    year: "",
    warranty: "No",
    problem: "",
  });
  const [photos, setPhotos] = useState([]);

  const processFiles = async (files) => {
    const selected = Array.from(files).slice(0, 4);
    const promises = selected.map(
      (file) =>
        new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.readAsDataURL(file);
        })
    );
    const results = await Promise.all(promises);
    setPhotos((current) => [...current, ...results].slice(0, 4));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const required = ["name", "phone", "city", "address", "appliance", "problem"];
    const missing = required.filter((key) => !form[key].trim());
    if (missing.length) {
      showToast("⚠️ Please complete all required fields before submitting.");
      return;
    }

    try {
      const formData = new FormData();
      Object.keys(form).forEach(key => {
        if (form[key]) formData.append(key, form[key]);
      });
      photos.forEach((photo, index) => {
        formData.append('photos', photo);
      });

      const response = await fetch(`${API_BASE_URL}/api/repairs`, {
        method: 'POST',
        body: formData
      });

      const result = await response.json();

      if (result.success) {
        showToast("✅ Repair request submitted successfully!");
        navigate("/confirm");
      } else {
        showToast("❌ " + (result.message || "Failed to submit request"));
      }
    } catch (error) {
      console.error('Submit error:', error);
      showToast("❌ Network error. Please try again.");
    }
  };

  return (
    <main style={{ background: COLORS.bg, minHeight: "100vh", paddingBottom: 40 }}>
      <section style={{ maxWidth: 640, margin: "0 auto", padding: "28px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6, flexWrap: "wrap" }}>
          <button
            onClick={() => navigate("/")}
            style={{
              border: "none",
              background: "none",
              color: COLORS.orange,
              cursor: "pointer",
              fontSize: 14,
              fontWeight: 700,
            }}
          >
            ← Back
          </button>
          <div style={{ fontSize: 20, fontWeight: 800 }}>Book a Repair</div>
        </div>
        <div style={{ fontSize: 12, color: COLORS.muted, marginBottom: 20 }}>
          Fill in your details and we'll call within 2 hours
        </div>

        <div style={{ marginBottom: 20 }}>
          <div style={{ display: "inline-block", color: COLORS.orange, borderBottom: `2px solid ${COLORS.orange}`, paddingBottom: 4, marginBottom: 14, fontWeight: 700 }}>
            Step 1 — Personal Details
          </div>
          <div style={{ display: "grid", gap: 14 }}>
            <FormInput
              placeholder="Full Name *"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <FormInput
                placeholder="Phone Number *"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
              <FormSelect
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
              >
                <option value="">Select City *</option>
                <option value="Chandigarh">Chandigarh</option>
                <option value="Mohali">Mohali</option>
                <option value="Panchkula">Panchkula</option>
              </FormSelect>
            </div>
            <FormTextarea
              placeholder="House no., Sector/Colony, Landmark…"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />
          </div>
        </div>

        <Divider />

        <div style={{ marginBottom: 20 }}>
          <div style={{ display: "inline-block", color: COLORS.orange, borderBottom: `2px solid ${COLORS.orange}`, paddingBottom: 4, marginBottom: 14, fontWeight: 700 }}>
            Step 2 — Appliance Details
          </div>
          <div style={{ display: "grid", gap: 14 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <FormSelect
                value={form.appliance}
                onChange={(e) => setForm({ ...form, appliance: e.target.value })}
              >
                {applianceOptions.map((option) => (
                  <option key={option} value={option}>
                    {option || "Select Appliance Type *"}
                  </option>
                ))}
              </FormSelect>
              <FormInput
                placeholder="Brand (e.g. Crompton, Kirloskar)"
                value={form.brand}
                onChange={(e) => setForm({ ...form, brand: e.target.value })}
              />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <FormInput
                placeholder="Year of Purchase"
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
              />
              <FormSelect
                value={form.warranty}
                onChange={(e) => setForm({ ...form, warranty: e.target.value })}
              >
                <option value="No">No</option>
                <option value="Yes">Yes</option>
                <option value="Not sure">Not sure</option>
              </FormSelect>
            </div>
            <FormTextarea
              placeholder="Describe the Problem *"
              value={form.problem}
              onChange={(e) => setForm({ ...form, problem: e.target.value })}
            />
          </div>
        </div>

        <Divider />

        <div style={{ marginBottom: 20 }}>
          <div style={{ display: "inline-block", color: COLORS.orange, borderBottom: `2px solid ${COLORS.orange}`, paddingBottom: 4, marginBottom: 14, fontWeight: 700 }}>
            Step 3 — Upload Photos
          </div>
          <div style={{ color: COLORS.muted, fontSize: 13, marginBottom: 14 }}>
            Upload 1–4 clear photos of your appliance. This helps us assess before calling you.
          </div>
          <div
            onClick={() => fileRef.current?.click()}
            style={{
              border: `2px dashed ${COLORS.orange}`,
              borderRadius: 10,
              padding: 26,
              textAlign: "center",
              background: COLORS.orangeLight,
              cursor: "pointer",
            }}
          >
            <div style={{ fontSize: 32, marginBottom: 10 }}>📷</div>
            <div style={{ color: COLORS.orangeDark, fontWeight: 700 }}>Tap here to upload photos</div>
            <div style={{ color: COLORS.muted, fontSize: 12, marginTop: 6 }}>JPG, PNG — max 4 photos</div>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            style={{ display: "none" }}
            onChange={(e) => {
              if (e.target.files) processFiles(e.target.files);
            }}
          />
          {photos.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 10 }}>
              {photos.map((src, index) => (
                <div key={index} style={{ position: "relative", width: 68, height: 68, borderRadius: 8, border: `1px solid ${COLORS.border}`, overflow: "hidden" }}>
                  <img src={src} alt={`preview-${index}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <button
                    onClick={() => setPhotos((current) => current.filter((_, i) => i !== index))}
                    style={{
                      position: "absolute",
                      top: 6,
                      right: 6,
                      width: 18,
                      height: 18,
                      borderRadius: "50%",
                      border: "none",
                      background: "rgba(0,0,0,0.6)",
                      color: COLORS.white,
                      cursor: "pointer",
                      fontSize: 11,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <Divider />

        <div style={{ background: COLORS.orangeLight, borderRadius: 10, border: `1px solid rgba(232,93,4,0.25)`, padding: 16, marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <div>Pickup from your home</div>
            <div>₹150</div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <div>Drop back to your home</div>
            <div>₹150</div>
          </div>
          <div style={{ borderTop: `1px solid rgba(232,93,4,0.25)`, paddingTop: 10, fontWeight: 800, fontSize: 15, display: "flex", justifyContent: "space-between" }}>
            <div>Total logistics</div>
            <div>₹300</div>
          </div>
          <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 10, lineHeight: 1.5 }}>
            ⚠️ Repair charges will be shared separately after reviewing your appliance photos. You'll receive a call before we proceed.
          </div>
        </div>

        <Btn lg variant="fill" block onClick={handleSubmit} type="submit">
          Submit Repair Request ✓
        </Btn>
      </section>
    </main>
  );
}
