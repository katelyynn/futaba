#[cfg(target_os = "macos")]
use objc2::{msg_send, sel};
#[cfg(target_os = "macos")]
use objc2::runtime::Bool;
#[cfg(target_os = "macos")]
use objc2_web_kit::WKWebView;
#[cfg(target_os = "macos")]
use tauri::Manager;
#[cfg(target_os = "macos")]
use objc2::runtime::NSObjectProtocol;

// larp for liquid glass
// https://github.com/tauri-apps/tauri/issues/8989
#[cfg(target_os = "macos")]
fn configure_liquid_glass(window: &tauri::WebviewWindow) {
	window
		.with_webview(|webview| unsafe {
		    let webview: &WKWebView = &*webview.inner().cast();

		    let selector = sel!(_setUseSystemAppearance:);

		    if webview.respondsToSelector(selector) {
			    let _: () = msg_send![
			        webview,
			        _setUseSystemAppearance: Bool::YES
			    ];

			    log::info!("enabled private webkit system appearance");
		    } else {
			    log::warn!("webkit system appearance selector unavailable");
		    }
		})
		.expect("failed to configure liquid glass");
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
	tauri::Builder::default()
		.setup(|app| {
		    if cfg!(debug_assertions) {
			    app.handle().plugin(
			        tauri_plugin_log::Builder::default()
				        .level(log::LevelFilter::Info)
				        .build(),
			    )?;
		    }

		    #[cfg(target_os = "macos")]
		    {
				if let Some(window) = app.get_webview_window("main") {
					configure_liquid_glass(&window);
				}
		    }

		    Ok(())
		})
		.run(tauri::generate_context!())
		.expect("error while building tauri application");
}
