// routes/weather.routes.ts
import { Router } from 'express';
import {
  createWeather,
  getWeather,
  getWeatherById,
  deleteWeather,
} from '../controllers/weather.controller';

import { validate } from '../utils/validate';
import {
  createWeatherSchema,
  weatherIdParamSchema,
} from '../models/weather.schema';

const router = Router();

router.post('/weather', validate(createWeatherSchema, 'body'), createWeather);
router.get('/weather', getWeather);

router.get(
  '/weather/:id',
  validate(weatherIdParamSchema, 'params'),
  getWeatherById,
);

router.delete(
  '/weather/:id',
  validate(weatherIdParamSchema, 'params'),
  deleteWeather,
);

export default router;