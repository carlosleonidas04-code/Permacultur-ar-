'use client';

/**
 * Contexto de autenticación del lado cliente.
 * v1: token de acceso en localStorage y usuario en memoria. El refresh
 * rotativo existe en la API; el manejo automático de expiración queda para
 * la iteración de seguridad (documentado en backlog #12).
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react';
import { guardarToken, ingresar, registrar, tokenGuardado, type SesionAuth, type UsuarioPublico } from './api';

interface AuthValor {
  usuario: UsuarioPublico | null;
  listo: boolean;
  entrar: (sesion: SesionAuth) => void;
  iniciarSesion: (email: string, password: string) => Promise<void>;
  crearCuenta: (dto: { email: string; password: string; name: string; acceptedTerms: boolean }) => Promise<void>;
  cerrarSesion: () => void;
}

const AuthContext = createContext<AuthValor | null>(null);

const USUARIO_KEY = 'pa_auth_user';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [usuario, setUsuario] = useState<UsuarioPublico | null>(null);
  const [listo, setListo] = useState(false);

  useEffect(() => {
    const token = tokenGuardado();
    const guardado = typeof window !== 'undefined' ? window.localStorage.getItem(USUARIO_KEY) : null;
    if (token && guardado) {
      try {
        setUsuario(JSON.parse(guardado) as UsuarioPublico);
      } catch {
        guardarToken(null);
        window.localStorage.removeItem(USUARIO_KEY);
      }
    }
    setListo(true);
  }, []);

  const entrar = useCallback((sesion: SesionAuth) => {
    guardarToken(sesion.accessToken);
    window.localStorage.setItem(USUARIO_KEY, JSON.stringify(sesion.user));
    setUsuario(sesion.user);
  }, []);

  const iniciarSesion = useCallback(
    async (email: string, password: string) => {
      entrar(await ingresar({ email, password }));
    },
    [entrar]
  );

  const crearCuenta = useCallback(
    async (dto: { email: string; password: string; name: string; acceptedTerms: boolean }) => {
      entrar(await registrar(dto));
    },
    [entrar]
  );

  const cerrarSesion = useCallback(() => {
    guardarToken(null);
    window.localStorage.removeItem(USUARIO_KEY);
    setUsuario(null);
  }, []);

  const valor = useMemo(
    () => ({ usuario, listo, entrar, iniciarSesion, crearCuenta, cerrarSesion }),
    [usuario, listo, entrar, iniciarSesion, crearCuenta, cerrarSesion]
  );

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValor {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return ctx;
}
