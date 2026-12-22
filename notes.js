/* Quan fer servir cada element | quan no. Una línia per element. */
const NOTES=Object.fromEntries(`
capcalera|Per a llocs amb entre 3 i 7 seccions principals.|Si hi ha moltes seccions i subseccions: tria el megamenú.
pestanyes|Per repartir contingut del mateix tema que no cal veure alhora.|Si cal comparar el contingut de dues pestanyes.
fil|Per a llocs amb tres nivells o més, perquè es vegi on ets.|En llocs plans o en processos per passos.
paginacio|Per a llistats llargs on cal tornar a una pàgina concreta.|Si tot cap en una pantalla.
lateral|Per a aplicacions amb moltes seccions que es fan servir sovint.|En webs de poques pàgines: hi treu amplada.
menumobil|Per a webs amb més seccions de les que caben en un mòbil.|Si són 3 o 4 destinacions d'ús diari: tria la barra inferior.
passos|Per mostrar on ets en un procés de 3 a 5 etapes en ordre.|Si les etapes es poden fer en qualsevol ordre.
megamenu|Per a botigues o llocs amb moltes subseccions agrupables.|Amb menys de dues columnes d'enllaços.
index|Per a pàgines llargues amb diversos apartats.|Si la pàgina es llegeix en una o dues pantalles.
barrainferior|Per a aplicacions mòbils amb 3 a 5 destinacions principals.|Per a accions puntuals, com desar o eliminar.
arbre|Per a contingut dins de carpetes amb diversos nivells.|Si només hi ha un nivell: tria una llista.
shellresum|Com a primera pantalla d'una aplicació de gestió.|Si l'usuari només ve a fer una única tasca.
shelltasques|Per a aplicacions on la feina avança per estats.|Si les tasques no canvien d'estat.
shellxat|Per a bústies i atenció al client, amb llista i conversa juntes.|Per a comentaris curts sota un contingut.
hero|Per presentar un producte o servei que s'entén millor amb una imatge.|Si la imatge no aporta res: tria l'hero centrat.
interior|Per obrir les pàgines que no són la d'inici.|A la pàgina d'inici, que demana un missatge més fort.
herocolor|Per a un missatge únic i una sola acció.|Si cal explicar el producte abans de demanar res.
herovideo|Quan el moviment explica el producte millor que una foto.|Si el vídeo només decora: fa la pàgina més lenta.
heroform|Per captar contactes amb un formulari de 2 o 3 camps.|Si demanes moltes dades: porta-les a una pàgina a part.
herocerca|Quan la majoria de gent arriba sabent què busca.|Si hi ha pocs resultats possibles.
banda|Per a un avís temporal que afecta tot el lloc.|Per a missatges permanents o més d'un avís alhora.
targeta|Per mostrar opcions semblants que porten a una altra pàgina.|Si cal comparar moltes dades: tria una taula.
targetah|Per a llistes on la imatge ajuda però el text pesa més.|Si la imatge és el que fa decidir.
acordio|Per a preguntes i respostes que cadascú consulta per separat.|Si gairebé tothom ha de llegir tot el contingut.
cita|Per donar confiança amb paraules d'una persona real i identificada.|Si no tens permís o no pots dir de qui és.
temps|Per explicar fets o etapes en ordre cronològic.|Si l'ordre no importa: tria una llista.
avantatges|Per resumir 3 o 6 punts forts amb el mateix pes.|Si un punt és clarament més important que els altres.
textimatge|Per explicar una idea amb una imatge que la il·lustra.|Per a textos llargs: tria el text d'article.
equip|Quan saber qui hi ha al darrere dona confiança.|Si no tens dades o fotos actualitzades de tothom.
citadestacada|Per fer una pausa en un text llarg amb una frase que val la pena.|Més d'un cop per pàgina: perd força.
comparativa|Per triar entre 2 i 4 opcions amb les mateixes característiques.|Si les opcions no es poden comparar punt per punt.
article|Per a la portada d'un blog o un llistat de notícies.|Per a productes: tria la graella de productes.
textllarg|Per a articles, guies i pàgines legals.|Per a pàgines de venda que es llegeixen de passada.
comfunciona|Per explicar un procés de 3 o 4 passos abans de començar-lo.|Per mostrar el progrés dins del procés: tria passos.
comentaris|Quan vols conversa al voltant d'un contingut.|Si ningú no els podrà moderar.
xat|Per a respostes ràpides entre dues o més persones.|Per a consultes que es responen l'endemà.
activitat|Perquè un equip vegi què ha canviat i qui ho ha fet.|Per a avisos que demanen una resposta immediata.
botons|Per a accions. Un sol botó principal per pantalla.|Per anar a una altra pàgina enmig d'un text: tria un enllaç.
estats|Per definir com es veu el botó quan no es pot prémer o és perillós.|Desactivat sense explicar per què.
icones|Quan la icona és coneguda o l'espai és molt just.|Si la icona sola pot voler dir més d'una cosa.
enllac|Per portar a una altra pàgina o apartat.|Per desar, enviar o eliminar: tria un botó.
accions|Per a accions secundàries sobre un element d'una llista.|Per a l'acció principal: s'ha de veure sense obrir res.
segments|Per canviar entre 2 i 5 vistes del mateix contingut.|Amb més opcions o textos llargs: tria un selector.
dividit|Quan una acció té una versió habitual i algunes variants.|Si les variants no tenen relació entre elles.
flotant|Per a l'acció més freqüent d'una pantalla mòbil.|Si tapa contingut o hi ha diverses accions importants.
camp|Per a respostes curtes i lliures.|Si les respostes possibles són poques: tria un selector.
error|Quan una dada no és vàlida. Digues què passa i com arreglar-ho.|Mentre la persona encara escriu.
seleccio|Per triar una opció entre 6 i 15.|Amb 5 opcions o menys: tria l'opció única.
caselles|Per triar-ne diverses, o per acceptar una condició.|Si només se'n pot triar una.
opcio|Per triar-ne una de sola entre 2 i 5, totes visibles.|Amb moltes opcions: tria un selector.
area|Per a respostes de més d'una línia.|Per a dades curtes, com un nom o un telèfon.
data|Per a dates properes, com una reserva.|Per a la data de naixement: és més ràpid escriure-la.
interruptor|Per activar un ajust que s'aplica a l'instant.|Si cal prémer Desa: tria una casella.
cercador|Quan hi ha molt contingut i la gent sap què busca.|Si tot el contingut es veu d'un cop d'ull.
lliscador|Per a valors aproximats dins d'un rang.|Si cal una xifra exacta: tria un camp.
fitxer|Per adjuntar documents o imatges. Digues formats i mida màxima.|Si la dada es pot escriure en un camp.
acces|Per a persones que ja tenen compte.|Per consultar contingut que no cal protegir.
contacte|Per a consultes obertes amb pocs camps.|Si la gent espera resposta immediata: tria el xat.
autocompletat|Per a llistes llargues, com poblacions o clients.|Amb menys de 15 opcions: tria un selector.
formpassos|Per a formularis llargs que es poden dividir per temes.|Amb menys de 6 camps: posa'ls junts.
valoracio|Per recollir una opinió ràpida i comparable.|Si necessites saber el perquè: afegeix-hi un camp.
codi|Per confirmar un correu o un telèfon.|Com a única protecció d'un compte important.
registre|Quan cal guardar dades de la persona entre visites.|Abans que la persona vegi què en traurà.
quantitat|Per a quantitats petites, d'1 a 10.|Per a quantitats grans: tria un camp numèric.
filtres|Per a llistats llargs amb diverses característiques.|Amb menys de 10 resultats.
configuracio|Per reunir preferències que es canvien de tant en tant.|Per a opcions que es fan servir cada dia.
accesdoble|Quan l'accés també ha de transmetre la marca.|En eines internes on la rapidesa és el que compta.
persones|Per a elements amb la mateixa estructura i poca informació.|Si hi ha més de 3 dades per element: tria una taula.
etiquetes|Per marcar un estat o una categoria amb una o dues paraules.|Com a botó: sembla que no es pugui prémer.
taula|Per comparar dades amb les mateixes columnes.|Per a dues columnes amb text llarg: tria una llista.
taulaf|Per gestionar registres que cal filtrar sovint.|Si la llista és curta i sempre es veu sencera.
indicadors|Per a 3 o 4 xifres que es miren cada dia.|Si la xifra no té res amb què comparar-se.
barres|Per comparar quantitats entre categories.|Per veure una evolució en el temps: tria línies.
calendari|Per veure o triar dies tenint en compte què hi ha ocupat.|Per a una llista de cites properes: tria una llista.
kanban|Per seguir feina que passa per estats.|Si hi ha desenes de tasques per columna.
linies|Per mostrar una evolució en el temps.|Per comparar categories sense ordre: tria barres.
circular|Per mostrar parts d'un total, amb 2 a 4 parts.|Amb més parts o valors molt semblants: tria barres.
tasques|Per a pendents que una persona va tancant.|Si la feina té diversos estats: tria el kanban.
progres|Quan se sap quant falta per acabar.|Si no se sap la durada: tria l'indicador de càrrega.
avisos|Per a un resultat o un problema que cal llegir a la pàgina.|Per a confirmacions menors: tria una notificació.
notificacio|Per confirmar una acció i, si cal, desfer-la.|Per a errors o informació que no es pot perdre.
buit|Quan encara no hi ha dades. Digues què fer per tenir-ne.|Si el buit és un error de connexió.
carrega|Quan ja se sap quina forma tindrà el contingut.|Per a esperes de menys d'un segon.
girador|Per a esperes curtes sense durada coneguda.|Per a esperes llargues: digues què està passant.
pagerror|Quan una adreça no existeix. Ofereix una sortida clara.|Per a errors dins d'un formulari.
confirmacio|En acabar un procés important, com una compra o reserva.|Per a accions petites, com desar un canvi.
desplegable|Per agrupar accions relacionades darrere d'un botó.|Si només n'hi ha una o dues: mostra-les.
dialeg|Per a decisions que cal prendre abans de continuar.|Per donar informació que no demana cap resposta.
ajuda|Per aclarir una icona o un terme amb una frase curta.|Per a informació imprescindible: en mòbil costa de veure.
panell|Per veure o editar un detall sense perdre la llista.|Per a formularis llargs: porta'ls a una pàgina.
popover|Per a una mica d'informació o accions al costat d'un element.|Si el contingut és llarg: tria el panell lateral.
ampliada|Quan els detalls de la imatge importen.|Per a imatges decoratives.
ordres|Per a persones expertes que treballen amb el teclat.|Com a única manera d'arribar a una acció.
galeria|Per mostrar diverses imatges amb el mateix valor.|Si una imatge és molt més important que la resta.
imatgepeu|Quan la imatge necessita context o autoria.|Per a imatges decoratives.
avatar|Per reconèixer persones d'un cop d'ull.|Sense nom a prop, si hi ha dues persones amb les mateixes inicials.
carrusel|Per a imatges del mateix tema en poc espai.|Per a missatges importants: molta gent només veu el primer.
video|Per ensenyar un procés o un ús real.|Sense subtítols o si la informació ja és al text.
mapa|Quan la gent s'ha de desplaçar fins a un lloc.|Si no hi ha atenció presencial.
audio|Per a pòdcasts, entrevistes o pronunciacions.|Amb reproducció automàtica.
peu|A totes les pàgines web, amb contacte i textos legals.|A les pantalles de treball d'una aplicació.
preus|Per a 2 a 4 plans. Destaca'n només un.|Si el preu depèn de cada cas: ofereix un pressupost.
butlleti|Quan la gent ja ha vist prou per voler-ne més.|Tan bon punt s'obre la pàgina.
crida|Al final d'una pàgina, amb una sola acció.|Repetida a cada secció.
logos|Quan tens permís i els noms són coneguts pel teu públic.|Amb marques que no ho han autoritzat.
galetes|Quan fas servir galetes que necessiten consentiment.|Amb el botó de rebutjar amagat o menys visible.
producte|Per decidir una compra: imatge, preu i opcions junts.|Per presentar tot el catàleg: tria la graella.
productes|Per explorar un catàleg i comparar per imatge i preu.|Si la decisió depèn de dades tècniques: tria una taula.
cistella|Per revisar i corregir abans de pagar.|Si només es pot comprar una cosa: ves directe a pagar.
comanda|Durant el pagament, amb totes les despeses a la vista.|Per afegir-hi despeses que no s'havien vist abans.
`.trim().split('\n').map(l=>{const[i,a,b]=l.split('|');return[i,[a,b]]}));
