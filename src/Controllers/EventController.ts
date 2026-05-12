import { Request, Response } from "express";
import { Event } from "../Types/Event";

let events: Event[] = [];

// menampilkan data event
export const getEvents = (req: Request, res: Response) => {
    res.json(events);
};

// menyimpan data envent
export const createEvent = (req: Request, res: Response) => {};

//mengambil data berdasarkan id
export const getEventById = (req: Request, res: Response) => {};

// mengubah data berdasarkan id
export const updateEvent = (req: Request, res: Response) => {};

// menghapus data berdasarkan id
export const deleteEvent = (req: Request, res: Response) => {};