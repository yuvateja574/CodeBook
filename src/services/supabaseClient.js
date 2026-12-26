
import { createClient } from "@supabase/supabase-js";

import {
    desktopAuthStorage
} from "./desktopAuthStorage.js";

const supabaseUrl =
    import.meta.env.VITE_SUPABASE_URL;

const supabaseKey =
    import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

const isDesktop = Boolean(
    window.codebookDesktop?.isDesktop
);

export const isSupabaseConfigured = Boolean(
    supabaseUrl && supabaseKey
);

const authOptions = {

    persistSession: true,

    autoRefreshToken: true,

    detectSessionInUrl: !isDesktop,

    ...(isDesktop
        ? {
            storage: desktopAuthStorage,
            flowType: "implicit"
        }
        : {})
};

export const supabase = isSupabaseConfigured

    ? createClient(
        supabaseUrl,
        supabaseKey,
        {
            auth: authOptions
        }
    )

    : null;

export function getSupabase() {

    if (!supabase) {

        throw new Error(
            "CodeBook cloud authentication is not configured."
        );
    }

    return supabase;
}
