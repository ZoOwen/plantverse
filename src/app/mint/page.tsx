'use client'

import { useState } from 'react'

export default function MintPage() {
    const [showConfirmText, setShowConfirmText] = useState(false)

    const handleMint = () => {
        setShowConfirmText(true)
        console.log('Mint clicked')
        // TODO: Panggil smart contract Anchor di sini
        // Misalnya mintPlant()

        // Simulasi delay 3 detik (hapus nanti kalau udah connect tx)
        setTimeout(() => {
            setShowConfirmText(false)
        }, 3000)
    }

    return (
        <main className="flex bg-gray-100 min-h-screen">
            <div className="w-full flex justify-center items-start pt-20">
                <section className="max-w-md bg-white p-6 rounded-xl shadow-md text-center">
                    <h2 className="text-xl font-bold mb-4">Mint Your New Plant</h2>

                    <img
                        src="https://images.unsplash.com/photo-1587049352845-76fe39c93cd2"
                        alt="Plant"
                        className="mx-auto rounded-xl w-40 h-40 object-cover mb-6"
                    />

                    <button
                        onClick={handleMint}
                        className="w-full bg-blue-500 text-white font-bold py-3 rounded-lg text-sm hover:bg-blue-600 transition"
                    >
                        Mint Plant Now
                    </button>

                    {showConfirmText && (
                        <p className="text-gray-500 text-sm mt-3">
                            Confirm transaction in your wallet...
                        </p>
                    )}
                </section>
            </div>


        </main>
    )
}
