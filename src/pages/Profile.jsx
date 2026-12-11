
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  UserRound,
  Mail,
  Phone,
  BriefcaseBusiness,
  Camera,
  Save
} from 'lucide-react';

function Profile() {
  const { user } = useAuth();

  const [profile, setProfile] = useState(() => {
    const savedProfile = JSON.parse(
      localStorage.getItem('profile') || 'null'
    );

    return savedProfile || {
      name: user?.name || '',
      email: user?.email || '',
      phone: ''
    };
  });

  const [savedProfile, setSavedProfile] = useState(profile);

  const hasChanges =
    JSON.stringify(profile) !== JSON.stringify(savedProfile);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem('profile', JSON.stringify(profile));
    setSavedProfile(profile);

    alert('Profile updated successfully!');
  };

  const completedFields = Object.values(profile).filter(
    (value) => value.trim() !== ''
  ).length;

  const completion = Math.round((completedFields / 3) * 100);

  const initials = profile.name
    ? profile.name.charAt(0).toUpperCase()
    : 'U';

  return (
    <div className="profile-page">

      <div className="profile-header">
        <span>YOUR PERSONAL INFORMATION</span>
        <h1>My <strong>Profile.</strong></h1>
        <p>Manage your professional identity and applicant details.</p>
      </div>

      <div className="profile-container">

        <aside className="profile-sidebar">
          <div className="profile-card">

            <div className="profile-avatar">
              {initials}
              <span className="avatar-camera">
                <Camera size={16} />
              </span>
            </div>

            <h2>{profile.name || 'Your Name'}</h2>
            <p>{profile.email || 'Your email address'}</p>

            <div className="profile-role">
              <BriefcaseBusiness size={16} />
              Job Seeker
            </div>

            <div className="profile-progress">
              <div className="progress-heading">
                <span>Profile Completion</span>
                <strong>{completion}%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${completion}%` }}
                ></div>
              </div>

              <p>Complete your details to improve your profile.</p>
            </div>

          </div>
        </aside>

        <main className="profile-main">

          <form className="profile-form" onSubmit={handleSubmit}>

            <div className="profile-form-heading">
              <div>
                <span>ACCOUNT DETAILS</span>
                <h2>Personal Information</h2>
                <p>Update your personal and contact information.</p>
              </div>
              <UserRound size={28} />
            </div>

            <div className="profile-section">
              <h3>Basic Information</h3>

              <div className="profile-field">
                <label>Full Name</label>
                <div className="profile-input">
                  <UserRound size={18} />
                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                  />
                </div>
              </div>

              <div className="profile-field">
                <label>Email Address</label>
                <div className="profile-input">
                  <Mail size={18} />
                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div className="profile-field">
                <label>Phone Number</label>
                <div className="profile-input">
                  <Phone size={18} />
                  <input
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>
            </div>

            {hasChanges && (
              <div className="profile-form-footer">
                <button type="submit">
                  <Save size={18} />
                  Save Changes
                </button>
              </div>
            )}

          </form>

        </main>

      </div>

    </div>
  );
}

export default Profile;
