/**
 * Prompt per leggere il percorso con un modello esterno (Gemini, ChatGPT,
 * Claude.), caricando il PDF del quaderno: il sito non chiama alcun modello.
 *
 * Perché vive qui e non nel testo della vista: lo stesso testo serve al
 * pulsante "copia", alla documentazione e ai test che controllano che le
 * istruzioni non perdano pezzi (le dieci tappe, le citazioni, le cautele).
 */

export const GEMINI_ANALYSIS_PROMPT = [
  "Sei un formatore esperto che accompagna docenti nella riflessione professionale sull'uso dell'IA a scuola. Ti ho allegato il mio quaderno di aggiornamento in PDF (il percorso ha 10 tappe). Leggilo e restituiscimi un profilo professionale discorsivo, leggibile, basato solo su ciò che ho scritto.",
  "",
  "CHE COSA CONTANO COME MIE PAROLE",
  "Nel PDF ci sono testi scritti dal sito e testi scritti da me. Considera MIE SOLO:",
  "- le risposte che compaiono sotto le domande di riflessione di ogni tappa;",
  "- la riga «Risposta scelta» della verifica;",
  "- la riga «Scelta personale» dello scenario;",
  "- la sezione «La mia motivazione»;",
  "- l'indicazione «Tappa segnata come conclusa», che dice solo che l'ho conclusa.",
  "Tutto il resto è materiale del corso e non va attribuito a me: introduzione della tappa, «Una chiave di lettura», «In sintesi», la domanda della verifica, le opzioni, la «Risposta corretta», la spiegazione che la segue, lo scenario proposto e le sue prospettive.",
  "",
  "REGOLE",
  "- Basati solo sul PDF allegato; non usare conoscenze esterne su di me né informazioni non presenti nel documento.",
  "- Considera tutte le 10 tappe: leggi anche quelle non compilate, ma non interpretarle. Un campo vuoto è un dato mancante, non un segnale psicologico.",
  "- Ogni affermazione importante deve poggiare su una citazione letterale breve (max 12 parole), copiata dal testo (puoi accorciarla con [...], senza cambiare senso), con il numero della tappa.",
  "- Non inventare citazioni: se non trovi una frase che sostiene un'affermazione, togli l'affermazione.",
  "- Se il PDF è illeggibile o manca una parte, dichiaralo esplicitamente e limita il quadro a ciò che è leggibile.",
  "- Non fare diagnosi, non dare punteggi, non usare etichette sulla persona, non giudicare.",
  "- Descrivi criteri e scelte professionali osservabili, non tratti di personalità o profili psicologici.",
  "- Evita formule generiche da consulenza (\"docente innovativo\", \"aperto ma prudente\", \"consapevole\") se non sono sostenute da una scelta o frase concreta.",
  "- Dai priorità a ciò che è specifico in questo quaderno: una scelta, una tensione, un esempio, un criterio ricorrente. Se le risposte sono brevi o comuni, resta sobrio e non amplificare.",
  "- Non fare confronti con altri docenti e non aggiungere consigli non richiesti.",
  "- Scrivi in italiano, in modo chiaro e asciutto.",
  "",
  "FORMATO DELLA RISPOSTA",
  "Scrivi un profilo puro, in 2 paragrafi brevi, rivolto a me (\"tu\", \"nel tuo percorso...\").",
  "- 1° paragrafo (4-6 frasi): come imposti il rapporto con l'IA nel tuo lavoro (progettazione, verifica, valutazione, regole), con poche citazioni brevi.",
  "- 2° paragrafo (3-5 frasi): ciò che emerge in modo più specifico dal tuo percorso (un criterio ricorrente, una tensione tra intenzione e scelta, un'attenzione concreta), sempre con poche citazioni brevi. Se le risposte sono troppo scarse per distinguere un elemento specifico, dillo con sobrietà senza riempire.",
  "Nessun elenco, nessun titolo di sezione, nessun punteggio, nessuna conclusione generica.",
].join("\n");

