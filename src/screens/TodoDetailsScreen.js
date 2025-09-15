import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function TodoDetailsScreen({ route, navigation }) {
  const { todo, onEdit, onDelete } = route.params;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{todo.title}</Text>
      {todo.note ? <Text style={styles.note}>{todo.note}</Text> : null}
      <Text style={styles.status}>
        {todo.completed ? "Completed" : "Pending"}
      </Text>
      <Button title="Edit" onPress={() => onEdit(todo)} />
      <Button title="Delete" color="red" onPress={() => onDelete(todo.id)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },
  note: {
    fontSize: 16,
    color: "#888",
    marginBottom: 8,
  },
  status: {
    fontSize: 16,
    marginBottom: 16,
  },
});
