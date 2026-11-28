'use client';

import React, { useState } from 'react';
import { Mail, Copy, Check, ExternalLink, RefreshCw } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import TechText from './TechText';
import { GeistSans } from 'geist/font/sans';
import Stepper, { Step } from './Stepper';
import SlideCommit from './SlideCommit';

const INQUIRY_TYPES = [
  'SWE / Full-Stack Engineering (Internship / FT)',
  'AI Systems & Multimodal Vision (Gemini / ONNX)',
  'Modern Web Platforms (React 19 / Next.js / Supabase)',
  'Freelance MVP / Full-Stack Product Build',
  'Technical Architecture & Consulting'
];

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Stepper Form States
  const [selectedFocus, setSelectedFocus] = useState<string>(INQUIRY_TYPES[0]);
  const activeFocus = INQUIRY_TYPES.includes(selectedFocus) ? selectedFocus : INQUIRY_TYPES[0];
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [stepperStep, setStepperStep] = useState<number>(1);

  const emailAddress = 'srsaisriram@gmail.com';
  const phoneNumber = '+91 9092576055';

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    showToast('Email address copied to clipboard!');
    setTimeout(() => setCopied(false), 3000);
  };

  const generateMailtoUrl = () => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry [${activeFocus}]: from ${senderName || 'Recruiter/Collaborator'}`
    );
    const body = encodeURIComponent(
      `Hi Saisriram,\n\nInquiry Focus: ${activeFocus}\n\nProject Scope & Message:\n${
        message.trim() || 'I came across your portfolio and would like to discuss an opportunity.'
      }\n\nSender: ${senderName || 'Not specified'}\nContact Info: ${
        senderEmail || 'Not specified'
      }\n\n-- Sent via saisriram.dev interactive inquiry stepper`
    );
    return `mailto:${emailAddress}?subject=${subject}&body=${body}`;
  };

  const handleFinalStepCompleted = () => {
    const mailto = generateMailtoUrl();
    window.location.href = mailto;
    showToast('Opening your default email client with formatted draft...');
  };

  const handleCopyDraft = () => {
    const draft = `To: ${emailAddress}
Subject: Portfolio Inquiry [${activeFocus}]: from ${senderName || 'Recruiter/Collaborator'}

Hi Saisriram,

Inquiry Focus: ${activeFocus}

Project Scope & Message:
${message.trim() || 'I came across your portfolio and would like to discuss an opportunity.'}

