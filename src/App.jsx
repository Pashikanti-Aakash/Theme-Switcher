import React, { useEffect,useState } from "react"
import { ThemeProvider } from "./contexts/theme"
import ThemeButton from "./components/ThemeButton"
import Card from "./components/Card"

function App() {
const [themeMode,setthemeMode]=useState("light")

const lightTheme=()=>{
  setthemeMode("light")
}
const darkTheme=()=>{
  setthemeMode("dark")
}
useEffect(()=>{
  document.querySelector('html').classList.remove("light","dark")
  document.querySelector('html').classList.add(themeMode)
},[themeMode])

  return (
    
<ThemeProvider value={{themeMode,lightTheme,darkTheme}}>
  <div className="flex flex-wrap min-h-screen items-center dark:bg-black ">
    <div className="w-full">
        <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
                <ThemeButton/>        
        </div>
                
        <div className="w-full max-w-sm mx-auto">
               <Card/>        
        </div>
    </div>
</div>
</ThemeProvider>

  )
}

export default App
