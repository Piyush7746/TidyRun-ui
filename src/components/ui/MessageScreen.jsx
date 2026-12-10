import { H2, Muted } from './Typography';

/** Centered title + message + actions (error, not-found). */
export function MessageScreen({ title, body, children }) {
    return (
        <div className="flex flex-col items-center gap-4 py-16 text-center">
            <H2>{title}</H2>
            {body && <Muted>{body}</Muted>}
            {children && <div className="flex flex-wrap justify-center gap-2.5">{children}</div>}
        </div>
    );
}
