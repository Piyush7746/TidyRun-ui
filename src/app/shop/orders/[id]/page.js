'use client';

import { use } from 'react';
import { OrderScreen } from './OrderScreen';

export default function OrderPage({ params }) {
    const { id } = use(params);
    return <OrderScreen id={id} />;
}
