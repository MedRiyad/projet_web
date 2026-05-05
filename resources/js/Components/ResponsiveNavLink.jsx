import { Link } from '@inertiajs/react';

export default function ResponsiveNavLink({
    active = false,
    className = '',
    children,
    ...props
}) {
    return (
        <Link
            {...props}
            className={`flex w-full items-start border-l-4 py-2 pe-4 ps-3 ${
                active
                    ? 'border-nav-active-border bg-nav-active-bg text-nav-active-text focus:border-nav-active-border focus:bg-nav-active-bg focus:text-nav-active-text'
                    : 'border-transparent text-nav-resting-text hover:border-nav-hover-bg hover:bg-nav-hover-bg hover:text-nav-hover-text focus:border-nav-hover-bg focus:bg-nav-hover-bg focus:text-nav-hover-text'
            } text-base font-medium transition duration-150 ease-in-out focus:outline-none ${className}`}
        >
            {children}
        </Link>
    );
}
