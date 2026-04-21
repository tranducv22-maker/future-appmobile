import { Text, View } from "react-native";

export default function DetailScreen() {
  return (
    <View className="flex-1 bg-gray-100 p-4">
      <Text className="text-xl font-bold mb-4">Phát triển ứng dụng di động</Text>

      <View className="bg-white p-4 rounded-xl shadow mb-4">
        <Text className="text-lg">Tiến độ</Text>
        <Text className="text-2xl font-bold">1/5</Text>
      </View>

      <View className="bg-white p-4 rounded-xl shadow mb-4">
        <Text className="text-red-500">⚠️ Cần cải thiện</Text>
      </View>

      <View className="bg-white p-4 rounded-xl shadow">
        <Text>Hiệu suất: 80%</Text>
      </View>
    </View>
  );
}