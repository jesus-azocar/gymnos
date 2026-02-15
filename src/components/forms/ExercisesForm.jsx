import {useState} from 'react'
import {toast} from 'sonner'
import axios from 'axios'

const ExercisesForm = function({fetchExercises}){
    const [exercise,setExercise] = useState({
        id:null,
        pattern:'',
        exercise_type:'accesorio',
        exercise:'',
        is_basic:false
    });

    const updateForm = function(e){
        const {type,name,value} = e.target;
        if(type=='checkbox'){
        setExercise({...exercise,is_basic:e.target.checked});
            return;
        }
        setExercise({...exercise,[name]:value});
    };

    const saveExercise = async function(){
        const url = "https://jesusazocar.com/wp-json/gymnos/v1/exercises";
        try{
            console.log("Data",exercise);
            const r = await axios.post(url,exercise);

            setExercise({
                id:null,
                pattern:'',
                exercise_type:'accesorio',
                exercise:'',
                is_basic:false
            });
            toast("Ejercicio guardado.");
        }catch(e){
            console.log("Exception while saving the exercise",e);
        }finally{
            fetchExercises();
        }
    };

    const tryToSave = function(e){
        e.preventDefault();
        saveExercise();
    }

    return (<form onSubmit={tryToSave}>
        <div className="pb-4 px-3">
            <label className="font-bold block">Tipo de Ejercicio</label>
            <select 
            className="rounded-sm border-1 !mt-2 w-100 border-gray-200 p-2" 
            value={exercise.exercise_type} 
            name="exercise_type" onChange={updateForm}>
                <option>accesorio</option>
                <option>max strength</option>
                <option>general strength</option>
            </select>
        </div>
        <div className="pb-4 px-3">
            <label className="font-bold !mb-2">Ejercicio</label>
            <input name="exercise" 
            className="rounded-sm border-1 w-100 border-gray-200 p-2"
            value={exercise.exercise} 
            onChange={updateForm} type="text"/>
              
        </div>
        <div className="pb-4 px-3">
            <label className="font-bold !mb-2">Patrón</label>
            <input name="pattern" 
            className="rounded-sm border-1 w-100 border-gray-200 p-2"
            value={exercise.pattern} 
            onChange={updateForm} type="text"/>
              
        </div>
        <div className="pb-4 px-3">
            <label className="font-bold !mb-2">Es basico?</label>
            <input name="is_basic" 
            className="rounded-sm border-1 w-100 border-gray-200 p-2"
            checked={exercise.is_basic} 
            onChange={updateForm} type="checkbox"/>
              
        </div>
        <button className="p-1 !bg-blue-400 rounded-sm">Guardar</button>
    </form>);
};

export default ExercisesForm;