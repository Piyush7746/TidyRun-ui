/** "Continue with Google" button. */
export function GoogleButton({ onClick }) {
    return (
        <button type="button" onClick={onClick} className="flex items-center justify-center gap-2.5 rounded-[10px] border border-line-strong p-3 font-semibold hover:bg-[#f7f8f9]">
            <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-ink text-[11px] font-extrabold" aria-hidden="true">G</span>
            Continue with Google
        </button>
    );
}
