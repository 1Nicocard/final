// Archivo: src/pages/AutoresPage.tsx
import React, { useState, useEffect } from 'react';
import { supabase, type Autor } from '../supabaseClient';

export const AutoresPage: React.FC = () => {
  const [autores, setAutores] = useState<Autor[]>([]);
  const [nombre, setNombre] = useState('');
  const [nacionalidad, setNacionalidad] = useState('');
  const [editingAutor, setEditingAutor] = useState<Autor | null>(null);
 
  const fetchAutores = async () => {
    const { data, error } = await supabase
      .from('autores')
      .select('*')
      .order('nombre', { ascending: true });
    
    if (error) {
      console.error('Error fetching autores:', error);
    } else {
      setAutores(data as Autor[]);
    }
  };

  useEffect(() => {
    fetchAutores();
  }, []);


  // Crear/Actualizar Autor
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editingAutor) {
      // 🔄 ACTUALIZAR
      const { error } = await supabase
        .from('autores')
        .update({ nombre, nacionalidad })
        .eq('id', editingAutor.id);
      
      if (error) console.error('Error updating autor:', error);
      else setEditingAutor(null);

    } else {
      // ➕ CREAR
      const { error } = await supabase
        .from('autores')
        .insert([{ nombre, nacionalidad }]);

      if (error) console.error('Error creating autor:', error);
    }

    setNombre('');
    setNacionalidad('');
    fetchAutores();
  };

  // Eliminar Autor
  const handleDelete = async (id: string) => {
    if (window.confirm('¿Seguro que quieres eliminar este autor?')) {
      const { error } = await supabase
        .from('autores')
        .delete()
        .eq('id', id);
      
      if (error) console.error('Error deleting autor:', error);
      else fetchAutores();
    }
  };

  const handleEdit = (autor: Autor) => {
    setEditingAutor(autor);
    setNombre(autor.nombre);
    setNacionalidad(autor.nacionalidad || '');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-indigo-700">Gestión de Autores</h2>

      {/* Formulario de Creación/Edición */}
      <div className="bg-white shadow-lg rounded-lg p-6 mb-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          <h3 className="text-xl font-semibold text-gray-800">
            {editingAutor ? 'Editar Autor' : 'Añadir Nuevo Autor'}
          </h3>
          <div className="flex space-x-4">
            <input
              type="text"
              placeholder="Nombre del Autor"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
              className="flex-1 p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
            />
            <input
              type="text"
              placeholder="Nacionalidad (Opcional)"
              value={nacionalidad}
              onChange={(e) => setNacionalidad(e.target.value)}
              className="flex-1 p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          <div className="flex space-x-2">
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 transition duration-150"
            >
              {editingAutor ? 'Guardar Cambios' : 'Añadir Autor'}
            </button>
            {editingAutor && (
              <button
                type="button"
                onClick={() => {
                  setEditingAutor(null);
                  setNombre('');
                  setNacionalidad('');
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
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nacionalidad</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {autores.map((autor) => (
              <tr key={autor.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{autor.nombre}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{autor.nacionalidad || 'N/A'}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    onClick={() => handleEdit(autor)}
                    className="text-indigo-600 hover:text-indigo-900 mr-4"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(autor.id)}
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
