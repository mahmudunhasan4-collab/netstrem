import React from 'react';
import { render, screen } from '@testing-library/react';
import { act } from 'react';
import '@testing-library/jest-dom';
import Login from '../pages/Login';
import Register from '../pages/Register';
import { AuthProvider } from '../context/AuthContext';

describe('Authentication', () => {
  it('renders login form', async () => {
      await act(async () => {
        render(
          <AuthProvider>
            <Login />
          </AuthProvider>
        );
      });
      expect(screen.getAllByText(/login/i)[0]).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/password/i)).toBeInTheDocument();
  });

  it('renders registration form', async () => {
      await act(async () => {
        render(
          <AuthProvider>
            <Register />
          </AuthProvider>
        );
      });
      expect(screen.getAllByText(/register/i)[0]).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/password/i)).toBeInTheDocument();
  });

});
