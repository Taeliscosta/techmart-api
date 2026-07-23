import db from "../config/database.js";

export function createOrder(order) {

    db.prepare(`
        INSERT INTO orders
        (id,user_id,total)
        VALUES(?,?,?)
    `).run(
        order.id,
        order.user_id,
        order.total
    );

}

export function createOrderItem(item){

    db.prepare(`
        INSERT INTO order_items
        (id,order_id,product_id,quantity,unit_price)
        VALUES(?,?,?,?,?)
    `).run(
        item.id,
        item.order_id,
        item.product_id,
        item.quantity,
        item.unit_price
    );

}

export function listOrders(userId){

    return db.prepare(`
        SELECT *
        FROM orders
        WHERE user_id=?
        ORDER BY created_at DESC
    `).all(userId);

}

export function getAllSales() {

    return db.prepare(`
        SELECT
            o.id,
            o.created_at,
            u.name AS customer,
            p.name AS product,
            oi.quantity,
            oi.unit_price,
            o.total
        FROM orders o
        JOIN users u
            ON u.id = o.user_id
        JOIN order_items oi
            ON oi.order_id = o.id
        JOIN products p
            ON p.id = oi.product_id
        ORDER BY o.created_at DESC
    `).all();

}

export function getSalesByProduct(productId){

    return db.prepare(`
        SELECT
            p.id,
            p.name,
            SUM(oi.quantity) AS totalSold,
            SUM(oi.quantity * oi.unit_price) AS revenue
        FROM products p
        JOIN order_items oi
            ON oi.product_id = p.id
        WHERE p.id = ?
        GROUP BY p.id
    `).get(productId);

}