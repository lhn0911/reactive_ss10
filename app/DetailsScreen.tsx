import React from 'react';
import { View, Text, Button } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';

export default function Details() {
  const route = useRoute();
  const navigation = useNavigation();

  const { id } = route.params as { id: number };

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text style={{ fontWeight: "bold", fontSize: 18 }}>Chi tiết Sản phẩm</Text>
      <Text style={{ marginTop: 10 }}>Đây là trang chi tiết cho sản phẩm có ID:</Text>
      <Text style={{ fontSize: 24, fontWeight: "bold", marginVertical: 10 }}>{id}</Text>

      <Button title="GO BACK" onPress={() => navigation.goBack()} />
    </View>
  );
}
