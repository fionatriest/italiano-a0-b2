/* Mini-markup used in every level file:
   grammar body: "| a | b" table row (first row = header) · "- " list · "> italian = english" example · "! " watch out · **bold** *italian*
   gap: {answer/alternative} · mc: question || *right || wrong · rw: prompt || answer / alternative · ord: Italian = English · " # " starts the explanation */
LEVELS.push({id:'a0',name:'A0',title:'First sounds, first sentences',goal:'Pronounce anything you read, introduce yourself, and use essere, avere and c’è.',
grammar:[
{t:'Alphabet and sounds',s:'Genoa A1',b:`
Italian has 21 letters. J, K, W, X and Y appear only in foreign words. Almost everything is read exactly as written.
| Spelling | Sound | Examples
| c, g + a, o, u | hard: k, g | casa, gola, gusto
| c, g + e, i | soft: ch, j | cena, ciao, gelato, giorno
| ch, gh + e, i | hard again | chiave, che, spaghetti, ghiaccio
| cia, cio, ciu / gia, gio, giu | soft; the i is silent | ciao, cioccolata, giallo, giù
| sc + e, i | sh | pesce, uscire, sciopero
| sch + e, i / sc + a, o, u | sk | schermo, scuola
| gn | ny, as in canyon | bagno, lasagne
| gli | roughly lli in million | famiglia, figlio
| qu | kw | quando, acqua
| h | always silent | ho, hanno, hotel
| z | ts or dz | pizza, zero
! Double consonants are really held longer and change the meaning: *nono* (ninth) and *nonno* (grandfather), *anno* (year) and *ano* (anus), *penna* (pen) and *pena* (pity).`},
{t:'Stress and accents',s:'Genoa A1',b:`
Most words are stressed on the second-last syllable: *ra**gaz**zo, fi**ne**stra*. Some are stressed on the third-last: **ta**volo, **te**lefono, **pren**dere. Only stress on the final vowel is written.
- Final stress always gets a written accent: *città, caffè, perché, così, può, più*.
- é (closed) in *perché, né, sé, trentatré, poiché*. è (open) in *è, cioè, caffè, tè*.
| With accent | Without accent
| è = is | e = and
| sì = yes | si = oneself
| dà = gives | da = from
| là, lì = there | la, li = the, them
| né = nor | ne = of it
| sé = oneself | se = if
| tè = tea | te = you`},
{t:'Subject pronouns, tu and Lei',s:'Workbook 4',b:`
| Singular | Plural
| io = I | noi = we
| tu = you (informal) | voi = you all
| lui, lei = he, she | loro = they
| Lei = you (formal, man or woman) | voi (very formal: Loro) = you all
The verb ending already shows the person, so leave the pronoun out unless you want emphasis or contrast.
> Sono medico. = I’m a doctor.
> Io sono medico e lui è insegnante. = I’m a doctor and he’s a teacher.
! Things have no “it”: *È una chiave* = It’s a key. *Egli, ella, esso, essa, essi, esse* only appear in old or formal texts.`},
{t:'Essere, avere, stare, chiamarsi',s:'Workbook 4–5',b:`
| | essere (be) | avere (have) | stare (feel, stay) | chiamarsi (be called)
| io | sono | ho | sto | mi chiamo
| tu | sei | hai | stai | ti chiami
| lui, lei, Lei | è | ha | sta | si chiama
| noi | siamo | abbiamo | stiamo | ci chiamiamo
| voi | siete | avete | state | vi chiamate
| loro | sono | hanno | stanno | si chiamano
> Come stai? Sto bene, grazie. = How are you? I’m fine, thanks.
> Sono olandese, di Amsterdam. = I’m Dutch, from Amsterdam.
! Don’t mix up *ho* (I have) and *o* (or), *hai* (you have) and *ai* (to the), *ha* (has) and *a* (to), *hanno* (they have) and *anno* (year).`},
{t:'Avere where English uses “to be”',s:'Workbook 4',b:`
| Italian | English | Italian | English
| avere fame | be hungry | avere sete | be thirsty
| avere caldo | be hot | avere freddo | be cold
| avere sonno | be sleepy | avere paura (di) | be afraid (of)
| avere ragione | be right | avere torto | be wrong
| avere fretta | be in a hurry | avere bisogno di | need
| avere voglia di | feel like | avere … anni | be … years old
> Quanti anni hai? Ho trent’anni. = How old are you? I’m thirty.
> Ho bisogno di un caffè. = I need a coffee.`},
{t:'C’è and ci sono',s:'Workbook 4',b:`
*C’è* + singular, *ci sono* + plural.
> C’è un problema. = There’s a problem.
> Ci sono due ingressi. = There are two entrances.
> Non c’è nessuno. = There’s nobody.
- It also asks whether someone is in: *C’è Luisa?* = Is Luisa there?
- It announces someone: *C’è Luisa al telefono* = Luisa’s on the phone.
- General absence is usually plural: *Non ci sono farmacie* = There’s no pharmacy.`},
{t:'Questions and negatives',s:'Workbook 4–5, 9',b:`
For a yes/no question, keep the same word order and let your voice rise. For a negative, put *non* directly before the verb.
> Sei pronta? = Are you ready?
> Non sono stanca. = I’m not tired.
Two negatives are correct: *Non ho niente* = I have nothing.
| Question word | | Question word |
| chi? | who? | dove? | where?
| che cosa? cosa? che? | what? | quando? | when?
| come? | how? | perché? | why?
| quanto? | how much? | quale? | which?`},
{t:'Numbers, days, months, seasons',s:'Genoa A1–A2',b:`
- 0–10: zero, uno, due, tre, quattro, cinque, sei, sette, otto, nove, dieci
- 11–19: undici, dodici, tredici, quattordici, quindici, sedici, diciassette, diciotto, diciannove
- Tens: venti, trenta, quaranta, cinquanta, sessanta, settanta, ottanta, novanta, cento
- The tens drop their vowel before *uno* and *otto*: *ventuno, ventotto, trentuno*. Final *tre* takes an accent: *ventitré*.
- 200 *duecento*, 1000 *mille*, 2000 *duemila*, 1.000.000 *un milione di*, 1.000.000.000 *un miliardo di*
- Days: lunedì, martedì, mercoledì, giovedì, venerdì, sabato, domenica
- Months: gennaio, febbraio, marzo, aprile, maggio, giugno, luglio, agosto, settembre, ottobre, novembre, dicembre
- Seasons: la primavera, l’estate, l’autunno, l’inverno
Days and months take no capital. Dates use plain numbers except the first: *il due giugno, il primo maggio*.`},
{t:'A first look at gender',s:'Workbook 1–2',b:`
| | Singular | Plural
| masculine -o | il treno | i treni
| feminine -a | la casa | le case
| either -e | il nome, la notte | i nomi, le notti
Learn each noun together with its article. A1 has the full system.`}
],
verbs:[
'essere|to be|Sono in ritardo.|I’m late.','avere|to have|Hai un minuto?|Do you have a minute?','stare|to stay, feel|Come sta, signora?|How are you, madam?','chiamarsi|to be called|Come ti chiami?|What’s your name?','parlare|to speak|Parlo un po’ di italiano.|I speak a little Italian.','abitare|to live|Abito a Utrecht.|I live in Utrecht.','capire|to understand|Non capisco.|I don’t understand.','volere|to want|Vuoi un caffè?|Do you want a coffee?','venire|to come|Vengo dall’Olanda.|I come from Holland.','fare|to do, make|Che lavoro fai?|What’s your job?'],
phrases:{
'Greetings':['Ciao!|Hi! / Bye! (informal)','Salve.|Hello. (neutral)','Buongiorno.|Good morning. / Good day.','Buonasera.|Good evening.','Buonanotte.|Good night. (going to bed)','Arrivederci. / ArrivederLa.|Goodbye. / Goodbye. (very formal)','A dopo! / A domani! / A presto!|See you later! / tomorrow! / soon!'],
'Introducing yourself':['Mi chiamo Sara. E tu?|I’m called Sara. And you?','Piacere!|Nice to meet you!','Di dove sei? / Di dov’è Lei?|Where are you from? (informal / formal)','Sono di Rotterdam.|I’m from Rotterdam.','Come stai? / Come sta?|How are you? (informal / formal)','Tutto bene, grazie. E tu?|All good, thanks. And you?'],
'Politeness and survival':['Per favore. / Per piacere.|Please.','Grazie mille! – Prego!|Thanks a lot! – You’re welcome!','Scusa. / Scusi.|Sorry, excuse me. (informal / formal)','Mi dispiace.|I’m sorry.','Non capisco. Può ripetere, per favore?|I don’t understand. Can you repeat that, please?','Più piano, per favore.|More slowly, please.','Come si dice “bike” in italiano?|How do you say “bike” in Italian?','Che cosa significa?|What does it mean?','Come si scrive?|How do you spell it?','Dov’è il bagno?|Where’s the toilet?','Quanto costa?|How much is it?','Un caffè, per favore.|A coffee, please.']},
idioms:[
'Magari!|if only|I wish! / If only!|– Vieni in Italia con noi? – Magari!','Boh!||No idea! (informal)|– Dov’è Marco? – Boh!','Dai!|give|Come on! / Go on!|Dai, vieni con noi!','Va bene.|it goes well|OK, fine.|Va bene, a domani.','Mamma mia!|my mum|Good heavens!|Mamma mia, che caldo!','Figurati! / Si figuri!|imagine|Don’t mention it! (informal / formal)|– Grazie! – Figurati!','Che bello!|what beautiful|How lovely!|Sei qui! Che bello!','In bocca al lupo! – Crepi!|in the wolf’s mouth – may it die|Good luck! – Thanks!|– Domani ho un esame. – In bocca al lupo!'],
ex:[
{t:'Essere or avere?',k:'gap',g:'Essere, avere, stare, chiamarsi',i:['Io {sono} di Amsterdam.','Noi {abbiamo} due gatti.','Tu {hai} fame? # avere fame = to be hungry.','Marta e Luca {sono} a casa.','Lei, signora, {è} molto gentile. # The formal Lei takes the third person.','Voi {siete} studenti?','I ragazzi {hanno} un esame. # hanno = they have; anno = year.','Mio padre {ha} sessant’anni. # Age uses avere.','Io non {ho} tempo.','Noi {siamo} pronti.']},
{t:'C’è or ci sono?',k:'gap',g:'C’è and ci sono',i:['{C’è} un bar qui vicino?','{Ci sono} tre camere.','Non {c’è} tempo.','Oggi {ci sono} molti turisti.','{C’è} Paola al telefono.','Nel frigo {ci sono} le uova. # le uova is plural.']},
{t:'Hard or soft?',k:'mc',g:'Alphabet and sounds',i:['Which word has a hard k sound? || *chiave || cena || ciao # ch before e or i is always hard.','Which word starts with a “sh” sound? || *sciopero || scuola || schermo # sc before e or i is soft.','Which word has a hard g? || *spaghetti || gelato || giorno','What does *anno* mean? || *year || they have || anus # They have = hanno.','Which spelling means “he/she is”? || *è || e || é','Which one is spelled correctly? || *perché || perchè || perche','Which letter is always silent? || *h || i || g']},
{t:'Write the number in words',k:'gap',g:'Numbers, days, months, seasons',i:['8 = {otto}','14 = {quattordici}','17 = {diciassette}','21 = {ventuno} # venti drops its i before uno.','28 = {ventotto}','33 = {trentatré} # Final tre takes an accent.','67 = {sessantasette}','90 = {novanta}','2000 = {duemila}']},
{t:'What do you say?',k:'mc',g:'Subject pronouns, tu and Lei',i:['You greet your doctor in the afternoon. || *Buongiorno, dottore. || Ciao, dottore. || Buonanotte, dottore.','Someone says “Grazie!” || *Prego! || Per favore! || Piacere!','You meet someone for the first time. || *Piacere! || Prego! || Salute!','You ask an older stranger how they are. || *Come sta? || Come stai? || Come va tu?','You bump into a stranger. || *Scusi! || Scusa Lei! || Prego!','A friend has an exam. || *In bocca al lupo! || Buon appetito! || Figurati!']},
{t:'Put the sentence in order',k:'ord',g:'Questions and negatives',i:['Non ho bisogno di aiuto. = I don’t need help.','Di dove sei tu? = Where are you from?','Oggi non c’è lezione. = There’s no class today.','Mi chiamo Anna e sono italiana. = My name is Anna and I’m Italian.','Quanti anni ha tua sorella? = How old is your sister?']}
],
read:[
{t:'Ciao, sono Marta',x:`Ciao! Mi chiamo Marta e ho ventotto anni. Sono italiana, di Bologna, ma abito a Utrecht, in Olanda. Sono infermiera.
A casa siamo in tre: io, Pieter e il gatto. Pieter è olandese e parla un po’ di italiano. Il gatto si chiama Pesto, ha due anni e ha sempre fame.
Oggi è domenica. Fuori c’è il sole, ma fa freddo. Io ho sonno, Pieter ha fretta e Pesto… ha fame!`,w:['infermiera|nurse','siamo in tre|there are three of us','un po’ di|a little','fuori|outside','fa freddo|it’s cold'],
q:['Dove abita Marta? || *A Utrecht || A Bologna || A Roma','Che lavoro fa? || *È infermiera || È insegnante || È medico','Chi è Pesto? || *Il gatto || Un amico || Il marito','Che giorno è? || *Domenica || Sabato || Lunedì','Chi ha fretta? || *Pieter || Marta || Pesto']},
{t:'Al bar',x:`– Buongiorno! Prego?
– Buongiorno. Un cappuccino e un cornetto, per favore.
– Certo. Il cornetto con la crema o con la marmellata?
– Con la crema, grazie. C’è un tavolo libero?
– Sì, ci sono due tavoli fuori.
– Perfetto. Quant’è?
– Tre euro e venti.
– Ecco. Scusi, dov’è il bagno?
– In fondo a destra.
– Grazie mille!
– Prego, buona giornata!`,w:['cornetto|croissant','libero|free','quant’è?|how much is it?','ecco|here you are','in fondo a destra|at the back on the right'],
q:['Che cosa beve il cliente? || *Un cappuccino || Un tè || Un caffè','Com’è il cornetto? || *Con la crema || Con la marmellata || Al cioccolato','Dove sono i tavoli liberi? || *Fuori || In fondo || A sinistra','Quanto paga? || *€ 3,20 || € 3,12 || € 2,30','Il cliente usa il tu o il Lei? || *Il Lei || Il tu # Scusi is the formal form.']}
]});
