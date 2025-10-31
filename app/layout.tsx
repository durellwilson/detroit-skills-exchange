import './globals.css'

export const metadata = {
  title: 'Detroit Skills Exchange - Learn, Teach, Build Together',
  description: 'AI-powered skill sharing platform for Detroit community',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-indigo-50 via-white to-purple-50">{children}</body>
    </html>
  )
}
