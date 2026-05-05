import { Link } from '@inertiajs/react';

export default function NavLink({
    active = false,
    className = '',
    children,
    ...props
}) {
    return (
        <Link
            {...props}
            className={
                'inline-flex items-center border-b-2 px-1 pt-1 text-sm font-medium leading-5 transition duration-150 ease-in-out focus:outline-none ' +
                (active
                    ? 'border-nav-active-border text-nav-active-text focus:border-nav-active-border'
                    : 'border-transparent text-nav-resting-text hover:border-nav-hover-bg hover:text-nav-hover-text focus:border-nav-hover-bg focus:text-nav-hover-text') +
                className
            }
        >
            {children}
        </Link>
    );
}
