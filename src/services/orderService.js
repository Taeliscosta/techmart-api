import { v4 as uuid } from "uuid";
import db from "../config/database.js";

import * as products from "../repositories/productRepository.js";
import * as orders from "../repositories/orderRepository.js";

export function createOrder(userId,data){

    const transaction = db.transaction(()=>{

        const product =
            products.findById(data.product_id);

        if(!product){

            throw new Error("Produto não encontrado.");

        }

        if(product.stock < data.quantity){

            throw new Error("Estoque insuficiente.");

        }

        const total =
            product.price * data.quantity;

        const orderId = uuid();

        orders.createOrder({

            id:orderId,
            user_id:userId,
            total

        });

        orders.createOrderItem({

            id:uuid(),
            order_id:orderId,
            product_id:product.id,
            quantity:data.quantity,
            unit_price:product.price

        });

        products.decreaseStock(
            product.id,
            data.quantity
        );

        return {

            id:orderId,
            total

        };

    });

    return transaction();

}

export function listOrders(userId){

    return orders.listOrders(userId);

}