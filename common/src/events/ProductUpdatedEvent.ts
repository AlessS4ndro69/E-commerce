import { Subjects } from "./subjects";

export interface ProductUpdatedEvent {
    subject: Subjects.ProductUpdated;
    data: {
        productid: string;
        title: string;
        description: string;
        price: number;
        section: string;
        imgPath: string;
    };
}
