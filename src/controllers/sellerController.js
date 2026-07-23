import * as service from "../services/sellerService.js";

export function list(req,res){

    res.json(
        service.listSales()
    );

}

export function byProduct(req,res){

    try{

        res.json(
            service.salesByProduct(
                req.params.product_id
            )
        );

    }catch(error){

        res.status(404).json({
            error:error.message
        });

    }

}