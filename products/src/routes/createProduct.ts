import express, { Request, Response } from "express";
import { body } from "express-validator";
import {
    requireAuth,
    requestValidationMiddleware,
} from "@alessandro69/common";

const router = express.Router();

import { Product } from "../models/Product";
import { natsInitializer } from "../natsInitializer";
import { ProductCreatedPublisher } from "../nats-events/publishers/ProductCreatedPublisher";

router.post(
    "/api/products",
    requireAuth,
    [
        body("title").not().isEmpty().withMessage("Title is required"),
        body("description").not().isEmpty().withMessage("Description is required"),
        body("price")
            .isFloat({ gt: 0 })
            .withMessage("Price must be greater than 0"),
    ],
    requestValidationMiddleware,
    async (req: Request, res: Response) => {
        const newProduct = await Product.createProduct({
            productid: req.body.productid,
            title: req.body.title,
            price: req.body.price,
            description: req.body.description,
            section: req.body.section,
            imgPath: req.body.imgPath
        });

        const publisher = new ProductCreatedPublisher(natsInitializer.client);

        await publisher.publish({
            productid: newProduct.productid,
            title: newProduct.title,
            price: Number(newProduct.price),
            description: newProduct.description,        
            section: newProduct.section,
            imgPath: newProduct.imgPath
        });

        res.status(201).send(newProduct);
    }
);

export { router as createProductRouter };
