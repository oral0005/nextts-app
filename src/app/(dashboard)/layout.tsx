import Sidebar from '@/components/shared/Sidebar'

export default function DashboardLayout({
                                            children,
                                        }: {
    children: React.ReactNode
}) {
    return (
        <div className="flex min-h-screen bg-zinc-50 dark:bg-zinc-950">
            <aside className="w-64 border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hidden md:flex flex-col">
                <Sidebar />
            </aside>

            <main className="flex-1 flex flex-col">
                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    )
}