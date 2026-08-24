"use client";

import { useMemo, useState } from "react";

// import Navbar from "./Navbar";
import ProductGrid from "./ProductGrid";
import ShopToolbar from "./ShopToolbar";

import type { Product } from "@/lib/types/product";

interface Props {
  products: Product[];
}

export default function ShopPageClient({ products }: Props) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sort, setSort] = useState("featured");
  const [stockOnly, setStockOnly] = useState(false);

  const categories = useMemo(() => {
    const unique = new Map<
      string,
      {
        name: string;
        slug: string;
      }
    >();

    products.forEach((product) => {
      unique.set(product.category.slug.current, {
        name: product.category.name,
        slug: product.category.slug.current,
      });
    });

    return [
      {
        name: "All",
        slug: "all",
      },
      ...unique.values(),
    ];
  }, [products]);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Search
    if (search.trim()) {
      const query = search.trim().toLowerCase();

      filtered = filtered.filter((product) => {
        const searchable = [
          product.name,
          product.shortDescription ?? "",
          product.sku ?? "",
          product.category.name,
        ]
          .join(" ")
          .toLowerCase();

        return searchable.includes(query);
      });
    }

    // Category
    if (selectedCategory !== "all") {
      filtered = filtered.filter(
        (product) => product.category.slug.current === selectedCategory,
      );
    }

    // In stock only
    if (stockOnly) {
      filtered = filtered.filter((product) => product.stock > 0);
    }

    // Sorting
    switch (sort) {
      case "featured":
        filtered.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
        break;

      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;

      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;

      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;

      case "newest":
        filtered.sort(
          (a, b) =>
            new Date(b.publishedAt ?? "").getTime() -
            new Date(a.publishedAt ?? "").getTime(),
        );
        break;

      default:
        break;
    }

    return filtered;
  }, [products, search, selectedCategory, sort, stockOnly]);

  return (
    <div>
      {/* <Navbar /> */}

      <main className="mx-auto max-w-7xl px-6 py-12">
        <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-500">
          Shop
        </span>

        <h1 className="mt-3 text-4xl font-bold">Explore Our Collection</h1>

        <p className="mt-2 text-gray-500">Browse all available products.</p>

        <ShopToolbar
          search={search}
          setSearch={setSearch}
          category={selectedCategory}
          setCategory={setSelectedCategory}
          sort={sort}
          setSort={setSort}
          stockOnly={stockOnly}
          setStockOnly={setStockOnly}
          categories={categories}
          total={filteredProducts.length}
        />

        <div className="mt-10">
          <ProductGrid products={filteredProducts} />
        </div>
      </main>
    </div>
  );
}
