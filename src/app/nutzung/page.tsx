// app/nutzung/page.tsx
import Link from "next/link";

export default function NutzungsbedingungenPage() {
    return (
        <main className="max-w-3xl mx-auto px-4 py-8 prose prose-neutral">
            <Link href="/" className="text-blue-600">Zurück</Link>
            <h1>Nutzungsbedingungen</h1>

            <h2>1. Geltungsbereich</h2>
            <p>
                Diese Nutzungsbedingungen gelten für die Nutzung des digitalen Concierge-Dienstes („Guestmind“), welcher
                über diese Website bereitgestellt wird. Die Website wird in Italien betrieben und unterliegt italienischem Recht.
                Mit der Nutzung erklärst du dich mit diesen Bedingungen einverstanden.
            </p>

            <h2>2. Verantwortlicher Anbieter</h2>
            <p>
                Verantwortlich für die Inhalte und den Betrieb dieser Website ist:<br />
                Florian Pescollderungg<br />
                Lupwaldstraße 13, 39030 Pfalzen<br />
                info.guestmind@gmail.com
            </p>

            <h2>3. Dienstbeschreibung</h2>
            <p>
                Guestmind bietet automatisierte Informationen und Unterstützung durch eine Künstliche Intelligenz.
                Die Inhalte basieren auf verfügbaren Informationen und können unvollständig oder fehlerhaft sein.
                Der Dienst ist informativ und ersetzt keine persönliche Beratung.
            </p>

            <h2>4. Nutzung und Pflichten</h2>
            <p>
                Der Dienst darf nur im gesetzlich zulässigen Rahmen und nicht missbräuchlich verwendet werden.
                Die Nutzung ist kostenfrei und erfolgt auf eigenes Risiko.
                Eine dauerhafte Verfügbarkeit des Dienstes kann nicht garantiert werden.
            </p>

            <h2>5. Haftung</h2>
            <p>
                Der Betreiber übernimmt keine Haftung für Schäden, die durch fehlerhafte Informationen, Nichtverfügbarkeit oder
                Fehlfunktionen des Dienstes entstehen – außer bei Vorsatz oder grober Fahrlässigkeit.
            </p>

            <h2>6. Datenschutz</h2>
            <p>
                Es werden keine personenbezogenen Daten gespeichert. Die gestellten Anfragen werden ausschließlich anonymisiert
                verarbeitet. Weitere Informationen findest du in der <a href="/datenschutz">Datenschutzerklärung</a>.
            </p>

            <h2>7. Geistiges Eigentum</h2>
            <p>
                Alle Inhalte, Texte und Technologien auf dieser Website sind urheberrechtlich geschützt.
                Eine Nutzung oder Vervielfältigung ist nur mit ausdrücklicher Genehmigung zulässig.
            </p>

            <h2>8. Gerichtsstand</h2>
            <p>
                Für sämtliche Rechtsstreitigkeiten gilt das Recht der Italienischen Republik.
            </p>

            <h2>9. Änderungen</h2>
            <p>
                Der Betreiber behält sich vor, diese Nutzungsbedingungen jederzeit zu ändern. Die aktuelle Version ist jederzeit
                auf dieser Website einsehbar.
            </p>
            <Link href="/" className="text-blue-600">Zurück</Link>
        </main>
    );
}
