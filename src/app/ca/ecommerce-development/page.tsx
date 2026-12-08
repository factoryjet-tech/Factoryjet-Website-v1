import CanadaDevoraPage, { canadaMetadata } from '@/components/canada/CanadaDevoraPage';
import { findCanadaPage } from '@/data/canada/content';

const page = findCanadaPage('/ca/ecommerce-development')!;
export const metadata = canadaMetadata(page);
export default function Page() { return <CanadaDevoraPage page={page} />; }
