import { EventCategory } from '../models/event.model';

/** Pamja vizuale (ngjyra + ikona) për secilën kategori eventi */
export interface CategoryMeta {
  icon: string;
  gradient: string;
  color: string;
}

export const CATEGORY_META: Record<EventCategory, CategoryMeta> = {
  Konferencë: { icon: 'pi pi-sparkles', gradient: 'linear-gradient(120deg, #2b3f8f 0%, #4f6fd8 60%, #7b96ec 100%)', color: '#3b5bdb' },
  Workshop: { icon: 'pi pi-palette', gradient: 'linear-gradient(120deg, #0f6b63 0%, #1f8f80 60%, #5cc0a8 100%)', color: '#12867a' },
  Studentore: { icon: 'pi pi-users', gradient: 'linear-gradient(120deg, #6a3d9a 0%, #8e5cc4 60%, #b893e0 100%)', color: '#7c4dbb' },
  Sportive: { icon: 'pi pi-trophy', gradient: 'linear-gradient(120deg, #b45309 0%, #e07b1f 60%, #f5ad5b 100%)', color: '#d0711a' },
  Kulturore: { icon: 'pi pi-ticket', gradient: 'linear-gradient(120deg, #9d174d 0%, #d0457f 60%, #ee8ab3 100%)', color: '#c43a72' },
};

export const categoryMeta = (k: EventCategory): CategoryMeta => CATEGORY_META[k] ?? CATEGORY_META.Konferencë;

/** Përqindja e mbushjes së kapacitetit */
export const fillPercent = (regjistruar: number, kapaciteti: number): number =>
  kapaciteti > 0 ? Math.round((regjistruar / kapaciteti) * 100) : 0;
