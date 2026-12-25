import React from 'react';
import { Product } from '../types';

/** The item's photo, or a plain tile for items that don't have one yet. */
export const Photo: React.FC<{ product: Product; className: string }> = ({ product, className }) =>
  product.image ? (
    <img src={product.image} alt="" loading="lazy" className={`object-cover ${className}`} />
  ) : (
    <div className={`bg-ink-wash ${className}`} />
  );
