import React from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  return (
    <SafeAreaView className="flex-1 bg-bg-light">
      <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View className="items-center mt-8 mb-8">
          <View className="w-24 h-24 rounded-full bg-primary-20 items-center justify-center border-4 border-white mb-4">
            <MaterialIcons name="person" size={44} color="#f471b5" />
          </View>
          <Text className="text-2xl font-bold text-slate-900">
            Sarah Johnson
          </Text>
          <Text className="text-slate-500 mt-1">sarah.j@email.com</Text>
        </View>

        {/* Health Profile */}
        <View className="bg-white rounded-xl border border-slate-100 mb-6 overflow-hidden">
          <Text className="text-xs font-bold uppercase tracking-wider text-primary-70 px-4 pt-4 pb-2">
            Health Profile
          </Text>
          {[
            { icon: "cake", label: "Age", value: "28 years" },
            { icon: "height", label: "Height", value: "5'6\"" },
            { icon: "monitor-weight", label: "Weight", value: "62 kg" },
            { icon: "water-drop", label: "Blood Type", value: "B+" },
          ].map((item, i) => (
            <Pressable
              key={i}
              className="flex-row items-center px-4 py-3.5 border-b border-slate-50"
            >
              <View className="w-9 h-9 rounded-lg bg-primary-10 items-center justify-center mr-3">
                <MaterialIcons
                  name={item.icon as any}
                  size={18}
                  color="#f471b5"
                />
              </View>
              <Text className="flex-1 text-sm text-slate-700">
                {item.label}
              </Text>
              <Text className="text-sm font-medium text-slate-500">
                {item.value}
              </Text>
              <MaterialIcons
                name="chevron-right"
                size={20}
                color="#cbd5e1"
                className="ml-2"
              />
            </Pressable>
          ))}
        </View>

        {/* Settings */}
        <View className="bg-white rounded-xl border border-slate-100 mb-6 overflow-hidden">
          <Text className="text-xs font-bold uppercase tracking-wider text-primary-70 px-4 pt-4 pb-2">
            Settings
          </Text>
          {[
            { icon: "notifications-none", label: "Notifications" },
            { icon: "lock-outline", label: "Privacy & Security" },
            { icon: "language", label: "Language" },
            { icon: "help-outline", label: "Help & Support" },
            { icon: "info-outline", label: "About" },
          ].map((item, i) => (
            <Pressable
              key={i}
              className="flex-row items-center px-4 py-3.5 border-b border-slate-50"
            >
              <View className="w-9 h-9 rounded-lg bg-slate-100 items-center justify-center mr-3">
                <MaterialIcons
                  name={item.icon as any}
                  size={18}
                  color="#64748b"
                />
              </View>
              <Text className="flex-1 text-sm text-slate-700">
                {item.label}
              </Text>
              <MaterialIcons name="chevron-right" size={20} color="#cbd5e1" />
            </Pressable>
          ))}
        </View>

        {/* Disclaimer */}
        <View className="bg-primary-5 rounded-xl p-4 mb-8 border border-primary-10">
          <View className="flex-row items-start gap-3">
            <MaterialIcons name="info" size={18} color="#f471b5" />
            <Text className="flex-1 text-xs text-slate-500 leading-5 italic">
              This app provides health insights for informational purposes only.
              It is not a medical diagnostic tool. Please consult a healthcare
              professional for medical advice.
            </Text>
          </View>
        </View>

        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}
