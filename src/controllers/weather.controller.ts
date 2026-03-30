// controllers/weather.controller.ts
import { Request, Response } from 'express';
import { Weather } from '../types/weather';

let weatherData: Weather[] = [
  {
    id: 1,
    city: 'Milano',
    temperature: 18,
    condition: 'Cloudy',
    humidity: 65,
  },
  {
    id: 2,
    city: 'Roma',
    temperature: 22,
    condition: 'Sunny',
    humidity: 50,
  },
  {
    id: 3,
    city: 'Torino',
    temperature: 16,
    condition: 'Rainy',
    humidity: 80,
  },
];

// CREATE
export const createWeather = (req: Request, res: Response) => {
  const newWeather: Weather = {
    id: weatherData.length + 1,
    ...req.body,
  };

  weatherData.push(newWeather);
  res.status(201).json(newWeather);
};

// GET ALL
export const getWeather = (_req: Request, res: Response) => {
  res.json(weatherData);
};

// GET BY ID
export const getWeatherById = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const weather = weatherData.find(w => w.id === id);

  if (!weather) {
    return res.status(404).json({ message: 'Not found' });
  }

  res.json(weather);
};

// UPDATE
export const updateWeather = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const index = weatherData.findIndex(w => w.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Not found' });
  }

  weatherData[index] = {
    ...weatherData[index],
    ...req.body,
  };

  res.json(weatherData[index]);
};

// DELETE
export const deleteWeather = (req: Request, res: Response) => {
  const id = Number(req.params.id);

  weatherData = weatherData.filter(w => w.id !== id);

  res.status(204).send();
};