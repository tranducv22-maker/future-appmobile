import { Text, TouchableOpacity, View } from "react-native";

export default function ScanScreen() {
  return (
    <View className="flex-1 bg-gray-900 justify-center items-center">
      
      {/* Scan Box */}
      <View className="w-64 h-64 border-2 border-blue-400 rounded-xl justify-center items-center">
        <Text className="text-white">Scan Frame</Text>
      </View>

      {/* Buttons */}
      <View className="flex-row mt-8 space-x-4">
        <TouchableOpacity className="bg-blue-500 px-6 py-3 rounded-xl">
          <Text className="text-white">Chụp</Text>
        </TouchableOpacity>

        <TouchableOpacity className="bg-gray-700 px-6 py-3 rounded-xl">
          <Text className="text-white">Thư viện</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}