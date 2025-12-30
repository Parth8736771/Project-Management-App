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
    Button,
    Alert,
    Badge,
} from "reactstrap";
import { CreateAPIEndPoints, EndPointsName } from "../api";

const Quiz = () => {
    const { workspaceId, projectId, taskId, categoryId } = useParams();
    const navigate = useNavigate();
    const [questions, setQuestions] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [showAnswer, setShowAnswer] = useState(false);

    useEffect(() => {
        fetchQuestions();
    }, [categoryId]);

    const fetchQuestions = async () => {
        try {
            // const response = await fetch(
            //     `${
            //         CreateAPIEndPoints(EndPointsName.questions).fetchAll()
            //             .defaults.baseURL
            //     }questions/category/${categoryId}`
            // );
            CreateAPIEndPoints(EndPointsName.questionsByCategory)
                .fetchById(categoryId)
                .then((res) => {
                    setQuestions(res.data);
                    console.log(res);
                    setLoading(false);
                });

            // const data = await response.json();
            // setQuestions(data);
        } catch (err) {
            console.error(err);
            setError("Failed to load questions. Please try again.");
            setLoading(false);
        }
    };

    const handleNext = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            setSelectedAnswer(null);
            setShowAnswer(false);
        }
    };

    const handlePrevious = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(currentQuestionIndex - 1);
            setSelectedAnswer(null);
            setShowAnswer(false);
        }
    };

    const handleAnswerSelect = (optionIndex) => {
        setSelectedAnswer(optionIndex);
    };

    const handleShowAnswer = () => {
        setShowAnswer(true);
    };

    const getOptionText = (question, optionNumber) => {
        const optionKey = `questionOption${optionNumber}`;
        return question[optionKey];
    };

    const getAnswerId = (question) => {
        return question.questionAnswerId;
    };

    const isCorrectAnswer = (optionIndex) => {
        const currentQuestion = questions[currentQuestionIndex];
        return getAnswerId(currentQuestion) === optionIndex + 1; // Assuming options are 1-indexed
    };

    if (loading) {
        return (
            <Container className="mt-4">
                <div className="text-center mt-5">
                    <h4>Loading questions...</h4>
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

    if (questions.length === 0) {
        return (
            <Container className="mt-4">
                <Alert color="info" className="text-center">
                    No questions found in this category. Please try another
                    category!
                </Alert>
                <div className="text-center mt-3">
                    <Button
                        color="secondary"
                        onClick={() =>
                            navigate(
                                `/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}/quiz`
                            )
                        }
                    >
                        Back to Categories
                    </Button>
                </div>
            </Container>
        );
    }

    const currentQuestion = questions[currentQuestionIndex];

    return (
        <Container className="mt-4">
            <Row className="mb-4">
                <Col>
                    <div className="d-flex justify-content-between align-items-center">
                        <h1 className="display-4">Leetcode</h1>
                        <Badge color="primary" className="fs-5">
                            Question {currentQuestionIndex + 1} of{" "}
                            {questions.length}
                        </Badge>
                    </div>
                </Col>
            </Row>

            <Row>
                <Col>
                    <Card className="shadow-sm">
                        <CardBody>
                            <CardTitle tag="h3" className="mb-4">
                                {currentQuestion.questionDescription}
                            </CardTitle>

                            {/* Examples */}
                            {(currentQuestion.questionExample1 ||
                                currentQuestion.questionExample2 ||
                                currentQuestion.questionExample3) && (
                                <div className="mb-4">
                                    <h5>Examples:</h5>
                                    {currentQuestion.questionExample1 && (
                                        <p className="text-muted">
                                            <strong>Example 1:</strong>{" "}
                                            {currentQuestion.questionExample1}
                                        </p>
                                    )}
                                    {currentQuestion.questionExample2 && (
                                        <p className="text-muted">
                                            <strong>Example 2:</strong>{" "}
                                            {currentQuestion.questionExample2}
                                        </p>
                                    )}
                                    {currentQuestion.questionExample3 && (
                                        <p className="text-muted">
                                            <strong>Example 3:</strong>{" "}
                                            {currentQuestion.questionExample3}
                                        </p>
                                    )}
                                </div>
                            )}

                            {/* Options */}
                            <div className="mb-4">
                                <h5>Choose your answer:</h5>
                                {[1, 2, 3, 4, 5].map((optionNum) => {
                                    const optionText = getOptionText(
                                        currentQuestion,
                                        optionNum
                                    );
                                    if (!optionText) return null;

                                    return (
                                        <div key={optionNum} className="mb-2">
                                            <Button
                                                color={
                                                    showAnswer
                                                        ? isCorrectAnswer(
                                                              optionNum - 1
                                                          )
                                                            ? "success"
                                                            : selectedAnswer ===
                                                              optionNum - 1
                                                            ? "danger"
                                                            : "outline-secondary"
                                                        : selectedAnswer ===
                                                          optionNum - 1
                                                        ? "primary"
                                                        : "outline-secondary"
                                                }
                                                block
                                                onClick={() =>
                                                    handleAnswerSelect(
                                                        optionNum - 1
                                                    )
                                                }
                                                disabled={showAnswer}
                                                className="text-start"
                                            >
                                                {String.fromCharCode(
                                                    65 + optionNum - 1
                                                )}
                                                . {optionText}
                                            </Button>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Show Answer Button */}
                            {!showAnswer && selectedAnswer !== null && (
                                <div className="text-center mb-3">
                                    <Button
                                        color="info"
                                        onClick={handleShowAnswer}
                                    >
                                        Show Answer
                                    </Button>
                                </div>
                            )}

                            {/* Answer Section */}
                            {showAnswer && (
                                <div className="mb-4 p-3 bg-light rounded">
                                    <h5>Answer:</h5>
                                    <p>
                                        {
                                            currentQuestion.questionAnswerDescription
                                        }
                                    </p>

                                    {/* Programming Solutions */}
                                    {(currentQuestion.questionAnswerProgrammingLanguage1 ||
                                        currentQuestion.questionAnswerProgrammingLanguage2 ||
                                        currentQuestion.questionAnswerProgrammingLanguage3) && (
                                        <div className="mt-3">
                                            <h6>Solutions:</h6>
                                            {currentQuestion.questionAnswerProgrammingLanguage1 && (
                                                <pre className="bg-dark text-light p-2 rounded mb-2">
                                                    <code>
                                                        {
                                                            currentQuestion.questionAnswerProgrammingLanguage1
                                                        }
                                                    </code>
                                                </pre>
                                            )}
                                            {currentQuestion.questionAnswerProgrammingLanguage2 && (
                                                <pre className="bg-dark text-light p-2 rounded mb-2">
                                                    <code>
                                                        {
                                                            currentQuestion.questionAnswerProgrammingLanguage2
                                                        }
                                                    </code>
                                                </pre>
                                            )}
                                            {currentQuestion.questionAnswerProgrammingLanguage3 && (
                                                <pre className="bg-dark text-light p-2 rounded mb-2">
                                                    <code>
                                                        {
                                                            currentQuestion.questionAnswerProgrammingLanguage3
                                                        }
                                                    </code>
                                                </pre>
                                            )}
                                        </div>
                                    )}
                                </div>
                            )}
                        </CardBody>
                    </Card>
                </Col>
            </Row>

            {/* Navigation */}
            <Row className="mt-4 mb-5">
                <Col className="text-center">
                    <Button
                        color="secondary"
                        onClick={handlePrevious}
                        disabled={currentQuestionIndex === 0}
                        className="me-2"
                    >
                        ← Previous
                    </Button>

                    <Button
                        color="secondary"
                        onClick={() =>
                            navigate(
                                `/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}/quiz`
                            )
                        }
                        className="me-2"
                    >
                        Back to Categories
                    </Button>

                    <Button
                        color="primary"
                        onClick={handleNext}
                        disabled={currentQuestionIndex === questions.length - 1}
                    >
                        Next →
                    </Button>
                </Col>
            </Row>
        </Container>
    );
};

export default Quiz;
