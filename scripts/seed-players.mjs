import { db } from '../src/prisma/db.ts';

const names = ['Arthur', 'Göran', 'Brinda', 'Britta'];

try {
	await db.transaction(async (tx) => {
		for (const name of names) {
			await tx.orm.public.Player.upsert({
				create: { name, elo: 1000 },
				update: {},
				conflictOn: { name }
			});
		}
	});

	console.log('Spelarna är klara.');
} finally {
	await db.close();
}
