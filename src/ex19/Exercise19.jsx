import PropTypes from "prop-types";
import { Card, ListGroup, Button, Row, Col } from "react-bootstrap";
import lionImg from "./images/lion.png";
import gorillaImg from "./images/gorilla.png";
import zebraImg from "./images/zebra.png";

const animals = [
	{
		name: "Lion",
		scientificName: "Panthero leo",
		size: 140,
		diet: ["meat"],
		image: lionImg,
	},
	{
		name: "Gorilla",
		scientificName: "Gorilla beringei",
		size: 205,
		diet: ["plants", "insects"],
		image: gorillaImg,
		additional: {
			notes:
				"This is the eastern gorilla. There is also a western gorilla that is a different species.",
		},
	},
	{
		name: "Zebra",
		scientificName: "Equus quagga",
		size: 322,
		diet: ["plants"],
		image: zebraImg,
		additional: {
			notes: "There are three different species of zebra.",
			link: "https://en.wikipedia.org/wiki/Zebra",
		},
	},
];

function AnimalCard({
	additional = { notes: "No Additional Information" },
	diet,
	name,
	scientificName,
	showAdditional,
	size,
	image,
}) {
	return (
		<Card
			style={{
				width: "330px",
				border: "1px solid #ffc107",
				borderRadius: "8px",
				overflow: "hidden",
			}}
			className="shadow-sm"
		>
			<Card.Img
				variant="top"
				src={image}
				style={{ width: "100%", height: "240px", objectFit: "cover" }}
			/>
			<Card.Body className="bg-warning p-3">
				<Card.Title className="text-danger fw-bold fs-3 mb-3 px-1">
					{name}
				</Card.Title>
				<ListGroup
					style={{
						borderRadius: "4px",
						overflow: "hidden",
						border: "1px solid #dee2e6",
					}}
				>
					<ListGroup.Item
						style={{
							backgroundColor: "#fff",
							borderBottom: "1px solid #dee2e6",
							padding: "10px 15px",
							color: "#333",
						}}
					>
						Scientific Name: {scientificName}
					</ListGroup.Item>
					<ListGroup.Item
						style={{
							backgroundColor: "#fff",
							borderBottom: "1px solid #dee2e6",
							padding: "10px 15px",
							color: "#333",
						}}
					>
						{size} kg
					</ListGroup.Item>
					<ListGroup.Item
						style={{
							backgroundColor: "#fff",
							border: "none",
							padding: "10px 15px",
							color: "#333",
						}}
					>
						{diet.join(", ")}.
					</ListGroup.Item>
				</ListGroup>
				<div className="d-flex justify-content-center mt-3">
					<Button
						variant="danger"
						className="text-light border-0 px-3 py-2"
						style={{
							cursor: "pointer",
							borderRadius: "6px",
							backgroundColor: "#dc3545",
						}}
						onClick={() => showAdditional(additional)}
					>
						More Info
					</Button>
				</div>
			</Card.Body>
		</Card>
	);
}

AnimalCard.propTypes = {
	additional: PropTypes.shape({
		link: PropTypes.string,
		notes: PropTypes.string,
	}),
	diet: PropTypes.arrayOf(PropTypes.string).isRequired,
	name: PropTypes.string.isRequired,
	scientificName: PropTypes.string.isRequired,
	showAdditional: PropTypes.func.isRequired,
	size: PropTypes.number.isRequired,
	image: PropTypes.string.isRequired,
};

AnimalCard.defaultProps = {
	additional: {
		notes: "No Additional Information",
	},
};

const Exercise19 = () => {
	const showAdditionalData = (additional) => {
		const alertInfo = Object.entries(additional)
			.map(([key, value]) => `${key}: ${value}`)
			.join("\n");
		alert(alertInfo);
	};

	return (
		<div className="py-4">
			<h1 className="text-center mb-4 fw-normal" style={{ fontSize: "2.5rem" }}>
				Animals
			</h1>
			<div className="d-flex justify-content-center flex-wrap gap-4 px-3">
				<Row>
					{animals.map((animal) => (
						<Col>
							<AnimalCard
								key={animal.name}
								additional={animal.additional}
								diet={animal.diet}
								name={animal.name}
								scientificName={animal.scientificName}
								size={animal.size}
								image={animal.image}
								showAdditional={showAdditionalData}
							/>
						</Col>
					))}
				</Row>
			</div>
		</div>
	);
};

export default Exercise19;
