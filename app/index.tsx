import { router } from "expo-router";
import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";



export default function HomeScreen() {
  const [num, setNum] = useState(0);

  function reset() {
    setNum(0)
  }

  function add() {
    setNum((previousNum) => previousNum + 1);
    play
  }

  function sub() {
    setNum((previousNum) => previousNum - 1);
  }

  return (
    <View className="flex-1 gap-4 items-center justify-center bg-zinc-950 px-6">
      <Text className="text-center text-6xl font-bold text-white">
        Count
      </Text>
      <Text className="text-black rounded-xl text-5xl bg-slate-200 px-6 font-semibold text-center">
        {num}
      </Text>
      <View>
        <View className="mt-2 flex flex-row gap-2">
          <Pressable onPress={add}>
            <Text className="bg-white py-2 px-4 text-center text-2xl rounded-2xl">+</Text>
          </Pressable>

          <Pressable onPress={reset}>
            <Text className="bg-white py-2 px-4 text-center text-2xl rounded-2xl">Reset</Text>
          </Pressable>

          <Pressable onPress={sub}>
            <Text className="bg-white py-2 px-5 text-center text-2xl rounded-2xl">-</Text>
          </Pressable>
        </View>
      </View>

      <Pressable
        onPress={() => router.push("/about")}
        className="mt-6 rounded-2xl bg-white px-6 py-3 active:opacity-80"
      >
        <Text className="text-base font-semibold text-zinc-950">
          Go to About
        </Text>
      </Pressable>
    </View>
  );
}