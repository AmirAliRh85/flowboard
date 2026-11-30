import {http , HttpResponse} from "msw/http";
import type { Board } from "../utils/types";

// export const handlers = [
//     http.get("/api/projects" , (resolver) => 
//     {
//         return HttpResponse.json(BOARDS);
//     }),

//     http.get("/api/projects/:projectID" , ({params}) =>
//     {
//         const project = 
//     }),
// ];

// export const handlers = [
// http.get('/api/projects', () => {
//     return HttpResponse.json(BOARDS)
// }),

// http.get('/api/projects/:id', ({ params }) => {
//     const project = BOARDS.find((p) => p.name === params.id)
//     if (!project) return new HttpResponse(null, { status: 404 })
//     return HttpResponse.json(project)
// }),

// http.post('/api/projects', async ({ request }) => {
//     const body = (await request.json()) as Board

//     if (BOARDS.some((p) => p.name === body.name))
//     {
//         return new HttpResponse(`A project with id "${body.name}" already exists`, { status: 409 })
//     }

//     const created : Board = body;
//     BOARDS.push(created)

//     return HttpResponse.json(created, { status: 201 })
// }),
// ]

/*
    name : string;
    numOfTasks : number;
    numOfColumns : number;
    boards : Board[];

    name : string;
    numOfTasks : number;
    cards : Card[];
    icon? : LucideIcon;

    name : string;
    description? : string;
    priority? : Priority;
    assignee? : string;
    labels? : string;
    date? : string;
*/