'use client'
import Link from 'next/link'
export default function DashboardPage() {
    return (
        <main className="p-10">
            <h1 className="text-3xl font-bold mb-6">Welcome to Your Garden!</h1>
            <p className="mb-4">Grow your NFT plant collection and climb the ranks.</p>

            {/* Mint Plant Section */}
            <section className="bg-white p-6 rounded-lg shadow-md mb-10">
                <h2 className="text-lg font-semibold mb-4">Mint Your Next Plant</h2>
                <p className="mb-4">Create a unique NFT plant to add to your collection.</p>
                <Link href="/mint" className="bg-blue-500 text-white px-4 py-2 rounded-lg inline-block hover:bg-blue-600 transition">
                    Mint New Plant
                </Link>

                <div className="mt-4">
                    <label htmlFor="referralCode" className="block mb-2">
                        Have a referral code?
                    </label>
                    <input
                        id="referralCode"
                        type="text"
                        placeholder="Enter code here"
                        className="border rounded-lg p-2 w-full mb-2"
                    />
                    <button className="bg-blue-500 text-white px-4 py-2 rounded-lg">Apply</button>
                </div>
            </section>

            {/* Your Garden Section */}
            <section className="mb-10">
                <h2 className="text-lg font-semibold mb-4">Your Garden</h2>
                <div className="grid grid-cols-2 gap-4">
                    {[
                        { name: 'Sunpetal Bloom', level: 5 },
                        { name: 'Moonleaf Sprout', level: 3 },
                        { name: 'Starfruit Vine', level: 7 },
                        { name: 'Glowshroom', level: 2 },
                    ].map((plant) => (
                        <div
                            key={plant.name}
                            className="bg-white p-4 rounded-lg shadow-md"
                        >
                            <h3 className="font-semibold">{plant.name}</h3>
                            <p>Level {plant.level}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Leaderboard Section */}
            <section>
                <h2 className="text-lg font-semibold mb-4">Leaderboard</h2>
                <ol className="list-decimal pl-5 space-y-1 text-gray-700">
                    <li>GardenMaster - 1200 Points</li>
                    <li>NFTFarmer - 1050 Points</li>
                    <li>CryptoBloom - 980 Points</li>
                    <li>PixelPlanter - 870 Points</li>
                </ol>
            </section>


        </main>
    )
}
