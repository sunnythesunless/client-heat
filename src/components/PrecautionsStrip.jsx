import { InfiniteMovingCards } from '../ui/infinite-moving-cards'

const precautions = [
  {
    quote: "Drink plenty of water regularly, even if you are not thirsty. | नियमित रूप से पर्याप्त पानी पिएं, भले ही आपको प्यास न लगी हो।",
    name: "Stay Hydrated 💧 | हाइड्रेटेड रहें",
    title: "Precaution 1",
  },
  {
    quote: "Stay indoors between 12 PM to 4 PM when heat is extreme. | दोपहर 12 बजे से शाम 4 बजे तक घर के अंदर रहें जब गर्मी सबसे ज्यादा होती है।",
    name: "Avoid Peak Sun Hours 🌞 | तेज धूप से बचें",
    title: "Precaution 2",
  },
  {
    quote: "Cover your head with cap, scarf, or umbrella when outside. | बाहर जाते समय सिर को टोपी, स्कार्फ या छाते से ढकें।",
    name: "Use Shade or Umbrella 🏖️ | छाया या छाता इस्तेमाल करें",
    title: "Precaution 3",
  },
  {
    quote: "Wear loose, light-colored cotton clothes to stay cool. | ढीले और हल्के रंग के कपास के कपड़े पहनें ताकि ठंडक बनी रहे।",
    name: "Wear Light Clothes 👕 | हल्के कपड़े पहनें",
    title: "Precaution 4",
  },
  {
    quote: "Rest often if working outside, avoid overexertion. | अगर बाहर काम कर रहे हैं तो बीच-बीच में आराम करें और ज्यादा मेहनत से बचें।",
    name: "Take Frequent Breaks 🛑 | बार-बार आराम करें",
    title: "Precaution 5",
  },
  {
    quote: "Consume hydrating food like watermelon, cucumber, lemon water. | तरबूज, खीरा और नींबू पानी जैसे हाइड्रेटिंग खाद्य पदार्थ खाएं।",
    name: "Eat Fresh Fruits & Vegetables 🍉 | ताजे फल और सब्जियां खाएं",
    title: "Precaution 6",
  },
  {
    quote: "Use wet cloth on forehead, take cool showers if possible. | माथे पर गीला कपड़ा रखें और ठंडे पानी से स्नान करें।",
    name: "Cool Your Body ❄️ | शरीर को ठंडा रखें",
    title: "Precaution 7",
  },
  {
    quote: "Use government or community cooling shelters nearby. | पास के सरकारी या सामुदायिक कूलिंग सेंटर का उपयोग करें।",
    name: "Stay In Cooling Centers 🏠 | कूलिंग सेंटर में रहें",
    title: "Precaution 8",
  },
  {
    quote: "Look after children, elderly, and sick people who are more at risk. | बच्चों, बुजुर्गों और बीमार लोगों का ध्यान रखें, क्योंकि वे ज्यादा जोखिम में हैं।",
    name: "Check on Vulnerable People 👶👵 | संवेदनशील लोगों का ख्याल रखें",
    title: "Precaution 9",
  },
  {
    quote: "Keep helpline numbers (108, disaster helpline) handy in case of heatstroke. | हीटस्ट्रोक के मामले में हेल्पलाइन नंबर (108, आपदा हेल्पलाइन) अपने पास रखें।",
    name: "Emergency Readiness 🚑 | आपातकालीन तैयारी",
    title: "Precaution 10",
  },
]

export default function PrecautionsStrip() {
  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Heat Safety Precautions</h2>
        <div className="rounded-2xl bg-gradient-to-br from-brand-50 to-white border border-slate-100 shadow-soft p-3">
          <InfiniteMovingCards items={precautions} direction="right" speed="slow" />
        </div>
      </div>
    </section>
  )
}


