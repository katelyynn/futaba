import React from 'react';
import styles from './split.module.css';
import { c } from '@/tools/class';

interface SakuraPageProps {
	split?: boolean;
	children: React.ReactNode;
}

export function SakuraPage({ split = false, children }: SakuraPageProps) {
	return (
		<div className={`${styles.page} ${split && styles.pageSplit}`}>
			{children}
		</div>
	);
}

interface SakuraSplitProps {
	side: 'left' | 'right';
	space?: boolean;
	children?: React.ReactNode;
}

export function SakuraSplit({
	side = 'left',
	space,
	children,
}: SakuraSplitProps) {
	return (
		<div className={c([styles.split, styles[side], space && styles.space])}>
			{children}
		</div>
	);
}

interface SakuraSeparatorProps {
	orientation?: 'horizontal' | 'vertical';
}

export function SakuraSeparator({
	orientation = 'horizontal',
}: SakuraSeparatorProps) {
	return <div className={`${styles.separator} ${styles[orientation]}`} />;
}
