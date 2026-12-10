import { useState } from 'react';
import SkillTags from './SkillTags';
import { validate, BIO_LIMIT } from '../validate';

const MAJORS = ['Computer Engineering', 'Business Administration', 'Software', 'Economics', 'Industrial Engineering'];
const EMPTY = { name: '', studentId: '', major: '', year: '', bio: '', photo: '', skills: [] };

function Error({ id, message }) {
  return message ? <p className="error" id={id}>{message}</p> : null;
}

function ProfileForm({ onSave }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  const set = (field, value) => setValues((prev) => ({ ...prev, [field]: value }));

  const props = (field) => ({
    id: field,
    value: values[field],
    onChange: (e) => set(field, e.target.value),
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `${field}-error` : undefined,
  });

  const choosePhoto = (event) => {
    const file = event.target.files[0];
    if (!file || !file.type.startsWith('image/')) {
      set('photo', '');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => set('photo', reader.result);
    reader.readAsDataURL(file);
  };

  const submit = (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length === 0) onSave(values);
  };

  return (
    <form onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input {...props('name')} />
        <Error id="name-error" message={errors.name} />
      </div>

      <div className="field">
        <label htmlFor="studentId">Student ID (10 digits)</label>
        <input {...props('studentId')} inputMode="numeric" />
        <Error id="studentId-error" message={errors.studentId} />
      </div>

      <div className="field">
        <label htmlFor="major">Major</label>
        <select {...props('major')}>
          <option value="">Select a major</option>
          {MAJORS.map((major) => <option key={major}>{major}</option>)}
        </select>
        <Error id="major-error" message={errors.major} />
      </div>

      <fieldset className="field">
        <legend>Year</legend>
        {['1', '2', '3', '4'].map((year) => (
          <label key={year} className="radio">
            <input type="radio" name="year" value={year} checked={values.year === year} onChange={(e) => set('year', e.target.value)} />
            {year}
          </label>
        ))}
        <Error id="year-error" message={errors.year} />
      </fieldset>

      <div className="field">
        <label htmlFor="bio">Bio</label>
        <textarea {...props('bio')} rows="4" />
        <p className={values.bio.length > BIO_LIMIT ? 'error' : 'count'}>{values.bio.length} / {BIO_LIMIT}</p>
        <Error id="bio-error" message={errors.bio} />
      </div>

      <div className="field">
        <label htmlFor="photo">Photo</label>
        <input id="photo" type="file" accept="image/*" onChange={choosePhoto} />
        {values.photo && <img className="thumb" src={values.photo} alt="Selected profile" />}
        <Error id="photo-error" message={errors.photo} />
      </div>

      <SkillTags skills={values.skills} onChange={(skills) => set('skills', skills)} />

      <button type="submit" className="save">Save profile</button>
    </form>
  );
}

export default ProfileForm;
