'use client'

import {
    DollarSign,
    Leaf,
    Wallet,
    Flower,
    Fence,
    Copy,
} from 'lucide-react'
import { useWallet } from '@solana/wallet-adapter-react'

export default function ProfilePage() {
    const { publicKey } = useWallet()

    const address = publicKey?.toBase58()
    const shortAddress = address
        ? `${address.slice(0, 6)}...${address.slice(-4)}`
        : 'Not Connected'
    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text)
    }

    return (
        <main className="p-6 space-y-8">
            <div>
                <h1 className="text-2xl font-bold">Your Profile</h1>
                <p className="text-gray-600">
                    Manage your account and view your assets.
                </p>
            </div>

            {/* Wallet Info */}
            <p className="text-sm text-gray-600 flex items-center gap-2">

                <span className="font-medium">Address:</span>
                {shortAddress}
                {address && (
                    <button
                        onClick={() => copyToClipboard(address)}
                        className="text-gray-400 hover:text-blue-500 transition"
                        title="Copy address"
                    >
                        <Copy size={16} />
                    </button>
                )}
            </p>


            {/* Wallet Balances */}
            <section className="bg-gray-100 p-6 rounded-xl space-y-4">
                <h2 className="text-lg font-semibold">Wallet Balances</h2>
                <p className="text-gray-500">
                    Overview of your cryptocurrency holdings.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg p-5 flex flex-col items-center shadow">
                        <DollarSign className="text-blue-500 mb-2" size={24} />
                        <p className="text-xl font-semibold">12.34 SOL</p>
                        <p className="text-xs text-gray-500 mt-1">SOLANA</p>
                    </div>

                    <div className="bg-white rounded-lg p-5 flex flex-col items-center shadow">
                        <Leaf className="text-green-500 mb-2" size={24} />
                        <p className="text-xl font-semibold">5,678.90 $PLANT</p>
                        <p className="text-xs text-gray-500 mt-1">PLANT TOKENS</p>
                    </div>

                    <div className="bg-white rounded-lg p-5 flex flex-col items-center shadow">
                        <Wallet className="text-orange-500 mb-2" size={24} />
                        <p className="text-xl font-semibold">1,234.56 USDC</p>
                        <p className="text-xs text-gray-500 mt-1">USDC STABLECOIN</p>
                    </div>
                </div>
            </section>

            {/* Garden Overview */}
            <section className="bg-gray-100 p-6 rounded-xl space-y-4">
                <h2 className="text-lg font-semibold">Garden Overview</h2>
                <p className="text-gray-500">
                    Summary of your NFT plant collection.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white rounded-lg p-5 flex flex-col items-center shadow">
                        <Flower className="text-blue-500 mb-2" size={24} />
                        <p className="text-xl font-semibold">25</p>
                        <p className="text-xs text-gray-500 mt-1">TOTAL PLANTS</p>
                    </div>

                    <div className="bg-white rounded-lg p-5 flex flex-col items-center shadow">
                        <Fence className="text-gray-700 mb-2" size={24} />
                        <p className="text-xl font-semibold">3</p>
                        <p className="text-xs text-gray-500 mt-1">TOTAL GARDENS</p>
                    </div>
                </div>
            </section>
        </main>
    )
}
