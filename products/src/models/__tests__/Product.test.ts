import { Product } from "../Product";

test("implements optimistic concurrency control", async () => {
    const product = await Product.createProduct({
        productid: "12",
        description: "producto prueba",
        section: "fruits",
        imgPath: "wwwroot/images/banana.jpg ",
        title: "banana",
        price: 20
    });

    expect(product.version).toEqual(0);

    const firstInstance = await Product.findById(product.id); //  fetches the ticket with version number 0
    const secondInstance = await Product.findById(product.id); //  fetches the ticket with version number 0

    firstInstance!.set({ price: 100 });
    await firstInstance!.save(); // updates the ticket with version number 0 to version number 1

    const thirdInstance = await Product.findById(product.id);
    expect(thirdInstance!.version).toEqual(1);

    secondInstance!.set({ price: 200 });
    // await secondInstance!.save();
    // also updates the ticket with version number 0 to version number 1,
    // but there is not record in database with given id and version number 0
    // (VersionError: No matching document found for id "61acc6f02e4a72702c49b812" version 0 modifiedPaths "price")

    // expect(async () => await secondInstance!.save()).toThrow(); // throws VersionError

    try {
        await secondInstance!.save();
    } catch (err: any) {
        expect(err.message).toEqual(
            `No matching document found for id "${product.id}" version 0 modifiedPaths "price"`
        );
    }
});
