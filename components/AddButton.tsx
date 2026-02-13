import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";

interface AddTaskButtonProps {
  onClick: () => void;
  name: string;
}

const AddButton = ({ onClick, name }: AddTaskButtonProps) => {
  return (
    <Pressable
      onPress={onClick}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.buttonPressed,
      ]}
    >
      <Text style={styles.buttonText}>{name}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#3B82F6",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonPressed: {
    opacity: 0.7,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default AddButton;
