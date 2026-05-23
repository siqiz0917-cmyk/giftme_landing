import { useCallback, useEffect, useState } from 'react'
import {
  ArrowRight,
  Gift,
  Mail,
  ShoppingBag,
  Users,
} from './components/icons.jsx'
import BetaSignupModal from './components/BetaSignupModal.jsx'
import { BetaSignupError, submitBetaEmail, validateBetaEmail } from './lib/betaSignup.js'

const CANVAS_W = 390
const CANVAS_H = 844
const BOTTOM_SECTION_OVERLAP = -45
const TOP_CONTENT_OFFSET = 20
const PHONE_AND_BELOW_OFFSET = 10

/* Phone image: 682×1024 — scaled to fit mobile canvas (+10%) */
const PHONE_IMG_W = Math.round(268 * 1.1)
const PHONE_IMG_H = Math.round(PHONE_IMG_W * (1024 / 682))

function Sparkle({ className, size = 14, color = '#FFD166' }) {
  return (
    <span
      className={`pointer-events-none absolute select-none ${className}`}
      style={{ color, fontSize: size }}
      aria-hidden
    >
      ✦
    </span>
  )
}

function HeartDoodle({ className, size = 22 }) {
  return (
    <span
      className={`pointer-events-none absolute select-none text-[#FF8FB3] opacity-35 ${className}`}
      style={{ fontSize: size }}
      aria-hidden
    >
      ♥
    </span>
  )
}

function TopGradients() {
  return (
    <div
      className="gradient-top pointer-events-none absolute inset-x-0 top-0 z-0"
      style={{ height: 240 }}
      aria-hidden
    />
  )
}

function LogoHeader() {
  return (
    <header className="relative z-10 flex shrink-0 items-center justify-center gap-2.5 pt-4">
      <img
        src="/logo.png"
        alt="GiftMe mascot"
        width={64}
        height={64}
        className="shrink-0 object-contain"
        style={{ width: 64, height: 64 }}
      />
      <h1
        className="font-extrabold tracking-tight text-[#070A3D]"
        style={{ fontSize: 34, lineHeight: 1 }}
      >
        GiftMe
      </h1>
    </header>
  )
}

function HeroHeadline() {
  return (
    <h2
      className="relative z-10 mt-2 shrink-0 whitespace-nowrap px-3 text-center font-extrabold tracking-tight text-[#070A3D]"
      style={{ fontSize: 26, lineHeight: 1.05 }}
    >
      Wish <span className="text-purple-brand">it.</span>{' '}
      Share <span className="text-purple-brand">it.</span>{' '}
      Get <span className="text-purple-brand">it.</span>
    </h2>
  )
}

function HeroSubheader() {
  return (
    <p
      className="relative z-10 mx-auto mt-2 shrink-0 px-4 text-center text-[17px] font-medium leading-[1.35] text-purple-muted"
    >
      Gift <span className="font-semibold text-purple-brand">better</span> every time.
    </p>
  )
}

function PhoneMockup() {
  return (
    <div
      className="relative z-0 mx-auto shrink-0"
      style={{ width: PHONE_IMG_W, height: PHONE_IMG_H, marginTop: 4 }}
    >
      <img
        src="/phone.png"
        alt="GiftMe app preview on iPhone"
        width={PHONE_IMG_W}
        height={PHONE_IMG_H}
        className="block h-auto w-full select-none"
        style={{ width: PHONE_IMG_W, height: PHONE_IMG_H, objectFit: 'contain' }}
        draggable={false}
      />
    </div>
  )
}

const features = [
  {
    icon: ShoppingBag,
    title: 'Save your taste',
    description: 'Create your wishlist in one place.',
  },
  {
    icon: Users,
    title: 'Share with others',
    description: 'Let others see what you love. 😘',
  },
  {
    icon: Gift,
    title: 'Gift with confidence',
    description: 'Never stress about gifts again.',
  },
]

