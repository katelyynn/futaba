import styles from './top_nav.module.css';
import { SakuraButton } from '@/components/button/button.tsx';
import {
	IconChevronLeft,
	IconChevronRight,
	IconFolderSearch,
	IconLogout,
	IconMinus,
	IconSearch,
	IconSettingsFilled,
	IconSquare,
	IconUser,
	IconUserQuestion,
	IconX,
} from '@tabler/icons-react';
import { SakuraTooltip } from '@/components/tooltip/tooltip.tsx';
import { useSession } from '@/session.tsx';
import { startScan } from '@/api/scan.ts';
import { SakuraInput } from '@/components/input/input.tsx';
import { SakuraMenu, SakuraMenuDivider } from '@/components/menu/menu.tsx';
import { Futaba } from '@/components/logo/logo.tsx';
import { useNavigate } from 'react-router-dom';
import { useEffect, useMemo, useRef } from 'react';
import { getCurrentWindow } from '@tauri-apps/api/window';
import {
	ArrowLeftRegular,
	ArrowRightRegular,
	CloseRegular,
	ExitRegular,
	FolderSearch2Regular,
	FolderSearchRegular,
	FullscreenExitRegular,
	KeyingRegular,
	LeftRegular,
	MinimizeRegular,
	More1Regular,
	RightRegular,
	SearchRegular,
	Settings3Regular,
	SidebarLeftOpenRegular,
	SquareRegular,
	User1Regular,
	User2Regular,
	User4Regular,
} from '@mingcute/react/core-regular';
import { isTauri } from '@tauri-apps/api/core';
import { Icon } from '@/components/icon/icon.tsx';
import { useSettings } from '@/api/settings';
import {
	SidebarLeftCloseFilled,
	User2Filled,
	User3Filled,
} from '@mingcute/react/core-filled';
import { useAvatar } from '@/hook/user';
import { c } from '@/tools/class';

export const desktop = isTauri();
export const appWindow = desktop ? getCurrentWindow() : null;

export const darwin = /Macintosh|Mac OS X/.test(navigator.userAgent);

interface TopNavProps {
	minimal?: boolean;
}

export function TopNav({ minimal }: TopNavProps) {
	const { session } = useSession();
	const navigate = useNavigate();
	const iconSize = 16;

	const search = useRef<HTMLInputElement>(null);
	const setFullscreen = useSettings((s) => s.setFullscreen);

	const collapsed = useSettings((s) => s.collapseNav);
	const setCollapsed = useSettings((s) => s.setCollapseNav);

	return (
		<nav
			className={[styles.nav, minimal && styles.minimal].join(' ')}
			data-tauri-drag-region
		>
			<div className={styles.main}>
				{darwin && desktop && <div className={styles.larp} />}
				{!minimal ? (
					<Navigation />
				) : (
					<div className={styles.arrows}>
						<SakuraTooltip content='Exit fullscreen'>
							<SakuraButton
								elem='button'
								identify={[
									styles.windowControl,
									styles.arrow,
									styles.normal,
									styles.exitFullscreen,
								].join(' ')}
								onClick={() => {
									setFullscreen(false);
								}}
							>
								<Icon name={FullscreenExitRegular} size={16} />
							</SakuraButton>
						</SakuraTooltip>
					</div>
				)}
			</div>
			<div className={[styles.controls, styles.controlHolder].join(' ')}>
				{!minimal && (
					<>
						<div className={styles.arrows}>
							<AuthStatus />
						</div>
					</>
				)}
				{!darwin && desktop && (
					<div
						className={[
							styles.controls,
							styles.windowControls,
						].join(' ')}
					>
						<SakuraButton
							elem='button'
							onClick={() => appWindow?.minimize()}
							identify={`${styles.windowControl} ${styles.minimise} ${styles.control}`}
						>
							<MinimizeRegular size={14} />
						</SakuraButton>
						<SakuraButton
							elem='button'
							onClick={() => appWindow?.toggleMaximize()}
							identify={`${styles.windowControl} ${styles.maximise} ${styles.control}`}
						>
							<SquareRegular size={12} />
						</SakuraButton>
						<SakuraButton
							elem='button'
							onClick={() => appWindow?.close()}
							identify={[
								styles.windowControl,
								styles.close,
								styles.control,
								'colourful',
							].join(' ')}
						>
							<CloseRegular size={14} />
						</SakuraButton>
					</div>
				)}
			</div>
		</nav>
	);
}

