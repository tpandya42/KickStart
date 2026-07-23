export default function Home() {
	return (
		<div
			className="flex min-h-screen flex-col items-center justify-center
		bg-zinc-50 font-sans dark:bg-black"
		>
			<main className="flex flex-col items-center gap-4 text-center">
				<h1
					className="text-4xl font-extrabold tracking-tight text-black
		dark:text-zinc-50"
				>
					KickStart
				</h1>
				<p className="text-lg text-zinc-600 dark:text-zinc-400">
					Project initialized successfully. Ready for feature development!
				</p>
			</main>
		</div>
	);
}
