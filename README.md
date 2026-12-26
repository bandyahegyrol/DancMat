# Táncmatrac

Böngészős ritmusjáték USB-s táncmatrachoz és billentyűzethez. Táncolj helyi zenére vagy videóra, illetve vezéreld a kapcsolt YouTube-lejátszót a matrac Start és Stop gombjaival.

## Gyors indítás Windows alatt

A ZIP-et először csomagold ki. Ha Gitből klónoztad a projektet, nyisd meg a projekt mappáját. A fájlokat tartsd együtt.

| Hangforrás | Mit nyiss meg? | Mi szükséges hozzá? |
| --- | --- | --- |
| Helyi zene vagy videó | [Tancmatrac-javitott.html](./Tancmatrac-javitott.html) | A fájlformátumot támogató böngésző |
| YouTube közös vezérléssel | [Inditas.cmd](./Inditas.cmd) | Windows, [Node.js LTS](https://nodejs.org/), internet és lehetőleg asztali Chrome |

A játékhoz nem kell csomagokat telepíteni az npm-mel. A YouTube-segédprogram a Node.js beépített moduljait használja.

## Első játék

1. Csatlakoztasd a matracot, kattints a játék lapjára, majd lépj a bal nyílra.
2. Kövesd a képernyőn jelzett sorrendet. Minden lépés után emeld fel a lábad. A kijelzőn másodpercben láthatod, meddig érzékeli a játék a lenyomást.
3. A **Matrac** részen kattints a **Start** mezőre, majd nyomd meg a matrac megfelelő gombját. Ismételd meg a **Stop** mezővel. Ehhez a Select gombot is használhatod.
4. Válassz hangforrást és nehézséget, majd nyomd meg az **Indítás** gombot. A játék lapja maradjon előtérben.

Matrac nélkül a billentyűzet **← ↓ ↑ →** gombjaival is játszhatsz. A teljes képernyőből az **Esc** gombbal léphetsz ki.

## Zene és előzetes elemzés

### Helyi fájl

A **Teljes dal elemzése** részen válassz egy hang- vagy videófájlt. A böngésző helyben elemzi a teljes számot. Várd meg a becsült tempót és a szakaszok összesítését, majd indítsd a játékot.

### YouTube

1. Futtasd az Inditas.cmd fájlt. A kis méretűre állított segédprogram maradjon nyitva.
2. Illeszd be a videó linkjét, és kattints a **Lejátszó megnyitása** gombra.
3. A játékban kattints a **YouTube kép és hang** gombra. A megosztási ablakban válaszd a **Táncmatrac – YouTube** böngészőlapot, és engedélyezd a lap hangjának megosztását.
4. Előzetes elemzéshez állítsd meg a videót az elején, majd válaszd az **Elemzés játék nélkül** gombot. Ez egy teljes lejátszásnyi időt igényel. A játék lapját közben hagyd elöl.
5. Az elemzés végén nyomd meg a **Start** gombot. A **Stop** a kapcsolt videót is szünetelteti.

Ha rögtön játszanál, a 4. lépést kihagyhatod. Élő módban a játék késve reagálhat a zenei váltásokra. A lapmegosztás önmagában csak képet és hangot ad át. A közös vezérléshez a játékból megnyitott lejátszó szükséges.

## Lépések és nehézség

- **Egyszerű nyíl** – lépj rá, amikor a felső kerethez ér.
- **Összekötött ← →** – egyszerre érkezz a két oldalsó nyílra.
- **Hosszú színes sáv** – tartsd a lábad a nyílon a sáv végéig. Közben a másik lábaddal is kaphatsz feladatot.

| Szint | Mire számíts? |
| --- | --- |
| Kezdő | Ritkább lépések, hosszabb pihenők |
| Normál | Ütésenkénti lépések, ugrások és kitartások |
| Haladó | Félütéses kombinációk, lépések kitartás közben |
| Profi | Hosszabb gyors sorozatok és ritmusváltások |

Az ugrásokat és a kitartásokat külön kikapcsolhatod. Ha a matrac nem jelzi egyszerre a két oldalsó nyilat, kapcsold ki a páros ugrásokat.

### Hogyan lesz ismételhető a koreográfia?

Az alapmintát a YouTube-videó azonosítója vagy a helyi fájl neve határozza meg. A **Dalazonosító** mezővel ezt felülírhatod. Így különböző feltöltésekhez is használhatod ugyanazt az alapmintát.

A **Zenei szakaszok követése** a hangerő és a ritmus változásaiból, valamint ismétlődő hangmintákból becsüli a kiállásokat, dobváltásokat és refréneket. A felismerés tévedhet, különösen változó tempónál. A rögzített alapmintához kapcsold ki ezt a funkciót, és tartsd azonosan a nehézséget, a tempót és a lépéstípusokat.

## Hibaelhárítás

| Jelenség | Mit próbálj ki? |
| --- | --- |
| A játék nem látja a matracot | Kattints a játék lapjára, majd nyomj meg egy gombot. Windows alatt a Win + R után a joy.cpl paranccsal ellenőrizheted a vezérlőt. |
| Nincs hangjel | Oszd meg újra a lejátszó böngészőlapját hanggal együtt. |
| Nem nyílik meg a lejátszó | Ellenőrizd a Node.js telepítését a node --version paranccsal, és engedélyezd az új lap megnyitását. |
| A videó nem indul | Kattints egyszer a videóra. Ha a beágyazás tiltott, próbálj másik videót vagy hagyományos lapmegosztást. |
| A lépések elcsúsznak | Próbáld a ritmuskopogtatást, a kézi BPM-et vagy a találati időkorrekciót. Eltérő dalverziónál taníttasd újra a szakaszokat. |

## Működés és adatok

A [helyi segédprogram](./Lejatszo.cjs) csak a saját gépen, a 127.0.0.1 címen és a 18763-as porton szolgálja ki a [lejátszóoldalt](./Lejatszo.html). A YouTube-lejátszó internetkapcsolatot használ. Játék után zárd be a böngészőlapokat és a segédprogram ablakát is.

A játék a böngésző helyi tárhelyén mentheti a gombkiosztást, a nehézséget és az élő elemzés szakaszjelöléseit. Hangfelvételt nem ment. Másik böngészőben vagy új mappából indítva újra szükség lehet a betanításra.
