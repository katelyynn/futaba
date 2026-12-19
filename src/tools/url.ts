export function sanitise(text: string, method = ' ', lastfm = false) {
	if (lastfm) {
		return encodeURIComponent(text)
			.replaceAll('%2B', '%252B')
			.replaceAll('%20', method);
	}

	return encodeURIComponent(text).replaceAll('%20', method);
}
