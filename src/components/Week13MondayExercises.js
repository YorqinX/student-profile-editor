// Week 13, Monday class: practice exercises
import { useState } from 'react';

// Exercise 1: textarea with a 200 character limit
function BioField() {
  const [bio, setBio] = useState('');
  const MAX = 200;
  const remaining = MAX - bio.length;

  return (
    <div>
      <textarea
        aria-label="Your bio"
        value={bio}
        onChange={(e) => setBio(e.target.value.slice(0, MAX))}
        disabled={bio.length >= MAX}
        rows={4}
        placeholder="Your bio"
      />
      <p style={{ color: remaining < 20 ? '#a61b1b' : '#536173' }}>{bio.length} / {MAX}</p>
    </div>
  );
}

// Exercise 2: contact form with validation
function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sentBy, setSentBy] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: '' }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    if (!form.message.trim()) errs.message = 'Message is required';
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setSentBy(form.name);
    setForm({ name: '', email: '', message: '' }); // reset the form
  }

  const props = (field, label) => ({
    name: field, value: form[field], onChange: handleChange, placeholder: label, 'aria-label': label,
  });

  return (
    <form onSubmit={handleSubmit}>
      {sentBy && <p role="status">Thank you, {sentBy}! We'll be in touch.</p>}
      {[['name', 'Name'], ['email', 'Email'], ['message', 'Message']].map(([field, label]) => (
        <div className="field" key={field}>
          {field === 'message'
            ? <textarea {...props(field, label)} rows={4} />
            : <input {...props(field, label)} />}
          {errors[field] && <p className="error">{errors[field]}</p>}
        </div>
      ))}
      <button type="submit" className="save">Send</button>
    </form>
  );
}

// Exercise 3: pick at most 3 skills
const SKILLS = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Python'];

function SkillPicker() {
  const [selected, setSelected] = useState([]);

  function toggle(skill, checked) {
    setSelected((prev) => (checked ? [...prev, skill] : prev.filter((s) => s !== skill)));
  }

  return (
    <div>
      <p>Selected: {selected.length} / 3</p>
      {selected.length > 3 && <p className="error">Please select at most 3 skills.</p>}
      {SKILLS.map((skill) => (
        <label key={skill} className="radio">
          <input type="checkbox" checked={selected.includes(skill)} onChange={(e) => toggle(skill, e.target.checked)} />
          {skill}
        </label>
      ))}
    </div>
  );
}

function Week13MondayExercises() {
  return (
    <div className="exercises">
      <section><h2>1. Bio field</h2><BioField /></section>
      <section><h2>2. Contact form</h2><ContactForm /></section>
      <section><h2>3. Skill picker</h2><SkillPicker /></section>
    </div>
  );
}

export default Week13MondayExercises;
