export type Role = "admin" | "developer" | "viewer";
export type Permission = "read:metrics" | "write:config" | "admin:users";

const ROLE_PERMISSIONS: Record<Role, readonly Permission[]> = {
  admin: ["read:metrics", "write:config", "admin:users"],
  developer: ["read:metrics", "write:config"],
  viewer: ["read:metrics"],
};

export function hasPermission(role: Role, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role].includes(permission);
}
