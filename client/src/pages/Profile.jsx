
import { useState } from "react";
import { UserRound, Mail, Save } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    setSaving(true);

    try {
      await updateProfile({ name });
      setMessage("Profile updated successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <span className="eyebrow">ACCOUNT INFORMATION</span>
          <h1>My Profile</h1>
          <p>View and update your TaskNest account information.</p>
        </div>
      </div>

      <section className="profile-panel">
        <div className="profile-large-avatar">
          {user?.name?.charAt(0).toUpperCase()}
        </div>

        <h2>{user?.name}</h2>
        <p>{user?.email}</p>

        <div className="profile-detail">
          <UserRound size={19} />
          <div>
            <span>Full name</span>
            <strong>{user?.name}</strong>
          </div>
        </div>

        <div className="profile-detail">
          <Mail size={19} />
          <div>
            <span>Email address</span>
            <strong>{user?.email}</strong>
          </div>
        </div>

        <form className="profile-edit-form" onSubmit={handleSubmit}>
          <label>Update display name</label>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            minLength={2}
            maxLength={50}
            required
          />
          <button className="secondary-button" type="submit" disabled={saving}>
            <Save size={17} />
            {saving ? "Saving..." : "Save changes"}
          </button>
        </form>

        {message && <p className="profile-message">{message}</p>}
        {error && <div className="error-message">{error}</div>}
      </section>
    </div>
  );
}
