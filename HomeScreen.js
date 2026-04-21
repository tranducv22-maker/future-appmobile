import { Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View className="flex-1 bg-gray-100 p-4">
      <Text className="text-xl font-bold mb-4">Chào buổi sáng, Nam!</Text>

      {/* Progress */}
      <View className="bg-blue-500 rounded-2xl p-6 items-center">
        <Text className="text-white text-lg">Tiến độ</Text>
        <Text className="text-white text-3xl font-bold mt-2">32%</Text>
      </View>

      {/* Tasks */}
      <View className="mt-6 space-y-3">
        <View className="bg-white p-4 rounded-xl shadow">
          <Text>Học React Native</Text>
        </View>

        <View className="bg-white p-4 rounded-xl shadow">
          <Text>Làm bài tập</Text>
        </View>
      </View>
    </View>
  );
}
