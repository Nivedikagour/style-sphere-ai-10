import { supabase } from "./supabase";
import type { OutfitRow, ProfileRow, WardrobeItemRow } from "./database.types";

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

export async function createItem(userId: string, item: Partial<WardrobeItemRow>) {
  const { data, error } = await supabase
    .from("wardrobe_items")
    .insert({ user_id: userId, name: item.name ?? "New piece", ...item })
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

export function publicUrl(path: string | null) {
  if (!path) return null;
  return supabase.storage.from("wardrobe").getPublicUrl(path).data.publicUrl;
}
