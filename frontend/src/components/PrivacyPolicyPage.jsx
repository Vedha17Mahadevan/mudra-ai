import React from 'react';
import SupportPageLayout from './SupportPageLayout';

export function PrivacyPolicySections() {
  return (
    <>
      <div className="rounded-xl border border-[#D4A846]/55 bg-[#EFE2C8]/80 px-4 py-3 font-['Lato',sans-serif] text-xs text-[#5A0D17]">
        <strong>Draft Notice:</strong> This is a first-draft privacy policy prepared for review
        before public launch. Effective / Last Updated: <strong>24 December 2026</strong>.
      </div>

      <section className="border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          A. Information and Permissions
        </h2>
        <p className="mt-2.5 font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
          MUDRA AI requests browser <strong>camera permission</strong> solely when you choose to start
          live gesture recognition on the Practice or individual Hasta pages. Standard web hosting
          infrastructure may also process technical request metadata (such as IP address and user
          agent) as part of normal HTTP delivery.
        </p>
      </section>

      <section className="border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          B. Camera and Recognition Processing
        </h2>
        <p className="mt-2.5 font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
          When live recognition is active, your browser captures periodic video frames as JPEG
          images and sends them over HTTPS to Mudra&apos;s FastAPI backend (<code>/predict</code>)
          for hand-landmark detection and gesture classification. The backend processes each frame in
          memory and returns the predicted class and confidence scores; it does not write raw
          camera frames, videos, or extracted landmarks to a database or disk.
        </p>
      </section>

      <section className="border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          C. Purpose of Data Use
        </h2>
        <p className="mt-2.5 font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
          Camera frames are used strictly to perform real-time Hasta recognition and display results
          back to you.
        </p>
      </section>

      <section className="border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          D. Storage and Retention
        </h2>
        <p className="mt-2.5 font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
          Mudra&apos;s application code does not store camera images or user profiles. Standard
          server/access log retention periods are governed by the hosting providers (pending
          project-owner confirmation of exact hosting log settings).
        </p>
      </section>

      <section className="border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          E. Third-Party Services
        </h2>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5 font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
          <li>
            <strong>Frontend Hosting (Netlify / Static Hosting):</strong> Serves the React/Vite
            website assets.
          </li>
          <li>
            <strong>Backend Hosting (Render):</strong> Hosts the FastAPI recognition API.
          </li>
        </ul>
      </section>

      <section className="border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          F. User Choices and Rights
        </h2>
        <p className="mt-2.5 font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
          You can stop camera access at any time by clicking <strong>Stop Camera</strong> or
          revoking camera permissions in your browser settings. Where applicable, this policy is
          drafted with reference to the principles of India&apos;s{' '}
          <strong>Digital Personal Data Protection Act, 2023</strong> and{' '}
          <strong>DPDP Rules, 2025</strong>.
        </p>
      </section>
    </>
  );
}

export default function PrivacyPolicyPage({ onNavigate }) {
  return (
    <SupportPageLayout
      title="Privacy Policy"
      subtitle="Plain-English overview of how MUDRA AI handles camera access and website data."
      onNavigate={onNavigate}
    >
      <PrivacyPolicySections />
    </SupportPageLayout>
  );
}
