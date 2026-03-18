import { ROLE_ORDER } from '../../services/permissions'
import type { DemoRole } from '../../types/domain'

interface RoleSwitcherProps {
  role: DemoRole
  onChangeRole: (role: DemoRole) => void
}

export const RoleSwitcher = ({ role, onChangeRole }: RoleSwitcherProps) => (
  <label className="flex flex-col gap-1 text-xs font-semibold text-slate-600" htmlFor="role-switcher">
    Demo role
    <select
      id="role-switcher"
      className="input-base min-w-44"
      value={role}
      onChange={(event) => onChangeRole(event.target.value as DemoRole)}
      aria-label="Select demo role"
    >
      {ROLE_ORDER.map((roleOption) => (
        <option key={roleOption} value={roleOption}>
          {roleOption}
        </option>
      ))}
    </select>
  </label>
)
