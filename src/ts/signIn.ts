import { supabase } from './supabase'

const loginForm = document.querySelector<HTMLFormElement>('#login-form')!
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault()
    const email = (document.querySelector('#email') as HTMLInputElement).value
    const password = (document.querySelector('#password') as HTMLInputElement).value

    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    console.log(data)
    if (error) {
        alert('Error al iniciar sesión: ' + error.message)
    } else {
        alert('Inicio de sesión exitoso')
        window.location.href = './consulta.html'
    }
})