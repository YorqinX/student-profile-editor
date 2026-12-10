function ProfilePreview({ profile }) {
  return (
    <section className="preview" aria-labelledby="preview-title">
      <h2 id="preview-title">Profile Preview</h2>
      <img src={profile.photo} alt={profile.name} />
      <h3>{profile.name}</h3>
      <p>ID {profile.studentId} · Year {profile.year}</p>
      <p><strong>{profile.major}</strong></p>
      <p>{profile.bio}</p>
      <ul className="tags">
        {profile.skills.map((skill) => <li key={skill}>{skill}</li>)}
      </ul>
    </section>
  );
}

export default ProfilePreview;
