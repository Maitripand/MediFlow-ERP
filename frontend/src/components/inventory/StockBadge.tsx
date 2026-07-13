interface StockBadgeProps {
    stock:number;
}


function StockBadge({stock}:StockBadgeProps){

    if(stock <= 10){

        return(

            <span className="px-3 py-1 rounded-full text-sm bg-red-100 text-red-700">

                Low Stock

            </span>

        );

    }


    if(stock <= 30){

        return(

            <span className="px-3 py-1 rounded-full text-sm bg-yellow-100 text-yellow-700">

                Medium

            </span>

        );

    }



    return(

        <span className="px-3 py-1 rounded-full text-sm bg-green-100 text-green-700">

            Available

        </span>

    );

}


export default StockBadge;
