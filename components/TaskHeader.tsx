import React from "react";
import { Text, View } from "react-native";
import RemixIcon from "react-native-remix-icon";

const TaskHeader = () => {
  return (
    <View className="w-full bg-[#111827] items-center justify-center py-4 flex-row gap-2">
      <RemixIcon name="task-line" size={24} color="white" />
      <Text className="text-white text-2xl font-bold">Todoist</Text>
    </View>
  );
};

export default TaskHeader;
