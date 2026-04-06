import { useContext, createContext,useState } from "react";
import data from "../Data/data"
import App from "../App";

const AppContext = createContext();

export const AppProvider = ({children}) => {
    const [transactions, setTransactions] = useState(data);
    const [role,setRole] = useState("user")
    const [filter, setFilter] = useState("")


    const addTransactionID = (newT => {
        setTransactions(prev => [...prev, {...newT ,id: Date.now()}])
    })

    const editTranscationID = (editT => {
        setTransactions(prev => prev.map(t => t.id === editT.id ? editT : t))
    })

    const deleteTransactionID = (id) => {
        setTransactions(prev => prev.filter(t => t.id !== id ))
    }

    return(
        <AppContext.Provider value = {{transactions, setTransactions, role, setRole, filter, setFilter, addTransactionID, editTranscationID,deleteTransactionID}}>
            {children}
        </AppContext.Provider>
    )
}

export const useApp = () => useContext(AppContext)