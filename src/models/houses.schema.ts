import { z } from 'zod';

/**
 * Schema creazione house
 */
export const createHousesSchema = z.object({
  name: z.string().min(1).max(100),
  address: z.string().min(1).max(100),
});

/**
 * Param ID
 */
export const HousesIdParamSchema = z.object({
  id: z.string().regex(/^\d+$/, 'ID must be a number'),
});

export type CreateHouseInput = z.infer<typeof createHousesSchema>;
export type HousesIdParam = z.infer<typeof HousesIdParamSchema>;