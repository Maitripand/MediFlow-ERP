interface ExpiryBadgeProps {

    expiry:string;

}


function ExpiryBadge({expiry}:ExpiryBadgeProps){


    const today = new Date();

    const expiryDate = new Date(expiry);



    const difference =

        expiryDate.getTime() - today.getTime();



    const days =

        Math.ceil(

            difference /

            (1000 * 60 * 60 * 24)

        );





    if(days < 0){

        return(

            <span className="px-3 py-1 rounded-full text-sm bg-red-100 text-red-700">

                Expired

            </span>

        );

    }





    if(days <= 90){

        return(

            <span className="px-3 py-1 rounded-full text-sm bg-yellow-100 text-yellow-700">

                Expiring Soon

            </span>

        );

    }





    return(

        <span className="px-3 py-1 rounded-full text-sm bg-green-100 text-green-700">

            Good

        </span>

    );


}


export default ExpiryBadge;
