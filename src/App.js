import { useState } from 'react';
import ProfileForm from './components/ProfileForm';
import ProfilePreview from './components/ProfilePreview';
import './App.css';

function App() {
  const [profile, setProfile] = useState(null);

  return (
    <main className="app">
      <h1>Student Profile Editor</h1>
      <div className="layout">
        <ProfileForm onSave={setProfile} />
        {profile && <ProfilePreview profile={profile} />}
      </div>
    </main>
  );
}

export default App;