export function Navigation() {
	const iconSize = 16;

	const collapsed = useSettings((s) => s.collapseNav);
	const setCollapsed = useSettings((s) => s.setCollapseNav);

	return (
		<>
			<div className={styles.arrows}>
				<SakuraTooltip
					content={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
				>
					<SakuraButton
						elem='button'
						identify={`${styles.windowControl} ${styles.arrow} ${styles.normal}`}
						onClick={() => setCollapsed(!collapsed)}
					>
						{collapsed ? (
							<Icon
								name={SidebarLeftOpenRegular}
								size={iconSize}
							/>
						) : (
							<Icon
								name={SidebarLeftCloseFilled}
								size={iconSize}
							/>
						)}
					</SakuraButton>
				</SakuraTooltip>
			</div>
			<div className={styles.arrows}>
				<SakuraTooltip content='Back'>
					<SakuraButton
						elem='button'
						identify={`${styles.windowControl} ${styles.left} ${styles.arrow}`}
						onClick={() => window.history.back()}
					>
						<Icon name={LeftRegular} size={iconSize} />
					</SakuraButton>
				</SakuraTooltip>
				<div className={styles.arrowDivider} />
				<SakuraTooltip content='Forward'>
					<SakuraButton
						elem='button'
						identify={`${styles.windowControl} ${styles.right} ${styles.arrow}`}
						onClick={() => window.history.forward()}
					>
						<Icon name={RightRegular} size={iconSize} />
					</SakuraButton>
				</SakuraTooltip>
			</div>
			<Futaba />
		</>
	);
}

export function AuthStatus() {
	const { session } = useSession();

	const contents = (
		<>
			<SakuraButton
				identifyOwn='menu'
				onClick={() => startScan(session!)}
			>
				<FolderSearchRegular size={16} />
				Start scan
			</SakuraButton>
			<SakuraButton elem='link' identifyOwn='menu' href='/settings'>
				<Settings3Regular size={16} />
				Settings
			</SakuraButton>
		</>
	);

	if (!session) {
		return (
			<SakuraButton elem='link' identifyOwn='menu' href='/auth/login'>
				<Icon name={KeyingRegular} size={16} />
			</SakuraButton>
		);
	}

	const { data, isLoading, error } = useAvatar(session, session.username);
	console.error(data);

	const url = useMemo(() => {
		if (!data) return undefined;

		if (data.size == 13071) return '';

		return URL.createObjectURL(data);
	}, [data]);

	useEffect(() => {
		return () => {
			if (url) URL.revokeObjectURL(url);
		};
	}, [url]);

	if (isLoading || error) return <p>...</p>;

	return (
		<SakuraMenu
			content={
				<>
					<SakuraButton
						elem='link'
						identifyOwn='menu'
						href='/auth/logout'
					>
						<Icon name={ExitRegular} size={16} />
						Logout
					</SakuraButton>
					<SakuraMenuDivider />
					{contents}
				</>
			}
		>
			<SakuraButton
				className={c([
					styles.openAvatar,
					styles.windowControl,
					styles.arrow,
					styles.normal,
				])}
			>
				{url ? (
					<img className={styles.avatar} src={url} />
				) : (
					<span className={c([styles.avatar, styles.missingAvatar])}>
						<Icon name={User3Filled} />
					</span>
				)}
			</SakuraButton>
		</SakuraMenu>
	);
}
