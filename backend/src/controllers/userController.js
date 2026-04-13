import User from "../models/userModel.js";

export const userSignup = async (req, res) => {
	try {
		const { userName, email, password, role, address } = req.body;
		const newUser = await User.create({
			userName,
			email,
			password,
			role,
			address,
		});
		res.status(201).json(newUser);
	} catch (error) {
		console.error("Can't create new User", error);
	}
};
