import React from 'react';
import { LEADERSHIP_TEAM } from '../data/siteData';

const ORGANIZATION_GROUPS = [
  {
    title: 'Corporate Leadership',
    roles: ['Chairperson', 'Chief Operating Officer'],
  },
  {
    title: 'Recruitment Operations',
    roles: ['Operation Head'],
  },
  {
    title: 'Human Resources',
    roles: ['Human Resource Head'],
  },
];

export default function TeamOrganizationSection({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <section
      id="team-organization"
      data-nav-theme="light"
      className="scroll-mt-24 bg-[#F8F8F7] py-16 text-[#0D0C0C] sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {showHeader && (
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#E31E24]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E31E24]">
                Our People
              </span>
            </div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.03em]">
              Team &amp; Organization
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#54514F]">
              Our organization brings together company leadership, recruitment operations, and
              human resources to support ethical, transparent workforce solutions.
            </p>
          </div>
        )}

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {ORGANIZATION_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-[#E5E5E3] bg-white p-6"
            >
              <h3 className="font-display text-lg font-bold text-[#0D0C0C]">{group.title}</h3>
              <ul className="mt-5 space-y-4">
                {LEADERSHIP_TEAM.filter((member) => group.roles.includes(member.role)).map(
                  (member) => (
                    <li key={member.id} className="border-t border-[#E8E8E6] pt-4">
                      <p className="text-sm font-semibold text-[#2B2A29]">{member.name}</p>
                      <p className="mt-1 text-xs text-[#736F6C]">{member.role}</p>
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
