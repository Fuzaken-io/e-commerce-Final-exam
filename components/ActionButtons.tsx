import React from "react";
import { Pressable, Text, View } from "react-native";
import RemixIcon from "react-native-remix-icon";

interface ActionButtonsProps {
  onCompleteAll: () => void;
  onClearCompleted: () => void;
  onClearAll: () => void;
}

const ActionButtons = ({
  onCompleteAll,
  onClearCompleted,
  onClearAll,
}: ActionButtonsProps) => {
  return (
    <View className="flex-row w-[90%] justify-between gap-2 my-3">
      <Pressable
        className="flex-1 h-11 bg-emerald-500 rounded-xl items-center justify-center flex-row gap-1 active:opacity-80"
        onPress={onCompleteAll}
      >
        <RemixIcon name="check-double-line" size={16} color="white" />
        <Text className="text-white text-xs font-semibold">Complete All</Text>
      </Pressable>

      <Pressable
        className="flex-1 h-11 bg-amber-500 rounded-xl items-center justify-center flex-row gap-1 active:opacity-80"
        onPress={onClearCompleted}
      >
        <RemixIcon name="eraser-line" size={16} color="white" />
        <Text className="text-white text-xs font-semibold">Clear Done</Text>
      </Pressable>

      <Pressable
        className="flex-1 h-11 bg-red-500 rounded-xl items-center justify-center flex-row gap-1 active:opacity-80"
        onPress={onClearAll}
      >
        <RemixIcon name="delete-bin-line" size={16} color="white" />
        <Text className="text-white text-xs font-semibold">Clear All</Text>
      </Pressable>
    </View>
  );
};

export default ActionButtons;
