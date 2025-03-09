import React, { useContext } from 'react'
import axios from 'axios';
import './ConfirmBox.css'
import { toast } from 'react-toastify';
import { StoreContext } from '../../contexApi/StoreContext';

const ConfirmBox = () => {

    const { fetchList, SERVER_URL, itemID, setItemID, isEdit, setIsEdit, setData } = useContext(StoreContext)

    const editHandler = async () => {

        const response = await axios.post(SERVER_URL + "/api/food/get", { itemID })

        if (response.data.success) {
            console.log("foodItem: ", response.data.foodItem)
            setData(response.data.foodItem)
            setIsEdit(true)
            setItemID("")//we can remove since now we have foodItem which has everything

        }
    }

    const CofirmButtonHandler = async (itemID) => {
        const response = await axios.post(`${SERVER_URL}/api/food/remove`, { id: itemID })
        //need to recall fetchlist
        fetchList()
        if (response.data.success) {
            toast.success(response.data.message)
            setItemID("")
        }
        else {
            toast.error(response.data.message)
        }
    }

    return (
        <div className={`confirm-box ${itemID ? "w-screen h-screen grid place-items-center fixed z-10 bg-black/50 backdrop-blur-md" : "hidden"}`}>
            <div className="confirm-box-container">
                <p>Want to perform a Action? </p>
                <div className="confirm-cancel-btn">
                    <button onClick={() => CofirmButtonHandler(itemID)}>Delete</button>
                    <button onClick={editHandler} >Edit</button>
                    <button onClick={() => setItemID("")}>Cancel</button>
                </div>
            </div>
        </div>
    )
}

export default ConfirmBox