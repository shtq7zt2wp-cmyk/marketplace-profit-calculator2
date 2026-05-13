import Link from 'next/link'

export const metadata = {
  title:
    'Калькулятор прибутку Prom',

  description:
    'Безкоштовний калькулятор прибутку Prom. Розрахунок ROI, маржі та чистого прибутку для продавців маркетплейсу Prom.',
}

export default function PromPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-black">

      <section className="border-b bg-white">
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-12">

          <Link
            href="/"
            className="text-sm text-gray-500 hover:text-black transition"
          >
            ← На головну
          </Link>

          <h1 className="text-4xl font-black mt-6 mb-4">
            Калькулятор прибутку Prom
          </h1>

          <p className="text-lg text-gray-500 leading-relaxed max-w-3xl">
            Розрахунок чистого прибутку,
            ROI та маржі для продавців
            маркетплейсу Prom.
          </p>

        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 md:px-6 py-12">

        <div className="prose prose-lg max-w-none">

          <h2>
            Як рахувати прибуток на Prom?
          </h2>

          <p>
            Для правильного розрахунку
            потрібно враховувати
            закупівельну ціну,
            рекламу, доставку
            та комісію маркетплейсу.
          </p>

          <h2>
            Що таке ROI?
          </h2>

          <p>
            ROI показує окупність вкладень
            та допомагає зрозуміти,
            наскільки вигідний товар.
          </p>

          <h2>
            Яка маржа вважається хорошою?
          </h2>

          <p>
            Для маркетплейсів України
            хорошою вважається маржа
            від 20%.
          </p>

          <div className="mt-10">
            <Link
              href="/"
              className="inline-flex items-center rounded-2xl bg-black text-white px-6 py-4 font-semibold hover:opacity-90 transition"
            >
              Відкрити калькулятор
            </Link>
          </div>

        </div>
      </section>
    </main>
  )
}