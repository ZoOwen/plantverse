'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
    LayoutDashboard,
    Leaf,
    Trophy,
    Settings,
    HelpCircle,
    User,
    LogOut,
} from 'lucide-react'
import { useWallet } from '@solana/wallet-adapter-react'
import { useState } from 'react'

const navItems = [
    { label: 'Dashboard', href: '/', icon: LayoutDashboard },
    { label: 'My Garden', href: '/my-garden', icon: Leaf },
    { label: 'Leaderboard', href: '/leaderboard', icon: Trophy },
    { label: 'Settings', href: '/settings', icon: Settings },
    { label: 'FAQ', href: '/faq', icon: HelpCircle },
]

export default function Sidebar() {
    const pathname = usePathname()
    const router = useRouter()
    const { publicKey, disconnect } = useWallet()
    const [dropdownOpen, setDropdownOpen] = useState(false)

    const shortKey = publicKey
        ? `${publicKey.toBase58().slice(0, 6)}...${publicKey.toBase58().slice(-4)}`
        : 'Not Connected'

    return (
        <aside className="w-64 h-screen bg-white border-r p-6 flex flex-col justify-between">
            {/* Top logo + nav */}
            <div>
                <div className="flex items-center gap-2 mb-10">
                    <Leaf className="text-blue-500" size={22} />
                    <h1 className="text-xl font-bold">PlantVerse</h1>
                </div>

                <nav className="space-y-2">
                    {navItems.map((item) => {
                        const Icon = item.icon
                        const isActive = pathname === item.href

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition ${isActive
                                    ? 'bg-gray-100 text-black font-medium'
                                    : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                <Icon size={18} />
                                <span>{item.label}</span>
                            </Link>
                        )
                    })}
                </nav>
            </div>

            {/* Profile dropdown */}
            <div className="relative">
                <div
                    className="flex items-center gap-3 cursor-pointer"
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                    <img
                        src="https://i.pravatar.cc/40"
                        className="w-10 h-10 rounded-full"
                        alt="User Avatar"
                    />
                    <div>
                        <p className="font-semibold text-sm">{publicKey ? 'Connected' : 'Guest'}</p>
                        <p className="text-xs text-gray-500">{shortKey}</p>
                    </div>
                </div>

                {dropdownOpen && (
                    <div className="absolute bottom-14 left-0 w-full bg-white border rounded-md shadow-lg z-50">
                        <button
                            onClick={() => {
                                setDropdownOpen(false)
                                router.push('/profile')
                            }}
                            className="flex items-center gap-2 px-4 py-2 w-full text-sm hover:bg-gray-100"
                        >
                            <User size={16} />
                            Profile
                        </button>
                        <button
                            onClick={() => {
                                setDropdownOpen(false)
                                disconnect().then(() => {
                                    router.push('/')
                                })
                            }}
                            className="flex items-center gap-2 px-4 py-2 w-full text-sm text-red-500 hover:bg-gray-100"
                        >
                            <LogOut size={16} />
                            Disconnect
                        </button>

                    </div>
                )}
            </div>
        </aside>
    )
}
