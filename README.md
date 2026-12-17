# Aula Digital 5.1 — Escola Rosa Sensat

Puja a l'arrel del repositori GitHub Pages tots els fitxers del ZIP. No cal modificar Cloudflare. La pàgina conserva el generador de la versió 4.0 i afegeix el pas 5, que es desbloqueja després de generar activitats. La SA es genera en tres peticions a Gemini; es pot previsualitzar i exportar com a DOCX editable. El fitxer plantilla-sa.docx és la plantilla original amb el ZIP intern sense compressió (necessari per al lector integrat); no el substitueixis per una còpia recomprimida.

Fonts: Excel «Model de Programació d'una situació d'aprenentatge a l'educació bàsica», full PRI - CE i CA; PDF del Departament «Sabers de l’educació primària: Aranès i literatura a l’Aran, Llengua Castellana i Literatura, Llengua Catalana i Literatura» (pàgines 2–10), llicència CC BY-NC-SA indicada al document; infografia Vectors del Departament. Identificadors S interns al programa, no oficials. Criteris i competències de l'Excel, sabers del PDF, amb espais i salts de línia normalitzats. No s'ha verificat exhaustivament contra el DOGC consolidat. El docent ha de revisar la pertinència de la selecció i la proposta abans d'usar-la. Les mesures específiques es redacten condicionades a una valoració real, no a dades d'alumnes inventades.

Prova local: generació amb respostes simulades i descàrrega d'un Word de 11 taules sense cel·les buides, fitxer ZIP intern vàlid. No provat amb la clau Gemini real. Les propostes molt llargues poden superar el límit de 15.100 caràcters del Worker; el programa ho indica. La selecció automàtica pot emprar resums truncats del context; la sortida recupera els textos curriculars complets i els enunciats originals.


## Versió 5.1
- Menú lateral en cinc blocs numerats, amb ampliació independent.
- Normalització de respostes parcials de la SA, referents no vàlids descartats, objectius orientatius de suport, recuperació d’activitats i ajust de minuts.
- Els avisos de revisió apareixen a la vista i al Word. Els errors de connexió o quota continuen indicant-se.
- Proves simulades de resposta completa i incompleta, exportació DOCX amb onze taules. Cal provar l’API real.

## Versió 5.2
- Sessions de 45 minuts i total ajustat a múltiples de 45.
- Marc fix dels sis vectors i aplicació contextualitzada; propostes complementàries identificades. Font: infografia del Departament i article 3 del Decret 175/2022.
- Avisos de revisió destacats a la vista i al Word (16 punts, negreta i vermell fosc).
- Revisió docent necessària; la pertinència semàntica de les respostes de la IA no es pot garantir automàticament.

## Versió 6.0
Botó «Fer les activitats en línia» a les dues àrees. Obre una còpia de les activitats ja generades en una pestanya nova. Descarrega la fitxa HTML per compartir-la i obrir-la localment sense connexió ni contrasenya. Correcció automàtica de càlcul (inclòs quocient i residu) i preguntes tancades amb resposta inequívoca; la resta queda pendent de revisió docent. Descarrega respostes en TXT. Les respostes no s'envien a cap servidor. No és una plataforma d'exàmens ni de seguiment remot. Es manté el generador de SA de 45 minuts. S'ha recuperat el CSS de la portada que faltava al ZIP anterior.

## Versió 6.1 — Classroom
En obrir la pràctica, el docent pot introduir un enllaç de tasca de classroom.google.com. El botó Lliurar a Classroom comprova les respostes, descarrega el TXT i obre la tasca (o Classroom si no hi ha enllaç). L’alumne adjunta el fitxer i confirma Entrega manualment. No usa OAuth ni l’API de Classroom. No es transmeten dades a cap servidor des de la fitxa.

## Versió 6.2
Nou menú llengua-menu.html, generador dossier-sa.html i dossier-sa.js. Importa DOCX (JSZip), PDF textual (PDF.js), MD i TXT. Lectura local; el text revisat s’envia al Worker només en generar. Les biblioteques de lectura es carreguen de jsDelivr; si no estan disponibles, enganxeu el text. No OCR. La nova modalitat no modifica el Worker ni la generació de SA existent.

