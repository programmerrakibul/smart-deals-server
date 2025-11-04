import { ObjectId } from "mongodb";
import { database } from "../db.js";

const productCollection = database.collection("products");

export const getLatestProducts = async (req, res) => {
  const limitNum = Number(req.query.limit) || 6;
  const { fields, excludes } = req.query;

  let projectionField = {};

  if (fields) {
    const fieldsArray = fields.split(",");
    fieldsArray.forEach((field) => {
      projectionField[field.trim()] = 1;
    });
  }

  if (excludes) {
    const excludesArray = excludes.split(",");
    excludesArray.forEach((field) => {
      projectionField[field.trim()] = 0;
    });
  }

  if (Object.keys(projectionField).length === 0) {
    projectionField = null;
  }

  const result = await productCollection
    .find({})
    .limit(limitNum)
    .sort({ created_at: -1 })
    .project(projectionField)
    .toArray();

  res.send(result);
};

export const getAllProduct = async (req, res) => {
  let projectionField = {};
  const limitNum = Number(req.query.limit) || 0;
  const skipNum = Number(req.query.skip) || 0;
  const { fields, excludes } = req.query;

  if (fields) {
    const fieldsArray = fields.split(",");
    fieldsArray.forEach((field) => {
      projectionField[field.trim()] = 1;
    });
  }

  if (excludes) {
    const excludesArray = excludes.split(",");
    excludesArray.forEach((exclude) => {
      projectionField[exclude.trim()] = 0;
    });
  }

  if (Object.keys(projectionField).length === 0) {
    projectionField = null;
  }

  const cursor = productCollection
    .find({})
    .limit(limitNum)
    .skip(skipNum)
    .project(projectionField);

  const result = await cursor.toArray();

  res.send(result);
};

export const getProductByUserEmail = async (req, res) => {
  const { email, fields, excludes } = req.query;
  const limitNum = Number(req.query.limit) || 0;
  const skipNum = Number(req.query.skip) || 0;
  const { token_email } = req;
  const query = {};
  let projectionField = {};

  if (email !== token_email) {
    return res.status(403).send({ message: "Forbidden Access" });
  }

  if (email) {
    query.seller_email = email;
  }

  if (fields) {
    const fieldsArray = fields.split(",");
    fieldsArray.forEach((field) => {
      projectionField[field.trim()] = 1;
    });
  }

  if (excludes) {
    const excludesArray = excludes.split(",");
    excludesArray.forEach((exclude) => {
      projectionField[exclude.trim()] = 0;
    });
  }

  if (Object.keys(projectionField).length === 0) {
    projectionField = null;
  }

  const cursor = productCollection
    .find(query)
    .limit(limitNum)
    .skip(skipNum)
    .project(projectionField);

  const result = await cursor.toArray();

  res.send(result);
};

export const getProductById = async (req, res) => {
  const { id } = req.params;
  const query = { _id: new ObjectId(id) };
  const result = await productCollection.findOne(query);
  res.send(result);
};

export const createProduct = async (req, res) => {
  const newProduct = req.body;
  const result = await productCollection.insertOne(newProduct);
  res.send(result);
};

export const updateProductById = async (req, res) => {
  const { id } = req.params;
  const query = { _id: new ObjectId(id) };
  const updatedProduct = {
    $set: req.body,
  };
  const result = await productCollection.updateOne(query, updatedProduct);
  res.send(result);
};

export const deleteProductById = async (req, res) => {
  const { id } = req.params;
  const query = { _id: new ObjectId(id) };
  const result = await productCollection.deleteOne(query);
  res.send(result);
};
