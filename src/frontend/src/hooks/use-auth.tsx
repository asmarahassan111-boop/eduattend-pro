import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { useCallback, useEffect, useState } from "react";
import { createActor } from "../backend";
import { UserRole } from "../backend";
import { DEMO_MODE, DEMO_SESSION_KEY } from "../demo-config";
import type { DemoAccount } from "../types";

function getDemoSession(): DemoAccount | null {
  try {
    const raw = sessionStorage.getItem(DEMO_SESSION_KEY);
    return raw ? (JSON.parse(raw) as DemoAccount) : null;
  } catch {
    return null;
  }
}

export function useAuth() {
  const {
    identity,
    login,
    clear,
    isAuthenticated: iiAuthenticated,
    isInitializing: iiInitializing,
    isLoggingIn,
  } = useInternetIdentity();

  const { actor } = useActor(createActor);

  // Demo session state — read from sessionStorage on mount, track changes
  const [demoSession, setDemoSession] = useState<DemoAccount | null>(() =>
    DEMO_MODE ? getDemoSession() : null,
  );

  // Sync demo session if sessionStorage was updated externally
  useEffect(() => {
    if (!DEMO_MODE) return;
    const session = getDemoSession();
    setDemoSession(session);
  }, []);

  const demoLogin = useCallback((account: DemoAccount) => {
    sessionStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(account));
    setDemoSession(account);
  }, []);

  const demoLogout = useCallback(() => {
    sessionStorage.removeItem(DEMO_SESSION_KEY);
    setDemoSession(null);
  }, []);

  const isDemoActive = DEMO_MODE && demoSession !== null;

  // Effective auth state
  const isAuthenticated = isDemoActive || iiAuthenticated;
  const isInitializing = isDemoActive ? false : iiInitializing;

  const { data: isAdmin = false, isLoading: isAdminLoading } = useQuery({
    queryKey: ["isAdmin", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && iiAuthenticated && !isDemoActive,
    staleTime: 1000 * 60 * 5,
  });

  const { data: userRole, isLoading: isRoleLoading } = useQuery({
    queryKey: ["userRole", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor) return UserRole.guest;
      return actor.getCallerUserRole();
    },
    enabled: !!actor && iiAuthenticated && !isDemoActive,
    staleTime: 1000 * 60 * 5,
  });

  const principal = identity?.getPrincipal();
  const principalText = principal?.toString() ?? "";

  // Effective admin state: demo admin takes priority
  const effectiveIsAdmin = isDemoActive
    ? demoSession?.role === "admin"
    : isAdmin;

  // Effective admin loading: never loading in demo mode
  const effectiveIsAdminLoading = isDemoActive ? false : isAdminLoading;

  const logout = isDemoActive
    ? () => {
        demoLogout();
        clear();
      }
    : clear;

  return {
    identity,
    principal,
    principalText,
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    isAdmin: effectiveIsAdmin,
    isAdminLoading: effectiveIsAdminLoading,
    userRole: userRole ?? UserRole.guest,
    isRoleLoading: isDemoActive ? false : isRoleLoading,
    login,
    logout,
    // Demo-specific
    demoSession,
    isDemoActive,
    demoLogin,
    demoLogout,
  };
}
