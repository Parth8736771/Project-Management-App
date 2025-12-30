import axios from "axios";

export const BASE_URL = "https://localhost:7281/api";

export const EndPointsName = {
    workspaces: "workspaces",
    projects: "projects",
    tasks: "tasks",
    questionCategories: "questioncategories",
    questionTags: "questiontags",
    questions: "questions",
    questionsByCategory: "questions/category",
};

export const CreateAPIEndPoints = (endpoint) => {
    let url = BASE_URL + "/" + endpoint + "/";

    return {
        fetchAll: () => axios.get(url),
        fetchById: (id) => axios.get(url + id),
        create: (newRecord) => axios.post(url, newRecord),
        update: (id, updatedRecord) => axios.put(url + id, updatedRecord),
        delete: (id) => axios.delete(url + id),
    };
};
