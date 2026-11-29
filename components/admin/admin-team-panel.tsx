"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import {
  KeyRound,
  Plus,
  RefreshCw,
  Shield,
  Trash2,
  UserCheck,
  UserX,
} from "lucide-react";

export interface AdminUserSummary {
  id: string;
  username: string;
  role: "admin" | "super_admin";
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CurrentAdminInfo {
  username: string;
  role: "admin" | "super_admin";
  source: "db" | "env";
}

interface AdminTeamPanelProps {
  currentUser: CurrentAdminInfo;
  onUnauthorized: () => void;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
  }).format(new Date(value));
}

export function AdminTeamPanel({ currentUser, onUnauthorized }: AdminTeamPanelProps) {
  const isSuperAdmin = currentUser.role === "super_admin";

  const [users, setUsers] = useState<AdminUserSummary[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [usersError, setUsersError] = useState("");
  const [usersNotice, setUsersNotice] = useState("");

  // Own password form
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  // Create new admin form
  const [newUsername, setNewUsername] = useState("");
  const [newUserPassword, setNewUserPassword] = useState("");
  const [newUserRole, setNewUserRole] = useState<"admin" | "super_admin">("admin");
  const [creatingUser, setCreatingUser] = useState(false);

  // Per-row action states
  const [busyUserId, setBusyUserId] = useState<string | null>(null);
  const [resettingUserId, setResettingUserId] = useState<string | null>(null);
  const [resetPasswordValue, setResetPasswordValue] = useState("");
  const [confirmDeleteUserId, setConfirmDeleteUserId] = useState<string | null>(null);

  const fetchUsers = useCallback(async () => {
    const response = await fetch("/api/admin/users", { cache: "no-store" });
    if (response.status === 401) {
      onUnauthorized();
      return null;
    }
    const result = (await response.json()) as {
      users?: AdminUserSummary[];
      message?: string;
    };
    if (!response.ok) {
      throw new Error(result.message ?? "Unable to load admin accounts.");
    }
    return result.users ?? [];
  }, [onUnauthorized]);

  const loadUsers = useCallback(async () => {
    setUsersError("");
    try {
      const nextUsers = await fetchUsers();
      if (nextUsers) setUsers(nextUsers);
    } catch (err) {
      setUsersError(err instanceof Error ? err.message : "Unable to load admin accounts.");
    } finally {
      setLoadingUsers(false);
    }
  }, [fetchUsers]);

  useEffect(() => {
    let cancelled = false;
    fetchUsers()
      .then((nextUsers) => {
        if (cancelled || !nextUsers) return;
        setUsers(nextUsers);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setUsersError(err instanceof Error ? err.message : "Unable to load admin accounts.");
      })
      .finally(() => {
        if (!cancelled) setLoadingUsers(false);
      });

    return () => {
      cancelled = true;
    };
  }, [fetchUsers]);

  async function handleChangeOwnPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (savingPassword) return;

    setPasswordError("");
    setPasswordSuccess("");

    if (newPassword.length < 8) {
      setPasswordError("New password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("New password and confirmation do not match.");
      return;
    }

    setSavingPassword(true);
    try {
      const response = await fetch("/api/admin/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      if (response.status === 401) {
        const result = (await response.json()) as { message?: string };
        if (result.message === "Admin sign-in required.") {
          onUnauthorized();
          return;
        }
        throw new Error(result.message ?? "Current password is incorrect.");
      }
      const result = (await response.json()) as { message?: string };
      if (!response.ok) {
        throw new Error(result.message ?? "Unable to update password.");
      }

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setPasswordSuccess(result.message ?? "Password updated successfully.");
      void loadUsers();
    } catch (err) {
      setPasswordError(err instanceof Error ? err.message : "Unable to update password.");
    } finally {
      setSavingPassword(false);
    }
  }

  async function handleCreateUser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (creatingUser || !isSuperAdmin) return;

    setUsersError("");
    setUsersNotice("");
    setCreatingUser(true);

    try {
      const response = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: newUsername,
          password: newUserPassword,
          role: newUserRole,
        }),
      });
      if (response.status === 401) {
        onUnauthorized();
        return;
      }
      const result = (await response.json()) as {
        user?: AdminUserSummary;
        message?: string;
      };
      if (!response.ok || !result.user) {
        throw new Error(result.message ?? "Unable to create admin account.");
      }

      const createdUser = result.user;
      setUsers((current) => [...current, createdUser]);
      setNewUsername("");
      setNewUserPassword("");
      setNewUserRole("admin");
      setUsersNotice(`Created admin account "${createdUser.username}".`);
    } catch (err) {
      setUsersError(err instanceof Error ? err.message : "Unable to create admin account.");
    } finally {
      setCreatingUser(false);
    }
  }

  async function updateUser(
    userId: string,
    patch: { role?: "admin" | "super_admin"; is_active?: boolean; password?: string },
    successLabel: string,
  ) {
    if (busyUserId) return;
    setBusyUserId(userId);
    setUsersError("");
    setUsersNotice("");

    try {
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      if (response.status === 401) {
        onUnauthorized();
        return;
      }
      const result = (await response.json()) as {
        user?: AdminUserSummary;
        message?: string;
      };
      if (!response.ok || !result.user) {
        throw new Error(result.message ?? "Unable to update admin account.");
      }

      const updatedUser = result.user;
      setUsers((current) =>
        current.map((item) => (item.id === updatedUser.id ? updatedUser : item)),
      );
      setResettingUserId(null);
      setResetPasswordValue("");
      setUsersNotice(successLabel);
    } catch (err) {
      setUsersError(err instanceof Error ? err.message : "Unable to update admin account.");
    } finally {
      setBusyUserId(null);
    }
  }

  async function deleteUser(userId: string, username: string) {
    if (busyUserId) return;
    setBusyUserId(userId);
    setUsersError("");
    setUsersNotice("");

    try {
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: "DELETE",
      });
      if (response.status === 401) {
        onUnauthorized();
        return;
      }
      const result = (await response.json()) as { message?: string };
      if (!response.ok) {
        throw new Error(result.message ?? "Unable to remove admin account.");
      }

      setUsers((current) => current.filter((item) => item.id !== userId));
      setConfirmDeleteUserId(null);
      setUsersNotice(`Removed admin account "${username}".`);
    } catch (err) {
      setUsersError(err instanceof Error ? err.message : "Unable to remove admin account.");
    } finally {
      setBusyUserId(null);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(300px,0.9fr)_minmax(0,1.4fr)]">
      {/* Left: Change Own Password */}
      <section className="rounded-2xl border border-ink-subtle bg-white p-5 sm:p-7">
        <div className="flex items-center gap-3 border-b border-ink-subtle pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sand text-terracotta-accessible">
            <KeyRound aria-hidden="true" className="h-4 w-4" />
          </div>
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-terracotta-accessible">
              Account security
            </p>
            <h3 className="font-serif text-2xl">Change password</h3>
          </div>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-ink-muted">
          Signed in as <span className="font-mono font-semibold text-espresso-ink">@{currentUser.username}</span>{" "}
          ({currentUser.role === "super_admin" ? "Super admin" : "Admin"}).
        </p>

        <form onSubmit={handleChangeOwnPassword} className="mt-5 space-y-4">
          {passwordError && (
            <p
              role="alert"
              className="rounded-xl border border-terracotta-accessible/40 bg-sand px-3.5 py-2.5 text-xs text-terracotta-accessible"
            >
              {passwordError}
            </p>
          )}
          {passwordSuccess && (
            <p className="rounded-xl border border-ink-subtle bg-paper px-3.5 py-2.5 text-xs text-espresso-ink">
              {passwordSuccess}
            </p>
          )}

          <label className="block space-y-1.5">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
              Current password
            </span>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={currentPassword}
              onChange={(event) => setCurrentPassword(event.target.value)}
              className="w-full rounded-xl border border-ink-subtle bg-paper px-3.5 py-2.5 text-sm outline-none focus:border-terracotta-accessible"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
              New password (min 8 chars)
            </span>
            <input
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              className="w-full rounded-xl border border-ink-subtle bg-paper px-3.5 py-2.5 text-sm outline-none focus:border-terracotta-accessible"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
              Confirm new password
            </span>
            <input
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className="w-full rounded-xl border border-ink-subtle bg-paper px-3.5 py-2.5 text-sm outline-none focus:border-terracotta-accessible"
            />
          </label>

          <button
            type="submit"
            disabled={savingPassword}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta-accessible px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:brightness-95 disabled:opacity-60"
          >
            {savingPassword ? "Updating…" : "Update password"}
          </button>
        </form>
      </section>

      {/* Right: Team Admin Accounts */}
      <section className="rounded-2xl border border-ink-subtle bg-white p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-subtle pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sand text-terracotta-accessible">
              <Shield aria-hidden="true" className="h-4 w-4" />
            </div>
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-terracotta-accessible">
                Team access
              </p>
              <h3 className="font-serif text-2xl">Admin accounts</h3>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void loadUsers()}
            disabled={loadingUsers}
            className="inline-flex items-center gap-1.5 rounded-full border border-ink-subtle bg-paper px-3.5 py-2 text-xs transition hover:border-terracotta-accessible disabled:opacity-50"
          >
            <RefreshCw aria-hidden="true" className={`h-3.5 w-3.5 ${loadingUsers ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        {usersError && (
          <p
            role="alert"
            className="mt-4 rounded-xl border border-terracotta-accessible/40 bg-sand px-4 py-3 text-xs text-terracotta-accessible"
          >
            {usersError}
          </p>
        )}
        {usersNotice && (
          <p className="mt-4 rounded-xl border border-ink-subtle bg-paper px-4 py-3 text-xs text-espresso-ink">
            {usersNotice}
          </p>
        )}

        {/* Create new admin account (super_admin only) */}
        {isSuperAdmin && (
          <form
            onSubmit={handleCreateUser}
            className="mt-5 rounded-2xl border border-ink-subtle bg-paper p-4"
          >
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
              Add admin user
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <input
                type="text"
                required
                minLength={3}
                maxLength={80}
                value={newUsername}
                onChange={(event) => setNewUsername(event.target.value)}
                placeholder="Username"
                aria-label="New admin username"
                className="rounded-xl border border-ink-subtle bg-white px-3 py-2.5 text-sm outline-none focus:border-terracotta-accessible"
              />
              <input
                type="password"
                required
                minLength={8}
                value={newUserPassword}
                onChange={(event) => setNewUserPassword(event.target.value)}
                placeholder="Password (8+ chars)"
                aria-label="New admin password"
                className="rounded-xl border border-ink-subtle bg-white px-3 py-2.5 text-sm outline-none focus:border-terracotta-accessible"
              />
              <div className="flex gap-2">
                <select
                  value={newUserRole}
                  onChange={(event) =>
                    setNewUserRole(event.target.value as "admin" | "super_admin")
                  }
                  aria-label="New admin role"
                  className="min-w-0 flex-1 rounded-xl border border-ink-subtle bg-white px-3 py-2.5 text-sm outline-none focus:border-terracotta-accessible"
                >
                  <option value="admin">Admin</option>
                  <option value="super_admin">Super admin</option>
                </select>
                <button
                  type="submit"
                  disabled={creatingUser}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-terracotta-accessible px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:brightness-95 disabled:opacity-60"
                >
                  <Plus aria-hidden="true" className="h-3.5 w-3.5" />
                  Add
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Existing admin users list */}
        <div className="mt-5 divide-y divide-ink-subtle rounded-2xl border border-ink-subtle">
          {loadingUsers ? (
            <p className="p-5 text-sm text-ink-muted">Loading admin accounts…</p>
          ) : users.length === 0 ? (
            <p className="p-5 text-sm text-ink-muted">
              No database admin accounts found yet.
            </p>
          ) : (
            users.map((user) => {
              const isSelf = user.username === currentUser.username;
              const isBusy = busyUserId === user.id;
              const isResetting = resettingUserId === user.id;
              const isConfirmingDelete = confirmDeleteUserId === user.id;

              return (
                <div key={user.id} className="p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-semibold text-espresso-ink">
                          {user.username}
                        </span>
                        {isSelf && (
                          <span className="rounded-full bg-sand px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-terracotta-accessible">
                            You
                          </span>
                        )}
                        <span className="rounded-full border border-ink-subtle bg-paper px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-espresso-ink">
                          {user.role === "super_admin" ? "Super admin" : "Admin"}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide ${
                            user.is_active
                              ? "bg-terracotta-accessible/10 text-terracotta-accessible"
                              : "bg-espresso-ink/5 text-ink-muted"
                          }`}
                        >
                          {user.is_active ? "Active" : "Disabled"}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-ink-muted">
                        Added {formatDate(user.created_at)}
                      </p>
                    </div>

                    {isSuperAdmin && (
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          disabled={isBusy || isSelf}
                          onClick={() =>
                            void updateUser(
                              user.id,
                              {
                                role: user.role === "super_admin" ? "admin" : "super_admin",
                              },
                              `Updated role for "${user.username}".`,
                            )
                          }
                          title={isSelf ? "You cannot change your own role" : "Toggle role"}
                          className="rounded-full border border-ink-subtle px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-espresso-ink transition hover:border-terracotta-accessible disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          {user.role === "super_admin" ? "Make admin" : "Make super"}
                        </button>

                        <button
                          type="button"
                          disabled={isBusy || isSelf}
                          onClick={() =>
                            void updateUser(
                              user.id,
                              { is_active: !user.is_active },
                              `${user.is_active ? "Disabled" : "Activated"} "${user.username}".`,
                            )
                          }
                          title={
                            isSelf
                              ? "You cannot disable your own account"
                              : user.is_active
                                ? "Disable account"
                                : "Enable account"
                          }
                          className="inline-flex items-center gap-1 rounded-full border border-ink-subtle px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-espresso-ink transition hover:border-terracotta-accessible disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          {user.is_active ? (
                            <>
                              <UserX aria-hidden="true" className="h-3 w-3" />
                              Disable
                            </>
                          ) : (
                            <>
                              <UserCheck aria-hidden="true" className="h-3 w-3" />
                              Enable
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => {
                            setResettingUserId(isResetting ? null : user.id);
                            setResetPasswordValue("");
                          }}
                          className="rounded-full border border-ink-subtle px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-espresso-ink transition hover:border-terracotta-accessible"
                        >
                          Reset PW
                        </button>

                        {!isSelf &&
                          (isConfirmingDelete ? (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => void deleteUser(user.id, user.username)}
                                className="rounded-full bg-terracotta-accessible px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white transition hover:brightness-95"
                              >
                                Confirm
                              </button>
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => setConfirmDeleteUserId(null)}
                                className="rounded-full border border-ink-subtle px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => setConfirmDeleteUserId(user.id)}
                              aria-label={`Remove ${user.username}`}
                              className="inline-flex items-center gap-1 rounded-full border border-ink-subtle px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-terracotta-accessible transition hover:border-terracotta-accessible"
                            >
                              <Trash2 aria-hidden="true" className="h-3 w-3" />
                              Remove
                            </button>
                          ))}
                      </div>
                    )}
                  </div>

                  {isResetting && (
                    <form
                      onSubmit={(event) => {
                        event.preventDefault();
                        void updateUser(
                          user.id,
                          { password: resetPasswordValue },
                          `Password reset for "${user.username}".`,
                        );
                      }}
                      className="mt-3 flex flex-col gap-2 rounded-xl border border-ink-subtle bg-paper p-3 sm:flex-row"
                    >
                      <input
                        type="password"
                        required
                        minLength={8}
                        value={resetPasswordValue}
                        onChange={(event) => setResetPasswordValue(event.target.value)}
                        placeholder={`New password for ${user.username} (8+ chars)`}
                        className="min-w-0 flex-1 rounded-lg border border-ink-subtle bg-white px-3 py-2 text-sm outline-none focus:border-terracotta-accessible"
                      />
                      <button
                        type="submit"
                        disabled={isBusy}
                        className="rounded-lg bg-terracotta-accessible px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:brightness-95 disabled:opacity-60"
                      >
                        Save password
                      </button>
                    </form>
                  )}
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
