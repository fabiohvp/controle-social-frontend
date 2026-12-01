export function normalize(
  text: string,
  options = {
    toLowerCase: true,
    replaceSpaceWithHyphen: true,
  }
) {
  if (!text) {
    return "";
  }

  if (options.toLowerCase !== false) {
    text = text.toLowerCase();
  }

  text = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  if (options.replaceSpaceWithHyphen !== false) {
    text = text.replaceAll(" ", "-");
  }

  return text;
}

const PARTICULAS = new Set(["da", "das", "de", "do", "dos", "e"]);

/** "LORENZO SILVA DE PAZOLINI" -> "Lorenzo Silva de Pazolini" */
export function formatNomeProprio(text: string) {
  return text
    .toLocaleLowerCase("pt-BR")
    .split(/\s+/)
    .filter(Boolean)
    .map((parte, i) =>
      i > 0 && PARTICULAS.has(parte)
        ? parte
        : parte.charAt(0).toLocaleUpperCase("pt-BR") + parte.slice(1)
    )
    .join(" ");
}
