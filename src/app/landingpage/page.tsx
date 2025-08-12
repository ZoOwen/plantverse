'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import { useWallet } from '@solana/wallet-adapter-react'

// Tombol connect wallet bawaan wallet adapter
const WalletMultiButton = dynamic(
    () =>
        import('@solana/wallet-adapter-react-ui').then(
            (mod) => mod.WalletMultiButton
        ),
    { ssr: false }
)

export default function LandingPage() {
    const router = useRouter()
    const { connected } = useWallet()

    // Kalau wallet udah connect → redirect otomatis
    useEffect(() => {
        if (connected) {
            router.push('/dashboard')
        }
    }, [connected, router])

    return (
        <main className="bg-gray-100 min-h-screen flex items-center justify-center p-6">
            <div className="bg-gray-200 max-w-md w-full rounded-xl p-8 flex flex-col items-center text-center shadow-lg">
                <h1 className="text-2xl font-bold mb-3 leading-tight">
                    Unleash Your Inner Botanist in PlantVerse!
                </h1>
                <p className="text-gray-600 mb-6 px-4">
                    Mint unique NFT plants, cultivate your digital garden, and earn valuable rewards.
                    Your green empire awaits!
                </p>

                <img
                    src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/2f609680-d8d1-461a-9a19-e04af86d2bc2.png"
                    alt="Plant NFT preview"
                    className="rounded-lg shadow-md max-w-full max-h-96 mb-8 object-contain"
                    onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.src =
                            'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/de1b4288-b70c-410b-8d78-285cd62f6fd9.png'
                    }}
                />

                {/* Tombol Connect Wallet */}
                <WalletMultiButton />
            </div>
        </main>
    )
}
