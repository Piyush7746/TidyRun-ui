import { cx } from '@/lib/format';
import { errorMessage } from '@/lib/errors';

/** Inline red error text. Accepts a string, an Error, or a GraphQL ClientError. */
export function ErrorNote({ error, className }) {
    const msg = errorMessage(error);
    if (!msg) return null;
    return <p role="alert" className={cx('text-sm font-medium text-danger', className)}>{msg}</p>;
}
