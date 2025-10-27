/**
 * Unit tests for TodoItem component
 * Tests the individual TODO item rendering and interactions
 */

import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Alert } from 'react-native';
import { TodoItem } from '../src/components/TodoItem';
import { Todo } from '../src/types';

// Access the mocked Alert
const mockAlert = Alert.alert as jest.MockedFunction<typeof Alert.alert>;

// Sample todo data for testing
const mockTodo: Todo = {
  id: '1',
  title: 'Test TODO',
  description: 'Test description',
  completed: false,
  createdAt: new Date('2023-01-01T00:00:00.000Z'),
  updatedAt: new Date('2023-01-01T00:00:00.000Z'),
};

const mockProps = {
  todo: mockTodo,
  onToggle: jest.fn(),
  onUpdate: jest.fn(),
  onDelete: jest.fn(),
};

describe('TodoItem', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockAlert.mockClear();
  });

  it('should render todo item correctly', () => {
    const { getByText } = render(<TodoItem {...mockProps} />);

    expect(getByText('Test TODO')).toBeTruthy();
    expect(getByText('Test description')).toBeTruthy();
    expect(getByText(/Created:/)).toBeTruthy();
  });

  it('should render completed todo with proper styling', () => {
    const completedTodo = { ...mockTodo, completed: true };
    const { getByText } = render(
      <TodoItem {...mockProps} todo={completedTodo} />
    );

    const titleElement = getByText('Test TODO');
    expect(titleElement.props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          textDecorationLine: 'line-through',
        }),
      ])
    );
  });

  it('should call onToggle when checkbox is pressed', () => {
    const { getByTestId } = render(<TodoItem {...mockProps} />);

    const checkbox = getByTestId('checkbox');
    fireEvent.press(checkbox);

    expect(mockProps.onToggle).toHaveBeenCalledWith('1');
  });

  it('should show checkmark for completed todos', () => {
    const completedTodo = { ...mockTodo, completed: true };
    const { getByText } = render(
      <TodoItem {...mockProps} todo={completedTodo} />
    );

    expect(getByText('✓')).toBeTruthy();
  });

  it('should enter edit mode when edit button is pressed', () => {
    const { getByText } = render(<TodoItem {...mockProps} />);

    const editButton = getByText('✏️');
    fireEvent.press(editButton);

    // Should show edit inputs
    expect(getByText('Cancel')).toBeTruthy();
    expect(getByText('Save')).toBeTruthy();
  });

  it('should save changes when save button is pressed', () => {
    const { getByText, getByDisplayValue } = render(<TodoItem {...mockProps} />);

    // Enter edit mode
    const editButton = getByText('✏️');
    fireEvent.press(editButton);

    // Update title
    const titleInput = getByDisplayValue('Test TODO');
    fireEvent.changeText(titleInput, 'Updated TODO');

    // Save changes
    const saveButton = getByText('Save');
    fireEvent.press(saveButton);

    expect(mockProps.onUpdate).toHaveBeenCalledWith('1', {
      title: 'Updated TODO',
      description: 'Test description',
    });
  });

  it('should cancel edit mode when cancel button is pressed', () => {
    const { getByText, queryByText } = render(<TodoItem {...mockProps} />);

    // Enter edit mode
    const editButton = getByText('✏️');
    fireEvent.press(editButton);

    // Cancel edit
    const cancelButton = getByText('Cancel');
    fireEvent.press(cancelButton);

    // Should be back to display mode
    expect(queryByText('Cancel')).toBeNull();
    expect(queryByText('Save')).toBeNull();
    expect(getByText('Test TODO')).toBeTruthy();
  });

  it('should show alert when trying to save empty title', () => {
    const { getByText, getByDisplayValue } = render(<TodoItem {...mockProps} />);

    // Enter edit mode
    const editButton = getByText('✏️');
    fireEvent.press(editButton);

    // Clear title
    const titleInput = getByDisplayValue('Test TODO');
    fireEvent.changeText(titleInput, '   ');

    // Try to save
    const saveButton = getByText('Save');
    fireEvent.press(saveButton);

    expect(mockAlert).toHaveBeenCalledWith('Error', 'Title cannot be empty');
    expect(mockProps.onUpdate).not.toHaveBeenCalled();
  });

  it('should show delete confirmation when delete button is pressed', () => {
    const { getByText } = render(<TodoItem {...mockProps} />);

    const deleteButton = getByText('🗑️');
    fireEvent.press(deleteButton);

    expect(mockAlert).toHaveBeenCalledWith(
      'Delete TODO',
      'Are you sure you want to delete this TODO item?',
      expect.arrayContaining([
        expect.objectContaining({ text: 'Cancel' }),
        expect.objectContaining({ text: 'Delete' }),
      ])
    );
  });

  it('should handle todo without description', () => {
    const todoWithoutDescription = { ...mockTodo, description: undefined };
    const { getByText, queryByText } = render(
      <TodoItem {...mockProps} todo={todoWithoutDescription} />
    );

    expect(getByText('Test TODO')).toBeTruthy();
    expect(queryByText('Test description')).toBeNull();
  });

  it('should format date correctly', () => {
    const { getByText } = render(<TodoItem {...mockProps} />);

    // The date should be formatted as "Created: Jan 1, 12:00 AM" or similar
    expect(getByText(/Created: Jan 1/)).toBeTruthy();
  });
});