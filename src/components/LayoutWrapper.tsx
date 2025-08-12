'use client'

import { ReactNode } from 'react'
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base'
import {
    ConnectionProvider,
    WalletProvider,
    useWallet,
} from '@solana/wallet-adapter-react'
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui'
import {
    PhantomWalletAdapter,
    SolflareWalletAdapter,
} from '@solana/wallet-adapter-wallets'
import '@solana/wallet-adapter-react-ui/styles.css'

import Sidebar from './Sidebar'

export default function LayoutWrapper({ children }: { children: ReactNode }) {
    const network = WalletAdapterNetwork.Devnet
    const endpoint = 'https://api.devnet.solana.com'

    const wallets = [new PhantomWalletAdapter(), new SolflareWalletAdapter()]

    return (
        <ConnectionProvider endpoint={endpoint}>
            <WalletProvider wallets={wallets} autoConnect>
                <WalletModalProvider>
                    <LayoutContent>{children}</LayoutContent>
                </WalletModalProvider>
            </WalletProvider>
        </ConnectionProvider>
    )
}

function LayoutContent({ children }: { children: ReactNode }) {
    const { connected } = useWallet()

    return (
        <div className="flex">
            {connected && <Sidebar />}
            <main className={`flex-1 p-10 ${!connected ? 'w-full' : ''}`}>
                {children}
            </main>
        </div>
    )
}
