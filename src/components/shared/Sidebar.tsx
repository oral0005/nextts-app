'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { logout } from '@/services/auth-actions'

const navigation = [
    { name: 'Tasks', href: '/tasks', icon: '/icons/tasks.svg' },
    { name: 'Projects', href: '/projects', icon: '/icons/projects.svg' },
    { name: 'Employees', href: '/employees', icon: '/icons/employees.svg' },
    { name: 'Profile', href: '/profile', icon: '/icons/profile.svg' },
]

export default function Sidebar() {
    const pathname = usePathname()

    return (
        <div className="flex flex-col h-full p-4 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800">
            <div className="mb-8 px-4">
                <h1 className="text-xl font-bold text-zinc-900 dark:text-white">CRM System</h1>
            </div>

            <nav className="flex-1 space-y-1">
                {navigation.map((item) => {
                    const isActive = pathname === item.href
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                                isActive
                                    ? 'bg-blue-600 text-white shadow-md'
                                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-white'
                            }`}
                        >
                            <Image
                                src={item.icon}
                                alt={item.name}
                                width={20}
                                height={20}
                                className={isActive ? 'brightness-0 invert' : 'dark:invert'}
                            />
                            {item.name}
                        </Link>
                    )
                })}
            </nav>

            <form action={logout} className="mt-auto border-t border-zinc-200 dark:border-zinc-800 pt-4">
                <button
                    type="submit"
                    className="flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-colors"
                >
                    <div
                        className="w-5 h-5 bg-current"
                        style={{
                            maskImage: 'url(/icons/logout.svg)',
                            maskRepeat: 'no-repeat',
                            maskSize: 'contain',
                            WebkitMaskImage: 'url(/icons/logout.svg)',
                            WebkitMaskRepeat: 'no-repeat',
                            WebkitMaskSize: 'contain'
                        }}
                    />
                    Log Out
                </button>
            </form>
        </div>
    )
}