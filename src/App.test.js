import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App';

// The profile form comes first; the hidden wizard has a "Name" field too.
const type = (label, value) => fireEvent.change(screen.getAllByLabelText(label)[0], { target: { value } });
const save = () => fireEvent.click(screen.getByRole('button', { name: 'Save profile' }));

test('blocks an empty or invalid form', () => {
  render(<App />);
  type('Student ID (10 digits)', '123');
  type('Bio', 'a'.repeat(201));
  save();
  expect(screen.getByText('Enter your name.')).toBeInTheDocument();
  expect(screen.getByText('Student ID must be exactly 10 digits.')).toBeInTheDocument();
  expect(screen.getByText('Bio must be 200 characters or fewer.')).toBeInTheDocument();
  expect(screen.queryByText('Profile Preview')).not.toBeInTheDocument();
});

test('adds and removes tags, then shows the preview', async () => {
  render(<App />);
  type('Name', 'Kim Minho');
  type('Student ID (10 digits)', '2024123456');
  type('Major', 'Computer Engineering');
  fireEvent.click(screen.getByLabelText('3'));
  type('Bio', 'Hello');
  const file = new File(['x'], 'me.png', { type: 'image/png' });
  fireEvent.change(screen.getByLabelText('Photo'), { target: { files: [file] } });
  await waitFor(() => expect(screen.getByAltText('Selected profile')).toBeInTheDocument());
  for (const skill of ['react', 'css']) {
    type('Skills (press Enter to add)', skill);
    fireEvent.keyDown(screen.getByLabelText('Skills (press Enter to add)'), { key: 'Enter' });
  }
  fireEvent.click(screen.getByRole('button', { name: 'Remove css' }));
  save();
  expect(screen.getByText('Profile Preview')).toBeInTheDocument();
  expect(screen.getByText('ID 2024123456 · Year 3')).toBeInTheDocument();
});
