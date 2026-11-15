import { isAdminRole } from "@/lib/auth/roles";

export const authProvider = {
    check : async() => {
        try {
            const res = await fetch("/api/auth/me");
            const body = await res.json();

            if (!res.ok || !body.success || !body.data) {
                return {
                    authenticated : false,
                    redirectTo : "/auth/login"
                }
            }

            // ONLY ADMIN PERMITTED
            if (!isAdminRole(body.data.role)) {
                return {
                    authenticated : false,
                    redirectTo : "/dashboard",
                    error : {
                        name : "Akses Ditolak",
                        message : "Hanya Admin yang Dapat Mengakses Halaman Ini!"
                    }
                }
            };

            return {
                authenticated : true,
            }
        } catch {
            return {
                authenticated : false,
                redirectTo : "/auth/login",
            }
        }
    },

    logout : async() => {
        await fetch("/api/auth/logout", {method : POST});
        return {
            success : true,
            redirectTo : "/auth/login"
        };
    },

    getPermission : async() => {
        const res = await fetch("/api/auth/me");
        const json = await res.json();
        return json?.data.role || null
    },

    getIdentity : async() => {
        const res = await fetch("/api/auth/me");
        const json = await res.json();
        return json?.data || null
    },

    onError : async (error) => {
        console.error("Refine Auth Error : ", error)
        return {error};
    },
};