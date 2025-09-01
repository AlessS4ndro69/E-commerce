import { Message } from "node-nats-streaming";
import {
    Listener,
    Subjects,
    OrderCreatedEvent,
} from "@alessandro69/common";
import { Product } from "../../models/Product";
import { ProductCreatedPublisher } from "../publishers/ProductCreatedPublisher";

export class OrderCreatedListener extends Listener<OrderCreatedEvent> {
    subject: Subjects.OrderCreated = Subjects.OrderCreated;
    queueGroupName = "products-service";

    async onMessage(data: OrderCreatedEvent["data"], msg: Message) {
        console.log("OrderCreatedListener received data: ", data);

        const product = await Product.findById(data.ticket.id);

        if (!product) {
            throw new Error("product not found");
        }

        // reserving/locking the ticket
        // product.orderId = data.id;
        // await product.save();

        // console.log("orderId attached to the ticket");

        // to let other services know that the ticket has been updated to avoid version conflicts
        const publisher = new ProductCreatedPublisher(this.client);

        await publisher.publish({
            productid: product.id,
            price: +product.price,
            title: product.title,            
            description: product.description,
            section: product.section,
            imgPath: product.imgPath
        });

        // acknowledge the message
        msg.ack();
    }
}
