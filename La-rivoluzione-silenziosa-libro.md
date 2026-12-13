---
title-meta: "La rivoluzione silenziosa. Il libro del progetto"
author-meta: "La rivoluzione silenziosa"
lang: it
documentclass: article
papersize: a4
fontsize: 11pt
geometry: "top=2.0cm,bottom=2.3cm,left=2.15cm,right=2.15cm,footskip=0.9cm"
colorlinks: true
header-includes: |
  \input{build/preambolo.tex}
---

<!-- Sorgente del libro «La rivoluzione silenziosa». Edizione di dicembre 2026.
Per ricostruire il PDF A4 servono i file di La-rivoluzione-silenziosa-libro-sorgenti.zip
(cartelle build, fig, fonts): estrarre l'archivio, copiare questo file nella cartella estratta e, da lì:
pandoc La-rivoluzione-silenziosa-libro.md --pdf-engine=xelatex --lua-filter=build/riquadri.lua -o La-rivoluzione-silenziosa-libro.pdf -->

```{=latex}
\begin{titlepage}
\pagecolor{carta}
\begin{tikzpicture}[remember picture, overlay]
  \fill[terrascura] (current page.north west) rectangle ([yshift=-6.3cm]current page.north east);
  \node[anchor=north, text=oro] at ([yshift=-1.5cm]current page.north) {\anton\fontsize{15}{17}\selectfont IL LIBRO DEL PROGETTO};
  \node[anchor=north, text=carta] at ([yshift=-2.35cm]current page.north) {\anton\fontsize{50}{56}\selectfont LA RIVOLUZIONE SILENZIOSA};
  \node[anchor=north, text=carta, align=center] at ([yshift=-4.55cm]current page.north) {\lexlight\fontsize{14.5}{18}\selectfont Come cambiare il mondo un gesto alla volta, tutti insieme, dentro la legge};
  \node[anchor=center] at ([yshift=-13.2cm]current page.north) {\includegraphics[width=10.2cm]{fig/simbolo.png}};
  \node[anchor=north, text width=15cm, align=center, text=terrascura] at ([yshift=-19.3cm]current page.north)
     {\lexmedium\fontsize{13.5}{18}\selectfont Le idee che la reggono · Gli strumenti per farla\\ Il Diario che la guida · I numeri che dicono se può funzionare};
  \fill[verde] ([yshift=3.6cm]current page.south west) rectangle ([yshift=3.75cm]current page.south east);
  \node[anchor=south, text=terrascura] at ([yshift=2.15cm]current page.south) {\anton\fontsize{17}{20}\selectfont Legale. Nonviolenta. Fatta da tutti, un gesto alla volta.};
  \node[anchor=south, text=terra] at ([yshift=1.25cm]current page.south) {\lexlight\fontsize{10.5}{12}\selectfont Edizione di dicembre 2026};
\end{tikzpicture}
\end{titlepage}
\nopagecolor
\pagecolor{white}
\setcounter{page}{2}
```

::: {.frase}
«Siate risoluti a non servire più, ed eccovi liberi. Non voglio che lo spingiate o lo scuotiate: smettete soltanto di sostenerlo, e lo vedrete, come un grande colosso a cui è stata sottratta la base, precipitare per il suo stesso peso e andare in pezzi.»

\hfill{\small Étienne de La Boétie, *Discorso sulla servitù volontaria*, metà del Cinquecento}
:::

::: {.frase}
«Ben scavato, vecchia talpa!»

\hfill{\small Karl Marx, *Il diciotto brumaio di Luigi Bonaparte*, 1852}
:::

## Come si legge questo libro

Questo libro racconta un progetto: **la rivoluzione silenziosa**. Spiega che cos'è, da quali idee nasce, che cosa si fa in pratica, e se può funzionare davvero. È scritto con parole semplici, ma non salta niente di importante: ogni idea difficile è spiegata con un esempio della vita di tutti i giorni.

È diviso in cinque parti. La **prima** dice perché le catene tengono, e perché si possono allentare. La **seconda** presenta, uno per uno, i pensatori su cui il progetto si regge: che cosa hanno capito, che cosa ci danno, dove si fermano. La **terza** dice che cosa si fa: le regole, le azioni, gli strumenti. La **quarta** presenta il *Diario della Rivoluzione silenziosa*, la guida che accompagna un gruppo, mese per mese, dal primo nucleo al riconoscimento del Comune, lungo una strada già misurata con le simulazioni. La **quinta** è scritta come una ricerca scientifica: mette il progetto alla prova con i numeri veri dell'Italia.

In tutto il libro teniamo distinte tre cose, perché un progetto onesto non le confonde mai.

- **I fatti.** Ciò che dicono i testi, le leggi, le statistiche, le ricerche. Hanno una fonte, che trovi nelle note o in fondo al libro.
- **I ragionamenti.** Ciò che ne ricaviamo, con buone ragioni. Quando il testo interpreta, lo dice: «per noi».
- **Le scommesse.** Ciò che pensiamo succederà. Le chiamiamo per nome: ipotesi, scommesse. Possono sbagliare, e lo diciamo.

Due regole valgono per ogni pagina. **Tutto ciò che il progetto propone è legale e nonviolento**: non chiede di danneggiare nessuno, né persone né cose, e non chiede di ingannare. E **dove ci sono di mezzo soldi, contratti, debiti o salute, il libro indica direzioni, non consigli personali**: prima di decidere, parlane con un sindacato, un patronato o un consulente indipendente.

```{=latex}
\clearpage
\tableofcontents
```

::: {.parte numero="Parte prima" titolo="Il fuoco"}
Perché le catene tengono, e perché si possono allentare.
:::

# 1. Hai più potere di quanto credi

Comincia da una giornata qualunque.

La sveglia suona alle sette. Ti prepari e vai al lavoro. Lavori otto ore, spesso qualcuna in più, e quella in più nessuno te la paga. A pranzo arriva un messaggio del capo: rispondi, anche se è la tua pausa. La sera passi al supermercato. Nel carrello finisce qualcosa che non avevi deciso di comprare: era in offerta, era vicino alla cassa. Lo stipendio sta in una banca che non sai che cosa finanzia. Sul divano scorri il telefono: video, pubblicità, ancora video. Prima di dormire pensi alla rata della lavatrice.

Niente di strano. È la vita di milioni di persone. È anche la nostra.

Ora guarda la stessa giornata da un altro lato. In ogni momento hai dato qualcosa a qualcuno. Le tue **ore**, a chi ti paga meno di quanto produci. I tuoi **soldi**, a chi vende. I tuoi **risparmi**, a una banca che li presta a chi vuole. Il tuo **futuro**, a chi ti ha fatto la rata. La tua **attenzione** e i tuoi **dati**, a chi li rivende alla pubblicità. Perfino i tuoi **desideri**: qualcuno ha lavorato molto perché tu volessi proprio quella cosa.

Il sistema in cui viviamo si chiama **capitalismo**. Non vive soltanto di fabbriche, macchine e palazzi. Vive di questi gesti piccoli, ripetuti ogni giorno da milioni di persone. Vive di te, di me, di noi.

Questa è la cattiva notizia. Ma dentro c'è una notizia buona, molto più grande. **Se il sistema ha bisogno di noi ogni giorno, allora ogni giorno possiamo cambiare qualcosa.** Non da soli: insieme. Non con la forza: con la testa. Non domani: adesso.

## Il colosso senza base

Quasi cinquecento anni fa un ragazzo francese, Étienne de La Boétie, si fece una domanda semplice. Come è possibile che milioni di persone obbediscano a uno solo? Il tiranno ha due occhi, due mani, un corpo solo. Da dove prende tutta la sua forza?

La sua risposta fu: **gliela diamo noi**. Il potere vive del nostro sostegno. Non serve abbatterlo: basta smettere di sostenerlo, e cade da sé, come un colosso a cui manca la base. La prima ragione per cui obbediamo, scriveva, è l'**abitudine**: facciamo ciò che abbiamo sempre fatto, e ci sembra naturale.

La Boétie aveva ragione a metà. Smettere di sostenere non basta, se non c'è un altro posto dove andare. Se smetto di fare la spesa al supermercato ma non so dove altro farla, al supermercato ci torno. È la metà che manca quasi sempre. **La rivoluzione silenziosa è il tentativo di costruire anche l'altra metà.**

## La storia del signor Peel

Nell'ultimo capitolo del primo libro del *Capitale* (1867), Karl Marx racconta una storia vera, e fa sorridere.

Un signore inglese, il signor Peel, partì per l'Australia occidentale. Portò con sé provviste e attrezzi per un grande valore (Marx parla di cinquantamila sterline) e circa tremila persone della classe lavoratrice: uomini, donne e bambini. Arrivati là, i lavoratori se ne andarono. In Australia c'era terra libera, e potevano coltivarla per conto proprio. Il signor Peel restò senza nessuno che gli rifacesse il letto o gli portasse l'acqua dal fiume.

Peel aveva portato tutto, dice Marx, tranne una cosa: **persone che non avessero altro modo di vivere che lavorare per lui**. Per questo il capitale non è una cosa. È un **rapporto fra persone**, che passa attraverso le cose. E dove esiste una «terra libera», cioè un altro modo di vivere, il capitale si inceppa.

Marx racconta anche come rispondeva il capitale. Un economista del tempo, Edward Gibbon Wakefield, proponeva di rendere la terra **artificialmente cara**: se i lavoratori non possono comprarla, devono lavorare a salario. Oggi la terra di Wakefield ha altri nomi: affitti e mutui alti, debiti, servizi pubblici che diventano merce, brevetti, piattaforme.

::: {.frase}
Per noi la rivoluzione silenziosa è questo: **ricostruire insieme una terra libera**. Non campi in Australia, ma cooperative, casse comuni, beni comuni, energia nostra, tempo nostro. Dipendere ogni anno un po' meno dal salario e dal mercato. E difendere ciò che costruiamo.
:::

## La vecchia talpa

Nel 1852 Marx scrisse che la rivoluzione lavora con pazienza, sottoterra, dove nessuno la vede; e che quando avrà finito il suo lavoro, l'Europa balzerà in piedi gridando: «Ben scavato, vecchia talpa!».

Per questo il simbolo del progetto è una **talpa** che spunta dalla terra tra i germogli. La talpa non fa rumore. Scava un po' ogni giorno. Il suo lavoro si vede alla fine, quando il terreno ha già cambiato forma. L'uso che facciamo di questa immagine è nostro: Marx pensava a un'altra rivoluzione. Ma l'idea di fondo ci serve tutta: **quello che conta è il lavoro paziente di molti, non il colpo di uno solo**.

## Che cosa trovi in questo libro

Non ti chiediamo di crederci. Ti chiediamo di guardare.

Guarderai le **idee**: ventidue pensatori, da Marx a Elinor Ostrom, da Spinoza a Gramsci, che ci hanno insegnato come funziona la catena e come si allenta. Guarderai gli **strumenti**, cioè il **programma** del progetto: trentanove azioni concrete; il **nucleo**, un gruppo di cinque-trenta persone che agiscono insieme; la **cassa comune**, un piccolo fondo con cui ci si aiuta; il **patto con soglia**, la promessa «lo faccio se lo fanno almeno in venti». Guarderai le **prove**: esperienze vere, in Italia e nel mondo, che dimostrano che ogni pezzo del progetto esiste già da qualche parte. Conoscerai il **Diario**, la guida che accompagna un gruppo vero, mese dopo mese, lungo una strada già misurata. E alla fine guarderai i **numeri**: una simulazione costruita con i dati dell'Italia di oggi, che risponde a una domanda sola. **Si può fare davvero?**

La risposta, te lo diciamo subito, è sì. Ma non è un sì facile, e non è un sì veloce. È un sì che chiede pazienza, organizzazione e molte persone. Questo libro serve a trovarle.

# 2. Che cos'è la rivoluzione silenziosa

In una frase: **il capitale vive ogni giorno della nostra collaborazione; la rivoluzione silenziosa propone di ritirarla poco alla volta, tutti insieme, senza violenza e dentro la legge, e di spostarla verso forme di vita che non servono il profitto.**

Ogni parola di questa frase pesa.

- **Silenziosa** vuol dire senza violenza, senza lo scontro di piazza come metodo, senza capi che decidono per gli altri.
- **Silenziosa non vuol dire segreta.** Tutto si fa a viso aperto. Gli statuti dei gruppi sono pubblici. «Silenziosa» vuol dire che lavora dove nessuno guarda: nel modo in cui vendiamo il nostro tempo, compriamo, risparmiamo, ci indebitiamo, abitiamo, curiamo, desideriamo.
- **Ritirare e spostare.** Non basta togliere: ogni euro e ogni ora sottratti al capitale vanno messi da un'altra parte, in qualcosa che è di tutti.
- **Tutti insieme.** Un gesto, da solo, non conta quasi niente. Moltiplicato per migliaia di persone che lo fanno insieme, diventa una forza.
- **Dentro la legge.** Tutto ciò che il progetto propone si può fare oggi, in Italia, usando diritti che esistono già. Anche quando le cose si fanno dure.

C'è anche una ragione pratica per scegliere la nonviolenza. Due studiose americane, Erica Chenoweth e Maria Stephan, hanno esaminato 323 grandi campagne di resistenza fra il 1900 e il 2006: quelle nonviolente hanno raggiunto i loro scopi nel 53% dei casi, quelle violente nel 26%.[^cheno] Erano campagne contro governi, non contro un sistema economico: è un indizio, non una prova. Ma è un indizio forte.

[^cheno]: Erica Chenoweth e Maria J. Stephan, *Why Civil Resistance Works*, Columbia University Press, 2011. Sui limiti di questi risultati: E. Chenoweth, «The Future of Nonviolent Resistance», *Journal of Democracy*, 31 (3), 2020.

## Una terza strada

Chi ha voluto superare il capitalismo ha percorso di solito due strade. La **riforma**: vincere le elezioni e cambiare le leggi, un passo alla volta. La **rivoluzione**: una rottura improvvisa, di solito dentro una crisi, in cui il potere passa di mano. La rivoluzione silenziosa propone una terza strada, che non cancella le altre due ma dà loro ciò che di solito manca.

| | Rivoluzione | Riforma | Rivoluzione silenziosa |
|:-------------------|:---------------------------|:---------------------------|:---------------------------|
| **Chi agisce** | organizzazioni e masse, in un momento di rottura | partiti, sindacati, parlamenti | chiunque, nella vita di ogni giorno, insieme ad altri |
| **Quando comincia** | in una crisi che apre la porta | dopo aver vinto le elezioni | domani mattina |
| **Che cosa serve prima** | una crisi e un'organizzazione pronta | una maggioranza | qualche persona con cui farlo |
| **Rischio tipico** | violenza, repressione, nuovo autoritarismo | riforme svuotate o rovesciate | restare piccola, farsi assorbire |
| **Che cosa le manca, di solito** | una società nuova pronta il giorno dopo | una base sociale che difenda le leggi | il potere politico per difendersi e allargarsi |

: Le tre strade.

Per noi è la strada più praticabile oggi, per sette ragioni. Comincia senza chiedere il permesso a nessuno. Costa poco, e spesso fa risparmiare. È legale. È graduale: si può provare, sbagliare, correggere. Dà vantaggi subito a chi entra. Si può misurare. E costruisce ciò che serve anche alle altre due strade: persone organizzate, competenze, istituzioni nuove. Una riforma senza una società che la vive viene svuotata; una rivoluzione senza una società nuova già cresciuta rischia di rifare il vecchio. La rivoluzione silenziosa prepara il terreno a entrambe.

## Cinque verbi

La rivoluzione silenziosa è fatta di **cinque processi che vanno insieme**. Si possono ricordare come cinque verbi.

1. **Erodere.** Togliere al capitale, un po' alla volta, il nostro lavoro, i nostri soldi, la nostra spesa, il nostro tempo.
2. **Costruire.** Dare una casa a ciò che togliamo: cooperative, casse comuni, gruppi di acquisto, comunità energetiche.
3. **Proteggere.** Fare in modo che ciò che costruiamo non si possa comprare, svuotare o trasformare in un nuovo padrone.
4. **Liberarsi dentro.** Allentare le catene che portiamo nella testa: la paura, l'abitudine, il bisogno di misurarsi sempre.
5. **Raccontare.** Perché quello che non si racconta, per la maggioranza non esiste.

Nessuno dei cinque basta da solo. Erodere senza costruire produce solo crisi, e la crisi la pagano i più deboli. Costruire senza proteggere significa lavorare per chi poi comprerà tutto. Cambiare le strutture senza cambiare le abitudini significa rifare le stesse catene in forma nuova. E tutto questo, se nessuno lo racconta, resta un fatto privato di pochi. **L'originalità del progetto sta nell'unione dei cinque.**

## Come si chiama, nei libri

Nei libri di teoria politica, il progetto si classificherebbe così: **socialismo libertario, mutualistico e federale, fondato sull'erosione progressiva delle dipendenze capitalistiche e sulla costruzione di istituzioni autonome**. Sembra difficile. Parola per parola, è semplice.

- **Socialismo**: il problema non è la ricchezza di qualcuno, ma un rapporto: chi possiede i mezzi per produrre, e chi deve vendere il proprio tempo per vivere.
- **Libertario**: non vogliamo sostituire il padrone con un apparato che decide per tutti.
- **Mutualistico**: ci si organizza fra pari, aiutandosi a vicenda.
- **Federale**: i gruppi si coordinano dal basso, con delegati che si possono revocare.
- **Erosione progressiva**: si toglie forza al capitale un pezzo alla volta, non con un colpo solo.
- **Istituzioni autonome**: cose che restano, che hanno regole, che funzionano anche quando l'entusiasmo va a dormire.

È una classificazione, non un nome da tessera. Anche perché tessere non ne diamo.

::: {.frase}
**La libertà non consiste soltanto nell'essere meno dipendenti. Consiste nella capacità di costruire insieme, e di tenere in piedi, istituzioni che ci permettano di vivere, lavorare, collaborare e decidere senza ricadere nelle stesse catene.** È la tesi centrale del progetto.
:::

# 3. Le catene di fuori e le catene di dentro

## I dieci anelli

Il capitale, dice Marx, è denaro che gira per crescere: si compra qualcosa per rivenderlo e avere più denaro di prima. A ogni giro ha bisogno di qualcosa da noi. Ogni bisogno è un **anello della catena**. E ogni anello è anche un punto dove la catena si può allentare.

| Anello | Che cosa chiede a noi il capitale | Un primo gesto |
|:----------------------|:----------------------------------------------|:--------------------------------|
| 1. Il tempo | che vendiamo ore di vita: tante, intense, anche fuori orario | non lavorare gratis |
| 2. La proprietà | che non possediamo i mezzi per vivere da soli o insieme | lavorare in cooperativa |
| 3. La spesa | che compriamo, presto e spesso, per chiudere il giro | tre domande prima di comprare |
| 4. Il denaro | che i risparmi lavorino per lui, e che ci indebitiamo | niente rate per consumare |
| 5. La casa | che paghiamo la rendita per avere un posto dove vivere | unirsi agli inquilini |
| 6. La cura | che la vita di ogni giorno costi poco a chi assume | dividere la cura |
| 7. Il sapere | che il sapere comune e la nostra attenzione diventino merce | lo sciopero dei dati |
| 8. La mente | che desideriamo fare ciò che il sistema ci chiede di fare | il cerchio |
| 9. Il consenso | che leggi e istituzioni tengano in piedi tutto il resto | le leggi che chiediamo |
| 10. Il mondo | che le catene passino per filiere lontane, dove non le vediamo | seguire le filiere |

: I dieci anelli della catena.

Due cose saltano all'occhio. La prima: **nessun anello, da solo, regge tutto**. Il capitale ha bisogno di tutti insieme. La seconda: **in quasi ogni anello siamo noi a fare il gesto decisivo**, ogni giorno, senza pensarci. È qui che la rivoluzione silenziosa trova il suo campo.

## Perché continuiamo, anche quando sappiamo

C'è una domanda antica, e scomoda. Nel Seicento il filosofo Baruch Spinoza osservò che gli uomini combattono per la loro schiavitù come se fosse la loro salvezza. Nel Novecento lo psicoanalista Wilhelm Reich la rigirò così: non bisogna spiegare perché chi ha fame ruba, o perché chi è sfruttato sciopera; bisogna spiegare perché **la maggioranza** di chi ha fame non ruba, e la maggioranza degli sfruttati non sciopera.

La risposta è che le catene non stanno solo fuori. Stanno anche **dentro**. Gli studiosi che hanno unito le idee di Marx e quelle di Freud hanno dato molte risposte. Per noi si possono riassumere in sette idee.

1. Le catene non sono solo fuori, ma anche dentro di noi.
2. La società entra nella mente per strade concrete: la famiglia, la scuola, il lavoro, i consumi, oggi gli schermi.
3. Il carattere di una persona è storia che si è fatta abitudine.
4. Una parte delle rinunce che facciamo serve a chi comanda, non a noi.
5. Il carattere tiene insieme la società: ci fa *desiderare* di fare ciò che *dobbiamo* fare.
6. Il potere passa anche per il piacere: piccoli premi, piccoli acquisti, piccole distrazioni.
7. Capire aiuta a liberarsi, ma non basta.

L'ultima idea è la più importante. Le catene di dentro non si spezzano con le prediche, e nemmeno solo capendo. Si allentano quando cambiano **le pratiche di ogni giorno, insieme ad altri**. Per questo il progetto segue un ordine preciso, che diventerà una delle sue regole: **prima si toglie la paura**, proteggendosi insieme; poi si abbassano i costi di chi si muove per primo; poi si creano situazioni nuove in cui cooperare è normale; poi si trasforma in parola comune ciò che ognuno pensa e non dice; poi si cambiano le abitudini, insieme e più volte; **e solo alla fine si lavora sui desideri**.

::: {.azione titolo="Da domani: una domanda"}
Prendi la giornata con cui comincia questo capitolo e rifalla con la tua vita. In quali dei dieci anelli dai di più? Dove ti costerebbe meno allentare la catena? Dove ti servirebbe qualcuno accanto? Scrivilo. È il primo passo del **bilancio della talpa**, di cui parliamo nella terza parte.
:::

::: {.parte numero="Parte seconda" titolo="Le idee"}
Ventidue pensatori che ci hanno insegnato come funziona la catena, e come si allenta.
:::

Il progetto non è nato dal nulla. Si regge su idee pensate in due secoli da persone molto diverse: economisti e filosofi, rivoluzionari e liberali, psicoanalisti e scienziati politici. In questa parte li incontri uno per uno.

Per ognuno trovi quattro cose: **chi era**; **che cosa ha capito**, spiegato con esempi di tutti i giorni; **che cosa dà al progetto**; **dove si ferma**. Nessuno di loro è un santo da citare per avere ragione. Ognuno è un interlocutore: porta un pezzo di verità e ha un limite, che un altro aiuta a superare. Non hanno tutti lo stesso peso: li dividiamo su tre piani. Alcuni **reggono l'edificio** (Marx, Wright, Proudhon, Kropotkin, Bookchin, Ostrom, Gorz). Altri lo **approfondiscono**, soprattutto sulle catene di dentro. Altri ancora lo **mettono alla prova**: sono pensatori lontani da noi, a volte avversari, e proprio per questo li ascoltiamo con attenzione (Keynes, Hayek, Olson, Scott).

Nei riquadri ritorna spesso **il programma**: sono le regole e le azioni del progetto, che la terza parte spiega una per una.

## La mappa

