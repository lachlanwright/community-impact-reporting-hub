import { useNavigate } from 'react-router-dom'
import { useAppData } from '../../context/useAppData'
import { ROLE_ORDER } from '../../services/permissions'

export const LoginPage = () => {
  const { role, setRole } = useAppData()
  const navigate = useNavigate()

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <section className="panel w-full max-w-md p-6" aria-labelledby="mock-login-heading">
        <h1 id="mock-login-heading" className="text-xl font-bold text-slate-900">
          Demo access
        </h1>
        <p className="mt-2 text-sm text-slate-600">Choose a role to simulate front-end access controls.</p>

        <label className="mt-4 block text-sm font-medium text-slate-700" htmlFor="role-select">
          Role
        </label>
        <select
          id="role-select"
          className="input-base mt-1"
          value={role}
          onChange={(event) => setRole(event.target.value as (typeof ROLE_ORDER)[number])}
        >
          {ROLE_ORDER.map((roleOption) => (
            <option key={roleOption} value={roleOption}>
              {roleOption}
            </option>
          ))}
        </select>

        <button type="button" className="btn-primary mt-5 w-full" onClick={() => void navigate('/operations')}>
          Continue to dashboard
        </button>
      </section>
    </main>
  )
}
