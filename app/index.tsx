import { Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 justify-center items-center bg-blue-50">
      <Text className="text-2xl font-bold text-blue-800 mb-4">Welcome to NativeWind!</Text>
      <Text className="text-gray-600">Tailwind CSS is now configured.</Text>
    </View>
  );
}
