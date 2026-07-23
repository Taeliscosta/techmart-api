import * as service from "../services/productService.js";

export function list(req,res){

    res.json(
        service.listProducts()
    );

}

export function get(req,res){

    try{

        res.json(
            service.getProduct(req.params.id)
        );

    }catch(error){

        res.status(404).json({
            error:error.message
        });

    }

}

export function create(req,res){

    try{

        const product =
            service.createProduct(req.body);

        res.status(201).json(product);

    }catch(error){

        res.status(400).json({
            error:error.message
        });

    }

}

export function update(req,res){

    try{

        service.updateProduct(
            req.params.id,
            req.body
        );

        res.json({
            message:"Produto atualizado."
        });

    }catch(error){

        res.status(400).json({
            error:error.message
        });

    }

}

export function remove(req,res){

    try{

        service.deleteProduct(req.params.id);

        res.json({
            message:"Produto removido."
        });

    }catch(error){

        res.status(400).json({
            error:error.message
        });

    }

}