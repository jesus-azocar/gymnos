import {useState} from 'react'
import axios from 'axios'
import { Navigate } from 'react-router-dom';

const Login = function({setAuth,auth}){
    const [userData,setUserData] = useState({username:'',password:''});

    const attemptLogin  = async function(){
        const url = "https://jesusazocar.com/wp-json/gymnos/v1/login";
        try{
            const result = await axios.post(url,userData);
            console.log("Login Result",result);
            if(result.status==200)
                setAuth(result.data);
        }catch(e){
            console.log("Exception found",e);
        }
    };

    const submitHandler =  function(e){
        e.preventDefault();
        attemptLogin();
    };

    const updateUserData = function(e){
        const {name, value} = e.target;
        setUserData({...userData,
            [name] : value
        });
    };

    if(auth) return <Navigate to="/"/>

    return (<form className="p-4 border-1 border-gray-100 rounded-sm w-100 mx-auto my-auto" onSubmit={submitHandler}>
        <div className="flex items-center pb-2 justify-center">
            <label htmlFor="" className="w-23 text-bold">Usuario</label>
            <input type="text"
             className="rounded-sm border-1 background-white color-gray-800" 
             name="username" onChange={updateUserData} value={userData.username} />
        </div>
        <div className="flex items-center pb-2 justify-center">
            <label htmlFor="" className="w-23 text-bold">Contraseña</label>
            <input type="password"
             className="rounded-sm border-1 background-white color-gray-800" 
             name="password" onChange={updateUserData} value={userData.password} />
        </div>
        <div className="flex items-center pb-2 justify-center">
        <button className="text-white !p-1 !bg-blue-500">Log In</button>
        </div>
    </form>)
};

export default Login