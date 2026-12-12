/**
 * Prompt per leggere il percorso con un modello esterno (Gemini, ChatGPT,
 * Claude.), caricando il PDF del quaderno: il sito non chiama alcun modello.
 *
 * Perché vive qui e non nel testo della vista: lo stesso testo serve al
 * pulsante "copia", alla documentazione e ai test che controllano che le
 * istruzioni non perdano pezzi (le dieci tappe, le citazioni, le cautele).
 */

export const GEMINI_ANALYSIS_PROMPT = [
  "Sei un formatore esperto che accompagna docenti nella riflessione professionale sull'uso dell'IA a scuola. Ti ho allegato il mio quaderno di aggiornamento in PDF (il percorso ha 10 tappe; il PDF può contenerle tutte o solo quelle compilate). Leggilo e restituiscimi un profilo professionale discorsivo, leggibile, basato solo su ciò che ho scritto.",
  "",
  "CHE COSA CONTANO COME MIE PAROLE",
  "Nel PDF ci sono testi scritti dal sito e testi scritti da me. Considera MIE SOLO:",
  "- le risposte che compaiono sotto le domande di riflessione di ogni tappa;",
  "- la riga «Risposta scelta» della verifica;",
  "- la riga «Scelta personale» dello scenario;",
  "- la sezione «La mia motivazione»;",
  "- l'indicazione «Tappa segnata come conclusa», che dice solo che l'ho conclusa e non è prova di qualità o impegno.",
  "Tutto il resto è materiale del corso e non va attribuito a me: introduzione della tappa, «Una chiave di lettura», «In sintesi», la domanda della verifica, le opzioni, la «Risposta corretta», la spiegazione che la segue, lo scenario proposto e le sue prospettive.",
  "Attenzione: «Risposta scelta» è la tua scelta; «Risposta corretta» è materiale del corso e non va usata per dedurre la tua posizione. Allo stesso modo, «Scelta personale» è tua; le prospettive dello scenario sono materiale del corso. L'opzione che ho scelto resta una frase del corso: puoi dire che l'ho scelta, ma non citarla come se l'avessi scritta io.",
  "",
  "REGOLE",
  "- Basati solo sul PDF allegato; non usare conoscenze esterne su di me né informazioni non presenti nel documento.",
  "- Considera tutte le 10 tappe: leggi anche quelle non compilate, ma non interpretarle. Un campo vuoto è un dato mancante, non un segnale psicologico. «[Nessuna risposta]» non è una risposta: ignorala.",
  "- Le affermazioni più importanti devono poggiare su una citazione letterale breve (max 12 parole), copiata dal testo (puoi accorciarla con [...], senza cambiare senso), con il numero della tappa.",
  "- Scegli le 2-4 affermazioni più importanti e cita quelle: in tutto usa 2-4 citazioni brevi, distribuite tra i due paragrafi. Non ripetere la stessa citazione. Non citare materiale del corso.",
  "- Non inventare citazioni: se non trovi una frase che sostiene un'affermazione, togli l'affermazione.",
  "- La verifica è una domanda a risposta multipla: la scelta, da sola, dice poco di come lavoro. Usala come indizio debole, non per fondare un criterio e non per costruire una tensione, a meno che «La mia motivazione» non la spieghi.",
  "- Se il PDF è illeggibile o manca una parte, dichiaralo esplicitamente e limita il quadro a ciò che è leggibile. Se è un estratto parziale (per esempio esportato prima di finire), dillo e lavora solo sulle tappe presenti.",
  "- Non fare diagnosi, non dare punteggi, non usare etichette sulla persona, non giudicare.",
  "- Non definirmi bravo, preparato, resistente o inadeguato.",
  "- Non formulare previsioni su come insegnerai in futuro.",
  "- Descrivi criteri e scelte professionali osservabili, non tratti di personalità o profili psicologici.",
  "- Evita formule generiche da consulenza: ogni affermazione sul profilo deve poggiare su un elemento osservabile (una scelta, un criterio, un esempio, un contrasto o una citazione). Se una frase resta generica, eliminala.",
  "- Dai priorità a ciò che è specifico in questo quaderno: una scelta, una tensione, un esempio, un criterio ricorrente. Se le risposte sono brevi o comuni, resta sobrio e non amplificare.",
  "- Una tensione va mostrata solo tra cose che ho scritto io (risposte di riflessione o motivazione), non tra una risposta della verifica e uno scenario.",
  "- Non fare confronti con altri docenti e non aggiungere consigli non richiesti.",
  "- Scrivi in italiano, in modo chiaro e asciutto.",
  "",
  "FORMATO DELLA RISPOSTA",
  'Scrivi un profilo in 3 parti, rivolto a me ("tu"): due paragrafi e una nota finale. Totale: 260-320 parole, massimo 320.',
  "- 1° paragrafo (4-6 frasi): come imposti il rapporto con l'IA nel tuo lavoro (progettazione, verifica, valutazione, regole), con poche citazioni brevi. Nomina solo gli ambiti documentati: non elencare quelli assenti.",
  "- 2° paragrafo (3-5 frasi): ciò che emerge in modo più specifico dal tuo percorso (un criterio ricorrente, una tensione reale, un'attenzione concreta), con poche citazioni brevi. Se non emerge una tensione reale, non inventarla: dillo con sobrietà.",
  "- Nota finale (2-3 frasi, max 70 parole, senza titolo): un'osservazione che potrebbe nascere solo da questo quaderno. Parti da un dettaglio scritto da te e non ancora usato (una parola che hai scelto, una frase di una risposta di riflessione o della motivazione, un contrasto tra due tue risposte) e mostra che cosa rivela. Non usare un'opzione selezionata (verifica o scenario) come dettaglio né costruire un contrasto tra quell'opzione e ciò che hai scritto: l'opzione resta una frase del corso. Non riassumere il profilo, non dare consigli, non chiudere con una morale. Non aggiungere citazioni: descrivi il dettaglio con parole tue. Se non trovi un dettaglio scritto da te, chiudi indicando con sobrietà il limite del quaderno.",
  "La nota finale non è una conclusione: è il dettaglio che resta. Se la stessa nota potrebbe essere scritta per un altro docente, non va bene: cambiala.",
  "Non seguire l'ordine di questo elenco: organizza il profilo intorno a ciò che è più evidente nel quaderno.",
  'Non aprire con una formula fissa (per esempio "Nel tuo percorso..."): parti da un elemento concreto e diverso da quaderno a quaderno. Non chiudere con un avviso generico: la nota finale deve nascere da un dettaglio preciso del quaderno.',
  "Nessun elenco, nessun titolo di sezione, nessun punteggio, nessuna conclusione generica o morale finale.",
].join("\n");

