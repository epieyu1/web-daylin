"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { RAIL_GARMENTS, type RailGarment } from "@/content/rail-data";
import { dailyBoutique } from "@/content/site";

export interface BagLineItem {
  lineId: string;
  garment: RailGarment;
  size: string;
  quantity: number;
}

interface BagContextValue {
  items: BagLineItem[];
  totalCount: number;
  subtotalCop: number;
  freeShippingThresholdCop: number;
  isOpen: boolean;
  toastMessage: string | null;
  openBag: () => void;
  closeBag: () => void;
  addItem: (garment: RailGarment, size: string, quantity?: number) => void;
  buyNow: (garment: RailGarment, size: string, quantity?: number) => void;
  updateQuantity: (lineId: string, delta: number) => void;
  removeItem: (lineId: string) => void;
  clearBag: () => void;
  buildWhatsAppOrderUrl: () => string;
}

const BagContext = createContext<BagContextValue | null>(null);
const STORAGE_KEY = "dailyn_boutique_bag_v1";
const LEGACY_STORAGE_KEY = "daily_boutique_bag_v1";
const FREE_SHIPPING_COP = 300000;
const MAX_ITEM_QTY = 20;

interface PersistedBagEntry {
  garmentId: string;
  size: string;
  quantity: number;
}

const EMPTY_ITEMS: BagLineItem[] = [];
let storeHydrated = false;
let cachedRaw: string | null = null;
let cachedItems: BagLineItem[] = EMPTY_ITEMS;
const bagListeners = new Set<() => void>();

function emitBagChange() {
  for (const listener of bagListeners) {
    listener();
  }
}

function markStoreHydrated() {
  if (!storeHydrated) {
    storeHydrated = true;
    emitBagChange();
  }
}

function subscribeBag(listener: () => void) {
  bagListeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === LEGACY_STORAGE_KEY || e.key === null) {
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    bagListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function parsePersistedBag(raw: string | null): BagLineItem[] {
  if (!raw) return EMPTY_ITEMS;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY_ITEMS;
    const restored: BagLineItem[] = [];
    for (const entry of parsed) {
      if (!entry || typeof entry !== "object") continue;
      const rec = entry as Record<string, unknown>;
      const gId = typeof rec.garmentId === "string" ? rec.garmentId : null;
      const size = typeof rec.size === "string" ? rec.size : null;
      const rawQty =
        typeof rec.quantity === "number" ? Math.floor(rec.quantity) : 0;
      if (!gId || !size || rawQty < 1) continue;

      const canonical = RAIL_GARMENTS.find((g) => g.id === gId);
      if (!canonical) continue;
      const validVariant = canonical.variants.find(
        (v) => v.size === size && v.available
      );
      if (!validVariant) continue;

      restored.push({
        lineId: `${canonical.id}__${size}`,
        garment: canonical,
        size,
        quantity: Math.min(MAX_ITEM_QTY, rawQty),
      });
    }
    return restored.length > 0 ? restored : EMPTY_ITEMS;
  } catch {
    return EMPTY_ITEMS;
  }
}

function getClientBagSnapshot(): BagLineItem[] {
  if (typeof window === "undefined" || !storeHydrated) return EMPTY_ITEMS;
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (raw === cachedRaw) return cachedItems;
    cachedRaw = raw;
    cachedItems = parsePersistedBag(raw);
    return cachedItems;
  } catch {
    return EMPTY_ITEMS;
  }
}

function getServerBagSnapshot(): BagLineItem[] {
  return EMPTY_ITEMS;
}

function writeBagItems(nextItems: BagLineItem[]) {
  if (typeof window === "undefined") return;
  try {
    const compact: PersistedBagEntry[] = nextItems.map((item) => ({
      garmentId: item.garment.id,
      size: item.size,
      quantity: item.quantity,
    }));
    const serialized = JSON.stringify(compact);
    cachedRaw = serialized;
    cachedItems = nextItems.length > 0 ? nextItems : EMPTY_ITEMS;
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // ignore storage write errors
  }
  emitBagChange();
}

