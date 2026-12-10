'use client';

import { ScopePicker } from '../house/ScopePicker';
import { PropertyPicker } from '../house/PropertyPicker';
import { BathroomsCard } from '../house/BathroomsCard';
import { IncludedCard } from '../house/IncludedCard';
import { CheckRowList } from '../house/CheckRowList';
import { AlaCarteCard } from '../house/AlaCarteCard';
import { useService } from '../ServiceContext';
import { useBookingDraft } from '@/contexts/BookingDraftContext';

// Wires the house-cleaning draft config to the pickers. Which sections show depends on the scope.
export function HouseConfigurator() {
    const { options: o } = useService();
    const { draft, updateConfig } = useBookingDraft();
    const c = draft.config;
    const prop = o.properties.find((p) => p.key === c.property) || o.properties[0];
    const move = c.scope === 'move';
    const wholeHome = c.scope === 'full' || move;
    const toggle = (group) => (key) => updateConfig((cur) => ({ [group]: { ...cur[group], [key]: !cur[group]?.[key] } }));

    return (
        <>
            <ScopePicker scopes={o.scopes} value={c.scope} onChange={(scope) => updateConfig({ scope })} />

            {c.scope !== 'alc' && (
                <PropertyPicker
                    properties={o.properties}
                    value={c.property}
                    partial={c.scope === 'partial'}
                    priceMultiplier={move ? o.moveMultiplier : 1}
                    onChange={(p) => updateConfig((cur) => ({ property: p.key, baths: Math.max(cur.baths || 1, p.baths) }))}
                />
            )}

            {wholeHome && (
                <>
                    <BathroomsCard value={c.baths} included={prop.baths} max={o.maxBaths} extraPrice={o.extraBathPrice} onChange={(baths) => updateConfig({ baths })} />
                    <IncludedCard
                        title={move ? 'Move-in / move-out includes' : "What's included"}
                        note={move ? 'Home should be empty of furniture and belongings.' : 'Everything is covered — no add-ons needed.'}
                        items={move ? o.moveIncludes : o.fullIncludes}
                    />
                </>
            )}

            {c.scope === 'partial' && (
                <>
                    <CheckRowList
                        title="3. Which areas?"
                        items={o.areas.map((a) => ({ ...a, aside: `$${Math.round(prop.price * a.share)}` }))}
                        checked={c.areas}
                        onToggle={toggle('areas')}
                    />
                    <CheckRowList
                        title="4. Optional extras"
                        items={o.partialExtras.map((x) => ({ ...x, aside: `+$${x.price}` }))}
                        checked={c.extras}
                        onToggle={toggle('extras')}
                    />
                </>
            )}

            {c.scope === 'alc' && (
                <AlaCarteCard items={o.alaCarte} counts={c.rooms} minimum={o.alcMinimum} onChange={(key, v) => updateConfig((cur) => ({ rooms: { ...cur.rooms, [key]: v } }))} />
            )}
        </>
    );
}
