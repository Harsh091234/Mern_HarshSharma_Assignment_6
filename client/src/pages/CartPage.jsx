
import { useCartStore } from "../store/useCartStore";
import EmptyCart from "../components/EmptyCart";
import CartItem from "../components/CartItem";
import PeopleAlsoBought from "../components/PeopleAlsoBought";

import CartItemSkeleton from "../components/skeletons/CartItemSkeleton";



const CartPage = () => {
 
  const { cart, loading } = useCartStore();
 
 
  if(cart.length === 0) return  <div className=" h-full w-full ">
          <EmptyCart />
        </div>


  return (
   
      <div className="bg-green-50 h-full flex flex-col md:flex-row  overflow-y-auto scrollbar-hide py-4 px-7 gap-3 md:gap-10">

    
        <div className=" w-[100%] md:w-[60%] flex flex-col gap-2  ">
          <h1 className="text-2xl  font-semibold text-sky-500">
            Your Cart Items
          </h1>{" "}
          <div className="">
             {loading ? (
            <CartItemSkeleton />
          ) : (
            
            cart.map((item) => <CartItem key={item._id} item={item} />)
          )}
          </div>
         
         
            <div className=" hidden md:flex mt-3 pb-7 ">
              <PeopleAlsoBought />
            </div>
        
        </div>
    

  
    
    
    </div>
  );
};

export default CartPage;
