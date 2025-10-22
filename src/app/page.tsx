export default async function Home() {
	/* const res = await fetch("http://localhost:3000/api/hello");
	const data = await res.json(); */

	console.log("Env key:", process.env.NEXT_PUBLIC_GREETING);

	return (
		<main className="flex flex-col items-center justify-center min-h-screen text-center gap-6">
			<h1 className="text-3xl font-bold">🌐 Local → Internet Demo</h1>
			<p className="text-gray-600">
				Svar från API:{" "}
				<span className="font-mono text-orange">
					{"Svar vi skulle vilja hämta från API:et"}
				</span>
			</p>
			<p className="text-sm text-gray-500">
				Kör <code>npm run dev</code> och öppna <code>/api/hello</code> för att
				testa lokalt.
			</p>
		</main>
	);
}
