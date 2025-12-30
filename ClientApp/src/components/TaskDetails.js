import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
    Container,
    Row,
    Col,
    Button,
    Card,
    CardBody,
    CardTitle,
    CardText,
    Alert,
    Badge,
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Form,
    FormGroup,
    Label,
    Input,
} from "reactstrap";
import { CreateAPIEndPoints, EndPointsName } from "../api";

const TaskDetails = () => {
    const { workspaceId, projectId, taskId } = useParams();
    const navigate = useNavigate();
    const [task, setTask] = useState(null);
    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editModal, setEditModal] = useState(false);
    const [editFormData, setEditFormData] = useState({
        name: "",
        description: "",
        tag: "",
        categoryId: 1,
        priority: 1,
        status: "To Do",
    });

    useEffect(() => {
        fetchTaskDetails();
    }, [taskId]);

    const fetchTaskDetails = async () => {
        try {
            const [taskRes, projectRes] = await Promise.all([
                CreateAPIEndPoints(EndPointsName.tasks).fetchById(taskId),
                CreateAPIEndPoints(EndPointsName.projects).fetchById(projectId),
            ]);
            setTask(taskRes.data);
            setProject(projectRes.data);
            setEditFormData({
                name: taskRes.data.name,
                description: taskRes.data.description,
                tag: taskRes.data.tag,
                categoryId: taskRes.data.categoryId,
                priority: taskRes.data.priority,
                status: taskRes.data.status,
            });
            setLoading(false);
        } catch (err) {
            console.error(err);
            setError("Failed to load task details");
            setLoading(false);
        }
    };

    const toggleEditModal = () => setEditModal(!editModal);

    const handleEditTask = async () => {
        try {
            await CreateAPIEndPoints(EndPointsName.tasks).update(
                taskId,
                editFormData
            );
            setTask({ ...task, ...editFormData });
            toggleEditModal();
        } catch (err) {
            console.error(err);
            setError("Failed to update task");
        }
    };

    const handleDeleteTask = async () => {
        if (window.confirm("Are you sure you want to delete this task?")) {
            try {
                await CreateAPIEndPoints(EndPointsName.tasks).delete(taskId);
                navigate(`/workspaces/${workspaceId}/projects/${projectId}`);
            } catch (err) {
                console.error(err);
                setError("Failed to delete task");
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

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 1:
                return "success"; // Low
            case 2:
                return "warning"; // Medium
            case 3:
                return "danger"; // High
            default:
                return "secondary";
        }
    };

    const getPriorityText = (priority) => {
        switch (priority) {
            case 1:
                return "Low";
            case 2:
                return "Medium";
            case 3:
                return "High";
            default:
                return "Unknown";
        }
    };

    // Define project buttons based on task type or configuration
    const getProjectButtons = (task) => {
        const buttons = [];

        // Only include Quiz App button for tasks tagged with "quiz" or "assessment"
        if (
            task.tag &&
            (task.tag.toLowerCase().includes("quiz") ||
                task.tag.toLowerCase().includes("assessment"))
        ) {
            buttons.push({
                label: "Quiz App",
                color: "primary",
                icon: "🎯",
                onClick: () =>
                    navigate(
                        `/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}/quiz`
                    ),
                description: "Take the quiz for this task",
            });
        }

        // You can add logic here to include different buttons based on task properties
        // For example, based on task.categoryId, task.tag, or other properties

        // Example: Add different buttons for different task types
        if (task.tag && task.tag.toLowerCase().includes("coding")) {
            buttons.push({
                label: "Code Editor",
                color: "success",
                icon: "💻",
                onClick: () =>
                    navigate(
                        `/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}/code-editor`
                    ),
                description: "Open code editor for this task",
            });
        }

        if (task.tag && task.tag.toLowerCase().includes("design")) {
            buttons.push({
                label: "Design Tool",
                color: "info",
                icon: "🎨",
                onClick: () =>
                    navigate(
                        `/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}/design-tool`
                    ),
                description: "Open design tool for this task",
            });
        }

        // Add more conditional buttons as needed

        return buttons;
    };

    if (loading) {
        return (
            <Container className="mt-4">
                <div className="text-center mt-5">
                    <h4>Loading task details...</h4>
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

    if (!task || !project) {
        return (
            <Container className="mt-4">
                <Alert color="warning" className="mt-3">
                    Task or project not found
                </Alert>
            </Container>
        );
    }

    const projectButtons = getProjectButtons(task);

    return (
        <Container className="mt-4">
            {/* Header */}
            <Row className="mb-4">
                <Col>
                    <div className="d-flex justify-content-between align-items-center">
                        <div>
                            <nav aria-label="breadcrumb">
                                <ol className="breadcrumb">
                                    <li className="breadcrumb-item">
                                        <Link to={`/workspaces/${workspaceId}`}>
                                            Workspace
                                        </Link>
                                    </li>
                                    <li className="breadcrumb-item">
                                        <Link
                                            to={`/workspaces/${workspaceId}/projects/${projectId}`}
                                        >
                                            {project.name}
                                        </Link>
                                    </li>
                                    <li
                                        className="breadcrumb-item active"
                                        aria-current="page"
                                    >
                                        {task.name}
                                    </li>
                                </ol>
                            </nav>
                            <h1 className="display-4">{task.name}</h1>
                            <div className="d-flex gap-2 mb-3">
                                <Badge
                                    color={getStatusColor(task.status)}
                                    className="fs-6"
                                >
                                    {task.status}
                                </Badge>
                                <Badge
                                    color={getPriorityColor(task.priority)}
                                    className="fs-6"
                                >
                                    Priority: {getPriorityText(task.priority)}
                                </Badge>
                                {task.tag && (
                                    <Badge
                                        color="light"
                                        className="text-dark fs-6"
                                    >
                                        {task.tag}
                                    </Badge>
                                )}
                            </div>
                        </div>
                        <div>
                            <Button
                                color="warning"
                                onClick={toggleEditModal}
                                className="me-2"
                            >
                                Edit Task
                            </Button>
                            <Button
                                color="danger"
                                onClick={handleDeleteTask}
                                className="me-2"
                            >
                                Delete Task
                            </Button>
                            <Button
                                color="outline-secondary"
                                tag={Link}
                                to={`/workspaces/${workspaceId}/projects/${projectId}`}
                            >
                                Back to Project
                            </Button>
                        </div>
                    </div>
                </Col>
            </Row>

            {/* Task Details */}
            <Row className="mb-4">
                <Col lg={8}>
                    <Card>
                        <CardBody>
                            <CardTitle tag="h4">Task Details</CardTitle>
                            <CardText className="lead">
                                {task.description}
                            </CardText>

                            <hr />

                            <Row>
                                <Col md={6}>
                                    <h6>Project Information</h6>
                                    <p>
                                        <strong>Project:</strong> {project.name}
                                    </p>
                                    <p>
                                        <strong>Project Description:</strong>{" "}
                                        {project.description}
                                    </p>
                                </Col>
                                <Col md={6}>
                                    <h6>Task Information</h6>
                                    <p>
                                        <strong>Created:</strong>{" "}
                                        {new Date(
                                            task.createdDate
                                        ).toLocaleDateString()}
                                    </p>
                                    <p>
                                        <strong>Last Updated:</strong>{" "}
                                        {new Date(
                                            task.updatedDate || task.createdDate
                                        ).toLocaleDateString()}
                                    </p>
                                    <p>
                                        <strong>Category ID:</strong>{" "}
                                        {task.categoryId}
                                    </p>
                                </Col>
                            </Row>
                        </CardBody>
                    </Card>
                </Col>

                <Col lg={4}>
                    <Card>
                        <CardBody>
                            <CardTitle tag="h4">Project Actions</CardTitle>
                            <CardText>
                                Choose an action to work on this task:
                            </CardText>

                            <div className="d-grid gap-2">
                                {projectButtons.map((button, index) => (
                                    <Button
                                        key={index}
                                        color={button.color}
                                        size="lg"
                                        onClick={button.onClick}
                                        className="d-flex align-items-center justify-content-start"
                                        title={button.description}
                                    >
                                        <span className="me-2">
                                            {button.icon}
                                        </span>
                                        {button.label}
                                    </Button>
                                ))}
                            </div>

                            <hr />

                            <div className="text-muted small">
                                <p>
                                    <strong>💡 Tip:</strong> Different tasks can
                                    have different project buttons based on
                                    their tags and categories.
                                </p>
                                <p>
                                    <strong>🎯 Quiz:</strong> Only tasks tagged
                                    with "quiz" or "assessment" will show the
                                    Quiz App button.
                                </p>
                                <p>
                                    <strong>💻 Code:</strong> Tasks tagged with
                                    "coding" show the Code Editor button.
                                </p>
                                <p>
                                    <strong>🎨 Design:</strong> Tasks tagged
                                    with "design" show the Design Tool button.
                                </p>
                                <p>
                                    <strong>🏷️ Tags:</strong> Edit task tags to
                                    control which project buttons appear.
                                </p>
                            </div>
                        </CardBody>
                    </Card>
                </Col>
            </Row>

            {/* Edit Task Modal */}
            <Modal isOpen={editModal} toggle={toggleEditModal} centered>
                <ModalHeader toggle={toggleEditModal}>Edit Task</ModalHeader>
                <ModalBody>
                    <Form>
                        <FormGroup>
                            <Label for="editTaskName">Task Name</Label>
                            <Input
                                type="text"
                                name="name"
                                id="editTaskName"
                                value={editFormData.name}
                                onChange={(e) =>
                                    setEditFormData({
                                        ...editFormData,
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
                                value={editFormData.description}
                                onChange={(e) =>
                                    setEditFormData({
                                        ...editFormData,
                                        description: e.target.value,
                                    })
                                }
                                placeholder="Enter task description"
                                rows={3}
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="editTaskTag">Tag</Label>
                            <Input
                                type="text"
                                name="tag"
                                id="editTaskTag"
                                value={editFormData.tag}
                                onChange={(e) =>
                                    setEditFormData({
                                        ...editFormData,
                                        tag: e.target.value,
                                    })
                                }
                                placeholder='Enter task tag (e.g., "quiz", "coding", "design", "assessment")'
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="editTaskStatus">Status</Label>
                            <Input
                                type="select"
                                name="status"
                                id="editTaskStatus"
                                value={editFormData.status}
                                onChange={(e) =>
                                    setEditFormData({
                                        ...editFormData,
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
                            <Label for="editTaskCategoryId">Category</Label>
                            <Input
                                type="number"
                                name="categoryId"
                                id="editTaskCategoryId"
                                value={editFormData.categoryId}
                                onChange={(e) =>
                                    setEditFormData({
                                        ...editFormData,
                                        categoryId: parseInt(e.target.value),
                                    })
                                }
                                placeholder="Enter category ID"
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="editTaskPriority">Priority</Label>
                            <Input
                                type="select"
                                name="priority"
                                id="editTaskPriority"
                                value={editFormData.priority}
                                onChange={(e) =>
                                    setEditFormData({
                                        ...editFormData,
                                        priority: parseInt(e.target.value),
                                    })
                                }
                            >
                                <option value={1}>Low</option>
                                <option value={2}>Medium</option>
                                <option value={3}>High</option>
                            </Input>
                        </FormGroup>
                    </Form>
                </ModalBody>
                <ModalFooter>
                    <Button
                        color="primary"
                        onClick={handleEditTask}
                        disabled={!editFormData.name.trim()}
                    >
                        Update Task
                    </Button>
                    <Button color="secondary" onClick={toggleEditModal}>
                        Cancel
                    </Button>
                </ModalFooter>
            </Modal>
        </Container>
    );
};

export default TaskDetails;
