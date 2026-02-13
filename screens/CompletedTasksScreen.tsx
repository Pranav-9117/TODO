import React from "react";
import {
  SafeAreaView,
  View,
  FlatList,
  Text,
  StyleSheet,
} from "react-native";

import LinearGradient from "react-native-linear-gradient";
import { useGetAllTasksQuery } from "../api/api";
import TaskItem from "../components/TaskItem";
import Header from "../components/Header";

const CompletedTasksScreen = () => {
  const { data: todos, isLoading } = useGetAllTasksQuery();

  const completed = todos?.filter((t) => t.completed);

  return (
    <LinearGradient
      colors={["#000000", "#434343"]}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={styles.container}>
        <Header />

        <View style={styles.content}>
          {isLoading && (
            <Text style={styles.loading}>Loading...</Text>
          )}

          {!isLoading && completed?.length === 0 && (
            <Text style={styles.emptyText}>
              No completed tasks yet.
            </Text>
          )}

          <FlatList
            data={completed}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 20 }}
            renderItem={({ item }) => (
              <TaskItem item={item} />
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
  loading: {
    color: "white",
    marginBottom: 10,
  },
  emptyText: {
    color: "#ccc",
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
  },
});

export default CompletedTasksScreen;