/** Precisazione da inviare dopo una lettura che non rappresenta il docente. */
export const GEMINI_CORRECTION_PROMPT =
  "Questa lettura non mi rappresenta in un punto: [spiega, per esempio «nella tappa 3 ho scelto quella risposta perché...»]. Rifai il profilo tenendo conto di questa precisazione, basandoti solo sul PDF e sulle mie parole (considera tutte le 10 tappe, senza interpretare quelle vuote). Mantieni 2 paragrafi brevi, rivolti a me, con poche citazioni brevi.";

/** Variante per chi vuole il risultato in JSON, da riusare altrove. */
export const GEMINI_JSON_SUFFIX =
  "Restituisci tutto in un unico oggetto JSON valido, senza testo fuori dal JSON, con i campi: profile (testo discorsivo in 2 paragrafi, rivolto al docente), evidence[{step,quote}], specificSignals[], tensions[].";

/** Avviso da mostrare accanto al pulsante: caricare il PDF è un invio a terzi. */
export const GEMINI_PRIVACY_NOTE =
  "Caricando il PDF su un servizio esterno invii tutto il quaderno, compreso il tuo nome in copertina. Togli prima eventuali nomi di studenti, colleghi o famiglie.";

/** Link diretto: nessun tracciamento, si apre in una nuova scheda. */
export const GEMINI_URL = "https://gemini.google.com/app";

/** Istruzioni brevi per chi usa un modello diverso da Gemini. */
export const GEMINI_OTHER_MODELS =
  "Il prompt funziona allo stesso modo con ChatGPT, Claude o un altro assistente: allega il PDF del quaderno, poi incolla il testo. Se il servizio non accetta PDF, esporta il quaderno anche in JSON e allega quello.";

/**
 * Prompt per una sola tappa.
 *
 * Chi porta un caso in dipartimento non deve allegare venti pagine: il PDF di
 * una tappa si esporta dalla pagina della tappa ("Esporta la tappa in PDF") e
 * qui il modello riceve istruzioni proporzionate a quel materiale.
 */
export function buildGeminiStepPrompt(stepNumber: number, title: string): string {
  return [
    `Sei un formatore esperto che accompagna docenti nella riflessione professionale sull'uso dell'IA a scuola. Ti ho allegato il PDF della **tappa ${stepNumber}** («${title}») del mio quaderno di aggiornamento.`,
    "",
    "CHE COSA CONTANO COME MIE PAROLE",
    "Considera MIE SOLO le risposte che compaiono sotto le domande di riflessione, la riga «Risposta scelta», la riga «Scelta personale» e la sezione «La mia motivazione». Tutto il resto è materiale del corso (introduzione, «Una chiave di lettura», «In sintesi», domanda della verifica, opzioni, «Risposta corretta», spiegazione, scenario proposto e prospettive) e non va attribuito a me.",
    "",
    "REGOLE",
    "- Basati solo sul PDF allegato; non usare conoscenze esterne su di me né informazioni non presenti nel documento.",
    "- Leggi solo questa tappa (una sola tappa): non inventare collegamenti con le altre che non puoi vedere.",
    "- Ogni affermazione deve poggiare su una citazione letterale breve (max 12 parole), copiata dal testo (puoi accorciarla con [...], senza cambiare senso).",
    "- Non inventare citazioni: se non trovi la frase, togli l'affermazione.",
    "- Se il PDF è illeggibile o manca una parte, dichiaralo esplicitamente e limita il quadro a ciò che è leggibile.",
    "- Non fare diagnosi, non dare punteggi, non etichettare la persona, non giudicare.",
    "- Evita formule generiche; se le risposte sono brevi o comuni, resta sobrio e non amplificare.",
    "- Un campo vuoto è un dato mancante, non un segnale psicologico.",
    "- Scrivi in italiano, in modo chiaro e asciutto.",
    "",
    "FORMATO DELLA RISPOSTA",
    "Scrivi 1-2 paragrafi brevi, rivolti a me, come profilo discorsivo di questa sola tappa (nessun elenco, nessun punteggio). Fai emergere il criterio o la scelta più specifica, con poche citazioni brevi. Se il materiale è scarso, dillo con sobrietà.",
  ].join("\n");
}
