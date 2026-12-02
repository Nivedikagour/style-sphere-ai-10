import { supabase } from "./supabase";
import type { Json, OutfitRow, ProfileRow, WardrobeItemRow } from "./database.types";

export async function fetchProfile(userId: string) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle();
  if (error) throw error;
  return data as ProfileRow | null;
}

export async function saveProfile(userId: string, patch: Partial<ProfileRow>) {
  const { data, error } = await supabase
    .from("profiles")
    .upsert({ id: userId, ...patch, updated_at: new Date().toISOString() })
    .select()
    .single();
  if (error) throw error;
  return data as ProfileRow;
}

export async function fetchItems(userId: string) {
  const { data, error } = await supabase
    .from("wardrobe_items")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as WardrobeItemRow[];
}

export async function fetchItemsForOwner(ownerId: string) {
  const { data, error } = await supabase
    .from("wardrobe_items")
    .select("*")
    .eq("user_id", ownerId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as WardrobeItemRow[];
}

export async function createItem(userId: string, item: Partial<WardrobeItemRow>) {
  const { data, error } = await supabase
    .from("wardrobe_items")
    .insert({ ...item, user_id: userId, name: item.name ?? "New piece" })
    .select()
    .single();
  if (error) throw error;
  return data as WardrobeItemRow;
}

export async function deleteItem(id: string) {
  const { error } = await supabase.from("wardrobe_items").delete().eq("id", id);
  if (error) throw error;
}

export async function toggleFavorite(id: string, favorite: boolean) {
  const { error } = await supabase.from("wardrobe_items").update({ favorite }).eq("id", id);
  if (error) throw error;
}

export async function fetchOutfits(userId: string) {
  const { data, error } = await supabase
    .from("outfits")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as OutfitRow[];
}

export async function createOutfit(userId: string, outfit: Partial<OutfitRow>) {
  const { data, error } = await supabase
    .from("outfits")
    .insert({ user_id: userId, title: outfit.title ?? "Saved look", ...outfit })
    .select()
    .single();
  if (error) throw error;
  return data as OutfitRow;
}

export async function deleteOutfit(id: string) {
  const { error } = await supabase.from("outfits").delete().eq("id", id);
  if (error) throw error;
}

export async function uploadToWardrobe(userId: string, file: File, folder = "items") {
  const ext = file.name.split(".").pop() ?? "bin";
  const path = `${userId}/${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("wardrobe").upload(path, file, { upsert: false });
  if (error) throw error;
  return path;
}

export async function getWardrobeImageUrl(path: string | null) {
  if (!path) return null;
  const { data, error } = await supabase.storage.from("wardrobe").createSignedUrl(path, 60 * 60);
  if (error) throw error;
  return data.signedUrl;
}

export async function createClosetShare(ownerId: string, email: string, ownerLabel: string) {
  const { data, error } = await supabase
    .from("closet_shares")
    .insert({ owner_id: ownerId, invited_email: email.trim().toLowerCase(), owner_label: ownerLabel })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function fetchClosetShares(ownerId: string) {
  const { data, error } = await supabase
    .from("closet_shares")
    .select("id, owner_id, invited_email, created_at")
    .eq("owner_id", ownerId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function fetchSharedOwners() {
  const { data, error } = await supabase
    .from("closet_shares")
    .select("owner_id, owner_label, invited_email")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function fetchSharedClosets(email: string) {
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail) return [];
  const { data: shares, error: shareError } = await supabase
    .from("closet_shares")
    .select("owner_id, owner_label, invited_email")
    .eq("invited_email", normalizedEmail)
    .order("created_at", { ascending: false });
  if (shareError) throw shareError;
  const results = await Promise.all((shares ?? []).map(async (share) => ({
    ownerId: share.owner_id,
    label: share.owner_label,
    items: await fetchItemsForOwner(share.owner_id),
  })));
  return results;
}

export async function deleteClosetShare(id: string) {
  const { error } = await supabase.from("closet_shares").delete().eq("id", id);
  if (error) throw error;
}

export async function createOutfitBackup(userId: string, outfits: OutfitRow[]) {
  const snapshot = JSON.parse(JSON.stringify(outfits)) as Exclude<Json, null>;
  const { data, error } = await supabase
    .from("outfit_backups")
    .insert({ user_id: userId, outfit_count: outfits.length, snapshot })
    .select("id, outfit_count, created_at")
    .single();
  if (error) throw error;
  return data;
}

export async function restoreOutfitBackup(snapshot: Json, userId: string) {
  if (!Array.isArray(snapshot)) throw new Error("This backup could not be restored.");
  const savedIds = snapshot.flatMap((entry) => {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) return [];
    const id = (entry as Record<string, Json>).id;
    return typeof id === "string" ? [id] : [];
  });
  const { data: existing, error: existingError } = await supabase
    .from("outfits")
    .select("id")
    .eq("user_id", userId)
    .in("id", savedIds.length ? savedIds : ["00000000-0000-0000-0000-000000000000"]);
  if (existingError) throw existingError;
  const existingIds = new Set((existing ?? []).map((row) => row.id));
  const restored = snapshot.flatMap((entry) => {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) return [];
    const row = entry as Record<string, Json>;
    if (typeof row.title !== "string" || (typeof row.id === "string" && existingIds.has(row.id))) return [];
    return [{
      ...(typeof row.id === "string" ? { id: row.id } : {}),
      user_id: userId,
      title: row.title,
      worn_on: typeof row.worn_on === "string" ? row.worn_on : null,
      place: typeof row.place === "string" ? row.place : null,
      weather: typeof row.weather === "string" ? row.weather : null,
      mood: typeof row.mood === "string" ? row.mood : null,
      item_ids: Array.isArray(row.item_ids) ? row.item_ids.filter((id): id is string => typeof id === "string") : [],
      pieces: Array.isArray(row.pieces) ? row.pieces.filter((piece): piece is string => typeof piece === "string") : [],
      why: typeof row.why === "string" ? row.why : null,
    }];
  });
  if (!restored.length) return 0;
  const { error } = await supabase.from("outfits").insert(restored);
  if (error) throw error;
  return restored.length;
}

export async function fetchOutfitBackups() {
  const { data, error } = await supabase
    .from("outfit_backups")
    .select("id, outfit_count, created_at")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function fetchOutfitBackup(id: string) {
  const { data, error } = await supabase
    .from("outfit_backups")
    .select("snapshot")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data.snapshot as Json;
}
