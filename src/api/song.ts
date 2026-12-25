import { requestV2, type session } from './client';

export async function getInspect(session: session, id: string) {
	const res = await requestV2(session, 'api/inspect', {
		id,
	});

	return res.data;
}
