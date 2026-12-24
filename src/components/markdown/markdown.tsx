import styles from './markdown.module.css';

interface MarkdownProps {
	text: string;
}

export function Markdown({ text }: MarkdownProps) {
	return (
		<div
			className={styles.markdown}
			dangerouslySetInnerHTML={{ __html: text }}
		/>
	);
}