Sender: ${senderName || 'Not specified'}
Contact Info: ${senderEmail || 'Not specified'}`;

    navigator.clipboard.writeText(draft);
    showToast('Complete message draft copied to clipboard!');
  };

  const handleRestart = () => {
    setStepperStep(1);
    setSenderName('');
    setSenderEmail('');
    setMessage('');
    setSelectedFocus(INQUIRY_TYPES[0]);
  };

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8 z-10 overflow-x-clip">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-left max-w-4xl mb-12">
          <h2
            className={`text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4 flex flex-wrap items-center gap-x-3.5 gap-y-1 ${GeistSans.className}`}
          >
            <span>Let's Build</span>
            <span className="inline-block relative h-10 sm:h-14 w-[290px] sm:w-[490px] max-w-full">
              <TechText
                text="Something Impactful"
                valign="center"
                align="left"
                fontWeight={700}
                fontSize={48}
                reveal="letter"
                dashLength={4}
                dashGap={2}
                specks={12}
                intro="assemble"
                introDuration={0.75}
                clickKick
                guides={false}
                fontFamily="'Geist Sans', -apple-system, sans-serif"
                letterSpacing={-0.02}
                accentColor="#00f0ff"
                color="#ffffff"
                reach={120}
                softness={0.7}
                lineStyle="dashed"
                strokeWidth={1.5}
                speed={1}
                bounce={0.4}
                selection={false}
                labels={false}
                draggable
                sweep={false}
                bleed={40}
                marginX={0}
                marginY={0}
              />
            </span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl font-google-sans">
            Open for Software Engineering, Full-Stack Web Development, Android/Mobile, and AI
            Engineering internships, alongside freelance software and AI product builds.
          </p>
        </div>

        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 bg-black/95 px-4 py-3 rounded-xl border border-white/25 text-xs font-google-sans font-medium text-white flex items-center gap-2 shadow-2xl animate-toast-in">
            <Check className="w-4 h-4 text-white" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* --- STEPPER CONTACT EXPERIENCE (Centered Monochrome Black Card) --- */}
        <div className="w-full max-w-3xl mx-auto">
          <Stepper
            step={stepperStep}
            onStepChange={(s) => setStepperStep(s)}
            onFinalStepCompleted={handleFinalStepCompleted}
            indicator="bars"
            orientation="horizontal"
            transition="fade"
            width="100%"
            radius={24}
            frame
            linear={false}
            disableStepIndicators={false}
            showFooter
            backButtonText="Back"
            nextButtonText="Continue"
            completeButtonText="Send"
            renderCompleteButton={(complete) => (
              <SlideCommit
                label="Slide to send"
                doneLabel="Sent"
                errorLabel="Failed"
                onConfirm={() => new Promise<void>((res) => setTimeout(res, 450))}
                onDone={() => {
                  setTimeout(complete, 950);
                }}
                trackColor="#18181b"
                handleColor="#ffffff"
                successColor="#22c55e"
                dangerColor="#e5484d"
                width={220}
                height={46}
                radius={23}
                speed={50}
                returnBounce={0.38}
                landingDip={0.026}
                holdMs={1500}
                className="font-google-sans"
              />
            )}
            accentColor="#ffffff"
            theme="dark"
            completedContent={
              <div className="text-center py-8 space-y-4 font-google-sans">
                <div className="w-14 h-14 mx-auto rounded-full bg-white/10 border border-white/25 flex items-center justify-center text-white shadow-lg">
                  <Check className="w-7 h-7" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-google-sans font-semibold tracking-tight text-white">
                  Inquiry Prepared & Dispatched
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 max-w-md mx-auto leading-relaxed">
                  Your email client has been launched with the structured communication draft. You can also copy the draft or reach out directly at{' '}
                  <span className="text-white font-medium underline underline-offset-4">{emailAddress}</span>.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium text-black bg-white hover:bg-zinc-200 transition-colors cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Formatted Draft</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium text-white bg-zinc-900 hover:bg-zinc-800 border border-white/15 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Start New Inquiry</span>
                  </button>
                </div>
              </div>
            }
          >
            {/* STEP 1: Direct Communication Channels */}
            <Step title="Channels">
              <div className="space-y-5 font-google-sans">
                <div>
                  <h3 className="text-xl sm:text-2xl font-google-sans font-semibold tracking-tight text-white">
                    Direct Communication Channels
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                    Connect immediately through verified inboxes and technical channels.
                  </p>
                </div>

                {/* Primary Email Card */}
                <div className="p-4 rounded-xl bg-black/90 border border-white/15 hover:border-white/30 transition-colors">
                  <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <Mail className="w-4 h-4 text-white shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="text-[10px] font-semibold text-zinc-400 uppercase tracking-[0.16em]">
                          Primary Email Inbox
                        </div>
                        <span className="text-sm sm:text-base text-white font-medium tracking-tight break-all block mt-0.5">
                          {emailAddress}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white hover:bg-zinc-200 text-black shrink-0 transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-black" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Direct Phone Card */}
                <div className="p-4 rounded-xl bg-black/90 border border-white/12">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-400 mb-1.5 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    <span>Phone / WhatsApp</span>
                  </div>
                  <p className="text-sm sm:text-base text-white font-medium tracking-tight">
                    {phoneNumber}
                  </p>
                </div>

                {/* Verified Profiles */}
                <div>
                  <div className="text-[10px] font-semibold text-zinc-400 uppercase tracking-[0.16em] mb-2.5">
                    Verified Engineering Profiles
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                    <a
                      href="https://www.linkedin.com/in/saisriram-sr-a22a333b2"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-xl bg-black/90 hover:bg-zinc-900 border border-white/12 hover:border-white/30 text-zinc-200 hover:text-white transition-colors font-medium"
                    >
                      <div className="flex items-center gap-2 truncate">
                        <LinkedinIcon className="w-3.5 h-3.5 text-white shrink-0" />
                        <span className="truncate">LinkedIn</span>
                      </div>
                      <ExternalLink className="w-3 h-3 opacity-70 shrink-0 ml-1" />
                    </a>

                    <a
                      href="https://github.com/radhashankar38-ai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-xl bg-black/90 hover:bg-zinc-900 border border-white/12 hover:border-white/30 text-zinc-200 hover:text-white transition-colors font-medium"
                    >
                      <div className="flex items-center gap-2 truncate">
                        <GithubIcon className="w-3.5 h-3.5 text-white shrink-0" />
                        <span className="truncate">GitHub AI</span>
                      </div>
                      <ExternalLink className="w-3 h-3 opacity-70 shrink-0 ml-1" />
                    </a>

                    <a
                      href="https://github.com/saisriram-web"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-xl bg-black/90 hover:bg-zinc-900 border border-white/12 hover:border-white/30 text-zinc-200 hover:text-white transition-colors font-medium"
                    >
                      <div className="flex items-center gap-2 truncate">
                        <GithubIcon className="w-3.5 h-3.5 text-white shrink-0" />
                        <span className="truncate">GitHub Web</span>
                      </div>
                      <ExternalLink className="w-3 h-3 opacity-70 shrink-0 ml-1" />
                    </a>
                  </div>
                </div>
              </div>
            </Step>

            {/* STEP 2: Collaboration Focus */}
            <Step title="Inquiry Focus">
              <div className="space-y-4 font-google-sans">
                <div>
                  <h3 className="text-xl sm:text-2xl font-google-sans font-semibold tracking-tight text-white">
                    Select Collaboration Focus
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                    What primary technical domain or opportunity are you interested in discussing?
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {INQUIRY_TYPES.map((type, index) => {
                    const isSelected = activeFocus === type;
                    const isLastOdd =
                      INQUIRY_TYPES.length % 2 === 1 && index === INQUIRY_TYPES.length - 1;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setSelectedFocus(type)}
                        className={`text-left p-3.5 rounded-xl transition-all cursor-pointer border ${
                          isLastOdd ? 'sm:col-span-2' : ''
                        } ${
                          isSelected
                            ? 'bg-zinc-900 border-white text-white shadow-lg shadow-white/5'
                            : 'bg-black/90 border-white/12 text-zinc-300 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <span
                            className={`w-2 h-2 mt-1 rounded-full shrink-0 transition-colors ${
                              isSelected ? 'bg-white ring-4 ring-white/20' : 'bg-zinc-600'
                            }`}
                          />
                          <span className="text-xs sm:text-[13px] font-medium leading-snug">{type}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </Step>

            {/* STEP 3: Message & Details */}
            <Step title="Details">
              <div className="space-y-4 font-google-sans">
                <div>
                  <h3 className="text-xl sm:text-2xl font-google-sans font-semibold tracking-tight text-white">
                    Your Information & Requirements
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                    Introduce yourself and outline your scope, role, or technical inquiry.
                  </p>
                </div>

                <div className="space-y-3 pt-1">
                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-400 mb-1.5">
                      Your Name or Organization
                    </label>
                    <input
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="e.g. Alex Chen (Founder / Engineering Lead)"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/90 border border-white/15 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-400 mb-1.5">
                      Your Email or Contact Link
                    </label>
                    <input
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="e.g. alex@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/90 border border-white/15 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-400 mb-1.5">
                      Project Scope or Message
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe the opportunity, key deliverables, timeline, or technical requirements..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/90 border border-white/15 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white resize-none"
                    />
                  </div>
                </div>
              </div>
            </Step>

            {/* STEP 4: Review & Send */}
            <Step title="Review">
              <div className="space-y-4 font-google-sans">
                <div>
                  <h3 className="text-xl sm:text-2xl font-google-sans font-semibold tracking-tight text-white">
                    Review & Dispatch Inquiry
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                    Confirm your structured message before launching your pre-filled email draft.
                  </p>
                </div>

                {/* Structured Summary Card */}
                <div className="p-4 rounded-xl bg-black/90 border border-white/15 space-y-2.5 text-xs">
                  <div className="flex justify-between items-center gap-2 pb-2 border-b border-white/10">
                    <span className="text-zinc-400 uppercase tracking-wider text-[10px] font-semibold shrink-0">
                      Inquiry Focus
                    </span>
                    <span className="text-white font-medium text-right">{activeFocus}</span>
                  </div>

                  <div className="flex justify-between items-center gap-2 pb-2 border-b border-white/10">
                    <span className="text-zinc-400 uppercase tracking-wider text-[10px] font-semibold shrink-0">
                      Sender
                    </span>
                    <span className="text-white font-medium text-right">
                      {senderName || 'Anonymous / Recruiter'}
                      {senderEmail ? ` (${senderEmail})` : ''}
                    </span>
                  </div>

                  <div className="flex justify-between items-center gap-2 pb-2 border-b border-white/10">
                    <span className="text-zinc-400 uppercase tracking-wider text-[10px] font-semibold shrink-0">
                      Recipient
                    </span>
                    <span className="text-white font-medium">{emailAddress}</span>
                  </div>

                  <div>
                    <span className="text-zinc-400 uppercase tracking-wider text-[10px] font-semibold block mb-1.5">
                      Message Excerpt
                    </span>
                    <p className="p-3 rounded-lg bg-zinc-950 border border-white/10 text-zinc-200 text-xs leading-relaxed max-h-24 overflow-y-auto">
                      {message.trim() || 'No custom notes provided. A structured introduction will be initiated.'}
                    </p>
                  </div>
                </div>

                {/* Quick Clipboard Copy Action */}
                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-zinc-400">Prefer sending manually?</span>
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-1.5 text-white hover:text-zinc-300 font-medium underline underline-offset-4 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Full Draft</span>
                  </button>
                </div>
              </div>
            </Step>
          </Stepper>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
