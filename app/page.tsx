'use client'

import { useEffect, useState } from 'react'

export default function Home() {
  const [salePrice, setSalePrice] =
    useState(0)

    
    const [manualPrice, setManualPrice] =
  useState(false)

  const [costPrice, setCostPrice] =
    useState(500)

  const [commission, setCommission] =
    useState(19.44)

  const [ads, setAds] = useState(0)

  const [delivery, setDelivery] =
    useState(30)

  const [packaging, setPackaging] =
    useState(0)

const [targetMargin, setTargetMargin] =
  useState(0)
  const commissionAmount =
    (salePrice * commission) / 100

  const profit =
    salePrice -
    costPrice -
    commissionAmount -
    ads -
    delivery -
    packaging 

const fixedCosts =
  costPrice +
  ads +
  delivery +
  packaging 

  const margin = (
    (profit / salePrice) *
    100
  ).toFixed(1)
  const breakEvenPrice =
  fixedCosts /
  (
    1 -
    commission / 100 -
    targetMargin / 100
  )
  const recommendedPrice =
  Number.isFinite(breakEvenPrice)
    ? Math.ceil(breakEvenPrice)
    : 0
    useEffect(() => {
  if (!manualPrice) {
    setSalePrice(recommendedPrice)
  }
}, [
  recommendedPrice,
  manualPrice,
])
  const roi = (
  (profit / costPrice) *
  100
).toFixed(1)
const marginColor =
  Number(margin) < 10
    ? 'text-red-500'
    : Number(margin) < 20
    ? 'text-yellow-500'
    : 'text-green-600'
const profitabilityWidth =
  Math.min(Number(margin), 100)
  const profitabilityLabel =
  Number(margin) < 10
    ? 'Низька прибутковість'
    : Number(margin) < 20
    ? 'Середня прибутковість'
    : 'Висока прибутковість'
    const recommendations = []

if (profit < 0) {
  recommendations.push(
    '❌ Товар збитковий'
  )
}

if (Number(margin) < 10) {
  recommendations.push(
    '⚠️ Низька маржа'
  )
}

if (commission > 20) {
  recommendations.push(
    '⚠️ Висока комісія маркетплейсу'
  )
}

if (ads > profit * 0.5) {
  recommendations.push(
    '📢 Реклама займає занадто велику частину прибутку'
  )
}

if (Number(roi) > 30) {
  recommendations.push(
    '🔥 Хороший ROI'
  )
}

if (
  Number(margin) > 20 &&
  Number(roi) > 30
) {
  recommendations.push(
    '🚀 Вигідний товар для продажу'
  )
}
    const totalExpenses =
  costPrice +
  commissionAmount +
  ads +
  delivery +
  packaging

const costPercent =
  (costPrice / totalExpenses) * 100

const commissionPercent =
  (commissionAmount / totalExpenses) *
  100

const adsPercent =
  (ads / totalExpenses) * 100

const deliveryPercent =
  (delivery / totalExpenses) * 100

const packagingPercent =
  (packaging / totalExpenses) * 100
  return (
    <main className="min-h-screen bg-gray-50 text-black pb-24 lg:pb-0">
      <section className="bg-white border-b">
  <div className="max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-8">

    <div className="flex items-center gap-3 mb-6">
      <div className="w-12 h-12 rounded-2xl bg-black text-white flex items-center justify-center text-2xl font-black">
        ₴
      </div>

      <div>
        <h1 className="text-2xl md:text-3xl font-black leading-tight">
          Rozetka Profit Calculator
        </h1>

        <p className="text-sm text-gray-500">
          Калькулятор прибутку для продавців Rozetka
        </p>
      </div>
    </div>

    <div className="flex flex-wrap gap-2 mb-6">
      {marketplaces.map((item) => (
  <a
    key={item}
    href={`/${item.toLowerCase()}`}
    className="px-3 py-2 rounded-xl bg-gray-100 text-sm font-medium text-gray-700 hover:bg-black hover:text-white transition"
  >
    {item}
  </a>
))}
    </div>

    <p className="text-base md:text-lg text-gray-500 max-w-3xl leading-relaxed">
      Розрахунок чистого прибутку, ROI, маржі та мінімальної ціни продажу для продавців Rozetka.
      </p>
  </div>
</section>

      <section className="max-w-6xl mx-auto px-4 md:px-6 py-6 grid lg:grid-cols-2 gap-4 md:gap-6">
        
        <div className="bg-white rounded-3xl border shadow-sm p-4 md:p-5">  <h2 className="text-2xl font-bold mb-5">
            Дані товару
          </h2>

          <div className="grid md:grid-cols-2 gap-4 mb-5">
           <BigInput
  label="Ціна продажу"
  value={salePrice}
  setValue={(value: number) => {
    setManualPrice(true)
    setSalePrice(value)
  }}
  symbol="₴"
/>
<button
  onClick={() => {
    setManualPrice(false)
    setSalePrice(recommendedPrice)
  }}
  className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700 hover:bg-blue-100 transition"
>
   ✨ Використати рекомендовану ціну — {recommendedPrice} ₴
</button>

            <BigInput
              label="Закупівельна ціна"
              value={costPrice}
              setValue={setCostPrice}
            />
          </div>

          <div className="space-y-3">
            <div className="mb-5 bg-gray-50 border-2 border-gray-200 rounded-3xl p-6">
            <p className="text-sm text-gray-500 mb-2 font-medium">
    Комісія маркетплейсу
  </p>
<div className="bg-blue-50 border border-blue-100 rounded-3xl p-6 mb-5">
  <p className="text-sm text-blue-500 mb-2 font-medium">
    Мінімальна ціна продажу
  </p>

  <h3 className="text-3xl font-black text-blue-700">
    {breakEvenPrice.toFixed(0)} ₴
  </h3>

  <p className="text-sm text-blue-500 mt-2">
    Для маржі {targetMargin}%
  </p>
</div>
  <BigInput
  label="Комісія маркетплейсу %"
  value={commission}
  setValue={setCommission}
  symbol="%"
/>
<Input
  label="Бажана маржа %"
  value={targetMargin}
  setValue={(value: number) =>
    setTargetMargin(
      Math.min(value, 80)
    )
  }
/>
</div>
            <Input
              label="Реклама"
              value={ads}
              setValue={setAds}
            />

            <Input
              label="Доставка"
              value={delivery}
              setValue={setDelivery}
            />

            <Input
              label="Пакування"
              value={packaging}
              setValue={setPackaging}
            />

          

           
          </div>
        </div>

        <div className="bg-white rounded-3xl border shadow-sm p-8">
          <p className="text-gray-500 mb-2">
            Чистий прибуток
          </p>

          <h2 className="text-2xl md:text-3xl font-black text-green-600 mb-5">
            {profit.toFixed(0)} ₴
          </h2>
<div className="mb-5">
  <div className="flex justify-between mb-2">
    <span className="text-sm font-medium text-gray-500">
      Рівень прибутковості
    </span>

    <span className={`text-sm font-bold ${marginColor}`}>
      {margin}%
    </span>
  </div>

  <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden">
    <div
      className={`h-full transition-all duration-500 ${
        Number(margin) < 10
          ? 'bg-red-500'
          : Number(margin) < 20
          ? 'bg-yellow-400'
          : 'bg-green-500'
      }`}
      style={{
        width: `${profitabilityWidth}%`,
      }}
    />
  </div>
</div>
<div
  className={`mb-5 rounded-2xl px-4 py-3 text-sm font-semibold ${
    Number(margin) < 10
      ? 'bg-red-50 text-red-600'
      : Number(margin) < 20
      ? 'bg-yellow-50 text-yellow-700'
      : 'bg-green-50 text-green-700'
  }`}
>
  {profitabilityLabel}
</div>
<div className="mb-5">
  <p className="text-sm font-semibold mb-3">
    Структура витрат
  </p>

  <div className="w-full h-5 rounded-full overflow-hidden flex">
    <div
      className="bg-blue-500"
      style={{
        width: `${costPercent}%`,
      }}
    />

    <div
      className="bg-red-500"
      style={{
        width: `${commissionPercent}%`,
      }}
    />

    <div
      className="bg-yellow-400"
      style={{
        width: `${adsPercent}%`,
      }}
    />

    <div
      className="bg-green-500"
      style={{
        width: `${deliveryPercent}%`,
      }}
    />

    <div
      className="bg-purple-500"
      style={{
        width: `${packagingPercent}%`,
      }}
    />
  </div>

  <div className="flex flex-wrap gap-3 mt-4 text-xs">
    <Legend
      color="bg-blue-500"
      label="Закупка"
    />

    <Legend
      color="bg-red-500"
      label="Комісія"
    />

    <Legend
      color="bg-yellow-400"
      label="Реклама"
    />

    <Legend
      color="bg-green-500"
      label="Доставка"
    />

    <Legend
      color="bg-purple-500"
      label="Пакування"
    />
  </div>
</div>
<div className="mb-5">
  <p className="text-sm font-semibold mb-3">
    Рекомендації
  </p>

  <div className="space-y-2">
    {recommendations.map(
      (item, index) => (
        <div
          key={index}
          className="rounded-2xl bg-gray-50 border border-gray-200 px-4 py-3 text-sm font-medium"
        >
          {item}
        </div>
      )
    )}
  </div>
</div>
          <div className="space-y-4">
           
<Metric
  label="ROI"
  value={`${roi}%`}
/>
            <Metric
              label="Комісія"
              value={`${commissionAmount.toFixed(
                0
              )} ₴`}
            />

            <Metric
              label="Собівартість"
              value={`${costPrice} ₴`}
            />

            <Metric
              label="Реклама"
              value={`${ads} ₴`}
            />

            <Metric
              label="Доставка"
              value={`${delivery} ₴`}
            />

            <Metric
              label="Пакування"
              value={`${packaging} ₴`}
            />

           
          </div>
        </div>
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 border-t bg-white/95 backdrop-blur">
  <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
    <div>
      <p className="text-xs text-gray-500">
        Чистий прибуток
      </p>

      <p className="text-2xl font-black text-green-600">
        {profit.toFixed(0)} ₴
      </p>
    </div>

    <div
      className={`px-3 py-2 rounded-xl text-sm font-bold ${
        Number(margin) < 10
          ? 'bg-red-100 text-red-600'
          : Number(margin) < 20
          ? 'bg-yellow-100 text-yellow-700'
          : 'bg-green-100 text-green-700'
      }`}
    >
      {margin}%
    </div>
  </div>
  
</div>

      </section>
      <section className="w-full border-t py-16">
 <div className="max-w-6xl mx-auto px-4 md:px-6">
    <h2 className="text-2xl md:text-3xl font-black mb-10">
      FAQ
    </h2>

    <div className="grid md:grid-cols-2 gap-x-16 gap-y-10">
      <FaqItem
        question="Що таке калькулятор прибутку маркетплейсу?"
        answer="Калькулятор допомагає швидко розрахувати чистий прибуток, ROI, мінімальну ціну продажу та всі витрати на маркетплейсах."
      />

      <FaqItem
        question="Як користуватись калькулятором?"
        answer="Вкажіть закупівельну ціну, комісію, рекламу та інші витрати. Калькулятор автоматично порахує прибуток."
      />

      <FaqItem
        question="Що таке ROI?"
        answer="ROI показує окупність вкладень та допомагає зрозуміти наскільки вигідний товар."
      />

      <FaqItem
        question="Як рахується мінімальна ціна продажу?"
        answer="Калькулятор враховує закупку, комісію, рекламу, доставку та бажану маржу."
      />

      <FaqItem
        question="Чи підходить калькулятор для інших маркетплейсів?"
        answer="Так. Ви можете вручну змінювати комісію та витрати для будь-якого маркетплейсу."
      />
    </div>
  </div>
</section>
    </main>
  )
}

