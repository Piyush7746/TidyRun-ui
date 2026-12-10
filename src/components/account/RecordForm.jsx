import { Button, ErrorNote, FormActions, PillGroup, TextField } from '@/components/ui';

/** Dumb form for an address / phone / vehicle, driven by a RECORD_SPECS entry. `form` comes from useForm(spec.schema). */
export function RecordForm({ spec, form, onSubmit, onCancel, onRemove, saving, removing, error }) {
    const { choice } = spec;
    return (
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-3" noValidate>
            {spec.fields.map(({ name, ...props }) => <TextField key={name} {...props} {...form.field(name)} />)}
            <div className="flex flex-col gap-1">
                <PillGroup label={choice.label} options={choice.options} value={form.values[choice.name]} onChange={(v) => form.setField(choice.name, v)} />
                {form.errors[choice.name] && <span role="alert" className="text-xs font-medium text-danger">{form.errors[choice.name]}</span>}
            </div>
            <ErrorNote error={error} />
            <FormActions start={onRemove && <Button variant="danger" onClick={onRemove} disabled={removing}>Remove</Button>}>
                <Button variant="secondary" onClick={onCancel}>Cancel</Button>
                <Button type="submit" busy={saving}>{saving ? 'Saving…' : 'Save'}</Button>
            </FormActions>
        </form>
    );
}
