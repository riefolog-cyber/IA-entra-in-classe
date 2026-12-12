import { describe, expect, test } from "bun:test";

import fs from "node:fs";
import path from "node:path";

import {
  GEMINI_ANALYSIS_PROMPT,
  GEMINI_CORRECTION_PROMPT,
  GEMINI_JSON_SUFFIX,
  GEMINI_OTHER_MODELS,
  GEMINI_PRIVACY_NOTE,
  buildGeminiStepPrompt,
} from "../gemini-prompt";

describe("prompt per l'analisi esterna", () => {
  test("chiede di considerare tutte e dieci le tappe", () => {
    expect(GEMINI_ANALYSIS_PROMPT).toContain("10 tappe");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("tutte le 10 tappe");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("non interpretarle");
  });

  test("pretende citazioni letterali e vieta di inventarle", () => {
    expect(GEMINI_ANALYSIS_PROMPT).toContain("citazione letterale");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("Non inventare citazioni");
  });

  test("distingue le parole del docente dal materiale del corso", () => {
    expect(GEMINI_ANALYSIS_PROMPT).toContain("Considera MIE SOLO");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("«Una chiave di lettura»");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("«Risposta corretta»");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("La mia motivazione");
  });

  test("non confonde la scelta con la risposta corretta", () => {
    expect(GEMINI_ANALYSIS_PROMPT).toContain("«Risposta scelta» è la tua scelta");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("non va usata per dedurre la tua posizione");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("«Scelta personale» è tua");
  });

  test("usa le etichette che il PDF contiene davvero", () => {
    // Le etichette sono quelle stampate da export-pdf.ts: se cambiano lì, il
    // prompt deve cambiare qui, altrimenti il modello non trova le risposte.
    expect(GEMINI_ANALYSIS_PROMPT).toContain("Risposta scelta");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("Scelta personale");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("Tappa segnata come conclusa");
    expect(GEMINI_ANALYSIS_PROMPT).not.toContain("Riflessione 1");
  });

  test("mantiene le cautele: nessuna diagnosi, nessun voto", () => {
    expect(GEMINI_ANALYSIS_PROMPT).toContain("Non fare diagnosi");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("non dare punteggi");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("campo vuoto è un dato mancante");
  });

  test("chiede un profilo in due paragrafi e una nota finale", () => {
    expect(GEMINI_ANALYSIS_PROMPT).toContain("profilo in 3 parti");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("due paragrafi e una nota finale");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("rivolto a me");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("Nessun elenco");
  });

  test("la nota finale è originale e non è una conclusione", () => {
    expect(GEMINI_ANALYSIS_PROMPT).toContain("potrebbe nascere solo da questo quaderno");
    expect(GEMINI_ANALYSIS_PROMPT).toContain(
      "Se la stessa nota potrebbe essere scritta per un altro docente",
    );
    expect(GEMINI_ANALYSIS_PROMPT).toContain("Non riassumere il profilo");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("Non aggiungere citazioni");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("senza titolo");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("dettaglio scritto da te");
    expect(GEMINI_ANALYSIS_PROMPT).toContain(
      "Non usare un'opzione selezionata (verifica o scenario) come dettaglio",
    );
    expect(GEMINI_ANALYSIS_PROMPT).toContain("né costruire un contrasto tra quell'opzione");
  });

  test("limita e non ripete le citazioni", () => {
    expect(GEMINI_ANALYSIS_PROMPT).toContain("2-4 citazioni");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("distribuite tra i due paragrafi");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("Non ripetere la stessa citazione");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("Non citare materiale del corso");
  });

  test("fissa un budget di lunghezza stabile", () => {
    expect(GEMINI_ANALYSIS_PROMPT).toContain("260-320 parole, massimo 320");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("1° paragrafo (4-6 frasi)");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("2° paragrafo (3-5 frasi)");
    expect(GEMINI_ANALYSIS_PROMPT).toContain(
      "Nota finale (2-3 frasi, max 70 parole, senza titolo)",
    );
  });

  test("vieta previsioni e giudizi sul docente", () => {
    expect(GEMINI_ANALYSIS_PROMPT).toContain(
      "Non definirmi bravo, preparato, resistente o inadeguato",
    );
    expect(GEMINI_ANALYSIS_PROMPT).toContain(
      "Non formulare previsioni su come insegnerai in futuro",
    );
    expect(GEMINI_ANALYSIS_PROMPT).toContain("«[Nessuna risposta]» non è una risposta");
  });

  test("gestisce l'assenza di tensione senza inventarla", () => {
    expect(GEMINI_ANALYSIS_PROMPT).toContain("Se non emerge una tensione reale, non inventarla");
  });

  test("evita l'effetto checklist", () => {
    expect(GEMINI_ANALYSIS_PROMPT).toContain("Non seguire l'ordine di questo elenco");
  });

  test("sostituisce la blacklist con una regola positiva", () => {
    expect(GEMINI_ANALYSIS_PROMPT).toContain("ogni affermazione sul profilo deve poggiare");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("elemento osservabile");
  });

  test("non cita come parole del docente le opzioni scelte", () => {
    expect(GEMINI_ANALYSIS_PROMPT).toContain("L'opzione che ho scelto resta una frase del corso");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("non citarla come se l'avessi scritta io");
  });

  test("tratta la verifica come indizio debole", () => {
    expect(GEMINI_ANALYSIS_PROMPT).toContain("La verifica è una domanda a risposta multipla");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("indizio debole");
  });

  test("ammette una tensione solo tra testi del docente", () => {
    expect(GEMINI_ANALYSIS_PROMPT).toContain(
      "Una tensione va mostrata solo tra cose che ho scritto io",
    );
    expect(GEMINI_ANALYSIS_PROMPT).toContain("non tra una risposta della verifica e uno scenario");
  });

  test("vieta aperture e chiusure fisse", () => {
    expect(GEMINI_ANALYSIS_PROMPT).toContain("Non aprire con una formula fissa");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("Non chiudere con un avviso generico");
    // L'esempio della formula vietata non deve restare nel formato, o il modello lo copia.
    expect(GEMINI_ANALYSIS_PROMPT).not.toContain('"nel tuo percorso..."');
  });

  test("gestisce un estratto parziale senza inventare il resto", () => {
    expect(GEMINI_ANALYSIS_PROMPT).toContain("solo quelle compilate");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("estratto parziale");
    expect(GEMINI_ANALYSIS_PROMPT).toContain("lavora solo sulle tappe presenti");
  });

  test("la correzione resta ancorata alle dieci tappe", () => {
    expect(GEMINI_CORRECTION_PROMPT).toContain("tutte le 10 tappe");
    expect(GEMINI_CORRECTION_PROMPT).toContain("3 parti");
    expect(GEMINI_CORRECTION_PROMPT).toContain("260-320 parole");
    expect(GEMINI_CORRECTION_PROMPT).toContain("2-4 citazioni");
    expect(GEMINI_CORRECTION_PROMPT).toContain("Mantieni ciò che era corretto");
  });

  test("la variante JSON elenca i campi del quadro", () => {
    expect(GEMINI_JSON_SUFFIX).toContain("profile");
    expect(GEMINI_JSON_SUFFIX).toContain("evidence");
    expect(GEMINI_JSON_SUFFIX).toContain("specificSignals");
  });

  test("l'avviso privacy nomina il nome in copertina", () => {
    expect(GEMINI_PRIVACY_NOTE).toContain("nome in copertina");
  });
});

describe("contratto tra prompt e PDF", () => {
  test("ogni etichetta citata nel prompt esiste nel PDF", () => {
    // Se export-pdf.ts rinomina una sezione, il prompt non deve più citarla o
    // il modello cerca parole che nel PDF non ci sono.
    const pdfSource = fs.readFileSync(path.join(import.meta.dir, "..", "export-pdf.ts"), "utf8");
    const labels = [...GEMINI_ANALYSIS_PROMPT.matchAll(/«([^»]+)»/g)].map((match) => match[1]);

    expect(labels.length).toBeGreaterThan(3);
    for (const label of labels) {
      expect(pdfSource).toContain(label);
    }
  });

  test("indica come usare un altro modello", () => {
    expect(GEMINI_OTHER_MODELS).toContain("ChatGPT");
    expect(GEMINI_OTHER_MODELS).toContain("PDF");
  });

  test("il prompt di una tappa parla di quella tappa", () => {
    const prompt = buildGeminiStepPrompt(4, "Valutazione e feedback");
    expect(prompt).toContain("tappa 4");
    expect(prompt).toContain("Valutazione e feedback");
    expect(prompt).toContain("citazione letterale");
    expect(prompt).toContain("una sola tappa");
  });
});