function FeatureSection() {
  return (
    <section className="relative z-10 shrink-0 px-3 pt-2">
      <div className="grid grid-cols-3 gap-0">
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <div
              key={feature.title}
              className={`flex flex-col items-center px-1 text-center ${
                index < features.length - 1 ? 'border-r border-lavender-soft' : ''
              }`}
            >
              <div
                className="relative mb-1.5 flex items-center justify-center rounded-full bg-lavender-soft shadow-[0_4px_14px_rgba(100,75,175,0.08)]"
                style={{ width: 48, height: 48 }}
              >
                <Icon style={{ width: 22, height: 22 }} className="text-purple-brand" strokeWidth={1.75} />
                <Sparkle className="-right-0.5 -top-0.5" size={10} />
              </div>
              <h3 className="font-bold leading-tight text-[#070A3D]" style={{ fontSize: 11 }}>
                {feature.title}
              </h3>
              <p
                className="mt-0.5 font-medium leading-snug text-[#8B8EA3]"
                style={{ fontSize: 9, lineHeight: 1.3 }}
              >
                {feature.description}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function CTAButton({ onJoinBeta }) {
  return (
    <div className="relative z-10 shrink-0 px-4 pb-3" style={{ marginTop: 35 }}>
      <button
        type="button"
        onClick={onJoinBeta}
        className="cta-gradient cta-glow group mx-auto flex w-full items-center justify-center gap-2.5 rounded-[28px] text-white transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
        style={{ height: 64, maxWidth: 358 }}
      >
        <Mail style={{ width: 24, height: 24 }} strokeWidth={2} className="shrink-0 opacity-95" />
        <span className="font-semibold tracking-tight" style={{ fontSize: 24 }}>
          Join the Beta
        </span>
        <ArrowRight
          style={{ width: 24, height: 24 }}
          strokeWidth={2.5}
          className="shrink-0 opacity-95 transition-transform group-hover:translate-x-0.5"
        />
      </button>
      <p
        className="mt-2 text-center font-medium text-[#8B8EA3]"
        style={{ fontSize: 11 }}
      >
        12,843+ people have already joined the beta! 💜
      </p>
    </div>
  )
}

function ViewportBottomGradient() {
  return (
    <div
      className="gradient-bottom pointer-events-none fixed inset-x-0 bottom-0 z-[1]"
      style={{ height: '48%' }}
      aria-hidden
    />
  )
}

/** Bottom section: 3 feature icons + Join the Beta CTA — overlaps phone bottom */
function BottomSection({ onJoinBeta }) {
  return (
    <div
      className="relative z-40 flex min-h-0 flex-1 flex-col"
      style={{ marginTop: BOTTOM_SECTION_OVERLAP }}
    >
      <FeatureSection />
      <CTAButton onJoinBeta={onJoinBeta} />
    </div>
  )
}

/** Logo + headlines */
function TopContent() {
  return (
    <div className="shrink-0" style={{ paddingTop: TOP_CONTENT_OFFSET }}>
      <LogoHeader />
      <HeroHeadline />
      <HeroSubheader />
    </div>
  )
}

/** Phone + bottom section (shifted down together) */
function PhoneAndBelow({ onJoinBeta }) {
  return (
    <div
      className="flex min-h-0 flex-1 flex-col"
      style={{ marginTop: PHONE_AND_BELOW_OFFSET }}
    >
      <div className="relative flex shrink-0 flex-col items-center">
        <PhoneMockup />
        <BottomSection onJoinBeta={onJoinBeta} />
      </div>
    </div>
  )
}

function Decorations() {
  return (
    <>
      <Sparkle className="left-[4%] top-[8%]" size={16} />
      <Sparkle className="right-[5%] top-[12%]" size={12} color="#E0DAED" />
      <Sparkle className="left-[8%] top-[48%]" size={10} />
      <Sparkle className="right-[6%] top-[62%]" size={14} />
      <HeartDoodle className="left-[3%] top-[36%]" size={18} />
      <HeartDoodle className="right-[4%] bottom-[22%]" size={20} />
    </>
  )
}

function useCanvasScale() {
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const update = () => {
      const s = Math.min(window.innerWidth / CANVAS_W, window.innerHeight / CANVAS_H, 1)
      setScale(s)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return scale
}

export default function App() {
  const scale = useCanvasScale()
  const [isSignupOpen, setIsSignupOpen] = useState(false)
  const [signupPhase, setSignupPhase] = useState('form')
  const [successVariant, setSuccessVariant] = useState('created')
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const openSignup = useCallback(() => {
    setSignupPhase('form')
    setSuccessVariant('created')
    setEmail('')
    setEmailError('')
    setIsSubmitting(false)
    setIsSignupOpen(true)
  }, [])

  const closeSignup = useCallback(() => {
    setIsSignupOpen(false)
    setSignupPhase('form')
    setSuccessVariant('created')
    setEmail('')
    setEmailError('')
    setIsSubmitting(false)
  }, [])

  const handleBackFromSuccess = useCallback(() => {
    closeSignup()
  }, [closeSignup])

  const handleEmailChange = useCallback((value) => {
    setEmail(value)
    if (emailError) setEmailError('')
  }, [emailError])

  const handleSubmit = useCallback(async () => {
    const error = validateBetaEmail(email)
    if (error) {
      setEmailError(error)
      return
    }

    setIsSubmitting(true)
    setEmailError('')
    try {
      const { status } = await submitBetaEmail(email)
      setSuccessVariant(status === 'already_exists' ? 'existing' : 'created')
      setSignupPhase('success')
    } catch (err) {
      const message =
        err instanceof BetaSignupError
          ? err.userMessage
          : 'Something went wrong. Please try again.'
      setEmailError(message)
    } finally {
      setIsSubmitting(false)
    }
  }, [email])

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden bg-white">
      <ViewportBottomGradient />
      <div
        className="relative z-10 overflow-hidden"
        style={{
          width: CANVAS_W,
          height: CANVAS_H,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
          flexShrink: 0,
          background: 'transparent',
        }}
      >
        <TopGradients />
        <Decorations />

        <main
          className="relative z-10 flex h-full flex-col overflow-hidden bg-transparent"
          style={{ width: CANVAS_W, height: CANVAS_H }}
        >
          <TopContent />
          <PhoneAndBelow onJoinBeta={openSignup} />
        </main>

        {isSignupOpen ? (
          <BetaSignupModal
            phase={signupPhase}
            successVariant={successVariant}
            email={email}
            emailError={emailError}
            isSubmitting={isSubmitting}
            onEmailChange={handleEmailChange}
            onSubmit={handleSubmit}
            onClose={closeSignup}
            onBack={handleBackFromSuccess}
          />
        ) : null}
      </div>
    </div>
  )
}
