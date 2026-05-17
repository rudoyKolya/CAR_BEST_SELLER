import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Quiz from './pages/Quiz';

export default function App() {
  const [page, setPage] = useState('home');

  const renderPage = () => {
    switch (page) {
      case 'catalog': return <Catalog />;
      case 'quiz':    return <Quiz />;
      default:        return <Home setPage={setPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col">
      <Header page={page} setPage={setPage} />
      {renderPage()}
      <Footer />
    </div>
  );
}
