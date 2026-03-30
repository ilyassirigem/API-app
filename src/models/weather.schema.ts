import { z } from 'zod';

/**
 * Schema creazione meteo
 */
export const createWeatherSchema = z.object({
  city: z.string().min(1).max(100),
  temperature: z.number(),
  condition: z.string().min(1).max(50),
  humidity: z.number().min(0).max(100),
});

/**
 * Schema update meteo
 */
export const updateWeatherSchema = z.object({
  city: z.string().min(1).max(100).optional(),
  temperature: z.number().optional(),
  condition: z.string().min(1).max(50).optional(),
  humidity: z.number().min(0).max(100).optional(),
});

/**
 * Param ID
 */
export const weatherIdParamSchema = z.object({
  id: z.string().regex(/^\d+$/, 'ID must be a number'),
});

export type CreateWeatherInput = z.infer<typeof createWeatherSchema>;
export type UpdateWeatherInput = z.infer<typeof updateWeatherSchema>;
export type WeatherIdParam = z.infer<typeof weatherIdParamSchema>;