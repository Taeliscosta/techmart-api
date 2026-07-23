import * as service from "../services/orderService.js";

export function create(req,res){

    try{

        const order = service.createOrder(
            req.user.id,
            req.body
        );

        res.status(201).json(order);

    }catch(error){

        res.status(400).json({
            error:error.message
        });

    }

}

export function list(req,res){

    res.json(
        service.listOrders(req.user.id)
    );

}