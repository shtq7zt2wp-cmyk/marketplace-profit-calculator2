import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title:
    'Калькулятор прибутку маркетплейсів України — ROI, маржа та чистий прибуток',

  description:
    'Безкоштовний калькулятор прибутку для маркетплейсів України. Розрахунок ROI, маржі, комісії, реклами та мінімальної ціни продажу для Rozetka, Prom, Allo, Epicentr, Kasta, Shafa та EVA.',

  keywords: [
    'калькулятор прибутку',
    'калькулятор маркетплейсу',
    'ROI калькулятор',
    'калькулятор маржі',
    'Rozetka',
    'Prom',
    'Epicentr',
    'Kasta',
    'Shafa',
    'EVA',
  ],

  openGraph: {
    title:
      'Калькулятор прибутку маркетплейсів України',

    description:
      'Розрахунок чистого прибутку, ROI та маржі для продавців маркетплейсів України.',

    url: 'https://your-domain.com',

    siteName:
      'Marketplace Profit Calculator',

    locale: 'uk_UA',

    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  )
}