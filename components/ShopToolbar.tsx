"use client";

import { Search } from "lucide-react";

interface CategoryOption {
  name: string;
  slug: string;
}

interface Props {
  search: string;
  setSearch: (value: string) => void;

  category: string;
  setCategory: (value: string) => void;

  sort: string;
  setSort: (value: string) => void;

  stockOnly: boolean;
  setStockOnly: (value: boolean) => void;

  categories: CategoryOption[];

  total: number;
}

export default function ShopToolbar({
  search,
  setSearch,
  category,
  setCategory,
  sort,
  setSort,
  stockOnly,
  setStockOnly,
  categories,
  total,
}: Props) {
  return (
    <>
      <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Search */}
        <div className="relative w-full lg:max-w-md">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="h-12 w-full rounded-xl border border-gray-200 pl-11 pr-4 outline-none transition focus:border-pink-500"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          {/* Category */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="h-12 rounded-xl border px-4"
          >
            {categories.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="h-12 rounded-xl border px-4"
          >
            <option value="featured">Featured</option>
            <option value="newest">Newest</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name (A-Z)</option>
          </select>

          {/* Stock */}
          <label className="flex items-center gap-2 rounded-xl border px-4">
            <input
              type="checkbox"
              checked={stockOnly}
              onChange={(e) => setStockOnly(e.target.checked)}
            />
            In Stock
          </label>
        </div>
      </div>

      <p className="mt-5 text-sm text-gray-500">
        Showing <span className="font-semibold text-black">{total}</span>{" "}
        product{total !== 1 ? "s" : ""}
      </p>
    </>
  );
}
