// src/app/(dashboard)/layout.tsx
import Sidebar from '@/components/shared/Sidebar'

export default function DashboardLayout({
                                            children,
                                        }: {
    children: React.ReactNode
}) {
    return (
        <div className="flex min-h-screen bg-zinc-50 dark:bg-zinc-950">
            {/* Боковая панель */}
            <aside className="w-64 border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hidden md:flex flex-col">
                <Sidebar />
            </aside>

            {/* Основной контент */}
            <main className="flex-1 flex flex-col">
                <header className="h-16 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center px-8">
                    <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
                        Панель управления
                    </h2>
                </header>
                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    )
}