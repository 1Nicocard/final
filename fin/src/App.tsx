import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { LibrosPage } from './pages/LibrosPage';
import { AutoresPage } from './pages/AutoresPage';
import './App.css'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-indigo-600">
            Sistema de Gestión
          </h1>
          <div>
            <Link to="/autores" className="text-gray-600 hover:text-indigo-600 mr-4">
              Gestión de Autores
            </Link>
            <Link to="/libros" className="text-gray-600 hover:text-indigo-600">
              Gestión de Libros
            </Link>
          </div>
        </nav>
        
        <main className="p-8">
          <Routes>
            <Route path="/autores" element={<AutoresPage />} />
            <Route path="/libros" element={<LibrosPage />} />
            <Route path="/" element={<p className="text-center text-gray-500">Selecciona una opción en el menú superior.</p>} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
