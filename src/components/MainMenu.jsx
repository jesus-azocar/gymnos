import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import {Link} from 'react-router-dom'
import { cn } from "@/lib/utils"

const MainMenu = function({auth,setAuth}){ 

  const destroySession = function(){
    setAuth(null);
  }
  if(!auth){
    return (<div></div>);
  }
    return (<header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-950/95 backdrop-blur supports-[backdrop-filter]:bg-slate-950/60">
      <div className="container flex h-16 items-center justify-between">
        
        {/* Logo o Nombre de la App */}
        <div className="flex items-center gap-2 font-bold text-slate-50">
          <span className="text-red-600 text-2xl">G</span>YMNOS
        </div>
        <NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
          <NavigationMenuLink 
          className={cn(
                  navigationMenuTriggerStyle(),
                  "bg-transparent text-slate-400 hover:bg-slate-800 hover:text-slate-50 focus:bg-slate-800 focus:text-slate-50"
                )}
           asChild  >
            <Link to="/">Home</Link>
          </NavigationMenuLink>
    </NavigationMenuItem>
    <NavigationMenuItem>
          <NavigationMenuLink 
          className={cn(
                  navigationMenuTriggerStyle(),
                  "bg-transparent text-slate-400 hover:bg-slate-800 hover:text-slate-50 focus:bg-slate-800 focus:text-slate-50"
                )}
          asChild >
            <Link to="/exercises">Exercises</Link>
          </NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>
<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
          <NavigationMenuLink 
          className={cn(
                  navigationMenuTriggerStyle(),
                  "bg-transparent text-slate-400 hover:bg-slate-800 hover:text-slate-50 focus:bg-slate-800 focus:text-slate-50"
                )}
            >
             Hola, {auth.username}
          </NavigationMenuLink>
    </NavigationMenuItem>
    <NavigationMenuItem>
          <NavigationMenuLink 
          className={cn(
                  navigationMenuTriggerStyle(),
                  "bg-transparent text-slate-400 hover:bg-slate-800 hover:text-slate-50 focus:bg-slate-800 focus:text-slate-50"
                )}
          asChild >
            <div onClick={destroySession}>Salir</div>
          </NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>
</div>
    </header>);
}

export default MainMenu;