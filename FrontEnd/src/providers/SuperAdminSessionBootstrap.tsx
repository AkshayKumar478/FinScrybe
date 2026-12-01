import { useEffect } from "react";
import type { ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { useAuthStore } from "../store/authStore";
import { adminApi } from "../services/adminApi";

interface SuperAdminSessionBootstrapProps {
  children: ReactNode;
}

export const SuperAdminSessionBootstrap = ({
  children,
}: SuperAdminSessionBootstrapProps) => {
  const checked = useAuthStore((state) => state.isSuperAdminSessionChecked);
  const queryClient = useQueryClient();

  useEffect(() => {
    if (checked) {
      return;
    }

    const restoreSession = async () => {
      try {
        const { user } = await adminApi.getCurrentSuperAdmin();
        queryClient.setQueryData(["super-admin-profile", user.id], { user });
        useAuthStore.getState().setSuperAdmin(user);
      } catch {
        if (!useAuthStore.getState().isSuperAdminSessionChecked) {
          useAuthStore.getState().logoutSuperAdmin();
        }
      } finally {
        useAuthStore.getState().setSuperAdminSessionChecked(true);
      }
    };

    void restoreSession();
  }, [checked, queryClient]);

  return <>{children}</>;
};
