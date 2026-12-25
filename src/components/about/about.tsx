import { SakuraDialog } from '../dialog/dialog';
import { Markdown } from '../markdown/markdown';
import styles from './about.module.css';

interface AboutProps {
	text: string;
	name: string;
}

export function AboutPanel({ text, name }: AboutProps) {
	return (
		<SakuraDialog
			title={`About ${name}`}
			content={
				<div className={styles.full}>
					<Markdown text={text} />
				</div>
			}
		>
			<div className={styles.about}>
				<Markdown text={text} />
			</div>
		</SakuraDialog>
	);
}
