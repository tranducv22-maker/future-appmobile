import { Text, View } from "react-native";

export default function StatsScreen() {
  return (
    <View className="flex-1 bg-gray-100 p-4">
      <Text className="text-xl font-bold mb-4">Thống kê học tập</Text>

      {/* Progress Circle giả */}
      <View className="bg-white p-6 rounded-xl items-center shadow">
        <Text className="text-2xl font-bold text-blue-500">85%</Text>
        <Text>Hoàn thành</Text>
      </View>

      {/* Chart giả */}
      <View className="bg-white p-4 mt-6 rounded-xl shadow">
        <Text className="mb-2">Biểu đồ</Text>
        <View className="flex-row justify-between">
          <View className="w-4 h-20 bg-blue-500" />
          <View className="w-4 h-28 bg-blue-500" />
          <View className="w-4 h-16 bg-blue-500" />
          <View className="w-4 h-24 bg-blue-500" />
        </View>
      </View>
    </View>
  );
}