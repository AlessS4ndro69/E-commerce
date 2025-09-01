import { Subjects } from "./subjects";

export interface ProductCreatedEvent {
    subject: Subjects.ProductCreated;
    data: {
        productid: string;
        title: string;
        description: string;
        price: number;
        section: string;
        imgPath: string;
    };
}
