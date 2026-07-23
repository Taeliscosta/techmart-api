import { v4 as uuid } from "uuid";
import * as repository from "../repositories/productRepository.js";

export function listProducts(){

    return repository.findAll();

}

export function getProduct(id){

    const product = repository.findById(id);

    if(!product){

        throw new Error("Produto não encontrado.");

    }

    return product;

}

export function createProduct(data){

    const product = {

        id: uuid(),
        ...data

    };

    repository.create(product);

    return product;

}

export function updateProduct(id,data){

    const product = repository.findById(id);

    if(!product){

        throw new Error("Produto não encontrado.");

    }

    repository.update({

        id,
        ...data

    });

}

export function deleteProduct(id){

    const product = repository.findById(id);

    if(!product){

        throw new Error("Produto não encontrado.");

    }

    if(product.sold){

        throw new Error(
            "Produto já foi vendido e não pode ser excluído."
        );

    }

    repository.remove(id);

}