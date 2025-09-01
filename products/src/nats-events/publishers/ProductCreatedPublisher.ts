import {
    Publisher,
    ProductCreatedEvent,
    Subjects,
} from "@alessandro69/common";


export class ProductCreatedPublisher extends Publisher<ProductCreatedEvent> {
    subject: Subjects.ProductCreated = Subjects.ProductCreated;
}
