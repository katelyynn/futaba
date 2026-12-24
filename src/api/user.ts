import { createAuth, request, type session } from './client';

export async function getAvatar(session: session, username: string) {
	const auth = createAuth(session);

	const url = new URL(`/rest/getAvatar.view`, auth.baseURL);

	/* @ts-expect-error guhh */
	url.search = new URLSearchParams({
		...auth.params,
		...{ username },
	});

	const res = await fetch(url);

	return res.blob();
}
