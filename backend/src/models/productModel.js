import mongoose from "mongoose";

const productSchema = mongoose.Schema({
	productName: {
		type: String,
		required: true,
	},
	slug: {
		type: String,
		required: true,
		unique: true,
	},
	description: {
		type: String,
		required: true,
	},
	price: {
		type: Number,
		required: true,
	},
	discountPrice: {
		type: Number,
	},
	stock: {
		type: Number,
	},
	category: {
		type: String,
		required: true,
	},
	images: {
		type: String,
		required: true,
	},
	isActive: {
		type: Boolean,
		required: true,
	},
	createdAt,
});
const Product = mongoose.model("Product", productSchema);
export default Product;
