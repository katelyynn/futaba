import React, { type ReactNode } from 'react';
import styles from './meta.module.css';
import { SakuraTooltip } from '@/components/tooltip/tooltip.tsx';

export const META_ICON_SIZE = 12;
export const META_ICON_SIZE_BIG = 16;

interface SakuraMetaProps {
	name: string;
	loved?: boolean;
	small?: boolean;
	children: React.ReactNode;
}

export function SakuraMeta({
	name,
	loved,
	small = true,
	children,
}: SakuraMetaProps) {
	if (!small) {
		return (
			<div className={[styles.meta, loved && styles.loved].join(' ')}>
				{children}
			</div>
		);
	}

	return (
		<SakuraTooltip content={name}>
			<div
				className={[
					styles.meta,
					styles.small,
					loved && styles.loved,
				].join(' ')}
			>
				{children}
			</div>
		</SakuraTooltip>
	);
}

interface SakuraMetaV2Props {
	label: string;
	icon?: ReactNode;
	children: ReactNode;
}

export function SakuraMetaV2({ label, icon, children }: SakuraMetaV2Props) {
	return (
		<div className={styles.metaV2}>
			<span className={styles.labelV2}>
				{icon}
				{label}
			</span>
			<span className={styles.content}>{children}</span>
		</div>
	);
}

interface SakuraMetaLabelProps {
	children: React.ReactNode;
}

export function SakuraMetaLabel({ children }: SakuraMetaLabelProps) {
	return <label className={styles.label}>{children}</label>;
}

interface SakuraMetaListProps {
	space?: boolean;
	grid?: boolean;
	children: React.ReactNode;
}

export function SakuraMetaList({
	space = false,
	grid,
	children,
}: SakuraMetaListProps) {
	return (
		<div
			className={`${styles.list} ${space ? styles.space : ''} ${grid && styles.grid}`}
		>
			{children}
		</div>
	);
}
