import { fireEvent, render, screen } from '@testing-library/react';
import RegistrationWizard from './components/RegistrationWizard';

const type = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
const button = (name) => screen.getByRole('button', { name });

test('validates each step, keeps data and logs the result', () => {
  const log = jest.spyOn(console, 'log').mockImplementation(() => {});
  render(<RegistrationWizard />);
  expect(button('Next')).toBeDisabled();
  type('Name', 'Kim');
  type('Email', 'kim@example.com');
  fireEvent.click(button('Next'));
  expect(screen.getByText('Step 2 of 3')).toBeInTheDocument();
  type('Username', 'kim');
  type('Password', 'password1');
  type('Confirm password', 'password2');
  expect(button('Next')).toBeDisabled();
  fireEvent.click(button('Previous'));
  expect(screen.getByLabelText('Name')).toHaveValue('Kim');
  fireEvent.click(button('Next'));
  type('Confirm password', 'password1');
  fireEvent.click(button('Next'));
  fireEvent.click(screen.getByLabelText('TA'));
  fireEvent.click(button('Submit'));
  expect(log).toHaveBeenCalledWith(expect.objectContaining({ username: 'kim', role: 'TA', newsletter: false }));
  log.mockRestore();
});
