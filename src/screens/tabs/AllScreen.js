import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import TodoItem from "../../components/TodoItem";

export default function AllScreen({ todos, onToggle, onPress, onDelete }) {
  if (!todos.length) {
    return (
      <View style={styles.empty}>
        <Text>No todos yet</Text>
      </View>
    );
  }
  return (
    <FlatList
      data={todos}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TodoItem
          todo={item}
          onToggle={onToggle}
          onPress={onPress}
          onDelete={onDelete}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
