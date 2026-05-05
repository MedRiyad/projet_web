export default function Checkbox({ className = '', ...props }) {
    return (
        <input
            {...props}
            type="checkbox"
            className={
                'rounded border-input-border text-emerald shadow-sm focus:ring-focus ' +
                className
            }
        />
    );
}
