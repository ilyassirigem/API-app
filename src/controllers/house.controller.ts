// controllers/house.controller.ts
import { Request, Response } from 'express';
import { House } from '../types/house';

let housesData: House[] = [
  {
    id: 1,
    name: 'Loft',
    address: 'Via coniglio 15, Bassano',
  },
  {
    id: 2,
    name: 'Villa',
    address: 'Via blabla',
  },
  {
    id: 3,
    name: 'Appartamento',
    address: 'Via gnocca',
  },
];

// CREATE
export const createHouse = (req: Request, res: Response) => {
  const newHouse: House = {
    id: housesData.length + 1,
    ...req.body,
  };

  housesData.push(newHouse);
  res.status(201).json(newHouse);
};

// GET ALL
export const getHouses = (_req: Request, res: Response) => {
  res.json(housesData);
};

// GET BY ID
export const getHouseById = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const house = housesData.find(w => w.id === id);

  if (!house) {
    return res.status(404).json({ message: 'Not found' });
  }

  res.json(house);
};

// DELETE
export const deleteHouse = (req: Request, res: Response) => {
  const id = Number(req.params.id);

  housesData = housesData.filter(w => w.id !== id);

  res.status(204).send();
};