import React from "react";
import { Text, View } from "react-native";
import RemixIcon from "react-native-remix-icon";

const EmptyState = () => {
  return (
    <View className="items-center justify-center py-16">
      <RemixIcon name="clipboard-line" size={64} color="#D1D5DB" />
      <Text className="text-gray-400 text-xl font-semibold mt-4">
        No tasks yet!
      </Text>
      <Text className="text-gray-400 text-sm mt-2">
        Add your first task above to get started.
      </Text>
    </View>
  );
};

export default EmptyState;
