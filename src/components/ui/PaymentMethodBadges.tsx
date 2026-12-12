import React from "react";

export interface PaymentMethodBadgesProps {
  className?: string;
  variant?: "compact" | "full";
  align?: "center" | "start" | "end";
}

/**
 * Vector payment badges aligned with active Stripe/Circle payment methods:
 * Visa, Mastercard, AMEX, Apple Pay, and Google Pay.
 */
function VisaLogo({ className = "h-3.5 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 16"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Visa"
    >
      <path
        d="M18.814 1.157L12.33 15.114H8.082L4.937 3.971c-.19-.743-.37-1.014-.963-1.33C3.011 2.129 1.408 1.657 0 1.343l.095-.443h6.866c.883 0 1.674.586 1.865 1.6l1.706 8.786 4.225-10.129h4.057zm16.54 9.171c.016-3.343-4.832-3.528-4.8-5.014.016-.457.458-.943 1.442-1.071.49-.072 1.848-.129 3.407.571l.608-2.714c-.833-.286-1.9-.557-3.232-.557-3.42 0-5.828 1.743-5.844 4.243-.032 1.857 1.72 2.886 3.036 3.5 1.353.629 1.812 1.043 1.812 1.6 0 .872-1.078 1.257-2.074 1.272-1.742.014-2.738-.257-4.21-.886l-.608 2.743c.883.386 2.502.729 4.195.743 3.63 0 6.02-1.729 6.036-4.429zM42.27 15.114h3.737L42.766 1.157h-3.468c-.779 0-1.443.443-1.737 1.114L31.33 15.114h4.088l.817-2.214h4.992l.473 2.214zm-4.32-4.371l2.057-5.429 1.185 5.429H37.95zm-14.77-9.586l-3.28 13.957h-3.9l3.28-13.957h3.9z"
        fill="#1A1F71"
      />
    </svg>
  );
}

function MastercardLogo({ className = "h-4 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 24"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Mastercard"
    >
      <circle cx="12" cy="12" r="10" fill="#EB001B" />
      <circle cx="24" cy="12" r="10" fill="#F79E1B" fillOpacity="0.9" />
      <path
        d="M18 5.764a9.96 9.96 0 00-3.6 6.236 9.96 9.96 0 003.6 6.236 9.96 9.96 0 003.6-6.236 9.96 9.96 0 00-3.6-6.236z"
        fill="#FF5F00"
      />
    </svg>
  );
}

function AmexLogo({ className = "h-3.5 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 20"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="American Express"
    >
      <rect width="36" height="20" rx="3" fill="#006FCF" />
      <path
        d="M5 14.5l3.2-9h3.6l3.2 9H12.6l-.6-2H8l-.6 2H5zm3.6-3.8h2.8L10 6.8 8.6 10.7zm8.4 3.8V5.5h3.4l2 4 2-4h3.4v9h-2.8V9.8l-1.8 3.5h-1.6l-1.8-3.5v4.7H17zm11.8 0V5.5h6.2v2.4h-3.6v1h3.4v2.3h-3.4v1h3.7v2.3h-6.3z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function ApplePayBadge({ compact }: { readonly compact: boolean }) {
  return (
    <span
      className={`font-sans font-semibold tracking-tight text-plum-950 leading-none select-none ${
        compact ? "text-[10px]" : "text-[11px]"
      }`}
      aria-label="Apple Pay"
    >
      Apple Pay
    </span>
  );
}

function GooglePayBadge({ compact }: { readonly compact: boolean }) {
  return (
    <span
      className={`font-sans font-semibold tracking-tight text-plum-950 leading-none select-none ${
        compact ? "text-[10px]" : "text-[11px]"
      }`}
      aria-label="Google Pay"
    >
      Google Pay
    </span>
  );
}

export default function PaymentMethodBadges({
  className = "",
  variant = "compact",
  align = "center",
}: PaymentMethodBadgesProps) {
  const alignClass =
    align === "center"
      ? "justify-center"
      : align === "start"
      ? "justify-start"
      : "justify-end";

  if (variant === "compact") {
    return (
      <div
        className={`flex items-center flex-wrap gap-1.5 ${alignClass} ${className}`}
        aria-label="Métodos de pago admitidos"
      >
        <div className="h-6 px-1.5 py-0.5 rounded bg-surface-page border border-border-default/60 shadow-2xs flex items-center justify-center hover:border-gold-500/50 transition-colors">
          <VisaLogo className="h-3 w-auto" />
        </div>
        <div className="h-6 px-1.5 py-0.5 rounded bg-surface-page border border-border-default/60 shadow-2xs flex items-center justify-center hover:border-gold-500/50 transition-colors">
          <MastercardLogo className="h-3.5 w-auto" />
        </div>
        <div className="h-6 px-1.5 py-0.5 rounded bg-surface-page border border-border-default/60 shadow-2xs flex items-center justify-center hover:border-gold-500/50 transition-colors">
          <AmexLogo className="h-3.5 w-auto" />
        </div>
        <div className="h-6 px-2 py-0.5 rounded bg-surface-page border border-border-default/60 shadow-2xs flex items-center justify-center hover:border-gold-500/50 transition-colors">
          <ApplePayBadge compact={true} />
        </div>
        <div className="h-6 px-2 py-0.5 rounded bg-surface-page border border-border-default/60 shadow-2xs flex items-center justify-center hover:border-gold-500/50 transition-colors">
          <GooglePayBadge compact={true} />
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <div
        className={`flex items-center flex-wrap gap-2 ${alignClass}`}
        aria-label="Métodos de pago admitidos"
      >
        <div className="h-7 px-2 py-1 rounded-md bg-surface-page border border-border-default/70 shadow-2xs flex items-center justify-center gap-1 hover:border-gold-500 transition-colors">
          <VisaLogo className="h-3.5 w-auto" />
        </div>
        <div className="h-7 px-2 py-1 rounded-md bg-surface-page border border-border-default/70 shadow-2xs flex items-center justify-center gap-1 hover:border-gold-500 transition-colors">
          <MastercardLogo className="h-4 w-auto" />
        </div>
        <div className="h-7 px-2 py-1 rounded-md bg-surface-page border border-border-default/70 shadow-2xs flex items-center justify-center gap-1 hover:border-gold-500 transition-colors">
          <AmexLogo className="h-3.5 w-auto" />
        </div>
        <div className="h-7 px-2.5 py-1 rounded-md bg-surface-page border border-border-default/70 shadow-2xs flex items-center justify-center hover:border-gold-500 transition-colors">
          <ApplePayBadge compact={false} />
        </div>
        <div className="h-7 px-2.5 py-1 rounded-md bg-surface-page border border-border-default/70 shadow-2xs flex items-center justify-center hover:border-gold-500 transition-colors">
          <GooglePayBadge compact={false} />
        </div>
      </div>
      <p className="text-[11px] font-body text-text-secondary font-light">
        Tarjetas internacionales de crédito y débito, Apple Pay y Google Pay.
      </p>
    </div>
  );
}
