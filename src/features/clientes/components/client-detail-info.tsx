import {
  Briefcase,
  Calendar,
  Compass,
  FileBadge2,
  Home,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Scale,
  UserCheck,
  Users,
} from "lucide-react";
import type { ReactElement } from "react";
import type { ClientProfile } from "@/features/clientes/types";

export interface ClientDetailInfoProps {
  readonly client: ClientProfile;
}

export function ClientDetailInfo({ client }: ClientDetailInfoProps): ReactElement {
  return (
    <div className="grid grid-cols-1 gap-2.5 rounded-lg border border-border bg-muted/30 p-3.5 text-xs sm:grid-cols-2 sm:p-4">
      <div className="flex min-w-0 items-start gap-2 text-muted-foreground">
        <FileBadge2 size={14} className="mt-0.5 shrink-0 text-primary" />
        <span className="min-w-0 break-words">{client.rgOrIe}</span>
      </div>
      <div className="flex min-w-0 items-start gap-2 text-muted-foreground">
        <Calendar size={14} className="mt-0.5 shrink-0 text-primary" />
        <span className="min-w-0 break-words">
          Nascimento / Const.: {client.birthOrFoundationDate}
        </span>
      </div>
      <div className="flex min-w-0 items-start gap-2 text-muted-foreground">
        <Users size={14} className="mt-0.5 shrink-0 text-primary" />
        <span className="min-w-0 break-words">Estado civil: {client.maritalStatus}</span>
      </div>
      <div className="flex min-w-0 items-start gap-2 text-muted-foreground">
        <Briefcase size={14} className="mt-0.5 shrink-0 text-primary" />
        <span className="min-w-0 break-words">{client.professionOrSegment}</span>
      </div>
      <div className="flex min-w-0 items-start gap-2 text-muted-foreground">
        <Mail size={14} className="mt-0.5 shrink-0 text-primary" />
        <span className="min-w-0 break-all">{client.email}</span>
      </div>
      <div className="flex min-w-0 items-start gap-2 text-muted-foreground">
        <Phone size={14} className="mt-0.5 shrink-0 text-primary" />
        <span className="min-w-0 break-words">Tel.: {client.phone}</span>
      </div>
      <div className="flex min-w-0 items-start gap-2 text-muted-foreground">
        <MessageCircle size={14} className="mt-0.5 shrink-0 text-primary" />
        <span className="min-w-0 break-words">WhatsApp: {client.whatsapp}</span>
      </div>
      <div className="flex min-w-0 items-start gap-2 text-muted-foreground">
        <MapPin size={14} className="mt-0.5 shrink-0 text-primary" />
        <span className="min-w-0 break-words">{client.city}</span>
      </div>
      <div className="flex min-w-0 items-start gap-2 text-muted-foreground sm:col-span-2">
        <Home size={14} className="mt-0.5 shrink-0 text-primary" />
        <span className="min-w-0 break-words">{client.address}</span>
      </div>
      <div className="flex min-w-0 items-start gap-2 text-muted-foreground">
        <Compass size={14} className="mt-0.5 shrink-0 text-primary" />
        <span className="min-w-0 break-words">Origem: {client.originChannel}</span>
      </div>
      <div className="flex min-w-0 items-start gap-2 text-muted-foreground">
        <Scale size={14} className="mt-0.5 shrink-0 text-primary" />
        <span className="min-w-0 break-words">Área: {client.area}</span>
      </div>
      <div className="flex min-w-0 items-start gap-2 text-muted-foreground sm:col-span-2">
        <UserCheck size={14} className="mt-0.5 shrink-0 text-primary" />
        <span className="min-w-0 break-words">Responsável: {client.responsible}</span>
      </div>
    </div>
  );
}
