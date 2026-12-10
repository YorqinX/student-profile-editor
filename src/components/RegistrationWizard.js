import { useState } from 'react';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY = { name: '', email: '', username: '', password: '', confirm: '', role: '', newsletter: false };

// One validity check per step.
const stepValid = [
  (v) => v.name.trim().length >= 2 && EMAIL.test(v.email),
  (v) => v.username.length >= 3 && !/\s/.test(v.username) && v.password.length >= 8 && v.confirm === v.password,
  (v) => v.role !== '',
];

function Field({ label, hint, invalid, ...input }) {
  return (
    <div className="field">
      <label>
        {label}
        <input {...input} aria-invalid={invalid} />
      </label>
      {invalid && <p className="error">{hint}</p>}
    </div>
  );
}

function RegistrationWizard() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState(EMPTY); // kept here so Previous loses nothing
  const [done, setDone] = useState(false);

  const set = (field, value) => {
    setDone(false);
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  // Props for a text input. The hint appears once something is typed and it is wrong.
  const text = (field, isOk) => ({
    value: values[field],
    onChange: (e) => set(field, e.target.value),
    invalid: values[field] !== '' && !isOk(values[field]),
  });

  const submit = (event) => {
    event.preventDefault();
    if (!stepValid[step](values)) return;
    if (step < 2) {
      setStep(step + 1);
    } else {
      console.log(values);
      setDone(true);
    }
  };

  return (
    <form onSubmit={submit} noValidate>
      <h2>Step {step + 1} of 3</h2>
      <div className="progress" aria-hidden="true">
        {[0, 1, 2].map((i) => <span key={i} className={i <= step ? 'on' : ''} />)}
      </div>

      {step === 0 && (
        <>
          <Field label="Name" hint="At least 2 characters." {...text('name', (v) => v.trim().length >= 2)} />
          <Field label="Email" type="email" hint="Enter a valid email." {...text('email', (v) => EMAIL.test(v))} />
        </>
      )}

      {step === 1 && (
        <>
          <Field label="Username" hint="At least 3 characters, no spaces." {...text('username', (v) => v.length >= 3 && !/\s/.test(v))} />
          <Field label="Password" type="password" hint="At least 8 characters." {...text('password', (v) => v.length >= 8)} />
          <Field label="Confirm password" type="password" hint="Passwords do not match." {...text('confirm', (v) => v === values.password)} />
        </>
      )}

      {step === 2 && (
        <>
          <fieldset className="field">
            <legend>Role</legend>
            {['Student', 'TA', 'Instructor'].map((role) => (
              <label key={role} className="radio">
                <input type="radio" name="role" checked={values.role === role} onChange={() => set('role', role)} />
                {role}
              </label>
            ))}
          </fieldset>
          <label className="field radio">
            <input type="checkbox" checked={values.newsletter} onChange={(e) => set('newsletter', e.target.checked)} />
            Subscribe to newsletter
          </label>
          <h3>Review summary</h3>
          <dl>
            <dt>Name</dt><dd>{values.name}</dd>
            <dt>Email</dt><dd>{values.email}</dd>
            <dt>Username</dt><dd>{values.username}</dd>
            <dt>Password</dt><dd>{'•'.repeat(values.password.length)}</dd>
            <dt>Role</dt><dd>{values.role || 'Not chosen'}</dd>
            <dt>Newsletter</dt><dd>{values.newsletter ? 'Yes' : 'No'}</dd>
          </dl>
        </>
      )}

      <div className="actions">
        {step > 0 && <button type="button" className="save" onClick={() => setStep(step - 1)}>Previous</button>}
        <button type="submit" className="save" disabled={!stepValid[step](values)}>{step < 2 ? 'Next' : 'Submit'}</button>
      </div>
      {done && <p role="status">Registration submitted.</p>}
    </form>
  );
}

export default RegistrationWizard;
