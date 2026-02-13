import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { Todo } from "../api/api";
import Svg, { Path } from "react-native-svg";

interface Props {
  item: Todo;
  onEdit?: (item: Todo) => void;
  onDelete?: (id: string) => void;
  onToggle?: (item: Todo) => void;
}

const TaskItem = ({ item, onEdit, onDelete, onToggle }: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {item.title} {item.completed && (
  <Svg width={20} height={20} viewBox="0 0 24 24">
    <Path
      d="M5 13l4 4L19 7"
      stroke="green"
      strokeWidth={3}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)}
      </Text>

      <View style={styles.row}>
        {onToggle && (
          <Button
            title={item.completed ? "Undo" : "Complete"}
            onPress={() => onToggle(item)}
          />
        )}
        {onEdit && <Button title="Edit" onPress={() => onEdit(item)} />}
        {onDelete && (
          <Button
            title="Delete"
            color="#d9534f"
            onPress={() => onDelete(item.id)}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    marginVertical: 6,
    borderRadius: 10,
    backgroundColor: "white",
    elevation: 2,
  },
  title: {
    marginBottom: 8,
    fontWeight: "600",
    fontSize: 16,
    color: "#000",   
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});


export default TaskItem;
