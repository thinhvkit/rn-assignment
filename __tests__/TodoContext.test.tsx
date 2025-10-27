/**
 * Unit tests for TodoContext
 * Tests the core functionality of TODO state management
 */

import React from 'react';
import { renderHook, act } from '@testing-library/react-native';
import { TodoProvider, useTodos } from '../src/context/TodoContext';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
}));

// Wrapper component for testing hooks
const wrapper = ({ children }: { children: React.ReactNode }) => (
  <TodoProvider>{children}</TodoProvider>
);

describe('TodoContext', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should provide initial empty todos array', () => {
    const { result } = renderHook(() => useTodos(), { wrapper });

    expect(result.current.todos).toEqual([]);
    expect(typeof result.current.addTodo).toBe('function');
    expect(typeof result.current.updateTodo).toBe('function');
    expect(typeof result.current.deleteTodo).toBe('function');
    expect(typeof result.current.toggleTodo).toBe('function');
  });

  it('should add a new todo', () => {
    const { result } = renderHook(() => useTodos(), { wrapper });

    act(() => {
      result.current.addTodo('Test TODO', 'Test description');
    });

    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0]).toMatchObject({
      title: 'Test TODO',
      description: 'Test description',
      completed: false,
    });
    expect(result.current.todos[0].id).toBeDefined();
    expect(result.current.todos[0].createdAt).toBeInstanceOf(Date);
    expect(result.current.todos[0].updatedAt).toBeInstanceOf(Date);
  });

  it('should add a todo without description', () => {
    const { result } = renderHook(() => useTodos(), { wrapper });

    act(() => {
      result.current.addTodo('Test TODO');
    });

    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0]).toMatchObject({
      title: 'Test TODO',
      description: undefined,
      completed: false,
    });
  });

  it('should update a todo', () => {
    const { result } = renderHook(() => useTodos(), { wrapper });

    // Add a todo first
    act(() => {
      result.current.addTodo('Original Title', 'Original description');
    });

    const todoId = result.current.todos[0].id;
    const originalUpdatedAt = result.current.todos[0].updatedAt;

    // Update the todo
    act(() => {
      result.current.updateTodo(todoId, {
        title: 'Updated Title',
        description: 'Updated description',
      });
    });

    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0]).toMatchObject({
      id: todoId,
      title: 'Updated Title',
      description: 'Updated description',
      completed: false,
    });
    expect(result.current.todos[0].updatedAt.getTime()).toBeGreaterThanOrEqual(originalUpdatedAt.getTime());
  });

  it('should toggle todo completion status', () => {
    const { result } = renderHook(() => useTodos(), { wrapper });

    // Add a todo first
    act(() => {
      result.current.addTodo('Test TODO');
    });

    const todoId = result.current.todos[0].id;

    // Toggle to completed
    act(() => {
      result.current.toggleTodo(todoId);
    });

    expect(result.current.todos[0].completed).toBe(true);

    // Toggle back to incomplete
    act(() => {
      result.current.toggleTodo(todoId);
    });

    expect(result.current.todos[0].completed).toBe(false);
  });

  it('should delete a todo', () => {
    const { result } = renderHook(() => useTodos(), { wrapper });

    // Add multiple todos
    act(() => {
      result.current.addTodo('TODO 1');
      result.current.addTodo('TODO 2');
    });

    expect(result.current.todos).toHaveLength(2);

    const todoIdToDelete = result.current.todos[0].id;

    // Delete first todo
    act(() => {
      result.current.deleteTodo(todoIdToDelete);
    });

    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].title).toBe('TODO 2');
  });

  it('should handle operations on non-existent todos gracefully', () => {
    const { result } = renderHook(() => useTodos(), { wrapper });

    // Try to update non-existent todo
    act(() => {
      result.current.updateTodo('non-existent-id', { title: 'Updated' });
    });

    expect(result.current.todos).toHaveLength(0);

    // Try to delete non-existent todo
    act(() => {
      result.current.deleteTodo('non-existent-id');
    });

    expect(result.current.todos).toHaveLength(0);

    // Try to toggle non-existent todo
    act(() => {
      result.current.toggleTodo('non-existent-id');
    });

    expect(result.current.todos).toHaveLength(0);
  });

  it('should trim whitespace from todo titles and descriptions', () => {
    const { result } = renderHook(() => useTodos(), { wrapper });

    act(() => {
      result.current.addTodo('  Test TODO  ', '  Test description  ');
    });

    expect(result.current.todos[0]).toMatchObject({
      title: 'Test TODO',
      description: 'Test description',
    });
  });
});