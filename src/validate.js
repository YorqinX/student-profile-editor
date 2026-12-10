export const BIO_LIMIT = 200;

export function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Enter your name.';
  if (!/^\d{10}$/.test(values.studentId)) errors.studentId = 'Student ID must be exactly 10 digits.';
  if (!values.major) errors.major = 'Choose a major.';
  if (!values.year) errors.year = 'Choose a year.';
  if (!values.bio.trim()) errors.bio = 'Write a short bio.';
  else if (values.bio.length > BIO_LIMIT) errors.bio = `Bio must be ${BIO_LIMIT} characters or fewer.`;
  if (!values.photo) errors.photo = 'Choose a photo.';
  return errors;
}
