'use server';

import type { TypeUserOut } from '@/__generated__/data-contracts';
import Api from '@/libs/Api';

export async function getUsersById(id: string): Promise<TypeUserOut> {
  const { data } = await Api.getUsersUserId(id);

  return {
    ...data,
    id: data.id ?? id,
    is_active: data.is_active ?? true,
  };
}
