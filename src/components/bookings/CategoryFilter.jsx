import { PillGroup } from '@/components/ui';

const OPTIONS = [{ value: 'all', label: 'All' }, { value: 'house', label: 'House' }, { value: 'car', label: 'Car' }, { value: 'junk', label: 'Junk' }];

export function CategoryFilter({ value, onChange }) {
    return <PillGroup options={OPTIONS} value={value} onChange={onChange} />;
}
