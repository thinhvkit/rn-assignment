/**
 * TodoContext - Provides state management for TODO items
 * Uses React Context API for clean and robust state management
 */

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Todo, TodoContextType } from '../types';

// Action types for the reducer
type TodoAction =
  | { type: 'SET_TODOS'; payload: Todo[] }
  | { type: 'ADD_TODO'; payload: Todo }
  | { type: 'UPDATE_TODO'; payload: { id: string; updates: Partial<Omit<Todo, 'id' | 'createdAt'>> } }
  | { type: 'DELETE_TODO'; payload: string }
  | { type: 'TOGGLE_TODO'; payload: string };

// Initial state
const initialState: Todo[] = [];

// Storage key for persisting todos
const STORAGE_KEY = '@todos';

// Reducer function to handle state updates
const todoReducer = (state: Todo[], action: TodoAction): Todo[] => {
  switch (action.type) {
    case 'SET_TODOS':
      return action.payload;

    case 'ADD_TODO':
      return [...state, action.payload];

    case 'UPDATE_TODO':
      return state.map(todo =>
        todo.id === action.payload.id
          ? { ...todo, ...action.payload.updates, updatedAt: new Date() }
          : todo
      );

    case 'DELETE_TODO':
      return state.filter(todo => todo.id !== action.payload);

    case 'TOGGLE_TODO':
      return state.map(todo =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed, updatedAt: new Date() }
          : todo
      );

    default:
      return state;
  }
};

// Create context
const TodoContext = createContext<TodoContextType | undefined>(undefined);

// Helper function to generate unique IDs
const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

/**
 * TodoProvider component that wraps the app and provides TODO state management
 */
export const TodoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [todos, dispatch] = useReducer(todoReducer, initialState);

  // Load todos from AsyncStorage on app start
  useEffect(() => {
    loadTodos();
  }, []);

  // Save todos to AsyncStorage whenever todos change
  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  /**
   * Load todos from persistent storage
   */
  const loadTodos = async (): Promise<void> => {
    try {
      const storedTodos = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedTodos) {
        const parsedTodos: Todo[] = JSON.parse(storedTodos).map((todo: any) => ({
          ...todo,
          createdAt: new Date(todo.createdAt),
          updatedAt: new Date(todo.updatedAt),
        }));
        dispatch({ type: 'SET_TODOS', payload: parsedTodos });
      }
    } catch (error) {
      console.error('Error loading todos:', error);
    }
  };

  /**
   * Save todos to persistent storage
   */
  const saveTodos = async (todosToSave: Todo[]): Promise<void> => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todosToSave));
    } catch (error) {
      console.error('Error saving todos:', error);
    }
  };

  /**
   * Add a new todo item
   */
  const addTodo = (title: string, description?: string): void => {
    const newTodo: Todo = {
      id: generateId(),
      title: title.trim(),
      description: description?.trim(),
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    dispatch({ type: 'ADD_TODO', payload: newTodo });
  };

  /**
   * Update an existing todo item
   */
  const updateTodo = (id: string, updates: Partial<Omit<Todo, 'id' | 'createdAt'>>): void => {
    dispatch({ type: 'UPDATE_TODO', payload: { id, updates } });
  };

  /**
   * Delete a todo item
   */
  const deleteTodo = (id: string): void => {
    dispatch({ type: 'DELETE_TODO', payload: id });
  };

  /**
   * Toggle the completion status of a todo item
   */
  const toggleTodo = (id: string): void => {
    dispatch({ type: 'TOGGLE_TODO', payload: id });
  };

  const value: TodoContextType = {
    todos,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
  };

  return (
    <TodoContext.Provider value={value}>
      {children}
    </TodoContext.Provider>
  );
};

/**
 * Custom hook to use the TodoContext
 */
export const useTodos = (): TodoContextType => {
  const context = useContext(TodoContext);
  if (context === undefined) {
    throw new Error('useTodos must be used within a TodoProvider');
  }
  return context;
};