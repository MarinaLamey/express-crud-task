
let products = [
    { id: 1, name: "Initial Product", price: 100 }
];

exports.getAllProducts = (req, res) => {
    res.status(200).json(products);
};

exports.createProduct = (req, res) => {
    const { name, price } = req.body;
    const newProduct = { id: products.length + 1, name, price };
    products.push(newProduct);
    res.status(201).json(newProduct);
};

exports.updateProduct = (req, res) => {
    const id = parseInt(req.params.id);
    const index = products.findIndex(p => p.id === id);
    if (index !== -1) {
        products[index] = { ...products[index], ...req.body };
        res.status(200).json(products[index]);
    } else {
        res.status(404).json({ message: "Product not found" });
    }
};

exports.deleteProduct = (req, res) => {
    const id = parseInt(req.params.id);
    products = products.filter(p => p.id !== id);
    res.status(204).send();
};