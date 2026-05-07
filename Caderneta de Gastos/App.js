import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { ExpensesProvider } from './ExpensesContext';
import ExpenseList from './screens/ExpenseList';
import AddExpense from './screens/AddExpense';

const Stack = createStackNavigator();

export default function App() {
  return (
    <ExpensesProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="ExpenseList">
          <Stack.Screen name="ExpenseList" component={ExpenseList} options={{ title: 'Meus Gastos' }} />
          <Stack.Screen name="AddExpense" component={AddExpense} options={{ title: 'Adicionar Gasto' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </ExpensesProvider>
  );
}
