import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  Mail,
  Phone,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateFields(values) {
  const errors = {};

  const trimmedName = values.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'Full name is required.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Please enter at least 2 characters for your name.';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  const rawPhone = values.phone.trim();
  const compactPhone = rawPhone.replace(/[\s-]/g, '');
  if (!rawPhone) {
    errors.phone = 'Phone number is required.';
  } else {
    const indianMobileRegex = /^(?:\+91)?[6-9]\d{9}$/;
    if (!indianMobileRegex.test(compactPhone)) {
      errors.phone =
        'Enter a valid 10-digit Indian mobile number (optional +91 prefix).';
    }
  }

  return errors;
}

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  phone: '',
};

export default function SignupForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (touched[name]) {
      const nextErrors = validateFields(nextValues);
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrors = validateFields(values);
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateFields(values);
    setTouched({ fullName: true, email: true, phone: true });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setTouched({});
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="join" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-[2rem] border border-brand/15 bg-white shadow-[0_28px_70px_-24px_rgba(11,18,32,0.16)]"
        >
          <div className="grid lg:grid-cols-12">
            {/* Left Info Panel */}
            <div className="relative flex flex-col justify-between overflow-hidden bg-ink p-7 text-white sm:p-10 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand/35 blur-[80px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-16 h-60 w-60 rounded-full bg-sky-accent/25 blur-[80px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-grid-dark opacity-30"
              />

              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-sky-accent ring-1 ring-white/15">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Start Your Journey
                </span>

                <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-[2.15rem]">
                  Ready to Build Your Future?
                </h2>

                <p className="mt-3.5 text-sm leading-relaxed text-white/80 sm:text-[0.98rem]">
                  Take the first step towards becoming a confident programmer. Join the
                  Consistency.AI learning journey.
                </p>

                <ul className="mt-7 space-y-3.5 text-sm text-white/90">
                  {[
                    {
                      icon: CalendarCheck2,
                      text: '12 Weeks of Python Fundamentals (Days 1–84)',
                    },
                    {
                      icon: CheckCircle2,
                      text: 'DSA Track beginning in Week 13',
                    },
                    {
                      icon: Sparkles,
                      text: 'Saturday Interview Day & Sunday Aptitude Practice',
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.text} className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand/30 text-sky-accent">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span className="leading-snug">{item.text}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="relative mt-8 rounded-2xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur-sm">
                <div className="flex items-start gap-2.5 text-xs leading-relaxed text-white/75">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-sky-accent"
                    aria-hidden="true"
                  />
                  <span>
                    Frontend preview: your details are validated locally in your browser. No
                    information is transmitted to a server.
                  </span>
                </div>
              </div>
            </div>

            {/* Right Form Panel */}
            <div className="flex flex-col justify-center bg-white p-7 sm:p-10 lg:col-span-7">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, scale: 0.96, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-3xl border border-brand/20 bg-surface p-6 text-center sm:p-9"
                  >
                    <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-brand text-white shadow-[0_14px_30px_-10px_rgba(37,99,235,0.6)]">
                      <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                    </span>

                    <h3 className="mt-5 font-display text-2xl font-extrabold text-ink sm:text-[1.8rem]">
                      You&apos;re on your way!
                    </h3>

                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
                      Thank you for your interest in Consistency.AI. Your registration details
                      have been validated successfully.
                    </p>

                    <div className="mx-auto mt-6 max-w-sm rounded-2xl border border-ink/[0.07] bg-white p-4 text-left text-xs text-ink-soft sm:text-sm">
                      <p className="font-semibold text-ink">Validated summary</p>
                      <dl className="mt-2.5 space-y-1.5">
                        <div className="flex justify-between gap-3">
                          <dt className="text-ink-muted">Name</dt>
                          <dd className="truncate font-medium text-ink">
                            {values.fullName.trim()}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-3">
                          <dt className="text-ink-muted">Email</dt>
                          <dd className="truncate font-medium text-ink">
                            {values.email.trim()}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-3">
                          <dt className="text-ink-muted">Phone</dt>
                          <dd className="truncate font-medium text-ink tabular-nums">
                            {values.phone.trim()}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <p className="mt-4 text-xs text-ink-muted">
                      Frontend-only demo — no data was sent to a server and no seat has been
                      booked.
                    </p>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-brand/25 bg-white px-5 py-2.5 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      Edit or try another entry
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    <div>
                      <h3 className="font-display text-xl font-extrabold text-ink sm:text-2xl">
                        Registration Details
                      </h3>
                      <p className="mt-1 text-sm text-ink-muted">
                        Fill in your details below to validate your interest in the course.
                      </p>
                    </div>

                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="fullName"
                        className="mb-1.5 block text-sm font-semibold text-ink"
                      >
                        Full Name <span className="text-brand">*</span>
                      </label>
                      <div className="relative">
                        <User
                          className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ${
                            errors.fullName && touched.fullName
                              ? 'text-red-500'
                              : 'text-ink-muted'
                          }`}
                          aria-hidden="true"
                        />
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          required
                          placeholder="e.g. Aravinda Surampally"
                          value={values.fullName}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-invalid={Boolean(errors.fullName && touched.fullName)}
                          aria-describedby={
                            errors.fullName && touched.fullName ? 'fullName-error' : undefined
                          }
                          className={`min-h-[48px] w-full rounded-xl border bg-surface/60 pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:bg-white ${
                            errors.fullName && touched.fullName
                              ? 'border-red-400 focus:border-red-500'
                              : 'border-ink/12 focus:border-brand'
                          }`}
                        />
                      </div>
                      {errors.fullName && touched.fullName && (
                        <p
                          id="fullName-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-sm font-semibold text-ink"
                      >
                        Email Address <span className="text-brand">*</span>
                      </label>
                      <div className="relative">
                        <Mail
                          className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ${
                            errors.email && touched.email
                              ? 'text-red-500'
                              : 'text-ink-muted'
                          }`}
                          aria-hidden="true"
                        />
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          placeholder="you@example.com"
                          value={values.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-invalid={Boolean(errors.email && touched.email)}
                          aria-describedby={
                            errors.email && touched.email ? 'email-error' : undefined
                          }
                          className={`min-h-[48px] w-full rounded-xl border bg-surface/60 pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:bg-white ${
                            errors.email && touched.email
                              ? 'border-red-400 focus:border-red-500'
                              : 'border-ink/12 focus:border-brand'
                          }`}
                        />
                      </div>
                      {errors.email && touched.email && (
                        <p
                          id="email-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-1.5 block text-sm font-semibold text-ink"
                      >
                        Phone Number <span className="text-brand">*</span>
                      </label>
                      <div className="relative">
                        <Phone
                          className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ${
                            errors.phone && touched.phone
                              ? 'text-red-500'
                              : 'text-ink-muted'
                          }`}
                          aria-hidden="true"
                        />
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          required
                          placeholder="+91 9876543210"
                          value={values.phone}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-invalid={Boolean(errors.phone && touched.phone)}
                          aria-describedby={
                            errors.phone && touched.phone
                              ? 'phone-error phone-hint'
                              : 'phone-hint'
                          }
                          className={`min-h-[48px] w-full rounded-xl border bg-surface/60 pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:bg-white tabular-nums ${
                            errors.phone && touched.phone
                              ? 'border-red-400 focus:border-red-500'
                              : 'border-ink/12 focus:border-brand'
                          }`}
                        />
                      </div>
                      <p id="phone-hint" className="mt-1 text-[11px] text-ink-muted">
                        10-digit Indian mobile number (optional +91 prefix).
                      </p>
                      {errors.phone && touched.phone && (
                        <p
                          id="phone-error"
                          role="alert"
                          className="mt-1 flex items-center gap-1.5 text-xs font-medium text-red-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="group mt-2 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-brand px-6 py-3.5 text-[0.96rem] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(37,99,235,0.62)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-10px_rgba(37,99,235,0.72)] active:translate-y-0"
                    >
                      Join Consistency.AI
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