## Versió 6.3
Pràctica en línia de lectures i activitats: botons als passos 1, 2 i 3. Corregir marca camps incorrectes en vermell i correctes en verd. Les respostes breus es corregeixen només quan Gemini retorna una clau estructurada vàlida; les obertes queden per al docent. No es revelen solucions durant els reintents. No cal modificar Cloudflare. La modalitat de lectura no demana Classroom.

## Versió 6.4 — Enllaços compartibles
La pràctica interactiva obre `practica.html` amb la fitxa comprimida al fragment de la URL. Copia l'enllaç amb el botó de la pàgina i enganxa'l a Classroom. Funciona sense contrasenya ni servidor addicional; no inclou respostes personals. Les claus de correcció són accessibles en l'enllaç: només per a pràctica, no exàmens. Els enllaços molt llargs poden superar els límits de Classroom; divideix la fitxa en blocs. Els resultats es calculen localment i es poden descarregar, però no s'envien automàticament al docent. Cal un navegador modern amb suport de descompressió gzip.

## Versió 6.5
Les operacions de la pràctica compartida es mostren en vertical, amb xifres alineades i ratlla de càlcul; les divisions utilitzen la caixa tradicional. Es conserva la correcció, el percentatge i els enllaços existents.

## Versió 6.6
L’entrada llengua.html i l’entrada antiga llengua-menu.html mostren totes dues el menú. El generador original s’ha traslladat a llengua-generador.html. Pujar tots els fitxers, inclòs el nou generador.

## Versió 6.7
Menú de Matemàtiques: `matematiques.html` dona accés a `matematiques-calcul.html` i `matematiques-sa.html`. El nou catàleg `curriculum-matematiques.json` conté 171 sabers, 60 criteris i 8 competències matemàtiques del PDF aportat (Decret 175/2022), més els referents transversals de la base anterior. Les vinculacions són propostes pedagògiques revisables, no equivalències oficials. Sessions de 45 minuts, exportació DOCX amb plantilla existent, dossiers d’activitats (1–60), solucionari, teoria per saber i pràctica compartible. Cap canvi al Worker ni Classroom. Les peticions extenses poden superar el límit de 15.000 caràcters: divideix la selecció si cal.

## Versió 6.8
Temporització de sessions en matemàtiques i llengua: previsualització editable, mesos opcionals i Word amb la plantilla original `plantilla-temporitzacio.docx`. Matemàtiques: resum extractiu de cada sessió de la SA. Llengua: distribució determinista de les fases i identificadors d’activitats segons els minuts; la mateixa distribució consta a la SA. No requereix cap petició a Gemini. Els ajustos al resum no modifiquen la SA.

## Versió 6.9
Correcció del recompte d’activitats de llengua: conserva activitats vàlides per categoria, descarta sobrants i duplicats exactes, completa les mancants amb fins a tres peticions addicionals (blocs de cinc). Si no es completa, mostra el dossier parcial i les quantitats pendents; si no hi ha cap activitat vàlida, conserva el dossier anterior. No modifica Cloudflare.

## Versió 6.10
Llengua: 12 sessions fixes de 45 minuts (540 minuts). Una seqüència comuna distribueix totes les preguntes i activitats, inclosa ampliació, entre la lectura inicial, el desenvolupament, la síntesi i l’aplicació. La SA (previsualització i Word) conté una fila per sessió, i la temporització reutilitza les mateixes descripcions. Les sessions sense nous exercicis es dediquen a consolidació. Matemàtiques: 12 sessions per defecte, configurables com abans. No cal modificar Cloudflare.

## 6.11
Matemàtiques: exportació DOCX de la plantilla original compatible amb ZIP comprimit i no comprimit, descàrrega sense nova consulta a Gemini, capçaleres originals al visor i missatges específics d’error. La vista del navegador és orientativa; el Word conserva el format de la plantilla.

