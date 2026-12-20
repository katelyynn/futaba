import type { IconProps as MingCuteIconProps } from '@mingcute/react';
import type { CSSProperties, ForwardRefExoticComponent } from 'react';
import styles from './icon.module.css';
import {
	AddRegular,
	CheckRegular,
	CitrusRegular,
	CloseRegular,
	Loading3Regular,
	LoadingRegular,
	MinimizeRegular,
} from '@mingcute/react/core-regular';

export type IconProps = {
	name: ForwardRefExoticComponent<
		MingCuteIconProps & React.RefAttributes<SVGSVGElement>
	>;
	className?: string;
	size?: number;
} & Omit<MingCuteIconProps, 'ref' | 'name'>;

export function Icon({
	name: IconComponent,
	className,
	size,
	...props
}: IconProps) {
	let style = {
		color: '',
	} as CSSProperties;

	if (size) {
		style = {
			...style,
			'--icon-size': `${size}px`,
		} as CSSProperties;
	}

	return (
		<IconComponent
			className={[styles.icon, className].join(' ')}
			style={style}
			{...props}
		/>
	);
}

export function SpinnerIcon() {
	return <Icon name={Loading3Regular} className={styles.spinner} />;
}

export function CheckIcon() {
	return <Icon name={CheckRegular} className={styles.check} />;
}

export function XIcon() {
	return <Icon name={CloseRegular} className={styles.x} />;
}

export function PlusIcon() {
	return <Icon name={AddRegular} className={styles.plus} />;
}

export function MinusIcon() {
	return <Icon name={MinimizeRegular} className={styles.minus} />;
}

export function CitronIcon() {
	return <Icon name={CitrusRegular} className={styles.citron} />;
}
