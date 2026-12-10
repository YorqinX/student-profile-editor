import { useState } from 'react';

function SkillTags({ skills, onChange }) {
  const [text, setText] = useState('');

  const addOnEnter = (event) => {
    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return;
    event.preventDefault(); // Enter adds a tag instead of submitting the form
    const skill = text.trim();
    if (skill && !skills.includes(skill)) onChange([...skills, skill]);
    setText('');
  };

  return (
    <div className="field">
      <label htmlFor="skill">Skills (press Enter to add)</label>
      <input id="skill" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={addOnEnter} />
      <ul className="tags">
        {skills.map((skill) => (
          <li key={skill}>
            {skill}
            <button type="button" aria-label={`Remove ${skill}`} onClick={() => onChange(skills.filter((s) => s !== skill))}>×</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SkillTags;
