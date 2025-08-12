'use client'

import dynamic from 'next/dynamic'

// ModalButton adalah tombol bawaan wallet adapter UI
const WalletMultiButton = dynamic(
    async () =>
        (await import('@solana/wallet-adapter-react-ui')).WalletMultiButton,
    { ssr: false }
)

export default function WalletButton() {
    return (
        <div className="mt-4">
            <WalletMultiButton />
        </div>
    )
}
