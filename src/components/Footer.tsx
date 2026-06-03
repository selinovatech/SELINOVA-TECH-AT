export default function Footer() {
  return (
    <>
      <footer className="nm-footer">
        <div className="nm-foot-col">
          <h4>NexusMarket</h4>
          <a href="#">Über uns</a>
          <a href="#">Wie es funktioniert</a>
          <a href="#">Preise</a>
          <a href="#">Blog</a>
        </div>
        <div className="nm-foot-col">
          <h4>Marktplatz</h4>
          <a href="#">Webseiten kaufen</a>
          <a href="#">Webseiten mieten</a>
          <a href="#">Angebot einstellen</a>
          <a href="#">Bewertungen</a>
        </div>
        <div className="nm-foot-col">
          <h4>Rechtliches</h4>
          <a href="#">Kaufverträge (PDF)</a>
          <a href="#">Mietverträge (PDF)</a>
          <a href="#">Datenschutz</a>
          <a href="#">AGB</a>
        </div>
        <div className="nm-foot-col">
          <h4>Kontakt</h4>
          <a href="mailto:info@nexusmarket.de">info@nexusmarket.de</a>
          <a href="#">+49 30 12345678</a>
          <a href="#">Support Chat</a>
        </div>
      </footer>
      <div className="nm-foot-bottom">
        © 2024 NEXUSMARKET GMBH · ALLE ANGEBOTE GEPRÜFT · GDPR KONFORM · IMPRESSUM
      </div>
    </>
  );
}
