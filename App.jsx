import Accueil from './page/Accueil';
import Catalogue from './page/Catalogue';
import Contact from './page/Contact';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-800">
        <nav className="bg-slate-900 text-white shadow-md">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">

            <div className="flex gap-6">
              <Link to="/">Accueil</Link>
              <Link to="/catalogue">Catalogue</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>
        </nav>
        <main className='max-w-4xl px-5 py-10'>
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/catalogue" element={<Catalogue />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}