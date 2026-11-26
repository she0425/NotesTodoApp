import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, FlatList, Alert } from 'react-native';
import { StorageService } from './StorageService';
import NoteItem from './NoteItem';
import { styles } from './styles';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [inputText, setInputText] = useState('');
  const [editingId, setEditingId] = useState(null);

  // READ OPERATION: Runs ONCE when component mounts ([] dependency array)
  useEffect(() => {
    loadNotesFromStorage();
  }, []);

  const loadNotesFromStorage = async () => {
    const loadedNotes = await StorageService.getNotes();
    setNotes(loadedNotes);
  };

  // CREATE & UPDATE OPERATIONS
  const handleSaveNote = async () => {
    if (inputText.trim() === '') {
      Alert.alert('Validation Error', 'Please enter some text before saving.');
      return;
    }

    let updatedNotes;

    if (editingId !== null) {
      // UPDATE: Modify existing item
      updatedNotes = notes.map((item) =>
        item.id === editingId ? { ...item, text: inputText } : item
      );
      setEditingId(null);
    } else {
      // CREATE: Add new item
      const newNote = {
        id: Date.now().toString(),
        text: inputText,
      };
      updatedNotes = [newNote, ...notes];
    }

    setNotes(updatedNotes);
    await StorageService.saveNotes(updatedNotes);
    setInputText('');
  };

  // START EDIT MODE
  const handleStartEdit = (note) => {
    setInputText(note.text);
    setEditingId(note.id);
  };

  // CANCEL EDIT MODE
  const handleCancelEdit = () => {
    setInputText('');
    setEditingId(null);
  };

  // DELETE OPERATION
  const handleDeleteNote = async (id) => {
    const updatedNotes = notes.filter((item) => item.id !== id);
    setNotes(updatedNotes);
    await StorageService.saveNotes(updatedNotes);

    if (editingId === id) {
      handleCancelEdit();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Activity 7: Persistent Notes</Text>

      {/* Input / Form Section */}
      <View style={styles.inputSection}>
        <Text style={styles.sectionTitle}>
          {editingId ? 'Edit Note' : 'Add New Note'}
        </Text>
        <TextInput
          style={styles.input}
          placeholder="Type your note here..."
          value={inputText}
          onChangeText={setInputText}
        />
        <View style={styles.buttonRow}>
          <View style={styles.buttonWrapper}>
            <Button
              title={editingId ? 'Update Note' : 'Add Note'}
              color="green"
              onPress={handleSaveNote}
            />
          </View>
          {editingId && (
            <View style={styles.buttonWrapper}>
              <Button
                title="Cancel"
                color="gray"
                onPress={handleCancelEdit}
              />
            </View>
          )}
        </View>
      </View>

      {/* Notes List Section */}
      <View style={styles.listSection}>
        {notes.length === 0 ? (
          <Text style={styles.emptyText}>No saved notes found in storage.</Text>
        ) : (
          <FlatList
            data={notes}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <NoteItem
                note={item}
                onEdit={handleStartEdit}
                onDelete={handleDeleteNote}
              />
            )}
          />
        )}
      </View>
    </View>
  );
}