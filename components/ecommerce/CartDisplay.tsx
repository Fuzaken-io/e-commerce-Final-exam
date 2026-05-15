import React from "react";
import { FlatList, Modal, Pressable, Text, View } from "react-native";
import RemixIcon from "react-native-remix-icon";
import { CartItem } from "../../src/utils/ecommerceTypes";
import { COLORS } from "../../src/utils/constants";
import CartItemCard from "./CartItemCard";

interface CartDisplayProps {
  visible: boolean;
  cartItems: CartItem[];
  totalPrice: number;
  totalItems: number;
  onClose: () => void;
  onIncrease: (productId: number) => void;
  onDecrease: (productId: number) => void;
  onRemove: (productId: number) => void;
  onClear: () => void;
}

const CartDisplay = ({
  visible,
  cartItems,
  totalPrice,
  totalItems,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onClear,
}: CartDisplayProps) => {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View className="flex-1 bg-[#F7F7F7]">
        {/* Header */}
        <View className="bg-white pt-14 pb-4 px-5 flex-row items-center justify-between border-b border-gray-100">
          <View className="flex-row items-center">
            <Pressable
              className="w-10 h-10 items-center justify-center rounded-full bg-gray-100 active:bg-gray-200 mr-3"
              onPress={onClose}
            >
              <RemixIcon name="arrow-left-line" size={22} color={COLORS.textDark} />
            </Pressable>
            <Text className="text-xl font-bold text-gray-800">
              Cart ({totalItems})
            </Text>
          </View>

          {cartItems.length > 0 && (
            <Pressable
              className="px-3 py-2 rounded-lg active:opacity-60"
              onPress={onClear}
            >
              <Text className="text-sm text-red-500 font-medium">Clear</Text>
            </Pressable>
          )}
        </View>

        {/* Empty State or Items */}
        {cartItems.length === 0 ? (
          <View className="flex-1 items-center justify-center">
            <RemixIcon name="shopping-cart-2-line" size={64} color={COLORS.textLight} />
            <Text className="text-gray-400 text-lg font-semibold mt-4">
              Your cart is empty
            </Text>
          </View>
        ) : (
          <FlatList
            className="flex-1 px-4 pt-3"
            data={cartItems}
            keyExtractor={(item) => item.product.id.toString()}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <CartItemCard
                item={item}
                onIncrease={onIncrease}
                onDecrease={onDecrease}
                onRemove={onRemove}
              />
            )}
            ListFooterComponent={<View className="h-28" />}
          />
        )}

        {/* Checkout Footer */}
        {cartItems.length > 0 && (
          <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-5 pt-4 pb-10">
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-base text-gray-500">Total</Text>
              <Text className="text-2xl font-bold text-gray-800">
                ${totalPrice.toFixed(2)}
              </Text>
            </View>
            <Pressable className="bg-emerald-500 rounded-2xl py-4 items-center active:bg-emerald-600">
              <Text className="text-white text-base font-bold">Checkout</Text>
            </Pressable>
          </View>
        )}
      </View>
    </Modal>
  );
};

export default CartDisplay;
