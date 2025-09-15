
import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function TodoEditModal({ route, navigation }) {
  const { todo = {}, onSave } = route.params;
  const [title, setTitle] = useState(todo.title || "");
  const [note, setNote] = useState(todo.note || "");

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Title</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="Todo title"
      />
      <Text style={styles.label}>Note</Text>
      <TextInput
        style={styles.input}
        value={note}
        onChangeText={setNote}
        placeholder="Optional note"
      />
      <Button
        title="Save"
        onPress={() => {
          if (title.trim()) {
            onSave({ ...todo, title, note });
            navigation.goBack();
          }
        }}
      />
      <Button title="Cancel" color="gray" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#fff",
  },
  label: {
    fontSize: 16,
    marginBottom: 4
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    padding: 8,
    marginBottom: 12,
    fontSize: 16,
  },
});
   