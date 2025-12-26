import { signup } from '@/services/auth-actions'
import Link from 'next/link'

export default function RegisterPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-zinc-50 dark:bg-zinc-950">
            <form
                action={signup}
                className="flex flex-col gap-4 p-8 border border-zinc-200 dark:border-zinc-800 rounded-lg shadow-md bg-white dark:bg-zinc-900 w-full max-w-md"
            >
                <h1 className="text-2xl font-bold text-center text-zinc-900 dark:text-white">
                    Регистрация в CRM
                </h1>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        Email
                    </label>
                    <input
                        name="email"
                        type="email"
                        placeholder="example@mail.com"
                        required
                        className="p-2 border border-zinc-300 dark:border-zinc-700 rounded bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        Пароль
                    </label>
                    <input
                        name="password"
                        type="password"
                        placeholder="••••••••"
                        required
                        className="p-2 border border-zinc-300 dark:border-zinc-700 rounded bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <button
                    type="submit"
                    className="p-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded transition-colors mt-2"
                >
                    Создать аккаунт
                </button>

                <div className="text-center mt-2">
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        Уже есть аккаунт?{' '}
                        <Link
                            href="/login"
                            className="text-blue-600 hover:text-blue-500 font-medium hover:underline"
                        >
                            Войти
                        </Link>
                    </p>
                </div>
            </form>
        </div>
    )
}