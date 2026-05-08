import React from "react";
import { FlatList, View } from "react-native";
import { useTaskManager } from "../hooks/useTaskManager";
import TaskHeader from "../../components/TaskHeader";
import TaskInput from "../../components/TaskInput";
import TaskItem from "../../components/TaskItem";
import EmptyState from "../../components/EmptyState";
import ActionButtons from "../../components/ActionButtons";
import TaskStats from "../../components/TaskStats";

export default function Index() {
  const {
    task,
    setTask,
    storedTasks,
    addTask,
    toggleTask,
    deleteTask,
    completeAllTask,
    deleteCompletedTasks,
    clearAll,
    totalTasks,
    completedTasks,
    pendingTasks,
  } = useTaskManager();

  return (
    <View className="flex-1 items-center justify-start bg-[#F7F7F7]">
      <TaskHeader />

      <TaskInput task={task} setTask={setTask} onAdd={addTask} />

      <View className="w-[90%] flex-1 bg-white rounded-xl border border-gray-200 overflow-hidden mb-3">
        <FlatList
          className="flex-1"
          data={storedTasks}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TaskItem
              item={item}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          )}
          ListEmptyComponent={<EmptyState />}
        />
      </View>

      <ActionButtons
        onCompleteAll={completeAllTask}
        onClearCompleted={deleteCompletedTasks}
        onClearAll={clearAll}
      />

      <TaskStats
        pendingTasks={pendingTasks}
        completedTasks={completedTasks}
        totalTasks={totalTasks}
      />
    </View>
  );
}
