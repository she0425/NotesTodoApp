import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@persistent_notes_list';

export const StorageService = {
  // READ: Load list from storage and parse back to array
  getNotes: async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (error) {
      console.log('Error reading notes from storage:', error);
      return [];
    }
  },

  // CREATE / UPDATE / DELETE: Save updated array to storage using JSON.stringify
  saveNotes: async (notes) => {
    try {
      const jsonValue = JSON.stringify(notes);
      await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    } catch (error) {
      console.log('Error saving notes to storage:', error);
    }
  },

  // CLEAR: Hard reset database helper
  clearAllNotes: async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.log('Error clearing storage:', error);
    }
  },
};