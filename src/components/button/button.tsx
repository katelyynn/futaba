import React, {
	forwardRef,
	type ComponentPropsWithoutRef,
	type ReactNode,
} from 'react';
import styles from './button.module.css';
import { Link } from 'react-router-dom';
import { SakuraTooltip } from '../tooltip/tooltip';

export const BUTTON_ICON_SIZE = 14;

type SakuraButtonProps = {
	elem?: 'button' | 'link' | 'a';
	href?: string;
	type?: 'button' | 'submit';
	primary?: boolean;
	identify?: string;
	identifyOwn?: string;
	className?: string;
	tooltip?: ReactNode;
	children: React.ReactNode;
} & Omit<ComponentPropsWithoutRef<'button'>, 'className' | 'type'> &
	Omit<ComponentPropsWithoutRef<'a'>, 'className' | 'type'>;

export const SakuraButton = forwardRef<
	HTMLButtonElement | HTMLAnchorElement,
	SakuraButtonProps
>(function SakuraButton(
	{
		elem = 'button',
		href,
		type = 'button',
		primary,
		identify,
		identifyOwn,
		className,
		tooltip,
		children,
		...props
	},
	ref,
) {
	const classes = [
		styles.button,
		primary && styles.primary,
		identify,
		identifyOwn && styles[identifyOwn],
		className,
	].join(' ');

	let el;

	if (elem == 'button') {
		el = (
			<button
				type={type}
				className={classes}
				ref={ref as React.Ref<HTMLButtonElement>}
				{...props}
			>
				{children}
			</button>
		);
	} else if (elem == 'link') {
		el = (
			<Link
				className={classes}
				to={href as string}
				ref={ref as React.Ref<HTMLAnchorElement>}
				{...props}
			>
				{children}
			</Link>
		);
	} else {
		el = (
			<a
				className={classes}
				href={href as string}
				ref={ref as React.Ref<HTMLAnchorElement>}
				{...props}
			>
				{children}
			</a>
		);
	}

	if (tooltip) {
		return <SakuraTooltip content={tooltip}>{el}</SakuraTooltip>;
	}

	return el;
});