Matemàtiques: els blocs d’activitats incomplets ja no descarten el dossier. Es filtren exercicis invàlids i duplicats, es demanen només les mancants (fins a tres reintents per bloc i sis addicionals totals per execució). Si s’interromp la generació, es conserva el dossier parcial i es pot completar amb el mateix nombre seleccionat.

### 6.12
Pràctica vertical: les sumes, restes i multiplicacions permeten introduir unitats primer i afegir xifres cap a l’esquerra. El quocient i residu de les divisions mantenen els camps habituals. Es pot enganxar un resultat complet en ordre normal.

### 6.13
Matemàtiques: les justificacions dels vectors es demanen per identificador V1–V6. Si manca una justificació o és insuficient, es conserva la SA i s’incorpora una proposta complementària marcada [REVISIÓ DOCENT], sense atribuir-la a sessions existents ni fer peticions addicionals. Una resposta antiga amb sis posicions també és compatible; les llistes de longitud incorrecta no es reassignen per evitar desplaçar els vectors.

## 6.14
Multiplicacions en línia: un camp per cada producte parcial (unitats primer), zeros de posició alineats automàticament i camp de suma final. La correcció verifica tots els productes parcials i el resultat; cada multiplicació compta com un exercici.

## 6.15
Matemàtiques: dossier abans de la SA, distribució de les activitats A1…An en sessions, invalidació de la SA en regenerar el dossier, selector final d’impressió.

## Versió 6.16
Generació matemàtica per blocs de fins a cinc, amb numeració global, codis curts de sabers per petició (traduïts als identificadors curriculars originals), validació individual, suport de variants JSON i diagnòstic de rebuig. Redueix a dos i després a un exercici si no hi ha progrés. Conserva cada bloc vàlid i permet continuar. No inventa solucions ni vinculacions absents; si la quota o el servei fallen, informa del motiu.

## 6.17 — Llengua catalana per sabers
Tercera opció del menú de llengua: `llengua-sabers.html`. Catàleg `curriculum-llengua-sabers.json` extret de Aranes-Castella-Catala.pdf (primària, 25 pàgines, Decret 175/2022), 129 sabers i 69 criteris de l’àrea, 10 competències. Els criteris transversals es mantenen del catàleg anterior. Sessions fixes: 12 × 45 min. Dossier abans de SA, teoria, pràctica i impressió. No cal canviar el Worker.

## 6.18
- Matemàtiques: tercera opció per importar una SA (DOCX, PDF amb text, MD o TXT), amb la mateixa estructura que llengua catalana i instruccions específiques de matemàtiques.
- Els dossiers importats de les dues àrees utilitzen enllaços de pràctica compartibles; les respostes objectives amb clau vàlida es poden autocorregir.

## Versió 6.19
Temporització editable i descarregable en Word als dos generadors que importen una SA. Detecta el nombre de sessions quan consta explícitament (12 per defecte, revisable), relaciona A1–An amb les sessions i reutilitza la plantilla original. La generació fa una petició a Gemini i, si la resposta no supera la validació, un reintent.

