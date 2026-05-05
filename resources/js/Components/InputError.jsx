export default function InputError({ message, className = '', ...props }) {
    return message ? (
        <p
            {...props}
            className={'text-sm text-input-error-text ' + className}
        >
            {message}
        </p>
    ) : null;
}
