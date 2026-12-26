import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  Clock,
  CreditCard,
  FileWarning,
  GraduationCap,
  HelpCircle,
  KeyRound,
  Link2,
  Mail,
  MessageSquare,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserX,
  Wallet,
  Globe,
  Lock,
  ServerCrash,
  Binary,
  Shield,
  type LucideIcon,
} from 'lucide-react';
import type {
  ContentCategory,
  IndicatorType,
  RiskLevel,
  Severity,
  UrlCheckStatus,
  UrlIndicatorCategory,
} from '../../shared/types.ts';

export const CATEGORY_ICONS: Record<ContentCategory, LucideIcon> = {
  scholarship: GraduationCap,
  internship_job: Briefcase,
  email_sms: Mail,
  social_messaging: MessageSquare,
  general: ShieldAlert,
};

export const INDICATOR_ICONS: Record<IndicatorType, LucideIcon> = {
  credential_theft: KeyRound,
  advance_fee_request: Wallet,
  unusual_payment_method: CreditCard,
  sensitive_info_request: FileWarning,
  deceptive_link: Link2,
  impersonation: UserX,
  artificial_urgency: Clock,
  unrealistic_promise: Sparkles,
  suspicious_contact_channel: MessageSquare,
  unsolicited_offer_anomaly: HelpCircle,
  language_manipulation: AlertTriangle,
};

export const URL_CATEGORY_ICONS: Record<UrlIndicatorCategory, LucideIcon> = {
  transport: Lock,
  authority: ShieldAlert,
  ip_host: ServerCrash,
  structure: Globe,
  encoding: Binary,
  impersonation: UserX,
  path_query: Link2,
  reputation_limit: Shield,
};

export const RISK_STYLES: Record<
  RiskLevel,
  { stroke: string; text: string; bgSoft: string; border: string; icon: LucideIcon }
> = {
  insufficient_evidence: {
    stroke: '#64748B',
    text: 'text-slate-300',
    bgSoft: 'bg-slate-500/10',
    border: 'border-slate-700',
    icon: HelpCircle,
  },
  low: {
    stroke: '#10B981',
    text: 'text-emerald-400',
    bgSoft: 'bg-emerald-500/10',
    border: 'border-emerald-500/30',
    icon: ShieldCheck,
  },
  medium: {
    stroke: '#F59E0B',
    text: 'text-amber-400',
    bgSoft: 'bg-amber-500/10',
    border: 'border-amber-500/30',
    icon: AlertTriangle,
  },
  high: {
    stroke: '#F97316',
    text: 'text-orange-400',
    bgSoft: 'bg-orange-500/10',
    border: 'border-orange-500/30',
    icon: ShieldAlert,
  },
  critical: {
    stroke: '#EF4444',
    text: 'text-red-400',
    bgSoft: 'bg-red-500/10',
    border: 'border-red-500/35',
    icon: ShieldAlert,
  },
};

export const SEVERITY_STYLES: Record<
  Severity,
  { text: string; border: string; bg: string; mark: string }
> = {
  low: {
    text: 'text-sky-300',
    border: 'border-sky-500/30',
    bg: 'bg-sky-500/10',
    mark: 'bg-sky-500/20 text-sky-100 ring-1 ring-sky-400/40',
  },
  medium: {
    text: 'text-amber-300',
    border: 'border-amber-500/35',
    bg: 'bg-amber-500/10',
    mark: 'bg-amber-500/20 text-amber-100 ring-1 ring-amber-400/45',
  },
  high: {
    text: 'text-orange-300',
    border: 'border-orange-500/35',
    bg: 'bg-orange-500/10',
    mark: 'bg-orange-500/22 text-orange-50 ring-1 ring-orange-400/50',
  },
  critical: {
    text: 'text-red-300',
    border: 'border-red-500/40',
    bg: 'bg-red-500/12',
    mark: 'bg-red-500/25 text-red-50 ring-1 ring-red-400/60',
  },
};

export const CHECK_STATUS_STYLES: Record<
  UrlCheckStatus,
  { text: string; border: string; bg: string; icon: LucideIcon }
> = {
  pass: {
    text: 'text-emerald-400',
    border: 'border-emerald-500/30',
    bg: 'bg-emerald-500/10',
    icon: CheckCircle2,
  },
  info: {
    text: 'text-sky-400',
    border: 'border-sky-500/30',
    bg: 'bg-sky-500/10',
    icon: HelpCircle,
  },
  warn: {
    text: 'text-amber-400',
    border: 'border-amber-500/30',
    bg: 'bg-amber-500/10',
    icon: AlertTriangle,
  },
  fail: {
    text: 'text-red-400',
    border: 'border-red-500/35',
    bg: 'bg-red-500/10',
    icon: ShieldAlert,
  },
};
