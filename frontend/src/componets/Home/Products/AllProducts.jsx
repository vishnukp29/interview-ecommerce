import ProductCard from "./ProductCards";
import Grid from "@mui/material/Grid";

const AllProducts = () => {
	return (
		<Grid container spacing={2} sx={{ mt: 10, px: 10 }}>
			<Grid
				items
				xs={12}
				sm={6}
				md={3}
				sx={{
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					gap: 5,
					flexWrap: "wrap",
				}}>
				<ProductCard />
				<ProductCard />
				<ProductCard />
				<ProductCard />
				<ProductCard />
				<ProductCard />
			</Grid>
		</Grid>
	);
};

export default AllProducts;
