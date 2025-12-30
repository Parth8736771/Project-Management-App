import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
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
} from "reactstrap";
import axios from "axios";
import { CreateAPIEndPoints, EndPointsName } from "../api";

const WorkspaceDetail = () => {
    const { id } = useParams();
    const [workspace, setWorkspace] = useState(null);
    const [modal, setModal] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        tag: "",
        categoryId: 1,
        priority: 1,
        workspaceId: id,
        projectId: 0,
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editModal, setEditModal] = useState(false);
    const [editFormData, setEditFormData] = useState({
        name: "",
        description: "",
        tag: "",
        categoryId: 1,
        priority: 1,
        workspaceId: id,
        projectId: 0,
    });
    const [editProjectModal, setEditProjectModal] = useState(false);
    const [editProjectFormData, setEditProjectFormData] = useState({
        name: "",
        description: "",
        tag: "",
        categoryId: 1,
        priority: 1,
        workspaceId: id,
        projectId: 0,
    });
    const [editingProjectId, setEditingProjectId] = useState(null);

    useEffect(() => {
        fetchWorkspace();
    }, [id]);

    const fetchWorkspace = async () => {
        try {
            // const res = await axios.get(`/api/workspaces/${id}`);
            CreateAPIEndPoints(EndPointsName.workspaces)
                .fetchById(id)
                .then((res) => {
                    // console.log(res.data);

                    setWorkspace(res.data);
                    setLoading(false);
                });
        } catch (err) {
            setError("Failed to load workspace");
            setLoading(false);
        }
    };

    const toggleModal = () => setModal(!modal);
    const toggleEditModal = () => setEditModal(!editModal);
    const toggleEditProjectModal = () => setEditProjectModal(!editProjectModal);

    const handleEditWorkspace = () => {
        setEditFormData({
            name: workspace.name,
            description: workspace.description,
            tag: workspace.tag,
            categoryId: workspace.categoryId,
            priority: workspace.priority,
        });
        setEditModal(true);
    };

    const handleUpdateWorkspace = async () => {
        try {
            await axios.put(`/api/workspaces/${id}`, editFormData);
            setEditModal(false);
            fetchWorkspace();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeleteWorkspace = async () => {
        if (window.confirm("Are you sure you want to delete this workspace?")) {
            try {
                await axios.delete(`/api/workspaces/${id}`);
                window.location.href = "/dashboard";
            } catch (err) {
                console.error(err);
            }
        }
    };

    const handleEditProject = (project) => {
        setEditProjectFormData({
            name: project.name,
            description: project.description,
            tag: project.tag,
            categoryId: project.categoryId,
            priority: project.priority,
        });
        setEditingProjectId(project.id);
        setEditProjectModal(true);
    };

    const handleUpdateProject = async () => {
        try {
            await axios.put(
                `/api/projects/${editingProjectId}`,
                editProjectFormData
            );
            setEditProjectModal(false);
            fetchWorkspace();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeleteProject = async (projectId) => {
        if (window.confirm("Are you sure you want to delete this project?")) {
            try {
                await axios.delete(`/api/projects/${projectId}`);
                fetchWorkspace();
            } catch (err) {
                console.error(err);
            }
        }
    };

    const handleCreateProject = async () => {
        try {
            // await axios.post("/api/projects", {
            //     ...formData,
            //     workspaceId: parseInt(id),
            // console.log("2", formData);

            CreateAPIEndPoints(EndPointsName.projects)
                .create(formData)
                .then(() => {
                    setFormData({
                        name: "",
                        description: "",
                        tag: "",
                        categoryId: 1,
                        priority: 1,
                        workspaceId: id,
                        projectId: 0,
                    });
                    toggleModal();
                    fetchWorkspace(); // Refresh to show new project
                })
                .catch((err) => {
                    console.error(err);
                });
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <Alert color="danger">{error}</Alert>;
    if (!workspace) return <Alert color="warning">Workspace not found</Alert>;

    return (
        <Container>
            <Row className="mb-4">
                <Col>
                    <div className="d-flex justify-content-between align-items-center">
                        <div>
                            <h1>{workspace.name}</h1>
                            <p>{workspace.description}</p>
                            <p>
                                <small>
                                    Created:{" "}
                                    {new Date(
                                        workspace.createdDate
                                    ).toLocaleDateString()}
                                </small>
                            </p>
                        </div>
                        <div>
                            <Button color="primary" onClick={toggleModal}>
                                Create New Project
                            </Button>
                            <Button
                                color="warning"
                                className="ms-2"
                                onClick={handleEditWorkspace}
                            >
                                Edit Workspace
                            </Button>
                            <Button
                                color="danger"
                                className="ms-2"
                                onClick={handleDeleteWorkspace}
                            >
                                Delete Workspace
                            </Button>
                            <Button
                                color="secondary"
                                className="ms-2"
                                tag={Link}
                                to="/dashboard"
                            >
                                Back to Dashboard
                            </Button>
                        </div>
                    </div>
                </Col>
            </Row>
            <Row>
                <Col>
                    <h3>Projects</h3>
                    <Row>
                        {workspace.projects?.map((project) => (
                            <Col md={4} key={project.id} className="mb-3">
                                <Card
                                    tag={Link}
                                    to={`/workspaces/${workspace.id}/projects/${project.id}`}
                                    style={{
                                        textDecoration: "none",
                                        color: "inherit",
                                        cursor: "pointer",
                                    }}
                                >
                                    <CardBody>
                                        <CardTitle tag="h5">
                                            {project.name}
                                        </CardTitle>
                                        <CardText>
                                            {project.description}
                                        </CardText>
                                        <CardText>
                                            <small className="text-muted">
                                                Created:{" "}
                                                {new Date(
                                                    project.createdDate
                                                ).toLocaleDateString()}
                                            </small>
                                        </CardText>
                                        <div className="d-flex justify-content-between">
                                            <Button
                                                size="sm"
                                                color="primary"
                                                tag={Link}
                                                to={`/workspaces/${workspace.id}/projects/${project.id}`}
                                            >
                                                View
                                            </Button>
                                            {/* <Button
                                                size="sm"
                                                color="warning"
                                                onClick={() =>
                                                    handleEditProject(project)
                                                }
                                            >
                                                Edit
                                            </Button> */}
                                            <Button
                                                size="sm"
                                                color="danger"
                                                onClick={() =>
                                                    handleDeleteProject(
                                                        project.id
                                                    )
                                                }
                                            >
                                                Delete
                                            </Button>
                                        </div>
                                    </CardBody>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Col>
            </Row>

            <Modal isOpen={modal} toggle={toggleModal}>
                <ModalHeader toggle={toggleModal}>
                    Create New Project
                </ModalHeader>
                <ModalBody>
                    <Form>
                        <FormGroup>
                            <Label for="name">Name</Label>
                            <Input
                                type="text"
                                name="name"
                                id="name"
                                value={formData.name}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        name: e.target.value,
                                    })
                                }
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="description">Description</Label>
                            <Input
                                type="textarea"
                                name="description"
                                id="description"
                                value={formData.description}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        description: e.target.value,
                                    })
                                }
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="tag">Tag</Label>
                            <Input
                                type="textarea"
                                name="tag"
                                id="tag"
                                value={formData.tag}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        tag: e.target.value,
                                    })
                                }
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="categoryId">Category</Label>
                            <Input
                                type="number"
                                name="categoryId"
                                id="categoryId"
                                value={formData.categoryId}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        categoryId: e.target.value,
                                    })
                                }
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="priority">Priority</Label>
                            <Input
                                type="number"
                                name="priority"
                                id="priority"
                                value={formData.priority}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        priority: e.target.value,
                                    })
                                }
                            />
                        </FormGroup>
                    </Form>
                </ModalBody>
                <ModalFooter>
                    <Button color="primary" onClick={handleCreateProject}>
                        Create
                    </Button>
                    <Button color="secondary" onClick={toggleModal}>
                        Cancel
                    </Button>
                </ModalFooter>
            </Modal>

            <Modal isOpen={editProjectModal} toggle={toggleEditProjectModal}>
                <ModalHeader toggle={toggleEditProjectModal}>
                    Edit Project
                </ModalHeader>
                <ModalBody>
                    <Form>
                        <FormGroup>
                            <Label for="edit-project-name">Name</Label>
                            <Input
                                type="text"
                                name="name"
                                id="edit-project-name"
                                value={editProjectFormData.name}
                                onChange={(e) =>
                                    setEditProjectFormData({
                                        ...editProjectFormData,
                                        name: e.target.value,
                                    })
                                }
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="edit-project-description">
                                Description
                            </Label>
                            <Input
                                type="textarea"
                                name="description"
                                id="edit-project-description"
                                value={editProjectFormData.description}
                                onChange={(e) =>
                                    setEditProjectFormData({
                                        ...editProjectFormData,
                                        description: e.target.value,
                                    })
                                }
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="edit-project-tag">Tag</Label>
                            <Input
                                type="textarea"
                                name="tag"
                                id="edit-project-tag"
                                value={editProjectFormData.tag}
                                onChange={(e) =>
                                    setEditProjectFormData({
                                        ...editProjectFormData,
                                        tag: e.target.value,
                                    })
                                }
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="edit-project-categoryId">
                                Category
                            </Label>
                            <Input
                                type="number"
                                name="categoryId"
                                id="edit-project-categoryId"
                                value={editProjectFormData.categoryId}
                                onChange={(e) =>
                                    setEditProjectFormData({
                                        ...editProjectFormData,
                                        categoryId: e.target.value,
                                    })
                                }
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="edit-project-priority">Priority</Label>
                            <Input
                                type="number"
                                name="priority"
                                id="edit-project-priority"
                                value={editProjectFormData.priority}
                                onChange={(e) =>
                                    setEditProjectFormData({
                                        ...editProjectFormData,
                                        priority: e.target.value,
                                    })
                                }
                            />
                        </FormGroup>
                    </Form>
                </ModalBody>
                <ModalFooter>
                    <Button color="primary" onClick={handleUpdateProject}>
                        Update
                    </Button>
                    <Button color="secondary" onClick={toggleEditProjectModal}>
                        Cancel
                    </Button>
                </ModalFooter>
            </Modal>

            <Modal isOpen={editModal} toggle={toggleEditModal}>
                <ModalHeader toggle={toggleEditModal}>
                    Edit Workspace
                </ModalHeader>
                <ModalBody>
                    <Form>
                        <FormGroup>
                            <Label for="edit-name">Name</Label>
                            <Input
                                type="text"
                                name="name"
                                id="edit-name"
                                value={editFormData.name}
                                onChange={(e) =>
                                    setEditFormData({
                                        ...editFormData,
                                        name: e.target.value,
                                    })
                                }
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="edit-description">Description</Label>
                            <Input
                                type="textarea"
                                name="description"
                                id="edit-description"
                                value={editFormData.description}
                                onChange={(e) =>
                                    setEditFormData({
                                        ...editFormData,
                                        description: e.target.value,
                                    })
                                }
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="edit-tag">Tag</Label>
                            <Input
                                type="textarea"
                                name="tag"
                                id="edit-tag"
                                value={editFormData.tag}
                                onChange={(e) =>
                                    setEditFormData({
                                        ...editFormData,
                                        tag: e.target.value,
                                    })
                                }
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="edit-category">Category</Label>
                            <Input
                                type="textarea"
                                name="category"
                                id="edit-category"
                                value={editFormData.category}
                                onChange={(e) =>
                                    setEditFormData({
                                        ...editFormData,
                                        category: e.target.value,
                                    })
                                }
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="edit-priority">Priority</Label>
                            <Input
                                type="textarea"
                                name="priority"
                                id="edit-priority"
                                value={editFormData.priority}
                                onChange={(e) =>
                                    setEditFormData({
                                        ...editFormData,
                                        priority: e.target.value,
                                    })
                                }
                            />
                        </FormGroup>
                    </Form>
                </ModalBody>
                <ModalFooter>
                    <Button color="primary" onClick={handleUpdateWorkspace}>
                        Update
                    </Button>
                    <Button color="secondary" onClick={toggleEditModal}>
                        Cancel
                    </Button>
                </ModalFooter>
            </Modal>
        </Container>
    );
};

export default WorkspaceDetail;
