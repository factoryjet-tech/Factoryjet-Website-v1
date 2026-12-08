import CanadaDevoraPage, { canadaMetadata } from '@/components/canada/CanadaDevoraPage';
import { findCanadaPage } from '@/data/canada/content';

const page = findCanadaPage('/blog/shopify-agencies-toronto')!;
export const metadata = canadaMetadata(page);
export default function Page() { return <CanadaDevoraPage page={page} />; }
