// src/middleware.ts
import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
    let response = NextResponse.next({
        request: { headers: request.headers },
    })

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll() { return request.cookies.getAll() },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
                    response = NextResponse.next({ request })
                    cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options))
                },
            },
        }
    )

    // Получаем текущего пользователя
    const { data: { user } } = await supabase.auth.getUser()

    const isAuthPage = request.nextUrl.pathname === '/login' || request.nextUrl.pathname === '/register'
    const isDashboardPage = request.nextUrl.pathname.startsWith('/(dashboard)') ||
        request.nextUrl.pathname === '/tasks' ||
        request.nextUrl.pathname === '/projects'

    // Если пользователь не залогинен и пытается зайти в защищенную зону
    if (!user && isDashboardPage) {
        return NextResponse.redirect(new URL('/login', request.url))
    }

    // Если пользователь залогинен и пытается зайти на страницы логина/регистрации или корень
    if (user && (isAuthPage || request.nextUrl.pathname === '/')) {
        return NextResponse.redirect(new URL('/tasks', request.url))
    }

    return response
}

export const config = {
    matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
}