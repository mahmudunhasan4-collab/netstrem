// Jest setup file to mock Supabase client for all tests
jest.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: {
      signIn: jest.fn(),
      signUp: jest.fn(),
      signOut: jest.fn(),
  onAuthStateChange: jest.fn(() => ({ data: { subscription: { unsubscribe: jest.fn() } } })),
      getSession: jest.fn(() => Promise.resolve({ data: { session: { user: { id: 'test-id', email: 'test@example.com' } } } }))
    },
    from: jest.fn(() => ({ select: jest.fn(), insert: jest.fn(), update: jest.fn(), delete: jest.fn() })),
    storage: { from: jest.fn(() => ({ download: jest.fn(), upload: jest.fn() })) },
    // Add more mocks as needed
  })
}));

// Dummy test to prevent Jest suite error
test('setupTests dummy', () => {
  expect(true).toBe(true);
});
