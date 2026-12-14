import { breadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from './JsonLd';

export function BreadcrumbLd({ name, path }: { name: string; path: string }) {
  return <JsonLd data={breadcrumbJsonLd([{ name, path }])} />;
}
