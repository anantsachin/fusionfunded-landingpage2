import type { Metadata } from 'next'
import Script from 'next/script'
import { Figtree } from 'next/font/google'

import './globals.css'

const figtree = Figtree({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-figtree'
})

export const metadata: Metadata = {
  title: 'The Fusion Funded - Revolutionise The Prop Trading Industry',
  description: 'TFF is where innovation, expertise, and partnership are the cornerstones of success. Trade with the most trusted prop firm.',
  keywords: 'prop trading, funded trading, forex trading, MT5, trading challenge, proprietary trading',
  authors: [{ name: 'The Fusion Funded' }],
  openGraph: {
    title: 'The Fusion Funded - Revolutionise The Prop Trading Industry',
    description: 'TFF is where innovation, expertise, and partnership are the cornerstones of success. Trade with the most trusted prop firm.',
    type: 'website',
    url: 'https://thefusionfunded.com',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'The Fusion Funded - Proprietary Trading',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Fusion Funded - Revolutionise The Prop Trading Industry',
    description: 'TFF is where innovation, expertise, and partnership are the cornerstones of success.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://thefusionfunded.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${figtree.variable} min-h-screen bg-black font-sans`}>
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1910197236524870');
fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1910197236524870&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {children}
      </body>
    </html>
  )
}
