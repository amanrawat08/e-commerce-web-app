import type { Request, Response, NextFunction } from "express";
import * as CategoryService from "../services/category.service.js";
import categoriesModel from "../models/categories.model.js";

export const createCategories = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await CategoryService.createCategoryService(req.body);
    res.status(201).json({
      success: true,
      data: result,
    });
  } catch (error) {
    let message = "Invalid error";
    if (error instanceof Error) {
      message = error.message;
    }
    res.status(400).json({
      success: false,
      data: message,
    });
  }
};

export const getCategories = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const category = await categoriesModel.find();

    return res.status(200).json({
      status: true,
      message: "Successfully fetched",
      category,
    });
  } catch (error) {
    let message = "Invalid error";
    if (error instanceof Error) {
      message = error.message;
    }
    res.status(400).json({
      success: false,
      data: message,
    });
  }
};

export const getCategoriesById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    // console.log(typeof id);
    let category = {};
    if (typeof id === "string") {
      category = await CategoryService.getCategoryByIdService(id);
    }

    return res.status(200).json({
      stauts: true,
      category,
      message: "Successfully Fetched",
    });
  } catch (error) {
    let message = "Invalid Message";
    if (error instanceof Error) {
      message = error.message;
    }

    return res.status(400).json({
      stauts: false,
      message: message,
    });
  }
};

export const deleteCategories = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new Error("Id is invalid/Not found");
    }

    const deletedCategory = await categoriesModel.deleteOne({ _id: id });
    if (!deletedCategory) {
      throw new Error("Category not Found");
    }
    return res.status(200).json({
      status: true,
      message: "Successfully Deleted",
    });
  } catch (error) {
    let message = "Invalid error";
    if (error instanceof Error) {
      message = error.message;
    }
    return res.status(400).json({
      status: false,
      message,
    });
  }
};

export const updateCategories = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    let result;
    if (typeof id === "string") {
      result = await CategoryService.updateCategoryService({ id, name });
    }

    return res.status(200).json({
      status: true,
      message: "Successfully Updated", 
    });
  } catch (error) {
    let message = "Invalid error";
    if (error instanceof Error) {
      message = error.message;
    }
    return res.status(400).json({
      status: false,
      message,
    });
  }
};
