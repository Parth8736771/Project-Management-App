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
} from "reactstrap";
import { CreateAPIEndPoints, EndPointsName } from "../api";

const QuestionCategoryManager = () => {
    const [categories, setCategories] = useState([]);
    const [modal, setModal] = useState(false);
    const [editModal, setEditModal] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [formData, setFormData] = useState({
        questionCategoryName: "",
        questionCategoryDescription: "",
    });
    const [editFormData, setEditFormData] = useState({
        questionCategoryId: 0,
        questionCategoryName: "",
        questionCategoryDescription: "",
    });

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

    const toggleModal = () => setModal(!modal);
    const toggleEditModal = () => setEditModal(!editModal);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await CreateAPIEndPoints(EndPointsName.questionCategories).create(
                formData
            );
            setFormData({
                questionCategoryName: "",
                questionCategoryDescription: "",
            });
            toggleModal();
            fetchCategories();
        } catch (err) {
            console.error(err);
            setError("Failed to create question category. Please try again.");
        }
    };

    const handleEdit = (category) => {
        setEditFormData({
            questionCategoryId: category.questionCategoryId,
            questionCategoryName: category.questionCategoryName,
            questionCategoryDescription: category.questionCategoryDescription,
        });
        toggleEditModal();
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await CreateAPIEndPoints(EndPointsName.questionCategories).update(
                editFormData.questionCategoryId,
                editFormData
            );
            toggleEditModal();
            fetchCategories();
        } catch (err) {
            console.error(err);
            setError("Failed to update question category. Please try again.");
        }
    };

    const handleDelete = async (id) => {
        if (
            window.confirm(
                "Are you sure you want to delete this question category?"
            )
        ) {
            try {
                await CreateAPIEndPoints(
                    EndPointsName.questionCategories
                ).delete(id);
                fetchCategories();
            } catch (err) {
                console.error(err);
                setError(
                    "Failed to delete question category. Please try again."
                );
            }
        }
    };

    if (loading) {
        return (
            <Container className="mt-4">
                <div className="text-center mt-5">
                    <h4>Loading question categories...</h4>
                </div>
            </Container>
        );
    }

    return (
        <Container className="mt-4">
            <Row className="mb-4">
                <Col>
                    <div className="d-flex justify-content-between align-items-center">
                        <h1 className="display-4">Question Categories</h1>
                        <Button color="primary" onClick={toggleModal}>
                            Add New Category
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
                                        <th>Name</th>
                                        <th>Description</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {categories.map((category) => (
                                        <tr key={category.questionCategoryId}>
                                            <td>
                                                {category.questionCategoryId}
                                            </td>
                                            <td>
                                                {category.questionCategoryName}
                                            </td>
                                            <td>
                                                {
                                                    category.questionCategoryDescription
                                                }
                                            </td>
                                            <td>
                                                <Button
                                                    color="warning"
                                                    size="sm"
                                                    className="me-2"
                                                    onClick={() =>
                                                        handleEdit(category)
                                                    }
                                                >
                                                    Edit
                                                </Button>
                                                <Button
                                                    color="danger"
                                                    size="sm"
                                                    onClick={() =>
                                                        handleDelete(
                                                            category.questionCategoryId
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
            <Modal isOpen={modal} toggle={toggleModal} centered>
                <ModalHeader toggle={toggleModal}>
                    Add New Question Category
                </ModalHeader>
                <ModalBody>
                    <Form onSubmit={handleSubmit}>
                        <FormGroup>
                            <Label for="categoryName">Category Name</Label>
                            <Input
                                type="text"
                                name="questionCategoryName"
                                id="categoryName"
                                value={formData.questionCategoryName}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        questionCategoryName: e.target.value,
                                    })
                                }
                                placeholder="Enter category name"
                                required
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="categoryDescription">Description</Label>
                            <Input
                                type="textarea"
                                name="questionCategoryDescription"
                                id="categoryDescription"
                                value={formData.questionCategoryDescription}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        questionCategoryDescription:
                                            e.target.value,
                                    })
                                }
                                placeholder="Enter category description"
                                rows={3}
                            />
                        </FormGroup>
                    </Form>
                </ModalBody>
                <ModalFooter>
                    <Button color="primary" onClick={handleSubmit}>
                        Create Category
                    </Button>
                    <Button color="secondary" onClick={toggleModal}>
                        Cancel
                    </Button>
                </ModalFooter>
            </Modal>

            {/* Edit Modal */}
            <Modal isOpen={editModal} toggle={toggleEditModal} centered>
                <ModalHeader toggle={toggleEditModal}>
                    Edit Question Category
                </ModalHeader>
                <ModalBody>
                    <Form onSubmit={handleUpdate}>
                        <FormGroup>
                            <Label for="editCategoryName">Category Name</Label>
                            <Input
                                type="text"
                                name="questionCategoryName"
                                id="editCategoryName"
                                value={editFormData.questionCategoryName}
                                onChange={(e) =>
                                    setEditFormData({
                                        ...editFormData,
                                        questionCategoryName: e.target.value,
                                    })
                                }
                                placeholder="Enter category name"
                                required
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="editCategoryDescription">
                                Description
                            </Label>
                            <Input
                                type="textarea"
                                name="questionCategoryDescription"
                                id="editCategoryDescription"
                                value={editFormData.questionCategoryDescription}
                                onChange={(e) =>
                                    setEditFormData({
                                        ...editFormData,
                                        questionCategoryDescription:
                                            e.target.value,
                                    })
                                }
                                placeholder="Enter category description"
                                rows={3}
                            />
                        </FormGroup>
                    </Form>
                </ModalBody>
                <ModalFooter>
                    <Button color="primary" onClick={handleUpdate}>
                        Update Category
                    </Button>
                    <Button color="secondary" onClick={toggleEditModal}>
                        Cancel
                    </Button>
                </ModalFooter>
            </Modal>
        </Container>
    );
};

export default QuestionCategoryManager;
