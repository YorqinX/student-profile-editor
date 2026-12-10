import { useState } from 'react';
import ProfileForm from './components/ProfileForm';
import ProfilePreview from './components/ProfilePreview';
import RegistrationWizard from './components/RegistrationWizard';
import Week13MondayExercises from './components/Week13MondayExercises';
import CourseFeedbackForm from './components/CourseFeedbackForm';
import './App.css';

function App() {
  const [profile, setProfile] = useState(null);

  const [view, setView] = useState('profile');

  return (
    <main className="app">
      <nav className="tabs" aria-label="Exercises">
        <button type="button" aria-pressed={view === 'profile'} onClick={() => setView('profile')}>Profile editor</button>
        <button type="button" aria-pressed={view === 'wizard'} onClick={() => setView('wizard')}>Registration wizard</button>
        <button type="button" aria-pressed={view === 'exercises'} onClick={() => setView('exercises')}>Monday exercises</button>
        <button type="button" aria-pressed={view === 'feedback'} onClick={() => setView('feedback')}>Course feedback</button>
      </nav>
      <h1>{{ profile: 'Student Profile Editor', wizard: 'Multi-Step Registration', exercises: 'Week 13 Monday Exercises', feedback: 'Course Feedback Form' }[view]}</h1>
      {/* Both stay mounted so switching tabs keeps what was typed. */}
      <div className="layout" hidden={view !== 'profile'}>
        <ProfileForm onSave={setProfile} />
        {profile && <ProfilePreview profile={profile} />}
      </div>
      <div hidden={view !== 'wizard'}>
        <RegistrationWizard />
      </div>
      <div hidden={view !== 'exercises'}>
        <Week13MondayExercises />
      </div>
      <div className="exercises" hidden={view !== 'feedback'}>
        <CourseFeedbackForm />
      </div>
    </main>
  );
}

export default App;
