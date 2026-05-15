import React from "react";
import { Text, View, Pressable } from "react-native";
import RemixIcon from "react-native-remix-icon";
import { COLORS } from "../../src/utils/constants";

interface ShopHeaderProps {
  totalItems: number;
  onCartPress: () => void;
}

const ShopHeader = ({ totalItems, onCartPress }: ShopHeaderProps) => {
  return (
    <View className="w-full bg-white pt-14 pb-4 px-5 flex-row items-center justify-between border-b border-gray-100">
      <Text className="text-2xl font-bold text-gray-800">Shop</Text>

      <Pressable
        className="relative w-12 h-12 items-center justify-center rounded-full bg-gray-100 active:bg-gray-200"
        onPress={onCartPress}
      >
        <RemixIcon name="shopping-cart-2-line" size={24} color={COLORS.textDark} />
        {totalItems > 0 && (
          <View className="absolute -top-1 -right-1 bg-emerald-500 rounded-full min-w-[22px] h-[22px] items-center justify-center px-1">
            <Text className="text-white text-xs font-bold">{totalItems}</Text>
          </View>
        )}
      </Pressable>
    </View>
  );
};

export default ShopHeader;
