import { forwardRef } from 'react';
import styles from './image.module.css';
import { SakuraDialog } from '@/components/dialog/dialog.tsx';

interface SakuraImageProps {
	url?: string;
	type?: 'artist' | 'album' | 'track' | 'user' | 'other' | 'playlist';
	identify?: string;
	reflect?: boolean;
	expand?: boolean;
	explicit?: boolean;
	small?: boolean;
}

export const SakuraImage = forwardRef<HTMLDivElement, SakuraImageProps>(
	(
		{
			url,
			type = 'other',
			identify,
			reflect,
			expand = false,
			explicit,
			small,
		},
		ref,
	) => {
		const elem = (
			<div ref={ref} className={[styles.image, identify].join(' ')}>
				<img
					src={`${url}&size=500`}
					alt='something'
					loading='lazy'
					crossOrigin='anonymous'
				/>
				{explicit && (
					<span
						className={[
							styles.explicit,
							small && styles.explicitSmall,
						].join(' ')}
					>
						E
					</span>
				)}
				{reflect && (
					<div className={styles.reflect}>
						<img
							className={styles.reflection}
							src={`${url}&size=500`}
							alt='something'
							loading='lazy'
							crossOrigin='anonymous'
						/>
					</div>
				)}
			</div>
		);

		if (expand) {
			return (
				<SakuraDialog
					title={'avatar'}
					content={<img src={url} alt='something' />}
				>
					{elem}
				</SakuraDialog>
			);
		}

		return elem;
	},
);

SakuraImage.displayName = 'SakuraImage';
