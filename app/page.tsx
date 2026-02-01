import Header from '../components/Header';
import VizContainer from '../components/VizContainer';

export default function Home() {
  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-white">
      <Header />
      <main className="flex-grow overflow-hidden flex flex-col">
        <VizContainer />
      </main>
    </div>
  );
}
