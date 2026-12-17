import React, { ComponentPropsWithoutRef, forwardRef } from 'react';
import styles from "./button.module.css";
import { Link } from "react-router-dom";

export const BUTTON_ICON_SIZE = 14;

type SakuraButtonProps = {
	elem?: 'button' | 'link' | 'a',
	href?: string,
	type?: 'button' | 'submit';
	primary?: boolean,
	identify?: string,
	identifyOwn?: string,
	className?: string;
	children: React.ReactNode
} & Omit<ComponentPropsWithoutRef<"button">, 'className' | 'type'> & Omit<ComponentPropsWithoutRef<"a">, 'className' | 'type'>

export const SakuraButton = forwardRef<
	HTMLButtonElement | HTMLAnchorElement,
	SakuraButtonProps
>(function SakuraButton({
	elem = 'button',
	href,
	type = 'button',
	primary,
	identify,
	identifyOwn,
	className,
	children,
	...props
}, ref) {
	const classes = `${styles.button} ${primary && styles.primary} ${identify && identify} ${identifyOwn && styles[identifyOwn]} ${className}`;

	if (elem == 'button') {
		return (
			<button type={type} className={classes} ref={ref as React.Ref<HTMLButtonElement>} {...props}>
				{children}
			</button>
		)
	}

	if (elem == 'link') {
		return (
			<Link className={classes} to={href as string} ref={ref as React.Ref<HTMLAnchorElement>} {...props}>
				{children}
			</Link>
		)
	}

	return (
		<a className={classes} href={href as string} ref={ref as React.Ref<HTMLAnchorElement>} {...props}>
			{children}
		</a>
	)
})
