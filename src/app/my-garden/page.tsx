'use client'

import { Copy } from 'lucide-react'

export default function MyGardenPage() {
    const referralCode = 'PLANTGROW2024'

    const handleCopy = () => {
        navigator.clipboard.writeText(referralCode)
    }

    return (
        <main className="p-10">
            {/* Header */}
            <div className="flex items-center justify-between mb-12">
                <h2 className="text-2xl font-semibold">My Garden / My Ponzi Tree</h2>
                <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
                    Mint New Plant
                </button>
            </div>

            {/* Owned Plants */}
            <section className="mb-12">
                <h3 className="text-lg font-medium mb-4">Owned Plants</h3>
                <div className="flex space-x-4 overflow-x-auto pb-2">
                    {[
                        { name: 'Mystic Bloom', id: '#001', img: 'https://source.unsplash.com/100x100/?flower' },
                        { name: 'Solar Sprout', id: '#002', img: 'https://source.unsplash.com/100x100/?sprout' },
                        { name: 'Lunar Leaf', id: '#003', img: 'https://source.unsplash.com/100x100/?leaf' },
                        { name: 'Aqua Vine', id: '#004', img: 'https://source.unsplash.com/100x100/?vine' },
                    ].map((plant) => (
                        <div
                            key={plant.id}
                            className="bg-white p-3 rounded-lg shadow-sm text-center w-36 shrink-0"
                        >
                            <img
                                src={plant.img}
                                alt={plant.name}
                                className="rounded-md mb-2 w-full h-24 object-cover"
                            />
                            <div className="font-medium">{plant.name}</div>
                            <div className="text-sm text-gray-500">ID: {plant.id}</div>
                        </div>
                    ))}

                </div>
            </section>

            {/* Rewards & Position */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Current Rewards */}
                <div className="bg-gray-100 p-6 rounded-xl shadow-sm">
                    <h4 className="text-lg font-semibold mb-2">Current Rewards</h4>
                    <p className="text-3xl font-bold text-blue-500 mb-1">12.45 $PLANT</p>
                    <p className="text-sm text-gray-600 mb-4">Generated from your garden</p>
                    <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
                        Claim Rewards
                    </button>
                </div>

                {/* Ponzi Tree Position */}
                <div className="bg-gray-100 p-6 rounded-xl shadow-sm">
                    <h4 className="text-lg font-semibold mb-4">My Ponzi Tree Position</h4>
                    <div className="text-sm space-y-2">
                        <div className="flex justify-between">
                            <span>Your Rank:</span>
                            <span className="font-medium">Tier 3 Botanist</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Direct Referrals:</span>
                            <span>7</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Total Downline:</span>
                            <span>23</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span>Your Referral Code:</span>
                            <div className="flex items-center gap-2">
                                <span className="font-semibold">{referralCode}</span>
                                <button
                                    onClick={handleCopy}
                                    className="text-gray-400 hover:text-gray-600"
                                    title="Copy to clipboard"
                                >
                                    <Copy size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}
