// Archivo: src/pages/LibrosPage.tsx
import React, { useState, useEffect } from 'react';
import { supabase, type Libro, type Autor } from '../supabaseClient';

export const LibrosPage: React.FC = () => {
  const [libros, setLibros] = useState<Libro[]>([]);
  const [autores, setAutores] = useState<Autor[]>([]);
  
  const [titulo, setTitulo] = useState('');
  const [anioPublicacion, setAnioPublicacion] = useState<number | string>('');
  const [autorId, setAutorId] = useState('');
  const [editingLibro, setEditingLibro] = useState<Libro | null>(null);

  const fetchData = () => {
    fetchAutores();
    fetchLibros();
  };

  const fetchAutores = async () => {
    const { data, error } = await supabase.from('autores').select('*');
    if (error) console.error('Error fetching autores:', error);
    else setAutores(data as Autor[]);
  };

  const fetchLibros = async () => {
    // 💡 IMPORTANTE: Hacemos un JOIN simple con el campo 'autores(nombre)' para obtener el nombre.
    const { data, error } = await supabase
      .from('libros')
      .select('*, autores(nombre)') // Selecciona todos los campos de libros y solo el nombre del autor
      .order('titulo', { ascending: true });
    
    if (error) {
      console.error('Error fetching libros:', error);
    } else {
      setLibros(data as Libro[]);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Crear/Actualizar Libro
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const anio = parseInt(anioPublicacion as string);

    if (editingLibro) {
      // 🔄 ACTUALIZAR
      const { error } = await supabase
        .from('libros')
        .update({ titulo, anio_publicacion: anio, autor_id: autorId })
        .eq('id', editingLibro.id);
      
      if (error) console.error('Error updating libro:', error);
      else setEditingLibro(null);

    } else {
      // ➕ CREAR
      const { error } = await supabase
        .from('libros')
        .insert([{ titulo, anio_publicacion: anio, autor_id: autorId }]);

      if (error) console.error('Error creating libro:', error);
    }

    setTitulo('');
    setAnioPublicacion('');
    setAutorId('');
    fetchLibros();
  };

  // Eliminar Libro
  const handleDelete = async (id: string) => {
    if (window.confirm('¿Seguro que quieres eliminar este libro?')) {
      const { error } = await supabase
        .from('libros')
        .delete()
        .eq('id', id);
      
      if (error) console.error('Error deleting libro:', error);
      else fetchLibros();
    }
  };

  const handleEdit = (libro: Libro) => {
    setEditingLibro(libro);
    setTitulo(libro.titulo);
    setAnioPublicacion(libro.anio_publicacion);
    setAutorId(libro.autor_id);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-indigo-700">Gestión de Libros</h2>

      {/* Formulario de Creación/Edición */}
      <div className="bg-white shadow-lg rounded-lg p-6 mb-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          <h3 className="text-xl font-semibold text-gray-800">
            {editingLibro ? 'Editar Libro' : 'Añadir Nuevo Libro'}
          </h3>
          <div className="grid grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Título del Libro"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required
              className="p-2 border border-gray-300 rounded-md"
            />
            <input
              type="number"
              placeholder="Año de Publicación"
              value={anioPublicacion}
              onChange={(e) => setAnioPublicacion(e.target.value)}
              required
              className="p-2 border text-right border-gray-300 rounded-md"
            />
            <select
              value={autorId}
              onChange={(e) => setAutorId(e.target.value)}
              required
              className="p-2 border border-gray-300 rounded-md"
            >
              <option value="" disabled>Seleccionar Autor</option>
              {autores.map((autor) => (
                <option key={autor.id} value={autor.id}>
                  {autor.nombre}
                </option>
              ))}
            </select>
          </div>
          <div className="flex space-x-2">
            <button
              type="submit"
              disabled={!autorId}
              className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 disabled:opacity-50 transition duration-150"
            >
              {editingLibro ? 'Guardar Cambios' : 'Añadir Libro'}
            </button>
            {editingLibro && (
              <button
                type="button"
                onClick={() => {
                  setEditingLibro(null);
                  setTitulo('');
                  setAnioPublicacion('');
                  setAutorId('');
                }}
                className="px-4 py-2 bg-gray-400 text-white font-semibold rounded-md hover:bg-gray-500 transition duration-150"
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Tabla de Lectura (Read) */}
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Título</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Autor</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Año</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {libros.map((libro) => (
              <tr key={libro.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{libro.titulo}</td>
                {/* Supabase devuelve el objeto del JOIN en un campo con el nombre de la tabla relacionada (autores) */}
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {(libro.autores as { nombre: string })?.nombre || 'N/A'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{libro.anio_publicacion}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    onClick={() => handleEdit(libro)}
                    className="text-indigo-600 hover:text-indigo-900 mr-4"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(libro.id)}
                    className="text-red-600 hover:text-red-900"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