| Pensatore | Quando | L'idea in una riga | Che cosa dà al progetto |
|:----------------|:--------|:--------------------------|:--------------------------|
| **Karl Marx** | 1818-1883 | il capitale è denaro che cresce sul lavoro non pagato | lo sguardo sulla struttura; il tempo libero come ricchezza |
| **Rosa Luxemburg** | 1871-1919 | le riforme sono il mezzo, la trasformazione lo scopo | la partecipazione dal basso; la guardia contro la burocrazia |
| **Erik Olin Wright** | 1947-2019 | erodere il capitalismo, combinando più strategie | la strategia: costruire, difendere, collegare |
| **Pierre-Joseph Proudhon** | 1809-1865 | mutualismo e federalismo | nuclei, casse comuni, federazione |
| **Pëtr Kropotkin** | 1842-1921 | il mutuo appoggio è una forza della vita | la fiducia nella cooperazione |
| **Murray Bookchin** | 1921-2006 | l'ecologia dipende da chi decide | la democrazia dei territori |
| **Elinor Ostrom** | 1933-2012 | i beni comuni durano se hanno buone regole | le regole per gestire ciò che è di tutti |
| **André Gorz** | 1923-2007 | la libertà ha bisogno di tempo | la regola «prima il tempo» |
| **Serge Latouche** | 1940 | uscire dalla religione della crescita | meno superfluo, più necessario |
| **Baruch Spinoza** | 1632-1677 | è libero chi capisce le cause; la gioia dà forza | istituzioni che aumentano la gioia |
| **Wilhelm Reich** | 1897-1957 | l'obbedienza diventa carattere | educare all'autonomia |
| **Erich Fromm** | 1900-1980 | la fuga dalla libertà; avere o essere | il consumo come modo di vivere |
| **Herbert Marcuse** | 1898-1979 | i bisogni fabbricati; la non-libertà comoda | la critica della pubblicità |
| **Gilles Deleuze e Félix Guattari** | 1925-1995 e 1930-1992 | il desiderio lo producono le istituzioni | ogni regola forma le persone |
| **Byung-Chul Han** | 1959 | la società della prestazione: ci si sfrutta da soli | la guardia contro l'autosfruttamento |
| **Mark Fisher** | 1968-2017 | il realismo capitalista: «non c'è alternativa» | una ragione in più per raccontare |
| **Antonio Gramsci** | 1891-1937 | egemonia, senso comune, guerra di posizione | la cultura come campo di battaglia |
| **John Maynard Keynes** | 1883-1946 | la domanda e il paradosso del risparmio | le regole di sicurezza |
| **Friedrich Hayek** | 1899-1992 | il sapere è disperso, i prezzi lo trasmettono | la critica dell'accentramento |
| **Mancur Olson** | 1932-1998 | ognuno aspetta gli altri | il patto con soglia; i gruppi piccoli |
| **James C. Scott** | 1936-2024 | il sapere locale e la resistenza nascosta | la guardia contro il centralismo |

: I ventidue pensatori, in breve.

# 4. Capire il capitale

## Karl Marx

::: {.chi}
Treviri, 1818 – Londra, 1883. Filosofo, economista, giornalista. Opere principali: *Manifesto del Partito comunista* (1848, con Friedrich Engels); *Per la critica dell'economia politica* (1859); *Il Capitale* (libro primo, 1867; il secondo e il terzo libro li pubblicò Engels dopo la sua morte).
:::

Marx si fece una domanda che sembra semplice. In una società dove tutti sono liberi e uguali davanti alla legge, dove nessuno è schiavo e ogni scambio è volontario, **come mai pochi diventano sempre più ricchi grazie al lavoro di molti?** Passò la vita a rispondere. La sua risposta è difficile, ma il cuore si può dire in poche idee.

**Liberi due volte.** Il lavoratore moderno, scrive Marx, è libero in due sensi. È libero come persona: può scegliere per chi lavorare, nessuno lo possiede. Ma è anche «libero» da ogni mezzo per vivere da solo: non ha terra, officina, attrezzi. Per mangiare deve vendere l'unica cosa che ha, la sua capacità di lavorare. Ecco perché, per noi, la **libertà sulla carta** non coincide con l'**autonomia nella vita**. Sei libero di non firmare quel contratto; ma se non hai alternative, è una libertà vuota.

**Il giro del denaro.** Il contadino del mercato vende uova per comprare scarpe: merce, denaro, merce. Il fine è la scarpa, cioè l'**uso** (Marx lo chiama *valore d'uso*). Il capitalista fa il contrario: parte dal denaro, compra merci, le rivende, e torna con più denaro di prima. Marx lo scrive così: **D–M–D'** (denaro, merce, più denaro). Qui il fine non è l'uso, è la crescita. E la crescita non ha un punto di arrivo: con D' si ricomincia, per avere D'' e poi D'''. Il capitale è **denaro che gira per crescere, senza fine**.

**Da dove viene il «di più».** Se tutti scambiano cose di valore uguale, da dove viene il guadagno? Marx risponde: da una merce speciale, la **forza-lavoro**. Il datore di lavoro compra la tua capacità di lavorare per una giornata e ti paga quanto serve, in quella società, per vivere e tornare al lavoro il giorno dopo. Ma in una giornata produci più di quanto ti costa. Facciamo un esempio con numeri inventati: se in quattro ore produci un valore pari al tuo salario, le altre quattro ore della giornata lavori **gratis**. Marx chiama **plusvalore** questo lavoro non pagato. È la fonte del profitto. Il capitale ha due modi per aumentarlo: allungare la giornata (lo chiama *plusvalore assoluto*) oppure fare in modo che in meno tempo tu produca l'equivalente del tuo salario, con macchine, ritmi e controlli (*plusvalore relativo*). Il telefono di lavoro sempre acceso è il vecchio plusvalore assoluto con strumenti nuovi. Per questo, scrive Marx, sulla durata della giornata lavorativa si scontrano due diritti uguali: quello di chi compra e quello di chi vende. E **fra diritti uguali decide la forza**: cioè l'organizzazione di chi lavora.

**Crescere o morire.** Il capitale non accumula per cattiveria. Accumula perché deve: chi non cresce viene schiacciato dai concorrenti. Così spinge il mercato in ogni angolo della vita, e trasforma in merce cose che prima non lo erano: la cura, l'acqua, il tempo libero, l'attenzione, i dati. E tiene sempre una parte di persone senza lavoro, l'**esercito di riserva**, che con la sua sola esistenza fa da freno ai salari e alla voglia di protestare.

**Come è cominciato.** All'origine, racconta Marx, non c'è stato il risparmio di qualche persona laboriosa, come diceva una favola degli economisti. Ci sono state le recinzioni delle terre comuni, le espulsioni dei contadini, la violenza: la separazione dei lavoratori dai mezzi per vivere è scritta, dice Marx, «a caratteri di sangue e di fuoco». E si rifà ogni giorno, perché chi lavora esce dalla produzione come vi è entrato: senza mezzi propri. È la storia del signor Peel vista dall'altro lato.

**Il tavolo che balla.** Marx scrive che un tavolo, appena diventa merce, si comporta in modo strano: si mette a testa in giù e tira fuori dalla sua testa di legno idee più bizzarre che se cominciasse a ballare da solo. Vuole dire questo: quando compri una maglietta vedi un prezzo, non vedi le persone che l'hanno cucita, quante ore, a quali condizioni. I rapporti fra persone si nascondono dietro i rapporti fra cose. Lo chiama **feticismo della merce**. Il risultato è che il sistema ci sembra **naturale**: il salario sembra il prezzo «giusto» del lavoro, il mercato una legge di natura, «è sempre stato così». Non è così: è una forma storica, nata in un certo momento, che può cambiare.

**Il nuovo cresce dentro il vecchio.** Marx si rifiutava di disegnare la società futura nei dettagli. Il comunismo, scriveva con Engels, non è un ideale a cui la realtà deve adattarsi: è il **movimento reale** che cambia lo stato di cose presente. Gli elementi della società nuova crescono già dentro la vecchia. Nel 1864 salutò le **fabbriche cooperative** come la prova che si può produrre in grande senza padroni; e salutò la legge inglese sulle dieci ore come la vittoria di un principio. Ma aggiunse due avvertenze che ci riguardano: le cooperative, se restano piccole iniziative private, non fermano la crescita dei monopoli; vanno sviluppate su scala nazionale e sostenute anche con la politica.

**La vera ricchezza è il tempo.** Negli appunti di studio scritti fra il 1857 e il 1858 (i *Grundrisse*), Marx immagina un mondo in cui le macchine e il sapere di tutti, che chiama *general intellect*, fanno gran parte del lavoro. Allora la misura della ricchezza non sarebbe più il tempo di lavoro, ma il **tempo libero**, disponibile per vivere. E nel terzo libro del *Capitale* scrive che il regno della libertà comincia dove finisce il lavoro imposto dalla necessità, e che la sua condizione di base è **accorciare la giornata di lavoro**. La domanda di oggi è ancora la sua: le macchine che pensano faranno risparmiare tempo; quel tempo andrà a pochi come guadagno, o a tutti come vita?

Marx non pensava che il passaggio dovesse essere sempre violento. Nel 1872, ad Amsterdam, disse che in alcuni paesi, come l'Inghilterra e l'America, i lavoratori forse potevano arrivare alla meta con mezzi pacifici. E nello statuto dell'Associazione internazionale dei lavoratori scrisse una frase che è anche nostra: **la liberazione dei lavoratori dev'essere opera dei lavoratori stessi**.

::: {.da}
- Lo sguardo giusto: il problema non è la ricchezza di qualcuno, ma un **rapporto**, cioè chi possiede i mezzi per produrre e chi deve vendere il proprio tempo.
- La distinzione fra la **proprietà personale** (la tua casa, la tua bicicletta, i tuoi attrezzi), che nessuno vuole toglierti, e la **proprietà capitalistica**, che serve a far lavorare altri e a tenersi il di più.
- La logica dell'accumulazione: per questo non basta qualche tassa o qualche regola, servono **istituzioni nuove** che sottraggano pezzi di vita al giro D–M–D'.
- Cinque domande da fare a ogni fatto economico: che cosa, qui, è diventato merce? Chi lavora, per chi, e quanto lavoro non è pagato? Quale rapporto fra persone si nasconde dietro le cose e i prezzi? Come si muove questo fatto nel tempo? Chi ha interesse a cambiarlo, e come può organizzarsi?
:::

::: {.limite}
Marx dice che cosa va cambiato, non come organizzarsi dal basso in modo federale e plurale. E molti che si sono detti suoi eredi hanno costruito un socialismo di Stato, accentrato, che non è necessario sul piano teorico ma è successo nella storia. Inoltre una parte della tradizione marxista ha trascurato le catene di dentro: i desideri, la paura, il conformismo. Per questo il progetto affianca a Marx altri pensatori.
:::

## Rosa Luxemburg

::: {.chi}
Zamość (Polonia), 1871 – Berlino, 1919. Economista e dirigente socialista, uccisa nel gennaio 1919. Opere principali: *Riforma sociale o rivoluzione?* (1899); *Sciopero di massa, partito e sindacati* (1906); *L'accumulazione del capitale* (1913); *La rivoluzione russa* (1918, uscita nel 1922).
:::

Rosa Luxemburg ha una posizione speciale nel progetto: ne è insieme una maestra e la critica più severa.

**Le riforme e lo scopo.** Alla fine dell'Ottocento il socialista tedesco Eduard Bernstein sosteneva che bastava migliorare il capitalismo un passo alla volta: «il movimento è tutto, il fine è nulla». Luxemburg rispose che riforme e trasformazione non sono nemiche: le riforme sono il **mezzo**, la trasformazione è lo **scopo**. Senza lo scopo, le riforme diventano piccoli aggiustamenti di un sistema che resta uguale.

**Si impara facendo.** Luxemburg aveva grande fiducia nella capacità delle persone di diventare consapevoli **attraverso la pratica**: lottando, organizzandosi, sbagliando. Nel 1904 criticò Lenin, che voleva un partito di rivoluzionari di professione guidato dall'alto, e scrisse che gli errori di un movimento vero sono più fecondi dell'infallibilità del miglior comitato centrale. Nel 1918 scrisse la sua frase più famosa: **la libertà è sempre la libertà di chi la pensa diversamente**.

**Il pericolo della burocrazia.** Fu tra le prime a vedere che le grandi organizzazioni, anche quelle dei lavoratori, tendono a staccarsi dalla base e a difendere prima di tutto se stesse. Per noi è la sua lezione più preziosa: **un progetto che si stacca dalle persone che dovrebbe servire è già condannato a rifare ciò che voleva superare**.

**Le due obiezioni.** Luxemburg è anche la voce che ci mette più in difficoltà. Nel 1899 scrisse che le cooperative di produzione, dentro il capitalismo, devono comportarsi verso se stesse come un padrone, per reggere la concorrenza: e così o diventano imprese come le altre, o chiudono. E nel 1913 sostenne che il capitale, per crescere, ha bisogno di territori non capitalistici da conquistare: le nostre cooperative e i nostri beni comuni potrebbero diventare il suo nuovo terreno di caccia.

::: {.da}
La partecipazione dal basso come condizione della trasformazione. Le riforme come mezzo, mai come fine. E, per noi, i **dispositivi contro la burocrazia**: ruoli che girano, delegati revocabili in ogni momento, competenze diffuse, conti visibili a tutti. Le sue obiezioni ci obbligano a **blindare il comune**: riserve che non si dividono, statuti che vietano la vendita, federazione, leggi che sostengano chi coopera.
:::

::: {.limite}
Pensava a un movimento operaio di massa, a partiti e rivoluzioni del primo Novecento. Oggi la fiducia nella spontaneità va temperata: le catene di dentro (che vedremo con Han e Fisher) rendono più difficile che la consapevolezza nasca da sola. E la sua obiezione sulle cooperative resta, per noi, una **domanda aperta**.
:::

# 5. La strada: erodere

## Erik Olin Wright

::: {.chi}
Berkeley, 1947 – Milwaukee, 2019. Sociologo americano. Opere principali: *Envisioning Real Utopias* («Immaginare utopie reali», 2010); *How to Be an Anticapitalist in the Twenty-First Century* («Come essere anticapitalisti nel XXI secolo», 2019).
:::

Wright è il pensatore di oggi più vicino alla strategia del progetto. Ha dedicato gli ultimi decenni della sua vita a studiare le **utopie reali**: esperienze che già oggi funzionano con regole diverse da quelle del profitto. Wikipedia, scritta da volontari e libera per tutti. Il bilancio partecipativo di Porto Alegre, in Brasile, dove i cittadini decidono una parte della spesa del Comune. Le cooperative di Mondragón, nei Paesi Baschi. L'economia sociale del Québec.

**Cinque strade.** Wright mette in fila cinque modi di opporsi al capitalismo: **abbatterlo** con una rottura; **smantellarlo** dall'alto, pezzo per pezzo, con lo Stato; **addomesticarlo** con regole, tasse e diritti; **resistergli** con le lotte e i sindacati; **sfuggirgli**, costruendo piccole isole fuori dal mercato. Ognuna da sola ha fallito o è rimasta piccola. La sua proposta è combinarle: dal basso si resiste e si costruisce, dall'alto si addomestica e si smonta. La chiama **erosione del capitalismo**.

Per spiegarla usa l'immagine di un lago. In un lago vive una specie di pesci dominante. Se si introduce una specie nuova, all'inizio occupa qualche angolo dove si trova bene. Poi, se le condizioni la aiutano, si allarga, finché a poco a poco l'equilibrio del lago cambia. Allo stesso modo le alternative possono crescere negli spazi lasciati liberi dal capitale, e con l'aiuto di buone leggi allargarsi, fino a togliere al capitale il suo posto al centro della vita.

**Alternative vere o correttivi?** Dal confronto con Wright il progetto ricava una distinzione importante (la formula è nostra, ma ha una radice nelle «riforme non riformiste» di André Gorz). Un **correttivo** lascia intatta la logica del sistema e ne attenua gli effetti: una tassa, un sussidio. Un'**alternativa vera** organizza in modo diverso la produzione, lo scambio, la cura: una cooperativa che i lavoratori controllano davvero, un bene comune gestito da chi lo usa. Non tutto ciò che si presenta come «sociale» erode il capitale: una piattaforma di «condivisione» che guadagna sul lavoro gratuito degli utenti non è un'alternativa.

::: {.da}
Il quadro strategico di fondo: **erodere**, non abbattere né soltanto correggere. Per noi l'erosione vuol dire tre cose insieme: **costruire** alternative vere, **difenderle** perché non vengano comprate o svuotate, **collegarle** perché non restino isole. E aggiungere ciò che Wright lascia in ombra: le catene di dentro e il senso comune.
:::

::: {.limite}
Niente garantisce che le alternative crescano abbastanza da contare: possono restare nicchie tollerate ai margini. È il problema della **scala**. Il progetto risponde con un dispositivo che Wright non aveva messo al centro: il **patto con soglia**, che vedremo con Olson. E con la federazione, che collega le esperienze e le porta oltre la soglia in cui il sistema non può più ignorarle.
:::

# 6. Le forme: aiutarsi, federarsi, governare il comune

## Pierre-Joseph Proudhon

::: {.chi}
Besançon, 1809 – Passy (Parigi), 1865. Tipografo e scrittore, quasi autodidatta. Opere principali: *Che cos'è la proprietà?* (1840); *Sistema delle contraddizioni economiche* (1846); *Del principio federativo* (1863); *Della capacità politica delle classi operaie* (1865).
:::

Proudhon è famoso per una frase scandalosa: «**la proprietà è un furto**». Ma intendeva una cosa precisa. Non la casa in cui vivi o gli attrezzi del tuo mestiere: quelli, per lui, erano giusti e necessari. Intendeva la proprietà che dà un reddito senza lavorare, la **rendita**: l'affitto, l'interesse, il profitto ricavato dal lavoro di altri. Nel 1840 fu anche il primo a definirsi, con orgoglio, «anarchico»: contrario a ogni dominio, quello del padrone come quello dello Stato.

**Il mutualismo.** La sua proposta si chiama mutualismo. È una rete di rapporti economici fondati sulla **reciprocità**: cooperative di produttori, casse di credito fra soci, società di previdenza, banche popolari. Produttori e utenti si scambiano beni e servizi senza un capitalista che si prende il di più, e senza un funzionario che decide al posto loro. Il mutualismo non abolisce la proprietà: la **ridistribuisce**. Non abolisce lo scambio: lo sottrae al monopolio.

**Il federalismo.** Per Proudhon la parola «federale» non riguarda solo gli Stati. È un principio generale: ogni livello di coordinamento nasce **dal basso**, ha compiti **limitati** e **revocabili**, e non fa ciò che i livelli più vicini alle persone sanno fare da soli. Così una rete di cooperative o di gruppi locali può coordinarsi senza creare un centro che accumula informazioni e potere.

**Tante forme di proprietà.** Proudhon non immaginava una società uniforme. Accanto alla proprietà personale degli strumenti di lavoro, vedeva la proprietà collettiva dei grandi mezzi di produzione, quella comune delle risorse condivise, quella associativa della previdenza. Ognuna al suo posto: l'acqua e l'energia non si gestiscono come il computer con cui lavori.

::: {.da}
La forma organizzativa del progetto: **nuclei** che si aiutano fra pari, **casse comuni**, cooperative, e una **federazione** con delegati revocabili, dove ogni decisione si prende al livello più basso possibile.
:::

::: {.limite}
Il mutualismo dell'Ottocento era fatto di esperienze piccole e artigiane: non risolve da solo i problemi dell'industria complessa, delle reti energetiche, della sanità. E sul **denaro** aveva ragione Marx, che lo criticò duramente: Proudhon pensava di cambiare il sistema con banche senza interesse e buoni al posto della moneta, ma cambiare il denaro lascia intatta la produzione di merci. La sua Banca del popolo, aperta nel 1849, chiuse quasi subito. Per questo il progetto **non propone monete alternative**: sull'organizzazione seguiamo Proudhon, sul denaro Marx.
:::

## Pëtr Kropotkin

::: {.chi}
Mosca, 1842 – Dmitrov, 1921. Principe russo che rinunciò ai titoli, geografo, esploratore della Siberia, anarchico. Opere principali: *La conquista del pane* (1892); *Campi, fabbriche, officine* (1899); *Il mutuo appoggio* (1902).
:::

Alla fine dell'Ottocento andava di moda una lettura brutale delle teorie di Darwin: la vita è una lotta di tutti contro tutti, vince il più forte, e quindi anche nella società è giusto che i deboli soccombano. Nel 1888 un famoso scienziato inglese, Thomas Huxley, scrisse un articolo in questo senso. Kropotkin rispose con un libro, *Il mutuo appoggio*.

Da giovane Kropotkin aveva esplorato per anni la Siberia, fra il 1862 e il 1867. Lì aveva notato una cosa: dove la natura è più dura, gli animali non si sbranano fra loro. **Cooperano**. Si difendono in branco, migrano insieme, si scaldano a vicenda. La cooperazione, concluse, è un fattore dell'evoluzione almeno tanto importante quanto la competizione. Le specie che si aiutano sopravvivono meglio.

Poi passò agli esseri umani e trovò lo stesso filo in tutta la storia: i clan, le comunità di villaggio, le gilde medievali, le società di mutuo soccorso degli operai, i sindacati, le cooperative. Il mutuo appoggio non è un'eccezione morale o un lusso: **è una capacità sociale che ritorna sempre**, nonostante lo Stato e il mercato cerchino di cancellarla.

