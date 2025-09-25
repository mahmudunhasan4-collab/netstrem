import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { act } from 'react';
import Repositories from '../pages/Repositories';
import { AuthProvider } from '../context/AuthContext';

describe('Repositories', () => {
  it('renders repository management UI', async () => {
      await act(async () => {
        render(
          <AuthProvider>
            <Repositories />
          </AuthProvider>
        );
      });
      expect(screen.getAllByText(/repositories/i)[0]).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add repository/i })).toBeInTheDocument();
  });

  // More tests can be added for add/remove/list repositories with mock Supabase
});
