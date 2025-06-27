// app/datenschutz/page.tsx
import Link from "next/link";

export default function DatenschutzPage() {
    return (
        <main className="max-w-3xl mx-auto px-4 py-8 prose prose-neutral">
            <Link href="/" className="text-blue-600">Zurück</Link>
            <h1>Datenschutzerklärung</h1>

            <h2>1. Verantwortlicher</h2>
            <p>
                Florian Pescollderungg<br />
                Lupwaldstraße 13, 39030 Pfalzen<br />
                info.guestmind@gmail.com
            </p>

            <h2>2. Zugriffsdaten und Hosting</h2>
            <p>
                Beim Aufruf dieser Website werden automatisch Informationen durch den Hosting-Provider (Vercel Inc.)
                verarbeitet: IP-Adresse (gekürzt oder anonymisiert gespeichert), Browsertyp, Betriebssystem,
                Referrer-URL, Datum und Uhrzeit. Diese Daten dienen der Bereitstellung der Website und der Systemsicherheit.
                Eine Zusammenführung mit anderen Datenquellen erfolgt nicht.
            </p>

            <h2>3. Webanalyse mit Vercel Analytics</h2>
            <p>
                Wir nutzen <strong>Vercel Web Analytics</strong>, um anonymisierte Daten über die Nutzung unserer Website zu
                sammeln. Dabei werden keine Cookies gesetzt und keine personenbezogenen Daten gespeichert.
            </p>
            <p>
                <strong>Dienstanbieter:</strong><br />
                Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA<br />
                <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
                    https://vercel.com/legal/privacy-policy
                </a>
            </p>

            <h2>4. Anonyme Speicherung von Nutzerfragen</h2>
            <p>
                Wenn du dem digitalen Concierge eine Frage stellst, wird der eingegebene Text ohne Personenbezug gespeichert.
                Es werden keine IP-Adressen, Namen oder Standortdaten gespeichert. Die Speicherung dient ausschließlich der
                Verbesserung des KI-Systems.
            </p>

            <h2>5. Verwendung von KI-Diensten</h2>
            <p>
                Zur Beantwortung deiner Anfragen wird ein KI-Modell von OpenAI / Cohere genutzt. Deine Eingaben werden an
                den Dienstleister übertragen und dort automatisiert verarbeitet.
            </p>
            <p>
                <strong>Mögliche Anbieter:</strong><br />
                - OpenAI, L.L.C., 3180 18th Street, San Francisco, CA 94110, USA<br />
                - Cohere Inc., 210 King Street East, Toronto, ON, Canada
            </p>
            <p>
                Die Übermittlung erfolgt gemäß Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse) i.V.m. Art. 46 DSGVO
                (Standardvertragsklauseln).
            </p>

            <h2>6. Speicherdauer</h2>
            <p>
                Daten werden nur so lange gespeichert, wie es für den jeweiligen Zweck erforderlich ist. Anonymisierte Daten
                können dauerhaft gespeichert werden.
            </p>

            <h2>7. Deine Rechte</h2>
            <p>
                Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch und Datenübertragbarkeit.
                Du hast außerdem das Recht, dich bei einer Datenschutzaufsichtsbehörde zu beschweren.
            </p>

            <h2>8. Kontakt zum Datenschutz</h2>
            <p>
                Bei Fragen zum Datenschutz kannst du dich an uns wenden:<br />
                Florian Pescollderungg<br />
                Lupwaldstraße 13, 39030 Pfalzen<br />
                info.guestmind@gmail.com
            </p>

            <h2>9. Änderungen dieser Datenschutzerklärung</h2>
            <p>
                Wir behalten uns vor, diese Datenschutzerklärung anzupassen. Die jeweils aktuelle Version ist auf dieser Seite
                einsehbar.
            </p>
            <Link href="/" className="text-blue-600">Zurück</Link>
        </main>
    );
}
