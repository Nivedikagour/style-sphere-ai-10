import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import {
  createItem,
  createOutfit,
  deleteItem,
  deleteOutfit,
  fetchItems,
  fetchOutfits,
  fetchProfile,
  toggleFavorite,
} from "@/lib/wardrobe.api";
import type { OutfitRow, WardrobeItemRow } from "@/lib/database.types";

export function useProfile() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["profile", user?.id],
    enabled: !!user,
    queryFn: () => fetchProfile(user!.id),
  });
}

export function useItems() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["items", user?.id],
    enabled: !!user,
    queryFn: () => fetchItems(user!.id),
    initialData: [] as WardrobeItemRow[],
  });
}

export function useOutfits() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["outfits", user?.id],
    enabled: !!user,
    queryFn: () => fetchOutfits(user!.id),
    initialData: [] as OutfitRow[],
  });
}

export function useWardrobeMutations() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const invalidateItems = () => qc.invalidateQueries({ queryKey: ["items", user?.id] });
  const invalidateOutfits = () => qc.invalidateQueries({ queryKey: ["outfits", user?.id] });

  return {
    addItem: useMutation({
      mutationFn: (item: Partial<WardrobeItemRow>) => createItem(user!.id, item),
      onSuccess: invalidateItems,
    }),
    removeItem: useMutation({ mutationFn: deleteItem, onSuccess: invalidateItems }),
    setFavorite: useMutation({
      mutationFn: ({ id, favorite }: { id: string; favorite: boolean }) =>
        toggleFavorite(id, favorite),
      onSuccess: invalidateItems,
    }),
    saveOutfit: useMutation({
      mutationFn: (outfit: Partial<OutfitRow>) => createOutfit(user!.id, outfit),
      onSuccess: invalidateOutfits,
    }),
    removeOutfit: useMutation({ mutationFn: deleteOutfit, onSuccess: invalidateOutfits }),
  };
}
