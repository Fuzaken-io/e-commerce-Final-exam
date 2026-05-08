import React from "react";
import { Text, View } from "react-native";
import RemixIcon from "react-native-remix-icon";

interface TaskStatsProps {
  pendingTasks: number;
  completedTasks: number;
  totalTasks: number;
}

const TaskStats = ({ pendingTasks, completedTasks, totalTasks }: TaskStatsProps) => {
  return (
    <View className="flex-row w-[90%] gap-3 my-3">
      <View className="flex-1 bg-blue-50 border border-blue-200 rounded-xl py-3 items-center">
        <RemixIcon name="list-check-2" size={20} color="#3B82F6" />
        <Text className="text-2xl font-bold text-blue-600 mt-1">
          {totalTasks}
        </Text>
        <Text className="text-xs text-blue-400">Total</Text>
      </View>

      <View className="flex-1 bg-emerald-50 border border-emerald-200 rounded-xl py-3 items-center">
        <RemixIcon name="check-double-line" size={20} color="#10B981" />
        <Text className="text-2xl font-bold text-emerald-600 mt-1">
          {completedTasks}
        </Text>
        <Text className="text-xs text-emerald-400">Done</Text>
      </View>

      <View className="flex-1 bg-amber-50 border border-amber-200 rounded-xl py-3 items-center">
        <RemixIcon name="time-line" size={20} color="#F59E0B" />
        <Text className="text-2xl font-bold text-amber-600 mt-1">
          {pendingTasks}
        </Text>
        <Text className="text-xs text-amber-400">Pending</Text>
      </View>
    </View>
  );
};

export default TaskStats;
