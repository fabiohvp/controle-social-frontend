/** Carrega JSON estático de `public/` no browser. URL relativa: `process.env.VERCEL_*` não existe no bundle cliente. */
export async function loadJsonFile<T>(filePath: string) {
	const res = await fetch(`/${filePath.replace(/^\/+/, "")}`);
	if (!res.ok) {
		throw new Error(`Falha ao carregar ${filePath}: ${res.status}`);
	}
	return (await res.json()) as T;
}
