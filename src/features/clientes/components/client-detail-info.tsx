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
    <div className="grid grid-cols-1 gap-2.5 rounded-lg border border-border bg-muted/30 p-4 text-xs sm:grid-cols-2">
      <div className="flex items-center gap-2 text-muted-foreground">
        <FileBadge2 size={14} className="shrink-0 text-primary" />
        <span>{client.rgOrIe}</span>
      </div>
      <div className="flex items-center gap-2 text-muted-foreground">
        <Calendar size={14} className="shrink-0 text-primary" />
        <span>Nascimento / Const.: {client.birthOrFoundationDate}</span>
      </div>
      <div className="flex items-center gap-2 text-muted-foreground">
        <Users size={14} className="shrink-0 text-primary" />
        <span>Estado civil: {client.maritalStatus}</span>
      </div>
      <div className="flex items-center gap-2 text-muted-foreground">
        <Briefcase size={14} className="shrink-0 text-primary" />
        <span>{client.professionOrSegment}</span>
      </div>
      <div className="flex items-center gap-2 text-muted-foreground">
        <Mail size={14} className="shrink-0 text-primary" />
        <span className="truncate">{client.email}</span>
      </div>
      <div className="flex items-center gap-2 text-muted-foreground">
        <Phone size={14} className="shrink-0 text-primary" />
        <span>Tel.: {client.phone}</span>
      </div>
      <div className="flex items-center gap-2 text-muted-foreground">
        <MessageCircle size={14} className="shrink-0 text-primary" />
        <span>WhatsApp: {client.whatsapp}</span>
      </div>
      <div className="flex items-center gap-2 text-muted-foreground">
        <MapPin size={14} className="shrink-0 text-primary" />
        <span>{client.city}</span>
      </div>
      <div className="flex items-start gap-2 text-muted-foreground sm:col-span-2">
        <Home size={14} className="mt-0.5 shrink-0 text-primary" />
        <span>{client.address}</span>
      </div>
      <div className="flex items-center gap-2 text-muted-foreground">
        <Compass size={14} className="shrink-0 text-primary" />
        <span>Origem: {client.originChannel}</span>
      </div>
      <div className="flex items-center gap-2 text-muted-foreground">
        <Scale size={14} className="shrink-0 text-primary" />
        <span>Área: {client.area}</span>
      </div>
      <div className="flex items-center gap-2 text-muted-foreground sm:col-span-2">
        <UserCheck size={14} className="shrink-0 text-primary" />
        <span>Responsável: {client.responsible}</span>
      </div>
    </div>
  );
}
