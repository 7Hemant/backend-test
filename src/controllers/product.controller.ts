import { Request, Response } from "express";
import { products } from "../data/products";
import { Product } from "../types/product";

export const getAll = (req: Request, res: Response) => {
  const { category } = req.query;
  if (category) {
    const filtered = products.filter((p) => p.category.toLowerCase() === String(category).toLowerCase());
    return res.json(filtered);
  }
  res.json(products);
};

export const getById = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const found = products.find((p) => p.id === id);
  if (!found) return res.status(404).json({ message: "Product not found" });
  res.json(found);
};

export const add = (req: Request, res: Response) => {
  const { name, category, price } = req.body;
  if (!name || !category || typeof price !== "number") return res.status(400).json({ message: "Invalid input" });

  const newProduct: Product = {
    id: products.length ? Math.max(...products.map((p) => p.id)) + 1 : 1,
    name,
    category,
    price,
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
};
