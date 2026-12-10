'use client';

import { use } from 'react';
import { ConfirmationScreen } from './ConfirmationScreen';

export default function ConfirmationPage({ params }) {
    const { id } = use(params);
    return <ConfirmationScreen id={id} />;
}
