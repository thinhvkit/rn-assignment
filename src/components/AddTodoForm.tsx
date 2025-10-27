/**
 * AddTodoForm - Component for adding new TODO items
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

interface AddTodoFormProps {
  visible: boolean;
  onClose: () => void;
  onAdd: (title: string, description?: string) => void;
}

/**
 * AddTodoForm component displays a modal form for creating new TODO items
 */
export const AddTodoForm: React.FC<AddTodoFormProps> = ({
  visible,
  onClose,
  onAdd,
}) => {
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');

  /**
   * Handle form submission
   */
  const handleSubmit = (): void => {
    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    if (!trimmedTitle) {
      Alert.alert('Error', 'Please enter a title for your TODO');
      return;
    }

    onAdd(trimmedTitle, trimmedDescription || undefined);
    handleReset();
  };

  /**
   * Reset form fields
   */
  const handleReset = (): void => {
    setTitle('');
    setDescription('');
  };

  /**
   * Handle modal close
   */
  const handleClose = (): void => {
    handleReset();
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={handleClose}>
            <Text style={styles.cancelButton}>Cancel</Text>
          </TouchableOpacity>
          <Text style={styles.title}>New TODO</Text>
          <TouchableOpacity onPress={handleSubmit}>
            <Text style={[styles.addButton, !title.trim() && styles.disabledButton]}>
              Add
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Title *</Text>
            <TextInput
              style={styles.titleInput}
              value={title}
              onChangeText={setTitle}
              placeholder="Enter TODO title"
              multiline
              autoFocus
              returnKeyType="next"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              style={styles.descriptionInput}
              value={description}
              onChangeText={setDescription}
              placeholder="Enter description (optional)"
              multiline
              returnKeyType="done"
              onSubmitEditing={handleSubmit}
            />
          </View>

          <TouchableOpacity
            style={[styles.submitButton, !title.trim() && styles.disabledSubmitButton]}
            onPress={handleSubmit}
            disabled={!title.trim()}
          >
            <Text style={[styles.submitButtonText, !title.trim() && styles.disabledSubmitButtonText]}>
              Create TODO
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
  },
  cancelButton: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  addButton: {
    fontSize: 16,
    color: '#3498db',
    fontWeight: '600',
  },
  disabledButton: {
    color: '#bdc3c7',
  },
  form: {
    flex: 1,
    padding: 16,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
  },
  titleInput: {
    fontSize: 16,
    color: '#2c3e50',
    borderWidth: 1,
    borderColor: '#ecf0f1',
    borderRadius: 12,
    padding: 16,
    minHeight: 50,
    textAlignVertical: 'top',
  },
  descriptionInput: {
    fontSize: 14,
    color: '#7f8c8d',
    borderWidth: 1,
    borderColor: '#ecf0f1',
    borderRadius: 12,
    padding: 16,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: '#3498db',
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 16,
  },
  disabledSubmitButton: {
    backgroundColor: '#ecf0f1',
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  disabledSubmitButtonText: {
    color: '#bdc3c7',
  },
});