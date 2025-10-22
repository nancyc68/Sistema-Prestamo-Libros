import { supabase } from '../ts/supabase'

export async function getUsuarios() {
    const { data, error } = await supabase
        .from('Usuarios')
        .select(`
      id_user,
      first_name,
      last_name,
      email,
      matricula,
      added_at,
      Roles (role) 
    `)
        .order('added_at', { ascending: false })

    if (error) throw error
    return data
}
