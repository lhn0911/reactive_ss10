import React from "react";
import { View, Text, Button } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";

export default function FeedDetailScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { id } = route.params as { id: number };

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text style={{ fontWeight: "bold", fontSize: 18 }}>Chi tiết bài viết</Text>
      <Text style={{ marginVertical: 10 }}>ID bài viết: {id}</Text>
      <Button title="Quay lại danh sách" onPress={() => navigation.goBack()} />
    </View>
  );
}
