import { createClient } from '@supabase/supabase-js'

// Reemplaza con tus credenciales de Supabase
const supabaseUrl = 'https://nztbviqxkdycoiphtbxg.supabase.co' 
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im56dGJ2aXF4a2R5Y29pcGh0YnhnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQxMDYyNzMsImV4cCI6MjA3OTY4MjI3M30._bXEQ12Bu2BMA1iYCHPwv4JLhiqejoO0W9XNn4tDZtg' 

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Opcional: Definición de tipos básicos (interface)
export interface Autor {
  id: string
  nombre: string
  nacionalidad: string | null
}

export interface Libro {
  id: string
  titulo: string
  anio_publicacion: number
  autor_id: string
  // Usado para mostrar el nombre del autor en la tabla de libros
  autores?: Autor // Relación: Supabase hace el JOIN automáticamente
}
