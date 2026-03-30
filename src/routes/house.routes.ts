// routes/house.routes.ts
import { Router } from 'express';
import {
  createHouse,
  getHouses,
  getHouseById,
  deleteHouse,
} from '../controllers/house.controller';

import { validate } from '../utils/validate';
import {
  createHousesSchema,
  HousesIdParamSchema,
} from '../models/houses.schema';

const router = Router();

router.post('/houses', validate(createHousesSchema, 'body'), createHouse);
router.get('/houses', getHouses);

router.get(
  '/houses/:id',
  validate(HousesIdParamSchema, 'params'),
  getHouseById,
);

router.delete(
  '/houses/:id',
  validate(HousesIdParamSchema, 'params'),
  deleteHouse,
);

export default router;