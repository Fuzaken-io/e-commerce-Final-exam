import React from "react";
import { Image, Text, View, Pressable } from "react-native";
import RemixIcon from "react-native-remix-icon";
import { Product } from "../../src/utils/ecommerceTypes";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  return (
    <View className="bg-white rounded-2xl border border-gray-100 overflow-hidden flex-1 m-1.5">
      <Image
        source={{ uri: product.image }}
        className="w-full aspect-square"
        resizeMode="cover"
      />

      <View className="p-3">
        <Text className="text-xs text-emerald-600 font-medium">
          {product.category}
        </Text>
        <Text className="text-sm font-semibold text-gray-800 mt-1" numberOfLines={1}>
          {product.name}
        </Text>

        <View className="flex-row items-center justify-between mt-2">
          <Text className="text-base font-bold text-gray-800">
            ${product.price.toFixed(2)}
          </Text>
          <Pressable
            className="bg-emerald-500 rounded-lg px-3 py-1.5 active:bg-emerald-600"
            onPress={() => onAddToCart(product)}
          >
            <Text className="text-white text-xs font-semibold">Add</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default ProductCard;
