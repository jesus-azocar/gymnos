import {useState, useEffect} from 'react'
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
    const [exercises,setExercises] = useState([]);

    const cols = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "exercise",
    header: "Exercise",
  },
  {
    accessorKey: "exercise_type",
    header: "Type",
  },
  {
    accessorKey: "pattern",
    header: "Pattern",
  },
  {
    header: "Actions",
    id: "actions",
    cell: ({ row }) => {
      const payment = row.original
 
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
               
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(payment.id)}
            >
              Copy payment ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View customer</DropdownMenuItem>
            <DropdownMenuItem>View payment details</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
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
        }
    };

    useEffect(()=>{
        fetchExercises();
    },[]);
    return (<div>
        <h2 className='text-xl pb-4'>Ejercicios</h2>
        <Dialog>
  <DialogTrigger>Agregar Nuevo</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Nuevo Ejercicio</DialogTitle> 
        <ExercisesForm fetchExercises={fetchExercises}/> 
    </DialogHeader>
  </DialogContent>
</Dialog>
        <DataTable columns={cols} data={exercises}/>
    </div>);
}

export default Exercises;