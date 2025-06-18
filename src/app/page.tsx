import {ChatWindow} from "@/components/ChatWindow";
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
    if (host.includes("guestmind-frontend")){
        tenantSlug = 'demo'
    }
    else if (!host.includes('.')) {
        tenantSlug = 'demo'
    }

    const { data: config, error } = await supabase
        .from('tenants')
        .select('*')
        .eq('slug', tenantSlug)
        .single();

    if (error || !config) {
        return <div>Sorry! We could not find that hotel.</div>;
    }

    return (
        <main className="min-h-screen bg-gray-50">
            <ChatWindow tenantID={config.id}/>
        </main>
    );
}

