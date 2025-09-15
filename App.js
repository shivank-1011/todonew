import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import Ionicons from "react-native-vector-icons/Ionicons";
import { ActivityIndicator, Alert, View } from "react-native";
import { loadTodos, saveTodos, makeTodo } from "./src/storage/todos";
import AllScreen from "./src/screens/tabs/AllScreen";
import CompletedScreen from "./src/screens/tabs/CompletedScreen";
import PendingScreen from "./src/screens/tabs/PendingScreen";
import SettingsScreen from "./src/screens/SettingsScreen";
import TodoDetailsScreen from "./src/screens/TodoDetailsScreen";
import TodoEditModal from "./src/screens/TodoEditModal";

const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

export default function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTodos()
      .then(setTodos)
      .catch(() => Alert.alert("Error", "Failed to load todos"))
      .finally(() => setLoading(false));
  }, []);

  function handleToggle(id) {
    const updated = todos.map((t) =>
      t.id === id ? { ...t, completed: !t.completed, updatedAt: Date.now() } : t
    );
    setTodos(updated);
    saveTodos(updated).catch(() =>
      Alert.alert("Error", "Failed to save todos")
    );
  }

  function handleDelete(id) {
    const updated = todos.filter((t) => t.id !== id);
    setTodos(updated);
    saveTodos(updated).catch(() =>
      Alert.alert("Error", "Failed to save todos")
    );
  }

  function handleSave(todo) {
    let updated;
    if (todo.id) {
      updated = todos.map((t) =>
        t.id === todo.id ? { ...todo, ...todo, updatedAt: Date.now() } : t
      );
    } else {
      updated = [makeTodo(todo.title, todo.note), ...todos];
    }
    setTodos(updated);
    saveTodos(updated).catch(() =>
      Alert.alert("Error", "Failed to save todos")
    );
  }

  function ListStack(ScreenComponent, filter) {
    return (
      <Stack.Navigator>
        <Stack.Screen
          name="List"
          options={({ navigation }) => ({
            title: filter,
            headerRight: () => (
              <Ionicons
                name="add"
                size={28}
                style={{ marginRight: 16 }}
                onPress={() =>
                  navigation.navigate("EditModal", { onSave: handleSave })
                }
              />
            ),
          })}
        >
          {(props) => (
            <ScreenComponent
              {...props}
              todos={todos}
              onToggle={handleToggle}
              onPress={(todo) =>
                props.navigation.navigate("Details", {
                  todo,
                  onEdit: handleSave,
                  onDelete: handleDelete,
                })
              }
              onDelete={handleDelete}
            />
          )}
        </Stack.Screen>
        <Stack.Screen
          name="Details"
          component={TodoDetailsScreen}
          initialParams={{ onEdit: handleSave, onDelete: handleDelete }}
        />
        <Stack.Screen
          name="EditModal"
          component={TodoEditModal}
          options={{ presentation: "modal", title: "Add/Edit Todo" }}
          initialParams={{ onSave: handleSave }}
        />
      </Stack.Navigator>
    );
  }

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Drawer.Navigator
        screenOptions={({ route }) => ({
          drawerIcon: ({ color, size }) => {
            let iconName;
            if (route.name === "Todos") iconName = "checkbox-outline";
            else if (route.name === "Settings") iconName = "settings-outline";
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          drawerActiveTintColor: "#007AFF",
          drawerInactiveTintColor: "gray",
        })}
      >
        <Drawer.Screen name="Todos">
          {() => (
            <Tab.Navigator
              screenOptions={({ route }) => ({
                tabBarIcon: ({ color, size }) => {
                  let iconName;
                  if (route.name === "All") iconName = "list";
                  else if (route.name === "Completed")
                    iconName = "checkmark-done";
                  else if (route.name === "Pending") iconName = "time-outline";
                  return <Ionicons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: "#007AFF",
                tabBarInactiveTintColor: "gray",
              })}
            >
              <Tab.Screen name="All">
                {() => ListStack(AllScreen, "All Todos")}
              </Tab.Screen>
              <Tab.Screen name="Completed">
                {() => ListStack(CompletedScreen, "Completed")}
              </Tab.Screen>
              <Tab.Screen name="Pending">
                {() => ListStack(PendingScreen, "Pending")}
              </Tab.Screen>
            </Tab.Navigator>
          )}
        </Drawer.Screen>
        <Drawer.Screen name="Settings" component={SettingsScreen} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
