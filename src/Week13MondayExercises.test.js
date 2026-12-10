import { fireEvent, render, screen } from '@testing-library/react';
import Exercises from './components/Week13MondayExercises';

const type = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });

test('limits the bio, validates and resets the form, warns above 3 skills', () => {
  render(<Exercises />);
  type('Your bio', 'a'.repeat(250));
  expect(screen.getByText('200 / 200')).toBeInTheDocument();
  expect(screen.getByLabelText('Your bio')).toBeDisabled();
  fireEvent.click(screen.getByRole('button', { name: 'Send' }));
  expect(screen.getByText('Name is required')).toBeInTheDocument();
  type('Name', 'Kim');
  type('Email', 'k@x.co');
  type('Message', 'Hi');
  fireEvent.click(screen.getByRole('button', { name: 'Send' }));
  expect(screen.getByRole('status')).toHaveTextContent('Thank you, Kim!');
  expect(screen.getByLabelText('Name')).toHaveValue('');
  ['HTML', 'CSS', 'JavaScript', 'React'].forEach((s) => fireEvent.click(screen.getByLabelText(s)));
  expect(screen.getByText('Please select at most 3 skills.')).toBeInTheDocument();
});
