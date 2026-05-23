import { useEffect, useRef } from 'react'
import { ArrowRight, Mail, X } from './icons.jsx'

const AVATAR_GRADIENTS = [
  'linear-gradient(135deg, #D4C8F0 0%, #9B87D4 100%)',
  'linear-gradient(135deg, #C8B8E8 0%, #7A6BC4 100%)',
  'linear-gradient(135deg, #B8A8E0 0%, #6A3FD4 100%)',
]

function SocialProofAvatars() {
  return (
    <div className="flex shrink-0 -space-x-2" aria-hidden>
      {AVATAR_GRADIENTS.map((bg, i) => (
        <div
          key={i}
          className="rounded-full border-2 border-white"
          style={{
            width: 28,
            height: 28,
            background: bg,
          }}
        />
      ))}
    </div>
  )
}

function CloseButton({ onClose }) {
  return (
    <button
      type="button"
      onClick={onClose}
      className="absolute right-4 top-4 flex items-center justify-center rounded-full bg-lavender-soft text-purple-brand transition-opacity hover:opacity-80 active:scale-95"
      style={{ width: 32, height: 32 }}
      aria-label="Close"
    >
      <X style={{ width: 16, height: 16 }} strokeWidth={2.5} />
    </button>
  )
}

function FormContent({
  email,
  emailError,
  isSubmitting,
  onEmailChange,
  onSubmit,
}) {
  return (
    <>
      <img
        src="/logo.png"
        alt=""
        width={72}
        height={72}
        className="mx-auto object-contain"
        style={{ width: 72, height: 72 }}
        aria-hidden
      />

      <h2
        id="beta-signup-title"
        className="mt-3 text-center font-extrabold tracking-tight text-[#070A3D]"
        style={{ fontSize: 22, lineHeight: 1.2 }}
      >
        You&apos;re Early 💜
      </h2>

      <p
        className="mt-1.5 whitespace-nowrap text-center font-medium text-purple-muted"
        style={{ fontSize: 13, lineHeight: 1.3 }}
      >
        Only open to a small group of early users.
      </p>

      <form
        className="mt-5 w-full"
        onSubmit={(e) => {
          e.preventDefault()
          onSubmit()
        }}
        noValidate
      >
        <label htmlFor="beta-email" className="sr-only">
          Email address
        </label>
        <div className="relative">
          <Mail
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-purple-brand"
            style={{ width: 20, height: 20 }}
            strokeWidth={2}
            aria-hidden
          />
          <input
            id="beta-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="youremail@example.com"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            disabled={isSubmitting}
            className="beta-input w-full rounded-2xl border border-lavender-soft bg-white pl-12 pr-4 font-medium text-[#070A3D] outline-none transition-shadow placeholder:text-[#8B8EA3] disabled:opacity-60"
            style={{ height: 56, fontSize: 15 }}
            aria-invalid={emailError ? 'true' : undefined}
            aria-describedby={emailError ? 'beta-email-error' : undefined}
          />
        </div>
        {emailError ? (
          <p
            id="beta-email-error"
            role="alert"
            className="mt-2 text-center font-medium text-[#B44A6A]"
            style={{ fontSize: 12 }}
          >
            {emailError}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={isSubmitting}
          className="cta-gradient cta-glow group mt-4 flex w-full items-center justify-center gap-2 rounded-[20px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-70"
          style={{ height: 60, fontSize: 17 }}
        >
          {isSubmitting ? 'Sending…' : 'Request Access →'}
        </button>
      </form>

      <div className="mt-5 flex items-center justify-center gap-2.5">
        <SocialProofAvatars />
        <p className="font-medium text-[#8B8EA3]" style={{ fontSize: 12 }}>
          12,843+ people already joined
        </p>
      </div>

      <p
        className="mt-4 text-center font-medium text-[#8B8EA3]"
        style={{ fontSize: 11, lineHeight: 1.35 }}
      >
        🔒 Private beta. No spam, ever.
      </p>
    </>
  )
}

function SuccessContent({ onBack, variant }) {
  const isExisting = variant === 'existing'

  return (
    <>
      <div
        className="mx-auto flex items-center justify-center rounded-full bg-lavender-soft"
        style={{ width: 72, height: 72 }}
        aria-hidden
      >
        <span style={{ fontSize: 36 }}>{isExisting ? '💜' : '✨'}</span>
      </div>

      <h2
        id="beta-signup-title"
        className="mt-4 text-center font-extrabold tracking-tight text-[#070A3D]"
        style={{ fontSize: 22, lineHeight: 1.2 }}
      >
        {isExisting ? "You're already on the list 💜" : "You're on the list ✨"}
      </h2>

      <div className="mt-2 flex w-full justify-center overflow-visible">
        <p
          className="whitespace-nowrap text-center font-medium text-purple-muted"
          style={{ fontSize: 12, lineHeight: 1.3, letterSpacing: '-0.01em' }}
        >
          We&apos;ll email you when your invite is ready.
        </p>
      </div>

      <button
        type="button"
        onClick={onBack}
        className="cta-gradient cta-glow group mt-6 flex w-full items-center justify-center gap-2 rounded-[20px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
        style={{ height: 60, fontSize: 17 }}
      >
        Back to GiftMe
        <ArrowRight
          style={{ width: 20, height: 20 }}
          strokeWidth={2.5}
          className="transition-transform group-hover:translate-x-0.5"
        />
      </button>
    </>
  )
}

export default function BetaSignupModal({
  phase,
  successVariant = 'created',
  email,
  emailError,
  isSubmitting,
  onEmailChange,
  onSubmit,
  onClose,
  onBack,
}) {
  const cardRef = useRef(null)

  useEffect(() => {
    const input = cardRef.current?.querySelector('#beta-email')
    if (phase === 'form' && input) {
      requestAnimationFrame(() => input.focus())
    }
  }, [phase])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return (
    <div
      className="absolute inset-0 z-50 flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="beta-signup-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-[#070A3D]/30 backdrop-blur-[12px]"
        aria-label="Close signup"
        onClick={onClose}
      />

      <div
        ref={cardRef}
        className={`beta-modal-card relative z-10 rounded-[34px] bg-white pb-6 pt-8 ${
          phase === 'success'
            ? 'w-[92%] max-w-[360px] px-4'
            : 'w-[88%] max-w-[340px] px-6'
        }`}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
      >
        <CloseButton onClose={onClose} />

        {phase === 'success' ? (
          <SuccessContent onBack={onBack} variant={successVariant} />
        ) : (
          <FormContent
            email={email}
            emailError={emailError}
            isSubmitting={isSubmitting}
            onEmailChange={onEmailChange}
            onSubmit={onSubmit}
          />
        )}
      </div>
    </div>
  )
}
