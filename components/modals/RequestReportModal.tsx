'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/context/AppContext';
import { Captcha } from '@/components/common/Captcha';
import { submitReportRequest, verifyReportRequest } from '@/lib/api/services';
import { PROJECTS } from '@/lib/data/projects';
import { X } from 'lucide-react';
import Link from 'next/link';

export const RequestReportModal: React.FC = () => {
  const { 
    isRequestModalOpen, 
    closeRequestModal, 
    selectedProjectForReport
  } = useApp();

  const [step, setStep] = useState<'form' | 'otp' | 'success'>('form');

  // Form states
  const [projectName, setProjectName] = useState('');
  const [userType, setUserType] = useState<'Home buyer' | 'Investor' | 'NRI' | 'Developer'>('Home buyer');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+91 ');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);

  // OTP state
  const [otpCode, setOtpCode] = useState('');
  const [otpError, setOtpError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reference, setReference] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [captchaVersion, setCaptchaVersion] = useState(0);

  // Result state
  const [submittedResult, setSubmittedResult] = useState<{
    referenceNumber: string;
    isFree: boolean;
    projectName: string;
    phone: string;
    turnaroundHours: string;
  } | null>(null);

  const [prevOpen, setPrevOpen] = useState(isRequestModalOpen);
  const [prevProject, setPrevProject] = useState(selectedProjectForReport);

  if (isRequestModalOpen !== prevOpen || selectedProjectForReport !== prevProject) {
    setPrevOpen(isRequestModalOpen);
    setPrevProject(selectedProjectForReport);
    if (isRequestModalOpen) {
      if (selectedProjectForReport) {
        setProjectName(selectedProjectForReport);
      } else if (!projectName) {
        setProjectName('Aranya Heights');
      }
      setStep('form');
      setOtpError('');
    }
  }

  if (!isRequestModalOpen) return null;

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || !consent) return;
    setIsSubmitting(true);
    setOtpError('');
    const result = await submitReportRequest({
      projectName, userType, name: fullName, phone, email: email || undefined, consent, captchaToken: captcha,
    });
    setIsSubmitting(false);
    setCaptcha(''); setCaptchaVersion(v => v + 1);
    if (result.error || !result.data?.reference) {
      setOtpError(result.error?.message || 'Could not send verification code. Please try again.');
      return;
    }
    setReference(result.data.reference);
    setOtpCode('');
    setStep('otp');
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || !/^\d{6}$/.test(otpCode)) return;
    setIsSubmitting(true);
    setOtpError('');
    const result = await verifyReportRequest(reference, otpCode);
    setIsSubmitting(false);
    if (result.error || !result.data) {
      setOtpError(result.error?.message || 'Verification failed. Please try again.');
      return;
    }
    setSubmittedResult({
      referenceNumber: result.data.reference,
      isFree: result.data.free,
      projectName, phone,
      turnaroundHours: result.data.expected_turnaround,
    });
    setStep('success');
  };

  return (
    <div
      className="modal open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="requestModalTitle"
    >
      <div className="modalbox">
        {/* Close Button */}
        <button
          onClick={closeRequestModal}
          disabled={isSubmitting}
          className="iconbtn close"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {/* STEP 1: FORM */}
        {step === 'form' && (
          <div>
            <div className="eyebrow" style={{ marginBottom: 4 }}>Start with Report Lite</div>
            <h2 id="requestModalTitle">Request a Builder Report Card.</h2>
            <p style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 18, lineHeight: 1.5 }}>
              Tell us what you&apos;re researching. Every verified phone number receives <strong style={{ color: 'var(--bright)' }}>1 Free Report Lite</strong>. We look beyond the brochure and audit RERA filings, structural milestones, and sub-registrar transaction deeds.
            </p>

            <form onSubmit={handleFormSubmit} className="form" style={{ marginTop: 10 }}>
              {/* Project Name */}
              <div>
                <label htmlFor="modalProjectSelect">Project name</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <select
                    id="modalProjectSelect"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                  >
                    <option value="">-- Select from monitored Gurgaon projects --</option>
                    {PROJECTS.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name} ({p.marketName}) — {p.builderName}
                      </option>
                    ))}
                  </select>
                  <input
                    id="projectName"
                    type="text"
                    placeholder="Or type custom project name (e.g. Aranya Heights)"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* User Type */}
              <div>
                <label htmlFor="userType">I am a...</label>
                <select
                  id="userType"
                  value={userType}
                  onChange={(e) => setUserType(e.target.value as 'Home buyer' | 'Investor' | 'NRI' | 'Developer')}
                  required
                >
                  <option value="">Choose one</option>
                  <option value="Home buyer">Home buyer</option>
                  <option value="Investor">Investor</option>
                  <option value="NRI">NRI</option>
                  <option value="Developer">Developer</option>
                </select>
              </div>

              {/* Full Name */}
              <div>
                <label htmlFor="fullName">Your name</label>
                <input
                  id="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              {/* WhatsApp Number */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label htmlFor="phone" style={{ margin: '14px 0 6px' }}>WhatsApp number (with country code)</label>
                  <span style={{ fontSize: 11, color: 'var(--gold)', fontFamily: 'monospace' }}>
                    Eligibility confirmed after OTP
                  </span>
                </div>
                <input
                  id="phone"
                  type="tel"
                  required
                  inputMode="tel"
                  placeholder="+91 98XXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              {/* Email (Optional) */}
              <div>
                <label htmlFor="email">Email (optional)</label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {/* Consent checkbox */}
              <label style={{ display: 'flex', gap: 9, alignItems: 'flex-start', fontWeight: 400, fontSize: 12, marginTop: 14, color: 'var(--muted)', cursor: 'pointer' }}>
                <input
                  id="consent"
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                  style={{ width: 'auto', marginTop: 3 }}
                />
                <span>
                  I agree to be contacted about this request and acknowledge the <Link href="/privacy" className="textlink">privacy policy</Link> and <Link href="/independence-policy" className="textlink">independence code</Link>.
                </span>
              </label>

              {/* Submit CTA */}
              <Captcha key={captchaVersion} onToken={setCaptcha} />
                <button
                type="submit"
                  disabled={isSubmitting || (!!process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && !captcha)}
                className="btn gold"
                style={{ width: '100%', marginTop: 18 }}
              >
                {isSubmitting ? 'Sending code...' : 'Continue request'}
                <span aria-hidden="true">→</span>
              </button>

              {otpError && <p role="alert" style={{ color: "#f87171" }}>{otpError}</p>}
                <p className="notice" style={{ textAlign: 'center' }}>
                Anti-abuse verification active: Exactly 1 Free Report Lite per verified mobile number.
              </p>
            </form>
          </div>
        )}

        {/* STEP 2: PHONE OTP VERIFICATION */}
        {step === 'otp' && (
          <div style={{ paddingTop: 8 }}>
            <div className="eyebrow" style={{ marginBottom: 4 }}>Security Verification</div>
            <h2>Verify Your WhatsApp</h2>
            <p style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 18 }}>
              We sent a 6-digit verification code to <strong style={{ color: 'var(--ink)', fontFamily: 'monospace' }}>{phone}</strong> to confirm your eligibility for a free report.
            </p>

            <form onSubmit={handleVerifyOtp} className="form">
              <label htmlFor="otpCode" style={{ textAlign: 'center' }}>Enter 6-Digit Code</label>
              <input
                id="otpCode"
                type="text"
                maxLength={6}
                  pattern="[0-9]{6}"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                required
                autoFocus
                placeholder="______"
                value={otpCode}
                onChange={(e) => {
                  setOtpCode(e.target.value);
                  setOtpError('');
                }}
                style={{ width: 160, margin: '8px auto', display: 'block', textAlign: 'center', fontSize: 24, letterSpacing: '.3em', fontFamily: 'monospace', color: 'var(--bright)' }}
              />

              {otpError && (
                <p style={{ color: '#f87171', fontSize: 12, textAlign: 'center', marginTop: 8 }}>
                  {otpError}
                </p>
              )}

              <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                <button
                  type="button"
                  disabled={isSubmitting}
                    onClick={() => setStep('form')}
                  className="btn outline"
                  style={{ flex: 1 }}
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn gold"
                  style={{ flex: 2 }}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit report request'} →
                </button>
              </div>
            </form>
          </div>
        )}

        {/* STEP 3: SUCCESS CONFIRMATION */}
        {step === 'success' && submittedResult && (
          <div style={{ paddingTop: 8 }}>
            <div className="eyebrow" style={{ color: '#34d399', marginBottom: 4 }}>
              {submittedResult.isFree ? 'Free Report Lite Confirmed' : 'Payment Required'}
            </div>
            <h2>Request Recorded Successfully.</h2>
            <p style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 18 }}>
              Your due-diligence request has been assigned to our Gurgaon research desk.
            </p>

            <div style={{ padding: 18, background: 'var(--soft)', border: '1px solid var(--line)', borderRadius: 3, marginBottom: 16, fontSize: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--line)', paddingBottom: 8, marginBottom: 8 }}>
                <span style={{ color: 'var(--muted)' }}>Reference Number</span>
                <span style={{ fontFamily: 'monospace', fontWeight: 700, color: 'var(--gold)' }}>{submittedResult.referenceNumber}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ color: 'var(--muted)' }}>Monitored Project</span>
                <strong style={{ color: 'var(--ink)' }}>{submittedResult.projectName}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ color: 'var(--muted)' }}>Verified WhatsApp</span>
                <span style={{ fontFamily: 'monospace' }}>{submittedResult.phone}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--muted)' }}>Expected Turnaround</span>
                <span style={{ color: '#34d399', fontWeight: 600 }}>{submittedResult.turnaroundHours}</span>
              </div>
            </div>

            <div style={{ padding: 14, background: '#0a1610', border: '1px solid #14532d', borderRadius: 3, fontSize: 12, color: '#bbf7d0', marginBottom: 20 }}>
              <strong style={{ display: 'block', color: '#86efac', marginBottom: 4 }}>Request confirmation:</strong>
              &ldquo;Hello {fullName || 'there'}, your NextMillion Builder Report Card request for <strong>{submittedResult.projectName}</strong> has been received [Ref: {submittedResult.referenceNumber}]. We are auditing RERA filings, structural milestones, and escrow balances. Expected turnaround: {submittedResult.turnaroundHours}.&rdquo;
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <Link
                href="/account"
                onClick={closeRequestModal}
                className="btn gold"
                style={{ flex: 1, textAlign: 'center' }}
              >
                Track in Dashboard →
              </Link>
              <button
                type="button"
                onClick={closeRequestModal}
                className="btn outline"
                style={{ flex: 1 }}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
