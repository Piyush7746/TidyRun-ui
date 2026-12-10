'use client';

import { Modal } from '@/components/ui';
import { useAccountRecord } from '@/hooks/useAccount';
import { useToast } from '@/contexts/ToastContext';
import { useForm } from '@/hooks/useForm';
import { RECORD_SPECS } from './recordSpecs';
import { RecordForm } from './RecordForm';

/**
 * Add / edit / delete modal for an address, phone or vehicle.
 * `record` null = add. `onSaved(record)` lets the booking flow auto-select the new item.
 */
export function RecordFormModal({ kind, open, record, onClose, onSaved, canDelete = true }) {
    return (
        <Modal open={open} onClose={onClose} title={`${record ? 'Edit' : 'Add'} ${RECORD_SPECS[kind].title}`}>
            <RecordFormContainer key={record?.id ?? 'new'} kind={kind} record={record} onClose={onClose} onSaved={onSaved} canDelete={canDelete} />
        </Modal>
    );
}

// Owns the form state, validation and mutations; RecordForm only draws it.
function RecordFormContainer({ kind, record, onClose, onSaved, canDelete }) {
    const spec = RECORD_SPECS[kind];
    const toast = useToast();
    const { save, remove } = useAccountRecord(kind);
    const form = useForm({
        schema: spec.schema,
        // Every value is a string in the form (vehicle year included)
        initialValues: record ? { ...spec.empty, ...record, year: record.year != null ? String(record.year) : '' } : spec.empty,
    });

    const submit = (values) => save.mutate({ id: record?.id, input: spec.toInput(values) }, {
        onSuccess: (saved) => { toast(record ? 'Saved' : 'Added'); onSaved?.(saved); onClose(); },
    });
    const del = () => remove.mutate(record.id, { onSuccess: () => { toast('Removed'); onClose(); } });

    return (
        <RecordForm
            spec={spec}
            form={form}
            onSubmit={submit}
            onCancel={onClose}
            onRemove={record && canDelete ? del : null}
            saving={save.isPending}
            removing={remove.isPending}
            error={save.error || remove.error}
        />
    );
}