C'è un'altra idea di Kropotkin che per noi è decisiva. La **solidarietà materiale** (portare i mobili del vicino, badare ai figli di un'amica, raccogliere soldi per chi ha perso il lavoro) non è un contorno della politica: ne è l'**infrastruttura**. Chi dipende in tutto dal sistema può essere ricattato uno per uno. Chi ha una rete di mutuo soccorso ha un margine di libertà.

::: {.da}
La fiducia di fondo: cooperare non è contro natura, è **in continuità con la vita**. Il compito non è inventare la cooperazione, ma liberarla, collegarla e proteggerla. Da qui la **cassa comune** di ogni nucleo e lo spirito di tante azioni del programma: la banca del tempo, la cura divisa, il prestito fra vicini.
:::

::: {.limite}
Kropotkin presenta il mutuo appoggio come un principio armonioso, quasi che bastasse a comporre le differenze. Ma ogni comunità vera ha conflitti: fra uomini e donne, fra giovani e anziani, fra chi sa e chi non sa. La solidarietà senza regole diventa fragile. Per questo serve Elinor Ostrom.
:::

## Murray Bookchin

::: {.chi}
New York, 1921 – Burlington (Vermont), 2006. Operaio, sindacalista, poi pensatore indipendente. Opere principali: *Il nostro ambiente sintetico* (1962); *L'ecologia della libertà* (1982); scritti sul municipalismo libertario degli anni Ottanta e Novanta.
:::

Nel 1962, qualche mese prima che il celebre libro di Rachel Carson sui pesticidi rendesse famosa l'ecologia, Bookchin pubblicò un libro sui veleni dell'ambiente moderno. Ma la sua idea più importante venne dopo, e si chiama **ecologia sociale**.

L'ecologia sociale dice questo: la crisi della natura non è un problema tecnico, da risolvere con macchine più pulite. È il sintomo di una crisi più profonda, quella delle **gerarchie fra gli esseri umani**. L'idea di dominare la natura nasce dall'abitudine di dominare altre persone: per classe, per sesso, per età. Finché la società è organizzata così, tratterà anche la natura come una cosa da sfruttare. Quindi non basta comprare prodotti «verdi»: bisogna cambiare **chi decide** che cosa si produce, e come.

La sua proposta politica è il **municipalismo libertario**. Ha tre parti. Prima: riportare il potere di decidere nelle **assemblee popolari** dei quartieri, dei paesi, delle città, dove le persone si guardano in faccia. Seconda: collegare queste assemblee in **confederazioni** per le decisioni che superano la scala locale. Terza: portare sotto il controllo delle comunità anche l'economia locale.

Qualcosa di simile esiste già. I **bilanci partecipativi**, nati a Porto Alegre nel 1989, si contano oggi in migliaia di città nel mondo. In Italia, dal 2014, molti Comuni hanno adottato i **patti di collaborazione**, con cui i cittadini curano insieme al Comune un giardino, una scuola, una piazza.

::: {.da}
Il legame fra **ecologia e potere**: l'ambiente si difende cambiando chi decide, non solo che cosa si compra. E una direzione di sviluppo: la dimensione **territoriale** della democrazia, che nel programma si vede nelle comunità energetiche, nei patti con il Comune, nella federazione cittadina dei nuclei.
:::

::: {.limite}
Molte decisioni che contano (le grandi reti dell'energia, la sanità, l'industria complessa) superano la scala del Comune. E il programma, oggi, ha nuclei e federazione, non assemblee comunali con poteri di governo. Per noi il municipalismo è **uno sviluppo possibile** del progetto, non una sua premessa: diventerà realistico quando le esperienze saranno abbastanza dense in un territorio.
:::

## Elinor Ostrom

::: {.chi}
Los Angeles, 1933 – Bloomington (Indiana), 2012. Politologa ed economista, prima donna a ricevere il premio Nobel per l'economia (2009). Opera principale: *Governare i beni collettivi* (1990).
:::

Nel 1968 un biologo americano, Garrett Hardin, pubblicò un articolo diventato famosissimo: *La tragedia dei beni comuni*. Immagina un pascolo aperto a tutti, diceva. Ogni pastore ha interesse a portarci una pecora in più: il guadagno è tutto suo, il danno all'erba è diviso fra tutti. Così ognuno aggiunge pecore, finché il pascolo è distrutto. Conclusione: le risorse comuni finiscono sempre male; bisogna o privatizzarle, o farle gestire dallo Stato.

Elinor Ostrom non si accontentò del ragionamento. **Andò a guardare.** Con i suoi collaboratori studiò centinaia di casi veri in tutto il mondo: pascoli d'alta montagna in Svizzera, come quelli del villaggio di Törbel, gestiti in comune da secoli; boschi di villaggi giapponesi; canali di irrigazione in Spagna, dove a Valencia il Tribunale delle acque giudica da secoli le liti fra contadini; sistemi di irrigazione nelle Filippine. In Italia potremmo aggiungere le **Regole d'Ampezzo**, a Cortina, che amministrano boschi e pascoli comuni da più di sei secoli.

Scoprì che la tragedia **non è inevitabile**. Molte comunità gestiscono bene i beni comuni per generazioni, senza privatizzarli e senza lo Stato. E non perché siano fatte di persone migliori, ma perché si sono date **regole migliori**. Ostrom ne ricavò otto principi che ritornano nei beni comuni che durano.

1. **Confini chiari**: si sa chi ha diritto di usare il bene e chi no.
2. **Regole adatte al luogo**, non copiate da un modello astratto.
3. **Chi usa il bene fa le regole**, e può cambiarle.
4. **Controlli** fatti dagli stessi utenti, o da persone che rispondono a loro.
5. **Sanzioni graduate**: chi sbaglia la prima volta paga poco, e può rientrare.
6. **Modi semplici ed economici per risolvere le liti.**
7. **Il diritto di organizzarsi** è riconosciuto dalle autorità esterne.
8. Per i beni grandi, **più livelli collegati**, ognuno con i suoi compiti.

::: {.da}
Il passaggio dall'idea alla **gestione**. Dire «l'acqua, l'energia, il sapere dovrebbero essere di tutti» è facile; farli durare richiede regole. I principi di Ostrom sono la guida per la cassa comune, il gruppo di acquisto, la comunità energetica, il nucleo stesso. E valgono anche per i beni comuni digitali: il software libero, le enciclopedie e le mappe scritte da volontari.
:::

::: {.limite}
Ostrom spiega come governare un bene comune, non come i beni comuni possano togliere al capitale il centro della vita economica. E i suoi casi sono spesso piccoli, fatti di persone che si conoscono. Per la scala grande servono il federalismo di Proudhon e la strategia di Wright.
:::

# 7. Il tempo e la misura

## André Gorz

::: {.chi}
Vienna, 1923 – Vosnon (Francia), 2007. Filosofo e giornalista, tra i fondatori del settimanale *Le Nouvel Observateur*. Opere principali: *Strategia operaia e neocapitalismo* (1964); *Addio al proletariato* (1980); *Metamorfosi del lavoro* (1988); *Miserie del presente, ricchezza del possibile* (1997).
:::

Gorz ha spostato la domanda della liberazione dal **reddito** al **tempo**. La sua idea è semplice e potente: una società che distribuisce i soldi in modo giusto, ma occupa tutto il tempo della vita con il lavoro comandato da altri, **non è una società libera**. La libertà ha bisogno di tempo: per la cura, lo studio, il riposo, l'amicizia, la politica, il gioco.

Gorz distingueva due tipi di attività. Il **lavoro necessario**: produrre cibo, curare i malati, mantenere le strade e le case. Non si può abolire, ma si può ridurre, dividere fra tutti, rendere meno gerarchico. E le **attività scelte liberamente**: suonare, studiare, coltivare l'orto, fare politica, stare con gli altri. L'obiettivo è ridurre il primo e allargare le seconde. Da qui uno slogan che ha fatto il giro d'Europa: **lavorare meno, lavorare tutti**.

Già nel 1964 Gorz propose le **riforme non riformiste**: non quelle che fanno funzionare meglio il sistema, ma quelle che spostano potere verso chi lavora e aprono la strada ad altri cambiamenti. La riduzione dell'orario è l'esempio perfetto.

Curiosamente, un'idea simile l'aveva avuta perfino un economista per nulla rivoluzionario. Nel 1930 John Maynard Keynes scrisse che entro cent'anni i nipoti della sua generazione avrebbero potuto lavorare circa **quindici ore a settimana**. Le macchine ci sono. Le ore no. Il problema, direbbe Gorz, non è tecnico: è di potere, e di abitudine.

::: {.da}
Un criterio per giudicare ogni alternativa: **è liberatrice solo se libera tempo di vita**. Una cooperativa che fa lavorare i soci dodici ore al giorno non è terra libera. Nel programma è la regola «Prima il tempo», e sono le azioni sul tempo: non lavorare gratis, scambiare consumi con tempo, la settimana corta a parità di salario.
:::

::: {.limite}
Ridurre il lavoro pagato presuppone che la vita sia garantita anche a chi lavora meno. Come si finanzia la liberazione del tempo in una società che resta in parte capitalistica? Come evitare che il tempo libero diventi un privilegio di chi ha rendite? Gorz indica la direzione; le risposte vanno cercate con le casse comuni, i servizi pubblici e le domande di Keynes.
:::

## Serge Latouche

::: {.chi}
Vannes (Francia), 1940. Economista. Opere principali: *La scommessa della decrescita* (2006); *Breve trattato sulla decrescita serena* (2007).
:::

Latouche è il pensatore della **decrescita**. La parola spaventa, perché fa pensare a stare peggio. Ma Latouche intende un'altra cosa: smettere di considerare la crescita economica come una religione, il fine di tutto. Per questo preferisce dire **a-crescita**, come si dice a-teismo.

La sua critica ha due lati. Il primo è ecologico: su un pianeta finito non si può crescere all'infinito. Il secondo riguarda la vita: oltre una certa soglia, produrre di più non ci fa stare meglio, e spesso ci fa stare peggio, con più stress, più precarietà, meno legami.

Latouche distingue la **produzione necessaria** (cibo, casa, cura, salute, istruzione, sapere) dalla **produzione superflua**: quella che serve solo a vendere di più, con bisogni inventati dalla pubblicità e oggetti fatti per rompersi presto. Per uscirne propone un programma di otto «R»: **rivalutare** (cambiare i valori), **riconcettualizzare** (cambiare le idee di ricchezza e povertà), **ristrutturare** (cambiare il modo di produrre), **ridistribuire**, **rilocalizzare** (produrre vicino), **ridurre**, **riutilizzare**, **riciclare**.

::: {.da}
Un criterio di qualità: non tutte le produzioni si equivalgono. Nel programma sono le **tre domande prima di comprare**, la riparazione, la condivisione, lo stop alla pubblicità. E un legame con Gorz: **meno produzione superflua vuol dire meno lavoro necessario, quindi più tempo**.
:::

::: {.limite}
Se si produce di meno, chi lavora in quei settori può perdere il lavoro; e molti servizi pubblici sono pagati con le tasse sulla produzione. Una decrescita fatta male colpisce prima i più deboli. Per noi servono tre correzioni: spostare il lavoro verso le attività necessarie che mancano (cura, riparazione, manutenzione del territorio); finanziare i servizi in modi diversi; ridurre **in modo selettivo**, solo il superfluo. È la stessa preoccupazione di Keynes, e la mettiamo alla prova nella quinta parte.
:::

# 8. Le catene di dentro

Questi pensatori aiutano a capire la parte più nascosta della catena: perché continuiamo a collaborare anche quando sappiamo. Senza di loro, il progetto rischierebbe di costruire cooperative e casse comuni abitate da persone che portano dentro le stesse dipendenze di prima, e che finirebbero per rifarle.

## Baruch Spinoza

::: {.chi}
Amsterdam, 1632 – L'Aia, 1677. Filosofo, cacciato dalla comunità ebraica a 23 anni per le sue idee; viveva molando lenti per occhiali. Opere principali: *Trattato teologico-politico* (1670); *Etica* (uscita dopo la morte, 1677).
:::

Spinoza fa un esempio che sembra un indovinello. Immagina un sasso lanciato in aria. Se il sasso potesse pensare, mentre vola crederebbe di volare **perché lo ha deciso lui**. Non sa nulla della mano che l'ha lanciato. Così siamo spesso noi: ci crediamo liberi solo perché non conosciamo le cause che ci muovono.

Per Spinoza, allora, la libertà non è l'assenza di cause: tutti siamo determinati da mille cose, dal corpo, dalla storia, dagli altri, dalla società. La libertà è **capire le cause**. Chi capisce perché desidera, teme, obbedisce, smette di essere trascinato e comincia ad agire secondo la propria natura. Il suo motto era: non ridere, non piangere, non disprezzare, ma **capire**.

Spinoza studiò anche gli **affetti**, cioè le emozioni. Le divise in due famiglie. Le **passioni tristi** (la paura, la speranza che delude, l'invidia, l'umiliazione) diminuiscono la nostra capacità di agire. La **gioia**, che nasce dall'incontro con ciò che ci fa bene, la aumenta. E chi comanda, osservava, ha bisogno di persone tristi e impaurite. Nel *Trattato teologico-politico* scrisse la frase da cui siamo partiti: gli uomini combattono per la loro schiavitù come se fosse la loro salvezza.

::: {.da}
Un modo non moralista di guardare alle catene di dentro: non sono vizi da condannare, ma **effetti di cause** da capire e cambiare. E un criterio severo per le nostre istituzioni: devono **aumentare la gioia e la capacità di agire** di chi ne fa parte. Per questo ogni incontro del nucleo finisce con una festa: non è un contorno, è un pezzo del metodo.
:::

::: {.limite}
L'*Etica* parla soprattutto alla persona singola. Non dice come costruire le istituzioni in cui la comprensione diventa collettiva. Per quello servono le forme organizzative di Proudhon, Kropotkin e Ostrom.
:::

## Wilhelm Reich

::: {.chi}
Dobzau (Galizia), 1897 – Lewisburg (Stati Uniti), 1957. Psicoanalista, allievo di Freud. Fu espulso sia dal Partito comunista sia dall'Associazione psicoanalitica. Opere principali: *Analisi del carattere* (1933); *Psicologia di massa del fascismo* (1933).
:::

Reich si accorse, curando i suoi pazienti, che le difese della mente diventano **abitudini del corpo e del carattere**: un modo di stare rigidi, di trattenere le emozioni, di obbedire senza pensarci. Lo chiamò **corazza caratteriale**. Si forma presto, in famiglia e a scuola, e poi ci accompagna per tutta la vita.

Da qui la sua tesi politica: la **famiglia autoritaria** è una piccola fabbrica di obbedienza. Chi da bambino ha imparato a sottomettersi, da adulto tende a cercare un capo. Nel 1933, mentre Hitler prendeva il potere, Reich pose la domanda che abbiamo già incontrato: perché la maggioranza degli sfruttati non si ribella, e anzi a volte sostiene chi la opprime? La sua risposta: perché l'autorità è stata **portata dentro**, nel carattere.

::: {.da}
L'idea che il **carattere** sia un luogo dove la società si riproduce. Si possono cambiare le forme di proprietà; ma se chi entra nelle nuove istituzioni porta dentro il bisogno di comandare o di essere comandato, le vecchie gerarchie tornano. Nel programma: **educare all'autonomia**, in famiglia e a scuola, invece che all'obbedienza.
:::

::: {.limite}
Negli ultimi vent'anni della sua vita Reich sviluppò teorie su un'energia vitale, l'«orgone», che non hanno trovato alcuna conferma scientifica. Il progetto usa la sua intuizione generale, condivisa da altri pensatori, e lascia da parte quelle teorie.
:::

## Erich Fromm

::: {.chi}
Francoforte, 1900 – Muralto (Svizzera), 1980. Psicoanalista e sociologo, membro della Scuola di Francoforte, emigrato negli Stati Uniti. Opere principali: *Fuga dalla libertà* (1941); *Psicanalisi della società contemporanea* (1955); *Avere o essere?* (1976).
:::

Nel 1941, in piena guerra mondiale, Fromm cercò di capire perché tanti europei avessero accettato volentieri dittature feroci. La sua risposta sta in una distinzione. L'uomo moderno ha conquistato la **libertà da**: dalla Chiesa, dal signore feudale, dai vincoli della tradizione. Ma non ha ancora la **libertà di**: di realizzarsi, di creare, di amare. Il vuoto fa paura. E per paura molti **fuggono dalla libertà**: nell'obbedienza a un capo, nella distruzione, o nel conformismo, facendo e pensando come tutti.

Fromm chiamò **carattere sociale** l'insieme di bisogni e abitudini che una società produce nelle persone perché essa possa funzionare. Il carattere sociale ci fa *desiderare* di fare ciò che il sistema ha bisogno che facciamo.

In uno dei suoi ultimi libri distinse due modi di vivere. Nel modo dell'**avere**, il rapporto con il mondo è possesso: le cose, le persone, perfino le idee sono oggetti da accumulare e difendere, e una persona vale quanto possiede. Nel modo dell'**essere**, il rapporto è partecipazione: si usano le cose senza esserne posseduti, si incontrano le persone senza appropriarsene. Un esempio di Fromm: lo studente che ascolta una lezione per «avere» appunti da ripetere, e quello che ascolta per pensare, e ne esce cambiato. I due modi convivono in ognuno di noi; la società capitalistica premia il primo.

::: {.da}
La critica del consumo come **modo di vivere**, non solo come spesa. E un compito per le nostre istituzioni: essere **scuole del modo dell'essere**, dove si impara a partecipare, a curare, a decidere insieme. Nel programma: diffidare della partecipazione solo «finanziaria» (azioni ai dipendenti), che lega chi lavora agli scopi del capitale.
:::

::: {.limite}
Fromm tende a lasciare la soluzione alla trasformazione della singola persona. Ma il carattere cambia quando cambiano le situazioni in cui si vive. Per il progetto la trasformazione interiore non si delega alla buona volontà: si costruisce **dentro le forme organizzative**.
:::

## Herbert Marcuse

::: {.chi}
Berlino, 1898 – Starnberg (Germania), 1979. Filosofo della Scuola di Francoforte, emigrato negli Stati Uniti; molto letto nel Sessantotto. Opere principali: *Eros e civiltà* (1955); *L'uomo a una dimensione* (1964).
:::

Marcuse guardò le società ricche del dopoguerra e vide una cosa nuova: un dominio che non ha più bisogno di frustare, perché **ci accontenta**. La chiamò una «non-libertà comoda». Se l'operaio e il padrone guardano lo stesso programma alla televisione e vanno in vacanza negli stessi posti, scriveva, la differenza fra le classi sembra sparire; ma chi decide resta lo stesso.

Le sue idee principali sono tre. I **falsi bisogni**: bisogni prodotti dalla società perché serve a lei, non a noi, e che proprio per questo legano, perché la soddisfazione che danno è vera. La **repressione addizionale**: la civiltà ha bisogno di qualche rinuncia, ma una parte delle rinunce che ci vengono chieste (il lavoro senza fine, il **principio di prestazione**, per cui ognuno vale quanto rende) serve solo a chi comanda. E il **pensiero a una dimensione**: un modo di pensare che vede solo ciò che c'è, e non riesce più a immaginare come le cose potrebbero essere.

A Marcuse si fa da sempre una domanda: **chi decide quali bisogni sono falsi?** Per noi la risposta è: nessun moralista. Lo decidi tu, parlandone con altri. Il programma non fa liste di cose proibite.

::: {.da}
La critica dei **bisogni fabbricati** e della pubblicità. E un'idea per le nostre istituzioni: devono essere **laboratori in cui si formano bisogni diversi**. Nel programma: le tre domande prima di comprare, spegnere la pubblicità, allenare l'immaginazione a vedere le cose in due dimensioni, come sono e come potrebbero essere.
:::

::: {.limite}
Marcuse arrivò a pensare che solo un «Grande Rifiuto», globale, potesse liberare. Ma se solo un rifiuto totale serve, nessuna pratica parziale basta, e si finisce per aspettare. Il progetto prende la sua critica e respinge questa conclusione: **molti rifiuti parziali, collegati e protetti**, possono erodere ciò che un rifiuto unico non riesce a scalfire.
:::

## Gilles Deleuze e Félix Guattari

::: {.chi}
Deleuze: Parigi, 1925 – 1995, filosofo. Guattari: Villeneuve-les-Sablons, 1930 – 1992, psicoanalista. Opere scritte insieme: *L'anti-Edipo* (1972); *Mille piani* (1980).
:::

Deleuze e Guattari ripresero la domanda di Spinoza e di Reich e la portarono più a fondo. Le masse, scrissero, non sono state semplicemente ingannate: in certe condizioni **hanno desiderato** ciò che le opprimeva. Per capirlo bisogna cambiare idea sul desiderio.

Di solito pensiamo al desiderio come a una **mancanza**: desidero ciò che non ho. Per loro il desiderio è invece una **produzione**: crea legami, abitudini, mondi. Ed è **sociale fin dall'inizio**. Non esiste un desiderio «puro», tutto nostro, che la società poi manipola dall'esterno. Sono le istituzioni stesse a produrre i desideri.

Chiamano *agencement* (in italiano si traduce «concatenamento» o «assemblaggio») ogni composizione di corpi, strumenti, regole, luoghi e segni che produce un certo modo di desiderare e di agire. Una fabbrica è un concatenamento. Un social network è un concatenamento. Ma lo sono anche un'assemblea, una cooperativa, un gruppo di acquisto.

::: {.da}
Una conseguenza decisiva: le nostre istituzioni non sono solo strumenti per produrre in modo diverso. **Sono fabbriche di desideri.** Una cooperativa con ruoli che girano, un nucleo che decide insieme, una cassa comune trasparente producono desideri di reciprocità, di cura, di responsabilità. Scegliere come organizzarsi non è mai una questione solo tecnica.
:::

::: {.limite}
Il loro pensiero è ricco ma difficile, e non si traduce facilmente in regole pratiche. Le regole le prendiamo da Ostrom e da Proudhon; da Deleuze e Guattari prendiamo la consapevolezza che **ogni regola forma le persone**.
:::

## Byung-Chul Han

::: {.chi}
Seul, 1959. Filosofo, insegna a Berlino. Opere principali: *La società della stanchezza* (2010); *Psicopolitica* (2014).
:::

Il filosofo francese Michel Foucault aveva descritto la **società della disciplina**: la fabbrica, la caserma, la scuola, dove qualcuno ti sorveglia e ti dice «devi». Han sostiene che oggi siamo passati a un'altra società: la **società della prestazione**, dove nessuno ha bisogno di ordinarti niente, perché te lo ordini da solo. Non più «devi», ma «**puoi**»: puoi fare di più, migliorarti, ottimizzarti, essere imprenditore di te stesso.

Il risultato è paradossale. Sparito il padrone esterno, lo sfruttamento non diminuisce: **aumenta**, perché chi si sfrutta da solo non ha limiti, non sciopera, non protesta. E si crede libero. Han descrive i segni di questa società: l'**iperattività**, per cui non si riesce più a stare fermi; l'**esposizione**, per cui la vita diventa una vetrina da mostrare e misurare in «mi piace»; la perdita della **vita contemplativa**, della capacità di indugiare, di pensare senza uno scopo. Le sue malattie tipiche sono la stanchezza e l'esaurimento.

::: {.da}
Un avvertimento prezioso: **uscire dal lavoro dipendente non vuol dire uscire dallo sfruttamento**. Una cooperativa dove ci si spreme fino allo sfinimento non è terra libera. Il tempo liberato va **protetto dalla prestazione**. Nel programma: disimparare la prestazione, non vantarsi delle ore di lavoro, difendere il tempo «inutile».
:::

::: {.limite}
Han è un diagnostico acuto, non un costruttore: descrive con precisione le catene, ma propone poco per allentarle, e rischia il pessimismo. Il progetto lo usa come **guardia interna**, non come guida.
:::

## Mark Fisher

::: {.chi}
Loughborough (Inghilterra), 1968 – Felixstowe, 2017. Insegnante e scrittore, autore del blog *k-punk*. Opera principale: *Realismo capitalista* (2009).
:::

Fisher ha dato un nome a una sensazione che conosciamo tutti: l'idea che **non ci sia alternativa**. Lo chiamò **realismo capitalista**. Riprese una frase che circolava fra i critici della cultura: oggi è più facile immaginare la fine del mondo che la fine del capitalismo. Il capitalismo non si presenta più come un sistema fra tanti, ma come l'unico realistico: come il clima, come l'aria.

Fisher, che insegnava in una scuola superiore, vedeva questo clima nei suoi studenti: sapevano che le cose non andavano bene, ma erano convinti di non poterci fare nulla. Lo chiamò **impotenza riflessiva**: so che è così, e proprio perché lo so non faccio niente. Collegava questo clima anche alla diffusione della depressione, che per lui non era solo una malattia privata. Morì nel 2017, mentre lavorava a un libro che voleva aiutarci a tornare a immaginare un mondo libero.

::: {.da}
Una ragione forte per il quinto verbo, **raccontare**. Ogni alternativa che funziona è una **crepa** nel realismo capitalista: dimostra, con i fatti, che un altro modo è possibile. Ma solo se si vede. Nel programma: allenare l'immaginazione, raccontare le esperienze che funzionano già.
:::

::: {.limite}
Anche Fisher diagnostica più di quanto costruisca. Il realismo capitalista non si scioglie da solo, per il solo accumularsi di esperienze: serve un lavoro culturale esplicito. Lo strumento per farlo ce lo dà Gramsci.
:::

# 9. Cambiare il senso comune

## Antonio Gramsci

::: {.chi}
Ales (Sardegna), 1891 – Roma, 1937. Giornalista, dirigente politico, arrestato dal regime fascista nel 1926; morì nel 1937, dopo undici anni di prigionia. Opera principale: i *Quaderni del carcere* (scritti fra il 1929 e il 1935).
:::

In carcere Gramsci si chiese perché in Italia e in Europa occidentale non fosse successo ciò che era successo in Russia nel 1917. La sua risposta ha cambiato il modo di pensare il potere.

**L'egemonia.** Il potere non si regge solo sulla forza: polizia, tribunali, eserciti. Si regge anche sul **consenso**. Un gruppo sociale è egemone quando riesce a far sembrare il proprio punto di vista quello di tutti; quando la sua organizzazione della società appare **naturale, normale, inevitabile**. Per esempio, quando ci sembra ovvio che chi possiede un'azienda decida da solo, o che il successo si misuri in denaro.

**Il senso comune.** L'egemonia vive nel **senso comune**: le idee che diamo per scontate, i proverbi, le frasi fatte, «si è sempre fatto così», «tanto non cambia niente». Ma per Gramsci il senso comune non è tutto da buttare: contiene un nucleo sano, il **buon senso**, da cui si può partire.

**Due società, due guerre.** Gramsci distingue la **società politica** (lo Stato, la forza) dalla **società civile** (scuole, chiese, giornali, associazioni, sindacati, i luoghi dove si forma il modo di pensare). In Russia lo Stato era tutto e la società civile debole: è bastato un assalto al potere, una **guerra di movimento**. In Occidente invece dietro lo Stato c'è una rete robusta di trincee e fortezze. Lì serve una **guerra di posizione**: conquistare le trincee una a una, costruendo nella società civile istituzioni e una cultura diverse.

**Tutti sono intellettuali.** Per Gramsci ogni gruppo sociale produce i propri **intellettuali organici**: persone che elaborano idee, organizzano, insegnano, a partire dalla propria esperienza. E aggiungeva che tutti gli uomini sono intellettuali, anche se non tutti fanno l'intellettuale di mestiere. Sul primo numero della rivista *L'Ordine Nuovo*, nel 1919, c'era un motto che vale ancora: **«Istruitevi, perché avremo bisogno di tutta la vostra intelligenza. Agitatevi, perché avremo bisogno di tutto il vostro entusiasmo. Organizzatevi, perché avremo bisogno di tutta la vostra forza.»**

::: {.da}
La certezza che **la cultura è un campo di battaglia**, e che si vince con pazienza. Le cooperative e i beni comuni restano fragili se il senso comune li vede come eccezioni curiose. Per questo i nuclei sono anche **luoghi di formazione**, dove si impara a leggere i fatti e a raccontarli con parole nostre. Per noi la rivoluzione silenziosa è, con un'analogia, una guerra di posizione **combattuta nella vita quotidiana**. L'analogia zoppica, e lo diciamo: Gramsci pensava a un partito che guida la guerra; qui non c'è un partito che guida.
:::

::: {.limite}
Alcuni eredi di Gramsci (non Gramsci stesso) hanno finito per pensare che la battaglia culturale potesse sostituire quella economica. Il progetto lo esclude: cambiare il senso comune **accompagna** il cambiamento dei rapporti economici, non lo sostituisce.
:::

# 10. Gli avversari che ci mettono alla prova

Questi quattro pensatori non sono fondatori del progetto. Alcuni erano lontani dalle nostre idee, uno era un liberale avversario di ogni socialismo. Li ascoltiamo perché fanno le domande più dure. Un progetto che non sa rispondere a chi la pensa diversamente è fragile.

## John Maynard Keynes

::: {.chi}
Cambridge, 1883 – Firle (Inghilterra), 1946. Economista, il più influente del Novecento. Opera principale: *Teoria generale dell'occupazione, dell'interesse e della moneta* (1936).
:::

Prima di Keynes molti economisti pensavano che il mercato, lasciato a se stesso, tornasse sempre da solo alla piena occupazione. Keynes, dopo la grande crisi del 1929, mostrò che non è vero. Un'economia può restare ferma per anni, con milioni di disoccupati, se la **domanda** (la spesa totale di famiglie, imprese e Stato) è troppo bassa. In quel caso la spesa pubblica e gli investimenti possono rimetterla in moto.

Keynes mise in luce anche il **paradosso del risparmio**: se una famiglia risparmia di più, sta meglio; ma se tutte risparmiano di più nello stesso momento, le vendite crollano, le imprese licenziano, e alla fine il reddito di tutti diminuisce. Ciò che è prudente per uno può essere un disastro per tutti.

Ecco la sua domanda, durissima, al nostro progetto: **se tanti ritirano la loro collaborazione dal capitale, non provocheranno una crisi che colpirà proprio i più deboli?**

::: {.da}
La certezza che **nessuna trasformazione può ignorare l'economia nel suo insieme**. Da qui quattro regole di sicurezza del programma: crescere per gradi; **spostare la spesa, non solo toglierla**; casse comuni che attutiscono gli urti; leggi che sostengono il lavoro e gli investimenti nei beni comuni. Nella quinta parte mettiamo alla prova la domanda di Keynes con i numeri.
:::

::: {.limite}
Keynes voleva salvare il capitalismo, non superarlo. I suoi strumenti servono a non farsi male lungo il cammino, ma non indicano la meta. Per dirla con un'immagine: Keynes ci dà i mezzi per non morire durante il viaggio; gli altri pensatori indicano la destinazione.
:::

## Friedrich Hayek

::: {.chi}
Vienna, 1899 – Friburgo (Germania), 1992. Economista liberale, premio Nobel per l'economia (1974). Opere principali: *La via della schiavitù* (1944); «L'uso della conoscenza nella società» (1945).
:::

Hayek fu il grande avversario della pianificazione centrale. Il suo argomento più forte riguarda la **conoscenza**. Le informazioni che servono a far funzionare un'economia sono sparse fra milioni di persone: il contadino conosce il suo campo, il meccanico il suo motore, il commerciante i gusti dei clienti. Molte di queste conoscenze sono **pratiche**, difficili da scrivere, e cambiano ogni giorno. Nessun ufficio centrale può raccoglierle tutte.

Per Hayek il **sistema dei prezzi** risolve il problema. Il suo esempio è lo stagno. Se in qualche parte del mondo lo stagno diventa scarso, il suo prezzo sale. Chi lo usa non ha bisogno di sapere perché: vede il prezzo alto e cerca di risparmiarne. Un solo numero trasmette a milioni di persone un'informazione che nessuno possiede per intero.

La sua domanda al progetto: **una federazione di nuclei può coordinare un'economia complessa senza creare un centro burocratico che accumula informazioni e potere?**

::: {.da}
La critica dell'accentramento, che prendiamo sul serio. La risposta del progetto è su tre livelli: il **federalismo**, in cui le informazioni restano dove nascono e fra i livelli circolano decisioni negoziate; il **coordinamento fra utenti** che conoscono la risorsa, come nei beni comuni di Ostrom; e l'**uso critico dei prezzi**: il progetto non abolisce il mercato (cooperative, gruppi di acquisto e artigiani stanno sul mercato), ma ai prezzi affianca altri segnali, come la sostenibilità e l'equità.
:::

::: {.limite}
Hayek trasforma una critica giusta in una difesa del mercato capitalistico come unica soluzione. Ma un prezzo, in una società diseguale, trasmette anche la diseguaglianza: conta di più chi ha più soldi. E non tiene conto dei danni che nessuno paga, come l'inquinamento. Fra lo Stato che pianifica tutto e il mercato capitalistico c'è uno spazio di forme associative che Hayek non vede.
:::

## Mancur Olson

::: {.chi}
Grand Forks (Stati Uniti), 1932 – College Park, 1998. Economista. Opera principale: *La logica dell'azione collettiva* (1965).
:::

Olson ha spiegato perché è così difficile mettersi insieme, anche quando conviene a tutti. Prendiamo un esempio. Un sindacato ottiene un aumento di stipendio: lo ricevono tutti i lavoratori, anche quelli che non si sono iscritti e non hanno scioperato. Allora, ragiona ognuno, perché pagare la tessera e rischiare? Meglio aspettare che lo facciano gli altri. Chi gode dei risultati senza contribuire si chiama, in inglese, ***free rider***: quello che viaggia gratis. Se tutti ragionano così, nessuno si muove, e nessuno ottiene niente.

Olson mostrò che il problema è più forte nei **gruppi grandi**, dove ognuno si sente irrilevante, e più debole in quelli **piccoli**, dove ci si conosce. E indicò una via d'uscita: gli **incentivi selettivi**, vantaggi riservati a chi partecipa.

::: {.da}
La diagnosi esatta del problema più pratico del progetto: **ognuno aspetta gli altri**. Le risposte del programma vengono tutte da qui. Gruppi piccoli, i **nuclei**. **Vantaggi subito** per chi entra: si risparmia, ci si protegge con la cassa comune. E soprattutto il **patto con soglia**: «lo faccio se lo fanno almeno in venti». Gli economisti lo chiamano «contratto di garanzia»: si contribuisce solo se contribuiscono abbastanza altri. Se la soglia non si raggiunge, nessuno ha perso niente; se si raggiunge, si parte tutti lo stesso giorno. Nessuno rischia da solo.
:::

::: {.limite}
Olson vede le persone come calcolatori di costi e benefici. Ma si partecipa anche per appartenenza, per senso di giustizia, per la gioia di fare insieme: lo sapevano Kropotkin e Spinoza. E i patti con soglia funzionano bene per le azioni piccole; per quelle rischiose, come uno sciopero, servono legami forti, che si costruiscono in anni.
:::

## James C. Scott

::: {.chi}
Mount Holly (Stati Uniti), 1936 – 2024. Politologo e antropologo all'Università di Yale. Opere principali: *Le armi dei deboli* (1985); *Il dominio e l'arte della resistenza* (1990); *Lo sguardo dello Stato* (1998).
:::

Scott ha studiato per tutta la vita i contadini, e quello che i grandi poteri non vedono di loro. In *Lo sguardo dello Stato* racconta perché tanti grandi progetti calati dall'alto sono falliti: le foreste «scientifiche» tutte uguali, le città progettate a tavolino, la collettivizzazione forzata delle campagne sovietiche. Per governare, lo Stato deve rendere la società **leggibile**: misure standard, nomi, mappe, categorie. In parte è necessario. Ma diventa distruttivo quando pretende di sostituire la realtà con lo schema, e butta via il sapere pratico delle comunità. Scott lo chiama con una parola greca, ***métis***: il sapere che si impara facendo, come quello del contadino che conosce il suo terreno o del pescatore che conosce il suo mare.

In un altro libro Scott osserva che gli oppressi resistono già, ogni giorno, in modi che nessuno vede: in pubblico si inchinano, fra loro dicono altro. Chiama **verbale nascosto** (*hidden transcript*) questo discorso che circola lontano dal potere.

::: {.da}
Una **guardia contro il centralismo** dentro il progetto stesso: la federazione coordina, non comanda; le decisioni che riguardano una comunità restano a quella comunità. E un'idea preziosa: la resistenza nascosta e dispersa esiste già. La rivoluzione silenziosa vuole trasformare il **verbale nascosto in patto aperto**: non più resistenza privata e solitaria, ma pratica comune, legale e coordinata.
:::

::: {.limite}
Alcune cose richiedono coordinamento su larga scala, e il sapere locale da solo non basta. La risposta del progetto è ancora il federalismo: competenze **limitate e revocabili** ai livelli alti, tutto il resto in basso.
:::

# 11. La sintesi: cinque processi insieme

Arrivati qui, qualcuno potrebbe pensare che il progetto sia una collezione di citazioni. Non è così. Ogni pensatore porta un pezzo e ha un limite, e **il limite di uno viene coperto da un altro**.

| Se manca... | ...si rischia | Chi aiuta |
|:------------------------------|:--------------------------------------|:--------------------------------|
| Proudhon accanto a Marx | il centralismo, lo Stato che decide per tutti | Proudhon, Bookchin, Ostrom |
| Marx accanto a Proudhon | di non vedere la struttura del capitale | Marx, Luxemburg |
| Gramsci accanto a Wright | di sottovalutare la cultura e il senso comune | Gramsci, Fisher |
| Wright accanto a Gramsci | di credere che basti la battaglia delle idee | Wright, Marx |
| Luxemburg accanto a Ostrom | istituzioni senz'anima, burocrazie | Luxemburg, Spinoza |
| Ostrom accanto a Luxemburg | slancio senza regole, che si spegne | Ostrom, Kropotkin |
| Han e Fromm accanto a tutti | di rifare dentro le cooperative le vecchie catene | Spinoza, Reich, Fromm, Marcuse, Deleuze e Guattari, Han |
| Keynes accanto a tutti | di provocare una crisi che colpisce i più deboli | Keynes |

: Ogni limite ha chi lo copre.

Per noi l'originalità del progetto sta nell'**unione di cinque processi**: sono i cinque verbi della prima parte. Ognuno ha i suoi pensatori.

| Processo | In parole semplici | Pensatori principali |
|:--------------------------|:----------------------------------------|:----------------------------------|
| **Erosione economica** | spostare, poco alla volta, lavoro, soldi, proprietà e tempo fuori dal giro del capitale | Wright, Marx |
| **Costruzione mutualistica** | dare una casa a ciò che si sposta: cooperative, casse, beni comuni | Proudhon, Kropotkin, Ostrom |
| **Protezione istituzionale** | fare in modo che ciò che si costruisce non venga comprato, svuotato o burocratizzato | Ostrom, Luxemburg |
| **Liberazione interiore** | allentare le catene di dentro, cambiando le pratiche insieme | Spinoza, Reich, Fromm, Marcuse, Deleuze e Guattari, Han, Fisher |
| **Trasformazione culturale e politica** | rendere le alternative visibili, normali, difese anche dalle leggi | Gramsci, Luxemburg, Bookchin |

: I cinque processi della rivoluzione silenziosa.

Ecco perché il progetto **non coincide** con nessuna delle tradizioni da cui prende. Non è solo una teoria economica: guarda anche alle catene di dentro. Non è solo una filosofia della cooperazione: ha una strategia per spostare il potere e proteggere ciò che costruisce. Non è solo decrescita: non punta soltanto a consumare meno, ma a cambiare **chi controlla** la produzione, le risorse e le condizioni della vita.

## Le domande ancora aperte

Un progetto onesto dice anche che cosa non sa. Restano sei domande aperte. **La scala**: come passare da esperienze locali a un cambiamento di tutta la società. **La transizione economica**: come evitare che il ritiro della collaborazione produca disoccupazione e povertà. **Il coordinamento**: come una federazione possa gestire anche la produzione complessa senza diventare un nuovo centro. **Il mondo**: come affrontare le catene globali e il clima, che superano ogni scala locale. **La formazione**: con quali pratiche concrete si cambia il carattere, insieme. **Lo Stato**: come avere leggi amiche senza farsi assorbire. Non sono debolezze nascoste: sono **il programma di lavoro** dei prossimi anni, e alle prime due la quinta parte prova a rispondere con i numeri.

::: {.parte numero="Parte terza" titolo="Gli strumenti"}
Che cosa si fa, con chi, con quali regole. A cominciare da domani mattina.
:::

# 12. Le dodici regole della talpa

Chi ha provato prima di noi a cambiare il mondo ci ha lasciato anche i suoi errori. Ne ricordiamo otto, e li prendiamo sul serio. **L'esempio, da solo, non basta**: chi sperava di cambiare la società con una comunità modello è rimasto isolato. **I pochi che agiscono in segreto per tutti non liberano nessuno.** **Cambiare il denaro senza cambiare la produzione non basta**, come abbiamo visto con Proudhon. **Dividere meglio la torta non basta**, se non cambia il modo di farla. **Le cooperative, da sole, restano piccole.** **La critica si può vendere insieme alla merce**: si compra la buona coscienza e si continua come prima. **Ognuno aspetta gli altri**, come ha spiegato Olson. E **una crisi apre possibilità, ma non le decide**: che cosa nasce dopo dipende da chi è organizzato.

Per non ripetere questi errori, il progetto si è dato dodici regole. Ogni azione deve rispettarle. Se un'azione ne viola una, va corretta o tolta.

1. **Colpire la produzione, non solo la spesa.** Un gesto di consumo conta davvero solo se sposta lavoro, risorse e proprietà verso cooperative, beni comuni, servizi pubblici. Comprare «meglio» dalla stessa catena non basta.
2. **Spostare, non solo togliere.** Ogni euro e ogni ora sottratti al capitale vanno messi nel comune. Togliere soltanto produce crisi, e la crisi la pagano prima i più deboli. Il programma non chiede di non comprare niente: chiede di comprare, lavorare e risparmiare **altrove**.
3. **Prima il tempo.** Il tempo è ciò che il capitale vuole di più, ed è la misura della libertà. Fra due azioni possibili si sceglie quella che libera tempo.
4. **Insieme o niente: i patti con soglia.** Le azioni più costose si fanno con un patto: «lo faccio se lo fanno almeno in venti». Nessuno rischia da solo.
5. **Prima la paura, poi il desiderio.** Si comincia proteggendosi: casse comuni, tutela legale, sindacato. Poi si cambiano le situazioni e le abitudini. Solo alla fine si lavora sui desideri.
6. **Le idee stanno nel fare.** Non si convincono le persone a parole. Si cambiano insieme le pratiche e i riti di ogni giorno, e con loro cambiano le idee.
7. **Nessuna buona coscienza in vendita.** Contano i rapporti (chi produce, come, chi decide, dove va il guadagno), non le etichette.
8. **Blindare il comune.** Ogni cosa sottratta al mercato va protetta perché non ci torni: riserve che non si dividono, statuti che vietano la vendita, licenze libere per il sapere. È la risposta al signor Wakefield.
9. **Chi ha di più fa di più.** Nessuno deve pagare il programma con la propria povertà. Chi ha più tempo, reddito e sicurezza si prende la parte più pesante. E si comincia dalle azioni che fanno risparmiare.
10. **Silenziosa, non segreta.** Tutto è legale, nonviolento, a viso aperto. Nessun danno a persone o cose, nessun inganno. Gli statuti sono pubblici.
11. **Nessuno libera al posto degli altri.** Niente capi: ruoli che girano e delegati revocabili in ogni momento.
12. **Misurare e dirlo.** Si contano i risultati, anche quelli cattivi. Si distingue sempre il dato dall'ipotesi. Un programma che non sa dire quando fallisce non può correggersi.

::: {.frase}
Le regole non sono un regolamento da caserma. Sono la memoria degli errori di chi ci ha preceduto, trasformata in prudenza.
:::

# 13. Trentanove azioni in dieci anelli

Il programma propone **trentanove azioni**, numerate da A1 ad A39, divise nei dieci anelli della catena. Ognuna ha una scheda: che cosa fare, perché, che cosa succederebbe se la facessimo in tanti, quali rischi ha. E ognuna indica il suo **livello** (io, noi, la legge), il suo **costo** e il suo **gradino**.

I gradini sono tre, perché non tutti possono fare tutto, e non subito. Si sale quando si è pronti; e chi ha di più sale prima.

- **Primo gradino: allentare.** Azioni che si fanno da domani, quasi tutte a costo zero o con un risparmio.
- **Secondo gradino: spostare.** Si spostano tempo e denaro verso il comune.
- **Terzo gradino: costruire.** Si creano istituzioni nuove, che restano.

| Anello | Le azioni |
|:----------------------|:------------------------------------------------------------------------------|
| **1. Il tempo** | A1 Non lavorare gratis · A2 Scambiare consumi con tempo · A3 Organizzarsi dove si lavora · A4 La banca del tempo · A5 Legge: la settimana corta a parità di salario |
| **2. La proprietà** | A6 Lavorare in cooperativa, o fondarne una · A7 Quando l'azienda chiude: rilevarla insieme · A8 Contare nelle imprese dove si lavora |
| **3. La spesa** | A9 Le tre domande prima di comprare · A10 Il cibo dal produttore · A11 Riparare e far durare · A12 Condividere invece di possedere · A13 Spegnere la pubblicità · A14 Lo sciopero della spesa, con soglia e con meta · A15 Nessuna buona coscienza in vendita |
| **4. Il denaro** | A16 Spostare il conto e i risparmi · A17 Zero debiti per consumare · A18 La cassa comune · A19 Chiedere dove va la pensione |
| **5. La casa** | A20 Unirsi agli inquilini · A21 Abitare fuori dal mercato · A22 Viaggiare senza togliere case a chi ci vive |
| **6. La cura, il cibo, l'energia** | A23 Dividere la cura · A24 L'energia come bene comune · A25 Il cibo, anche fuori dal mercato |
| **7. Il sapere, i dati, l'attenzione** | A26 Usare e nutrire i beni comuni digitali · A27 Lo sciopero dei dati · A28 Riprendersi l'attenzione · A29 Le macchine che pensano: il tempo risparmiato a chi? |
| **8. La mente** | A30 Il cerchio · A31 Riti nuovi al posto dei vecchi · A32 Disimparare la prestazione · A33 Educare all'autonomia · A34 Allenare l'immaginazione |
| **9. Il consenso e lo Stato** | A35 Usare gli strumenti democratici che esistono · A36 Le leggi che chiediamo · A37 Sostenere le riforme senza farsi assorbire |
| **10. Il mondo** | A38 Seguire le filiere fino alle persone · A39 Collegarsi con chi fa lo stesso altrove |

: Le trentanove azioni del programma.

## Alcune azioni da vicino

Non c'è spazio per tutte le schede: le trovi nell'app gratuita Terra Libera, di cui parliamo alla fine di questa parte. Qui ne guardiamo alcune, per capire lo spirito.

**Non lavorare gratis (A1).** Per un mese annota le ore che lavori davvero, comprese mail e messaggi fuori orario. Poi smetti di fare ore che non ti vengono pagate o restituite, e chiedi che gli straordinari siano registrati. Se lavori in modalità agile, l'accordo deve indicare come ti disconnetti dagli strumenti di lavoro: lo dice la legge 81 del 2017, all'articolo 19. **Fallo insieme ai colleghi, non da solo.** Le ore regalate sono plusvalore allo stato puro.

**Organizzarsi dove si lavora (A3).** Iscriversi a un sindacato e partecipare. Sembra poco, ed è moltissimo: l'organizzazione sindacale è libera e lo sciopero è un diritto, dice la Costituzione (articoli 39 e 40), e lo Statuto dei lavoratori (legge 300 del 1970) protegge chi si organizza.

**La settimana corta (A5).** È una richiesta di legge: verso le 32 ore settimanali a parità di salario, per tappe. Nel Regno Unito, nel 2022, 61 imprese hanno provato la settimana di quattro giorni con la stessa paga: 56 hanno deciso di continuare, 18 di renderla permanente, e i ricavi sono rimasti in media stabili. Erano imprese volontarie, e il risultato non si può estendere a tutte senza altre prove. Ma la direzione è chiara.

**La cooperativa (A6) e l'azienda rilevata (A7).** Per fondare una cooperativa bastano tre soci (codice civile, articolo 2522). Chi riceve l'indennità di disoccupazione può chiederne l'anticipo per mettere il capitale in una cooperativa in cui lavorerà. E se l'azienda in cui lavori chiude, con i colleghi puoi **rilevarla**: la legge Marcora (legge 49 del 1985) e la società Cooperazione Finanza Impresa sostengono queste operazioni, che si chiamano *workers buyout*. In quasi quarant'anni ne sono state finanziate oltre trecento, per più di diecimila posti di lavoro. Le ricerche dicono che le imprese gestite dai lavoratori sopravvivono almeno quanto le altre. Attenzione: si investono soldi propri, e non ogni azienda si può salvare.

**Le tre domande prima di comprare (A9).** Prima di ogni acquisto che non sia di tutti i giorni: **mi serve, o me lo hanno fatto desiderare? Posso averlo senza comprarlo** (in prestito, in biblioteca, con uno scambio, riparando)? **Se devo comprarlo, posso comprarlo da chi non vive del lavoro altrui**, come un artigiano, una cooperativa, l'usato fra persone? Niente liste di cose proibite: decidi tu, parlandone con altri.

**Il cibo dal produttore (A10).** Entrare in un gruppo di acquisto solidale, un **GAS**: famiglie che comprano insieme, direttamente da chi coltiva. La legge li riconosce dal 2007.

**Riparare e far durare (A11).** Ripara una cosa al mese. Dal 22 ottobre 2026 il decreto legislativo 176 obbliga i produttori di alcuni beni, come lavatrici, frigoriferi e smartphone, a ripararli anche dopo la garanzia, gratis o a un prezzo ragionevole: usalo. Un oggetto che dura il doppio rallenta il giro del capitale.

**Lo sciopero della spesa (A14).** Una giornata l'anno di spesa altrove, nel giorno del Black Friday. Boicottaggi solo su richiesta di chi lavora nell'azienda e solo con informazioni verificate. E ogni sciopero della spesa più ampio, **solo con un patto a soglia e con un obiettivo preciso**. Le ricerche dicono che i boicottaggi colpiscono soprattutto la reputazione delle aziende, raramente le vendite: sono un segnale, non il cuore del programma.

**Spostare il conto (A16) e zero debiti per consumare (A17).** Chiedi alla tua banca che cosa finanzia, e valuta di spostare conto e risparmi verso una banca cooperativa o etica. Niente rate per i consumi. Se hai già debiti, non vergognarti: chiedi aiuto a uno sportello gratuito, come le associazioni dei consumatori o le fondazioni antiusura. Non sono consigli finanziari personali: confronta costi e servizi, e chiedi a un consulente indipendente. I depositi nelle banche italiane sono garantiti fino a 100.000 euro per persona e per banca; altre forme di risparmio, come il prestito sociale alle cooperative, non hanno quella garanzia.

**La cassa comune (A18).** In ogni nucleo si apre una cassa: un contributo mensile piccolo, proporzionato al reddito, per le emergenze dei soci, per chi sciopera, per l'assistenza legale. Le forme giuridiche esistono: un'associazione del terzo settore, o una **società di mutuo soccorso**, regolata ancora da una legge del 1886. Regole d'oro: statuto chiaro, conti visibili a tutti, doppia firma per i pagamenti, nessuna promessa di rendimento.

**L'energia come bene comune (A24).** Entra in una **comunità energetica rinnovabile**, o promuovila con il Comune, la parrocchia, il condominio: si produce energia pulita e la si condivide, con incentivi pubblici. Secondo il gestore pubblico dei servizi energetici (GSE), alla fine di agosto 2026 le comunità energetiche in funzione erano oltre 4.800. La Costituzione permette di affidare l'energia a «comunità di lavoratori o di utenti» (articolo 43).

**Lo sciopero dei dati (A27).** Opporsi alla **profilazione**, cioè all'uso dei tuoi dati per costruire un ritratto di te e venderti pubblicità su misura: il regolamento europeo sulla protezione dei dati ti dà il diritto di farlo (articolo 21), e l'azienda deve smettere.

**Il cerchio (A30).** Un gruppo di persone che si incontra per parlare, a turno, di soldi, lavoro e paura. Sembra la cosa più piccola. È quella che apre tutte le altre: trasforma in parola comune ciò che ognuno pensa e non dice.

## Le leggi dalla nostra parte

In Italia la porta per cambiare dentro la legge è almeno socchiusa, ed è la **Costituzione** a tenerla così.

| Articolo | Che cosa dice, in breve |
|:--------------|:--------------------------------------------------------------------------------------|
| **3** | La Repubblica deve rimuovere gli ostacoli economici e sociali che impediscono l'effettiva partecipazione di tutti i lavoratori. |
| **36** | La durata massima della giornata di lavoro la stabilisce la legge. |
| **39 e 40** | L'organizzazione sindacale è libera; lo sciopero è un diritto. |
| **41** | L'iniziativa economica privata non può svolgersi contro l'utilità sociale, né danneggiando la salute e l'ambiente. |
| **42** | La proprietà privata ha una funzione sociale. |
| **43** | La legge può affidare a comunità di lavoratori o di utenti i servizi pubblici essenziali, l'energia, i monopoli. |
| **45** | La Repubblica riconosce la funzione sociale della cooperazione senza fini di speculazione privata. |
| **46** | I lavoratori hanno diritto a collaborare alla gestione delle aziende. |
| **71** | Con 50.000 firme i cittadini possono proporre una legge. |

: Le porte aperte dalla Costituzione.

Il progetto usa queste porte. Con **50.000 firme**, che oggi si raccolgono anche online, si può presentare una proposta di legge di iniziativa popolare, e lo strumento funziona: la legge 76 del 2025 sulla partecipazione dei lavoratori è nata così. Il programma chiede dodici leggi (A36), in breve: la settimana verso le **32 ore** a parità di salario e il diritto alla disconnessione per tutti; un **salario minimo** orario fissato per legge; il diritto dei lavoratori a **rilevare** l'azienda in ogni chiusura o vendita; la **partecipazione obbligatoria** dei lavoratori alle decisioni nelle grandi imprese; l'**obsolescenza programmata**, cioè costruire gli oggetti perché si rompano prima, come reato, come in Francia dal 2015; **niente pubblicità** rivolta ai bambini; più case pubbliche e cooperative **a proprietà indivisa**; sostegno alle **comunità energetiche** oltre il 2027; **servizi universali** gratuiti o quasi; tasse spostate dal lavoro **alle rendite e ai grandi patrimoni**; appalti pubblici che premino **cooperative e filiere corte**; una **banca pubblica** per gli investimenti nei beni comuni.

Alcune di queste richieste sono molto discusse: il salario minimo legale, la tassazione dei patrimoni, i limiti alla pubblicità. Il programma le sostiene, e ascolta le obiezioni. Ed è **trasversale**: sostiene chiunque, di qualunque partito, si impegni per iscritto su queste leggi, e poi gliene chiede conto. Per la prima proposta conviene un tema solo, e il più indicato è fare dell'obsolescenza programmata un reato: si spiega in una frase, non costa soldi pubblici, e può firmarla anche chi non la pensa come noi.

# 14. Come ci si organizza

## Il nucleo

La cellula del progetto è il **nucleo**: da cinque a trenta persone che si conoscono, o possono conoscersi. Un condominio, un posto di lavoro, i genitori di una classe, un circolo, una parrocchia, un gruppo di amici. Perché piccolo? Perché, come ha spiegato Olson, nei gruppi piccoli nessuno si sente irrilevante. E perché, come insegnano le squadre di infermieri di Buurtzorg in Olanda (che si dividono in due quando superano le dodici persone) o i gruppi di vicinato del Seikatsu Club in Giappone, **le cose grandi che durano sono fatte di cellule piccole**.

Per cominciare bastano cinque passi.

1. **Trovare le persone.** Ne bastano cinque: tu e altre quattro.
2. **Il primo incontro.** Ognuno compila il bilancio della talpa e, se vuole, lo legge agli altri.
3. **Scegliere.** Tre azioni da cominciare subito, una da costruire nel corso dell'anno.
4. **Aprire la cassa comune** e il registro degli impegni.
5. **Ritrovarsi una volta al mese.** Ogni incontro ha quattro tempi: **il cerchio**, **i conti** (la cassa e le misure), **le decisioni**, **la festa**.

Le regole del nucleo sono poche e chiare. I ruoli girano: chi convoca, chi tiene i conti, chi scrive il verbale. I delegati verso la rete cittadina si possono revocare in ogni momento. Lo statuto è pubblico; il nucleo può diventare un'associazione o una società di mutuo soccorso. Non si chiede nessuna tessera di partito. E il nucleo non parla mai a nome di chi non c'era.

## Il patto con soglia

È lo strumento più originale del progetto, ed è la risposta al problema di Olson. Funziona così. Ognuno scrive nel registro del nucleo: **«Mi impegno a fare questa azione quando almeno N persone di questo luogo si saranno impegnate.»** Per esempio: spostare il conto in una banca cooperativa; entrare tutti in una comunità energetica; chiedere tutti insieme, in un'azienda, il rispetto della disconnessione; una giornata di spesa altrove.

Quando la soglia è raggiunta, il patto si attiva e **tutti agiscono lo stesso giorno**. Se non è raggiunta, nessuno ha rischiato niente. Il contatore delle adesioni è pubblico, e vedere crescere i numeri è già una spinta. I nomi, invece, restano al nucleo: nessuno deve esporsi da solo. Nei patti sul posto di lavoro, l'impegno passa dal sindacato.

Non è un'invenzione da tavolino. A Palermo, nel 2004, i ragazzi di **Addiopizzo** non chiesero ai commercianti di fare gli eroi. Prima raccolsero le firme di migliaia di consumatori che si impegnavano a fare la spesa da chi non paga il pizzo. Poi chiesero ai commercianti di uscire allo scoperto. Nel 2006 la prima lista contava cento commercianti, con alle spalle più di settemila consumatori; un anno dopo erano duecentodieci, con novemila consumatori. Oggi le adesioni sono circa mille. Nessuno si era esposto da solo.

E nel 1994 ventidue organizzazioni decisero di fondare una banca che non finanziasse armi né speculazione. Per aprirla serviva un capitale minimo di dodici miliardi e mezzo di lire, che nessuna aveva. Fondarono una cooperativa con un solo scopo: raccogliere quella cifra, quota dopo quota, da migliaia di persone. Alla fine del 1998 la soglia fu raggiunta, e l'8 marzo 1999 aprì a Padova il primo sportello di **Banca Etica**. Oggi ha quasi cinquantamila soci.

## La federazione

I nuclei di una città formano una **rete cittadina**; le reti cittadine, una **rete nazionale**; le reti nazionali si collegano fra loro. Ogni decisione si prende al livello più basso possibile. I delegati sono revocabili. Il programma è un testo comune che ogni nucleo può adattare; le modifiche al testo comune le decide la federazione. È l'idea di Proudhon, con le regole di Ostrom e la diffidenza di Luxemburg verso la burocrazia.

Il programma non appartiene a nessun partito, e non è contro i partiti. Qualunque partito, sindacato o associazione può adottarlo. Conta una cosa sola: che nessuno possa usarlo al posto di chi lo pratica.

## Il bilancio della talpa e il calendario

Il **bilancio della talpa** è un foglio da compilare a gennaio e poi ogni tre mesi. Serve a te, non a qualcuno che ti giudica. Ci scrivi: le ore di lavoro non pagate; le ore date al comune; quanta della tua spesa va alle grandi catene, quanta ai piccoli negozi, ai produttori, all'usato; dove stanno conto e risparmi; i debiti per consumi; quanto del reddito va alla casa; le ore di schermo; con quante persone fai almeno un'azione del programma. **Non conta il numero perfetto, conta la direzione**: ogni trimestre un po' più di tempo, di spesa e di denaro che passano dal capitale al comune.

Le stesse misure, sommate, diventano le **misure collettive**: quanti nuclei e quante persone; quante cooperative, GAS e comunità energetiche sono nati; quanto denaro c'è nelle casse comuni; quanti patti si sono attivati; quante leggi sono state proposte, e quante approvate. Ogni anno la federazione pubblica un rapporto, con i successi e soprattutto con gli insuccessi.

| Quando | Che cosa |
|:------------------------------|:----------------------------------------------------------------------|
| Gennaio | Il bilancio della talpa, personale e del nucleo |
| 8 marzo | La giornata della cura divisa |
| 1° maggio | La giornata del tempo |
| Giugno | La festa della terra libera: visite alle cooperative, ai GAS, alle comunità energetiche della zona |
| Ottobre | La settimana della riparazione |
| Fine novembre (Black Friday) | La giornata della spesa altrove |
| Dicembre | I regali di tempo |

: Il calendario dell'anno.

# 15. Fin dove si arriva

## Le quattro fasi

Quante persone servono? Le ricerche danno qualche indicazione, da prendere con prudenza. Dallo studio di Chenoweth e Stephan è nata la cosiddetta **regola del 3,5%**: nessun governo avrebbe resistito a una campagna nonviolenta che abbia mobilitato, nel momento di massima partecipazione, il 3,5% della popolazione. Ma la stessa studiosa avverte che è una tendenza, non una legge. In esperimenti fatti online, una minoranza decisa intorno al **25%** di un gruppo è bastata a rovesciare un'abitudine già stabilita; ma erano esperimenti di laboratorio.

Ne ricaviamo un'**ipotesi di lavoro**, divisa in quattro fasi. Sono ordini di grandezza, non leggi.

| Fase | Quanti, più o meno | Che cosa facciamo | Che cosa fa il sistema |
|:----------------|:-----------------|:-----------------------------------|:--------------------------------|
| **1. Seme** | fino all'1% | nuclei, casse comuni, primi GAS e prime cooperative; si impara e si misura | ignora, o sorride |
| **2. Rete** | dall'1 al 5% | federazione, patti con soglia, prime leggi locali | recupera: etichette verdi, «condivisione» a pagamento |
| **3. Soglia** | dal 10 al 25% in molte comunità | cambiano le abitudini comuni; le leggi nazionali diventano possibili | contrattacca: pressioni, ricatto dell'occupazione, leggi ostili |
| **4. Maggioranza** | oltre la metà in molti luoghi | il comune e il pubblico diventano la via normale per vivere | è costretto a cambiare: orari, proprietà, interi settori |

: Le quattro fasi della rivoluzione silenziosa.

C'è un pericolo, e lo abbiamo già incontrato con Keynes: se tutti togliessero insieme, di colpo, arriverebbe una crisi, e la pagherebbero prima di tutti i lavoratori. Per questo il programma ha **quattro regole di sicurezza**: crescere **per gradi**; **spostare** la spesa, non solo toglierla; **casse comuni** che attutiscono gli urti; **leggi** che sostengono il lavoro e gli investimenti nei beni comuni. Nella quinta parte mettiamo questo pericolo alla prova con i numeri.

Il programma non promette la fine del capitalismo in una data. Il crollo non è prevedibile, e non è desiderabile se arriva prima del nuovo: un sistema che crolla senza un'alternativa già in piedi produce miseria, e la paura spinge verso soluzioni autoritarie. Il programma promette un'altra cosa: **spostare, ogni anno, il confine fra ciò che appartiene al capitale e ciò che appartiene a noi**.

## Due soglie, e la pazienza

Per misurare il cammino servono due parole. La **soglia di efficacia** è il punto in cui un'alternativa diventa abbastanza solida da sostituire davvero il capitale in un settore o in un territorio: una cassa rurale che copre i bisogni di credito di una comunità, una comunità energetica che copre i consumi del paese. La **soglia di massa** è il punto in cui le alternative sono così diffuse da diventare una forza riconosciuta, capace di ottenere leggi che le proteggono e di cambiare il senso comune. Il patto con soglia serve a costruire queste soglie in modo esplicito, e a contarle.

Anche il ritmo conta. Un'erosione **troppo lenta** si esaurisce, viene riassorbita, non arriva mai alla soglia. Un'erosione **troppo rapida** produce la crisi di cui parlava Keynes. Fra le due c'è una strada, che va cercata settore per settore e territorio per territorio, cominciando dove le alternative sono già mature: il credito, il cibo, la formazione, l'energia. Noi la chiamiamo **pazienza strategica**: l'efficacia della trasformazione non si misura in anni, ma in decenni. Pazienza non vuol dire aspettare. Vuol dire tenere la direzione, attraverso le sconfitte, per tutto il tempo che serve.

## Ogni pezzo esiste già

Tutto questo può sembrare un sogno. Ma ogni pezzo del progetto, preso da solo, **funziona già da qualche parte**. Non tutti insieme, non collegati: è questo che manca, ed è questo che il progetto vuole fare.

| Il pezzo del progetto | Dove funziona già |
|:----------------------------|:------------------------------------------------------------------------|
| Il patto con soglia | Addiopizzo, Palermo (dal 2004); Banca Etica (1999); il sito PledgeBank, Regno Unito (2005) |
| Il negozio dei soci | Rochdale, Inghilterra, 1844: ventotto lavoratori aprono un negozio con una carriola di merce |
| Le imprese dei lavoratori | Mondragón, Paesi Baschi: circa 71.000 persone nel 2025; in Italia oltre trecento aziende rilevate dai lavoratori |
| Le cellule piccole | Buurtzorg, Olanda: da 4 infermieri nel 2006 a quasi 10.000 nel 2016, in squadre di dodici, senza dirigenti |
| Comprare insieme | Seikatsu Club, Giappone (dal 1965): oltre 400.000 famiglie; i GAS, nati a Fidenza nel 1994 con quindici famiglie |
| La cassa comune | Le società di mutuo soccorso: in Italia, nel 1904, erano 6.535, con quasi un milione di soci |
| Il credito fra pari | La cassa rurale di Loreggia, 1883: trentadue contadini; oggi le banche di credito cooperativo hanno oltre un milione e mezzo di soci |
| La casa fuori dal mercato | FUCVAM, Uruguay: circa 35.000 famiglie in 760 cooperative; il Mietshäuser Syndikat, Germania: oltre 170 case che non si possono vendere |
| L'energia di chi la usa | Schönau, Germania: genitori che dopo Chernobyl comprano la rete elettrica del paese (1997); ènostra in Italia; oltre 4.800 comunità energetiche |
| Il bene comune che dura | Le Regole d'Ampezzo, Cortina: boschi e pascoli comuni da più di sei secoli |
| Il paese che si salva insieme | Succiso, Appennino reggiano: la cooperativa di comunità che dal 1991 ha riaperto il bar, poi l'alimentari e un agriturismo |

: Ogni pezzo del progetto esiste già.

Diciamo anche il resto, perché un progetto onesto non racconta solo i successi. **Le cooperative falliscono**: nel 2013 è fallita Fagor, la cooperativa da cui era partita Mondragón, e quasi duemila persone hanno perso il posto (in gran parte ricollocate nelle altre cooperative del gruppo). **Le cooperative possono tradirsi**: esistono cooperative false, usate per pagare meno. E **ciò che non si protegge viene comprato**: la Banca Popolare di Sondrio era nata nel 1871 come banca popolare, una testa un voto; una legge del 2015 obbligò le popolari più grandi a diventare società per azioni, e nell'aprile 2026, dopo centocinquantacinque anni, Sondrio ha smesso di esistere, assorbita da un'altra banca. Era sana. È morta quando le hanno tolto la sua protezione. Per questo esiste la regola 8: **blindare il comune**.

# 16. Che cosa ci obiettano

Un progetto che non regge alle obiezioni non regge ai fatti. Ecco le quindici più forti, da sinistra, dal centro e da destra, comprese quelle di Marx stesso. Per ognuna diamo la risposta, e diciamo onestamente **che cosa resta aperto**.

**1. «L'esempio non ha mai cambiato il mondo.»** Lo dicevano Marx ed Engels a chi sperava di cambiare la società con una comunità modello. *Risposta*: il progetto non chiede di imitare un modello; chiede di ritirare la collaborazione in punti precisi, con patti a soglia, organizzazione e leggi. *Resta aperto*: se le soglie non si raggiungono, il progetto resta un insieme di buone pratiche.

**2. «Vi occupate di consumi, non di produzione.»** Ancora Marx: la distribuzione dipende da come si produce. *Risposta*: per questo esiste la regola 1, e la maggior parte delle azioni riguarda il tempo di lavoro, la proprietà, il credito, la casa, la cura. *Resta aperto*: quasi nessuno può cambiare da solo il modo in cui si produce nel suo posto di lavoro; si può fare solo insieme, e lentamente.

**3. «Banche etiche e banche del tempo: è Proudhon.»** Cambiare il denaro lascia intatta la produzione di merci. *Risposta*: il progetto non propone monete alternative, e usa il credito solo per spostare la produzione verso cooperative, energia, case. *Resta aperto*: anche un credito «etico» vive di interessi.

**4. «Le cooperative o diventano imprese come le altre, o muoiono.»** È l'obiezione di Rosa Luxemburg. *Risposta*: blindare il comune. In Italia le cooperative versano il 3% degli utili ai fondi che fanno nascere nuove cooperative, e le loro riserve non si possono dividere fra i soci; servono poi controllo democratico e federazione. E le ricerche dicono che le imprese dei lavoratori non falliscono più delle altre. *Resta aperto*: la concorrenza spinge comunque in basso salari e diritti; e il capitale potrebbe fare dei nostri beni comuni i suoi nuovi territori di conquista.

**5. «Se tutti consumano meno arriva la crisi, e la pagano i lavoratori.»** È la domanda di Keynes. *Risposta*: spostare invece di togliere, gradualità, casse comuni, leggi che sostengono il lavoro; la quinta parte la mette alla prova con i numeri. *Resta aperto*: in qualche luogo e in qualche settore qualcuno perderà il lavoro prima di trovarne un altro; il progetto deve prevederlo e sostenerlo, non negarlo.

**6. «Nessuno si muove per primo.»** È il problema di Olson. *Risposta*: patti con soglia, casse comuni, vantaggi subito. *Resta aperto*: i patti funzionano bene per le azioni piccole; per quelle rischiose servono legami forti, che si costruiscono in anni.

**7. «Si compra la buona coscienza.»** Il filosofo Slavoj Žižek osserva che oggi la critica si vende insieme alla merce. *Risposta*: la regola 7; il progetto non vende niente e misura gli spostamenti reali di tempo, denaro e proprietà. *Resta aperto*: anche il bilancio della talpa può diventare un modo per sentirsi a posto e non cambiare niente.

**8. «È roba da ceto medio.»** Chi segue il sociologo Pierre Bourdieu ricorda che i gusti servono anche a distinguersi; e comprare dal produttore costa tempo e a volte denaro. *Risposta*: chi ha di più fa di più; si comincia dalle azioni che fanno risparmiare; non ci sono liste di cose proibite. *Resta aperto*: chi ha più tempo e più istruzione partecipa più facilmente; il progetto deve controllare con le sue misure di non riprodurre le disuguaglianze che critica.

**9. «Il sistema assorbe tutto.»** Lo dicono Mark Fisher e i sociologi Luc Boltanski ed Ève Chiapello: il capitalismo si serve delle critiche per rinnovarsi. *Risposta*: le blindature della regola 8, e la lezione della «condivisione» diventata un mercato di piattaforme. *Resta aperto*: è una corsa; ogni protezione può essere aggirata da una legge nuova, e per questo serve anche la politica.

**10. «Il potere non si lascia erodere.»** Chi pensa che serva una rottura ricorda che, quando l'erosione diventa una minaccia vera, chi possiede reagisce: leggi ostili, fughe di capitali, repressione. *Risposta*: il progetto non esclude le altre strade, prepara loro il terreno; e dove la porta della legge è aperta, si entra camminando. *Resta aperto*: nessuno sa che cosa succederebbe nelle fasi 3 e 4. È il punto più incerto.

**11. «Senza vincere le elezioni è una goccia nel mare.»** *Risposta*: in parte è vero, e per questo c'è la parte di leggi; ma le riforme senza una società che le vive vengono svuotate. *Resta aperto*: il rapporto fra un movimento diffuso e i partiti è sempre difficile.

**12. «Il capitalismo funziona.»** I difensori del mercato ricordano la crescita del benessere, il calo della povertà estrema nel mondo, la capacità dei prezzi di coordinare, l'innovazione. *Risposta*: il progetto non abolisce il mercato; vuole cambiare chi possiede e chi decide, e togliere al profitto la cura, la casa, l'energia, i dati, dove fa più danni. *Resta aperto*: se le imprese dei lavoratori funzionano, perché sono così rare? Su questo la ricerca non ha detto l'ultima parola.

**13. «Consumare meno impoverisce», oppure «basta la crescita verde».** *Risposta*: il progetto non chiede meno di tutto, ma meno di ciò che serve al profitto e non ai bisogni, e più tempo, cura e beni comuni. *Resta aperto*: quanto la crescita si possa separare dal consumo di risorse è una questione ancora aperta.

**14. «Una rivoluzione nascosta non è democratica.»** *Risposta*: silenziosa non vuol dire segreta; statuti pubblici, contatori pubblici, tutto a viso aperto (regola 10). *Resta aperto*: niente, se la regola viene rispettata. Va controllato che lo sia.

**15. «Si finisce per dare la colpa alle persone.»** *Risposta*: la critica riguarda il sistema, non i singoli; anche Marx, nel *Capitale*, avverte che parla delle persone solo in quanto «personificazioni» di ruoli economici, come il capitalista e il lavoratore. Il progetto non colpevolizza nessuno: lavora con l'organizzazione e con le leggi. *Resta aperto*: il confine fra responsabilità personale e struttura va discusso caso per caso, nei cerchi.

# 17. Terra Libera: il progetto in tasca

Tutto il programma sta in un'app gratuita, **Terra Libera**: «la rivoluzione silenziosa, in tasca». Si apre all'indirizzo **[larivoluzionesilenziosa.github.io](https://larivoluzionesilenziosa.github.io)** e si installa sul telefono come un'app qualsiasi: su Android dal menu del browser («Installa app»), su iPhone da Safari («Aggiungi alla schermata Home»).

È fatta secondo le regole del progetto. **Niente account, niente pubblicità, nessun dato raccolto**: quello che scrivi resta sul tuo telefono. Dopo la prima apertura funziona anche senza rete. Dentro trovi le trentanove azioni nei dieci anelli; gli strumenti per il nucleo, cioè i patti con soglia e il bilancio della talpa; la **mappa della terra libera**, con ricerche pronte per trovare nella tua città GAS, cooperative, comunità energetiche, sindacati, Repair Café (pomeriggi in cui volontari aiutano chiunque a riparare ciò che si è rotto); il calendario dell'anno; e novantanove schede brevi, **«Le idee»**, che spiegano come funziona il capitale, perché lo accettiamo e come si costruisce la terra libera. Accanto all'app c'è il **Diario della Rivoluzione silenziosa**, la guida per costruire una rete nella propria città, che presentiamo nella quarta parte.

::: {.azione titolo="Le dieci mosse per cominciare domani"}
1. **Non regalare ore.** Niente lavoro non pagato, niente messaggi di lavoro fuori orario; fallo insieme ai colleghi.
2. **Iscriviti a un sindacato**, e partecipa.
3. **Le tre domande** prima di ogni acquisto non quotidiano: mi serve? Posso averlo senza comprarlo? Posso comprarlo da chi non vive del lavoro altrui?
4. **Ripara una cosa al mese**, e usa il diritto alla riparazione.
5. **Spegni la pubblicità**: blocco online, niente carte fedeltà, niente notifiche d'acquisto.
6. **Niente rate per consumare.**
7. **Sposta la spesa del cibo** verso un GAS o un produttore diretto.
8. **Chiedi alla tua banca che cosa finanzia**, e valuta di spostare il conto.
9. **Opponiti alla profilazione** a fini di marketing.
10. **Trova quattro persone** e fate il primo cerchio.
:::

Quasi tutte costano zero, molte fanno risparmiare. Ognuna tocca un anello diverso. Da sole sono gesti. Fatte in tanti, e collegate, diventano una forza.

::: {.parte numero="Parte quarta" titolo="Il Diario"}
Una strada in sei tappe, già misurata con le simulazioni. I passi li fate voi, e i numeri li scrivete voi.
:::

# 18. Il Diario della Rivoluzione silenziosa

Un conto è sapere che cosa fare. Un altro è farlo davvero, mese dopo mese, quando le persone arrivano e se ne vanno, i soldi non bastano, il produttore alza i prezzi e il Comune rimanda. Per questo il progetto ha uno strumento pratico: il **Diario della Rivoluzione silenziosa**.

Il Diario è una **guida per realizzare il progetto nella tua città**, un passo alla volta. La strada che propone non è inventata: le tappe, le soglie da raggiungere e i tempi da aspettarsi vengono dalle **simulazioni** di questo libro: trecento storie di una rete in una città, calcolate mese per mese, insieme alle prove sulla cassa comune e sul patto con soglia che trovi nella quinta parte. È una strada già misurata. A voi tocca percorrerla davvero.

## Come i cartelli dei sentieri

Hai presente i cartelli dei sentieri di montagna? Non dicono soltanto dove porta la strada. Dicono anche **quanto tempo ci vuole**: «rifugio, 2 ore e 30». Quel tempo è stato misurato su un camminatore normale. Chi va più piano non ha sbagliato strada. Chi corre troppo rischia di non arrivare.

Il Diario funziona così. Ogni tappa ha i suoi traguardi, e accanto ai vostri numeri mostra dove arriva, di solito, una **rete curata**: una rete condotta con cura, che rende i conti, fa festa e forma persone. Nelle simulazioni è quella che va più lontano. Per voi è un termine di paragone, non una gara e non una scadenza.

C'è però una differenza importante rispetto a una simulazione. Nel Diario **niente succede per caso**: i numeri li scrivete voi, dalla vostra esperienza, alla fine di ogni mese. E **il mese lo chiudete voi**, quando è finito davvero. Il Diario non tira a indovinare: decide la realtà. Così vi risparmia la fatica più grande, quella di capire ogni volta a che punto siete e che cosa viene dopo, mentre vi guida verso la meta.

## Le sei tappe, e gli enti a cui ci si aggancia

La strada ha sei livelli. Ogni livello chiede alcune cose precise, e per farle bisogna **agganciarsi a un ente reale**: un gruppo di acquisto solidale, una banca cooperativa, un'associazione, una comunità energetica, una cooperativa sociale, il Comune. Il Diario lo dice sempre, con un'etichetta colorata accanto a ogni passo, perché sapere con chi si sta trattando è metà del lavoro. Ogni livello chiede anche un po' più di **fiducia**, da 3 a 8 su una scala da 0 a 10: ne parliamo fra poco.

| Livello | Che cosa serve | Con chi ci si aggancia | Rete curata |
|:-----------------------|:-----------------------------------------------|:--------------------------------------|:---------------|
| **1. Il nucleo** | una cassa comune; un primo produttore, o un GAS che c'è già; la prima distribuzione, con il risparmio scritto | il **nucleo** stesso, per la cassa; un **GAS** e un'azienda agricola della zona | 3 mesi |
| **2. I nuclei del quartiere** | 3 nuclei e 40 persone; un nucleo nato dalla divisione di un altro; una festa con almeno 15 persone; tre numeri del bollettino | una **sala**: parrocchia, circolo, biblioteca | 3 anni |
| **3. La cassa e il credito** | 300 persone; una cassa comune di almeno 1.500 euro; il conto della rete in una banca cooperativa; un primo aiuto, o un prestito accompagnato | una **banca cooperativa**: BCC, Banca Etica o MAG | 6 anni |
| **4. La rete cittadina** | 1.500 persone; la federazione dei nuclei, con delegati revocabili; un ente giuridico | un'**associazione di promozione sociale**, una **società di mutuo soccorso** o una **cooperativa** | 11 anni |
| **5. I servizi** | 3.000 persone; una comunità energetica; un contratto collettivo dell'energia, con un patto con soglia; uno sportello o un servizio di cura | una **comunità energetica rinnovabile**; un **fornitore di energia**; una **cooperativa sociale** | 14 anni |
| **6. Il riconoscimento** | 5.000 persone, il 2% della città; un patto con il Comune; una fondazione; pochi abbandoni; almeno quattro persone su dieci dentro i nuclei | il **Comune**; una **fondazione di comunità** | 18 anni |

: I sei livelli del Diario. Le persone valgono per una città di 250.000 abitanti: nel Diario sono proporzionali agli abitanti del vostro comune. L'ultima colonna dice quando la rete curata, nelle simulazioni, completa di solito il livello.

Facciamo tre esempi, per vedere come il Diario rende chiaro l'aggancio.

**Il primo produttore.** L'etichetta verde dice **GAS**. Il vostro nucleo comincia a comprare come un gruppo di acquisto solidale, cioè insieme e direttamente da chi coltiva; oppure entra in un GAS che esiste già nella vostra città. Il Diario spiega che cosa fare (cercare un'azienda agricola vicina, chiedere prezzi, ordine minimo, giorno di consegna), quando il passo si può dire fatto (quando c'è l'accordo per il primo ordine) e quale legge lo permette.

**Il conto.** L'etichetta blu dice **Banca**, e il Diario propone tre strade: una banca di credito cooperativo del territorio, che per legge lavora soprattutto con i soci e nella sua zona; Banca Etica; oppure una mutua per l'autogestione, la MAG, se nella vostra regione ne opera una.

**L'energia.** Al quinto livello le etichette dell'energia sono due, **CER** ed **Energia**, e il Diario le tiene distinte. La **comunità energetica rinnovabile** è un ente nuovo, con i suoi soci, che produce e condivide energia pulita. Il **contratto collettivo** è un accordo con un fornitore di luce e gas, scelto insieme, a cui si passa tutti insieme solo se si raggiunge la soglia.

Toccando l'etichetta di un ente si apre la sua scheda: che cos'è, che cosa fa, che cosa non può fare, quale legge lo regola. Un pulsante cerca su una mappa gli enti di quel tipo nella vostra città: GAS, banche di credito cooperativo, comunità energetiche, cooperative sociali, centri di servizio per il volontariato. Prima di affidarvi a un posto trovato in rete, però, guardate sempre chi lo gestisce.

## Un mese nel Diario

Il Diario si apre dal browser, anche sul telefono, a questo indirizzo:

\begin{center}\textbf{\href{https://larivoluzionesilenziosa.github.io/diario.html}{larivoluzionesilenziosa.github.io/diario.html}}\end{center}

All'inizio chiede poche cose: il nome del gruppo, la città, quanti abitanti ha, il primo mese, da dove partite. Bastano cinque persone.

Poi ogni mese ha tre momenti.

**Durante il mese: «Da fare».** In alto c'è il livello in cui siete, con le condizioni che mancano e, per ognuna, un consiglio. Sotto ci sono le azioni del mese, da segnare quando le fate davvero: gli incontri dei nuclei (il cerchio, i conti, le decisioni, la festa), il porta a porta, il rendiconto ogni sei mesi, il bollettino, la festa della terra libera, la formazione dei facilitatori, la divisione di un nucleo cresciuto troppo. Infine ci sono i **passi**, ognuno con la sua etichetta: li segnate come «avviati» quando cominciano e come «fatti» quando lo sono. Il Diario ricorda anche il calendario del programma: a gennaio il bilancio della talpa, a giugno la festa, a fine novembre la giornata della spesa altrove.

**Alla fine del mese: «I numeri».** Scrivete i numeri veri: quante persone ci sono nei nuclei, quanti nuclei, chi se n'è andato, quanti usano un servizio della rete senza far parte di un nucleo, quanto c'è nella cassa della rete e nella cassa comune. Segnate anche che cosa è successo: un socio aiutato, una critica che ha avuto risposta oppure no, una lite non risolta, una banca che ha fatto offerte ai vostri soci, un avviso del Comune. Poi premete **«Chiudi il mese»**. Se le condizioni del livello sono tutte vere, il livello è completato e si apre il successivo.

**Quando volete: il «Cruscotto».** I grafici mostrano come cambiano, mese per mese, le persone, le due casse, la fiducia e gli abbandoni. Accanto alle vostre persone c'è una linea tratteggiata: la rete curata delle simulazioni. Se siete sotto, non vuol dire che state sbagliando; vuol dire che conviene chiedersi perché.

## La fiducia, misurata con le prove

Il Diario tiene un numero che nessuno può misurare direttamente: la **fiducia** che la rete si è guadagnata nel quartiere, da 0 a 10. Parte da 4, e la stima con le stesse regole delle simulazioni, applicate a ciò che è successo davvero.

- Sale di un punto con il **rendiconto** ogni sei mesi, e scende di uno se il rendiconto salta.
- Sale con la **prima festa riuscita**, cioè con almeno quindici persone, e poi con una festa riuscita ogni anno.
- Sale con ogni **traguardo che tutti possono verificare**: la prima distribuzione con il risparmio scritto, il primo aiuto, l'ente giuridico, la comunità energetica, il contratto collettivo dell'energia, il patto con il Comune.
- Sale o scende con ciò che succede: un socio aiutato, un giornale che racconta la rete, una critica rimasta senza risposta, una lite che non si risolve.

Se la vostra impressione è diversa, la potete correggere di un punto. Sotto 4 il Diario vi avverte: nelle simulazioni, con così poca fiducia, i passi con le istituzioni si bloccano e le persone se ne vanno di più. È l'idea di Elinor Ostrom tradotta in un numero: la fiducia non si chiede, si dimostra, con i conti in chiaro.

## Gli avvisi, e ciò che non si può fare

Il Diario avvisa quando qualcosa non va, e gli avvisi vengono dalle simulazioni e dalle regole del programma: è il mese del rendiconto; la cassa è scesa sotto la riserva di tre mesi di spese; i nuclei hanno in media più di ventiquattro persone, ed è ora di dividerli; meno di quattro persone su dieci sono dentro un nucleo, e la rete rischia di diventare un «guscio vuoto», con molti iscritti e pochi partecipanti; gli incontri saltano da due mesi; la rete cresce troppo in fretta, ed è meglio fermarsi un mese a curare chi è appena arrivato.

E come tutto il progetto, il Diario **non propone ciò che la legge non permette**. In fondo ai passi c'è l'elenco di ciò che non si può fare, con il perché: fondare una banca (servono milioni di euro e l'autorizzazione della Banca centrale europea); far prestare denaro alla cassa comune come se fosse una banca (può dare aiuti, ma prestare in modo professionale è un'attività riservata); chiedere gli incentivi di una comunità energetica per case che stanno sotto cabine diverse della rete elettrica; aprire uno sportello per conto del Comune senza un avviso pubblico; fare azioni nascoste o ingannevoli.

::: {.limite titolo="Che cosa il Diario non fa"}
Il Diario **non decide al posto vostro**: indica una strada e la misura, ma le scelte restano del nucleo. I suoi numeri valgono quanto quelli che scrivete. La rete curata è un termine di paragone, non un obiettivo: una città vera non è la media di trecento storie simulate. Nei comuni sotto i 50.000 abitanti le soglie di persone hanno un minimo e non sono ancora tarate. E dove ci sono di mezzo soldi, contratti o debiti, il Diario indica direzioni, non consigli personali: prima di decidere, parlatene con un sindacato, un patronato o un consulente indipendente.
:::

Il Diario segue le regole dell'app Terra Libera: **niente account, niente pubblicità, nessun dato mandato a nessuno**. I numeri del gruppo restano nel telefono o nel computer di chi lo usa. Per non perderlo, o per passarlo a un altro membro del nucleo, si scarica in un file e si ricarica quando serve. E se un mese è stato chiuso troppo in fretta, si può riaprire e correggere.

# 19. Una strada già misurata

Da dove vengono le tappe del Diario, le sue soglie, i suoi tempi? Da un **modello**: una descrizione semplificata di come cresce una rete in una città, scritta in un programma che la fa vivere mese per mese. Lo stesso modello, nella quinta parte, ci servirà per capire quanto in fretta il progetto potrebbe diffondersi in tutta Italia.

## Il modello della città

La scena è una città di **250.000 abitanti**, una delle tante città medie italiane. All'inizio ci sono **dieci persone**: il primo nucleo. Ogni mese entrano le quote dei soci, e una parte va nella cassa comune. Chi conduce la rete ha poco tempo, e lo spende in azioni: il porta a porta, il bollettino, la festa, il rendiconto, la formazione dei facilitatori, l'avvio dei progetti con gli enti reali. Poi la città risponde. Arrivano persone nuove. Arrivano **eventi** da fuori: un giornalista, un socio che perde il lavoro, una banca che fa offerte ai soci, le elezioni comunali. Arrivano **ostacoli** da dentro: una riunione che va male, qualcuno che chiede «perché la mia quota deve aiutare gli altri?». Quando arrivano lo decide il caso, come in un'estrazione a sorte. E ogni mese **qualcuno se ne va**.

Il modello ha tre regole di fondo.

**A moltiplicarsi è il nucleo.** Non è chi conduce la rete a portare le persone: è ogni nucleo, per conto suo. Un nucleo di dieci persone ne porta in media circa una ogni tre mesi; uno di trenta, circa il doppio. Così due nuclei da quindici crescono più in fretta di un nucleo da trenta. Per questo, quando un nucleo supera le 24-30 persone, conviene dividerlo. Ma per dividerlo serve un **facilitatore**, cioè una persona formata per avviare il nucleo nuovo. Chi non forma persone, a un certo punto si ferma.

**La fiducia è il vero capitale.** Sale con i traguardi che tutti possono verificare, con i rendiconti, con la festa dell'anno; scende quando il rendiconto salta o una critica resta senza risposta. Con molta fiducia la rete cresce di più; con poca, cresce meno, e i progetti con le istituzioni si bloccano. A zero, la rete si scioglie.

**Chi entra può uscire.** Ogni anno se ne va circa una persona nuova su sei, e meno fra chi c'è da più tempo. Se la rete cresce troppo in fretta per tre mesi di fila, arriva il **consolidamento**: un periodo in cui si recluta meno, la fiducia cala e gli abbandoni crescono. È l'avvertimento di Keynes, tradotto sul piano del gruppo: anche la crescita ha un ritmo giusto.

Come il Diario, il modello **non racconta favole**. Ogni regola porta un'etichetta che dice da dove viene: dalle idee spiegate nella seconda parte, dal programma, da una legge o da un fatto documentato, oppure dal modello stesso, quando è un numero scelto per farlo funzionare (per esempio quante persone porta in media un nucleo). Questi numeri **non sono mai presentati come dati veri**. E il modello non permette ciò che la realtà non permette: è lo stesso elenco che trovi nel Diario.

## Tre modi di condurre una rete

Per capire che cosa succede facendo le cose in modi diversi, abbiamo simulato tre strategie, che usano le stesse azioni di chi conduce una rete vera.

- La **rete curata** presenta il rendiconto ogni sei mesi, fa la festa ogni anno, forma facilitatori con regolarità, divide i nuclei presto, prende una persona pagata solo quando i conti lo permettono, risponde alle critiche.
- La **rete media** fa le stesse cose, ma meno: qualche rendiconto salta, la festa è ogni due anni, i facilitatori si formano solo quando servono, i progetti partono in ritardo.
- La **rete frettolosa** bussa a tutte le porte che può, ma non presenta mai i conti, non risponde alle critiche e forma un solo facilitatore.

Per ognuna abbiamo calcolato **trecento storie, lunghe trent'anni**, ognuna con un'estrazione a sorte diversa.

| Dopo | Rete curata | Rete media |
|:------------------|--------------------:|--------------------:|
| 3 anni | 70 | 92 |
| 5 anni | 180 | 200 |
| 10 anni | 1.055 | 820 |
| 20 anni | 6.040 | 3.970 |
| 30 anni | 7.870 | 6.190 |

: Le persone coinvolte nella rete (valore mediano di 300 storie simulate). La rete frettolosa non compare: si scioglie in tutte le storie, di solito dopo un anno e mezzo.

![Le persone coinvolte nelle 300 storie di ogni strategia. La linea è il valore mediano; la fascia chiara contiene otto storie su dieci. La scala verticale cresce per multipli di dieci.](fig/fig_rete.pdf){width=100%}

## Una storia simulata, raccontata

Prima delle lezioni, una storia. Non è una storia vera: è una delle trecento storie simulate della rete curata, raccontata come se fosse il suo diario. Ogni storia ha un numero di partenza per le sue estrazioni a sorte, il **seme**: questa è la storia numero 1000, e chiunque può rifarla identica.

**Il primo anno.** Nel primo mese il nucleo apre la cassa comune e cerca un produttore. Il primo chiede un ordine minimo troppo alto; il secondo, il mese dopo, va bene. Nel secondo mese un socio perde il lavoro e chiede aiuto, **ma la cassa è quasi vuota: non si riesce ad aiutarlo**. Nel terzo mese arriva la prima distribuzione di cibo, con il risparmio registrato: il primo livello è fatto. Ma due soci litigano, e la lite non si risolve. Le prime feste sono piccole: dieci persone, poi dodici, poi sette. Al nono mese il nucleo, cresciuto, si divide in due. Al decimo un socio anziano si ammala, e la rete organizza visite e aiuto: la fiducia sale.

**Gli anni lenti.** Per quasi tre anni la rete cresce piano: una quarantina di persone dopo un anno, una sessantina dopo due. Bollettino ogni mese, rendiconto ogni sei, feste che non arrivano mai a quindici persone, finché al ventiduesimo mese una festa ci arriva. Al trentaduesimo mese il secondo livello è fatto. Poi il conto si sposta in una banca di credito cooperativo del territorio, e al trentasettesimo mese la cassa comune dà il suo **primo aiuto**: 300 euro, un contributo e non un prestito. Cinque mesi dopo un altro socio perde il lavoro, e questa volta la cassa c'è. Intanto arrivano i colpi: un produttore che non consegna, e più avanti una banca che fa offerte mirate ai soci per portarseli via.

**La rete cittadina.** Dopo cinque anni i nuclei cominciano a dividersi uno dopo l'altro, grazie ai facilitatori formati per tempo, e ne nascono anche in altri quartieri. Al settimo anno le persone sono 320, la cassa comune ha 2.600 euro, e il terzo livello è fatto. Nasce la federazione cittadina, con delegati revocabili. La forma giuridica, un'associazione di promozione sociale, richiede tre tentativi, perché mancano documenti. Ogni tanto un socio protesta: «perché la mia quota aiuta altri?»; altri dicono: «siete diventati troppo burocratici». Le elezioni comunali fanno slittare una trattativa. Un consigliere chiede un incontro. Dopo dieci anni le persone sono 835, in 46 nuclei.

**La rete diventa visibile.** Dopo dodici anni, con più di 1.500 persone, la rete entra nella fase 2, e il modello lo segnala: **il capitale non la ignora più, «recupera»**. La rete lancia insieme tre progetti: una comunità energetica con il Comune, uno sportello di aiuto con una cooperativa sociale e un **patto con soglia** per un contratto collettivo dell'energia. Il patto chiede 151 adesioni: ne arrivano 319, e si parte tutti insieme. Quando il prezzo dell'energia sale, il risparmio si vede, e la fiducia cresce. Un giornale nazionale racconta la rete. Poi arrivano le contromosse: una piattaforma di «condivisione» a pagamento, il supermercato che lancia la sua linea «a chilometro zero», un fornitore che fa un'«offerta verde» agli aderenti. La rete risponde portando le persone a visitare i produttori e spiegando la differenza.

**Il riconoscimento.** Dopo quindici anni arriva il patto con il Comune, e la rete costituisce una sua fondazione. Dentro la rete si discute, a volte aspramente: «dobbiamo collaborare con il Comune?». Dopo diciotto anni e tre mesi le persone sono **5.033**, in 274 nuclei, con una cassa comune di circa 60.000 euro: **il sesto livello è fatto**. A quel punto anche il Diario scrive: «la rete è riconosciuta, sostenibile e si replica». Alla festa di quell'anno ci sono più di seicento persone.

In questa storia non c'è nessun colpo di genio. C'è una cosa sola, ripetuta per diciotto anni: **fare bene le cose piccole**, rendere i conti, rispondere alle critiche, formare persone, fare festa.

## Cinque lezioni

**1. Si può fare.** La rete curata arriva a 5.000 persone, il 2% della città, in circa **diciotto anni**: nel 95% delle storie entro i vent'anni, e in tutte entro i trenta. **Non si scioglie mai**: in trecento storie, nemmeno una volta. Dopo vent'anni ha circa 340 nuclei e una cassa comune di circa 90.000 euro. Il cammino ha le sue tappe, e sono quelle del Diario: il primo livello si completa in pochi mesi, il secondo in circa tre anni, il terzo in sei, la rete cittadina in undici, i servizi in quattordici.

**2. La cura batte il volume.** Nei primi anni la rete media ha **più** persone della rete curata: 92 contro 70 dopo tre anni. Sembra in vantaggio, perché non spende tempo a formare persone e a rendere i conti. Ma dopo vent'anni ha circa 4.000 persone contro 6.000, e il traguardo dei 5.000 lo raggiunge di solito dopo circa ventiquattro anni. E in sei storie su cento, entro vent'anni, la rete media si scioglie. Ciò che sembra tempo perso (il rendiconto, la festa, la formazione) è ciò che fa durare la rete.

**3. La fretta uccide.** La rete frettolosa si scioglie **sempre**, di solito entro due anni. Non per mancanza di persone: per mancanza di fiducia. E c'è di più. Abbiamo provato anche a far arrivare persone nuove molto più in fretta, fino a trenta volte di più: in tre o in cinque anni la rete curata **non arriva in fondo** in nessuna delle cento storie provate. Le tappe hanno i loro tempi, perché un ente giuridico non si costituisce in una settimana, e una comunità energetica nemmeno. E quando una rete cresce troppo in fretta, quasi tutti sono nuovi, i nuovi se ne vanno più facilmente, e la fiducia si consuma. La crescita sana ha il passo di chi impara.

**4. La fiducia si costruisce con i conti in chiaro.** Le mosse che portano in fondo sono quelle che Elinor Ostrom avrebbe riconosciuto: regole chiare, controlli fatti dai soci, conti visibili a tutti, liti risolte presto. E quelle che Spinoza avrebbe approvato: la festa, che aumenta la gioia e la voglia di fare insieme.

**5. Ci vuole una generazione.** Il Diario lo dice fin dal primo giorno: in tre anni una rete ben condotta mette insieme circa settanta persone; il riconoscimento arriva verso i diciotto anni. Non è una cattiva notizia. È la notizia che permette di non scoraggiarsi: **chi sa quanto è lunga la strada non si ferma al primo chilometro**.

::: {.limite titolo="Che cosa le simulazioni non possono dimostrare"}
Le simulazioni dimostrano che le regole del progetto **stanno in piedi insieme**: che una rete costruita così può crescere, reggere i conti e durare. Non dimostrano che la realtà andrà così. Molti numeri del modello sono **scelte**, che si possono tarare. La velocità di crescita, per esempio, è stata fissata in modo che una rete curata arrivi a 5.000 persone in circa diciotto anni, perché è prudente pensare che nessuna rete di questo tipo ci sia riuscita in meno di dieci (un'ipotesi ancora da documentare). E le tre strategie seguono regole fisse: un gruppo vero può fare meglio, o peggio. Per questo il Diario mette i vostri numeri veri accanto a quelli simulati, e per questo, nella quinta parte, usiamo anche **i dati veri dell'Italia**.
:::

Accanto ai passi e alle azioni del Diario, un pulsante spiega da quale idea vengono: Olson per il patto con soglia, Ostrom per la cassa comune e il rendiconto, Kropotkin per il socio che chiede aiuto, Keynes per la crescita troppo rapida, Scott per la federazione che non deve diventare burocrazia, Marx per il primo produttore. Usarlo è il modo più semplice per fare il progetto **con le mani**: un passo al mese, insieme, sapendo dove porta la strada.

::: {.parte numero="Parte quinta" titolo="La prova dei numeri"}
Una ricerca scritta come un articolo scientifico. Domanda: con i dati dell'Italia di oggi, il progetto sta in piedi?
:::

# 20. La rivoluzione silenziosa è fattibile? Cinque prove con i dati italiani

Questa parte è scritta come si scrivono le ricerche scientifiche: prima la domanda, poi il metodo, poi i risultati, poi i limiti. Non serve essere esperti per leggerla. Ogni parola tecnica è spiegata la prima volta che compare. E ogni numero viene da un calcolo che chiunque può rifare: i programmi usati stanno nei file sorgente del libro, che si scaricano gratis, e i loro «dadi» sono fissati, così chi li rifà ottiene esattamente gli stessi risultati.

::: {.riassunto}
**Domanda.** Se un numero crescente di persone facesse davvero le azioni del programma, nell'Italia del 2025-2026, il progetto starebbe in piedi?

**Metodo.** Cinque prove, ognuna con una domanda sola: **conviene** a chi entra? La cassa comune **regge** nei momenti brutti? La rete **cresce** abbastanza, in una città e in Italia? Il patto con soglia **sblocca** le persone che aspettano? Il progetto **non fa danni** all'economia, come temeva Keynes? Usiamo i dati ufficiali dell'istituto di statistica (ISTAT), dell'istituto della previdenza (INPS) e della Banca d'Italia, la diffusione reale dei gruppi di acquisto solidale, il modello della rete in una città presentato nella quarta parte e migliaia di simulazioni con ipotesi dichiarate.

**Risultati.** (1) Una famiglia media che fa le azioni con un effetto sui soldi ci guadagna circa **240 euro l'anno**, e ci guadagna in 98-99 casi su 100. (2) Una cassa comune di dieci persone che versano 15 euro al mese può promettere 400 euro a chi perde il lavoro con un rischio di non farcela inferiore all'1% in dieci anni; federando le casse, a parità di quota, l'aiuto sicuro sale a circa **1.100 euro**. (3) Una rete curata arriva all'1% della sua città in circa **14 anni**; l'Italia arriva all'1% in **23-32 anni**, secondo la velocità con cui il progetto si diffonde. (4) Il patto con soglia **raddoppia** le comunità in cui un'azione facile si diffonde; per le azioni rischiose funziona solo **dopo** la protezione. (5) Anche con 2 milioni di famiglie coinvolte e nel caso peggiore, la spesa che sparisce resta **sotto lo 0,1% del PIL**, cioè della ricchezza prodotta in Italia in un anno; e cambia di anno in anno di molto meno.

**Conclusione.** Con ipotesi prudenti e dichiarate, il progetto supera tutte e cinque le prove. Il suo prezzo non sono i soldi: è il **tempo**. Serve una generazione.
:::

## 1. La domanda

Diciamo che il progetto è **fattibile** se supera cinque prove insieme.

1. **Conviene.** Chi entra non ci rimette soldi, almeno nella maggior parte dei casi. Un progetto che chiede sacrifici a chi ha poco non cresce, e non è giusto (regola 9).
2. **Regge.** La cassa comune, che toglie la paura (regola 5), non fallisce quando arrivano i momenti brutti: una crisi, molti licenziamenti insieme.
3. **Cresce.** La rete arriva alle soglie delle fasi 1 e 2 (l'1% e poi qualche punto percentuale della popolazione) in tempi umani: entro la vita di una generazione.
4. **Si sblocca.** Il patto con soglia aiuta davvero le persone che aspettano gli altri, come diceva Olson.
5. **Non fa danni.** Spostare la spesa non provoca una crisi che colpisce i più deboli, come temeva Keynes.

Non proviamo a dimostrare che il capitalismo finirà, né quando. Le fasi 3 e 4, quelle in cui il sistema contrattacca, restano **fuori** da questa ricerca: nessun modello onesto può dire come reagirebbero le grandi imprese e i governi. Proviamo una cosa più modesta e più utile: se **la prima metà del cammino** si può percorrere davvero.

## 2. Metodo e dati

### Dati e ipotesi, sempre separati

Ogni calcolo usa due tipi di numeri. I **dati** vengono da fonti ufficiali o documentate. Le **ipotesi** sono numeri che nessuno conosce con certezza, per esempio quanto una famiglia riduce davvero gli acquisti inutili. Per ogni ipotesi diamo tre valori: **bassa, centrale, alta**.

| Dato | Valore | Fonte |
|:--------------------------------------------|:-----------------------------|:---------------------------|
| Residenti in Italia, 1° gennaio 2026 | 58.943.000 | ISTAT |
| Famiglie | 26,6 milioni | ISTAT |
| Spesa media di una famiglia, 2025 | 2.782 € al mese, di cui 552 € per mangiare | ISTAT |
| Prodotto interno lordo (PIL), 2025 | 2.265 miliardi di € | ISTAT |
| Spesa delle famiglie in tutta Italia, 2025 | 1.288 miliardi di € | ISTAT |
| Occupati, fine 2025 | 24,1 milioni | ISTAT |
| Rapporti di lavoro finiti nel 2025 | 7,7 milioni | INPS |
| Indennità di disoccupazione pagate nel 2025 | 2,04 milioni, su 19 milioni di dipendenti | INPS e ISTAT |
| Nuovi prestiti per consumi, 2025 | 55,3 miliardi di € | Banca d'Italia |
| Costo dei prestiti per consumi (TAEG), 2026 | dall'8,3% al 10,8% | Banca d'Italia e rilevazioni di mercato |
| Gruppi di acquisto solidale in Italia | 1 (1994), 15 (1997), 28 (1999), 200 (2005), 900 (2012), 987 (2014) | rassegne pubblicate nel 2013 e nel 2015 |
| Società di mutuo soccorso | 82 nel 1848; 6.535 nel 1904, con 926.027 soci | statistiche ufficiali del Regno d'Italia |

: I principali dati usati.

| Ipotesi | Bassa | Centrale | Alta |
|:-------------------------------------------------------|---------------:|---------------:|---------------:|
| Riduzione degli acquisti di oggetti non quotidiani | 5% | 12% | 25% |
| Parte del risparmio rispesa in riparazioni, usato, noleggio | 15% | 30% | 45% |
| Parte dei prestiti per consumi evitabile risparmiando prima | 25% | 45% | 65% |
| Guadagno di una famiglia da una comunità energetica | 40 € | 70 € | 150 € |
| Parte della spesa per mangiare spostata su GAS e produttori | 15% | 25% | 40% |
| Differenza di prezzo nel GAS (più = costa di più) | −8% | +2% | +12% |
| Servizi del sindacato agli iscritti, in euro l'anno | 0 | 30 | 60 |
| Quota del sindacato, famiglia media, in euro l'anno | 150 | 220 | 300 |
| Probabilità che un socio della cassa perda il lavoro in un anno | 4% | 6,5% | 11% |
| Parte dei risparmi che torna nell'economia (casse, cooperative, energia) | 0% | 50% | — |

: Le ipotesi principali, con i loro tre valori.

### Tirare i dadi migliaia di volte

Per capire che cosa succede quando le ipotesi sono incerte usiamo un metodo che si chiama **Monte Carlo**, dal nome della città dei casinò. L'idea è semplice: invece di fare un calcolo solo con i valori centrali, lo rifacciamo decine di migliaia di volte, ogni volta con valori estratti a caso fra il basso e l'alto (più spesso vicino al centrale). Così non otteniamo un numero solo, ma **tutti i risultati possibili**, e sappiamo quanto sono probabili.

Dei risultati diamo sempre la **mediana**, cioè il valore che sta nel mezzo (metà dei casi sta sopra, metà sotto), e la **fascia degli otto casi su dieci**: si tolgono il 10% dei casi più fortunati e il 10% più sfortunati, e si guarda fra quali valori sta il resto. Diamo anche il caso **«tutto storto»**: tutte le ipotesi al loro valore peggiore nello stesso momento. È un caso quasi impossibile, ma è utile sapere dove sta il fondo.

### Gli strumenti

Le prove sono programmi scritti in Python. La prova 3 usa anche il modello della città, scritto in JavaScript, con le sue regole così come sono, senza ritoccarle per ottenere risultati migliori. Programmi, dati e figure sono raccolti nei file sorgente di questo libro: l'indirizzo per scaricarli è in fondo al libro, in «Per continuare».

## 3. Risultati

### Prova 1. Conviene? Il conto di una famiglia

**Che cosa abbiamo fatto.** Abbiamo preso la famiglia media italiana del 2025 e le azioni del programma che hanno un effetto sui soldi: comprare meno oggetti che non servono, riparare, condividere (A9, A11, A12, A13); il gruppo di acquisto (A10); niente debiti per consumare (A17); la comunità energetica (A24); il sindacato (A3); la cassa comune (A18); il conto in una banca cooperativa (A16).

Gli **oggetti non quotidiani** li abbiamo ricavati dalle voci di spesa dell'ISTAT: tutto l'abbigliamento, il 70% di mobili e articoli per la casa, metà della spesa per svago e cultura, il 30% di quella per telefoni e informazione e per la cura della persona. Fanno **3.587 euro l'anno** per la famiglia media. Gli **interessi**: nel 2025 sono stati prestati 55,3 miliardi per consumi; con un costo medio del 9% e prestiti di quattro anni, fanno in media **468 euro l'anno di interessi per famiglia** (molte famiglie non ne pagano, altre molti di più).

Per la comunità energetica usiamo 70 euro l'anno, vicino alle stime di mercato del 2026 per una famiglia che non ha pannelli (60-80 euro).

Abbiamo fatto il conto per tre famiglie: la **famiglia media**; una **famiglia con poco**, che spende la metà in oggetti, paga una quota sindacale più bassa e versa 5 euro al mese nella cassa comune; un **pensionato**, che paga la quota dei pensionati e versa 10 euro al mese. Per ognuna, 40.000 estrazioni.

![Il conto di un anno per la famiglia media, con i valori centrali delle ipotesi. In verde ciò che si guadagna, in arancio ciò che costa.](fig/fig_famiglia.pdf){width=100%}

**Che cosa è uscito.** Con i valori centrali, la famiglia media **guadagna 239 euro l'anno**. I guadagni maggiori sono i 301 euro di oggetti non comprati (già tolto ciò che si spende in riparazioni e usato) e i 210 euro di interessi non pagati. Il costo maggiore è la quota del sindacato, 220 euro. Anche la cassa comune costa: 180 euro di quote, meno i 60 euro che in media un socio riceve come aiuto, fanno 120 euro. Ma è un costo che compra una cosa preziosa: **la sicurezza**.

| | Famiglia media | Famiglia con poco | Pensionato |
|:----------------------------------------|--------------------:|--------------------:|--------------------:|
| Saldo dell'anno, valori centrali | +239 € | +237 € | +135 € |
| Saldo mediano delle estrazioni | +291 € | +273 € | +168 € |
| Otto casi su dieci stanno fra | +115 e +485 € | +173 e +379 € | +80 e +263 € |
| Probabilità di guadagnarci | 98,6% | oltre il 99,9% | 99,5% |
| Se tutto va storto insieme | −512 € | −201 € | −256 € |
| Se tutto va bene insieme | +1.106 € | +741 € | +596 € |
| Riduzione degli acquisti che basta per non rimetterci | 2,5% | nessuna | 0,1% |

: Prova 1. Il saldo di un anno, per tre famiglie.

Tre cose colpiscono. La prima: **la famiglia con poco guadagna quasi quanto la famiglia media**, e ci guadagna anche senza ridurre gli acquisti, perché le sue quote sono più basse e la comunità energetica e gli interessi evitati pesano di più sul suo bilancio. La seconda: per non rimetterci, alla famiglia media basta comprare **il 2,5% in meno** di oggetti non quotidiani: circa 90 euro in un anno, un paio di scarpe. La terza: il caso «tutto storto» esiste, ed è negativo. Succede se tutto va male insieme: si riduce poco, il GAS costa di più, la quota sindacale è alta, la comunità energetica rende poco. È un caso rarissimo, ma dice una cosa vera: **per qualcuno, all'inizio, il programma può costare**. Per questo si comincia dalle azioni che fanno risparmiare, e chi ha di più fa di più.

C'è poi **il tempo**. Le azioni costano tempo: un incontro di tre ore al mese fa 36 ore l'anno, i turni del GAS circa 18. Ma ne restituiscono: venti minuti di schermo in meno al giorno fanno 122 ore l'anno; mezz'ora di lavoro non pagato in meno alla settimana, altre 23. Sono ipotesi, non dati: ma dicono che anche in ore, probabilmente, il conto torna.

Questi conti sono medie. Non sono consigli finanziari personali: per decisioni su soldi e debiti vale la regola del libro, cioè parlarne con un sindacato, un patronato o un consulente indipendente.

### Prova 2. Regge? La cassa comune nei momenti brutti

**Che cosa abbiamo fatto.** Abbiamo simulato, mese per mese per dieci anni, una cassa comune in cui ogni socio versa **15 euro al mese**, circa l'1% di uno stipendio di 1.500 euro. Il 5% va in spese di gestione. I primi aiuti si danno dopo sei mesi. Ogni mese, a caso, succedono cose ai soci:

- qualcuno **perde il lavoro**. Abbiamo stimato la probabilità dai dati: nel 2025 le indennità di disoccupazione sono state 2,04 milioni su 19 milioni di dipendenti, cioè quasi l'11% l'anno; pesando una cassa in cui ci sono anche autonomi, pensionati e studenti, fa **6,5% l'anno per socio**. A chi perde il lavoro la cassa dà un **aiuto ponte di 400 euro**, in attesa della prima indennità;
- qualcuno **sciopera** e la cassa gli paga la giornata (50 euro); qualcuno ha **un'emergenza** (salute, casa, un guasto: 300 euro); qualcuno ha bisogno di **un avvocato** (250 euro);
- ogni tanto arriva **una recessione**: in media una ogni otto anni, lunga due anni. In recessione le perdite di lavoro raddoppiano e le emergenze crescono della metà.

Per ogni grandezza della cassa abbiamo simulato **4.000 storie diverse di dieci anni**. Diciamo che una cassa **non ce la fa** se, almeno una volta, in un mese non ha abbastanza soldi per pagare tutti gli aiuti dovuti.

| Soci | Rischio di non farcela in 10 anni, quota 15 € e aiuto di 400 € | Lo stesso, con quota di 8 € | Aiuto più alto che si può promettere con il 99% di sicurezza |
|----------:|--------------------------------:|-------------------------:|---------------------------------:|
| 5 | 4,8% | 44,5% | 270 € |
| 10 | 0,75% | 27,1% | 427 € |
| 20 | 0,03% | 12,9% | 590 € |
| 30 | mai | 7,9% | 710 € |
| 100 | mai | 1,2% | 942 € |
| 300 | mai | 0,05% | 1.076 € |
| 1.000 | mai | mai | 1.122 € |
| 5.000 | mai | mai | 1.135 € |

: Prova 2. La cassa comune in dieci anni («mai»: in nessuna delle 4.000 storie).

![Quanto può dare la cassa comune a chi perde il lavoro, con il 99% di sicurezza in dieci anni, secondo quante persone la mettono in comune. La quota è sempre la stessa: 15 euro al mese.](fig/fig_cassa.pdf){width=100%}

**Che cosa è uscito.** Una cassa di **cinque persone è fragile**: una volta su venti, in dieci anni, si trova in difficoltà. Con **dieci persone** l'aiuto di 400 euro regge 99 volte su 100. E qui c'è la scoperta più bella della ricerca: **unire le casse moltiplica la sicurezza**. Con la stessa quota di 15 euro, una cassa di 100 persone può promettere 942 euro; una federazione di mille persone, 1.122 euro. Gli assicuratori la chiamano «legge dei grandi numeri»: più si è, più gli imprevisti di qualcuno sono coperti dalla tranquillità degli altri. Per noi è anche **la matematica del federalismo** di Proudhon: i nuclei restano piccoli per conoscersi, e si federano per proteggersi.

La quota conta: con 8 euro al mese le casse piccole falliscono spesso, e servono almeno cento persone perché il rischio scenda vicino all'1%. E la cassa, se ben tenuta, **accumula**: dopo dieci anni restano in riserva circa 1.100 euro per socio. Sono soldi che, depositati in una banca cooperativa, possono diventare credito per cooperative e comunità energetiche.

Abbiamo provato anche ipotesi diverse sulla disoccupazione. Se ogni socio perde il lavoro con probabilità del 4% l'anno, una cassa di dieci persone non ce la fa solo nello 0,1% dei casi; se la probabilità sale all'11%, quasi come per un gruppo di soli lavoratori dipendenti, il rischio sale al 3,4%, e l'aiuto sicuro scende a 327 euro. Ma una federazione di mille persone, anche in quel caso, può promettere 646 euro.

Due avvertenze. Il modello non prevede imbrogli, errori, conti tenuti male: per questo servono le regole di Ostrom (statuto chiaro, conti visibili, doppia firma). E la cassa comune **dà aiuti, non presta denaro**: prestare in modo professionale è un'attività riservata alle banche e agli intermediari autorizzati.

### Prova 3. Cresce? Una città e l'Italia

**Una città.** Per la crescita in una città usiamo i risultati della quarta parte: le trecento storie simulate di ogni modo di condurre la rete. La rete curata arriva all'**1% della città** (2.500 persone) in **14 anni** e al 2% in 18; la rete media all'1% in 16 anni e al 2% in 24.

**L'Italia.** L'Italia l'abbiamo immaginata come **236 territori** di 250.000 abitanti ciascuno. Il progetto parte in un territorio solo. Ogni anno può partire in altri territori, in due modi: **da solo**, perché qualcuno lo scopre e comincia, oppure **per contagio**, perché lo vede funzionare altrove e lo copia. Questo modo di descrivere come si diffonde una novità si chiama **modello di Bass**, dal nome dell'economista che lo propose nel 1969, ed è usato da più di cinquant'anni per le innovazioni più diverse, dai frigoriferi ai telefoni. Due numeri lo governano: *p*, la spinta a partire da soli, e *q*, la forza del contagio.

Per non inventare questi due numeri, li abbiamo ricavati da una storia vera e simile alla nostra: **la diffusione dei gruppi di acquisto solidale in Italia**. Il primo nacque a Fidenza nel 1994; vent'anni dopo erano quasi mille. Il modello che meglio riproduce quella storia ha *p* = 0,0019 e *q* = 0,29.

| Anno | 1997 | 1999 | 2005 | 2012 | 2014 |
|:----------------------------------|-------------:|-------------:|-------------:|-------------:|--------------:|
| GAS registrati nella realtà | 15 | 28 | 200 | 900 | 987 |
| GAS secondo il modello | 14 | 32 | 200 | 835 | 1.045 |

: La diffusione dei GAS, nella realtà e nel modello.

Quando il progetto parte in un territorio, quel territorio cresce come una delle storie simulate della città, estratta a caso fra quelle della rete curata e della rete media. Abbiamo ripetuto tutta la storia d'Italia 3.000 volte, per 35 anni, in sei scenari.

| Scenario | Che cosa cambia | 1% degli italiani dopo | Quota dopo 25 anni | dopo 30 | dopo 35 |
|:--------------------|:----------------------------|--------------:|------------:|-------------:|-------------:|
| **Lenta come i GAS** | il caso base | 32 anni | 0,35% | 0,77% | 1,36% |
| Più lenta | contagio più debole del 30% | oltre 35 anni | 0,20% | 0,44% | 0,82% |
| Solo pratiche medie | ogni città cresce come la rete media | 34 anni | 0,28% | 0,62% | 1,08% |
| Solo buone pratiche | ogni città cresce come la rete curata | 31 anni | 0,41% | 0,93% | 1,65% |
| **Partenza aiutata** | cinque volte più territori partono da soli | 28 anni | 0,76% | 1,38% | 1,97% |
| **Come la media delle innovazioni** | *p* e *q* medi degli studi sulle innovazioni | 23 anni | 1,42% | 2,07% | 2,49% |

: Prova 3. Quando l'Italia arriva all'1% (valori mediani di 3.000 storie).

![La quota di italiani coinvolti, in tre scenari di diffusione. Le linee sono i valori mediani; la fascia chiara contiene otto storie su dieci del caso «lenta come i GAS». Le linee tratteggiate segnano l'inizio della fase 2 e la quota raggiunta dalle società di mutuo soccorso nel 1904.](fig/fig_italia.pdf){width=100%}

**Che cosa è uscito.** Nel caso base, lento come i GAS, l'Italia arriva all'1% (circa 590.000 persone) in **32 anni**. Dopo vent'anni il progetto è partito in 151 territori su 236, ma solo in 7 ha già superato l'1% locale: è la fase in cui si semina più di quanto si raccolga. Dopo trent'anni i territori oltre l'1% sono 74, e le persone coinvolte circa 456.000.

Due cose accelerano molto. **Partire in tanti posti insieme**: se cinque volte più territori cominciano da soli (che è ciò che un'app gratuita, un libro e le alleanze con chi è già organizzato possono fare), l'1% arriva in 28 anni e dopo 35 anni si sfiora il 2%. E **diffondersi come una novità qualsiasi**: con i valori medi delle innovazioni studiate dagli economisti, l'1% arriva in 23 anni e il 2% in 30. Anche **la cura** conta: se tutte le reti lavorano come la rete curata, si guadagnano tre anni rispetto a quelle medie.

**Un confronto con la storia.** È realistico? Le società di mutuo soccorso, nel 1848, erano 82. Nel 1904 erano 6.535, con 926.027 soci: in un'Italia di circa 33 milioni di abitanti, **quasi il 3% della popolazione**, in poco più di cinquant'anni, senza telefoni, senza internet, con metà del paese che non sapeva leggere. I nostri scenari, dopo trentacinque anni, stanno fra lo 0,8% e il 2,5%: **né più veloci né più lenti della storia**. Lo stesso ordine di grandezza.

**Chi è già organizzato.** L'1% degli italiani sono circa 590.000 persone. In Italia gli iscritti ai sindacati confederali sono quasi 12 milioni, pensionati compresi; i soci delle cooperative di consumo 6,2 milioni; i volontari 4,7 milioni; i soci delle banche di credito cooperativo più di 1,5 milioni. L'1% del paese vale **meno di un iscritto ai sindacati su venti**, o un volontario su otto. Le persone abituate a organizzarsi ci sono già.

### Prova 4. Si sblocca? Il patto con soglia

**Che cosa abbiamo fatto.** Per capire se il patto con soglia funziona, abbiamo usato un **modello a soglie**, proposto dal sociologo Mark Granovetter nel 1978. Ogni persona ha la sua **soglia**: «lo faccio se lo fa almeno il tot per cento della mia comunità». Chi ha soglia zero lo fa comunque: sono i pionieri. Chi ha una soglia bassa si muove appena vede muoversi qualcuno. Chi ha una soglia alta aspetta di vedere quasi tutti. L'intreccio delle soglie produce a volte una **valanga**, a volte niente.

Abbiamo costruito **3.000 comunità di 1.000 persone**. In ognuna, fra l'1% e il 5% sono pionieri; fra il 15% e il 35% sono simpatizzanti, disposti ad agire se lo fanno abbastanza altri; tutti gli altri hanno soglie alte. Queste proporzioni vengono da un fatto noto: in un'indagine britannica, circa il 30% dei consumatori si dichiarava attento all'etica, ma solo il 3% degli acquisti lo rifletteva. Il nucleo raggiunge con il suo registro fra metà e quasi tutta la comunità, e chi firma a volte si tira indietro (fra il 5% e il 20%). Il patto si prova con la soglia più alta che si riesce a raggiungere: il 30%, poi il 25%, e così via fino al 5%.

Abbiamo provato tre tipi di azione: **facile** (entrare in una comunità energetica, nel GAS, riparare: poco costo e un vantaggio subito); **difficile** (rischiosa da soli, come chiedere tutti insieme il rispetto della disconnessione); e **la stessa azione difficile dopo** che la cassa comune e la tutela legale hanno abbassato la paura, e quindi le soglie personali, di circa il 40%.

| Tipo di azione | Comunità dove agisce almeno il 10%: senza patto | con il patto | Comunità dove il patto si attiva |
|:-------------------------------------|---------------------:|---------------------:|---------------------:|
| Facile | 25% | 47% | 38% |
| Difficile, rischiosa da soli | 0% | 0,1% | 0,7% |
| Difficile, dopo cassa comune e tutela | 2% | 20% | 20% |

: Prova 4. Che cosa fa il patto con soglia, in 3.000 comunità.

![Le comunità in cui almeno una persona su dieci finisce per agire, senza patto e con il patto con soglia, per tre tipi di azione.](fig/fig_patto.pdf){width=100%}

**Che cosa è uscito.** Per le azioni facili, il patto **raddoppia** le comunità in cui l'azione si diffonde: da una su quattro a quasi una su due. E quando la valanga parte, va lontano: nel 42% delle comunità arriva oltre un quarto delle persone, la soglia oltre la quale, negli esperimenti di Centola, cambia ciò che un gruppo considera normale. Per le azioni difficili, invece, **il patto da solo non serve a niente**: i simpatizzanti sono troppo impauriti perché la soglia si raggiunga. Ma se prima si costruiscono la cassa comune e la tutela, **una comunità su cinque si sblocca**.

È la conferma, con i numeri, di due regole del programma: **insieme o niente** (regola 4) e **prima la paura, poi il desiderio** (regola 5). L'ordine conta: prima la protezione, poi il patto per le cose difficili.

### Prova 5. Fa danni? La domanda di Keynes

**Che cosa abbiamo fatto.** Keynes ci ha messo davanti una domanda dura: se tanti spendono meno, non arriverà una crisi? Per rispondere bisogna distinguere la spesa che **sparisce** da quella che **cambia strada**. Il cibo comprato al GAS invece che al supermercato non sparisce: va a un contadino invece che a una catena. Le quote del sindacato e della cassa comune non spariscono: pagano persone e aiuti. Sparisce davvero solo **una parte degli oggetti non comprati**.

Per una famiglia che partecipa, la spesa che sparisce è, con le ipotesi centrali, **151 euro l'anno**: il 12% in meno di oggetti, tolto il 30% che va in riparazioni e usato, e supponendo che metà del risparmio torni nell'economia attraverso le casse, le cooperative, le comunità energetiche. Nel **caso peggiore** è di **762 euro**: il 25% in meno di oggetti, solo il 15% speso in riparazioni e usato, e niente che torni nell'economia. Poi abbiamo esagerato apposta: per ogni persona organizzata abbiamo contato **una famiglia intera**.

| Persone organizzate | 1% | 3,5% | 10% | 25% |
|:------------------------------------|----------------:|----------------:|----------------:|----------------:|
| Famiglie contate | 589.000 | 2.063.000 | 5.894.000 | 14.736.000 |
| Spesa che sparisce, ipotesi centrale | 89 milioni | 311 milioni | 888 milioni | 2,2 miliardi |
| ...in percentuale del PIL | 0,004% | 0,014% | 0,04% | 0,10% |
| Spesa che sparisce, caso peggiore | 449 milioni | 1,57 miliardi | 4,49 miliardi | 11,2 miliardi |
| ...in percentuale del PIL | 0,02% | 0,07% | 0,20% | 0,50% |
| Posti di lavoro equivalenti, caso peggiore | 4.800 | 16.700 | 47.800 | 119.600 |
| ...rispetto ai rapporti di lavoro che finiscono ogni anno | 0,06% | 0,22% | 0,62% | 1,56% |
| Spesa per mangiare spostata verso i produttori | 0,98 miliardi | 3,42 miliardi | 9,76 miliardi | 24,4 miliardi |
| Interessi non pagati alle finanziarie | 124 milioni | 434 milioni | 1,24 miliardi | 3,10 miliardi |

: Prova 5. Quanta spesa sparisce e quanta cambia strada (euro all'anno).

**Che cosa è uscito.** Anche nel caso peggiore, con il 3,5% degli italiani organizzato, la spesa che sparisce è lo **0,07% del PIL**. Con un quarto degli italiani, lo 0,5%. E questi numeri non arrivano in un anno: arrivano in decenni. Nello scenario base, l'anno in cui la rete cresce di più aggiunge circa 73.000 persone, e quindi toglie al massimo **56 milioni di euro** di spesa in un anno: lo **0,0025% del PIL**. Un'economia normale oscilla ogni anno di cifre centinaia di volte più grandi.

Anche la cassa comune, a dire il vero, risparmia: dopo gli aiuti, resta in riserva circa un centinaio di euro l'anno per socio. Con il 3,5% degli italiani organizzato sono circa 230 milioni l'anno, che vanno aggiunti al caso peggiore (se nessuno li presta a una cooperativa): il totale resta sotto lo **0,1% del PIL**.

Per capire quanto conta la gradualità, abbiamo fatto anche il conto opposto. Se **tutti gli italiani, di colpo, tagliassero il 10% di tutta la loro spesa**, sparirebbero 129 miliardi in un anno: il **5,7% del PIL**. Sarebbe una recessione profonda, come quella del 2009. Keynes aveva ragione: **tutti insieme, di colpo**, sarebbe un disastro. Ma il progetto non fa questo. Sposta la spesa invece di toglierla, cresce per gradi, e nella spesa che sposta crea lavoro: per esempio, solo il cibo comprato dai produttori vale 3,4 miliardi l'anno con il 3,5% degli italiani.

Un'avvertenza importante. I numeri nazionali sono piccoli, ma **in un luogo o in un settore** l'effetto può concentrarsi: un grande negozio di una cittadina, un fornitore che perde un cliente. Lì qualcuno può perdere il lavoro prima di trovarne un altro. Il progetto lo dice apertamente, e per questo ha le casse comuni, le imprese rilevate dai lavoratori e le leggi che chiede.

## 4. Robustezza: e se sbagliamo le ipotesi?

Una ricerca seria si chiede: che cosa succede se le ipotesi sono troppo ottimiste? Ecco, prova per prova, il risultato con le ipotesi più sfavorevoli che abbiamo provato.

| Prova | Ipotesi più sfavorevole | Che cosa succede |
|:----------------|:----------------------------------|:--------------------------------------------------|
| Conviene | tutte le ipotesi al loro peggio, insieme | la famiglia media ci rimette 512 € l'anno; nelle estrazioni a caso, il saldo è negativo in meno di 2 casi su 100 |
| Regge | disoccupazione all'11% l'anno | una cassa di 10 persone non ce la fa 3,4 volte su 100; federata con altre, regge |
| Cresce | contagio più debole del 30% | in 35 anni l'Italia arriva allo 0,8%, non all'1% |
| Si sblocca | azione rischiosa senza protezione | il patto non serve: prima va costruita la protezione |
| Non fa danni | caso peggiore, un quarto degli italiani | 0,5% del PIL, distribuito in decenni |

: Che cosa succede se le ipotesi sono sbagliate in peggio.

Nessuna ipotesi sfavorevole, presa da sola, fa crollare il progetto. Alcune lo rallentano, altre lo obbligano a cambiare l'ordine delle mosse. È questo che vuol dire **robusto**.

## 5. Discussione

**Le cinque prove insieme.** Con ipotesi prudenti e dichiarate, il progetto **conviene** a chi entra, compresi chi ha poco e i pensionati; la sua cassa comune **regge**, a patto di federarsi; **cresce**, lentamente; **si sblocca**, se si comincia dalla protezione; e **non fa danni**, a patto di crescere per gradi e di spostare la spesa invece di toglierla.

**Il prezzo è il tempo.** Il risultato meno piacevole, e più importante, è che il progetto chiede **una generazione**. Una città arriva all'1% in quattordici-sedici anni da quando la rete comincia; l'Italia fra i ventitré e i trentadue anni, secondo gli scenari. Non è un difetto del progetto: è la velocità con cui sono cresciute davvero le esperienze simili, dai GAS alle società di mutuo soccorso. È la **pazienza strategica** di cui parla la terza parte: l'efficacia della trasformazione non si misura in anni, ma in decenni. I numeri lo confermano. Chi promette di cambiare tutto in cinque anni, con questi metodi, non dice la verità.

**Che cosa accelera.** I numeri indicano cinque leve, e tutte sono nelle mani di chi partecipa.

1. **Partire in tanti posti insieme, e farsi copiare.** È la leva più forte: fa guadagnare quattro anni se partono da soli cinque volte più territori, nove se il progetto si diffonde come la media delle innovazioni. L'app, questo libro, la federazione servono a questo.
2. **Allearsi con chi è già organizzato.** Sindacati, cooperative, volontariato, banche di credito cooperativo: l'1% del paese è una piccola parte di loro.
3. **Curare, non correre.** Rendiconti, feste, formazione. La fretta, nelle simulazioni, uccide sempre.
4. **Proteggere prima, chiedere dopo.** Le casse comuni e la tutela legale rendono possibili i patti difficili.
5. **Federare le casse.** Con la stessa quota, la sicurezza di ciascuno cresce con il numero di chi si unisce.

## 6. Limiti

Diciamo chiaramente che cosa questa ricerca **non** dimostra.

- **Le ipotesi sono ipotesi.** Abbiamo cercato di sceglierle prudenti e le abbiamo fatte variare, ma nessuno sa davvero quanto una famiglia riduce gli acquisti o con che velocità si diffonderà il progetto.
- **La città è un modello.** La crescita delle città viene da un modello tarato con un'ipotesi di prudenza, e le sue tre strategie seguono regole fisse.
- **Il modello si ferma alla fase 2.** Nelle simulazioni una città non supera il 3-4% della popolazione: per questo i nostri calcoli non dicono niente sulle fasi 3 e 4, quando il sistema reagisce.
- **Non abbiamo simulato le reazioni** delle grandi imprese, delle banche e della politica, né le leggi che il progetto chiede, che potrebbero accelerarlo molto.
- **Le medie nascondono le differenze**: fra Nord e Sud, fra città e paesi, fra chi ha tempo e chi non ne ha. Il progetto stesso sa di rischiare di restare di chi ha più tempo e istruzione, e deve controllarlo con le sue misure.
- **Il conto dell'economia è semplice.** Non abbiamo calcolato gli effetti a catena della spesa, né quelli concentrati in un luogo o in un settore.
- **I dati invecchiano.** Sono quelli del 2025 e del 2026; vanno aggiornati.

## 7. Conclusioni

La domanda era: con i dati dell'Italia di oggi, la rivoluzione silenziosa sta in piedi? La risposta di questa ricerca è **sì, nella prima metà del cammino**: conviene a chi entra, si protegge, cresce, si sblocca e non fa danni, se segue le sue regole. Il suo vero costo è il tempo, e il suo vero rischio è la fretta. Le stesse prove che dicono «si può» dicono anche **come**: cominciare dalla protezione, crescere con cura, federarsi, partire in tanti posti insieme, allearsi con chi è già organizzato.

I numeri non possono dire se il progetto vincerà. Possono dire una cosa più semplice, e per noi decisiva: **non è un sogno impossibile. È un lavoro lungo, che si può fare.**

## Riferimenti per i dati e i metodi

- **Bass**, F. M. (1969), «A New Product Growth Model for Consumer Durables», *Management Science*, 15 (5).
- **Banca d'Italia**, statistiche sul credito al consumo e sui tassi di interesse, 2025-2026.
- **Centola**, D., Becker, J., Brackbill, D., Baronchelli, A. (2018), «Experimental Evidence for Tipping Points in Social Convention», *Science*, 360.
- **Coop Italia** (2024), dati sui soci delle cooperative di consumo.
- **Cowe**, R., Williams, S. (2000), *Who Are the Ethical Consumers?*, The Co-operative Bank.
- **Federcasse** (2026), *Bilancio di coerenza del credito cooperativo*.
- **Granovetter**, M. (1978), «Threshold Models of Collective Behavior», *American Journal of Sociology*, 83 (6).
- **GSE** e Ministero dell'ambiente e della sicurezza energetica, dati e regole sulle comunità energetiche rinnovabili, 2026.
- **INPS**, Osservatorio sul mercato del lavoro e Osservatorio sulle politiche occupazionali, dati 2025.
- **Leonardi**, S., **Pedersini**, R. (2023), «Trade unions in Italy: Pluralism and resilience», in J. Waddington, T. Müller, K. Vandaele (a cura di), *Trade unions in the European Union*, Peter Lang.
- **ISTAT**, *Le spese per i consumi delle famiglie*, anno 2025; *Indicatori demografici*; *Conti economici nazionali*; *Il volontariato in Italia*, 2023.
- **Keynes**, J. M. (1936), *Teoria generale dell'occupazione, dell'interesse e della moneta*.
- **Ministero di agricoltura, industria e commercio** (1864 e 1906), statistiche delle società di mutuo soccorso, anni 1862 e 1904.
- **Olson**, M. (1965), *La logica dell'azione collettiva*.
- **Sultan**, F., Farley, J. U., Lehmann, D. R. (1990), «A Meta-Analysis of Applications of Diffusion Models», *Journal of Marketing Research*, 27 (1).
- Sulla diffusione dei GAS: la rassegna pubblicata da *Affaritaliani* nel 2013 e i dati della rete nazionale dei GAS riportati da Guidi e Andretta nel 2015.

::: {.parte numero="Per finire" titolo="Tocca a noi"}
Una carriola di merce, ventotto persone, la notte più lunga dell'anno.
:::

# 21. Trova quattro persone

Rochdale, Inghilterra, 21 dicembre 1844. È la notte più lunga dell'anno: è buio dalle quattro del pomeriggio. In un magazzino quasi vuoto, in una via che si chiama Toad Lane, ventotto lavoratori, per metà tessitori, aprono un negozio. Quasi tutti hanno messo una sterlina a testa: due settimane di paga. Sul banco ci sono cinque cose: qualche sacco di farina, un sacco di avena, un po' di zucchero, un po' di burro, due dozzine di candele. Tutta la merce sarebbe entrata in una carriola. E le candele servivano anche a illuminare il negozio.

Quei ventotto non sapevano che stavano fondando il movimento cooperativo moderno. Sapevano solo che da soli non ce la facevano, e che insieme forse sì. Le regole che si erano dati (chiunque può entrare; una testa, un voto; il guadagno diviso in base a quanto ognuno compra) stanno ancora alla base delle regole delle cooperative di tutto il mondo.

Anche la nostra, a volte, sembra una notte lunga. Il capitale sembra il clima, l'aria che respiriamo; come ricordava Mark Fisher, sembra più facile immaginare la fine del mondo che la fine del capitalismo. Ma questo libro ti ha mostrato tre cose.

**La prima: il capitale ha bisogno di te, ogni giorno.** Del tuo tempo, della tua spesa, dei tuoi risparmi, dei tuoi debiti, della tua attenzione, della tua paura. Il signor Peel aveva portato in Australia tutto, tranne la cosa che contava: persone costrette a lavorare per lui. Senza di loro il capitale non era più capitale. Era roba ferma su una spiaggia.

**La seconda: la catena si allenta.** Non con un colpo solo, non con la violenza, non aspettando che qualcuno lo faccia per noi. Si allenta un anello alla volta, insieme, dentro la legge. Ogni pezzo del progetto esiste già da qualche parte: a Palermo e a Mondragón, a Fidenza e a Schönau, a Cortina e a Succiso, a Loreggia e a Montevideo. Manca soltanto che si colleghino.

**La terza: si può fare.** I numeri lo dicono. Conviene a chi entra. Protegge nei momenti brutti. Cresce. Si sblocca. Non fa danni. Ma chiede una cosa che oggi sembra rarissima: **pazienza**. Il lavoro di una generazione. È il lavoro della talpa: scava dove nessuno la vede, e il suo lavoro si scopre alla fine, quando il terreno ha già cambiato forma.

::: {.frase}
Non ti chiediamo di essere un eroe. Gli eroi sono soli, e le persone sole si spezzano. Ti chiediamo una cosa più piccola e più forte: di non essere più solo.
:::

Ecco perché la mossa più importante di tutto il programma è l'ultima delle dieci: **trova quattro persone**. Un collega di cui ti fidi. Una vicina. Un amico che si lamenta sempre del lavoro. Tua sorella. Il papà che incontri all'uscita di scuola. Proponi un incontro, una sera, attorno a un tavolo. Leggete insieme una pagina di questo libro. Fate il primo cerchio: ognuno dica, a turno, che cosa gli pesa di più fra il tempo, i soldi, il lavoro, la paura. Poi scegliete tre azioni da cominciare subito. E finite con una festa, anche piccola: una torta, una bottiglia, una canzone. Non è un contorno. È il metodo.

::: {.azione titolo="Da domani, da questo mese, da quest'anno"}
**Da domani.** Scegli una delle dieci mosse, quella che ti costa meno. Fai il tuo bilancio della talpa. Installa l'app Terra Libera e cerca sulla mappa che cosa c'è già nella tua città.

**Entro un mese.** Trova quattro persone. Fate il primo incontro. Aprite la cassa comune, anche con pochi euro, e cominciate il Diario della Rivoluzione silenziosa: vi dirà, mese per mese, qual è il passo dopo.

**Entro un anno.** Entrate in un GAS o fondatene uno. Spostate un conto. Cercate una comunità energetica vicina. Contate che cosa è cambiato, e ditelo. A giugno andate alla festa della terra libera della vostra zona; se non c'è, organizzatela voi.
:::

Ricorda le due regole che reggono tutto. **Tutto è legale e nonviolento**: nessun danno a persone o cose, nessun inganno, tutto a viso aperto. E **dove ci sono di mezzo soldi, contratti, debiti o salute**, questo libro indica direzioni, non consigli personali: prima di decidere, parlane con un sindacato, un patronato o un consulente indipendente.

Fra vent'anni qualcuno racconterà come è cominciata. Racconterà di una sera qualunque, di cinque persone attorno a un tavolo, di una cassa comune con dentro pochi euro, di un registro con le prime firme. Racconterà che nessuno di loro si sentiva un rivoluzionario. Racconterà che sembrava poco.

Come una carriola di farina, a Rochdale.

\begin{center}\vspace{6pt}
{\anton\fontsize{19}{23}\selectfont\color{verde} Non fa rumore. Ma se lo fanno in tanti, colpisce nel segno.}\par\vspace{8pt}
{\lexmedium\fontsize{11}{14}\selectfont\color{terra} La rivoluzione silenziosa}
\end{center}

# Le parole del libro

**Accumulazione.** Il capitale che cresce reinvestendo il guadagno, e che deve crescere per non essere schiacciato dai concorrenti.

**Alternativa vera.** Un modo diverso di organizzare la produzione, lo scambio o la cura, per esempio una cooperativa controllata davvero dai lavoratori. Diversa da un **correttivo**, che attenua gli effetti del sistema ma ne lascia intatta la logica.

**Bene comune.** Una risorsa usata e governata insieme da una comunità, con regole sue: un pascolo, una rete elettrica di paese, un'enciclopedia libera.

**Bilancio della talpa.** Il foglio con cui ognuno misura, ogni tre mesi, quanto tempo, spesa e denaro ha spostato dal capitale al comune.

**Cassa comune.** Il fondo di aiuto reciproco di un nucleo, alimentato da piccole quote mensili.

**Comunità energetica rinnovabile.** Un gruppo di famiglie, enti e piccole imprese che produce energia pulita e la condivide, con incentivi pubblici.

**Concatenamento.** Per Deleuze e Guattari, ogni insieme di corpi, strumenti, regole e luoghi che produce un certo modo di desiderare e di agire.

**Diario della Rivoluzione silenziosa.** La guida per costruire una rete nella propria città, in sei livelli: ogni mese il gruppo scrive i suoi numeri veri, e il Diario dice a che punto è, che cosa manca e a quale ente agganciarsi.

**Egemonia.** Per Gramsci, il potere che si regge sul consenso: quando il punto di vista di un gruppo sembra a tutti naturale.

**Erosione.** Per Wright, la strategia che fa crescere le alternative negli spazi lasciati liberi dal capitale, e con l'aiuto delle leggi le allarga.

**Federazione.** Il collegamento dal basso dei nuclei, con delegati revocabili e decisioni prese al livello più basso possibile.

**Feticismo della merce.** Per Marx, il fatto che i rapporti fra le persone si nascondano dietro i rapporti fra le cose e i prezzi.

**Forza-lavoro.** La capacità di lavorare, che il lavoratore vende per un tempo stabilito.

**Free rider.** Chi gode dei risultati di un'azione comune senza contribuire.

**GAS.** Gruppo di acquisto solidale: famiglie che comprano insieme, direttamente dai produttori.

**Mediana.** In una serie di risultati, il valore che sta nel mezzo: metà dei casi sta sopra, metà sotto.

**Monte Carlo.** Un metodo di calcolo che ripete una simulazione migliaia di volte con valori estratti a caso, per vedere tutti i risultati possibili.

**Mutualismo.** Rapporti economici fondati sulla reciprocità: aiutarsi fra pari, senza padroni e senza burocrati.

**Nucleo.** La cellula del progetto: da cinque a trenta persone che si conoscono e agiscono insieme.

**Passioni tristi.** Per Spinoza, gli affetti che diminuiscono la capacità di agire: la paura, l'invidia, l'umiliazione.

**Patto con soglia.** L'impegno a fare un'azione solo quando si sarà impegnato un numero stabilito di altre persone.

**Pazienza strategica.** La capacità di tenere la direzione per decenni, attraverso le sconfitte: la trasformazione non si misura in anni.

**Plusvalore.** Per Marx, il valore prodotto dal lavoro non pagato: la fonte del profitto.

**Realismo capitalista.** Per Fisher, la convinzione diffusa che non esista alternativa al capitalismo.

**Rete curata.** Nelle simulazioni, una rete condotta con cura: rendiconti ogni sei mesi, una festa ogni anno, facilitatori formati per tempo, nuclei divisi presto. Nel Diario è il termine di paragone.

**Riforma non riformista.** Per Gorz, una riforma che sposta potere verso chi lavora e apre la strada ad altri cambiamenti.

**Senso comune.** Per Gramsci, l'insieme delle idee date per scontate; contiene anche un nucleo sano, il buon senso.

**Società della prestazione.** Per Han, la società in cui ognuno si sfrutta da solo credendosi libero.

**Soglia di efficacia.** Il punto in cui un'alternativa è abbastanza solida da sostituire davvero il capitale in un settore o in un territorio.

**Soglia di massa.** Il punto in cui le alternative sono così diffuse da diventare una forza riconosciuta, capace di ottenere leggi e di cambiare il senso comune.

**Terra libera.** Tutto ciò che è stato sottratto alla logica del profitto e messo in comune: cooperative, beni comuni, servizi pubblici, mutuo soccorso.

# Per continuare

**Le opere dei pensatori.** Étienne de La Boétie, *Discorso sulla servitù volontaria*. Karl Marx, *Il Capitale*, libro primo (1867). Rosa Luxemburg, *Riforma sociale o rivoluzione?* (1899). Erik Olin Wright, *Come essere anticapitalisti nel XXI secolo* (2019). Pierre-Joseph Proudhon, *Del principio federativo* (1863). Pëtr Kropotkin, *Il mutuo appoggio* (1902). Murray Bookchin, *L'ecologia della libertà* (1982). Elinor Ostrom, *Governare i beni collettivi* (1990). André Gorz, *Metamorfosi del lavoro* (1988). Serge Latouche, *Breve trattato sulla decrescita serena* (2007). Baruch Spinoza, *Etica* (1677). Wilhelm Reich, *Psicologia di massa del fascismo* (1933). Erich Fromm, *Avere o essere?* (1976). Herbert Marcuse, *L'uomo a una dimensione* (1964). Gilles Deleuze e Félix Guattari, *L'anti-Edipo* (1972). Byung-Chul Han, *La società della stanchezza* (2010). Mark Fisher, *Realismo capitalista* (2009). Antonio Gramsci, *Quaderni del carcere*. John Maynard Keynes, «Prospettive economiche per i nostri nipoti» (1930) e *Teoria generale* (1936). Friedrich Hayek, «L'uso della conoscenza nella società» (1945). Mancur Olson, *La logica dell'azione collettiva* (1965). James C. Scott, *Lo sguardo dello Stato* (1998).

**Le azioni, una per una.** Le trentanove azioni, divise nei dieci anelli, sono nell'app Terra Libera, insieme alla mappa della terra libera e al calendario dell'anno.

**Le esperienze raccontate.** Le cifre sulle esperienze della terza parte vengono dai loro rapporti e siti ufficiali e da giornali e studi verificati fino a dicembre 2026: Addiopizzo; il rapporto annuale 2025 di Mondragón; Cooperazione Finanza Impresa e le audizioni alla Camera sulle imprese rilevate dai lavoratori; Banca Etica; Federcasse; il Seikatsu Club e la Right Livelihood Foundation; FUCVAM; il Mietshäuser Syndikat; EWS Schönau; il GSE per le comunità energetiche; le statistiche ufficiali delle società di mutuo soccorso.

**L'app e il Diario.** Terra Libera: [larivoluzionesilenziosa.github.io](https://larivoluzionesilenziosa.github.io). Il Diario della Rivoluzione silenziosa: [larivoluzionesilenziosa.github.io/diario.html](https://larivoluzionesilenziosa.github.io/diario.html).

**Il libro e i suoi file sorgente.** Il libro si scarica gratis dal sito del progetto, insieme ai suoi file sorgente: i programmi, i dati e le figure. Con questi chiunque può rifare i calcoli della quinta parte e ottenere gli stessi numeri.

```{=latex}
\begin{center}\small
\href{https://larivoluzionesilenziosa.github.io/La-rivoluzione-silenziosa-libro.pdf}{larivoluzionesilenziosa.github.io/La-rivoluzione-silenziosa-libro.pdf}\\[3pt]
\href{https://larivoluzionesilenziosa.github.io/La-rivoluzione-silenziosa-libro-sorgenti.zip}{larivoluzionesilenziosa.github.io/La-rivoluzione-silenziosa-libro-sorgenti.zip}
\end{center}
```
