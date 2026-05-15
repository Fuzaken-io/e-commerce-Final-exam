import React from "react";
import { View } from "react-native";
import { useCart } from "../hooks/useCart";
import { products } from "../utils/productData";
import ShopHeader from "../../components/ecommerce/ShopHeader";
import ProductList from "../../components/ecommerce/ProductList";
import CartDisplay from "../../components/ecommerce/CartDisplay";

export default function Shop() {
  const {
    cartItems,
    isCartVisible,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    toggleCart,
    totalItems,
    totalPrice,
  } = useCart();

  return (
    <View className="flex-1 bg-[#F7F7F7]">
      <ShopHeader totalItems={totalItems} onCartPress={toggleCart} />

      <ProductList products={products} onAddToCart={addToCart} />

      <CartDisplay
        visible={isCartVisible}
        cartItems={cartItems}
        totalPrice={totalPrice}
        totalItems={totalItems}
        onClose={toggleCart}
        onIncrease={increaseQuantity}
        onDecrease={decreaseQuantity}
        onRemove={removeFromCart}
        onClear={clearCart}
      />
    </View>
  );
}
