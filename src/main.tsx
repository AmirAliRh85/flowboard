import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {Dashboard} from './Dashboard.tsx'
import { BrowserRouter} from 'react-router'
import './index.css'

// async function defreRender()
// {
//     const {worker} = await import("./mocks/browser.ts");
//     return worker.start();
// }

// defreRender().then(() => 
// {
createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <Dashboard/>
        </BrowserRouter>
    </StrictMode>,
)
// });