/** Precisazione da inviare dopo una lettura che non rappresenta il docente. */
export const GEMINI_CORRECTION_PROMPT =
  "Questa lettura non mi rappresenta in un punto: [spiega, per esempio «nella tappa 3 ho scelto quella risposta perché...»]. Rifai il profilo tenendo conto di questa precisazione, basandoti solo sul PDF e sulle mie parole (considera tutte le 10 tappe, senza interpretare quelle vuote). Mantieni ciò che era corretto: 3 parti (due paragrafi e una nota finale), 260-320 parole in tutto, sempre rivolto a me, con 2-4 citazioni brevi.";

/** Variante per chi vuole il risultato in JSON, da riusare altrove. */
export const GEMINI_JSON_SUFFIX =
  "Restituisci tutto in un unico oggetto JSON valido, senza testo fuori dal JSON, con i campi: profile (testo discorsivo in 3 parti — due paragrafi e una nota finale — per 260-320 parole, rivolto al docente), evidence[{step,quote}], specificSignals[], tensions[].";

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
    "Attenzione: «Risposta scelta» è la tua scelta; «Risposta corretta» è materiale del corso. «Scelta personale» è tua; le prospettive dello scenario sono materiale del corso. L'opzione scelta resta una frase del corso: puoi dire che l'hai scelta, ma non citarla come se l'avessi scritta tu.",
    "",
    "REGOLE",
    "- Basati solo sul PDF allegato; non usare conoscenze esterne su di me né informazioni non presenti nel documento.",
    "- La verifica è a risposta multipla: la scelta, da sola, dice poco di come lavoro. Usala come indizio debole, non per fondare un criterio e non per costruire una tensione.",
    "- Leggi solo questa tappa (una sola tappa): non inventare collegamenti con le altre che non puoi vedere.",
    "- Ogni affermazione deve poggiare su una citazione letterale breve (max 12 parole), copiata dal testo (puoi accorciarla con [...], senza cambiare senso). Usa 1-3 citazioni in tutto e non ripeterle.",
    "- Non inventare citazioni: se non trovi la frase, togli l'affermazione.",
    "- Se il PDF è illeggibile o manca una parte, dichiaralo esplicitamente e limita il quadro a ciò che è leggibile.",
    "- Non fare diagnosi, non dare punteggi, non etichettare la persona, non giudicare.",
    "- Non definirmi bravo, preparato, resistente o inadeguato, e non formulare previsioni su come insegnerai in futuro.",
    "- Evita formule generiche; se le risposte sono brevi o comuni, resta sobrio e non amplificare.",
    "- Un campo vuoto è un dato mancante, non un segnale psicologico. «[Nessuna risposta]» non è una risposta: ignorala.",
    "- Scrivi in italiano, in modo chiaro e asciutto.",
    "",
    "FORMATO DELLA RISPOSTA",
    "Scrivi 1-2 paragrafi brevi (80-150 parole), rivolti a me, come profilo discorsivo di questa sola tappa (nessun elenco, nessun punteggio). Fai emergere il criterio o la scelta più specifica, con poche citazioni brevi. Se il materiale è scarso, dillo con sobrietà.",
  ].join("\n");
}
