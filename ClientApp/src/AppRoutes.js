import { Counter } from "./components/Counter";
import { FetchData } from "./components/FetchData";
import { Home } from "./components/Home";
import Dashboard from "./components/Dashboard";
import WorkspaceDetail from "./components/WorkspaceDetail";
import ProjectDetail from "./components/ProjectDetail";
import TaskDetails from "./components/TaskDetails";
import QuizCategories from "./components/QuizCategories";
import Quiz from "./components/Quiz";
import QuestionCategoryManager from "./components/QuestionCategoryManager";
import QuestionManager from "./components/QuestionManager";

const AppRoutes = [
    {
        index: true,
        element: <Home />,
    },
    {
        path: "/counter",
        element: <Counter />,
    },
    {
        path: "/fetch-data",
        element: <FetchData />,
    },
    {
        path: "/dashboard",
        element: <Dashboard />,
    },
    {
        path: "/workspaces/:id",
        element: <WorkspaceDetail />,
    },
    {
        path: "/workspaces/:workspaceId/projects/:projectId",
        element: <ProjectDetail />,
    },
    {
        path: "/workspaces/:workspaceId/projects/:projectId/tasks/:taskId",
        element: <TaskDetails />,
    },
    {
        path: "/workspaces/:workspaceId/projects/:projectId/tasks/:taskId/quiz",
        element: <QuizCategories />,
    },
    {
        path: "/workspaces/:workspaceId/projects/:projectId/tasks/:taskId/quiz/category/:categoryId",
        element: <Quiz />,
    },
    {
        path: "/admin/question-categories",
        element: <QuestionCategoryManager />,
    },
    {
        path: "/admin/questions",
        element: <QuestionManager />,
    },
];

export default AppRoutes;
