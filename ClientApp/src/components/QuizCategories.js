import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
    CardTitle,
    CardText,
    Alert,
} from "reactstrap";
import { CreateAPIEndPoints, EndPointsName } from "../api";

const QuizCategories = () => {
    const { workspaceId, projectId, taskId } = useParams();
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await CreateAPIEndPoints(
                EndPointsName.questionCategories
            ).fetchAll();
            setCategories(response.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setError("Failed to load question categories. Please try again.");
            setLoading(false);
        }
    };

    const handleCategoryClick = (categoryId) => {
        navigate(
            `/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}/quiz/category/${categoryId}`
        );
    };

    if (loading) {
        return (
            <Container className="mt-4">
                <div className="text-center mt-5">
                    <h4>Loading categories...</h4>
                </div>
            </Container>
        );
    }

    if (error) {
        return (
            <Container className="mt-4">
                <Alert color="danger" className="mt-3">
                    {error}
                </Alert>
            </Container>
        );
    }

    return (
        <Container className="mt-4">
            <Row className="mb-4">
                <Col>
                    <h1 className="display-4">Choose a Category</h1>
                    <p className="lead">
                        Select a programming topic to start practicing questions
                    </p>
                </Col>
            </Row>

            <Row>
                {categories.length > 0 ? (
                    categories.map((category) => (
                        <Col
                            lg={4}
                            md={6}
                            key={category.questionCategoryId}
                            className="mb-4"
                        >
                            <Card
                                className="h-100 shadow-sm"
                                style={{ cursor: "pointer" }}
                                onClick={() =>
                                    handleCategoryClick(
                                        category.questionCategoryId
                                    )
                                }
                            >
                                <CardBody className="d-flex flex-column">
                                    <CardTitle
                                        tag="h4"
                                        className="text-primary"
                                    >
                                        {category.questionCategoryName}
                                    </CardTitle>
                                    <CardText className="flex-grow-1">
                                        {category.questionCategoryDescription ||
                                            "Practice questions in this category"}
                                    </CardText>
                                </CardBody>
                            </Card>
                        </Col>
                    ))
                ) : (
                    <Col>
                        <Alert color="info" className="text-center">
                            No categories found. Please check back later!
                        </Alert>
                    </Col>
                )}
            </Row>
        </Container>
    );
};

export default QuizCategories;
