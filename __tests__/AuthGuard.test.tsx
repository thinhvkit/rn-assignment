/**
 * Unit tests for AuthGuard component
 * Tests authentication-based conditional rendering
 */

import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Text } from 'react-native';
import { AuthGuard } from '../src/components/AuthGuard';
import { useAuth } from '../src/context/AuthContext';

// Mock the useAuth hook
jest.mock('../src/context/AuthContext', () => ({
  useAuth: jest.fn(),
}));

const mockUseAuth = useAuth as jest.MockedFunction<typeof useAuth>;

// Test child component
const TestChild = () => <Text>Protected Content</Text>;

describe('AuthGuard', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should show authentication screen when user is not authenticated', () => {
    mockUseAuth.mockReturnValue({
      isAuthenticated: false,
      authenticate: jest.fn(),
      logout: jest.fn(),
    });

    const { getByText, queryByText } = render(
      <AuthGuard>
        <TestChild />
      </AuthGuard>
    );

    expect(getByText('Secure TODO')).toBeTruthy();
    expect(getByText('Authenticate to Continue')).toBeTruthy();
    expect(queryByText('Protected Content')).toBeNull();
  });

  it('should show protected content when user is authenticated', () => {
    mockUseAuth.mockReturnValue({
      isAuthenticated: true,
      authenticate: jest.fn(),
      logout: jest.fn(),
    });

    const { getByText, queryByText } = render(
      <AuthGuard>
        <TestChild />
      </AuthGuard>
    );

    expect(getByText('Protected Content')).toBeTruthy();
    expect(queryByText('Secure TODO')).toBeNull();
    expect(queryByText('Authenticate to Continue')).toBeNull();
  });

  it('should call authenticate when authenticate button is pressed', async () => {
    const mockAuthenticate = jest.fn().mockResolvedValue(true);
    mockUseAuth.mockReturnValue({
      isAuthenticated: false,
      authenticate: mockAuthenticate,
      logout: jest.fn(),
    });

    const { getByText } = render(
      <AuthGuard>
        <TestChild />
      </AuthGuard>
    );

    const authenticateButton = getByText('Authenticate to Continue');
    fireEvent.press(authenticateButton);

    expect(mockAuthenticate).toHaveBeenCalled();
  });

  it('should display proper authentication instructions', () => {
    mockUseAuth.mockReturnValue({
      isAuthenticated: false,
      authenticate: jest.fn(),
      logout: jest.fn(),
    });

    const { getByText } = render(
      <AuthGuard>
        <TestChild />
      </AuthGuard>
    );

    expect(getByText('Your TODO list is protected with biometric authentication')).toBeTruthy();
    expect(getByText(/Use your fingerprint, face recognition, or device passcode/)).toBeTruthy();
  });
});