
export default function Footer() {
    return (
        <footer className="w-full border-t mt-16 bg-gray-50 dark:bg-neutral-900 text-sm text-gray-600 dark:text-gray-300">
            <div className="border-t text-center text-xs text-gray-400 bg-white dark:bg-neutral-950 py-2">
                <a href="/datenschutz" className="hover:underline">Datenschutz</a> ·{" "}
                <a href="/nutzung" className="hover:underline">Nutzung</a> ·{" "}
                <a href="/impressum" className="hover:underline">Impressum</a>
            </div>
        </footer>
    );
}