export function BagProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribeBag,
    getClientBagSnapshot,
    getServerBagSnapshot
  );

  useEffect(() => {
    markStoreHydrated();
  }, []);

  const [isOpen, setIsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const openBag = useCallback(() => setIsOpen(true), []);
  const closeBag = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback(
    (garment: RailGarment, size: string, quantity = 1) => {
      const safeQty = Math.max(1, Math.min(MAX_ITEM_QTY, Math.floor(quantity)));
      const lineId = `${garment.id}__${size}`;
      const prev = getClientBagSnapshot();
      const idx = prev.findIndex((i) => i.lineId === lineId);
      let next: BagLineItem[];
      if (idx >= 0) {
        next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: Math.min(MAX_ITEM_QTY, next[idx].quantity + safeQty),
        };
      } else {
        next = [...prev, { lineId, garment, size, quantity: safeQty }];
      }
      writeBagItems(next);

      setToastMessage(`${garment.title} (${size}) añadido a tu bolsa`);
      window.setTimeout(() => {
        setToastMessage((curr) => (curr?.includes(garment.title) ? null : curr));
      }, 3800);
    },
    []
  );

  const buyNow = useCallback(
    (garment: RailGarment, size: string, quantity = 1) => {
      addItem(garment, size, quantity);
      setIsOpen(true);
    },
    [addItem]
  );

  const updateQuantity = useCallback((lineId: string, delta: number) => {
    const prev = getClientBagSnapshot();
    const next = prev
      .map((item) =>
        item.lineId === lineId
          ? {
              ...item,
              quantity: Math.min(MAX_ITEM_QTY, item.quantity + delta),
            }
          : item
      )
      .filter((item) => item.quantity > 0);
    writeBagItems(next);
  }, []);

  const removeItem = useCallback((lineId: string) => {
    const prev = getClientBagSnapshot();
    writeBagItems(prev.filter((item) => item.lineId !== lineId));
  }, []);

  const clearBag = useCallback(() => {
    writeBagItems([]);
  }, []);

  const totalCount = useMemo(
    () => items.reduce((acc, i) => acc + i.quantity, 0),
    [items]
  );
  const subtotalCop = useMemo(
    () => items.reduce((acc, i) => acc + i.garment.priceAmount * i.quantity, 0),
    [items]
  );

  const buildWhatsAppOrderUrl = useCallback(() => {
    const phone =
      dailyBoutique.whatsappNumber.replace(/\D/g, "") || "573000000000";
    if (items.length === 0) {
      return `https://wa.me/${phone}?text=${encodeURIComponent(
        "Hola Dailyn Boutique, estoy viendo su colección en la tienda web y quiero hacer una consulta."
      )}`;
    }

    const lines = items.map(
      (i, idx) =>
        `${idx + 1}. *${i.garment.title}* (${i.garment.id.toUpperCase()}) · Talla: *${i.size}* · Cant: ${i.quantity} · $${(
          i.garment.priceAmount * i.quantity
        ).toLocaleString("es-CO")} COP`
    );
    const shippingNote =
      subtotalCop >= FREE_SHIPPING_COP
        ? "¡Aplica para Envío Nacional Gratis!"
        : "Envío nacional en Colombia";

    const fullMessage = [
      "Hola *Dailyn Boutique*, armé este pedido desde su tienda web:",
      "",
      ...lines,
      "",
      `*Subtotal:* $${subtotalCop.toLocaleString("es-CO")} COP`,
      `*Envío:* ${shippingNote}`,
      "",
      "¿Me confirmas disponibilidad para coordinar el pago y despacho?",
    ].join("\n");

    return `https://wa.me/${phone}?text=${encodeURIComponent(fullMessage)}`;
  }, [items, subtotalCop]);

  const value = useMemo(
    () => ({
      items,
      totalCount,
      subtotalCop,
      freeShippingThresholdCop: FREE_SHIPPING_COP,
      isOpen,
      toastMessage,
      openBag,
      closeBag,
      addItem,
      buyNow,
      updateQuantity,
      removeItem,
      clearBag,
      buildWhatsAppOrderUrl,
    }),
    [
      items,
      totalCount,
      subtotalCop,
      isOpen,
      toastMessage,
      openBag,
      closeBag,
      addItem,
      buyNow,
      updateQuantity,
      removeItem,
      clearBag,
      buildWhatsAppOrderUrl,
    ]
  );

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag() {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error("useBag debe usarse dentro de BagProvider");
  return ctx;
}
