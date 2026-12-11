import { form, query } from '$app/server';
import * as v from 'valibot';
import { db } from '#lib';

const numberField = v.pipe(v.string(), v.transform(Number), v.integer(), v.minValue(0));

export const getPlayers = query(async () =>
	db.orm.public.Player.select('id', 'name', 'elo').orderBy((player) => player.elo.desc()).all()
);

export const recordResult = form(
	v.pipe(
	v.object({
		playerXId: numberField,
		playerOId: numberField,
		playerXElo: numberField,
		playerOElo: numberField,
		result: v.picklist(['X', 'O', 'DRAW'])
	}),
	v.check(({ playerXId, playerOId }) => playerXId !== playerOId, 'Välj två olika spelare.')
	),
	async ({ playerXId, playerOId, playerXElo, playerOElo, result }) => {
		await db.orm.public.Player.where({ id: playerXId }).update({ elo: playerXElo });
		await db.orm.public.Player.where({ id: playerOId }).update({ elo: playerOElo });
		await db.orm.public.Game.create({ playerXId, playerOId, result });
	}
);
