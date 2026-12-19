import type { PropsWithChildren, ReactNode } from 'react';
import styles from './side_link.module.css';

interface SideLinkProps {
	type?: string;
	href: string;
	icon: ReactNode;
	children: ReactNode;
}

export function SideLink({ type, href, icon, children }: SideLinkProps) {
	return (
		<a
			className={[styles.link, 'colourful', type && styles[type]].join(
				' ',
			)}
			href={href}
			target='_blank'
		>
			{icon}
			{children}
		</a>
	);
}

export function SideLinks({ children }: PropsWithChildren) {
	return <ul className={styles.list}>{children}</ul>;
}
