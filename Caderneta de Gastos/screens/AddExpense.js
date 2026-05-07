import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useExpenses } from '../ExpensesContext';

const AddExpense = ({ navigation }) => {
  const [description, setDescription] = useState('');
  const [value, setValue] = useState('');
  const [error, setError] = useState('');

  const { addExpense } = useExpenses();

  const saveExpense = () => {
    const normalizedValue = value.replace(',', '.').trim();
    const numValue = parseFloat(normalizedValue);
    if (!description.trim()) {
      setError('Descrição não pode estar vazia.');
      return;
    }
    if (isNaN(numValue) || numValue <= 0) {
      setError('Valor deve ser um número maior que zero.');
      return;
    }
    const newExpense = {
      id: Date.now().toString(),
      description: description.trim(),
      value: numValue,
    };
    addExpense(newExpense);
    setDescription('');
    setValue('');
    setError('');
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Adicionar Gasto</Text>
      <TextInput
        style={styles.input}
        placeholder="Descrição do gasto"
        value={description}
        onChangeText={setDescription}
      />
      <TextInput
        style={styles.input}
        placeholder="Valor (R$)"
        value={value}
        onChangeText={setValue}
        keyboardType="decimal-pad"
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <TouchableOpacity style={styles.saveButton} onPress={saveExpense}>
        <Text style={styles.saveButtonText}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  error: {
    color: '#e74c3c',
    fontSize: 16,
    marginBottom: 15,
    textAlign: 'center',
  },
  saveButton: {
    backgroundColor: '#27ae60',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default AddExpense;