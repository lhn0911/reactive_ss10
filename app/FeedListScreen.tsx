import React from "react";
import { View, Text, Button } from "react-native";

export default function FeedListScreen({ navigation }: { navigation: any }) {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text style={{ fontWeight: "bold", fontSize: 18 }}>Danh sách bài viết</Text>
      <Button
        title="Xem chi tiết bài viết số 1"
        onPress={() => navigation.navigate("FeedDetail", { id: 1 })}
      />
    </View>
  );
}
