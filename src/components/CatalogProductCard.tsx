import React from 'react';
import { Check } from 'lucide-react';
import { imgFrame5442 } from '../assets';
import { CATEGORY_SUBTITLES } from '../data/catalog';
import type { ProductItem } from './CartDrawer';

interface CatalogProductCardProps {
  product: ProductItem;
  isAdded: boolean;
  onSelectProduct: (productId: string) => void;
  onQuickAdd: (e: React.MouseEvent, product: ProductItem) => void;
  compactTitle?: boolean;
  subtitle?: string;
}

/**
 * Shared square product tile used across Shop All and Vehicle Category grids.
 */
export const CatalogProductCard: React.FC<CatalogProductCardProps> = ({
  product,
  isAdded,
  onSelectProduct,
  onQuickAdd,
  compactTitle = false,
  subtitle,
}) => {
  return (
    <div
      onClick={() => onSelectProduct(product.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectProduct(product.id);
        }
      }}
      className="bg-white flex flex-col justify-between cursor-pointer group"
    >
      {/* Upper Photo Stage */}
      <div className="relative aspect-square w-full overflow-hidden bg-white">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img
            alt={product.name}
            src={product.image}
            className={`absolute ${
              product.imageClassName || 'inset-0 size-full object-cover'
            } transition-transform duration-300 group-hover:scale-105`}
          />
        </div>

        {/* Top Metadata: Badge + SKU */}
        <div className="absolute top-2.5 inset-x-2.5 sm:top-5 sm:inset-x-5 flex items-start justify-between gap-1.5 sm:gap-2 z-10">
          <span className="border border-black bg-white px-1.5 sm:px-2 py-0.5 font-barlow font-bold text-[8px] sm:text-[10px] tracking-[0.6px] sm:tracking-[1px] text-black uppercase whitespace-nowrap">
            {product.badge}
          </span>
          <span className="font-barlow font-medium text-[8px] sm:text-[10px] tracking-[0.6px] sm:tracking-[1px] text-black uppercase whitespace-nowrap">
            {product.sku}
          </span>
        </div>

        {/* Bottom Subtitle + Quick Add Button */}
        <div className="absolute bottom-2 inset-x-2.5 sm:bottom-4 sm:inset-x-5 flex items-end justify-between gap-1.5 sm:gap-2 z-10">
          <p className="font-rajdhani font-semibold text-[9px] sm:text-xs md:text-[13px] tracking-[0.9px] sm:tracking-[2.4px] uppercase text-black leading-tight min-w-0 truncate">
            {subtitle ?? CATEGORY_SUBTITLES[product.category] ?? 'Series 01'}
          </p>
          <button
            type="button"
            onClick={(e) => onQuickAdd(e, product)}
            aria-label={`Add ${product.name} to cart`}
            className="size-[26px] sm:size-[42px] shrink-0 cursor-pointer rounded-full transition-transform hover:scale-110 active:scale-95"
          >
            {isAdded ? (
              <span className="flex items-center justify-center size-full rounded-full bg-[#fbe353] border-[1.25px] border-black">
                <Check className="w-3 h-3 sm:w-4 sm:h-4 text-black" />
              </span>
            ) : (
              <img alt="" className="block size-full" src={imgFrame5442} />
            )}
          </button>
        </div>
      </div>

      {/* Lower Title + Price Row */}
      <div className="border-t border-black bg-white px-2.5 sm:px-5 min-h-[42px] sm:min-h-[76px] md:h-[84px] py-1.5 sm:py-2.5 flex items-center justify-between gap-1.5 sm:gap-3">
        <h3
          className={`font-barlow font-black uppercase text-black group-hover:text-[#ff5159] transition-colors min-w-0 ${
            compactTitle
              ? 'text-[13px] sm:text-[22px] xl:text-[25px] leading-[1.04] tracking-[-0.2px] sm:tracking-[-0.4px] whitespace-pre-line'
              : 'text-[17px] sm:text-[32px] xl:text-[42px] leading-none tracking-[-0.4px] sm:tracking-[-1px] truncate'
          }`}
        >
          {product.name}
        </h3>
        <span className="font-rajdhani font-medium text-[13px] sm:text-2xl xl:text-[26px] leading-none text-black shrink-0">
          {product.priceFormatted}
        </span>
      </div>
    </div>
  );
};
