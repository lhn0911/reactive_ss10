import React from "react";
import { View, Text } from "react-native";

export default function MessagesScreen() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text style={{ fontWeight: "bold", fontSize: 18 }}>Màn hình Tin nhắn</Text>
      <Text>Đây là nơi hiển thị danh sách tin nhắn.</Text>
    </View>
  );
}
