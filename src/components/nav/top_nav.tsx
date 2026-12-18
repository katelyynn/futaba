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
import { SakuraMenu } from '@/components/menu/menu.tsx';
import { Futaba } from '@/components/logo/logo.tsx';
import { useNavigate } from 'react-router-dom';
import { useRef } from 'react';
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
	User4Regular,
} from '@mingcute/react/core-regular';
import { isTauri } from '@tauri-apps/api/core';
import { Icon } from '@/components/icon/icon.tsx';
import { useSettings } from '@/api/settings';
import { SidebarLeftCloseFilled } from '@mingcute/react/core-filled';

const desktop = isTauri();
const appWindow = desktop ? getCurrentWindow() : null;

const darwin = /Macintosh|Mac OS X/.test(navigator.userAgent);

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
					<>
						<div className={styles.arrows}>
							<SakuraTooltip
								content={
									collapsed
										? 'Expand sidebar'
										: 'Collapse sidebar'
								}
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
				) : (
					<div className={styles.arrows}>
						<SakuraTooltip content='Exit fullscreen'>
							<SakuraButton
								elem='button'
								identify={[
									styles.windowControl,
									styles.arrow,
									styles.normal,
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
			{!minimal && (
				<div className={styles.searchHolder}>
					<SakuraInput
						ref={search}
						className={styles.search}
						placeholder='Search'
						onEnter={(val: string) => {
							navigate(
								`/search?query=${encodeURIComponent(val)}`,
							);
						}}
					/>
					<SakuraButton
						elem='button'
						identify={styles.searchBtn}
						onClick={() => {
							if (!search.current) return;
							navigate(
								`/search?query=${encodeURIComponent(search.current.value)}`,
							);
							search.current.focus();
						}}
					>
						<Icon
							name={SearchRegular}
							size={14}
							className={styles.searchIcon}
						/>
					</SakuraButton>
				</div>
			)}
			<div className={[styles.controls, styles.controlHolder].join(' ')}>
				{!minimal && (
					<>
						<AuthStatus />
						<SakuraMenu
							content={
								<>
									<SakuraButton
										identifyOwn='menu'
										onClick={() => startScan(session!)}
									>
										<FolderSearchRegular size={16} />
										Start scan
									</SakuraButton>
									<SakuraButton
										elem='link'
										identifyOwn='menu'
										href='/settings'
									>
										<Settings3Regular size={16} />
										Settings
									</SakuraButton>
								</>
							}
						>
							<SakuraButton identify={`${styles.windowControl}`}>
								<More1Regular size={iconSize} />
							</SakuraButton>
						</SakuraMenu>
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

export function AuthStatus() {
	const { session } = useSession();

	if (!session) {
		return (
			<SakuraButton
				elem='link'
				href='/auth/login'
				identify={`${styles.windowControl}`}
			>
				<Icon name={KeyingRegular} size={16} />
			</SakuraButton>
		);
	}

	return (
		<SakuraMenu
			content={
				<SakuraButton
					elem='link'
					identifyOwn='menu'
					href='/auth/logout'
				>
					<Icon name={ExitRegular} size={16} />
					Logout
				</SakuraButton>
			}
		>
			<SakuraButton elem='button' identify={`${styles.windowControl}`}>
				<Icon name={User4Regular} size={16} />
			</SakuraButton>
		</SakuraMenu>
	);
}
