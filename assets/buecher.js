/* 9x KLUG: alle Bücher an EINER Stelle.
   Gilt für Startseite, alle Lösungsseiten und die Buchleiste.
   Neues Buch: einen weiteren Block { … } in BUECHER ergänzen, Bilder nach assets/ laden. */
/* <br class="hd"> in satz = Zeilenumbruch nur am Handy. */
/* Reihenfolge hier = Reihenfolge auf der Seite. Die Buchleiste am Handy zeigt nur die ersten zwei Bücher. */
window.BUECHER=[
  {
    id:'maenner',
    titel:'Für Männer',
    ueber:'Für Männer, die gern <em>recht</em> haben',
    name:'9x KLUG: Das Rätselbuch für Männer, die gern recht haben',
    unter:'200 Knobel- und Logikrätsel.',
    link:'https://www.amazon.de/dp/B0HY6KR2LG',
    cover:'maenner_cover.webp',coverB:760,coverH:1143,
    satz:'200 Logikrätsel mit eindeutiger Lösung. <br class="hd">Sechs Stufen, vom Einsteiger bis zum Neunmalklug.',
    seiten:['maenner_1.webp','maenner_2.webp','maenner_3.webp','maenner_4.webp']
  },
  {
    id:'wortsuche',                       /* kurz, klein, ohne Leerzeichen (für die Klickzählung) */
    titel:'Wortsuche',                    /* Kurztitel für Leiste und Spalte */
    ueber:'Wörter suchen statt <em>ausrasten</em>',   /* Titel im Buchbereich, <em> = orange */
    name:'9x KLUG Wortsuche – Wörter suchen statt ausrasten',
    unter:'Wörter suchen statt ausrasten.',
    link:'https://amzn.eu/d/0jdEn5T4',
    cover:'cover.webp',coverB:760,coverH:1169,
    satz:'200 Rätsel mit 2.400 Wörtern. <br class="hd">Quer, diagonal oder rückwärts, ganz ohne Beschwerdeformular.',   /* erscheint ab zwei Büchern */
    /* ab hier: ausführliche Ansicht, solange es nur ein Buch gibt */
    bereich:'Das Buch',
    zeile:'Das Leben ist schwer.<br><em>Wortsuche ein bisschen weniger.</em>',
    text:[
      'Warteschleifen, Parkplatzsuche, nervige Kollegen und Menschen, die auf „Allen antworten“ klicken. Der Alltag bietet genug Gründe, die Nerven zu verlieren. Dieses Buch bietet eine bessere Alternative: <strong>Wörter suchen statt ausrasten.</strong>',
      'Statt dich weiter aufzuregen, suchst du die passenden Wörter im Buchstabengitter. Quer, diagonal oder rückwärts. Ganz ohne Beschwerdeformular.'
    ],
    zahlen:[['200','Rätsel'],['2.400','Wörter'],['12','Wörter pro Rätsel']],
    fazit:'Endlich mal 200 Probleme, bei denen es eine direkte Lösung gibt!',
    seiten:['seite_1.webp','seite_2.webp','seite_3.webp','seite_4.webp','seite_5.webp','seite_6.webp','seite_7.webp']
  },
  {
    id:'kinder',
    titel:'Für Kinder',                   /* Kurztitel für Leiste und Spalte */
    ueber:'Das Rätselbuch für <em>Kinder</em>',   /* voller Titel über dem Text im Buchbereich (freiwillig, sonst steht dort der Kurztitel) */
    name:'9x KLUG – Das Rätselbuch für Kinder',
    unter:'Über 60 Rätsel ab 9 Jahren.',
    link:'https://www.amazon.de/dp/B0HXYMV14C',
    cover:'kinder_cover.webp',coverB:760,coverH:1140,
    satz:'Über 60 Rätsel für Kinder ab 9. <br class="hd">20 Minuten für ein Rätsel statt nach 2 Minuten fertig!',
    seiten:['kinder_1.webp','kinder_2.webp','kinder_3.webp','kinder_4.webp']
  }
];
/* Überschrift des Buchbereichs, sobald es zwei oder mehr Bücher gibt */
window.BUECHER_BEREICH={
  bereich:'Die Bücher',
  zeile:'Das Leben ist schwer.<br><em>Rätsel ein bisschen weniger.</em>',
  unter:'Endlich lösbare Probleme.'
};
