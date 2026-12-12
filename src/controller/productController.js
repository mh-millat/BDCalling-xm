import prisma from "../libs/prisma.js";
export const getTest = async (req, res) => {
    try {
        return res.status(200).json({
            success: true,
            message: "router is working"
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


export const createProduct = async (req, res) => {
    try {
        const data = req.body;
        const product = await prisma.product.create({
            data
        })
        return res.status(201).json({
            success: true,
            message: "data successfully posted",
            product
        })

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


export const getProduct = async (req, res) => {
    try {

        const allProduct = await prisma.product.findMany()
        return res.status(200).json({
            success: true,
            message: "data successfully fatched",
            allProduct
        })

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


export const getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;
        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Product ID is required"
            });
        }

        const findUnique = await prisma.product.findUnique({
            where: { id }
        });

        if (!findUnique) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }
        return res.status(201).json({
            success: true,
            message: "Product successfully found",
            findUnique
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;

        const existingProduct = await prisma.product.findUnique({ where: { id } });
        if (!existingProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found to update"
            });
        }

        const updateProduct = await prisma.product.update({
            where: { id },
            data: data
        });

        return res.status(201).json({
            success: true,
            message: "Product successfully updated",
            updateProduct
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


export const replaceProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;

        if (!id) {
            return res.status(404).json({
                success: false,
                message: "Product ID is required"
            });
        }

        const {
            productName, description, price, category, brand, stockQuantity, sku
        } = data;

        if (
            !productName || !description || price === undefined || !category || !brand || stockQuantity === undefined || !sku
        ) {
            return res.status(400).json({
                success: false,
                message: "All 7 product fields are required"
            });
        }

        const existingProduct = await prisma.product.findUnique({
            where: { id }
        });
        if (!existingProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found to replace"
            });
        }

        const replaceProduct = await prisma.product.update({
            where: { id },
            data: {
                productName, description, price, category, brand, stockQuantity, sku
            }
        });
        return res.status(201).json({
            success: true,
            message: "Product successfully replaced",
            replaceProduct
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const existingProduct = await prisma.product.findUnique({ where: { id } });
        if (!existingProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found to delete"
            });
        };

        const deleteProduct = await prisma.product.delete({
            where: { id },
        })
        return res.status(200).json({
            success: true,
            message: 'product successfully deleted',
            deleteProduct
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}