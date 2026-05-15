import React from "react";
import { FlatList, View } from "react-native";
import { Product } from "../../src/utils/ecommerceTypes";
import ProductCard from "./ProductCard";

interface ProductListProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

const ProductList = ({ products, onAddToCart }: ProductListProps) => {
  return (
    <FlatList
      className="flex-1 px-2.5"
      data={products}
      numColumns={2}
      keyExtractor={(item) => item.id.toString()}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 20, paddingTop: 8 }}
      renderItem={({ item }) => (
        <ProductCard product={item} onAddToCart={onAddToCart} />
      )}
      ListFooterComponent={<View className="h-4" />}
    />
  );
};

export default ProductList;
