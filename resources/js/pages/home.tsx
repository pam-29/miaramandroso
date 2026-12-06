import ProjectCard, {Projet} from "@/components/ProjectCard"
import { Navbar } from "@/components/Navbar"

export default function Home({projet}: Readonly<{projet: Projet}>){
    return(
    <div>
        <Navbar></Navbar>
        <h1>nsjbdjb</h1>
        <ProjectCard projet={projet}/>
    </div>
    )
    
}