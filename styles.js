import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  inputSection: {
    borderWidth: 2,
    borderColor: '#333',
    padding: 15,
    marginBottom: 20,
    borderRadius: 8,
    backgroundColor: '#eee',
  },
  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
    fontSize: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  buttonWrapper: {
    flex: 1,
  },
  listSection: {
    flex: 1,
  },
  emptyText: {
    textAlign: 'center',
    color: 'gray',
    marginTop: 20,
    fontStyle: 'italic',
  },
  noteCard: {
    borderWidth: 1,
    borderColor: '#333',
    padding: 15,
    marginBottom: 12,
    borderRadius: 6,
    backgroundColor: '#fafafa',
  },
  noteText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 10,
  },
  cardActionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
});