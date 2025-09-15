import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function TodoItem({ todo, onToggle, onDelete, onPress }) {
  return (
    <TouchableOpacity style={styles.row} onPress={() => onPress(todo)}>
      <View style={styles.info}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Ionicons
            name={todo.completed ? "checkmark-circle" : "ellipse-outline"}
            size={18}
            color={todo.completed ? "green" : "gray"}
            style={{ marginRight: 6 }}
          />
          <Text style={[styles.title, todo.completed && styles.completed]}>
            {todo.title}
          </Text>
        </View>
        {todo.note ? (
          <Text style={styles.note}>{todo.note}</Text>
        ) : null}
      </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => onToggle(todo.id)}>
          <Ionicons
            name={todo.completed ? "checkmark-circle" : "ellipse-outline"}
            size={24}
            color={todo.completed ? "green" : "gray"}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onDelete(todo.id)}>
          <Ionicons name="trash" size={24} color="red" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
  completed: {
    textDecorationLine: "line-through",
    color: "gray",
  },
  note: {
    fontSize: 14,
    color: "#888",
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 8,
  },
});
