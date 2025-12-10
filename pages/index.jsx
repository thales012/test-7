
import dynamic from 'next/dynamic';

const BuilderPage = dynamic(() => import('../components/BuilderClient'), {
  ssr: false,
});

export default function Home() {
  return <BuilderPage url="/" />;
}
