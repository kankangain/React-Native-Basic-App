import { router } from "expo-router";
import React from "react";
import { Pressable, Text, View } from "react-native";

export default function AboutScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-zinc-950 px-6">
      <Text className="text-center text-3xl font-bold text-white">
        About Screen
      </Text>

      <Pressable
        onPress={() => router.push("/")}
        className="mt-6 rounded-2xl bg-white px-6 py-3 active:opacity-80"
      >
        <Text className="text-base font-semibold text-zinc-950">
          Go Back
        </Text>
      </Pressable>
    </View>
  );
}