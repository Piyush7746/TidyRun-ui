import { Photo, SectionCard, Segmented } from '@/components/ui';
import { IMAGES } from '@/constants';

export function SeasonPicker({ seasons, value, onChange }) {
    return (
        <SectionCard title="2. Season">
            {value === 'winter' && <Photo src={IMAGES.winter} alt="" className="h-28 rounded-xl" />}
            <Segmented ariaLabel="Season" value={value} onChange={onChange} options={seasons.map((s) => ({ value: s.key, label: s.label }))} />
            <p className="text-sm text-mute">{seasons.find((s) => s.key === value)?.note}</p>
        </SectionCard>
    );
}
