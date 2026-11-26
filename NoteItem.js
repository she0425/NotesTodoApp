import React from 'react';
import { View, Text, Button } from 'react-native';
import { styles } from './styles';

export default function NoteItem({ note, onEdit, onDelete }) {
  return (
    <View style={styles.noteCard}>
      <Text style={styles.noteText}>{note.text}</Text>
      <View style={styles.cardActionRow}>
        <View style={styles.buttonWrapper}>
          <Button
            title="Edit"
            color="#f0ad4e"
            onPress={() => onEdit(note)}
          />
        </View>
        <View style={styles.buttonWrapper}>
          <Button
            title="Delete"
            color="#d9534f"
            onPress={() => onDelete(note.id)}
          />
        </View>
      </View>
    </View>
  );
}