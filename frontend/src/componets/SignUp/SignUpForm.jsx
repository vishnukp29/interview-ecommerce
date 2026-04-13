import Box from "@mui/material/Box";
import FormControl from "@mui/material/FormControl";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

const SignUpForm = () => {
	return (
		<Grid
			items
			xs={12}
			sm={6}
			md={3}
			sx={{
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				mt: 10,
			}}>
			<Grid items sx={{ width: "100%" }}>
				<Box sx={{ px: 8, py: 4, backgroundColor: "#fafafa", width: "50%" }}>
					<Typography
						sx={{ fontFamily: "system-ui", fontSize: "16px", fontWeight: 500 }}>
						Don't have an Account..?
					</Typography>
					<Typography
						sx={{ fontFamily: "system-ui", fontSize: "34px", fontWeight: 500 }}>
						SIGNUP HERE
					</Typography>

					<FormControl sx={{ width: "100%" }}>
						<Box sx={{ mb: 2 }}>
							<TextField
								id="outlined-basic"
								label="Your Name"
								variant="outlined"
								fullWidth
							/>
						</Box>
						<Box sx={{ mb: 2 }}>
							<TextField
								id="outlined-basic"
								label="Email"
								variant="outlined"
								fullWidth
							/>
						</Box>

						<Box sx={{ mb: 2 }}>
							<TextField
								id="outlined-basic"
								label="Password"
								variant="outlined"
								fullWidth
							/>
						</Box>
						<Box sx={{ mb: 2 }}>
							<TextField
								id="outlined-basic"
								label="Address"
								variant="outlined"
								fullWidth
							/>
						</Box>
					</FormControl>
					<Typography
						sx={{ fontFamily: "system-ui", fontSize: "16px", fontWeight: 500 }}>
						Do you Already have an Account..?
					</Typography>
					<Typography
						sx={{ fontFamily: "system-ui", fontSize: "20px", fontWeight: 500 }}>
						Login here
					</Typography>
				</Box>
			</Grid>
		</Grid>
	);
};

export default SignUpForm;
