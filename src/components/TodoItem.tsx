/**
 * TodoItem - Individual TODO item component with edit, delete, and toggle functionality
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Alert,
  StyleSheet,
} from 'react-native';
import { Todo } from '../types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Omit<Todo, 'id' | 'createdAt'>>) => void;
  onDelete: (id: string) => void;
}

/**
 * TodoItem component displays a single TODO item with interactive controls
 */
export const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  onToggle,
  onUpdate,
  onDelete,
}) => {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editTitle, setEditTitle] = useState<string>(todo.title);
  const [editDescription, setEditDescription] = useState<string>(todo.description || '');

  /**
   * Handle saving edits to the TODO item
   */
  const handleSave = (): void => {
    const trimmedTitle = editTitle.trim();
    const trimmedDescription = editDescription.trim();

    if (!trimmedTitle) {
      Alert.alert('Error', 'Title cannot be empty');
      return;
    }

    onUpdate(todo.id, {
      title: trimmedTitle,
      description: trimmedDescription || undefined,
    });
    setIsEditing(false);
  };

  /**
   * Handle canceling edits
   */
  const handleCancel = (): void => {
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
    setIsEditing(false);
  };

  /**
   * Handle delete confirmation
   */
  const handleDelete = (): void => {
    Alert.alert(
      'Delete TODO',
      'Are you sure you want to delete this TODO item?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => onDelete(todo.id)
        },
      ]
    );
  };

  /**
   * Format date for display
   */
  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (isEditing) {
    // Edit mode UI
    return (
      <View style={styles.container}>
        <View style={styles.editContainer}>
          <TextInput
            style={styles.editTitleInput}
            value={editTitle}
            onChangeText={setEditTitle}
            placeholder="TODO title"
            multiline
            autoFocus
          />
          <TextInput
            style={styles.editDescriptionInput}
            value={editDescription}
            onChangeText={setEditDescription}
            placeholder="Description (optional)"
            multiline
          />
          <View style={styles.editActions}>
            <TouchableOpacity
              style={[styles.actionButton, styles.cancelButton]}
              onPress={handleCancel}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, styles.saveButton]}
              onPress={handleSave}
            >
              <Text style={styles.saveButtonText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }

  // Display mode UI
  return (
    <View style={[styles.container, todo.completed && styles.completedContainer]}>
      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={() => onToggle(todo.id)}
        testID="checkbox"
      >
        <View style={[styles.checkbox, todo.completed && styles.checkedCheckbox]}>
          {todo.completed && <Text style={styles.checkmark}>✓</Text>}
        </View>
      </TouchableOpacity>

      <View style={styles.contentContainer}>
        <Text style={[styles.title, todo.completed && styles.completedText]}>
          {todo.title}
        </Text>
        {todo.description && (
          <Text style={[styles.description, todo.completed && styles.completedText]}>
            {todo.description}
          </Text>
        )}
        <Text style={styles.dateText}>
          Created: {formatDate(todo.createdAt)}
        </Text>
      </View>

      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={styles.editActionButton}
          onPress={() => setIsEditing(true)}
        >
          <Text style={styles.editActionText}>✏️</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.deleteActionButton}
          onPress={handleDelete}
        >
          <Text style={styles.deleteActionText}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginVertical: 4,
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  completedContainer: {
    backgroundColor: '#f8f9fa',
    opacity: 0.8,
  },
  checkboxContainer: {
    marginRight: 12,
    marginTop: 2,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#3498db',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkedCheckbox: {
    backgroundColor: '#3498db',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  contentContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 8,
    lineHeight: 20,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#95a5a6',
  },
  dateText: {
    fontSize: 12,
    color: '#bdc3c7',
  },
  actionsContainer: {
    flexDirection: 'row',
    marginLeft: 8,
  },
  editActionButton: {
    padding: 8,
    marginRight: 4,
  },
  deleteActionButton: {
    padding: 8,
  },
  editActionText: {
    fontSize: 16,
  },
  deleteActionText: {
    fontSize: 16,
  },
  editContainer: {
    flex: 1,
  },
  editTitleInput: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    borderBottomWidth: 1,
    borderBottomColor: '#3498db',
    paddingVertical: 8,
    marginBottom: 12,
  },
  editDescriptionInput: {
    fontSize: 14,
    color: '#7f8c8d',
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
    paddingVertical: 8,
    marginBottom: 16,
    minHeight: 40,
  },
  editActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  actionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginLeft: 8,
  },
  cancelButton: {
    backgroundColor: '#ecf0f1',
  },
  saveButton: {
    backgroundColor: '#3498db',
  },
  cancelButtonText: {
    color: '#7f8c8d',
    fontWeight: '600',
  },
  saveButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
});