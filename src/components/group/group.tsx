import React from 'react';
import styles from './group.module.css';
import { releaseType } from '@/tools/type.ts';

interface SakuraGroupProps {
	name?: string;
	description?: string;
	children: React.ReactNode;
}

export function SakuraGroup({ name, description, children }: SakuraGroupProps) {
	return (
		<div className={styles.group}>
			{name && (
				<label className={styles.label}>{releaseType(name)}</label>
			)}
			{description && <p className={styles.description}>{description}</p>}
			{children}
		</div>
	);
}

export function SakuraGroupList({ children }: { children: React.ReactNode }) {
	return <div className={styles.list}>{children}</div>;
}
