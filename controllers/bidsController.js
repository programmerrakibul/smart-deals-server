import { ObjectId } from "mongodb";
import { database } from "../db.js";

const bidsCollection = database.collection("bids");

export const getBidsById = async (req, res) => {
  const query = { productId: req.params.id };
  const result = await bidsCollection.find(query).toArray();

  res.send(result);
};

export const getUserBidProducts = async (req, res) => {
  const { token_email } = req;
  const { email } = req.query;

  console.log(token_email);

  if (token_email !== email) {
    res.status(403).send({ message: "Forbidden Access" });
    return;
  }

  const pipeline = [
    { $match: { buyer_email: email } },
    {
      $addFields: {
        productIdObj: {
          $convert: {
            input: "$productId",
            to: "objectId",
          },
        },
      },
    },
    {
      $lookup: {
        from: "products",
        localField: "productIdObj",
        foreignField: "_id",
        as: "productDetails",
      },
    },
    { $unwind: "$productDetails" },
  ];
  const result = await bidsCollection
    .aggregate(pipeline)
    .project({ status: 1, bid_price: 1, productDetails: 1 })
    .toArray();

  res.send(result);
};

export const createBid = async (req, res) => {
  const newBid = req.body;
  const result = await bidsCollection.insertOne(newBid);
  res.send(result);
};

export const updateAllBids = async (req, res) => {
  const { id } = req.params;
  const query = { productId: id };
  const updateBids = {
    $set: req.body,
  };

  const result = await bidsCollection.updateMany(query, updateBids);
  res.send(result);
};

export const updateBid = async (req, res) => {
  const { id } = req.params;
  const query = { _id: new ObjectId(id) };
  const updateBids = {
    $set: req.body,
  };

  const result = await bidsCollection.updateOne(query, updateBids);
  res.send(result);
};

export const deleteAllBids = async (req, res) => {
  const query = { productId: req.params.id };
  const result = await bidsCollection.deleteMany(query);
  res.send(result);

  console.log(query);
};

export const deleteBid = async (req, res) => {
  const { id } = req.params;
  const query = { _id: new ObjectId(id) };
  const result = await bidsCollection.deleteOne(query);
  res.send(result);
};
