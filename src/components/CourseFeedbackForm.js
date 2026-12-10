// Week 13, Monday class: practice challenge
import { useState } from 'react';

const TOPICS = ['HTML', 'CSS', 'JavaScript', 'Git', 'React'];
const MAX = 300;
const EMPTY = { name: '', studentId: '', rating: '', topics: [], comments: '' };

function CourseFeedbackForm() {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');
  const [thanks, setThanks] = useState('');

  const set = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setThanks('');
  };

  const toggleTopic = (topic) =>
    set('topics', form.topics.includes(topic) ? form.topics.filter((t) => t !== topic) : [...form.topics, topic]);

  // Bonus: the button stays disabled while a required field is empty.
  const missing = !form.name.trim() || !form.studentId || !form.rating;

  const submit = (e) => {
    e.preventDefault();
    if (missing) return;
    if (!/^\d{8}$/.test(form.studentId)) {
      setError('Student ID must be exactly 8 digits.');
      return;
    }
    setError('');
    setThanks(form.name.trim());
    setForm(EMPTY);
  };

  return (
    <form onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="fb-name">Student name</label>
        <input id="fb-name" value={form.name} onChange={(e) => set('name', e.target.value)} />
      </div>

      <div className="field">
        <label htmlFor="fb-id">Student ID (8 digits)</label>
        <input id="fb-id" type="number" value={form.studentId} onChange={(e) => { set('studentId', e.target.value); setError(''); }} />
        {error && <p className="error" role="alert">{error}</p>}
      </div>

      <fieldset className="field">
        <legend>Rating</legend>
        {[5, 4, 3].map((stars) => (
          <label key={stars} className="radio">
            <input type="radio" name="rating" aria-label={`${stars} stars`} checked={form.rating === stars} onChange={() => set('rating', stars)} />
            {'⭐'.repeat(stars)}
          </label>
        ))}
      </fieldset>

      <fieldset className="field">
        <legend>Topics covered well (optional)</legend>
        {TOPICS.map((topic) => (
          <label key={topic} className="radio">
            <input type="checkbox" checked={form.topics.includes(topic)} onChange={() => toggleTopic(topic)} />
            {topic}
          </label>
        ))}
      </fieldset>

      <div className="field">
        <label htmlFor="fb-comments">Comments</label>
        <textarea id="fb-comments" rows="4" maxLength={MAX} value={form.comments} onChange={(e) => set('comments', e.target.value)} />
        <p className="count">{form.comments.length} / {MAX}</p>
      </div>

      <button type="submit" className="save" disabled={missing}>Send feedback</button>
      {thanks && <p role="status">Thank you, {thanks}!</p>}
    </form>
  );
}

export default CourseFeedbackForm;
