import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
} from "react-native";

import {
  useGetAllTasksQuery,
  useAddTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
  Todo,
} from "../api/api";

import LinearGradient from "react-native-linear-gradient";
import AddButton from "../components/AddButton";
import TaskItem from "../components/TaskItem";
import Header from "../components/Header";

const AllTasksScreen = () => {
  const { data: todos, isLoading } = useGetAllTasksQuery();
  const [addTask] = useAddTaskMutation();
  const [updateTask] = useUpdateTaskMutation();
  const [deleteTask] = useDeleteTaskMutation();

  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSubmit = async () => {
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

  const handleToggle = async (item: Todo) => {
    try {
      await updateTask({
        ...item,
        completed: !item.completed,
      }).unwrap();
    } catch (error) {
      console.log("Toggle error:", error);
    }
  };

  const handleEdit = (item: Todo) => {
    setTitle(item.title);
    setEditingId(item.id);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTask(id).unwrap();
    } catch (error) {
      console.log("Delete error:", error);
    }
  };

  return (
    <LinearGradient
      colors={["#000000", "#434343"]}

      style={{ flex: 1 }}
    >
      <SafeAreaView style={styles.container}>
        <Header />

        <View style={styles.content}>
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="Enter task..."
            placeholderTextColor="#0f0101"
            style={styles.input}
          />

          <AddButton
            onClick={handleSubmit}
            name={editingId ? "Update Task" : "Add Task"}
          />

          {isLoading && <Text style={styles.loading}>Loading...</Text>}

          <FlatList
            data={todos}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 20 }}
            renderItem={({ item }) => (
              <TaskItem
                item={item}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onToggle={handleToggle}
              />
            )}
          />
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  input: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    color:"#000"
  },
  loading: {
    marginVertical: 10,
    color: "white",
  },
});

export default AllTasksScreen;
