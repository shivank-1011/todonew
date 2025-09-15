import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import TodoItem from "../../components/TodoItem";

export default function CompletedScreen({
  todos,
  onToggle,
  onPress,
  onDelete,
}) {
  const completed = todos.filter((t) => t.completed);
  if (!completed.length) {
    return (
      <View style={styles.empty}>
        <Text>No todos yet</Text>
      </View>
    );
  }
  return (
    <FlatList
      data={completed}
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
