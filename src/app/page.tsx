import { ChatWindow } from "@/components/ChatWindow";
import { createClient } from '@supabase/supabase-js';
import { headers } from 'next/headers';

export default async function HomePage() {
    const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const host = (await headers()).get('host') ?? 'demo.guestmind.net';
    let tenantSlug = host.split('.')[0]
    //for dev purposes
    if (host.includes("guestmind-frontend") || !host.includes(".")) {
        tenantSlug = "demo";
    }

    const { data: config, error } = await supabase
        .from('tenants')
        .select('*')
        .eq('slug', tenantSlug)
        .single();

    if (error || !config) {
        console.error(error);
        return (
            <div className="flex items-center justify-center h-full text-center">
                <p className="text-lg">We couldn’t find that hotel. Please check the link.</p>
            </div>
        );
    }


    return (
        <ChatWindow tenantID={config.id} />
    );
}
