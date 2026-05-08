import React from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import RemixIcon from "react-native-remix-icon";

interface TaskInputProps {
  task: string;
  setTask: (text: string) => void;
  onAdd: () => void;
}

const TaskInput = ({ task, setTask, onAdd }: TaskInputProps) => {
  const isDisabled = task.trim().length === 0;

  return (
    <View className="flex-row gap-3 w-[90%] items-center my-4">
      <View className="flex-1">
        <TextInput
          className="border border-gray-300 bg-white h-12 px-4 rounded-xl text-base"
          placeholder="What needs to be done?"
          placeholderTextColor="#9CA3AF"
          onChangeText={(text) => setTask(text)}
          value={task}
        />
      </View>

      <Pressable
        className={`h-12 w-14 rounded-xl items-center justify-center ${
          isDisabled ? "bg-gray-300" : "bg-blue-500 active:bg-blue-600"
        }`}
        onPress={onAdd}
        disabled={isDisabled}
      >
        <RemixIcon name="add-line" size={24} color="white" />
      </Pressable>
    </View>
  );
};

export default TaskInput;
