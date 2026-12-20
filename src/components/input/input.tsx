import React, { ComponentPropsWithoutRef, forwardRef, useState } from 'react';
import styles from './input.module.css';
import { SakuraButton } from '../button/button';
import { Icon } from '@/components/icon/icon.tsx';
import { EyeCloseRegular, EyeRegular } from '@mingcute/react/core-regular';

type SakuraInputProps = {
	type?: 'text' | 'username' | 'email' | 'password';
	className?: string;
	onEnter?: (val: string) => void;
} & Omit<ComponentPropsWithoutRef<'input'>, 'type'>;

export const SakuraInput = forwardRef<HTMLInputElement, SakuraInputProps>(
	function SakuraInput({ type, className, onEnter, ...props }, ref) {
		const [reveal, setReveal] = useState(false);

		let newType = type;

		if (reveal && type == 'password') {
			newType = 'text';
		}

		return (
			<div className={[styles.container, className].join(' ')}>
				<input
					type={newType}
					autoComplete='off'
					autoCapitalize='off'
					className={`${styles.input}`}
					ref={ref as React.Ref<HTMLInputElement>}
					onKeyDown={(e) => {
						if (e.key == 'Enter') {
							if (onEnter) onEnter(e.currentTarget.value);
						}
					}}
					{...props}
				/>
				{type == 'password' && (
					<SakuraButton
						className={styles.reveal}
						onClick={() => setReveal(!reveal)}
					>
						{reveal ? (
							<>
								<Icon name={EyeRegular} />
								Reveal
							</>
						) : (
							<>
								<Icon name={EyeCloseRegular} />
								Reveal
							</>
						)}
					</SakuraButton>
				)}
			</div>
		);
	},
);
