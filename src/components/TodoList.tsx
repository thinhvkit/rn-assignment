/**
 * TodoList - Main component that displays the list of TODO items
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTodos } from '../context/TodoContext';
import { useAuth } from '../context/AuthContext';
import { TodoItem } from './TodoItem';
import { AddTodoForm } from './AddTodoForm';
import { Todo } from '../types';

/**
 * TodoList component displays the main TODO application interface
 */
export const TodoList: React.FC = () => {
  const { todos, addTodo, updateTodo, deleteTodo, toggleTodo } = useTodos();
  const { logout } = useAuth();
  const [showAddForm, setShowAddForm] = useState<boolean>(false);

  /**
   * Handle adding a new TODO item
   */
  const handleAddTodo = (title: string, description?: string): void => {
    addTodo(title, description);
    setShowAddForm(false);
  };

  /**
   * Render individual TODO item
   */
  const renderTodoItem = ({ item }: { item: Todo }) => (
    <TodoItem
      todo={item}
      onToggle={toggleTodo}
      onUpdate={updateTodo}
      onDelete={deleteTodo}
    />
  );

  /**
   * Render empty state when no todos exist
   */
  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateIcon}>📝</Text>
      <Text style={styles.emptyStateTitle}>No TODOs yet</Text>
      <Text style={styles.emptyStateDescription}>
        Tap the + button to create your first TODO item
      </Text>
    </View>
  );

  /**
   * Get todo statistics
   */
  const completedTodos = todos.filter(todo => todo.completed).length;
  const totalTodos = todos.length;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Secure TODO</Text>
          <Text style={styles.headerSubtitle}>
            {totalTodos === 0
              ? 'No tasks'
              : `${completedTodos} of ${totalTodos} completed`
            }
          </Text>
        </View>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={logout}
        >
          <Text style={styles.logoutButtonText}>🔒</Text>
        </TouchableOpacity>
      </View>

      {/* TODO List */}
      <FlatList
        data={todos}
        renderItem={renderTodoItem}
        keyExtractor={item => item.id}
        contentContainerStyle={[
          styles.listContainer,
          todos.length === 0 && styles.emptyListContainer
        ]}
        ListEmptyComponent={renderEmptyState}
        showsVerticalScrollIndicator={false}
      />

      {/* Add Button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => setShowAddForm(true)}
        activeOpacity={0.8}
      >
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>

      {/* Add TODO Form Modal */}
      <AddTodoForm
        visible={showAddForm}
        onClose={() => setShowAddForm(false)}
        onAdd={handleAddTodo}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 2,
  },
  logoutButton: {
    padding: 8,
    borderRadius: 8,
  },
  logoutButtonText: {
    fontSize: 20,
  },
  listContainer: {
    paddingTop: 16,
    paddingBottom: 80, // Space for floating add button
  },
  emptyListContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  emptyState: {
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyStateIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
  },
  emptyStateDescription: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
    lineHeight: 22,
  },
  addButton: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#3498db',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#3498db',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  addButtonText: {
    fontSize: 24,
    color: '#ffffff',
    fontWeight: '600',
  },
});