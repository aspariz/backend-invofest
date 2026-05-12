import {Category} from '../Types/Category';
import {Request, Response} from 'express';  

let categories: Category[] = [];

// menampilkan data category
export const getCategories = (req: Request, res: Response) => {
    res.json(categories);
};  
// menyimpan data category
export const createCategory = (req: Request, res: Response) => {};
//mengambil data berdasarkan id
export const getCategoryById = (req: Request, res: Response) => {};
// mengubah data berdasarkan id
export const updateCategory = (req: Request, res: Response) => {};
// menghapus data berdasarkan id
export const deleteCategory = (req: Request, res: Response) => {};
