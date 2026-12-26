/* ======================================================================
   KLASSEN-ACADEMIES – welche Klasse welche Missionen sieht
   Link für die Klasse:  https://brinckmann-design.github.io/academy/?k=CODE
   (QR-Codes und Links stehen in der Lehrkraft-Übersicht „Meine Academies“: /academy-klassen/)

   - Der CODE hat absichtlich einen schwer zu erratenden Zusatz (z. B. 11a-7k3m),
     damit Lernende nicht einfach die Academy einer anderen Klasse aufrufen.
   - Wer einmal über den Klassen-Link kam, landet auf diesem Gerät immer wieder in seiner Klassen-Academy
     (auch über die Zurück-Knöpfe der Escape Rooms).
   - Missionen werden über ihre Adresse (href aus missionen.js) freigegeben. Die Lehrkraft kann sie später
     in „Meine Academies“ per Auswahlmenü / ✕ ändern – das wird im Google-Script gespeichert.
   - Optional  bild: "GI-3"  (nur mit neuem Design): festes Kachelbild aus /galaxie-v2/assets/academy-….webp
   - Neue Klasse: einfach einen weiteren Eintrag anlegen. Code nachträglich ändern = alter Link geht nicht mehr.
   - missionen: ACA_ALLE = alle Missionen aus missionen.js (auch neue). Oder eine eigene Liste: ["/gestaltgesetze/", "/timer/"]
   Nur Klassennamen eintragen, keine Namen von Lernenden.
   ====================================================================== */
const ACA_ALLE = (window.ACA_SECTIONS || []).flatMap((s) => s.items.map((i) => i.href));
window.ACA_KLASSEN = {
  "gg26-fdna": { name: "GG26", stufe: "", missionen: ACA_ALLE },
  "ft26-u2x8": { name: "FT26", stufe: "", missionen: ACA_ALLE },
  "ft25-z5re": { name: "FT25", stufe: "", missionen: ACA_ALLE },
  "ft24-zyg5": { name: "FT24", stufe: "", missionen: ACA_ALLE },
  "bfs26-yya4": { name: "BFS26", stufe: "", missionen: ACA_ALLE },
};
