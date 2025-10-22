import { supabase } from './supabase'

interface formDataRegister {
    first_name: string
    last_name: string
    email: string
    password: string
    matricula: number
    role_id: number
}


const registerFormEl = document.querySelector<HTMLFormElement>('#register-form')
if (registerFormEl) {
    registerFormEl.addEventListener('submit', async (e) => {
        e.preventDefault()

        const first_name = (document.querySelector('#first_name') as HTMLInputElement).value.trim()
        const last_name = (document.querySelector('#last_name') as HTMLInputElement).value.trim()
        const email = (document.querySelector('#email') as HTMLInputElement).value.trim()
        const password = (document.querySelector('#password') as HTMLInputElement).value
        const matricula = parseInt((document.querySelector('#matricula') as HTMLInputElement).value, 10)
        const role_id = parseInt((document.querySelector('#role_id') as HTMLInputElement)?.value ?? '2', 10)

        const btn = registerFormEl.querySelector('button[type="submit"]') as HTMLButtonElement
        btn.disabled = true

        try {
            await registerUser({ first_name, last_name, email, password, matricula, role_id })
        } catch (err: any) {
            alert('Error al registrar: ' + (err?.message ?? err))
        } finally {
            btn.disabled = false
        }
    })
}



// Esta funcion deberia estar en la app movil
async function registerUser(formData: formDataRegister) {
    const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
            data: {
                first_name: formData.first_name,
                last_name: formData.last_name,
                matricula: formData.matricula,
                role_id: formData.role_id,
            },
        },
    })
    if (!error && data.user) {
        alert('Usuario registrado exitosamente!')
        window.location.reload()
    } else {
        alert('Error al registrar usuario: ' + error?.message)
    }
}