import { describe, expect, it } from "vitest";
import { getRouteRedirect, isAdminRole } from "./roles";

const user = { id: "usr-1" };

describe("isAdminRole", () => {
  it("menerima role admin apa pun casingnya", () => {
    expect(isAdminRole("admin")).toBe(true);
    expect(isAdminRole("Admin")).toBe(true);
    expect(isAdminRole("ADMIN")).toBe(true);
  });

  it("menolak role anggota / kosong", () => {
    expect(isAdminRole("anggota")).toBe(false);
    expect(isAdminRole("Anggota")).toBe(false);
    expect(isAdminRole(undefined)).toBe(false);
  });
});

describe("getRouteRedirect", () => {
  it("user biasa yang mengetik /admin dialihkan ke /dashboard", () => {
    expect(getRouteRedirect("/admin", user, "anggota")).toBe("/dashboard");
    expect(getRouteRedirect("/admin/absensi", user, "anggota")).toBe("/dashboard");
  });

  it("admin boleh masuk /admin", () => {
    expect(getRouteRedirect("/admin", user, "admin")).toBeNull();
  });

  it("tamu diarahkan ke login", () => {
    expect(getRouteRedirect("/admin", null, null)).toBe(
      "/auth/login?redirectedFrom=%2Fadmin"
    );
    expect(getRouteRedirect("/dashboard", null, null)).toBe(
      "/auth/login?redirectedFrom=%2Fdashboard"
    );
    expect(getRouteRedirect("/announcement", null, null)).toBe(
      "/auth/login?redirectedFrom=%2Fannouncement"
    );
  });

  it("user login tidak bisa kembali ke halaman login", () => {
    expect(getRouteRedirect("/auth/login", user, "anggota")).toBe("/dashboard");
  });
});
