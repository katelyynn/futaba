import type { IconProps } from '@mingcute/react';
import type { ForwardRefExoticComponent, ReactNode } from 'react';
import { Icon } from '@/components/icon/icon.tsx';
import styles from './head.module.css';

interface PanelHeadProps {
	icon: ForwardRefExoticComponent<
		IconProps & React.RefAttributes<SVGSVGElement>
	>;
	children: ReactNode;
}

export function PanelHead({ icon, children }: PanelHeadProps) {
	return (
		<h2 className={styles.head}>
			<Icon name={icon} />
			{children}
		</h2>
	);
}
