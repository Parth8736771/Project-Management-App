import React, { useState, useEffect } from "react";
import {
    Container,
    Row,
    Col,
    Button,
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Form,
    FormGroup,
    Label,
    Input,
    Card,
    CardBody,
    CardTitle,
    CardText,
    Alert,
    Table,
    Badge,
} from "reactstrap";
import { CreateAPIEndPoints, EndPointsName } from "../api";

const QuestionManager = () => {
    const [questions, setQuestions] = useState([]);
    const [categories, setCategories] = useState([]);
    const [tags, setTags] = useState([]);
    const [modal, setModal] = useState(false);
    const [editModal, setEditModal] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [formData, setFormData] = useState({
        questionDescription: "",
        questionCategoryId: "",
        questionTagId: "",
        questionExample1: "",
        questionExample2: "",
        questionExample3: "",
        questionExample4: "",
        questionExample5: "",
        questionOption1: "",
        questionOption2: "",
        questionOption3: "",
        questionOption4: "",
        questionOption5: "",
        questionAnswerId: "",
        questionAnswerDescription: "",
        questionAnswerProgrammingLanguage1: "",
        questionAnswerProgrammingLanguage2: "",
        questionAnswerProgrammingLanguage3: "",
        questionAnswerProgrammingLanguage4: "",
        questionAnswerProgrammingLanguage5: "",
    });
    const [editFormData, setEditFormData] = useState({
        questionId: 0,
        questionDescription: "",
        questionCategoryId: "",
        questionTagId: "",
        questionExample1: "",
        questionExample2: "",
        questionExample3: "",
        questionExample4: "",
        questionExample5: "",
        questionOption1: "",
        questionOption2: "",
        questionOption3: "",
        questionOption4: "",
        questionOption5: "",
        questionAnswerId: "",
        questionAnswerDescription: "",
        questionAnswerProgrammingLanguage1: "",
        questionAnswerProgrammingLanguage2: "",
        questionAnswerProgrammingLanguage3: "",
        questionAnswerProgrammingLanguage4: "",
        questionAnswerProgrammingLanguage5: "",
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [questionsRes, categoriesRes, tagsRes] = await Promise.all([
                CreateAPIEndPoints(EndPointsName.questions).fetchAll(),
                CreateAPIEndPoints(EndPointsName.questionCategories).fetchAll(),
                CreateAPIEndPoints(EndPointsName.questionTags).fetchAll(),
            ]);
            setQuestions(questionsRes.data);
            setCategories(categoriesRes.data);
            setTags(tagsRes.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setError("Failed to load data. Please try again.");
            setLoading(false);
        }
    };

    const toggleModal = () => setModal(!modal);
    const toggleEditModal = () => setEditModal(!editModal);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await CreateAPIEndPoints(EndPointsName.questions).create(formData);
            resetForm();
            toggleModal();
            fetchData();
        } catch (err) {
            console.error(err);
            setError("Failed to create question. Please try again.");
        }
    };

    const handleEdit = (question) => {
        setEditFormData({
            questionId: question.questionId,
            questionDescription: question.questionDescription,
            questionCategoryId: question.questionCategoryId,
            questionTagId: question.questionTagId,
            questionExample1: question.questionExample1 || "",
            questionExample2: question.questionExample2 || "",
            questionExample3: question.questionExample3 || "",
            questionExample4: question.questionExample4 || "",
            questionExample5: question.questionExample5 || "",
            questionOption1: question.questionOption1 || "",
            questionOption2: question.questionOption2 || "",
            questionOption3: question.questionOption3 || "",
            questionOption4: question.questionOption4 || "",
            questionOption5: question.questionOption5 || "",
            questionAnswerId: question.questionAnswerId || "",
            questionAnswerDescription: question.questionAnswerDescription || "",
            questionAnswerProgrammingLanguage1:
                question.questionAnswerProgrammingLanguage1 || "",
            questionAnswerProgrammingLanguage2:
                question.questionAnswerProgrammingLanguage2 || "",
            questionAnswerProgrammingLanguage3:
                question.questionAnswerProgrammingLanguage3 || "",
            questionAnswerProgrammingLanguage4:
                question.questionAnswerProgrammingLanguage4 || "",
            questionAnswerProgrammingLanguage5:
                question.questionAnswerProgrammingLanguage5 || "",
        });
        toggleEditModal();
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await CreateAPIEndPoints(EndPointsName.questions).update(
                editFormData.questionId,
                editFormData
            );
            toggleEditModal();
            fetchData();
        } catch (err) {
            console.error(err);
            setError("Failed to update question. Please try again.");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this question?")) {
            try {
                await CreateAPIEndPoints(EndPointsName.questions).delete(id);
                fetchData();
            } catch (err) {
                console.error(err);
                setError("Failed to delete question. Please try again.");
            }
        }
    };

    const resetForm = () => {
        setFormData({
            questionDescription: "",
            questionCategoryId: "",
            questionTagId: "",
            questionExample1: "",
            questionExample2: "",
            questionExample3: "",
            questionExample4: "",
            questionExample5: "",
            questionOption1: "",
            questionOption2: "",
            questionOption3: "",
            questionOption4: "",
            questionOption5: "",
            questionAnswerId: "",
            questionAnswerDescription: "",
            questionAnswerProgrammingLanguage1: "",
            questionAnswerProgrammingLanguage2: "",
            questionAnswerProgrammingLanguage3: "",
            questionAnswerProgrammingLanguage4: "",
            questionAnswerProgrammingLanguage5: "",
        });
    };

    const renderProgrammingAnswers = (
        formData,
        setFormData,
        isEdit = false
    ) => (
        <>
            {[1, 2, 3, 4, 5].map((num) => (
                <FormGroup key={num}>
                    <Label for={`programmingAnswer${num}`}>
                        Programming Solution {num} {num === 1 && "(Required)"}
                    </Label>
                    <Input
                        type="textarea"
                        name={`questionAnswerProgrammingLanguage${num}`}
                        id={`programmingAnswer${num}`}
                        value={
                            formData[`questionAnswerProgrammingLanguage${num}`]
                        }
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                [`questionAnswerProgrammingLanguage${num}`]:
                                    e.target.value,
                            })
                        }
                        placeholder={`Enter programming solution ${num} (e.g., C#, Java, Python code)`}
                        rows={8}
                        className="font-monospace"
                        style={{
                            fontFamily:
                                'Monaco, Menlo, "Ubuntu Mono", monospace',
                        }}
                    />
                    <small className="text-muted">
                        Use proper indentation and formatting for code
                        readability
                    </small>
                </FormGroup>
            ))}
        </>
    );

    if (loading) {
        return (
            <Container className="mt-4">
                <div className="text-center mt-5">
                    <h4>Loading questions...</h4>
                </div>
            </Container>
        );
    }

    return (
        <Container className="mt-4">
            <Row className="mb-4">
                <Col>
                    <div className="d-flex justify-content-between align-items-center">
                        <h1 className="display-4">Question Manager</h1>
                        <Button color="primary" onClick={toggleModal}>
                            Add New Question
                        </Button>
                    </div>
                </Col>
            </Row>

            {error && (
                <Row className="mb-3">
                    <Col>
                        <Alert color="danger">{error}</Alert>
                    </Col>
                </Row>
            )}

            <Row>
                <Col>
                    <Card>
                        <CardBody>
                            <Table responsive>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Question</th>
                                        <th>Category</th>
                                        <th>Tag</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {questions.map((question) => (
                                        <tr key={question.questionId}>
                                            <td>{question.questionId}</td>
                                            <td>
                                                <div
                                                    style={{
                                                        maxWidth: "300px",
                                                        overflow: "hidden",
                                                        textOverflow:
                                                            "ellipsis",
                                                        whiteSpace: "nowrap",
                                                    }}
                                                >
                                                    {
                                                        question.questionDescription
                                                    }
                                                </div>
                                            </td>
                                            <td>
                                                <Badge color="info">
                                                    {
                                                        question.questionCategoryName
                                                    }
                                                </Badge>
                                            </td>
                                            <td>
                                                <Badge color="secondary">
                                                    {question.questionTagName}
                                                </Badge>
                                            </td>
                                            <td>
                                                <Button
                                                    color="warning"
                                                    size="sm"
                                                    className="me-2"
                                                    onClick={() =>
                                                        handleEdit(question)
                                                    }
                                                >
                                                    Edit
                                                </Button>
                                                <Button
                                                    color="danger"
                                                    size="sm"
                                                    onClick={() =>
                                                        handleDelete(
                                                            question.questionId
                                                        )
                                                    }
                                                >
                                                    Delete
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </CardBody>
                    </Card>
                </Col>
            </Row>

            {/* Create Modal */}
            <Modal isOpen={modal} toggle={toggleModal} size="xl" centered>
                <ModalHeader toggle={toggleModal}>Add New Question</ModalHeader>
                <ModalBody style={{ maxHeight: "70vh", overflowY: "auto" }}>
                    <Form onSubmit={handleSubmit}>
                        <Row>
                            <Col md={6}>
                                <FormGroup>
                                    <Label for="questionDescription">
                                        Question Description *
                                    </Label>
                                    <Input
                                        type="textarea"
                                        name="questionDescription"
                                        id="questionDescription"
                                        value={formData.questionDescription}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                questionDescription:
                                                    e.target.value,
                                            })
                                        }
                                        placeholder="Enter the question description"
                                        rows={4}
                                        required
                                    />
                                </FormGroup>
                            </Col>
                            <Col md={3}>
                                <FormGroup>
                                    <Label for="questionCategoryId">
                                        Category *
                                    </Label>
                                    <Input
                                        type="select"
                                        name="questionCategoryId"
                                        id="questionCategoryId"
                                        value={formData.questionCategoryId}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                questionCategoryId: parseInt(
                                                    e.target.value
                                                ),
                                            })
                                        }
                                        required
                                    >
                                        <option value="">
                                            Select Category
                                        </option>
                                        {categories.map((category) => (
                                            <option
                                                key={
                                                    category.questionCategoryId
                                                }
                                                value={
                                                    category.questionCategoryId
                                                }
                                            >
                                                {category.questionCategoryName}
                                            </option>
                                        ))}
                                    </Input>
                                </FormGroup>
                            </Col>
                            <Col md={3}>
                                <FormGroup>
                                    <Label for="questionTagId">Tag *</Label>
                                    <Input
                                        type="select"
                                        name="questionTagId"
                                        id="questionTagId"
                                        value={formData.questionTagId}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                questionTagId: parseInt(
                                                    e.target.value
                                                ),
                                            })
                                        }
                                        required
                                    >
                                        <option value="">Select Tag</option>
                                        {tags.map((tag) => (
                                            <option
                                                key={tag.questionTagId}
                                                value={tag.questionTagId}
                                            >
                                                {tag.questionTagName}
                                            </option>
                                        ))}
                                    </Input>
                                </FormGroup>
                            </Col>
                        </Row>

                        {/* Examples */}
                        <Row>
                            <Col>
                                <h5 className="mt-3">Examples (Optional)</h5>
                                {[1, 2, 3, 4, 5].map((num) => (
                                    <FormGroup key={num}>
                                        <Label for={`example${num}`}>
                                            Example {num}
                                        </Label>
                                        <Input
                                            type="textarea"
                                            name={`questionExample${num}`}
                                            id={`example${num}`}
                                            value={
                                                formData[
                                                    `questionExample${num}`
                                                ]
                                            }
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    [`questionExample${num}`]:
                                                        e.target.value,
                                                })
                                            }
                                            placeholder={`Enter example ${num}`}
                                            rows={2}
                                        />
                                    </FormGroup>
                                ))}
                            </Col>
                        </Row>

                        {/* Options */}
                        <Row>
                            <Col>
                                <h5 className="mt-3">Answer Options</h5>
                                {[1, 2, 3, 4, 5].map((num) => (
                                    <FormGroup key={num}>
                                        <Label for={`option${num}`}>
                                            Option {num}
                                        </Label>
                                        <Input
                                            type="text"
                                            name={`questionOption${num}`}
                                            id={`option${num}`}
                                            value={
                                                formData[`questionOption${num}`]
                                            }
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    [`questionOption${num}`]:
                                                        e.target.value,
                                                })
                                            }
                                            placeholder={`Enter option ${num}`}
                                        />
                                    </FormGroup>
                                ))}
                            </Col>
                        </Row>

                        {/* Answer */}
                        <Row>
                            <Col md={6}>
                                <FormGroup>
                                    <Label for="questionAnswerId">
                                        Correct Answer (Option Number) *
                                    </Label>
                                    <Input
                                        type="number"
                                        name="questionAnswerId"
                                        id="questionAnswerId"
                                        value={formData.questionAnswerId}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                questionAnswerId: parseInt(
                                                    e.target.value
                                                ),
                                            })
                                        }
                                        placeholder="Enter the correct option number (1-5)"
                                        min="1"
                                        max="5"
                                        required
                                    />
                                </FormGroup>
                            </Col>
                            <Col md={6}>
                                <FormGroup>
                                    <Label for="questionAnswerDescription">
                                        Answer Explanation *
                                    </Label>
                                    <Input
                                        type="textarea"
                                        name="questionAnswerDescription"
                                        id="questionAnswerDescription"
                                        value={
                                            formData.questionAnswerDescription
                                        }
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                questionAnswerDescription:
                                                    e.target.value,
                                            })
                                        }
                                        placeholder="Explain why this is the correct answer"
                                        rows={3}
                                        required
                                    />
                                </FormGroup>
                            </Col>
                        </Row>

                        {/* Programming Solutions */}
                        <Row>
                            <Col>
                                <h5 className="mt-3">Programming Solutions</h5>
                                {renderProgrammingAnswers(
                                    formData,
                                    setFormData
                                )}
                            </Col>
                        </Row>
                    </Form>
                </ModalBody>
                <ModalFooter>
                    <Button color="primary" onClick={handleSubmit}>
                        Create Question
                    </Button>
                    <Button color="secondary" onClick={toggleModal}>
                        Cancel
                    </Button>
                </ModalFooter>
            </Modal>

            {/* Edit Modal */}
            <Modal
                isOpen={editModal}
                toggle={toggleEditModal}
                size="xl"
                centered
            >
                <ModalHeader toggle={toggleEditModal}>
                    Edit Question
                </ModalHeader>
                <ModalBody style={{ maxHeight: "70vh", overflowY: "auto" }}>
                    <Form onSubmit={handleUpdate}>
                        <Row>
                            <Col md={6}>
                                <FormGroup>
                                    <Label for="editQuestionDescription">
                                        Question Description *
                                    </Label>
                                    <Input
                                        type="textarea"
                                        name="questionDescription"
                                        id="editQuestionDescription"
                                        value={editFormData.questionDescription}
                                        onChange={(e) =>
                                            setEditFormData({
                                                ...editFormData,
                                                questionDescription:
                                                    e.target.value,
                                            })
                                        }
                                        placeholder="Enter the question description"
                                        rows={4}
                                        required
                                    />
                                </FormGroup>
                            </Col>
                            <Col md={3}>
                                <FormGroup>
                                    <Label for="editQuestionCategoryId">
                                        Category *
                                    </Label>
                                    <Input
                                        type="select"
                                        name="questionCategoryId"
                                        id="editQuestionCategoryId"
                                        value={editFormData.questionCategoryId}
                                        onChange={(e) =>
                                            setEditFormData({
                                                ...editFormData,
                                                questionCategoryId: parseInt(
                                                    e.target.value
                                                ),
                                            })
                                        }
                                        required
                                    >
                                        <option value="">
                                            Select Category
                                        </option>
                                        {categories.map((category) => (
                                            <option
                                                key={
                                                    category.questionCategoryId
                                                }
                                                value={
                                                    category.questionCategoryId
                                                }
                                            >
                                                {category.questionCategoryName}
                                            </option>
                                        ))}
                                    </Input>
                                </FormGroup>
                            </Col>
                            <Col md={3}>
                                <FormGroup>
                                    <Label for="editQuestionTagId">Tag *</Label>
                                    <Input
                                        type="select"
                                        name="questionTagId"
                                        id="editQuestionTagId"
                                        value={editFormData.questionTagId}
                                        onChange={(e) =>
                                            setEditFormData({
                                                ...editFormData,
                                                questionTagId: parseInt(
                                                    e.target.value
                                                ),
                                            })
                                        }
                                        required
                                    >
                                        <option value="">Select Tag</option>
                                        {tags.map((tag) => (
                                            <option
                                                key={tag.questionTagId}
                                                value={tag.questionTagId}
                                            >
                                                {tag.questionTagName}
                                            </option>
                                        ))}
                                    </Input>
                                </FormGroup>
                            </Col>
                        </Row>

                        {/* Examples */}
                        <Row>
                            <Col>
                                <h5 className="mt-3">Examples (Optional)</h5>
                                {[1, 2, 3, 4, 5].map((num) => (
                                    <FormGroup key={num}>
                                        <Label for={`editExample${num}`}>
                                            Example {num}
                                        </Label>
                                        <Input
                                            type="textarea"
                                            name={`questionExample${num}`}
                                            id={`editExample${num}`}
                                            value={
                                                editFormData[
                                                    `questionExample${num}`
                                                ]
                                            }
                                            onChange={(e) =>
                                                setEditFormData({
                                                    ...editFormData,
                                                    [`questionExample${num}`]:
                                                        e.target.value,
                                                })
                                            }
                                            placeholder={`Enter example ${num}`}
                                            rows={2}
                                        />
                                    </FormGroup>
                                ))}
                            </Col>
                        </Row>

                        {/* Options */}
                        <Row>
                            <Col>
                                <h5 className="mt-3">Answer Options</h5>
                                {[1, 2, 3, 4, 5].map((num) => (
                                    <FormGroup key={num}>
                                        <Label for={`editOption${num}`}>
                                            Option {num}
                                        </Label>
                                        <Input
                                            type="text"
                                            name={`questionOption${num}`}
                                            id={`editOption${num}`}
                                            value={
                                                editFormData[
                                                    `questionOption${num}`
                                                ]
                                            }
                                            onChange={(e) =>
                                                setEditFormData({
                                                    ...editFormData,
                                                    [`questionOption${num}`]:
                                                        e.target.value,
                                                })
                                            }
                                            placeholder={`Enter option ${num}`}
                                        />
                                    </FormGroup>
                                ))}
                            </Col>
                        </Row>

                        {/* Answer */}
                        <Row>
                            <Col md={6}>
                                <FormGroup>
                                    <Label for="editQuestionAnswerId">
                                        Correct Answer (Option Number) *
                                    </Label>
                                    <Input
                                        type="number"
                                        name="questionAnswerId"
                                        id="editQuestionAnswerId"
                                        value={editFormData.questionAnswerId}
                                        onChange={(e) =>
                                            setEditFormData({
                                                ...editFormData,
                                                questionAnswerId: parseInt(
                                                    e.target.value
                                                ),
                                            })
                                        }
                                        placeholder="Enter the correct option number (1-5)"
                                        min="1"
                                        max="5"
                                        required
                                    />
                                </FormGroup>
                            </Col>
                            <Col md={6}>
                                <FormGroup>
                                    <Label for="editQuestionAnswerDescription">
                                        Answer Explanation *
                                    </Label>
                                    <Input
                                        type="textarea"
                                        name="questionAnswerDescription"
                                        id="editQuestionAnswerDescription"
                                        value={
                                            editFormData.questionAnswerDescription
                                        }
                                        onChange={(e) =>
                                            setEditFormData({
                                                ...editFormData,
                                                questionAnswerDescription:
                                                    e.target.value,
                                            })
                                        }
                                        placeholder="Explain why this is the correct answer"
                                        rows={3}
                                        required
                                    />
                                </FormGroup>
                            </Col>
                        </Row>

                        {/* Programming Solutions */}
                        <Row>
                            <Col>
                                <h5 className="mt-3">Programming Solutions</h5>
                                {renderProgrammingAnswers(
                                    editFormData,
                                    setEditFormData,
                                    true
                                )}
                            </Col>
                        </Row>
                    </Form>
                </ModalBody>
                <ModalFooter>
                    <Button color="primary" onClick={handleUpdate}>
                        Update Question
                    </Button>
                    <Button color="secondary" onClick={toggleEditModal}>
                        Cancel
                    </Button>
                </ModalFooter>
            </Modal>
        </Container>
    );
};

export default QuestionManager;
