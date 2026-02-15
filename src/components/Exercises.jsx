import {useState, useEffect} from 'react'
import {Trash2,Pencil} from 'lucide-react'
import DataTable  from './DataTable';
import axios from 'axios'
import ExercisesForm from './forms/ExercisesForm.jsx'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const Exercises = function(){
    const [isOpen,setIsOpen] = useState(false);
    const [isLoading,setIsLoading] = useState(true);
    const [currentExercise,setCurrentExercise] = useState(null);
    const [exercises,setExercises] = useState([]);

    const cols = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "exercise",
    header: "Ejercicio",
  },
  {
    accessorKey: "exercise_type",
    header: "Tipo de Ejercicio",
  },
  {
    accessorKey: "pattern",
    header: "Patrón",
  },
  {
    header: "Acciones",
    id: "actions",
    cell: ({ row }) => {
    console.log("Ya ni se",row.original);
 
      return (
         <div class="flex justify-start"> 
          <Pencil title="Editar" onClick={()=> { editExercise(exercise);  }}/>
          <Trash2 title="Borrar"  />
         </div>
      )
    },
  }
];
    
    const fetchExercises = async function(){
        const url = "https://jesusazocar.com/wp-json/gymnos/v1/exercises";
        try{
            const ex =await axios.get(url);
            console.log("Ejercicios",ex.data,typeof ex.data);
            setExercises(ex.data);        
        }catch(e){
            console.log(e);
        }finally{
          setIsLoading(false);
        }
    };

    useEffect(()=>{
        fetchExercises();
    },[]);

    const newExercise = function(){
      setCurrentExercise(null);
      setIsOpen(true);
    };

    const editExercise = function(exercise){
      setCurrentExercise(exercise);
      setIsOpen(true);
    };
    if(isLoading){
      return (<div>Cargando...</div>);
    }
    return (<div>
        <h2 className='text-xl pb-4'>Ejercicios</h2>
        <Dialog open={isOpen}>
  <button onClick={newExercise}>Agregar Nuevo</button>
  <DialogContent className="modal">
    <DialogHeader>
      <DialogTitle>Nuevo Ejercicio</DialogTitle> 
        <ExercisesForm currentExercise={currentExercise} fetchExercises={fetchExercises}/> 
    </DialogHeader>
  </DialogContent>
</Dialog>
        <DataTable columns={cols} data={exercises}/>
    </div>);
}

export default Exercises;