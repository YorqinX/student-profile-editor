import { fireEvent, render, screen } from '@testing-library/react';
import Form from './components/CourseFeedbackForm';

const type = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
const send = () => screen.getByRole('button', { name: 'Send feedback' });

test('needs required fields, checks the ID and thanks the student', () => {
  render(<Form />);
  expect(send()).toBeDisabled();
  type('Student name', 'Kim');
  type('Student ID (8 digits)', '123');
  fireEvent.click(screen.getByLabelText('5 stars'));
  fireEvent.click(send());
  expect(screen.getByRole('alert')).toHaveTextContent('exactly 8 digits');
  type('Student ID (8 digits)', '20241234');
  fireEvent.click(send());
  expect(screen.getByRole('status')).toHaveTextContent('Thank you, Kim!');
});
