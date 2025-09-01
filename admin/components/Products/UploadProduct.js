import { useRouter } from "next/router";
import useRequest from "../../hooks/useRequest";

const Product = {
    title: "",
    description: "",
    price: 0.0,
    path: "img/picture1.png"
}

export default () => {

  const { sendRequest, errors } = useRequest({
      url: "/api/products",
      method: "post",
      body: { Product },
      onSuccess: () => {
          router.push("/");
      },
  });

  const onSubmit = async (e) => {
      e.preventDefault();

      console.log("enviando nuevo producto", Product);
      await sendRequest();
      setIsLogin(!isLogin);
      onClose(); // Close modal after login/signup
  };
    return (

        <>
    
    <section className="checkout spad">
        <div className="container">
            <div className="checkout__form">
                <h4>Agregar producto</h4>
                <form action="#" onSubmit={onSubmit}>
                    <div className="row">
                        <div className="col-lg-8 col-md-6">
                            <div className="row">
                                <div className="col-lg-6">
                                    <div className="checkout__input">
                                        <p>Titulo<span>*</span></p>
                                        <input 
                                          type="text"
                                          onChange={(e) => Product.title = e.target.value}
                                        />
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="checkout__input">
                                        <p>Precio<span>*</span></p>
                                        <input
                                         type="text"
                                         onChange={(e) => Product.price = e.target.value}
                                         />
                                    </div>
                                </div>
                            </div>
                            <div className="checkout__input">
                                <p>Descripción<span>*</span></p>
                                <textarea
                                  onChange={(e)=> Product.description = e.target.value}
                                />
                            </div>                                                    
                            <div className="row">                                
                                <div className="col-lg-6">
                                    <div className="checkout__input">
                                        <p>Sección<span>*</span></p>
                                        <input type="text"/>
                                    </div>
                                </div>
                            </div>                                                        
                        </div>                        
                    </div>
                    <button type="submit" className="site-btn">AGREGAR</button>
                </form>
            </div>
            
        </div>
    </section>
        </>
    );
};