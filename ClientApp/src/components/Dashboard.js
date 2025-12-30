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
} from "reactstrap";
import axios from "axios";
import Sidebar from "./Sidebar";
import WorkspaceList from "./WorkspaceList";
import ProjectList from "./ProjectList";
import TaskList from "./TaskList";
import { CreateAPIEndPoints, EndPointsName } from "../api";

const Dashboard = () => {
    const [activeView, setActiveView] = useState("workspaces");
    const [modal, setModal] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        tag: "",
        categoryId: 1,
        priority: 1,
        workspaceId: 0,
        projectId: 0,
    });
    const [workspaces, setWorkspaces] = useState([]);
    const [projects, setProjects] = useState([]);
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        fetchData();
    }, [activeView]);

    const fetchData = async () => {
        try {
            if (activeView === "workspaces") {
                CreateAPIEndPoints(EndPointsName.workspaces)
                    .fetchAll()
                    .then((res) => setWorkspaces(res.data));
                // const res = await axios.get("/api/workspaces");
            } else if (activeView === "projects") {
                // const res = await axios.get("/api/projects");
                CreateAPIEndPoints(EndPointsName.projects)
                    .fetchAll()
                    .then((res) => {
                        setProjects(res.data);
                    });
            } else if (activeView === "tasks") {
                CreateAPIEndPoints(EndPointsName.tasks)
                    .fetchAll()
                    .then((res) => {
                        // const res = await axios.get("/api/tasks");
                        setTasks(res.data);
                    });
            }
        } catch (error) {
            console.error(error);
        }
    };

    const toggleModal = () => setModal(!modal);

    const handleCreate = async () => {
        try {
            if (activeView === "workspaces") {
                CreateAPIEndPoints("workspaces").create(formData);
                // await axios.post("/api/workspaces", formData);
            } else if (activeView === "projects") {
                // await axios.post("/api/projects", {
                //     ...formData,
                //     workspaceId: 1,
                // }); // Hardcode for demo
                CreateAPIEndPoints(EndPointsName.projects).create(formData);
            } else if (activeView === "tasks") {
                // await axios.post("/api/tasks", {
                //     ...formData,
                //     projectId: 1,
                //     status: "To Do",
                // }); // Hardcode
                CreateAPIEndPoints(EndPointsName.tasks).create(formData);
            }
            setFormData({ name: "", description: "" });
            toggleModal();
            fetchData();
        } catch (error) {
            console.error(error);
        }
    };

    const renderContent = () => {
        switch (activeView) {
            case "workspaces":
                return <WorkspaceList workspaces={workspaces} />;
            case "projects":
                return <ProjectList projects={projects} />;
            case "tasks":
                return <TaskList tasks={tasks} />;
            default:
                return <div>Select a view</div>;
        }
    };

    return (
        <>
            <div className="sidebar">
                <Sidebar setActiveView={setActiveView} />
                <div className="mt-3">
                    <Button color="primary" onClick={toggleModal} block>
                        Create New {activeView.slice(0, -1)}
                    </Button>
                </div>
            </div>

            <Container fluid>
                <Row>
                    <Col md={9} className="offset-md-3 p-4">
                        {renderContent()}
                    </Col>
                </Row>
                <Modal isOpen={modal} toggle={toggleModal}>
                    <ModalHeader toggle={toggleModal}>
                        Create New {activeView.slice(0, -1)}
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
                        <Button color="primary" onClick={handleCreate}>
                            Create
                        </Button>
                        <Button color="secondary" onClick={toggleModal}>
                            Cancel
                        </Button>
                    </ModalFooter>
                </Modal>
            </Container>
        </>
    );
};

export default Dashboard;
