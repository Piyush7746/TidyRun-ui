'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Photo, PillGroup } from '@/components/ui';
import { ProductInfo } from '@/components/shop/ProductInfo';
import { ColorPicker } from '@/components/shop/ColorPicker';
import { AddToCartBar } from '@/components/shop/AddToCartBar';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/contexts/ToastContext';

// Owns the colour/size/qty selection and adds to the cart.
export function ProductScreen({ product: p }) {
    const { add } = useCart();
    const toast = useToast();
    const [color, setColor] = useState(p.colors[0].name);
    const [size, setSize] = useState(p.sizes.includes('L') ? 'L' : p.sizes[0]);
    const [qty, setQty] = useState(1);

    const addToCart = () => {
        add({ productId: p.id, color, size, qty });
        toast('Added to cart');
    };

    return (
        <div className="flex flex-col gap-4">
            <Link href="/shop" className="text-mute hover:text-ink">← Shop</Link>
            <div className="flex flex-wrap gap-8">
                <Photo src={p.image} alt={p.name} label={`product photo — ${p.name.toLowerCase()}`} priority className="h-[340px] flex-[1_1_340px] rounded-[20px] md:h-[500px]" sizes="(max-width: 768px) 100vw, 540px" />
                <div className="flex flex-[1_1_320px] flex-col gap-4">
                    <ProductInfo product={p} />
                    <ColorPicker colors={p.colors} value={color} onChange={setColor} />
                    {p.sizes.length > 1 && <PillGroup label="Size" options={p.sizes} value={size} onChange={setSize} />}
                    <AddToCartBar qty={qty} onQtyChange={setQty} unitPrice={p.price} onAdd={addToCart} />
                    <Link href="/cart" className="font-semibold text-accent">View cart →</Link>
                </div>
            </div>
        </div>
    );
}
