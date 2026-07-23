import * as repository from "../repositories/orderRepository.js";
import * as productRepository from "../repositories/productRepository.js";

export function listSales(){

    return repository.getAllSales();

}

export function salesByProduct(productId){

    const product =
        productRepository.findById(productId);

    if(!product){

        throw new Error("Produto não encontrado.");

    }

    if(!product.sold){

        return {
            message:
                "Este produto ainda não possui vendas."
        };

    }

    return repository.getSalesByProduct(productId);

}