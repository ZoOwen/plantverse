import './globals.css'
import { Inter } from 'next/font/google'
import LayoutWrapper from '@/components/LayoutWrapper'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
    title: 'PlantVerse',
    description: 'Grow your Ponzi Tree.',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <LayoutWrapper>{children}</LayoutWrapper>
            </body>
        </html>
    )
}
