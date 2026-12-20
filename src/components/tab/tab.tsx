import { Link } from 'react-router-dom';
import styles from './tab.module.css';
import {
	useEffect,
	useLayoutEffect,
	useRef,
	useState,
	type ForwardRefExoticComponent,
	type ReactNode,
	type RefAttributes,
} from 'react';
import { Icon } from '@/components/icon/icon.tsx';
import type { IconProps } from '@mingcute/react';

interface TabsProps {
	center?: boolean;
	children: React.ReactNode;
}

export function Tabs({ center = true, children }: TabsProps) {
	return (
		<nav className={`${styles.nav} ${center ? styles.center : ''}`}>
			<ul className={styles.list}>{children}</ul>
		</nav>
	);
}

interface SakuraTopProps {
	children: React.ReactNode;
}

export function SakuraTop({ children }: SakuraTopProps) {
	return <div className={styles.top}>{children}</div>;
}

interface SakuraTopItemProps {
	label: string;
	children: React.ReactNode;
}

export function SakuraTopItem({ label, children }: SakuraTopItemProps) {
	return (
		<div className={styles.item}>
			<label className={styles.label}>{label}</label>
			<div className={styles.inner}>{children}</div>
		</div>
	);
}

export interface Tab {
	href: string;
	icon?: ForwardRefExoticComponent<
		IconProps & RefAttributes<SVGSVGElement>
	>[];
	children: ReactNode;
}

interface TabsV2Props {
	location?: string;
	starting?: string;
	style?: 'tabs' | 'buttons';
	tabs: Tab[];
}

export function TabsV2({
	location = '/',
	starting = '',
	style = 'tabs',
	tabs,
}: TabsV2Props) {
	const [underline, setUnderline] = useState({ left: 0, width: 0 });
	const selected = useRef<HTMLAnchorElement>(null);

	useEffect(() => {
		console.log('tabs mounted');
		return () => console.log('tabs unmounted');
	}, []);

	useLayoutEffect(() => {
		const active = selected.current;
		if (!active) return;

		setUnderline({
			left: active.offsetLeft,
			width: active.offsetWidth,
		});
	}, [location, starting, tabs]);

	return (
		<div className={styles[`${style}-container`]}>
			<ul className={[styles[style]].join(' ')} role='tablist'>
				{tabs.map((tab, index) => {
					const active =
						`${starting}${tab.href}`.replace(/\/+$/, '') ==
						location.replace(/\/+$/, '');

					return (
						<Link
							key={index}
							className={[
								styles[`${style}-item`],
								active && styles.active,
							].join(' ')}
							to={starting + tab.href}
							ref={active ? selected : null}
						>
							{tab.icon && (
								<>
									{!active || tab.icon.length == 1 ? (
										<Icon
											name={tab.icon[0]}
											className={styles.icon}
										/>
									) : (
										<Icon
											name={tab.icon[1]}
											className={styles.icon}
										/>
									)}
								</>
							)}
							{tab.children}
						</Link>
					);
				})}
			</ul>
			<div
				className={styles[`${style}-underline`]}
				style={{
					left: underline.left,
					width: underline.width,
				}}
			/>
		</div>
	);
}
