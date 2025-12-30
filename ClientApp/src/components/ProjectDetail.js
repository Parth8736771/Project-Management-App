import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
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
    Badge,
} from "reactstrap";
import axios from "axios";
import { CreateAPIEndPoints, EndPointsName } from "../api";

const ProjectDetail = () => {
    const { workspaceId, projectId } = useParams();
    const navigate = useNavigate();
    const [project, setProject] = useState(null);
    const [modal, setModal] = useState(false);
    const [editProjectModal, setEditProjectModal] = useState(false);
    const [editTaskModal, setEditTaskModal] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        tag: "",
        categoryId: 1,
        priority: 1,
        workspaceId: workspaceId,
        projectId: projectId,
    });
    const [editProjectFormData, setEditProjectFormData] = useState({
        name: "",
        description: "",
        tag: "",
        categoryId: 1,
        priority: 1,
        workspaceId: workspaceId,
        projectId: projectId,
    });
    const [editTaskFormData, setEditTaskFormData] = useState({
        name: "",
        description: "",
        tag: "",
        categoryId: 1,
        priority: 1,
        workspaceId: workspaceId,
        projectId: projectId,
        status: "To Do",
    });
    const [editingTaskId, setEditingTaskId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchProject();
    }, [projectId]);

    const fetchProject = async () => {
        try {
            // const res = await axios.get(`/api/projects/${projectId}`);
            CreateAPIEndPoints(EndPointsName.projects)
                .fetchById(projectId)
                .then((res) => {
                    setProject(res.data);
                    setLoading(false);
                });
        } catch (err) {
            setError("Failed to load project");
            setLoading(false);
        }
    };

    const toggleModal = () => setModal(!modal);
    const toggleEditProjectModal = () => setEditProjectModal(!editProjectModal);
    const toggleEditTaskModal = () => setEditTaskModal(!editTaskModal);

    const handleCreateTask = async () => {
        const pid = parseInt(projectId);
        if (isNaN(pid) || pid <= 0) {
            setError("Invalid project ID. Please check the URL.");
            return;
        }

        try {
            // await axios.post("/api/tasks", {
            //     name: formData.name,
            //     description: formData.description,
            //     projectId: pid,
            //     status: "To Do",
            // });
            CreateAPIEndPoints(EndPointsName.tasks)
                .create(formData)
                .then(() => {
                    setFormData({ name: "", description: "" });
                    toggleModal();
                    fetchProject(); // Refresh to show new task
                })
                .catch((err) => {
                    console.error(err);
                    setError("Failed to create task. Please try again.");
                });
        } catch (err) {
            console.error(err);
            setError("Failed to create task. Please try again.");
        }
    };

    const handleEditProject = async () => {
        try {
            CreateAPIEndPoints(EndPointsName.projects)
                .update(editProjectFormData.id, editProjectFormData)
                .then(() => {
                    toggleEditProjectModal();
                    fetchProject(); // Refresh to show updated project
                })
                .catch((err) => {
                    console.error(err);
                    setError("Failed to update project. Please try again.");
                });
        } catch (err) {
            console.error(err);
            setError("Failed to update project. Please try again.");
        }
    };

    const handleDeleteProject = async () => {
        if (
            window.confirm(
                "Are you sure you want to delete this project? This will also delete all associated tasks."
            )
        ) {
            try {
                CreateAPIEndPoints(EndPointsName.projects)
                    .delete(project.id)
                    .then(() => {
                        navigate("/dashboard"); // Navigate back to dashboard after deletion
                    })
                    .catch((err) => {
                        console.error(err);
                        setError("Failed to delete project. Please try again.");
                    });
            } catch (err) {
                console.error(err);
                setError("Failed to delete project. Please try again.");
            }
        }
    };

    const handleEditTask = async () => {
        try {
            CreateAPIEndPoints(EndPointsName.tasks)
                .update(editTaskFormData.id, editTaskFormData)
                .then(() => {
                    toggleEditTaskModal();
                    fetchProject(); // Refresh to show updated task
                })
                .catch((err) => {
                    console.error(err);
                    setError("Failed to update task. Please try again.");
                });
        } catch (err) {
            console.error(err);
            setError("Failed to update task. Please try again.");
        }
    };

    const handleDeleteTask = async (taskId) => {
        if (window.confirm("Are you sure you want to delete this task?")) {
            try {
                CreateAPIEndPoints(EndPointsName.tasks)
                    .delete(taskId)
                    .then(() => {
                        fetchProject(); // Refresh to remove deleted task
                    })
                    .catch((err) => {
                        console.error(err);
                        setError("Failed to delete task. Please try again.");
                    });
            } catch (err) {
                console.error(err);
                setError("Failed to delete task. Please try again.");
            }
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "To Do":
                return "secondary";
            case "In Progress":
                return "primary";
            case "Done":
                return "success";
            default:
                return "secondary";
        }
    };

    if (loading)
        return (
            <div className="text-center mt-5">
                <h4>Loading...</h4>
            </div>
        );
    if (error)
        return (
            <Alert color="danger" className="mt-3">
                {error}
            </Alert>
        );
    if (!project)
        return (
            <Alert color="warning" className="mt-3">
                Project not found
            </Alert>
        );

    return (
        <Container className="mt-4">
            <Row className="mb-4">
                <Col>
                    <div className="d-flex justify-content-between align-items-center">
                        <div>
                            <h1 className="display-4">{project.name}</h1>
                            <p className="lead">{project.description}</p>
                            <p className="text-muted">
                                <small>
                                    Created:{" "}
                                    {new Date(
                                        project.createdDate
                                    ).toLocaleDateString()}
                                </small>
                            </p>
                        </div>
                        <div>
                            <Button
                                color="success"
                                onClick={toggleModal}
                                className="me-2"
                            >
                                Create New Task
                            </Button>
                            <Button
                                color="warning"
                                onClick={() => {
                                    setEditProjectFormData({
                                        id: project.id,
                                        name: project.name,
                                        description: project.description,
                                        workspaceId: project.workspaceId,
                                        tag: project.tag,
                                        categoryId: project.categoryId,
                                        priority: project.priority,
                                    });
                                    toggleEditProjectModal();
                                }}
                                className="me-2"
                            >
                                Edit Project
                            </Button>
                            <Button
                                color="danger"
                                onClick={handleDeleteProject}
                                className="me-2"
                            >
                                Delete Project
                            </Button>
                            <Button
                                color="outline-secondary"
                                tag={Link}
                                to={`/workspaces/${workspaceId}`}
                            >
                                Back to Workspace
                            </Button>
                        </div>
                    </div>
                </Col>
            </Row>

            <Row>
                <Col>
                    <h3 className="mb-3">
                        Tasks ({project.tasks?.length || 0})
                    </h3>
                    <Row>
                        {project.tasks?.length > 0 ? (
                            project.tasks.map((task) => (
                                <Col
                                    lg={6}
                                    xl={4}
                                    key={task.id}
                                    className="mb-3"
                                >
                                    <Card
                                        className="h-100 shadow-sm"
                                        style={{ cursor: "pointer" }}
                                        onClick={() =>
                                            navigate(
                                                `/workspaces/${workspaceId}/projects/${projectId}/tasks/${task.id}`
                                            )
                                        }
                                    >
                                        <CardBody className="d-flex flex-column">
                                            <div className="d-flex justify-content-between align-items-start mb-2">
                                                <CardTitle
                                                    tag="h5"
                                                    className="mb-0 flex-grow-1"
                                                >
                                                    {task.name}
                                                </CardTitle>
                                                <Badge
                                                    color={getStatusColor(
                                                        task.status
                                                    )}
                                                    className="ms-2"
                                                >
                                                    {task.status}
                                                </Badge>
                                            </div>
                                            <CardText className="flex-grow-1">
                                                {task.description}
                                            </CardText>
                                            <div className="mt-auto">
                                                <div className="d-flex justify-content-between align-items-center">
                                                    <small className="text-muted">
                                                        Created:{" "}
                                                        {new Date(
                                                            task.createdDate
                                                        ).toLocaleDateString()}
                                                    </small>
                                                    <div>
                                                        <Button
                                                            color="outline-warning"
                                                            size="sm"
                                                            onClick={() => {
                                                                setEditTaskFormData(
                                                                    {
                                                                        id: task.id,
                                                                        name: task.name,
                                                                        description:
                                                                            task.description,
                                                                        status: task.status,
                                                                        projectId:
                                                                            task.projectId,
                                                                    }
                                                                );
                                                                toggleEditTaskModal();
                                                            }}
                                                            className="me-1"
                                                        >
                                                            Edit
                                                        </Button>
                                                        <Button
                                                            color="outline-danger"
                                                            size="sm"
                                                            onClick={() =>
                                                                handleDeleteTask(
                                                                    task.id
                                                                )
                                                            }
                                                        >
                                                            Delete
                                                        </Button>
                                                    </div>
                                                </div>
                                            </div>
                                        </CardBody>
                                    </Card>
                                </Col>
                            ))
                        ) : (
                            <Col>
                                <Alert color="info" className="text-center">
                                    No tasks found. Create your first task to
                                    get started!
                                </Alert>
                            </Col>
                        )}
                    </Row>
                </Col>
            </Row>

            <Modal isOpen={modal} toggle={toggleModal} centered>
                <ModalHeader
                    toggle={toggleModal}
                    className="bg-primary text-white"
                >
                    Create New Task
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
                                placeholder='Use tags like "quiz", "coding", "design", "assessment" to enable specific project buttons'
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
                    </Form>{" "}
                </ModalBody>
                <ModalFooter>
                    <Button
                        color="primary"
                        onClick={handleCreateTask}
                        disabled={!formData.name.trim()}
                    >
                        Create Task
                    </Button>
                    <Button color="secondary" onClick={toggleModal}>
                        Cancel
                    </Button>
                </ModalFooter>
            </Modal>

            {/* Edit Project Modal */}
            <Modal
                isOpen={editProjectModal}
                toggle={toggleEditProjectModal}
                centered
            >
                <ModalHeader toggle={toggleEditProjectModal}>
                    Edit Project
                </ModalHeader>
                <ModalBody>
                    <Form>
                        <FormGroup>
                            <Label for="editProjectName">Project Name</Label>
                            <Input
                                type="text"
                                name="name"
                                id="editProjectName"
                                value={editProjectFormData.name}
                                onChange={(e) =>
                                    setEditProjectFormData({
                                        ...editProjectFormData,
                                        name: e.target.value,
                                    })
                                }
                                placeholder="Enter project name"
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="editProjectDescription">
                                Description
                            </Label>
                            <Input
                                type="textarea"
                                name="description"
                                id="editProjectDescription"
                                value={editProjectFormData.description}
                                onChange={(e) =>
                                    setEditProjectFormData({
                                        ...editProjectFormData,
                                        description: e.target.value,
                                    })
                                }
                                placeholder="Enter project description"
                                rows={3}
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="editProjectTag">Tag</Label>
                            <Input
                                type="textarea"
                                name="tag"
                                id="editProjectTag"
                                value={editProjectFormData.tag}
                                onChange={(e) =>
                                    setEditProjectFormData({
                                        ...editProjectFormData,
                                        tag: e.target.value,
                                    })
                                }
                                placeholder="Enter project Tag"
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="editProjectCategoryId">Category</Label>
                            <Input
                                type="number"
                                name="categoryId"
                                id="editProjectCategoryId"
                                value={editProjectFormData.categoryId}
                                onChange={(e) =>
                                    setEditProjectFormData({
                                        ...editProjectFormData,
                                        categoryId: e.target.value,
                                    })
                                }
                                placeholder="Enter project categoryId"
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="editProjectPriority">Priority</Label>
                            <Input
                                type="number"
                                name="priority"
                                id="editProjectPriority"
                                value={editProjectFormData.priority}
                                onChange={(e) =>
                                    setEditProjectFormData({
                                        ...editProjectFormData,
                                        priority: e.target.value,
                                    })
                                }
                                placeholder="Enter project Priority"
                            />
                        </FormGroup>
                    </Form>
                </ModalBody>
                <ModalFooter>
                    <Button
                        color="primary"
                        onClick={handleEditProject}
                        disabled={!editProjectFormData.name.trim()}
                    >
                        Update Project
                    </Button>
                    <Button color="secondary" onClick={toggleEditProjectModal}>
                        Cancel
                    </Button>
                </ModalFooter>
            </Modal>

            {/* Edit Task Modal */}
            <Modal isOpen={editTaskModal} toggle={toggleEditTaskModal} centered>
                <ModalHeader toggle={toggleEditTaskModal}>
                    Edit Task
                </ModalHeader>
                <ModalBody>
                    <Form>
                        <FormGroup>
                            <Label for="editTaskName">Task Name</Label>
                            <Input
                                type="text"
                                name="name"
                                id="editTaskName"
                                value={editTaskFormData.name}
                                onChange={(e) =>
                                    setEditTaskFormData({
                                        ...editTaskFormData,
                                        name: e.target.value,
                                    })
                                }
                                placeholder="Enter task name"
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="editTaskDescription">Description</Label>
                            <Input
                                type="textarea"
                                name="description"
                                id="editTaskDescription"
                                value={editTaskFormData.description}
                                onChange={(e) =>
                                    setEditTaskFormData({
                                        ...editTaskFormData,
                                        description: e.target.value,
                                    })
                                }
                                placeholder="Enter task description"
                                rows={3}
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="editTaskStatus">Status</Label>
                            <Input
                                type="select"
                                name="status"
                                id="editTaskStatus"
                                value={editTaskFormData.status}
                                onChange={(e) =>
                                    setEditTaskFormData({
                                        ...editTaskFormData,
                                        status: e.target.value,
                                    })
                                }
                            >
                                <option value="To Do">To Do</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Done">Done</option>
                            </Input>
                        </FormGroup>
                        <FormGroup>
                            <Label for="editTaskTag">Tag</Label>
                            <Input
                                type="textarea"
                                name="tag"
                                id="editTaskTag"
                                value={editTaskFormData.tag}
                                onChange={(e) =>
                                    setEditTaskFormData({
                                        ...editTaskFormData,
                                        tag: e.target.value,
                                    })
                                }
                                placeholder='Use tags like "quiz", "coding", "design", "assessment" to enable specific project buttons'
                                rows={3}
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="editTaskCategory">Category</Label>
                            <Input
                                type="textarea"
                                name="category"
                                id="editTaskCategory"
                                value={editTaskFormData.category}
                                onChange={(e) =>
                                    setEditTaskFormData({
                                        ...editTaskFormData,
                                        category: e.target.value,
                                    })
                                }
                                placeholder="Enter task category"
                                rows={3}
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="editTaskPriority">Priority</Label>
                            <Input
                                type="textarea"
                                name="priority"
                                id="editTaskPriority"
                                value={editTaskFormData.priority}
                                onChange={(e) =>
                                    setEditTaskFormData({
                                        ...editTaskFormData,
                                        priority: e.target.value,
                                    })
                                }
                                placeholder="Enter task priority"
                                rows={3}
                            />
                        </FormGroup>
                    </Form>
                </ModalBody>
                <ModalFooter>
                    <Button
                        color="primary"
                        onClick={handleEditTask}
                        disabled={!editTaskFormData.name.trim()}
                    >
                        Update Task
                    </Button>
                    <Button color="secondary" onClick={toggleEditTaskModal}>
                        Cancel
                    </Button>
                </ModalFooter>
            </Modal>
        </Container>
    );
};

export default ProjectDetail;
