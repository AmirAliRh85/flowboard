import type { Board } from "./types";

export const BOARDS_NAMES : string[] = ["the first test project"];

export const BOARDS : Board[] = [
    {
        idx : 0,
        name : "the first test project",
        numOfTasks : 4,
        numOfColumns : 3,
        columns : [
            {
                idx : 0,
                name : "Todo",
                numOfTasks : 3,
                cards : [
                    {
                        idx : 0,
                        name : "washing the dishes",
                        priority : "medium",
                        date : "1405/09/05",
                    },
                    {
                        idx : 1,
                        name : "doing the laundry",
                    },
                    {
                        idx : 2,
                        name : "studying",
                        priority : "high",
                    }
                ]
            },
            {
                idx : 1,
                name : "In Progress",
                numOfTasks : 1,
                cards : [
                    {
                        idx : 0,
                        name : "doing the project",
                        priority : "high",
                    }
                ]
            },
            {
                idx : 2,
                name : "Done",
                numOfTasks : 0,
                cards : []
            },
        ]
    }
];


// export const BOARDS : Map<string , Board> = new Map<string , Board>();
// export const BOARDS_NAMES : string[] = ["the first test project" , "Website"];

// BOARDS.set("the first test project" ,
// {
//     name : "the first test project",
//     numOfTasks : 10,
//     numOfColumns : 3,
//     columns : [{
//         name : "Todo",
//         numOfTasks : 9,
//         cards : [
//             {name : "something1" , priority : "high"} , {name : "something2" , priority : "low" , date : "1405/05/23"} , {name : "something3" , date : "tomorrow" , labels : ["hello" , "hello2" , "this is important"]} , 
//             {name : "something1" , priority : "medium"} , {name : "something2"} , {name : "something3"} ,
//             {name : "something1" , priority : "high"} , {name : "something2"} , {name : "something3"} ,
//         ],
//     },
//     {
//         name : "In Progress",
//         numOfTasks : 1,
//         cards : [{name : "something4"}],
//     },
//     {
//         name : "Done",
//         numOfTasks : 0,
//         cards : [],
//     }],
// });

// BOARDS.set("Website" ,
// {
//     name : "Website",
//     numOfColumns : 2,
//     numOfTasks : 4,
//     columns : [
//         {
//             name : "Todo",
//             numOfTasks : 3,
//             cards : [
//                 {name : "washing the dishes" , priority : "low"},
//                 {name : "cleaning the room" , date : "tommorow"},
//                 {name : "studying" , priority : "medium"},
//             ]
//         },
//         {
//             name : "Done",
//             numOfTasks : 1,
//             cards : [
//                 {name : "builing the website"},
//             ]
//         }
//     ]
// });