## Versió 6.20 — Importar un dossier d’activitats i generar la SA
- Nou quart itinerari a Llengua catalana (també a l’entrada antiga) i Matemàtiques. Importa Word DOCX, PDF textual, TXT/MD o text enganxat. Extracció local, revisable, amb el curs obligatori i la contrasenya habitual. Els PDF escanejats requereixen text o Word original. El lector PDF necessita la biblioteca externa ja utilitzada per l’app.
- Pas 1: identifica els exercicis originals, continguts, format i dificultat per fragments. Pas 2: relaciona cada activitat amb sabers i criteris del catàleg del cicle; obté les competències associades a aquests criteris. Els textos curriculars de les taules es recuperen literalment dels JSON existents; no es creen codis. Les vinculacions són propostes pedagògiques revisables, no equivalències oficials. La SA té 12 sessions de 45 minuts, sis vectors amb propostes de revisió si falta evidència, vista prèvia, Word amb la plantilla original (11 taules) i temporització amb la plantilla existent. Les activitats originals sense una vinculació completa es marquen per revisar.
- Pas 3: nova generació independent d’1 a 60 activitats, prenent els tipus d’activitats originals en ordre cíclic. Respecta format, dificultat i apartats amb blocs editables de text, taules, operacions verticals i línies de resposta. Recupera font predominant, mida i pàgina del DOCX quan estan declarades. Activitats i solucionari en documents DOCX separats, vista prèvia i impressió. No és una còpia exacta de maquetació: imatges, gràfics complexos, estils avançats i PDFs escanejats requereixen revisió manual. Conserva els blocs vàlids si la resposta és parcial, amb opció de completar el dossier. No s'ha modificat Classroom ni el Worker.
- Validació: comprovació de sintaxi JavaScript; simulació local de les respostes del servei a les dues àrees, incloent importació DOCX, codis desconeguts, 12 sessions, respostes parcials i exportació; els DOCX resultants superen la validació ZIP i s’obren amb el lector DOCX. La prova automatitzada en navegador no s’ha pogut fer perquè no hi ha un executable Chromium operatiu; cal provar l’API real amb la contrasenya del centre.

## Versió 6.21 — Temporització amb numeració llegible
- Només canvia la presentació de la temporització (vista prèvia, Word i vista de sessions de llengua per sabers). Les referències A19, A20, P1, etc. es transformen en noms i numeració originals, quan es coneixen (p. ex., «Activitat 9»); per a materials generats es mostren «Activitat N» o «Pregunta N».
- Les referències internes de la SA, els codis de sabers (M2-44, L…, S…), els criteris, els catàlegs i les plantilles originals es mantenen. No cal modificar Cloudflare.
- Validació local: nou casos de format (inclòs l'exemple A19/A20 amb numeració original, preguntes, referència de mida de paper i codis curriculars), comprovació de sintaxi i verificació de la integritat dels catàlegs i plantilles. No es requereixen noves peticions a l'API.

## Versió 6.22 — Logotip als dossiers complementaris
- En el quart itinerari de matemàtiques i llengua, els DOCX de noves activitats i solucionaris incorporen el fitxer original `logo.png` a l'inici de la primera pàgina, amb proporcions conservades. El logotip queda incrustat al Word; no necessita connexió per veure's un cop descarregat. Si falta el PNG, es mostra un error i es conserven les activitats.
- Verificat amb quatre documents de prova (dossier i solucionari de cada àrea), integritat del ZIP intern, relació OOXML de la imatge, obertura DOCX i renderització amb LibreOffice. No afecta els sabers, la SA, la temporització ni el Worker.

## Versió 6.23 — Teoria i pràctica interactiva a partir del dossier importat
- Quart itinerari de totes dues àrees: pas 4, dossier teòric vinculat a les activitats originals, amb explicacions, exemples resolts pas a pas, esquemes/taules il·lustratives editables i recordatoris. Vista prèvia i Word amb el logotip del centre.
- Pas 5, preparació separada de les activitats originals i de les noves per resoldre en línia. Conserva els enunciats analitzats i, en les generades, els blocs de text, taules i operacions verticals. El docent pot revisar i modificar les claus de correcció abans de compartir la fitxa. Les preguntes obertes o sense clau fiable queden pendents de revisió i no compten en el percentatge automàtic.
- Enllaç compartible amb l'alumnat, correcció amb indicació vermella dels errors, percentatge i descàrrega del resultat. Sense integració nova amb Classroom. Les imatges originals no es recuperen del text extret; cal revisar els exercicis que en depenguin. Les il·lustracions del dossier teòric són esquemes i taules, no imatges generades.
- Validació amb simulació local de l'API en les dues àrees, exportació dels quatre documents Word, conservació dels blocs i comprovació d'enllaços de pràctica. Cal provar la generació real amb el servei i la contrasenya del centre. No cal modificar el Worker.
