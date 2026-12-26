import { getSupabase } from "./supabaseClient.js";

// Register a new user
export async function registerUser(
  name,
  email,
  password
) {
  const { data, error } =
    await getSupabase().auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: name.trim(),
        },
      },
    });

  if (error) throw error;

  return data;
}

// Login
export async function loginUser(email, password) {
  const { data, error } =
    await getSupabase().auth.signInWithPassword({
      email: email.trim(),
      password,
    });

  if (error) throw error;

  return data;
}

// Logout

export async function logoutUser() {

    const isDesktop = Boolean(
        window.codebookDesktop?.isDesktop
    );

    try {

        console.log("[CodeBook Auth] Logout started");

        const { error } =
            await getSupabase().auth.signOut({
                scope: isDesktop
                    ? "local"
                    : "global"
            });

        if (error) {
            throw error;
        }

        console.log("[CodeBook Auth] Logout successful");

        return true;

    } catch (error) {

        console.error(
            "[CodeBook Auth] Error name:",
            error.name
        );

        console.error(
            "[CodeBook Auth] Error message:",
            error.message
        );

        console.error(
            "[CodeBook Auth] Error code:",
            error.code ?? "Unknown"
        );

        throw error;
    }
}


// Get current session
export async function getSession() {
  const { data, error } =
    await getSupabase().auth.getSession();

  if (error) throw error;

  return data.session;
}

// Get current user
export async function getCurrentUser() {
  const { data, error } =
    await getSupabase().auth.getUser();

  if (error) throw error;

  return data.user;
}

// Send password reset email
// Send password reset email
export async function forgotPassword(email) {
  const isDesktop = Boolean(
    window.codebookDesktop?.isDesktop
  );

  const redirectTo = isDesktop
    ? "https://code-book-phi.vercel.app/?auth=reset-password"
    : `${window.location.origin}/?auth=reset-password`;

  const { data, error } =
    await getSupabase().auth.resetPasswordForEmail(
      email.trim(),
      { redirectTo }
    );

  if (error) throw error;

  return data;
}

// Update password
export async function resetPassword(password) {
  const { data, error } =
    await getSupabase().auth.updateUser({
      password,
    });

  if (error) throw error;

  return data;
}

// Listen for authentication changes
export function subscribeToAuth(callback) {
  const { data } =
    getSupabase().auth.onAuthStateChange(
      (event, session) => {
        callback(event, session);
      }
    );

  return () => {
    data.subscription.unsubscribe();
  };
}

// Get access token for backend requests
export async function getAccessToken() {
  const session = await getSession();

  return session?.access_token || null;
}