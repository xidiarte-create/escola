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
