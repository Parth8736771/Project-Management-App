import React from "react";
import { Link } from "react-router-dom";
import {
    Card,
    CardBody,
    CardTitle,
    CardText,
    Row,
    Col,
    Button,
} from "reactstrap";

const WorkspaceList = ({ workspaces }) => {
    return (
        <div>
            <h2 className="mb-4">Workspaces</h2>
            <Row>
                {workspaces?.map((w) => (
                    <Col md={4} key={w.id} className="mb-3">
                        <Card
                            tag={Link}
                            to={`/workspaces/${w.id}`}
                            style={{ textDecoration: "none", color: "inherit" }}
                        >
                            <CardBody>
                                <CardTitle tag="h5">{w.name}</CardTitle>
                                <CardText>{w.description}</CardText>
                                <CardText>
                                    <small className="text-muted">
                                        Created:{" "}
                                        {new Date(
                                            w.createdDate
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

export default WorkspaceList;
