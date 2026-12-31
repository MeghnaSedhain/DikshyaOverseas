import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Briefcase, Users } from 'lucide-react';
import { LEADERSHIP_TEAM } from '../data/siteData';

const ORGANIZATION_GROUPS = [
  {
    number: '01',
    title: 'Corporate Leadership',
    description: 'Strategic direction, ethical governance, and global partner expansion.',
    icon: Building2,
    roles: ['Chairperson', 'Chief Operating Officer'],
  },
  {
    number: '02',
    title: 'Recruitment Operations',
    description: 'End to end demand execution, trade testing, and seamless mobilization.',
    icon: Briefcase,
    roles: ['Operation Head'],
  },
  {
    number: '03',
    title: 'Human Resources',
    description: 'Talent sourcing, screening standards, and continuous candidate care.',
    icon: Users,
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
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 space-y-16 sm:space-y-20">
        {showHeader && (
          <div className="max-w-3xl">
            <div className="mb-5">
              <span className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.24em] text-[#E31E24]">
                Our People
              </span>
            </div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.03em]">
              Team &amp; Organization
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#54514F]">
              Our organization brings together company leadership, recruitment operations, and
              human resources to support ethical, transparent workforce solutions.
            </p>
          </div>
        )}

        {/* Row 1: Editorial Split — Our Team (Dark Feature) + Photo & Organization */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {/* Our Team (Elevated Obsidian Card with subtle crimson ambient glow) */}
          <article className="relative overflow-hidden lg:col-span-7 rounded-3xl bg-gradient-to-br from-[#191717] via-[#121111] to-[#0D0C0C] p-7 sm:p-11 text-white shadow-[0_30px_70px_-30px_rgba(13,12,12,0.5)] flex flex-col justify-between">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(227,30,36,0.2)_0%,transparent_70%)] blur-2xl"
            />
            <div className="relative z-10">
              <span className="inline-flex items-center rounded-full border border-[#E31E24]/40 bg-[#E31E24]/12 px-3.5 py-1 text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-[#F05A5F]">
                Our Team
              </span>
              <h3 className="mt-5 font-display text-2xl sm:text-[1.95rem] font-medium leading-[1.2] tracking-[-0.02em] text-white">
                “Teamwork divides the task and multiplies the success”
              </h3>
              <div className="mt-7 space-y-4 border-t border-white/10 pt-6 text-[15.5px] sm:text-[16px] leading-[1.78] text-[#D4D2CF]">
                <p>
                  Our team comprises young, skilled, and dynamic individuals with over a decade of
                  experience in the recruitment field. We believe in getting our hands dirty,
                  actively engaging with the real market to gain insights firsthand. Our primary
                  goal is to satisfy our clients by connecting them with quality candidates
                  possessing the right skills, while also ensuring candidates are matched with
                  rewarding opportunities and benefits.
                </p>
                <p>
                  Throughout the recruitment process, our team remains highly active and engaged,
                  providing assistance and support to both clients and candidates. Even after
                  placements are made, we continue to stay involved, ready to address any issues or
                  concerns that may arise for either party. Our commitment extends beyond the
                  initial placement, ensuring a positive and mutually beneficial experience for all
                  involved.
                </p>
              </div>
            </div>

            <div className="relative z-10 mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <div className="font-display text-2xl sm:text-3xl font-medium text-white">52+</div>
                <div className="mt-1 text-xs text-[#A8A4A0]">Team Specialists</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-medium text-[#F05A5F]">10+ yrs</div>
                <div className="mt-1 text-xs text-[#A8A4A0]">Collective Experience</div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="font-display text-2xl sm:text-3xl font-medium text-white">End to End</div>
                <div className="mt-1 text-xs text-[#A8A4A0]">Post Placement Care</div>
              </div>
            </div>
          </article>

          {/* Right Column: Team Photo + Organization Narrative Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="relative aspect-[16/9] lg:aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#E5E5E3] bg-[#0D0C0C] shadow-[0_20px_50px_-28px_rgba(13,12,12,0.22)]">
              <img
                src="/images/service-talent.jpg"
                alt="Dikshya Overseas professionals collaborating"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0C]/70 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90">
                Kathmandu Headquarters
              </span>
            </div>

            <article className="flex-1 rounded-3xl border border-[#E5E5E3] bg-white p-7 sm:p-8 text-[#0D0C0C] shadow-[0_20px_50px_-30px_rgba(13,12,12,0.12)] flex flex-col justify-center">
              <span className="text-[12.5px] sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-[#E31E24]">
                Organization
              </span>
              <p className="mt-4 text-[15.5px] sm:text-[16px] leading-[1.76] text-[#474543]">
                Dikshya Overseas is established from the passion and dedication of individuals
                deeply entrenched in the recruitment industry. With a decade of collective
                experience, the team, led by the visionary Ms. Dikshya Thapaliya, decided to
                establish this organization. Over time, we have spearheaded numerous successful
                recruitment campaigns, fostering loyal and ethical partnerships with numerous
                companies. The team is unwaveringly committed to their responsibility of propelling
                the organization to the forefront, ensuring both satisfied clients and contented
                candidates.
              </p>
            </article>
          </div>
        </div>

        {/* Row 2: Visual Organizational Architecture with Real Executive Portraits */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5E5E3] pb-6">
            <div>
              <p className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.24em] text-[#E31E24] mb-2">
                Structure
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#0D0C0C]">
                Organizational Divisions
              </h2>
            </div>
            <Link
              to="/about/leadership"
              className="inline-flex w-fit items-center justify-center rounded-full bg-[#0D0C0C] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#E31E24]"
            >
              Meet Full Leadership
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {ORGANIZATION_GROUPS.map((group) => {
              const Icon = group.icon;
              const members = LEADERSHIP_TEAM.filter((member) => group.roles.includes(member.role));
              return (
                <article
                  key={group.title}
                  className="group relative flex flex-col justify-between rounded-2xl border border-[#E5E5E3] bg-white p-6 sm:p-7 transition-all duration-300 hover:border-[#E31E24]/50 hover:shadow-[0_24px_60px_-28px_rgba(13,12,12,0.16)]"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8F8F7] border border-[#E5E5E3] text-[#E31E24] transition-colors group-hover:bg-[#E31E24] group-hover:text-white group-hover:border-[#E31E24]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-xs font-semibold tabular-nums tracking-[0.18em] text-[#9E9A96]">
                        {group.number}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-medium text-[#0D0C0C]">
                      {group.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] sm:text-[15px] leading-[1.68] text-[#63605E]">
                      {group.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3 border-t border-[#ECECE9] pt-5">
                    {members.map((member) => (
                      <li key={member.id} className="flex items-center gap-3.5">
                        <img
                          src={member.image}
                          alt={member.name}
                          loading="lazy"
                          className="h-11 w-11 shrink-0 rounded-full object-cover object-top border border-[#DFDFDC]"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-[#0D0C0C] truncate">
                            {member.name}
                          </p>
                          <p className="text-xs text-[#736F6C] truncate">{member.role}</p>
                        </div>
                        {member.linkedin && (
                          <a
                            href={member.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${member.name} LinkedIn`}
                              className="shrink-0 text-xs font-semibold text-[#736F6C] transition-colors hover:text-[#E31E24]"
                          >
                              LinkedIn
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
