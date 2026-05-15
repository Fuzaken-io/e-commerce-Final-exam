import React from "react";
import { Image, Text, View, Pressable } from "react-native";
import RemixIcon from "react-native-remix-icon";
import { CartItem } from "../../src/utils/ecommerceTypes";
import { COLORS } from "../../src/utils/constants";

interface CartItemCardProps {
  item: CartItem;
  onIncrease: (productId: number) => void;
  onDecrease: (productId: number) => void;
  onRemove: (productId: number) => void;
}

const CartItemCard = ({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}: CartItemCardProps) => {
  const { product, quantity } = item;

  return (
    <View className="flex-row bg-white rounded-xl border border-gray-100 p-3 mb-2.5 items-center">
      <Image
        source={{ uri: product.image }}
        className="w-14 h-14 rounded-lg"
        resizeMode="cover"
      />

      <View className="flex-1 ml-3">
        <Text className="text-sm font-semibold text-gray-800" numberOfLines={1}>
          {product.name}
        </Text>
        <Text className="text-sm font-bold text-emerald-600 mt-1">
          ${(product.price * quantity).toFixed(2)}
        </Text>
      </View>

      <View className="flex-row items-center bg-gray-50 rounded-lg">
        <Pressable
          className="w-8 h-8 items-center justify-center active:bg-gray-200"
          onPress={() => onDecrease(product.id)}
        >
          <RemixIcon name="subtract-line" size={16} color={COLORS.textDark} />
        </Pressable>

        <Text className="text-sm font-bold text-gray-800 w-6 text-center">
          {quantity}
        </Text>

        <Pressable
          className="w-8 h-8 items-center justify-center active:bg-gray-200"
          onPress={() => onIncrease(product.id)}
        >
          <RemixIcon name="add-line" size={16} color={COLORS.textDark} />
        </Pressable>
      </View>

      <Pressable
        className="w-8 h-8 items-center justify-center ml-2 active:opacity-60"
        onPress={() => onRemove(product.id)}
      >
        <RemixIcon name="delete-bin-7-line" size={16} color={COLORS.danger} />
      </Pressable>
    </View>
  );
};

export default CartItemCard;
