import { waLink } from '@/lib/site';
import { Icon } from './Icon';

export function WhatsAppFab() {
  return (
    <a className="wa-fab" href={waLink('Hola Finca Paraíso, quiero información para reservar.')} target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp">
      <Icon name="mensaje" />
    </a>
  );
}
