import React, { createContext, useContext, useState } from 'react';

interface Usuario {
  id: string;
  nome: string;
  email: string;
  senha: string;
}

interface AuthContextType {
  cadastrar: (nome: string, email: string, senha: string) => { ok: boolean; erro?: string };
  entrar: (email: string, senha: string) => { ok: boolean; erro?: string };
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);

  const cadastrar = (nome: string, email: string, senha: string) => {
    const emailNorm = email.trim().toLowerCase();
    if (usuarios.some(u => u.email === emailNorm)) {
      return { ok: false, erro: 'E-mail já cadastrado.' };
    }
    setUsuarios(prev => [
      ...prev,
      { id: `u${Date.now()}`, nome: nome.trim(), email: emailNorm, senha },
    ]);
    return { ok: true };
  };

  const entrar = (email: string, senha: string) => {
    const emailNorm = email.trim().toLowerCase();
    const encontrado = usuarios.find(u => u.email === emailNorm && u.senha === senha);
    if (!encontrado) {
      return { ok: false, erro: 'E-mail ou senha incorretos.' };
    }
    return { ok: true };
  };

  return (
    <AuthContext.Provider value={{ cadastrar, entrar }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth precisa estar dentro de AuthProvider');
  return ctx;
}
