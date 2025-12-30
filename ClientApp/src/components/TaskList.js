import React from "react";
import { Link } from "react-router-dom";
import { Card, CardBody, CardTitle, CardText, Row, Col } from "reactstrap";

const TaskList = ({ tasks }) => {
    return (
        <div>
            <h2>Tasks</h2>
            <Row>
                {tasks?.map((t) => (
                    <Col md={4} key={t.id} className="mb-3">
                        <Card
                            tag={Link}
                            to={`/workspaces/${t.workspaceId}/projects/${t.projectId}/tasks/${t.id}`}
                            style={{ textDecoration: "none", color: "inherit" }}
                        >
                            <CardBody>
                                <CardTitle tag="h5">{t.name}</CardTitle>
                                <CardText>{t.description}</CardText>
                                <CardText>
                                    <small className="text-muted">
                                        Created:{" "}
                                        {new Date(
                                            t.createdDate
                                        ).toLocaleDateString()}
                                    </small>
                                </CardText>
                                <CardText>{t.status}</CardText>
                            </CardBody>
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default TaskList;
