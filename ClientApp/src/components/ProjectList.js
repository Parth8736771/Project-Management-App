import React from "react";
import { Link } from "react-router-dom";
import { Card, CardBody, CardTitle, CardText, Row, Col } from "reactstrap";

const ProjectList = ({ projects }) => {
    return (
        <div>
            <h2 className="mb-4">Projects</h2>
            <Row>
                {projects?.map((p) => (
                    <Col md={4} key={p.id} className="mb-3">
                        <Card
                            tag={Link}
                            to={`/workspaces/${p.workspaceId}/projects/${p.id}`}
                            style={{ textDecoration: "none", color: "inherit" }}
                        >
                            <CardBody>
                                <CardTitle tag="h5">{p.name}</CardTitle>
                                <CardText>{p.description}</CardText>
                                <CardText>
                                    <small className="text-muted">
                                        Created:{" "}
                                        {new Date(
                                            p.createdDate
                                        ).toLocaleDateString()}
                                    </small>
                                </CardText>
                            </CardBody>
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default ProjectList;
