import React from "react";
import { Button } from "reactstrap";
import { useNavigate } from "react-router-dom";

const Sidebar = ({ setActiveView }) => {
    const navigate = useNavigate();

    return (
        <div className="d-flex flex-column p-3">
            <Button
                className="mb-2"
                onClick={() => setActiveView("workspaces")}
            >
                Workspaces
            </Button>
            <Button className="mb-2" onClick={() => setActiveView("projects")}>
                Projects
            </Button>
            <Button className="mb-2" onClick={() => setActiveView("tasks")}>
                Tasks
            </Button>

            <hr className="my-3" />

            <h6 className="text-muted mb-2">Admin</h6>
            <Button
                className="mb-2"
                color="secondary"
                onClick={() => navigate("/admin/question-categories")}
            >
                Manage Categories
            </Button>
            <Button
                className="mb-2"
                color="secondary"
                onClick={() => navigate("/admin/questions")}
            >
                Manage Questions
            </Button>
        </div>
    );
};

export default Sidebar;
