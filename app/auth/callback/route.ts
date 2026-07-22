import { NextResponse } from 'next/server'
import { createServerClient, type CookieOptions } from '@supabase/ssr'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const rawNext = searchParams.get('next') ?? '/dashboard'
  
  // Validate redirect target to prevent open redirect attacks
  // Must start with '/' and not contain '//' (blocks protocol-relative URLs like //evil.com)
  const next = (rawNext.startsWith('/') && !rawNext.startsWith('//')) ? rawNext : '/dashboard'

  if (code) {
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return request.headers.get('cookie')?.match(new RegExp(`(^| )${name}=([^;]+)`))?.[2]
          },
          set(name: string, value: string, options: CookieOptions) {
            // Note: We don't need to implement this for the callback
          },
          remove(name: string, options: CookieOptions) {
            // Note: We don't need to implement this for the callback
          },
        },
      }
    )
    
    // We need a way to set cookies on the response, so we do it via NextResponse
    // If 'next' is '/dashboard', redirect to '/verify-success' to keep the original logic for signups
    // Otherwise, respect the 'next' parameter (like '/reset-password')
    const redirectUrl = next === '/dashboard' ? '/verify-success' : next;
    const response = NextResponse.redirect(`${origin}${redirectUrl}`)
    
    const supabaseClient = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return request.headers.get('cookie')?.match(new RegExp(`(^| )${name}=([^;]+)`))?.[2]
          },
          set(name: string, value: string, options: CookieOptions) {
            response.cookies.set({ name, value, ...options })
          },
          remove(name: string, options: CookieOptions) {
            response.cookies.set({ name, value: '', ...options })
          },
        },
      }
    )

    const { error } = await supabaseClient.auth.exchangeCodeForSession(code)
    
    if (!error) {
      return response
    }
  }

  // return the user to an error page with instructions
  return NextResponse.redirect(`${origin}/login?error=Could not authenticate user`)
}
