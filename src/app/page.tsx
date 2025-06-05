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



    console.log(host + "; "+tenantSlug)

    const { data: config, error } = await supabase
        .from('tenants')
        .select('*')
        .eq('slug', tenantSlug)
        .single();

    if (error || !config) {
        return <div>Tenant not found</div>;
    }

    return (
        <main className="min-h-screen bg-gray-50 font-serif">
            <div
                className="text-center py-6 text-2xl font-bold"
                style={{ color: config.primary_color }}
            >
                {config.name} Infochat
            </div>
            <ChatWindow />
            {/* pass config to your chat UI */}
        </main>
    );
}

