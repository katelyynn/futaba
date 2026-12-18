import { Select } from 'radix-ui';
import styles from './select.module.css';
import { Icon } from '@/components/icon/icon.tsx';
import { CheckRegular, DownRegular } from '@mingcute/react/core-regular';

interface SakuraSelectProps {
	value: string;
	values: Record<string, string>;
	onChange: (v: string) => void;
}

export function SakuraSelect({ value, values, onChange }: SakuraSelectProps) {
	return (
		<Select.Root value={value} onValueChange={onChange}>
			<Select.Trigger className={styles.button}>
				<Select.Value className={styles.value} />
				<Select.Icon className={styles.icon}>
					<Icon name={DownRegular} size={12} />
				</Select.Icon>
			</Select.Trigger>
			<Select.Portal>
				<Select.Content className={styles.menu}>
					<Select.Viewport>
						{Object.entries(values).map(([val, label]) => (
							<Select.Item
								key={val}
								value={val}
								className={styles.item}
							>
								<Select.ItemIndicator
									className={styles.itemIcon}
								>
									<Icon name={CheckRegular} size={10} />
								</Select.ItemIndicator>
								<Select.ItemText className={styles.itemValue}>
									{label}
								</Select.ItemText>
							</Select.Item>
						))}
					</Select.Viewport>
				</Select.Content>
			</Select.Portal>
		</Select.Root>
	);
}
