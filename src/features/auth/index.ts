export { RegisterForm } from './components/RegisterForm'
export { useRegister } from './hooks/useRegister'
export { registerCustomer } from './api/register'
export { clearSession, loadSession, saveSession } from './model/session'
export type {
  Actor,
  AuthResult,
  AuthenticatedUser,
  RegisterCustomerInput,
  RoleName,
} from './model/types'
