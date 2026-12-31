"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  BellRing,
  CheckCircle2,
  Kanban,
  MessageSquare,
  Plug,
  UserPlus,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { TEKSYNK_EASE } from "@/components/motion/MotionPrimitives";

const TABS = [
  { id: "leads", label: "Lead Management", icon: UserPlus },
  { id: "pipeline", label: "Sales Pipeline", icon: Kanban },
  { id: "communication", label: "Communication", icon: MessageSquare },
  { id: "followups", label: "Follow-ups", icon: BellRing },
  { id: "reports", label: "Reports", icon: BarChart3 },
  { id: "integrations", label: "Integrations", icon: Plug },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function CrmDashboardMockup() {
  const [activeTab, setActiveTab] = useState<TabId>("leads");

  return (
    <div className="rounded-[1.75rem] border border-border bg-white shadow-[0_32px_90px_-38px_rgba(16,24,40,0.22)] overflow-hidden">
      {/* Window chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-secondary/70 px-5 py-3.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-primary/70" />
          <span className="ml-2 font-display text-xs font-bold text-navy">
            Teksynk CRM
          </span>
        </div>
        <span className="rounded-full border border-border bg-white px-3 py-0.5 text-[11px] font-medium text-body">
          Interactive Interface Preview
        </span>
      </div>

      {/* Module tabs */}
      <div
        role="tablist"
        aria-label="Teksynk CRM modules"
        className="flex gap-1 overflow-x-auto border-b border-border bg-white px-3 py-2.5 sm:px-5"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "relative inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer",
                active
                  ? "bg-navy text-white"
                  : "text-body hover:bg-secondary hover:text-navy"
              )}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab content stage */}
      <div className="min-h-[310px] bg-gradient-to-b from-white to-secondary/40 p-5 sm:p-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: TEKSYNK_EASE }}
          >
            {activeTab === "leads" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted px-2">
                  <span>Lead Record</span>
                  <span className="hidden sm:inline">Source</span>
                  <span>Status</span>
                </div>
                {[
                  { name: "Apex Industrial Supplies", source: "Website Form", status: "Qualified", tone: "blue" },
                  { name: "Narmada Packaging Co.", source: "WhatsApp", status: "Follow-up Due", tone: "amber" },
                  { name: "Veritas Clinic Group", source: "Referral", status: "Proposal Sent", tone: "emerald" },
                  { name: "Kiran Logistics Pvt.", source: "Campaign", status: "New Inquiry", tone: "slate" },
                ].map((row) => (
                  <div
                    key={row.name}
                    className="flex items-center justify-between gap-4 rounded-xl border border-border bg-white px-4 py-3.5 text-sm shadow-xs"
                  >
                    <span className="font-semibold text-navy truncate">{row.name}</span>
                    <span className="hidden text-xs text-body sm:inline">{row.source}</span>
                    <span
                      className={cn(
                        "shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold",
                        row.tone === "blue" && "bg-primary-soft text-primary",
                        row.tone === "amber" && "bg-amber-50 text-amber-700",
                        row.tone === "emerald" && "bg-emerald-50 text-emerald-700",
                        row.tone === "slate" && "bg-slate-100 text-slate-700"
                      )}
                    >
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "pipeline" && (
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { stage: "New Inquiries", items: ["Meridian Traders", "Suncrest Edu"] },
                  { stage: "Discovery & Quote", items: ["Aarav Metals", "BrightCare Labs"] },
                  { stage: "Closing", items: ["Vanguard Realty"] },
                ].map((col) => (
                  <div key={col.stage} className="rounded-2xl border border-border bg-secondary/70 p-3.5">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-navy">{col.stage}</span>
                      <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-body border border-border">
                        {col.items.length}
                      </span>
                    </div>
                    <div className="space-y-2.5">
                      {col.items.map((item) => (
                        <div
                          key={item}
                          className="rounded-xl border border-border bg-white p-3 text-xs font-semibold text-navy shadow-xs"
                        >
                          {item}
                          <div className="mt-2 h-1.5 w-2/3 rounded-full bg-primary/15">
                            <div className="h-full w-3/4 rounded-full bg-primary" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "communication" && (
              <div className="space-y-3 max-w-2xl">
                <div className="rounded-2xl border border-border bg-white p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                    WhatsApp Thread · Logged to Record
                  </p>
                  <p className="mt-2 text-sm text-navy">
                    &ldquo;Shared the revised quotation PDF and requested a quick walkthrough call tomorrow at 11 AM.&rdquo;
                  </p>
                  <p className="mt-2 text-xs text-muted">Logged today · Assigned to Sales Team</p>
                </div>
                <div className="rounded-2xl border border-border bg-secondary/70 p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-navy">
                    Internal Team Note
                  </p>
                  <p className="mt-2 text-sm text-body">
                    Technical scoping confirmed with operations. Ready for final commercial sign-off.
                  </p>
                </div>
              </div>
            )}

            {activeTab === "followups" && (
              <div className="space-y-3">
                {[
                  { time: "Today · 11:00 AM", task: "Call Apex Industrial regarding quotation review" },
                  { time: "Today · 03:30 PM", task: "Send WhatsApp follow-up to Narmada Packaging" },
                  { time: "Tomorrow · 10:15 AM", task: "Schedule CRM onboarding walkthrough" },
                ].map((item) => (
                  <div
                    key={item.task}
                    className="flex items-center gap-3.5 rounded-xl border border-border bg-white p-4 shadow-xs"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-navy">{item.task}</p>
                      <p className="mt-0.5 text-xs text-muted">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "reports" && (
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2 rounded-2xl border border-border bg-white p-5">
                  <p className="text-xs font-semibold text-navy">Pipeline Activity Overview</p>
                  <div className="mt-6 flex items-end gap-3 h-32">
                    {[38, 62, 50, 78, 68, 92].map((h, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-2">
                        <div
                          className="w-full rounded-t-lg bg-gradient-to-t from-primary to-blue-400"
                          style={{ height: `${h}%` }}
                        />
                        <span className="text-[10px] text-muted">W{i + 1}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-border bg-secondary/70 p-5 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-navy">Source Clarity</p>
                    <p className="mt-2 text-xs leading-relaxed text-body">
                      Compare website, WhatsApp, referral, and campaign performance side by side.
                    </p>
                  </div>
                  <div className="mt-4 space-y-2 text-xs">
                    <div className="flex justify-between"><span className="text-body">Website</span><span className="font-semibold text-navy">Tracked</span></div>
                    <div className="flex justify-between"><span className="text-body">WhatsApp</span><span className="font-semibold text-navy">Tracked</span></div>
                    <div className="flex justify-between"><span className="text-body">Referrals</span><span className="font-semibold text-navy">Tracked</span></div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "integrations" && (
              <div className="grid gap-3.5 sm:grid-cols-2">
                {[
                  { name: "Website Lead Forms", desc: "Direct webhook capture into your pipeline" },
                  { name: "WhatsApp Business API", desc: "Real-time updates & conversation context" },
                  { name: "n8n Automation", desc: "Trigger follow-ups, alerts & syncing" },
                  { name: "Custom REST APIs", desc: "Bridge internal portals and billing tools" },
                ].map((intg) => (
                  <div
                    key={intg.name}
                    className="rounded-2xl border border-border bg-white p-4 shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-navy">{intg.name}</p>
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    </div>
                    <p className="mt-1.5 text-xs text-body">{intg.desc}</p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
