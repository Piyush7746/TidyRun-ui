'use client';

import { useEffect, useState } from 'react';
import { SectionCard } from '@/components/ui';
import { RecordFormModal } from '@/components/account/RecordFormModal';
import { SavedVehiclePicker } from '../car/SavedVehiclePicker';
import { VehicleSizePicker } from '../car/VehicleSizePicker';
import { SeasonPicker } from '../car/SeasonPicker';
import { PackagePicker } from '../car/PackagePicker';
import { CeramicPicker } from '../car/CeramicPicker';
import { AddOnPicker } from '../car/AddOnPicker';
import { CarePlanNotice } from '../car/CarePlanNotice';
import { useService } from '../ServiceContext';
import { useBookingDraft } from '@/contexts/BookingDraftContext';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { useVehicles } from '@/hooks/useAccount';
import { useMyProfile } from '@/hooks/useProfile';

// Wires the car-detailing draft config to the pickers.
export function CarConfigurator() {
    const { options: o } = useService();
    const { draft, update, updateConfig } = useBookingDraft();
    const { user } = useAuth();
    const toast = useToast();
    const { data: vehicles } = useVehicles({ enabled: !!user });
    const { data: profileData } = useMyProfile({ enabled: !!user });
    const [adding, setAdding] = useState(false);
    const c = draft.config;

    // Signed in: default to the first saved vehicle.
    const savedVehicle = vehicles?.find((v) => v.id === draft.vehicleId);
    useEffect(() => {
        if (vehicles?.length && !savedVehicle) update({ vehicleId: vehicles[0].id });
    }, [vehicles, savedVehicle, update]);

    const vehicleType = savedVehicle?.type || c.vehicleType || 'Sedan';
    const sizeMultiplier = o.sizes.find((s) => s.type === vehicleType)?.multiplier || 1;
    const packages = o.packages[c.season];
    const pkg = packages.find((p) => p.key === c.package) || packages[0];
    const yearRound = c.season === 'year';

    const setSeason = (season) => updateConfig({ season, package: season === 'winter' ? 'wstandard' : 'standard', addOns: {}, ceramic: 'none' });
    const toggleAddOn = (key) => updateConfig((cur) => ({ addOns: { ...cur.addOns, [key]: !cur.addOns?.[key] } }));

    return (
        <>
            <SectionCard title="1. Vehicle" note="Size adjusts the package price">
                {user
                    ? <SavedVehiclePicker vehicles={vehicles || []} selectedId={draft.vehicleId} onSelect={(vehicleId) => update({ vehicleId })} onAdd={() => setAdding(true)} />
                    : <VehicleSizePicker sizes={o.sizes} value={vehicleType} onChange={(t) => updateConfig({ vehicleType: t })} />}
            </SectionCard>
            <SeasonPicker seasons={o.seasons} value={c.season} onChange={setSeason} />
            <PackagePicker packages={packages} value={c.package} onChange={(p) => updateConfig({ package: p })} sizeMultiplier={sizeMultiplier} />
            {yearRound && <CeramicPicker options={o.ceramic} value={c.ceramic} onChange={(ceramic) => updateConfig({ ceramic })} />}
            <AddOnPicker
                title={`${yearRound ? 5 : 4}. Add-ons`}
                addOns={o.addOns[c.season]}
                selected={c.addOns}
                included={pkg.includedAddOns || []}
                onToggle={toggleAddOn}
                onIncludedClick={() => toast('Already included in this package')}
            />
            <CarePlanNotice plan={profileData?.myProfile?.carePlan} />
            {user && <RecordFormModal kind="vehicle" open={adding} record={null} onClose={() => setAdding(false)} onSaved={(v) => update({ vehicleId: v.id })} />}
        </>
    );
}
