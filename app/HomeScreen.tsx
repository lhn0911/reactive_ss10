import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

export default function HomeScreen({ navigation }: { navigation: any }) {
  // Danh sách sản phẩm
  const products = [
    { id: 1, name: "iPhone 15 Pro" },
    { id: 2, name: "MacBook Air M3" },
    { id: 3, name: "Apple Watch Series 9" },
  ];

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <View style={{ alignItems: "center", marginBottom: 20 }}>
        <Text style={{ fontWeight: "bold" }}>Đây là màn hình Home</Text>
        <Text style={{ marginTop: 5 }}>Nhấn vào icon ☰ ở góc trên bên trái để mở menu.</Text>
      </View>

      <Text style={{ fontWeight: "bold", fontSize: 16, marginBottom: 10 }}>Danh sách Sản phẩm:</Text>

      {products.map((item) => (
        <TouchableOpacity
          key={item.id}
          onPress={() => navigation.navigate("Details", { id: item.id })}
          style={{
            backgroundColor: "white",
            padding: 16,
            borderRadius: 10,
            marginBottom: 10,
            elevation: 2,
          }}
        >
          <Text>{item.name}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
