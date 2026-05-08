import React from "react";
import { Alert, Pressable, Text, View } from "react-native";
import Checkbox from "expo-checkbox";
import RemixIcon from "react-native-remix-icon";
import { Task } from "../src/utils/types";

interface TaskItemProps {
  item: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const TaskItem = ({ item, onToggle, onDelete }: TaskItemProps) => {
  const handleDelete = () => {
    Alert.alert(
      "Delete Task",
      `Are you sure you want to delete "${item.text}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => onDelete(item.id),
        },
      ]
    );
  };

  return (
    <View className="px-4 py-3 border-b border-gray-100 flex-row items-center">
      <Checkbox
        className="w-6 h-6"
        value={item.completed}
        onValueChange={() => onToggle(item.id)}
        color={item.completed ? "#10B981" : undefined}
      />

      <View className="flex-1 mx-3">
        <Text
          className={`text-base ${
            item.completed
              ? "line-through text-gray-400 opacity-60"
              : "text-gray-800"
          }`}
        >
          {item.text}
        </Text>
      </View>

      <Pressable
        className="w-10 h-10 items-center justify-center active:opacity-60"
        onPress={handleDelete}
      >
        <RemixIcon name="delete-bin-7-line" size={22} color="#EF4444" />
      </Pressable>
    </View>
  );
};

export default TaskItem;
