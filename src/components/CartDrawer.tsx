import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useThemeConfig } from '../config/ThemeContext';

export interface ProductItem {
  id: string;
  sku: string;
  badge: string;
  name: string;
  category: string;
  material: string;
  price: number;
  priceFormatted: string;
  image: string;
  imageClassName?: string;
  bgImage?: string;
  shopifyVariantId?: string;
}

export interface CartEntry {
  product: ProductItem;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartEntry[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onClear,
}) => {
  const [checkedOut, setCheckedOut] = React.useState(false);
  const { shopify } = useThemeConfig();

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    const lineSegments = items
      .map((entry) => {
        const variantId =
          entry.product.shopifyVariantId || shopify.variantMap[entry.product.id];
        return variantId ? `${variantId}:${entry.quantity}` : null;
      })
      .filter(Boolean);

    if (lineSegments.length === items.length && lineSegments.length > 0) {
      const base = shopify.storeUrl
        ? shopify.storeUrl.replace(/\/$/, '')
        : '';
      window.location.href = `${base}/cart/${lineSegments.join(',')}`;
      return;
    }

    onClear();
    setCheckedOut(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <aside className="relative z-10 w-full max-w-[440px] bg-white border-l border-black h-full flex flex-col justify-between shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-black">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5" />
            <h2 className="font-barlow font-black text-2xl tracking-[-0.5px] uppercase">
              Cart ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="w-9 h-9 border border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {checkedOut ? (
            <div className="border border-black bg-[#fbe353] p-6 space-y-2">
              <p className="font-barlow font-black text-3xl uppercase tracking-tight">
                Order placed
              </p>
              <p className="font-outfit text-sm text-black/80">
                Thanks for ordering from PlayStaples. Your wooden cars are packed by hand in Mumbai.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCheckedOut(false);
                  onClose();
                }}
                className="mt-4 px-5 py-2.5 bg-black text-white font-barlow font-bold text-xs tracking-[2px] uppercase cursor-pointer"
              >
                Continue shopping
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="font-barlow font-black text-3xl uppercase text-black/30">
                Your cart is empty
              </p>
              <p className="font-outfit text-sm text-black/60">
                Pick a vehicle from the collection to add it here.
              </p>
            </div>
          ) : (
            items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="border border-black flex gap-4 p-3 bg-white"
              >
                <div className="w-24 h-24 shrink-0 border border-black overflow-hidden bg-white relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className={`absolute ${product.imageClassName || 'inset-0 size-full object-cover'}`}
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-barlow font-black text-xl uppercase leading-none truncate">
                        {product.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="text-black/40 hover:text-[#ff5159] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="font-rajdhani font-semibold text-xs tracking-[1.2px] uppercase text-black/60 mt-1">
                      {product.sku}, {product.material}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-black">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, -1)}
                        aria-label="Decrease quantity"
                        className="w-7 h-7 flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 font-rajdhani font-bold text-sm">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, 1)}
                        aria-label="Increase quantity"
                        className="w-7 h-7 flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <p className="font-rajdhani font-bold text-lg">
                      ₹{(product.price * quantity).toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !checkedOut && (
          <div className="border-t border-black p-6 space-y-4 bg-neutral-50">
            <div className="flex items-center justify-between">
              <span className="font-barlow font-bold text-xs tracking-[2.4px] uppercase text-black/60">
                Subtotal
              </span>
              <span className="font-rajdhani font-bold text-2xl">
                ₹{subtotal.toLocaleString('en-IN')}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-3.5 bg-black text-[#fbe353] font-barlow font-extrabold text-sm tracking-[2px] uppercase hover:bg-[#ff5159] hover:text-white transition-colors cursor-pointer"
            >
              Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
