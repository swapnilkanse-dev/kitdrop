import { notFound } from 'next/navigation';
import Navbar from '../../../../components/Navbar';
import Footer from '../../../../components/Footer';
import JerseyDetailClient from '../../../../components/JerseyDetailClient';
import jerseys from '../../../../data/jerseys.json';

export function generateStaticParams() {
  return jerseys.map(j => ({ id: j.id }));
}

export async function generateMetadata({ params }) {
  const jersey = jerseys.find(j => j.id === params.id);
  if (!jersey) return {};
  return {
    title: `${jersey.team} ${jersey.name} — KitDrop`,
    description: jersey.description,
  };
}

export default function JerseyPage({ params }) {
  const jersey = jerseys.find(j => j.id === params.id);
  if (!jersey) notFound();

  return (
    <>
      <Navbar />
      <JerseyDetailClient jersey={jersey} />
      <Footer />
    </>
  );
}
