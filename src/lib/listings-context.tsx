"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

export interface Listing {
  id: string;
  eventId: string;
  paidPrice: number;
  askPrice: number;
  status: "waiting-for-buyer";
}

interface ListingsContextValue {
  listings: Listing[];
  addListing: (input: Omit<Listing, "id" | "status">) => Listing;
}

const ListingsContext = createContext<ListingsContextValue | null>(null);

export function ListingsProvider({ children }: { children: React.ReactNode }) {
  const [listings, setListings] = useState<Listing[]>([]);

  const addListing = useCallback((input: Omit<Listing, "id" | "status">) => {
    const listing: Listing = {
      ...input,
      id: `listing-${Date.now()}-${Math.round(Math.random() * 1000)}`,
      status: "waiting-for-buyer",
    };
    setListings((prev) => [...prev, listing]);
    return listing;
  }, []);

  const value = useMemo(() => ({ listings, addListing }), [listings, addListing]);

  return <ListingsContext.Provider value={value}>{children}</ListingsContext.Provider>;
}

export function useListings() {
  const ctx = useContext(ListingsContext);
  if (!ctx) {
    throw new Error("useListings must be used within a ListingsProvider");
  }
  return ctx;
}
