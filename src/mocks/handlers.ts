import {http , HttpResponse} from "msw/http";
import type { Board } from "../utils/types";

const BOARDS : Board[] = [
    {
        name : "The first test project",
        numOfTasks : 10,
        numOfColumns : 3,
        columns : [{
            name : "Todo",
            numOfTasks : 9,
            cards : [
                {name : "something1" , priority : "high"} , {name : "something2" , priority : "low" , date : "1405/05/23"} , {name : "something3" , date : "tomorrow" , labels : ["hello" , "hello2" , "this is important"]} , 
                {name : "something1" , priority : "medium"} , {name : "something2"} , {name : "something3"} ,
                {name : "something1" , priority : "high"} , {name : "something2"} , {name : "something3"} ,
            ],
        },
        {
            name : "In Progress",
            numOfTasks : 1,
            cards : [{name : "something4"}],
        },
        {
            name : "Done",
            numOfTasks : 0,
            cards : [],
        }],
    },
    {
        name : "Website",
        numOfColumns : 2,
        numOfTasks : 4,
        columns : [
            {
                name : "Todo",
                numOfTasks : 3,
                cards : [
                    {name : "washing the dishes" , priority : "low"},
                    {name : "cleaning the room" , date : "tommorow"},
                    {name : "studying" , priority : "medium"},
                ]
            },
            {
                name : "Done",
                numOfTasks : 1,
                cards : [
                    {name : "builing the website"},
                ]
            }
        ]
    }
];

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

export const handlers = [
http.get('/api/projects', () => {
    return HttpResponse.json(BOARDS)
}),

http.get('/api/projects/:id', ({ params }) => {
    const project = BOARDS.find((p) => p.name === params.id)
    if (!project) return new HttpResponse(null, { status: 404 })
    return HttpResponse.json(project)
}),

http.post('/api/projects', async ({ request }) => {
    const body = (await request.json()) as Board

    if (BOARDS.some((p) => p.name === body.name))
    {
        return new HttpResponse(`A project with id "${body.name}" already exists`, { status: 409 })
    }

    const created : Board = body;
    BOARDS.push(created)

    return HttpResponse.json(created, { status: 201 })
}),
]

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