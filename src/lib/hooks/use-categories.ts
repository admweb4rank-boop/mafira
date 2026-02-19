import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api/client';
import type { Category } from '@prisma/client';

interface CategoriesResponse {
  categories: Category[];
}

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data } = await api.get<CategoriesResponse>('/categories');
      return data.categories;
    },
  });
}
