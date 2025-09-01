import { Schema, model, Document, Model } from "mongoose";
import { updateIfCurrentPlugin } from "mongoose-update-if-current";

interface ProductAttrs {
    productid: string;
    title: string;
    description: string;
    price: number;
    section: string;
    imgPath: string;
}

interface ProductModel extends Model<ProductDoc> {
    createProduct(attrs: ProductAttrs): Promise<ProductDoc>;
}

interface ProductDoc extends Document {
    productid: string;
    title: string;
    description: string;
    price: number;
    section: string;
    imgPath: string;
    version: number;
}

const productSchema = new Schema(
    {
        productid: {
            type: String,
            required: true,
        },
        title: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        }, 
        orderId: {
            type: String,
            required: false,
            default: null,
        },
        price: {
            type: Number,
            required: true, 
            default: 0
        },
        section: {  
            type: String,
            required: false
        },
        imgPath: {  
            type: String,
            required: false
        }
        

    },
    {
        toJSON: {
            transform(doc, ret) {
                ret.id = ret._id;
                delete ret._id;
                delete ret.__v;
            },
        },
    }
);

productSchema.set("versionKey", "version");
productSchema.plugin(updateIfCurrentPlugin);

productSchema.statics.createProduct = async function (attrs: ProductAttrs) {
    const product = new Product(attrs);
    return product.save();
};

const Product = model<ProductDoc, ProductModel>("Product", productSchema);

export { Product };