'use client';

import { LoadPicker } from '../junk/LoadPicker';
import { SingleItemPicker } from '../junk/SingleItemPicker';
import { ItemCategoryPicker } from '../junk/ItemCategoryPicker';
import { PickupLocationPicker } from '../junk/PickupLocationPicker';
import { useService } from '../ServiceContext';
import { useBookingDraft } from '@/contexts/BookingDraftContext';

// Wires the dump-run draft config to the pickers.
export function JunkConfigurator() {
    const { options: o } = useService();
    const { draft, updateConfig } = useBookingDraft();
    const c = draft.config;
    const toggleCategory = (key) => updateConfig((cur) => ({ categories: { ...cur.categories, [key]: !cur.categories?.[key] } }));

    return (
        <>
            <LoadPicker loads={o.loads} value={c.load} onChange={(load) => updateConfig({ load })} />
            {c.load === 'single' ? (
                <SingleItemPicker
                    items={o.singleItems}
                    value={c.item}
                    onChange={(item) => updateConfig({ item })}
                    qty={c.itemQty}
                    maxQty={o.maxSingleQty}
                    onQtyChange={(itemQty) => updateConfig({ itemQty })}
                />
            ) : (
                <ItemCategoryPicker
                    categories={o.categories}
                    selected={c.categories}
                    onToggle={toggleCategory}
                    appliances={c.appliances}
                    appliancePrice={o.appliancePrice}
                    maxAppliances={o.maxAppliances}
                    onAppliancesChange={(appliances) => updateConfig({ appliances })}
                />
            )}
            <PickupLocationPicker locations={o.locations} value={c.location} onChange={(location) => updateConfig({ location })} />
        </>
    );
}
