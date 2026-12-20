import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { DemoState, Finding, Role } from './types';
import { emptyState, initialDemoState } from './demoData';

const STORAGE_KEY = 'noclue-demo-state-v1';
const SESSION_KEY = 'noclue-session';

// Demo policy: 15 minutes of inactivity ends the session.
export const SESSION_TIMEOUT_MS = 15 * 60 * 1000;
export const SESSION_WARNING_MS = 60 * 1000;

export const FEE_MODEL = {
  auditFee: 999,
  sharePct: 0.15,
  description: 'Audit fee Rs 999 per cycle + 15% of confirmed recovery',
};

interface Session {
  role: Role;
  name: string;
  loginAt: number;
}

interface AppContext {
  session: Session | null;
  state: DemoState;
  login: (role: Role) => void;
  logout: (reason?: string) => void;
  touchSession: () => void;
  giveConsent: () => void;
  loadDemoData: () => void;
  resetAll: () => void;
  updateFinding: (id: string, patch: Partial<Finding>) => void;
  addNote: (id: string, author: string, text: string, askedClient?: boolean) => void;
}

const Ctx = createContext<AppContext | null>(null);

function loadFromStorage(): DemoState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as DemoState;
  } catch {
    // fall through to empty
  }
  return emptyState();
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(() => {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? (JSON.parse(raw) as Session) : null;
    } catch {
      return null;
    }
  });
  const [state, setState] = useState<DemoState>(loadFromStorage);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // storage full or blocked; demo still works in-memory
    }
  }, [state]);

  const login = useCallback((role: Role) => {
    setSession({
      role,
      name: role === 'owner' ? 'Priya (Owner, Cuppa Culture)' : 'Arvind (CA Reviewer)',
      loginAt: Date.now(),
    });
  }, []);

  const logout = useCallback((reason?: string) => {
    setSession(null);
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
    if (reason) {
      setState((s) => ({
        ...s,
        auditLog: [
          { at: new Date().toISOString(), actor: 'System', action: reason },
          ...s.auditLog,
        ].slice(0, 50),
      }));
    }
  }, []);

  // Session timeout: ends the demo session after inactivity.
  const touchSession = useCallback(() => setSession((s) => (s ? { ...s, loginAt: Date.now() } : s)), []);

  useEffect(() => {
    if (!session) return;
    const tick = window.setInterval(() => {
      if (Date.now() - session.loginAt > SESSION_TIMEOUT_MS) {
        logout('Session ended automatically after 15 minutes of inactivity');
      }
    }, 5000);
    return () => window.clearInterval(tick);
  }, [session, logout]);

  const giveConsent = useCallback(() => {
    setState((s) => ({ ...s, consented: true }));
  }, []);

  const loadDemoData = useCallback(() => {
    setState((s) => ({ ...initialDemoState(), consented: s.consented }));
  }, []);

  const resetAll = useCallback(() => {
    setState(emptyState());
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
    setSession(null);
  }, []);

  const updateFinding = useCallback((id: string, patch: Partial<Finding>) => {
    setState((s) => ({
      ...s,
      findings: s.findings.map((f) => (f.id === id ? { ...f, ...patch } : f)),
    }));
  }, []);

  const addNote = useCallback(
    (id: string, author: string, text: string, askedClient?: boolean) => {
      setState((s) => ({
        ...s,
        findings: s.findings.map((f) =>
          f.id === id
            ? { ...f, reviewerNotes: [...f.reviewerNotes, { author, text, askedClient }] }
            : f
        ),
      }));
    },
    []
  );

  useEffect(() => {
    if (session) {
      try {
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      } catch {
        // ignore
      }
    }
  }, [session]);

  return (
    <Ctx.Provider
      value={{
        session,
        state,
        login,
        logout,
        touchSession,
        giveConsent,
        loadDemoData,
        resetAll,
        updateFinding,
        addNote,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useApp(): AppContext {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

export function computeFees(confirmed: number) {
  const share = Math.round(confirmed * FEE_MODEL.sharePct);
  return { auditFee: FEE_MODEL.auditFee, share, total: FEE_MODEL.auditFee + share };
}
