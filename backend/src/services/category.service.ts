import categoriesModel from "../models/categories.model.js";
import { generateSlug } from "../utils/generateSlug.js";

export const createCategoryService = async (data: { name: string }) => {
  const slug = generateSlug(data.name);
  const existCateogry = await categoriesModel.findOne({ slug });
  if (existCateogry) {
    throw new Error("Category Already Exists!!!");
  }
  return await categoriesModel.create({
    name: data.name,
    slug,
  });
};

export const getCategoryByIdService = async (id: string) => {
  if (!id) {
    throw new Error("Enter Valid ID");
  }

  const category = await categoriesModel.findOne({ _id: id });

  if (!category) {
    throw new Error("Enter Valid Category");
  }

  return category;

};

export const updateCategoryService = async(data:{id:string, name:string})=>{

  if(!data.id || !data.name){
        throw new Error("Enter All Categoery Credentials");
  }
  const existCategory = await categoriesModel.findOne({_id: data.id});

  if(!existCategory){
    throw new Error("Category is invalid/Not found");
  }

  let slug = generateSlug(data.name);
  const newCategory = await categoriesModel.updateOne({_id:data.id}, {name:data.name, slug:slug});
  console.log(newCategory);
  return newCategory;
}
