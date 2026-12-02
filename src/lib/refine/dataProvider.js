import { createClient } from "@/lib/supabase/client";

export const dataProvider = {
  // 1. Ambil daftar data (dengan pagination)
  getList: async ({ resource, pagination, sorters, filters, meta }) => {
    const supabase = createClient();
    const { currentPage = 1, pageSize = 10 } = pagination ?? {};

    // Hitung range offset untuk PostgreSQL
    const from = (currentPage - 1) * pageSize;
    const to = from + pageSize - 1;

    let query = supabase
      .from(resource)
      .select(meta?.select ?? "*", { count: "exact" });

    if (filters && filters.length > 0) {
      filters.forEach((filter) => {
        if ("field" in filter && filter.value !== undefined && filter.value !== "") {
          if (filter.operator === "contains") {
            query = query.ilike(filter.field, `%${filter.value}%`);
          } else if (filter.operator === "eq") {
            query = query.eq(filter.field, filter.value);
          } else if (filter.operator === "gte") {
            query = query.gte(filter.field, filter.value);
          } else if (filter.operator === "lte") {
            query = query.lte(filter.field, filter.value);
          }
        }
      });
    }

    // Terapkan sorting jika ada
    if (sorters && sorters.length > 0) {
      sorters.forEach((sorter) => {
        query = query.order(sorter.field, {
          ascending: sorter.order === "asc",
        });
      });
    }

    // Terapkan pagination (kecuali mode === "off", misal untuk export Excel)
    const { data, count, error } =
      pagination?.mode === "off"
        ? await query
        : await query.range(from, to);

    if (error) throw error;

    return {
      data: data || [],
      total: count || 0,
    };
  },

  // 2. Ambil 1 baris data
  getOne: async ({ resource, id }) => {
    const supabase = createClient();
    const { data, error } = await supabase
      .from(resource)
      .select("*")
      .eq(resource === "anggota" ? "id_internal" : resource === "agenda" ? "id_agenda" : "id_absensi", id)
      .maybeSingle();

    if (error) throw error;
    if (!data) {
      throw new Error(`Record not found: ${resource} with id ${id}`);
    }
    return { data };
  },

  // 3. Tambah data baru
  create: async ({ resource, variables }) => {
    const supabase = createClient();
    const { data, error } = await supabase.from(resource).insert(variables).select().single();
    if (error) throw error;
    return { data };
  },

  // 4. Update data
  update: async ({ resource, id, variables }) => {
    const supabase = createClient();
    const idField = resource === "anggota" ? "id_internal" : resource === "agenda" ? "id_agenda" : "id_absensi";
    
    console.log("UPDATE DEBUG :", {
      resource,
      id,
      idField,
      variables
    });
    
    const { data, error } = await supabase
      .from(resource)
      .update(variables)
      .eq(idField, id)
      .select()
      .maybeSingle();

      // DEBUGGING LINE
      console.log("UPDATE RESULT :", {data, error});
    if (error) throw error;
    if (!data) {
      throw new Error(`Record not found for update: ${resource} with id ${id}`);
    }
    return { data };
  },

  // 5. Hapus data
  deleteOne: async ({ resource, id }) => {
    const supabase = createClient();
    const idField = resource === "anggota" ? "id_internal" : resource === "agenda" ? "id_agenda" : "id_absensi";
    const { data, error } = await supabase.from(resource).delete().eq(idField, id).select().maybeSingle();
    if (error) throw error;
    if (!data) {
      throw new Error(`Record not found for delete: ${resource} with id ${id}`);
    }
    return { data };
  },

  getApiUrl: () => process.env.NEXT_PUBLIC_SUPABASE_URL || "",
};