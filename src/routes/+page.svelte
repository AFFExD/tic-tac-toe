<script lang="ts">
	import { getPlayers, recordResult } from './game.remote';

	const players = getPlayers();
</script>

<svelte:head>
	<title>Luffarschack</title>
</svelte:head>

<main>
	<h1>Luffarschack</h1>
	{#await players then standings}
		<form {...recordResult.enhance(async (form) => {
			await form.submit().updates(players);
		})}>
			<label>X:
				<select name="playerXId" required>
					{#each standings as player, i}
						<option value={player.id} selected={i === 0}>{player.name}</option>
					{/each}
				</select>
			</label>
			<label>Elo X:
				<input name="playerXElo" type="number" min="0" value={standings[0]?.elo ?? 1000} required />
			</label>
			<label>O:
				<select name="playerOId" required>
					{#each standings as player, i}
						<option value={player.id} selected={i === 1}>{player.name}</option>
					{/each}
				</select>
			</label>
			<label>Elo O:
				<input name="playerOElo" type="number" min="0" value={standings[1]?.elo ?? 1000} required />
			</label>

			<button name="result" value="X" type="submit">X vann</button>
			<button name="result" value="O" type="submit">O vann</button>
			<button name="result" value="DRAW" type="submit">Oavgjort</button>
		</form>

		<h2>Leaderboard</h2>
		<ol>
			{#each standings as player}
				<li>{player.name}: {player.elo} Elo</li>
			{/each}
		</ol>
	{/await}
</main>
