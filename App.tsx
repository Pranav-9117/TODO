import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  Button,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Header from "./components/Header";
import AddButton from "./components/AddButton";

import {
  useGetAllTasksQuery,
  useAddTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
  Todo,
} from "./api/api";

const App = () => {
  const { data: todos, isLoading } = useGetAllTasksQuery();
  const [addTask] = useAddTaskMutation();
  const [updateTask] = useUpdateTaskMutation();
  const [deleteTask] = useDeleteTaskMutation();

  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  
  const handleAddTaskPress = async () => {
    if (!title.trim()) return;

    try {
      if (editingId) {
        
        await updateTask({
          id: editingId,
          title,
          completed: false,
        }).unwrap();
        setEditingId(null);
      } else {
        
        await addTask({
          title,
          completed: false,
        }).unwrap();
      }

      setTitle("");
    } catch (error) {
      console.log("Error:", error);
    }
  };


  const handleDelete = async (id: string) => {
    try {
      await deleteTask(id).unwrap();
    } catch (error) {
      console.log("Error deleting task:", error);
    }
  };


  const handleEdit = (item: Todo) => {
    setTitle(item.title);
    setEditingId(item.id);
  };

  return (
    
    <SafeAreaView style={styles.container}>
      <LinearGradient
      colors={["#ff9a00", "#c94b00", "#121212"]}

      style={{ flex: 1 }}
      >
      <Header />

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>My Tasks</Text>

        <TextInput
          placeholder="Enter task..."
          value={title}
          onChangeText={setTitle}
          style={styles.input}
        />

        <AddButton
          onClick={handleAddTaskPress}
          name={editingId ? "Update Task" : "Add Task"}
        />

        {isLoading && <Text style={styles.loading}>Loading...</Text>}

        <FlatList
          data={todos}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => (
            <View style={styles.taskItem}>
              <Text style={styles.taskText}>{item.title}</Text>

              <View style={styles.buttonRow}>
                <Button
                  title="Edit"
                  onPress={() => handleEdit(item)}
                />
                <Button
                  title="Delete"
                  color="#d9534f"
                  onPress={() => handleDelete(item.id)}
                />
              </View>
            </View>
          )}
        />
      </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f4f7",
  },
  content: {
    flex: 1,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 22,
    marginBottom: 15,
    fontWeight: "bold",
    color: "#333",
  },
  input: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
  },
  loading: {
    marginVertical: 10,
    color: "#555",
  },
  taskItem: {
    padding: 15,
    marginVertical: 6,
    borderRadius: 10,
    backgroundColor: "white",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  taskText: {
    marginBottom: 8,
    fontWeight: "500",
    fontSize: 15,
    color: "#333",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});

export default App;
