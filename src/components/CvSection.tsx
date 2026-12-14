"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Award,
  Briefcase,
  CheckCircle2,
  Globe,
  GraduationCap,
  Heart,
  Mail,
  MapPin,
  Phone,
  Printer,
  ShieldCheck,
  User,
  Users,
} from "lucide-react";
import { gebChronicle } from "@/data/gebJourney";
import { DiuMicroMark } from "@/components/DiuBadge";
import { KineticHeading } from "@/components/KineticText";

export function CvSection() {
  const { profile, cv } = gebChronicle;

  return (
    <section id="cv" className="relative scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700">
              04 / Curriculum Vitae
            </p>
            <KineticHeading
              text="Full academic & personal CV."
              className="mt-2 font-display text-3xl font-bold tracking-tight text-emerald-950 sm:text-5xl"
            />
            <p className="mt-3 text-sm leading-relaxed text-emerald-950/70 sm:text-base">
              Education, work experience, BNCC &amp; club leadership, certified innovations, and
              technical skills — built directly into the site.
            </p>
          </div>

          <Link
            href="/resume"
            data-cursor="PRINT CV"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-800 px-5 py-2.5 font-mono text-xs font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
          >
            <Printer className="h-3.5 w-3.5 text-emerald-200" />
            Printable PDF View
          </Link>
        </div>

        {/* Full Embedded CV Sheet */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="mt-10 overflow-hidden rounded-3xl border border-emerald-900/12 bg-white/95 shadow-[0_24px_64px_-24px_rgba(6,95,70,0.2)] backdrop-blur-xl"
        >
          <div className="grid lg:grid-cols-12">
            {/* Left Sidebar (Deep Forest Green Accent Column) */}
            <aside className="bg-emerald-950 p-7 text-emerald-50 sm:p-8 lg:col-span-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-900 font-display text-lg font-bold text-emerald-200">
                  {profile.initials}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-white">
                    {profile.name}
                  </h3>
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-300">
                    <DiuMicroMark className="h-3 w-3 text-emerald-300" />
                    DIU GEB · {profile.studentId}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {cv.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-emerald-400/25 bg-emerald-900/70 px-2.5 py-0.5 font-mono text-[10px] text-emerald-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Contact & Info */}
              <div className="mt-7 border-t border-emerald-800/80 pt-6">
                <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-emerald-300">
                  Contact &amp; Info
                </h4>
                <div className="mt-3.5 space-y-2.5 text-xs text-emerald-100/90">
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span className="font-mono">{cv.phone}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span className="break-all font-mono">{cv.email}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>{cv.location}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Globe className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>{cv.nationality}</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {profile.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                      className="rounded-full border border-emerald-400/25 bg-emerald-900/60 px-2.5 py-0.5 font-mono text-[10px] text-emerald-100 transition-colors hover:border-emerald-300 hover:bg-emerald-800"
                    >
                      {s.label} ↗
                    </a>
                  ))}
                </div>
              </div>

              {/* Technical Skills */}
              <div className="mt-7 border-t border-emerald-800/80 pt-6">
                <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-emerald-300">
                  Technical Skills
                </h4>
                <div className="mt-3.5 space-y-3">
                  {cv.technicalSkills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-white">{skill.name}</span>
                        <span className="font-mono text-[10px] text-emerald-300">
                          {skill.level}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-emerald-900">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.percent}%` }}
                          viewport={{ once: true, amount: "some" }}
                          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-green-300"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cv.skillTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-emerald-900/90 px-2.5 py-1 font-mono text-[10px] text-emerald-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div className="mt-7 border-t border-emerald-800/80 pt-6">
                <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-emerald-300">
                  Languages
                </h4>
                <div className="mt-3 space-y-2.5">
                  {cv.languages.map((lang) => (
                    <div key={lang.name}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-white">{lang.name}</span>
                        <span className="font-mono text-[10px] text-emerald-300">{lang.level}</span>
                      </div>
                      <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-emerald-900">
                        <div
                          style={{ width: `${lang.percent}%` }}
                          className="h-full rounded-full bg-emerald-400"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interests */}
              <div className="mt-7 border-t border-emerald-800/80 pt-6">
                <h4 className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-emerald-300">
                  <Heart className="h-3 w-3" />
                  Interests
                </h4>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {cv.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full border border-emerald-400/25 bg-emerald-900/50 px-3 py-1 text-[11px] text-emerald-100"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </aside>

            {/* Right Main Column (Crisp White CV Content) */}
            <div className="space-y-8 p-7 sm:p-9 lg:col-span-8">
              {/* Professional Profile */}
              <div>
                <h4 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">
                  <User className="h-4 w-4 text-emerald-600" />
                  Professional Profile
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-emerald-950/80">
                  {cv.professionalProfile}
                </p>
              </div>

              {/* Education */}
              <div className="border-t border-emerald-900/10 pt-7">
                <h4 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">
                  <GraduationCap className="h-4 w-4 text-emerald-600" />
                  Education
                </h4>
                <div className="mt-4 space-y-4">
                  {cv.education.map((edu) => (
                    <div
                      key={edu.degree}
                      className="rounded-2xl border border-emerald-900/10 bg-[#f8fcfa] p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h5 className="font-display text-base font-bold text-emerald-950">
                            {edu.degree}
                          </h5>
                          <p className="text-xs text-emerald-900/75">{edu.institution}</p>
                        </div>
                        <div className="flex shrink-0 flex-col items-end gap-1">
                          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-900">
                            {edu.period}
                          </span>
                          <span className="font-mono text-[11px] font-bold text-emerald-700">
                            {edu.result}
                          </span>
                        </div>
                      </div>
                      {edu.details && (
                        <p className="mt-2 text-xs leading-relaxed text-emerald-950/70">
                          {edu.details}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Work Experience */}
              <div className="border-t border-emerald-900/10 pt-7">
                <h4 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">
                  <Briefcase className="h-4 w-4 text-emerald-600" />
                  Work Experience
                </h4>
                <div className="mt-4 space-y-4">
                  {cv.workExperience.map((job) => (
                    <div
                      key={`${job.organization}-${job.period}`}
                      className="rounded-2xl border border-emerald-900/10 bg-[#f8fcfa] p-4"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <h5 className="font-display text-base font-bold text-emerald-950">
                            {job.role}
                          </h5>
                          <p className="font-mono text-xs font-semibold text-emerald-700">
                            {job.organization}
                          </p>
                        </div>
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-900">
                          {job.period}
                        </span>
                      </div>
                      <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-emerald-950/80">
                        {job.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Leadership & Extracurricular */}
              <div className="border-t border-emerald-900/10 pt-7">
                <h4 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">
                  <Users className="h-4 w-4 text-emerald-600" />
                  Leadership &amp; Extracurricular
                </h4>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {cv.leadership.map((item) => (
                    <div
                      key={item.role}
                      className="rounded-2xl border border-emerald-200 bg-emerald-50/55 p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h5 className="font-display text-sm font-bold text-emerald-950">
                          {item.role}
                        </h5>
                        <span className="shrink-0 rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-800">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-0.5 font-mono text-[11px] font-semibold text-emerald-700">
                        {item.organization}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-emerald-950/80">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certified Projects & Innovations */}
              <div className="border-t border-emerald-900/10 pt-7">
                <h4 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">
                  <Award className="h-4 w-4 text-emerald-600" />
                  Certified Projects &amp; Innovations
                </h4>
                <div className="mt-4 space-y-3">
                  {cv.certifiedProjects.map((proj) => (
                    <div
                      key={proj.title}
                      className="rounded-2xl border border-emerald-900/10 bg-[#f8fcfa] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h5 className="font-display text-sm font-bold text-emerald-950">
                          {proj.title}
                        </h5>
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-100/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-900">
                          <ShieldCheck className="h-3 w-3 text-emerald-700" />
                          {proj.badge}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-emerald-950/75">
                        {proj.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-emerald-900/10 pt-4 font-mono text-[10px] text-emerald-900/55">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  Academic &amp; Personal References Available Upon Request
                </span>
                <span>Dhaka, Bangladesh · Updated 2026</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
