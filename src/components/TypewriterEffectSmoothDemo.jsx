import { TypewriterEffectSmooth } from '../ui/typewriter-effect'

export function TypewriterEffectSmoothDemo() {
  const words = [
    { text: 'Survive' },
    { text: 'the' },
    { text: 'Heat,' },
    { text: 'Stay' },
    { text: 'Safe' },
    { text: 'with' },
    { text: 'The' },
    { text: 'Sentinels' },
  ]
  return (
    <div className="flex flex-col items-center justify-center space-y-6 text-center text-white">
      <div className="text-4xl sm:text-6xl font-extrabold">
        <TypewriterEffectSmooth words={words} speed={40} />
      </div>
      <p className="text-white/90 text-sm sm:text-lg">
        Find nearby shelters, drinking water points, and cooling centers in seconds
      </p>
      {/* Hero buttons removed per requirements */}
    </div>
  )
}


