import { type ReactNode } from 'react';
import styles from './group.module.css';
import { releaseType } from '@/tools/type.ts';

interface SakuraGroupProps {
	icon?: ReactNode;
	name?: string;
	description?: string;
	children: ReactNode;
}

export function SakuraGroup({
	icon,
	name,
	description,
	children,
}: SakuraGroupProps) {
	return (
		<div className={styles.group}>
			{name && (
				<label className={styles.label}>
					{icon}
					{releaseType(name)}
				</label>
			)}
			{description && <p className={styles.description}>{description}</p>}
			{children}
		</div>
	);
}

export function SakuraGroupList({ children }: { children: ReactNode }) {
	return <div className={styles.list}>{children}</div>;
}
