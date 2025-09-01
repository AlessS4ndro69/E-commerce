import request from "supertest";
import { app } from "../../app";
import { Product } from "../../models/Product";
import { natsInitializer } from "../../natsInitializer";

test("Returns 401 if user is not signed in", async () => {
    const response = await request(app)
        .post("/api/products")
        .send({})
        .expect(401);
});

test("Returns status of other than 401 if user is signed in", async () => {
    const cookie = global.signIn();
    const response = await request(app)
        .post("/api/products")
        .set("Cookie", cookie)
        .send({});

    expect(response.status).not.toEqual(401);
});

test("Returns 400 if invalid body is provided", async () => {
    const cookie = global.signIn();
    const response = await request(app)
        .post("/api/products")
        .set("Cookie", cookie)
        .send({
            productid: "",
            title: "banana",
            description: "very delicious    ",
            price: "",
            section: "fruits",
            imgPath: "wwwroot/images/banana.jpg "
        })
        .expect(400);
});

test("Product is created if valid body is provided", async () => {
    let products = (await Product.find({})).length;
    expect(products).toEqual(0);

    const cookie = global.signIn();
    const response = await request(app)
        .post("/api/products")
        .set("Cookie", cookie)
        .send({
            productid: "123",
            title: "banana",
            description: "very delicious    ",
            price: 6,
            section: "fruits",
            imgPath: "wwwroot/images/banana.jpg "
        })
        .expect(201);

    products = (await Product.find({})).length;
    expect(products).toEqual(1);
});

test("Event is published when product is created", async () => {
    let products = (await Product.find({})).length;
    expect(products).toEqual(0);

    const cookie = global.signIn();
    const response = await request(app)
        .post("/api/products")
        .set("Cookie", cookie)
        .send({
            productid: "123",
            title: "banana",
            description: "very delicious    ",
            price: 6,
            section: "fruits",
            imgPath: "wwwroot/images/banana.jpg "
        })
        .expect(201);

    products = (await Product.find({})).length;
    expect(products).toEqual(1);

    // console.log(natsInitializer);

    expect(natsInitializer.client.publish).toHaveBeenCalled();
});
