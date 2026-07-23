import db from "../config/database.js";

export function findAll() {
    return db.prepare("SELECT * FROM products").all();
}

export function findById(id) {
    return db.prepare(
        "SELECT * FROM products WHERE id = ?"
    ).get(id);
}

export function create(product) {

    db.prepare(`
        INSERT INTO products
        (id,name,description,price,stock,sold)
        VALUES(?,?,?,?,?,?)
    `).run(
        product.id,
        product.name,
        product.description,
        product.price,
        product.stock,
        0
    );

}

export function update(product){

    db.prepare(`
        UPDATE products
        SET
            name=?,
            description=?,
            price=?,
            stock=?,
            updated_at=CURRENT_TIMESTAMP
        WHERE id=?
    `).run(
        product.name,
        product.description,
        product.price,
        product.stock,
        product.id
    );

}

export function remove(id){

    db.prepare(
        "DELETE FROM products WHERE id=?"
    ).run(id);

}

export function decreaseStock(id,quantity){

    db.prepare(`
        UPDATE products
        SET
            stock = stock - ?,
            sold = 1,
            updated_at = CURRENT_TIMESTAMP
        WHERE id=?
    `).run(quantity,id);

}