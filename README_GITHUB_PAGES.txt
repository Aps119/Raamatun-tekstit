RAAMATTU – ALKUTEKSTIT V12 / GITHUB PAGES

Tämä kansio on julkaisuvalmis staattinen verkkosovelluspaketti GitHub Pagesia varten.

PAKETIN SISÄLTÖ
- index.html: sovellus
- manifest.webmanifest: asennettavan verkkosovelluksen asetukset
- sw.js: sovelluskuoren välimuisti ja offline-avaus
- icon-192.png ja icon-512.png: sovelluskuvakkeet

JULKAISU
1. Luo GitHubiin uusi repository, esimerkiksi raamattu-app.
2. Lisää tämän paketin KAIKKI tiedostot repositoryn juureen (älä lisää niitä alikansioon).
3. Repository > Settings > Pages.
4. Build and deployment: Deploy from a branch.
5. Branch: main; Folder: /(root); Save.
6. Odota GitHub Pagesin julkaisua. Osoite on yleensä https://KÄYTTÄJÄ.github.io/raamattu-app/.
7. Avaa osoite iPhonen Safarissa ja valitse Jaa > Lisää Koti-valikkoon.

HUOMIOITAVAA
- Julkaisu on staattinen PWA-verkkosovellus. HTTPS on GitHub Pagesissa käytössä.
- Sovelluksen ulkoiset alkuteksti-/käännösaineistot ja sanatutkimus-API edellyttävät verkkoyhteyttä ensimmäisellä latauksella. Sovelluksen oma IndexedDB-välimuisti voi säilyttää ladattuja aineistoja.
- STEPBible-sanakirja- ja morfologia-aineistoja ei ole paketoitu tähän julkaisuun valmiiksi. Ne tuodaan sovelluksen käyttöliittymän kautta erikseen.
- Sovelluksen tallennustila on selainkohtainen. Kotinäytöltä avattu sovellus käyttää omaa verkkosivustotallennustilaansa; Safariin ja kotinäyttöön tallennetut tiedot eivät välttämättä ole yhteisiä.
- Tämä paketti ei sisällä KR92- tai NWT-tekstiä.
- Ennen laajaa jakelua tarkista kunkin ulkoisen tekstiaineiston käyttöehdot.
