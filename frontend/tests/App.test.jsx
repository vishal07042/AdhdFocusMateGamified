import React from 'react';
import { render, screen } from '@testing-library/react';
import App from '../src/App';

test('renders setup link', () => {
    render(<App />);
    const linkElement = screen.getByText(/Video Conferencing App Setup/i);
    expect(linkElement).toBeInTheDocument();
});
