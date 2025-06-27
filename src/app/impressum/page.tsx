// app/impressum/page.tsx
import Link from "next/link";

export default function ImpressumPage() {
    return (
        <main className="max-w-3xl mx-auto px-4 py-8 prose prose-neutral">
            <Link href="/" className="text-blue-600">Zurück</Link>
            <h1>Impressum</h1>

            <h2>Angaben gemäß Art. 1, Abs. 125, Gesetz Nr. 124/2017 und Art. 49 Konsumentenschutzgesetz</h2>

            <p><strong>Verantwortlich für den Inhalt dieser Website:</strong></p>
            <p>
                Florian Pescollderungg<br />
                Lupwaldstr. 13<br />
                39030 Pfalzen, Italien]<br />
                Tel: +39 3456969554<br />
                E-Mail: info.guestmind@gmail.com
            </p>

            <h2>Haftungsausschluss</h2>
            <p>
                Trotz sorgfältiger inhaltlicher Kontrolle übernehmen wir keine Haftung für die Inhalte externer Links.
                Für den Inhalt der verlinkten Seiten sind ausschließlich deren Betreiber verantwortlich.
            </p>

            <h2>Urheberrecht</h2>
            <p>
                Die durch den Seitenbetreiber erstellten Inhalte und Werke auf dieser Website unterliegen dem italienischen
                Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der
                Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
            <Link href="/" className="text-blue-600">Zurück</Link>
        </main>
    );
}