function Input({
  label,
  value,
  setValue,
}: any) {
  return (
    <div>
      <label className="block mb-2 font-medium">
        {label}
      </label>

      <input
        type="number"
        value={value}
        onChange={(e) =>
          setValue(
            e.target.value === ''
              ? ''
              : Number(e.target.value)
          )
        }
        className="w-full border rounded-2xl px-4 py-3 text-base"
      />
    </div>
  )
}

function Metric({
  label,
  value,
}: any) {
  return (
    <div className="flex justify-between border-b pb-4">
      <span className="text-gray-500">
        {label}
      </span>

      <span className="font-bold">
        {value}
      </span>
    </div>
  )
}

function BigInput({
  label,
  value,
  setValue,
  symbol = '₴',
}: any) {
  return (
    <div>
      <label className="block mb-3 text-base md:text-lg font-bold">
        {label}
      </label>

      <div className="relative">
        <input
          type="number"
          value={value}
          onChange={(e) =>
            setValue(
              e.target.value === ''
                ? ''
                : Number(e.target.value)
            )
          }
          className="w-full border-2 border-black rounded-3xl px-4 py-3 text-lg md:text-xl font-black"
        />

        <span className="absolute right-6 top-1/2 -translate-y-1/2 text-2xl font-bold text-gray-400">
          {symbol}
        </span>
      </div>
    </div>
  )
}
function Legend({
  color,
  label,
}: any) {
  return (
    <div className="flex items-center gap-2">
      <div
        className={`w-3 h-3 rounded-full ${color}`}
      />

      <span className="text-gray-500">
        {label}
      </span>
    </div>
  )
}
function FaqItem({
  question,
  answer,
}: any) {
  return (
    <div className="pb-5">
      <h3 className="text-lg font-semibold mb-2">
        {question}
      </h3>

      <p className="text-sm text-gray-500 leading-relaxed">
        {answer}
      </p>
    </div>
  )
}
const marketplaces = [
  'Prom',
  'Epicentr',
  'Kasta',
  'Shafa',
  'EVA',
  'Rozetka Fulfillment',
]