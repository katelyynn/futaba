import {
	SakuraSetting,
	SakuraSettingGroup,
} from '@/components/setting/setting.tsx';
import { useSettings } from '@/api/settings.ts';
import { PanelHead } from '@/components/head/head';
import { DropFilled } from '@mingcute/react/core-filled';
import { Progress50Regular } from '@mingcute/react/core-regular';
import { darwin } from '@/components/nav/top_nav';

export function Appearance() {
	const {
		theme,
		setTheme,
		solarium,
		setSolarium,
		colourFromNowPlaying,
		setColourFromNowPlaying,
		hue,
		setHue,
		sat,
		setSat,
		lit,
		setLit,
	} = useSettings();

	return (
		<>
			<section>
				<PanelHead icon={Progress50Regular}>Themes</PanelHead>
				<SakuraSettingGroup>
					<SakuraSetting
						name='Interface theme'
						value={theme}
						values={{
							light: 'Light',
							dark: 'Ash',
							darker: 'Dark',
							oled: 'Void',
						}}
						onChange={setTheme}
						type='select'
					/>
					{darwin && (
						<SakuraSetting
							name='Use liquid glass in place of blur'
							body='Only supported on macOS 26 and above'
							value={solarium}
							onChange={setSolarium}
						/>
					)}
				</SakuraSettingGroup>
			</section>
			<section>
				<PanelHead icon={DropFilled}>Colours</PanelHead>
				<SakuraSettingGroup>
					<SakuraSetting
						name='Accent colour'
						value={hue}
						onChange={setHue}
						max={360}
						showSliderTooltipAs='raw'
						round
					/>
					<SakuraSetting
						name='Vibrancy'
						value={sat}
						onChange={setSat}
						max={3}
						showSliderTooltipAs='raw'
					/>
					<SakuraSetting
						name='Lightness'
						value={lit}
						onChange={setLit}
						max={2}
						showSliderTooltipAs='raw'
					/>
					<SakuraSetting
						name='Change accent colour based on now playing'
						body='Picks a primary colour from your now playing album cover'
						value={colourFromNowPlaying}
						onChange={setColourFromNowPlaying}
					/>
				</SakuraSettingGroup>
			</section>
		</>
	);
}
